import { toValue as Cl, ref as _e, toRaw as fa, getCurrentScope as b0, onScopeDispose as Up, getCurrentInstance as y0, inject as _0, computed as jt, watch as Kn, onMounted as _o, shallowRef as v0, effectScope as w0, isRef as x0, defineComponent as ha, h as $i, Fragment as ge, createVNode as Ye, Text as k0, resolveDirective as xa, openBlock as T, createElementBlock as P, createElementVNode as g, toDisplayString as j, unref as w, createCommentVNode as ut, normalizeClass as Se, createTextVNode as Bt, withModifiers as Ee, withDirectives as Oe, vModelText as nr, renderList as Me, nextTick as po, onUnmounted as Bp, normalizeStyle as _r, createBlock as zn, Teleport as E0, Transition as xd, withCtx as an, renderSlot as Pn, resolveDynamicComponent as S0, reactive as C0, onBeforeUnmount as Yl, vShow as kd, createStaticVNode as O0, vModelCheckbox as D0, provide as Gl, normalizeProps as rr, guardReactiveProps as or, createApp as M0 } from "vue";
import { defineStore as R0, createPinia as T0 } from "pinia";
import { useSpaStore as ma, publishPreferences as Hp, t as ae, DetailHeader as L0, capfirst as We, callWidget as Ed, useReportScreen as Kl, NotFound as Xl, useD3Chart as P0, FreppleGrid as Vp, clearScopedSvgs as wi, apiFetch as Sd, TreeCreatorKey as A0, FormatterCreatorKey as Wp, GridReportView as Ql, defineRouteTitle as No } from "@spa";
import { useRoute as N0 } from "vue-router";
function Yp(e, n) {
  return function() {
    return e.apply(n, arguments);
  };
}
const { toString: $0 } = Object.prototype, { getPrototypeOf: Br } = Object, { iterator: ka, toStringTag: Gp } = Symbol, ga = (({ hasOwnProperty: e }) => (n, i) => e.call(n, i))(Object.prototype), Kp = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), Xp = (e, n, i) => e === Object.prototype || !i && n === null, I0 = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const n = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && n.push(...Object.getOwnPropertySymbols(e)), n.every((i) => {
    if (Kp(i))
      return !1;
    const s = Object.getOwnPropertyDescriptor(e, i);
    return !!s && s.configurable && s.writable === !0;
  });
}, ba = (e, n) => {
  let i = e;
  const s = [];
  for (; i != null; ) {
    if (s.indexOf(i) !== -1)
      return !1;
    s.push(i);
    const c = Br(i);
    if (Xp(i, c, i === e))
      return !1;
    if (ga(i, n))
      return !0;
    i = c;
  }
  return !1;
}, F0 = (e, n) => e != null && ba(e, n) ? e[n] : void 0, q0 = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const n = Br(e);
  if (n === null && I0(e))
    return e;
  const i = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null), c = [];
  let h = e;
  for (; h != null && c.indexOf(h) === -1; ) {
    c.push(h);
    const m = h === e ? n : Br(h);
    if (Xp(h, m, h === e))
      break;
    const y = Object.getOwnPropertyNames(h);
    Object.getOwnPropertySymbols && y.push(...Object.getOwnPropertySymbols(h));
    for (const v of y)
      Kp(v) || ga(s, v) || (i[v] = e[v], s[v] = !0);
    h = m;
  }
  return i;
}, Jl = /* @__PURE__ */ ((e) => (n) => {
  const i = $0.call(n);
  return e[i] || (e[i] = i.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), ir = (e) => (e = e.toLowerCase(), (n) => Jl(n) === e), Wi = (e) => (n) => typeof n === e, { isArray: ho } = Array, mo = Wi("undefined");
function Ho(e) {
  return e !== null && !mo(e) && e.constructor !== null && !mo(e.constructor) && Hn(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Qp = ir("ArrayBuffer");
function z0(e) {
  let n;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? n = ArrayBuffer.isView(e) : n = e && e.buffer && Qp(e.buffer), n;
}
const j0 = Wi("string"), Hn = Wi("function"), Jp = Wi("number"), Vo = (e) => e !== null && typeof e == "object", U0 = (e) => e === !0 || e === !1, Ri = (e) => {
  if (!Vo(e))
    return !1;
  const n = Br(e);
  return (n === null || n === Object.prototype || Br(n) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !ba(e, Gp) && !ba(e, ka);
}, B0 = (e) => {
  if (!Vo(e) || Ho(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, H0 = ir("Date"), V0 = ir("File"), W0 = (e) => !!(e && typeof e.uri < "u"), Y0 = (e) => e && typeof e.getParts < "u", G0 = ir("Blob"), K0 = ir("FileList"), X0 = ir("Set"), Q0 = (e) => Vo(e) && Hn(e.pipe);
function J0() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Cd = J0(), Od = typeof Cd.FormData < "u" ? Cd.FormData : void 0, Z0 = (e) => {
  if (!e) return !1;
  if (Od && e instanceof Od) return !0;
  const n = Br(e);
  if (!n || n === Object.prototype || !Hn(e.append)) return !1;
  const i = Jl(e);
  return i === "formdata" || // detect form-data instance
  i === "object" && Hn(e.toString) && e.toString() === "[object FormData]";
}, tb = ir("URLSearchParams"), [eb, nb, rb, ob] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(ir), ab = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Ea(e, n, { allOwnKeys: i = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let s, c;
  if (typeof e != "object" && (e = [e]), ho(e))
    for (s = 0, c = e.length; s < c; s++)
      n.call(null, e[s], s, e);
  else {
    if (Ho(e))
      return;
    const h = i ? Object.getOwnPropertyNames(e) : Object.keys(e), m = h.length;
    let y;
    for (s = 0; s < m; s++)
      y = h[s], n.call(null, e[y], y, e);
  }
}
function Zp(e, n) {
  if (Ho(e))
    return null;
  n = n.toLowerCase();
  const i = Object.keys(e);
  let s = i.length, c;
  for (; s-- > 0; )
    if (c = i[s], n === c.toLowerCase())
      return c;
  return null;
}
const co = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, tf = (e) => !mo(e) && e !== co;
function Ol(...e) {
  const { caseless: n, skipUndefined: i } = tf(this) && this || {}, s = {}, c = (h, m) => {
    if (m === "__proto__" || m === "constructor" || m === "prototype")
      return;
    const y = n && typeof m == "string" && Zp(s, m) || m, v = ga(s, y) ? s[y] : void 0;
    Ri(v) && Ri(h) ? s[y] = Ol(v, h) : Ri(h) ? s[y] = Ol({}, h) : ho(h) ? s[y] = h.slice() : (!i || !mo(h)) && (s[y] = h);
  };
  for (let h = 0, m = e.length; h < m; h++) {
    const y = e[h];
    if (!y || Ho(y) || (Ea(y, c), typeof y != "object" || ho(y)))
      continue;
    const v = Object.getOwnPropertySymbols(y);
    for (let E = 0; E < v.length; E++) {
      const C = v[E];
      bb.call(y, C) && c(y[C], C);
    }
  }
  return s;
}
const ib = (e, n, i, { allOwnKeys: s } = {}) => (Ea(
  n,
  (c, h) => {
    i && Hn(c) ? Object.defineProperty(e, h, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: Yp(c, i),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, h, {
      __proto__: null,
      value: c,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: s }
), e), sb = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), lb = (e, n, i, s) => {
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
}, ub = (e, n, i, s) => {
  let c, h, m;
  const y = {};
  if (n = n || {}, e == null) return n;
  do {
    for (c = Object.getOwnPropertyNames(e), h = c.length; h-- > 0; )
      m = c[h], (!s || s(m, e, n)) && !y[m] && (n[m] = e[m], y[m] = !0);
    e = i !== !1 && Br(e);
  } while (e && (!i || i(e, n)) && e !== Object.prototype);
  return n;
}, cb = (e, n, i) => {
  e = String(e), (i === void 0 || i > e.length) && (i = e.length), i -= n.length;
  const s = e.indexOf(n, i);
  return s !== -1 && s === i;
}, db = (e) => {
  if (!e) return null;
  if (ho(e)) return e;
  let n = e.length;
  if (!Jp(n)) return null;
  const i = new Array(n);
  for (; n-- > 0; )
    i[n] = e[n];
  return i;
}, pb = /* @__PURE__ */ ((e) => (n) => e && n instanceof e)(typeof Uint8Array < "u" && Br(Uint8Array)), fb = (e, n) => {
  const s = (e && e[ka]).call(e);
  let c;
  for (; (c = s.next()) && !c.done; ) {
    const h = c.value;
    n.call(e, h[0], h[1]);
  }
}, hb = (e, n) => {
  let i;
  const s = [];
  for (; (i = e.exec(n)) !== null; )
    s.push(i);
  return s;
}, mb = ir("HTMLFormElement"), gb = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(i, s, c) {
  return s.toUpperCase() + c;
}), { propertyIsEnumerable: bb } = Object.prototype, yb = ir("RegExp"), ef = (e, n) => {
  const i = Object.getOwnPropertyDescriptors(e), s = {};
  Ea(i, (c, h) => {
    let m;
    (m = n(c, h, e)) !== !1 && (s[h] = m || c);
  }), Object.defineProperties(e, s);
}, _b = (e) => {
  ef(e, (n, i) => {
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
}, vb = (e, n) => {
  const i = {}, s = (c) => {
    c.forEach((h) => {
      i[h] = !0;
    });
  };
  return ho(e) ? s(e) : s(String(e).split(n)), i;
}, wb = () => {
}, xb = (e, n) => e != null && Number.isFinite(e = +e) ? e : n;
function kb(e) {
  return !!(e && Hn(e.append) && e[Gp] === "FormData" && e[ka]);
}
const Eb = (e) => {
  const n = /* @__PURE__ */ new WeakSet(), i = (s) => {
    if (Vo(s)) {
      if (n.has(s))
        return;
      if (Ho(s))
        return s;
      if (!("toJSON" in s)) {
        n.add(s);
        let c;
        if (X0(s)) {
          c = [];
          for (const h of s) {
            const m = i(h);
            !mo(m) && c.push(m);
          }
        } else
          c = ho(s) ? [] : {}, Ea(s, (h, m) => {
            const y = i(h);
            !mo(y) && (c[m] = y);
          });
        return n.delete(s), c;
      }
    }
    return s;
  };
  return i(e);
}, Sb = ir("AsyncFunction"), Cb = (e) => e && (Vo(e) || Hn(e)) && Hn(e.then) && Hn(e.catch), nf = ((e, n) => e ? setImmediate : n ? ((i, s) => (co.addEventListener(
  "message",
  ({ source: c, data: h }) => {
    c === co && h === i && s.length && s.shift()();
  },
  !1
), (c) => {
  s.push(c), co.postMessage(i, "*");
}))(`axios@${Math.random()}`, []) : (i) => setTimeout(i))(typeof setImmediate == "function", Hn(co.postMessage)), Ob = typeof queueMicrotask < "u" ? queueMicrotask.bind(co) : typeof process < "u" && process.nextTick || nf, rf = (e) => e != null && Hn(e[ka]), Db = (e) => e != null && ba(e, ka) && rf(e), rt = {
  isArray: ho,
  isArrayBuffer: Qp,
  isBuffer: Ho,
  isFormData: Z0,
  isArrayBufferView: z0,
  isString: j0,
  isNumber: Jp,
  isBoolean: U0,
  isObject: Vo,
  isPlainObject: Ri,
  isEmptyObject: B0,
  isReadableStream: eb,
  isRequest: nb,
  isResponse: rb,
  isHeaders: ob,
  isUndefined: mo,
  isDate: H0,
  isFile: V0,
  isReactNativeBlob: W0,
  isReactNative: Y0,
  isBlob: G0,
  isRegExp: yb,
  isFunction: Hn,
  isStream: Q0,
  isURLSearchParams: tb,
  isTypedArray: pb,
  isFileList: K0,
  forEach: Ea,
  merge: Ol,
  extend: ib,
  trim: ab,
  stripBOM: sb,
  inherits: lb,
  toFlatObject: ub,
  kindOf: Jl,
  kindOfTest: ir,
  endsWith: cb,
  toArray: db,
  forEachEntry: fb,
  matchAll: hb,
  isHTMLForm: mb,
  hasOwnProperty: ga,
  hasOwnProp: ga,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: ba,
  getSafeProp: F0,
  toSafeFlatObject: q0,
  reduceDescriptors: ef,
  freezeMethods: _b,
  toObjectSet: vb,
  toCamelCase: gb,
  noop: wb,
  toFiniteNumber: xb,
  findKey: Zp,
  global: co,
  isContextDefined: tf,
  isSpecCompliantForm: kb,
  toJSONObject: Eb,
  isAsyncFn: Sb,
  isThenable: Cb,
  setImmediate: nf,
  asap: Ob,
  isIterable: rf,
  isSafeIterable: Db
}, Mb = rt.toObjectSet([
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
]), Rb = (e) => {
  const n = {};
  let i, s, c;
  return e && e.split(`
`).forEach(function(m) {
    c = m.indexOf(":"), i = m.substring(0, c).trim().toLowerCase(), s = m.substring(c + 1).trim();
    const y = rt.hasOwnProp(n, i);
    !i || y && rt.hasOwnProp(Mb, i) || (i === "set-cookie" ? y ? n[i].push(s) : n[i] = [s] : n[i] = y ? n[i] + ", " + s : s);
  }), n;
};
function Tb(e) {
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
const Lb = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), Pb = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function Zl(e, n) {
  return rt.isArray(e) ? e.map((i) => Zl(i, n)) : Tb(String(e).replace(n, ""));
}
const Ab = (e) => Zl(e, Lb), Nb = (e) => Zl(e, Pb);
function of(e) {
  const n = /* @__PURE__ */ Object.create(null);
  return rt.forEach(e.toJSON(), (i, s) => {
    n[s] = Nb(i);
  }), n;
}
const Dd = Symbol("internals");
function la(e) {
  return e && String(e).trim().toLowerCase();
}
function Ti(e) {
  return e === !1 || e == null ? e : rt.isArray(e) ? e.map(Ti) : Ab(String(e));
}
function $b(e) {
  const n = /* @__PURE__ */ Object.create(null), i = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let s;
  for (; s = i.exec(e); )
    n[s[1]] = s[2];
  return n;
}
const Ib = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function rl(e) {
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
function Fb(e) {
  const n = e.length - 1;
  if (n < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(n) !== 34)
    return e;
  let i = "";
  for (let s = 1; s < n; s++) {
    const c = e.charCodeAt(s);
    if (c === 34 || c === 92 && (s += 1, s >= n))
      return e;
    i += e[s];
  }
  return i;
}
function qb(e) {
  const n = /* @__PURE__ */ Object.create(null), i = String(e);
  let s = 0, c = !1, h = !1;
  function m(y) {
    const v = rl(i.slice(s, y)), E = v.indexOf("=");
    if (E < 1)
      return;
    const C = rl(v.slice(0, E));
    if (!Ib.test(C))
      return;
    const A = C.toLowerCase();
    if (A === "__proto__" || A === "constructor" || A === "prototype")
      return;
    const x = rl(v.slice(E + 1));
    n[A] = Fb(x);
  }
  for (let y = 0; y < i.length; y++) {
    const v = i.charCodeAt(y);
    c ? h ? h = !1 : v === 92 ? h = !0 : v === 34 && (c = !1) : v === 34 ? c = !0 : (v === 44 || v === 59) && (m(y), s = y + 1);
  }
  return m(i.length), n;
}
const zb = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function ol(e, n, i, s, c) {
  if (rt.isFunction(s))
    return s.call(this, n, i);
  if (c && (n = i), !!rt.isString(n)) {
    if (rt.isString(s))
      return n.indexOf(s) !== -1;
    if (rt.isRegExp(s))
      return s.test(n);
  }
}
function jb(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (n, i, s) => i.toUpperCase() + s);
}
function Ub(e, n) {
  const i = rt.toCamelCase(" " + n);
  ["get", "set", "has"].forEach((s) => {
    Object.defineProperty(e, s + i, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(c, h, m) {
        return this[s].call(this, n, c, h, m);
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
    const c = this;
    function h(y, v, E) {
      const C = la(v);
      if (!C)
        return;
      const A = rt.findKey(c, C);
      (!A || c[A] === void 0 || E === !0 || E === void 0 && c[A] !== !1) && (c[A || v] = Ti(y));
    }
    const m = (y, v) => rt.forEach(y, (E, C) => h(E, C, v));
    if (rt.isPlainObject(n) || n instanceof this.constructor)
      m(n, i);
    else if (rt.isString(n) && (n = n.trim()) && !zb(n))
      m(Rb(n), i);
    else if (rt.isObject(n) && rt.isSafeIterable(n)) {
      let y = /* @__PURE__ */ Object.create(null), v, E;
      for (const C of n) {
        if (!rt.isArray(C))
          throw new TypeError("Object iterator must return a key-value pair");
        E = C[0], rt.hasOwnProp(y, E) ? (v = y[E], y[E] = rt.isArray(v) ? [...v, C[1]] : [v, C[1]]) : y[E] = C[1];
      }
      m(y, i);
    } else
      n != null && h(i, n, s);
    return this;
  }
  get(n, i) {
    if (n = la(n), n) {
      const s = rt.findKey(this, n);
      if (s) {
        const c = this[s];
        if (!i)
          return c;
        if (i === !0)
          return $b(c);
        if (rt.isFunction(i))
          return i.call(this, c, s);
        if (rt.isRegExp(i))
          return i.exec(c);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(n, i) {
    if (n = la(n), n) {
      const s = rt.findKey(this, n);
      return !!(s && this[s] !== void 0 && (!i || ol(this, this[s], s, i)));
    }
    return !1;
  }
  delete(n, i) {
    const s = this;
    let c = !1;
    function h(m) {
      if (m = la(m), m) {
        const y = rt.findKey(s, m);
        y && (!i || ol(s, s[y], y, i)) && (delete s[y], c = !0);
      }
    }
    return rt.isArray(n) ? n.forEach(h) : h(n), c;
  }
  clear(n) {
    const i = Object.keys(this);
    let s = i.length, c = !1;
    for (; s--; ) {
      const h = i[s];
      (!n || ol(this, this[h], h, n, !0)) && (delete this[h], c = !0);
    }
    return c;
  }
  normalize(n) {
    const i = this, s = {};
    return rt.forEach(this, (c, h) => {
      const m = rt.findKey(s, h);
      if (m) {
        i[m] = Ti(c), delete i[h];
        return;
      }
      const y = n ? jb(h) : String(h).trim();
      y !== h && delete i[h], i[y] = Ti(c), s[y] = !0;
    }), this;
  }
  concat(...n) {
    return this.constructor.concat(this, ...n);
  }
  toJSON(n) {
    const i = /* @__PURE__ */ Object.create(null);
    return rt.forEach(this, (s, c) => {
      s != null && s !== !1 && (i[c] = n && rt.isArray(s) ? s.join(", ") : s);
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
    return qb(n);
  }
  static concat(n, ...i) {
    const s = new this(n);
    return i.forEach((c) => s.set(c)), s;
  }
  static accessor(n) {
    const s = (this[Dd] = this[Dd] = {
      accessors: {}
    }).accessors, c = this.prototype;
    function h(m) {
      const y = la(m);
      s[y] || (Ub(c, m), s[y] = !0);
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
const Ii = "[REDACTED ****]";
function Bb(e) {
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
function Hb(e, n) {
  const i = new Set(n.map((h) => String(h).toLowerCase())), s = [], c = (h) => {
    if (h === null || typeof h != "object" || rt.isBuffer(h)) return h;
    if (s.indexOf(h) !== -1) return;
    h instanceof An && (h = h.toJSON()), s.push(h);
    let m;
    if (rt.isArray(h))
      m = [], h.forEach((y, v) => {
        const E = c(y);
        rt.isUndefined(E) || (m[v] = E);
      });
    else {
      if (!rt.isPlainObject(h) && Bb(h))
        return s.pop(), h;
      m = /* @__PURE__ */ Object.create(null);
      for (const [y, v] of Object.entries(h)) {
        const E = i.has(y.toLowerCase()) ? Ii : c(v);
        rt.isUndefined(E) || (m[y] = E);
      }
    }
    return s.pop(), m;
  };
  return c(e);
}
function Md(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function Vb(e) {
  return e.errors.map((i) => {
    try {
      return i && i.message ? Md(i.message) : Md(i);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let Zt = class af extends Error {
  static from(n, i, s, c, h, m) {
    let y = n.message;
    !y && rt.isArray(n.errors) && n.errors.length && (y = Vb(n));
    const v = new af(y, i || n.code, s, c, h);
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
  constructor(n, i, s, c, h) {
    super(n), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: n,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, i && (this.code = i), s && (this.config = s), c && (this.request = c), h && (this.response = h, this.status = h.status);
  }
  toJSON() {
    const n = this.config, i = n && rt.hasOwnProp(n, "redact") ? n.redact : void 0, s = rt.isArray(i) && i.length > 0 ? Hb(n, i) : rt.toJSONObject(n);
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
const Wb = null, sf = 100;
function Dl(e) {
  return rt.isPlainObject(e) || rt.isArray(e);
}
function lf(e) {
  return rt.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function al(e, n, i) {
  return e ? e.concat(n).map(function(c, h) {
    return c = lf(c), !i && h ? "[" + c + "]" : c;
  }).join(i ? "." : "") : n;
}
function Yb(e) {
  return rt.isArray(e) && !e.some(Dl);
}
const Gb = rt.toFlatObject(rt, {}, null, function(n) {
  return /^is[A-Z]/.test(n);
});
function Yi(e, n, i) {
  if (!rt.isObject(e))
    throw new TypeError("target must be an object");
  n = n || new FormData();
  const s = (D, Q) => {
    const X = rt.getSafeProp(i, D);
    return rt.isUndefined(X) ? Q : X;
  }, c = s("metaTokens", !0), h = s("visitor") || R, m = s("dots", !1), y = s("indexes", !1), v = s("Blob") || typeof Blob < "u" && Blob, E = s("maxDepth", sf), C = v && rt.isSpecCompliantForm(n), A = [];
  if (!rt.isFunction(h))
    throw new TypeError("visitor must be a function");
  function x(D) {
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
      return n.append(al(X, Q, m), x(D)), !1;
    if (D && !X && typeof D == "object") {
      if (rt.endsWith(Q, "{}"))
        Q = c ? Q : Q.slice(0, -2), D = B(D, 1);
      else if (rt.isArray(D) && Yb(D) || (rt.isFileList(D) || rt.endsWith(Q, "[]")) && (ct = rt.toArray(D)))
        return Q = lf(Q), ct.forEach(function(J, Rt) {
          !(rt.isUndefined(J) || J === null) && n.append(
            // eslint-disable-next-line no-nested-ternary
            y === !0 ? al([Q], Rt, m) : y === null ? Q : Q + "[]",
            x(J)
          );
        }), !1;
    }
    return Dl(D) ? !0 : (n.append(al(X, Q, m), x(D)), !1);
  }
  const V = Object.assign(Gb, {
    defaultVisitor: R,
    convertValue: x,
    isVisitable: Dl
  });
  function O(D, Q, X = 0) {
    if (!rt.isUndefined(D)) {
      if (F(X), A.indexOf(D) !== -1)
        throw new Error("Circular reference detected in " + Q.join("."));
      A.push(D), rt.forEach(D, function(gt, J) {
        (!(rt.isUndefined(gt) || gt === null) && h.call(n, gt, rt.isString(J) ? J.trim() : J, Q, V)) === !0 && O(gt, Q ? Q.concat(J) : [J], X + 1);
      }), A.pop();
    }
  }
  if (!rt.isObject(e))
    throw new TypeError("data must be an object");
  return O(e), n;
}
function Rd(e) {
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
function tu(e, n) {
  this._pairs = [], e && Yi(e, this, n);
}
const uf = tu.prototype;
uf.append = function(n, i) {
  this._pairs.push([n, i]);
};
uf.toString = function(n) {
  const i = n ? (s) => n.call(this, s, Rd) : Rd;
  return this._pairs.map(function(c) {
    return i(c[0]) + "=" + i(c[1]);
  }, "").join("&");
};
function Kb(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function cf(e, n, i) {
  if (!n)
    return e;
  e = e || "";
  const s = rt.isFunction(i) ? {
    serialize: i
  } : i, c = rt.getSafeProp(s, "encode") || Kb, h = rt.getSafeProp(s, "serialize");
  let m;
  if (h ? m = h(n, s) : m = rt.isURLSearchParams(n) ? n.toString() : new tu(n, s).toString(c), m) {
    const y = e.indexOf("#");
    y !== -1 && (e = e.slice(0, y)), e += (e.indexOf("?") === -1 ? "?" : "&") + m;
  }
  return e;
}
const ua = Symbol("internals");
function df(e) {
  return e ? e.length : 0;
}
function Td(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function ca(e, n) {
  const i = e.handlers, s = df(i);
  i !== n.handlersRef ? (n.handlersRef = i, n.handlerEntries.clear()) : s !== n.handlersLength && (s ? n.handlerEntries.forEach(function(h, m) {
    i[h.index] !== h.handler && n.handlerEntries.delete(m);
  }) : n.handlerEntries.clear()), n.handlersLength = s;
}
class Ld {
  constructor() {
    this.handlers = [], this[ua] = {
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
    const c = {
      fulfilled: n,
      rejected: i,
      synchronous: s ? s.synchronous : !1,
      runWhen: s ? s.runWhen : null
    }, h = this[ua];
    this.handlers == null && (this.handlers = []), ca(this, h);
    const m = h.nextId++;
    return this.handlers.push(c), h.handlerEntries.set(m, {
      handler: c,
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
    const i = this[ua];
    ca(this, i);
    const s = i.handlerEntries.get(n);
    if (s) {
      if (i.handlerEntries.delete(n), this.handlers[s.index] !== s.handler)
        return;
      this.handlers[s.index] = null, i.iterationDepth || (Td(this.handlers), i.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], ca(this, this[ua]));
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
    const i = this[ua];
    ca(this, i), i.iterationDepth++;
    try {
      rt.forEach(this.handlers, function(c) {
        c !== null && n(c);
      });
    } finally {
      --i.iterationDepth || (ca(this, i), Td(this.handlers), i.handlersLength = df(this.handlers));
    }
  }
}
const eu = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, Xb = typeof URLSearchParams < "u" ? URLSearchParams : tu, Qb = typeof FormData < "u" ? FormData : null, Jb = typeof Blob < "u" ? Blob : null, Zb = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Xb,
    FormData: Qb,
    Blob: Jb
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, nu = typeof window < "u" && typeof document < "u", Ml = typeof navigator == "object" && navigator || void 0, ty = nu && (!Ml || ["ReactNative", "NativeScript", "NS"].indexOf(Ml.product) < 0), ey = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", ny = nu && window.location.href || "http://localhost", ry = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: nu,
  hasStandardBrowserEnv: ty,
  hasStandardBrowserWebWorkerEnv: ey,
  navigator: Ml,
  origin: ny
}, Symbol.toStringTag, { value: "Module" })), vn = {
  ...ry,
  ...Zb
};
function oy(e, n) {
  return Yi(e, new vn.classes.URLSearchParams(), {
    visitor: function(i, s, c, h) {
      return vn.isNode && rt.isBuffer(i) ? (this.append(s, i.toString("base64")), !1) : h.defaultVisitor.apply(this, arguments);
    },
    ...n
  });
}
const Pd = sf;
function pf(e) {
  if (e > Pd)
    throw new Zt(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + Pd,
      Zt.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function ay(e) {
  const n = [], i = /[^.[\]]+|\[([^.[\]]*)]/g;
  let s;
  for (; (s = i.exec(e)) !== null; )
    pf(n.length), n.push(s[0] === "[]" ? "" : s[1] || s[0]);
  return n;
}
function iy(e) {
  const n = {}, i = Object.keys(e);
  let s;
  const c = i.length;
  let h;
  for (s = 0; s < c; s++)
    h = i[s], n[h] = e[h];
  return n;
}
function ff(e) {
  function n(i, s, c, h) {
    pf(h);
    let m = i[h++];
    if (m === "__proto__") return !0;
    const y = Number.isFinite(+m), v = h >= i.length;
    return m = !m && rt.isArray(c) ? c.length : m, v ? (rt.hasOwnProp(c, m) ? c[m] = rt.isArray(c[m]) ? c[m].concat(s) : [c[m], s] : c[m] = s, !y) : ((!rt.hasOwnProp(c, m) || !rt.isObject(c[m])) && (c[m] = []), n(i, s, c[m], h) && rt.isArray(c[m]) && (c[m] = iy(c[m])), !y);
  }
  if (rt.isFormData(e) && rt.isFunction(e.entries)) {
    const i = {};
    return rt.forEachEntry(e, (s, c) => {
      n(ay(s), c, i, 0);
    }), i;
  }
  return null;
}
const hf = Object.freeze([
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
]), $o = (e, n) => e != null && rt.hasOwnProp(e, n) ? e[n] : void 0;
function sy(e, n, i) {
  if (rt.isString(e))
    try {
      return (n || JSON.parse)(e), rt.trim(e);
    } catch (s) {
      if (s.name !== "SyntaxError")
        throw s;
    }
  return (i || JSON.stringify)(e);
}
const Sa = {
  transitional: eu,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(n, i) {
      const s = i.getContentType() || "", c = s.indexOf("application/json") > -1, h = rt.isObject(n);
      if (h && rt.isHTMLForm(n) && (n = new FormData(n)), rt.isFormData(n))
        return c ? JSON.stringify(ff(n)) : n;
      if (rt.isArrayBuffer(n) || rt.isBuffer(n) || rt.isStream(n) || rt.isFile(n) || rt.isBlob(n) || rt.isReadableStream(n))
        return n;
      if (rt.isArrayBufferView(n))
        return n.buffer;
      if (rt.isURLSearchParams(n))
        return i.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), n.toString();
      let y;
      if (h) {
        const v = $o(this, "formSerializer");
        if (s.indexOf("application/x-www-form-urlencoded") > -1)
          return oy(n, v).toString();
        if ((y = rt.isFileList(n)) || s.indexOf("multipart/form-data") > -1) {
          const E = $o(this, "env"), C = E && E.FormData;
          return Yi(
            y ? { "files[]": n } : n,
            C && new C(),
            v
          );
        }
      }
      return h || c ? (i.setContentType("application/json", !1), sy(n)) : n;
    }
  ],
  transformResponse: [
    function(n) {
      const i = $o(this, "transitional") || Sa.transitional, s = i && i.forcedJSONParsing, c = $o(this, "responseType"), h = c === "json";
      if (rt.isResponse(n) || rt.isReadableStream(n))
        return n;
      if (n && rt.isString(n) && (s && !c || h)) {
        const y = !(i && i.silentJSONParsing) && h;
        try {
          return JSON.parse(n, $o(this, "parseReviver"));
        } catch (v) {
          if (y)
            throw v.name === "SyntaxError" ? Zt.from(v, Zt.ERR_BAD_RESPONSE, this, null, $o(this, "response")) : v;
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
    FormData: vn.classes.FormData,
    Blob: vn.classes.Blob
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
rt.forEach(hf, (e) => {
  Sa.headers[e] = {};
});
function il(e, n) {
  const i = this || Sa, s = n || i, c = An.from(s.headers);
  let h = s.data;
  return rt.forEach(e, function(y) {
    h = y.call(i, h, c.normalize(), n ? n.status : void 0);
  }), c.normalize(), h;
}
function mf(e) {
  return !!(e && e.__CANCEL__);
}
let Ca = class extends Zt {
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
function gf(e, n, i) {
  const s = i.config.validateStatus;
  !i.status || !s || s(i.status) ? e(i) : n(new Zt(
    "Request failed with status code " + i.status,
    i.status >= 400 && i.status < 500 ? Zt.ERR_BAD_REQUEST : Zt.ERR_BAD_RESPONSE,
    i.config,
    i.request,
    i
  ));
}
const ly = /[\t\n\r]/g;
function bf(e) {
  if (typeof e != "string")
    return e;
  let n = 0;
  for (; n < e.length && e.charCodeAt(n) <= 32; )
    n++;
  return e.slice(n).replace(ly, "");
}
function sl(e) {
  const n = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return n && n[1] || "";
}
function uy(e, n) {
  e = e || 10;
  const i = new Array(e), s = new Array(e);
  let c = 0, h = 0, m;
  return n = n !== void 0 ? n : 1e3, function(v) {
    const E = Date.now(), C = s[h];
    m || (m = E), i[c] = v, s[c] = E;
    let A = h, x = 0;
    for (; A !== c; )
      x += i[A++], A = A % e;
    if (c = (c + 1) % e, c === h && (h = (h + 1) % e), E - m < n)
      return;
    const F = C && E - C;
    return F ? Math.round(x * 1e3 / F) : void 0;
  };
}
function cy(e, n) {
  let i = 0, s = 1e3 / n, c, h;
  const m = (C, A = Date.now()) => {
    i = A, c = null, h && (clearTimeout(h), h = null), e(...C);
  };
  return [(...C) => {
    const A = Date.now(), x = A - i;
    x >= s ? m(C, A) : (c = C, h || (h = setTimeout(() => {
      h = null, m(c);
    }, s - x)));
  }, () => c && m(c), (...C) => m(C)];
}
const Fi = (e, n, i = 3) => {
  let s = 0;
  const c = uy(50, 250);
  return cy((h) => {
    if (!h || !rt.isNumber(h.loaded))
      return;
    const m = h.loaded, y = h.lengthComputable ? h.total : void 0, v = Math.max(0, y != null ? Math.min(m, y) : m), E = Math.max(0, v - s), C = c(E);
    s = Math.max(s, v);
    const A = {
      loaded: v,
      total: y,
      progress: y ? v / y : void 0,
      bytes: E,
      rate: C || void 0,
      estimated: C && y ? (y - v) / C : void 0,
      event: h,
      lengthComputable: y != null,
      [n ? "download" : "upload"]: !0
    };
    e(A);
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
}, Nd = (e, n = rt.asap) => (...i) => n(() => e(...i)), dy = vn.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, n) => (i) => (i = new URL(i, vn.origin), e.protocol === i.protocol && e.host === i.host && (n || e.port === i.port)))(
  new URL(vn.origin),
  vn.navigator && /(msie|trident)/i.test(vn.navigator.userAgent)
) : () => !0, py = vn.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, n, i, s, c, h, m) {
      if (typeof document > "u") return;
      const y = [`${e}=${encodeURIComponent(n)}`];
      rt.isNumber(i) && y.push(`expires=${new Date(i).toUTCString()}`), rt.isString(s) && y.push(`path=${s}`), rt.isString(c) && y.push(`domain=${c}`), h === !0 && y.push("secure"), rt.isString(m) && y.push(`SameSite=${m}`), document.cookie = y.join("; ");
    },
    read(e) {
      if (typeof document > "u") return null;
      const n = document.cookie.split(";");
      for (let i = 0; i < n.length; i++) {
        const s = n[i].replace(/^\s+/, ""), c = s.indexOf("=");
        if (c !== -1 && s.slice(0, c) === e)
          try {
            return decodeURIComponent(s.slice(c + 1));
          } catch {
            return s.slice(c + 1);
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
function fy(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function hy(e, n) {
  if (!n)
    return e;
  let i = e.length;
  for (; i > 0 && e.charCodeAt(i - 1) === 47; )
    i--;
  return e.slice(0, i) + "/" + n.replace(/^\/+/, "");
}
const my = /^https?:(?!\/\/)/i;
function gy(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (n, i, s = "") => `${i}${s}${Ii}`);
}
function by(e) {
  const n = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Ii}@`), i = n.indexOf("#"), c = (i === -1 ? n : n.slice(0, i)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${Ii}`
  );
  return i === -1 ? c : `${c}#${gy(n.slice(i + 1))}`;
}
function $d(e, n) {
  if (typeof e == "string") {
    const i = bf(e);
    if (my.test(i))
      throw new Zt(
        `Invalid URL ${JSON.stringify(by(i))}: missing "//" after protocol`,
        Zt.ERR_INVALID_URL,
        n
      );
  }
}
function yf(e, n, i, s) {
  $d(n, s);
  let c = !fy(n);
  return e && (c || i === !1) ? ($d(e, s), hy(e, n)) : n;
}
const Id = (e) => e instanceof An ? { ...e } : e, yy = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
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
  function s(C, A, x, F) {
    return rt.isPlainObject(C) && rt.isPlainObject(A) ? rt.merge.call({ caseless: F }, C, A) : rt.isPlainObject(A) ? rt.merge({}, A) : rt.isArray(A) ? A.slice() : A;
  }
  function c(C, A, x, F) {
    if (rt.isUndefined(A)) {
      if (!rt.isUndefined(C))
        return s(void 0, C, x, F);
    } else return s(C, A, x, F);
  }
  function h(C, A) {
    if (!rt.isUndefined(A))
      return s(void 0, A);
  }
  function m(C, A) {
    if (rt.isUndefined(A)) {
      if (!rt.isUndefined(C))
        return s(void 0, C);
    } else return s(void 0, A);
  }
  function y(C) {
    const A = rt.hasOwnProp(n, "transitional") ? n.transitional : void 0;
    if (!rt.isUndefined(A))
      if (rt.isPlainObject(A)) {
        if (rt.hasOwnProp(A, C))
          return A[C];
      } else
        return;
    const x = rt.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (rt.isPlainObject(x) && rt.hasOwnProp(x, C))
      return x[C];
  }
  function v(C, A, x) {
    if (rt.hasOwnProp(n, x))
      return s(C, A);
    if (rt.hasOwnProp(e, x))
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
    headers: (C, A, x) => c(Id(C), Id(A), x, !0)
  };
  return rt.forEach(yy({ ...e, ...n }), function(A) {
    if (A === "__proto__" || A === "constructor" || A === "prototype") return;
    const x = rt.hasOwnProp(E, A) ? E[A] : c, F = rt.hasOwnProp(e, A) ? e[A] : void 0, B = rt.hasOwnProp(n, A) ? n[A] : void 0, R = x(F, B, A);
    rt.isUndefined(R) && x !== v || (i[A] = R);
  }), rt.hasOwnProp(n, "validateStatus") && rt.isUndefined(n.validateStatus) && y("validateStatusUndefinedResolves") === !1 && (rt.hasOwnProp(e, "validateStatus") ? i.validateStatus = s(void 0, e.validateStatus) : delete i.validateStatus), i;
}
const _y = ["content-type", "content-length"];
function vy(e, n, i) {
  if (i !== "content-only") {
    e.set(n);
    return;
  }
  Object.entries(n || {}).forEach(([s, c]) => {
    _y.includes(s.toLowerCase()) && e.set(s, c);
  });
}
const wy = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (n, i) => String.fromCharCode(parseInt(i, 16))
);
function _f(e) {
  const n = go({}, e), i = (x) => rt.hasOwnProp(n, x) ? n[x] : void 0, s = i("data");
  let c = i("withXSRFToken");
  const h = i("xsrfHeaderName"), m = i("xsrfCookieName");
  let y = i("headers");
  const v = i("auth"), E = i("baseURL"), C = i("allowAbsoluteUrls"), A = i("url");
  if (n.headers = y = An.from(y), n.url = cf(
    yf(E, A, C, n),
    i("params"),
    i("paramsSerializer")
  ), v) {
    const x = rt.getSafeProp(v, "username") || "", F = rt.getSafeProp(v, "password") || "";
    try {
      y.set(
        "Authorization",
        "Basic " + btoa(x + ":" + (F ? wy(F) : ""))
      );
    } catch (B) {
      throw Zt.from(B, Zt.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (rt.isFormData(s)) {
    const x = rt.getSafeProp(s, "getHeaders");
    vn.hasStandardBrowserEnv || vn.hasStandardBrowserWebWorkerEnv || rt.isReactNative(s) ? y.setContentType(void 0) : rt.isFunction(x) && vy(y, x.call(s), i("formDataHeaderPolicy"));
  }
  if (vn.hasStandardBrowserEnv && (rt.isFunction(c) && (c = c(n)), c === !0 || c == null && dy(n.url))) {
    const F = h && m && py.read(m);
    F && y.set(h, F);
  }
  return n;
}
const xy = typeof XMLHttpRequest < "u", ky = xy && function(e) {
  return new Promise(function(i, s) {
    const c = _f(e);
    let h = c.data;
    const m = An.from(c.headers).normalize();
    let { responseType: y, onUploadProgress: v, onDownloadProgress: E } = c, C, A, x, F, B, R;
    function V() {
      F && F(), B && B(), c.cancelToken && c.cancelToken.unsubscribe(C), c.signal && c.signal.removeEventListener("abort", C);
    }
    let O = new XMLHttpRequest();
    O.open(c.method.toUpperCase(), c.url, !0), O.timeout = c.timeout;
    function D(X) {
      if (!O)
        return;
      if (O.status === 0 && (sl(bf(c.url)) || sl(vn.origin)) !== "file" && !(O.responseURL && O.responseURL.startsWith("file:"))) {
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
        data: !y || y === "text" || y === "json" ? O.responseText : O.response,
        status: O.status,
        statusText: O.statusText,
        headers: ct,
        config: e,
        request: O
      };
      gf(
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
      let ct = c.timeout ? "timeout of " + c.timeout + "ms exceeded" : "timeout exceeded";
      const gt = c.transitional || eu;
      c.timeoutErrorMessage && (ct = c.timeoutErrorMessage), s(
        new Zt(
          ct,
          gt.clarifyTimeoutError ? Zt.ETIMEDOUT : Zt.ECONNABORTED,
          e,
          O
        )
      ), V(), O = null;
    }, h === void 0 && m.setContentType(null), "setRequestHeader" in O && rt.forEach(of(m), function(ct, gt) {
      O.setRequestHeader(gt, ct);
    }), rt.isUndefined(c.withCredentials) || (O.withCredentials = !!c.withCredentials), y && y !== "json" && (O.responseType = c.responseType), E && ([x, B, R] = Fi(
      E,
      !0
    ), O.addEventListener("progress", x)), v && O.upload && ([A, F] = Fi(v), O.upload.addEventListener("progress", A), O.upload.addEventListener("loadend", F)), (c.cancelToken || c.signal) && (C = (X) => {
      O && (s(!X || X.type ? new Ca(null, e, O) : X), O.abort(), V(), O = null);
    }, c.cancelToken && c.cancelToken.subscribe(C), c.signal && (c.signal.aborted ? C() : c.signal.addEventListener("abort", C)));
    const Q = sl(c.url);
    if (Q && !vn.protocols.includes(Q)) {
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
}, Ey = (e, n) => {
  if (e = e ? e.filter(Boolean) : [], !n && !e.length)
    return;
  const i = new AbortController();
  let s = !1;
  const c = function(v) {
    if (!s) {
      s = !0, m();
      const E = v instanceof Error ? v : this.reason;
      i.abort(
        E instanceof Zt ? E : new Ca(E instanceof Error ? E.message : E)
      );
    }
  };
  let h = n && setTimeout(() => {
    h = null, c(new Zt(`timeout of ${n}ms exceeded`, Zt.ETIMEDOUT));
  }, n);
  const m = () => {
    e && (h && clearTimeout(h), h = null, e.forEach((v) => {
      v.unsubscribe ? v.unsubscribe(c) : v.removeEventListener("abort", c);
    }), e = null);
  };
  e.forEach((v) => {
    if (!s) {
      if (v.aborted) {
        c.call(v);
        return;
      }
      v.addEventListener("abort", c, { once: !0 });
    }
  });
  const { signal: y } = i;
  return y.unsubscribe = () => rt.asap(m), y;
}, Sy = function* (e, n) {
  let i = e.byteLength;
  if (i < n) {
    yield e;
    return;
  }
  let s = 0, c;
  for (; s < i; )
    c = s + n, yield e.slice(s, c), s = c;
}, Cy = async function* (e, n) {
  for await (const i of Oy(e))
    yield* Sy(i, n);
}, Oy = async function* (e) {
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
}, Fd = (e, n, i, s) => {
  const c = Cy(e, n);
  let h = 0, m, y = (v) => {
    m || (m = !0, s && s(v));
  };
  return new ReadableStream(
    {
      async pull(v) {
        try {
          const { done: E, value: C } = await c.next();
          if (E) {
            y(), v.close();
            return;
          }
          let A = C.byteLength;
          if (i) {
            let x = h += A;
            i(x);
          }
          v.enqueue(new Uint8Array(C));
        } catch (E) {
          throw y(E), E;
        }
      },
      cancel(v) {
        return y(v), c.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, qd = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, vf = (e, n, i) => n + 2 < i && qd(e.charCodeAt(n + 1)) && qd(e.charCodeAt(n + 2)), zd = (e) => e <= 57 ? e - 48 : (e & 223) - 55, Dy = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, My = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, Ry = (e) => {
  const n = Math.floor(e / 4), i = e % 4;
  return n * 3 + (i === 2 ? 1 : i === 3 ? 2 : 0);
}, Ty = (e) => {
  const n = e.length;
  let i = 0;
  return n > 0 && e.charCodeAt(n - 1) === 61 && (i++, n > 1 && e.charCodeAt(n - 2) === 61 && i++), Math.floor((n - i) * 3 / 4);
}, Ly = (e) => {
  const n = e.length;
  let i = 0, s = 0, c = !1;
  for (let h = 0; h < n; h++) {
    let m = e.charCodeAt(h);
    if (m === 37 && vf(e, h, n) && (m = zd(e.charCodeAt(h + 1)) * 16 + zd(e.charCodeAt(h + 2)), h += 2), !My(m)) {
      if (m === 61) {
        s++;
        continue;
      }
      if (!Dy(m) || s > 0) {
        c = !0;
        continue;
      }
      i++;
    }
  }
  return c || s > 2 || s > 0 && (i + s) % 4 !== 0 || i % 4 === 1 ? Ty(e) : Ry(i);
}, Py = (e, n) => {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const i = e.indexOf(",");
  if (i < 0) return 0;
  const s = e.slice(5, i), c = e.slice(i + 1);
  if (/;base64/i.test(s))
    return n(c);
  let m = 0;
  for (let y = 0, v = c.length; y < v; y++) {
    const E = c.charCodeAt(y);
    if (E === 37 && vf(c, y, v))
      m += 1, y += 2;
    else if (E < 128)
      m += 1;
    else if (E < 2048)
      m += 2;
    else if (E >= 55296 && E <= 56319 && y + 1 < v) {
      const C = c.charCodeAt(y + 1);
      C >= 56320 && C <= 57343 ? (m += 4, y++) : m += 3;
    } else
      m += 3;
  }
  return m;
};
function Ay(e) {
  const n = typeof e == "string" ? e.indexOf("#") : -1;
  return Py(
    n === -1 ? e : e.slice(0, n),
    Ly
  );
}
const ru = "1.20.0", jd = 64 * 1024, Ny = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: xi } = rt, $y = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (n, i) => String.fromCharCode(parseInt(i, 16))
), Ud = (e) => {
  if (!rt.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Bd = (e, ...n) => {
  try {
    return !!e(...n);
  } catch {
    return !1;
  }
}, Iy = (e) => {
  const n = e.indexOf("://");
  let i = e;
  return n !== -1 && (i = i.slice(n + 3)), i.includes("@") || i.includes(":");
}, Fy = (e) => {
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
  const { fetch: c, Request: h, Response: m } = e, y = c ? xi(c) : typeof fetch == "function", v = xi(h), E = xi(m);
  if (!y)
    return !1;
  const C = y && xi(i), A = y && (typeof s == "function" ? /* @__PURE__ */ ((O) => (D) => O.encode(D))(new s()) : async (O) => new Uint8Array(await new h(O).arrayBuffer())), x = v && C && Bd(() => {
    let O = !1;
    const D = new h(vn.origin, {
      body: new i(),
      method: "POST",
      get duplex() {
        return O = !0, "half";
      }
    }), Q = D.headers.has("Content-Type");
    return D.body != null && D.body.cancel(), O && !Q;
  }), F = E && C && Bd(() => rt.isReadableStream(new m("").body)), B = {
    stream: F && ((O) => O.body)
  };
  y && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((O) => {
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
      return (await new h(vn.origin, {
        method: "POST",
        body: O
      }).arrayBuffer()).byteLength;
    if (rt.isArrayBufferView(O) || rt.isArrayBuffer(O))
      return O.byteLength;
    if (rt.isURLSearchParams(O) && (O = O + ""), rt.isString(O))
      return (await A(O)).byteLength;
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
      responseType: Pt,
      headers: Ut,
      withCredentials: ee = "same-origin",
      fetchOptions: ne,
      maxContentLength: pt,
      maxBodyLength: be,
      maxRedirects: yt
    } = _f(O);
    const Mt = rt.isNumber(pt) && pt > -1, re = rt.isNumber(be) && be > -1, xe = (ue) => rt.hasOwnProp(O, ue) ? O[ue] : void 0;
    let Et = c || fetch;
    Pt = Pt ? (Pt + "").toLowerCase() : "text";
    let de = Ey(
      [ct, gt && gt.toAbortSignal()],
      J
    ), qt = null;
    const he = de && de.unsubscribe && (() => {
      de.unsubscribe();
    });
    let Re, $e = null;
    const Le = () => new Zt(
      "Request body larger than maxBodyLength limit",
      Zt.ERR_BAD_REQUEST,
      O,
      qt
    );
    try {
      let ue;
      const ye = xe("auth");
      if (ye) {
        const wt = rt.getSafeProp(ye, "username") || "", W = rt.getSafeProp(ye, "password") || "";
        ue = {
          username: wt,
          password: W
        };
      }
      if (Iy(D)) {
        const wt = new URL(D, vn.origin);
        if (!ue && (wt.username || wt.password)) {
          const W = Ud(wt.username), U = Ud(wt.password);
          ue = {
            username: W,
            password: U
          };
        }
        (wt.username || wt.password) && (wt.username = "", wt.password = "", D = wt.href);
      }
      if (ue && (Ut.delete("authorization"), Ut.set(
        "Authorization",
        "Basic " + btoa($y((ue.username || "") + ":" + (ue.password || "")))
      )), Mt && typeof D == "string" && D.startsWith("data:") && Ay(D) > pt)
        throw new Zt(
          "maxContentLength size of " + pt + " exceeded",
          Zt.ERR_BAD_RESPONSE,
          O,
          qt
        );
      if (re && Q !== "get" && Q !== "head") {
        const wt = await R(X);
        if (typeof wt == "number" && isFinite(wt) && (Re = wt, wt > be))
          throw Le();
      }
      const _t = re && (rt.isReadableStream(X) || rt.isStream(X)), z = (wt, W, U) => Fd(
        wt,
        jd,
        (dt) => {
          if (re && dt > be)
            throw $e = Le();
          W && W(dt);
        },
        U
      );
      if (x && Q !== "get" && Q !== "head" && (vt || _t)) {
        if (Re = Re ?? await V(Ut, X), Re !== 0 || _t) {
          let wt = new h(D, {
            method: "POST",
            body: X,
            duplex: "half"
          }), W;
          if (rt.isFormData(X) && (W = wt.headers.get("content-type")) && Ut.setContentType(W), wt.body) {
            const [U, dt] = vt && Ad(
              Re,
              Fi(Nd(vt))
            ) || [];
            X = z(wt.body, U, dt);
          }
        }
      } else if (_t && !v && C && Q !== "get" && Q !== "head")
        X = z(X);
      else if (_t && v && !x && Q !== "get" && Q !== "head")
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
      Ut.set("User-Agent", "axios/" + ru, !1);
      const at = ne == null ? ne : Object.assign(/* @__PURE__ */ Object.create(null), ne);
      at && (delete at.body, delete at.headers, delete at.method, delete at.signal, delete at.duplex, delete at.credentials);
      const Ft = Object.assign(/* @__PURE__ */ Object.create(null), at, {
        signal: de,
        method: Q.toUpperCase(),
        headers: of(Ut.normalize()),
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
        if (wt != null && wt > pt)
          throw new Zt(
            "maxContentLength size of " + pt + " exceeded",
            Zt.ERR_BAD_RESPONSE,
            O,
            qt
          );
      }
      const Ht = F && (Pt === "stream" || Pt === "response");
      if (F && te.body && (Rt || Mt || Ht && he)) {
        const wt = {};
        ["status", "statusText", "headers"].forEach((ce) => {
          wt[ce] = te[ce];
        });
        const W = rt.toFiniteNumber(Qt.getContentLength()), [U, dt] = Rt && Ad(
          W,
          Fi(Nd(Rt), !0)
        ) || [];
        let It = 0;
        const se = (ce) => {
          if (Mt && (It = ce, It > pt))
            throw new Zt(
              "maxContentLength size of " + pt + " exceeded",
              Zt.ERR_BAD_RESPONSE,
              O,
              qt
            );
          U && U(ce);
        };
        te = new m(
          Fd(te.body, jd, se, () => {
            dt && dt(), he && he();
          }),
          wt
        );
      }
      Pt = Pt || "text";
      let $t = await B[rt.findKey(B, Pt) || "text"](
        te,
        O
      );
      if (Mt && !F && !Ht) {
        let wt;
        if ($t != null && (typeof $t.byteLength == "number" ? wt = $t.byteLength : typeof $t.size == "number" ? wt = $t.size : typeof $t == "string" && (wt = typeof s == "function" ? new s().encode($t).byteLength : $t.length)), typeof wt == "number" && wt > pt)
          throw new Zt(
            "maxContentLength size of " + pt + " exceeded",
            Zt.ERR_BAD_RESPONSE,
            O,
            qt
          );
      }
      return !Ht && he && he(), await new Promise((wt, W) => {
        gf(wt, W, {
          data: $t,
          headers: An.from(te.headers),
          status: te.status,
          statusText: te.statusText,
          config: O,
          request: qt
        });
      });
    } catch (ue) {
      if (he && he(), de && de.aborted && de.reason instanceof Zt) {
        const ye = de.reason;
        throw ye.config = O, qt && (ye.request = qt), ue !== ye && Object.defineProperty(ye, "cause", {
          __proto__: null,
          value: ue,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), ye;
      }
      if ($e)
        throw qt && !$e.request && ($e.request = qt), $e;
      if (ue instanceof Zt)
        throw qt && !ue.request && (ue.request = qt), ue;
      if (ue && ue.name === "TypeError" && /Load failed|fetch/i.test(ue.message)) {
        const ye = new Zt(
          "Network Error",
          Zt.ERR_NETWORK,
          O,
          qt,
          ue && ue.response
        );
        throw Object.defineProperty(ye, "cause", {
          __proto__: null,
          value: ue.cause || ue,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), ye;
      }
      throw Zt.from(ue, ue && ue.code, O, qt, ue && ue.response);
    }
  };
}, qy = /* @__PURE__ */ new Map(), wf = (e) => {
  let n = e && e.env || {};
  const { fetch: i, Request: s, Response: c } = n, h = [s, c, i];
  let m = h.length, y = m, v, E, C = qy;
  for (; y--; )
    v = h[y], E = C.get(v), E === void 0 && C.set(v, E = y ? /* @__PURE__ */ new Map() : Fy(n)), C = E;
  return E;
};
wf();
const ou = {
  http: Wb,
  xhr: ky,
  fetch: {
    get: wf
  }
};
rt.forEach(ou, (e, n) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: n });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: n });
  }
});
const Hd = (e) => `- ${e}`, zy = (e) => rt.isFunction(e) || e === null || e === !1;
function jy(e, n) {
  e = rt.isArray(e) ? e : [e];
  const { length: i } = e;
  let s, c;
  const h = {};
  for (let m = 0; m < i; m++) {
    s = e[m];
    let y;
    if (c = s, !zy(s) && (c = ou[(y = String(s)).toLowerCase()], c === void 0))
      throw new Zt(`Unknown adapter '${y}'`);
    if (c && (rt.isFunction(c) || (c = c.get(n))))
      break;
    h[y || "#" + m] = c;
  }
  if (!c) {
    const m = Object.entries(h).map(
      ([v, E]) => `adapter ${v} ` + (E === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let y = i ? m.length > 1 ? `since :
` + m.map(Hd).join(`
`) : " " + Hd(m[0]) : "as no adapter specified";
    throw new Zt(
      "There is no suitable adapter to dispatch the request " + y,
      Zt.ERR_NOT_SUPPORT
    );
  }
  return c;
}
const xf = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: jy,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: ou
};
function ll(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Ca(null, e);
}
function ul(e) {
  const n = rt.toSafeFlatObject(e);
  return ll(n), n.headers = An.from(rt.getSafeProp(n, "headers")), n.data = il.call(n, n.transformRequest), ["post", "put", "patch"].indexOf(n.method) !== -1 && n.headers.setContentType("application/x-www-form-urlencoded", !1), xf.getAdapter(n.adapter || Sa.adapter, n)(n).then(
    function(c) {
      ll(n), n.response = c;
      try {
        c.data = il.call(n, n.transformResponse, c);
      } finally {
        delete n.response;
      }
      return c.headers = An.from(c.headers), c;
    },
    function(c) {
      if (!mf(c) && (ll(n), c && c.response)) {
        n.response = c.response;
        try {
          c.response.data = il.call(
            n,
            n.transformResponse,
            c.response
          );
        } finally {
          delete n.response;
        }
        c.response.headers = An.from(c.response.headers);
      }
      return Promise.reject(c);
    }
  );
}
const Gi = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, n) => {
  Gi[e] = function(s) {
    return typeof s === e || "a" + (n < 1 ? "n " : " ") + e;
  };
});
const Vd = {};
Gi.transitional = function(n, i, s) {
  function c(h, m) {
    return "[Axios v" + ru + "] Transitional option '" + h + "'" + m + (s ? ". " + s : "");
  }
  return (h, m, y) => {
    if (n === !1)
      throw new Zt(
        c(m, " has been removed" + (i ? " in " + i : "")),
        Zt.ERR_DEPRECATED
      );
    return i && !Vd[m] && (Vd[m] = !0, console.warn(
      c(
        m,
        " has been deprecated since v" + i + " and will be removed in the near future"
      )
    )), n ? n(h, m, y) : !0;
  };
};
Gi.spelling = function(n) {
  return (i, s) => (console.warn(`${s} is likely a misspelling of ${n}`), !0);
};
function Uy(e, n, i) {
  if (typeof e != "object" || e === null)
    throw new Zt("options must be an object", Zt.ERR_BAD_OPTION_VALUE);
  const s = Object.keys(e);
  let c = s.length;
  for (; c-- > 0; ) {
    const h = s[c], m = Object.prototype.hasOwnProperty.call(n, h) ? n[h] : void 0;
    if (m) {
      const y = e[h], v = y === void 0 || m(y, h, e);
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
const Li = {
  assertOptions: Uy,
  validators: Gi
}, Ln = Li.validators;
let fo = class {
  constructor(n) {
    this.defaults = n || {}, this.interceptors = {
      request: new Ld(),
      response: new Ld()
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
          let c = {};
          Error.captureStackTrace ? Error.captureStackTrace(c) : c = new Error();
          const h = c.stack;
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
`, y + 1), E = v === -1 ? "" : m.slice(v + 1);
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
    const { transitional: s, paramsSerializer: c, headers: h } = i;
    s !== void 0 && Li.assertOptions(
      s,
      {
        silentJSONParsing: Ln.transitional(Ln.boolean),
        forcedJSONParsing: Ln.transitional(Ln.boolean),
        clarifyTimeoutError: Ln.transitional(Ln.boolean),
        legacyInterceptorReqResOrdering: Ln.transitional(Ln.boolean),
        advertiseZstdAcceptEncoding: Ln.transitional(Ln.boolean),
        validateStatusUndefinedResolves: Ln.transitional(Ln.boolean)
      },
      !1
    ), c != null && (rt.isFunction(c) ? i.paramsSerializer = {
      serialize: c
    } : Li.assertOptions(
      c,
      {
        encode: Ln.function,
        serialize: Ln.function
      },
      !0
    )), i.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? i.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : i.allowAbsoluteUrls = !0), Li.assertOptions(
      i,
      {
        baseUrl: Ln.spelling("baseURL"),
        withXsrfToken: Ln.spelling("withXSRFToken")
      },
      !0
    ), i.method = (rt.getSafeProp(i, "method") || rt.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let m = h && rt.merge(h.common, h[i.method]);
    h && rt.forEach(hf.concat("common"), (B) => {
      delete h[B];
    }), i.headers = An.concat(m, h);
    const y = [];
    let v = !0;
    this.interceptors.request.forEach(function(R) {
      if (typeof R.runWhen == "function" && R.runWhen(i) === !1)
        return;
      v = v && R.synchronous;
      const V = i.transitional || eu;
      V && V.legacyInterceptorReqResOrdering ? y.unshift(R.fulfilled, R.rejected) : y.push(R.fulfilled, R.rejected);
    });
    const E = [];
    this.interceptors.response.forEach(function(R) {
      E.push(R.fulfilled, R.rejected);
    });
    let C, A = 0, x;
    if (!v) {
      const B = [ul.bind(this), void 0];
      for (B.unshift(...y), B.push(...E), x = B.length, C = Promise.resolve(i); A < x; )
        C = C.then(B[A++], B[A++]);
      return C;
    }
    x = y.length;
    let F = i;
    for (; A < x; ) {
      const B = y[A++], R = y[A++];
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
            () => ul.call(this, F)
          ));
        } catch (O) {
          C = Promise.reject(O);
        }
        break;
      }
    }
    if (!C)
      try {
        C = ul.call(this, F);
      } catch (B) {
        C = Promise.reject(B);
      }
    for (A = 0, x = E.length; A < x; )
      C = C.then(E[A++], E[A++]);
    return C;
  }
  getUri(n) {
    n = go(this.defaults, n);
    const i = yf(n.baseURL, n.url, n.allowAbsoluteUrls, n);
    return cf(i, n.params, n.paramsSerializer);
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
    return function(h, m, y) {
      return this.request(
        go(y || {}, {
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
let By = class kf {
  constructor(n) {
    if (typeof n != "function")
      throw new TypeError("executor must be a function.");
    let i;
    this.promise = new Promise(function(h) {
      i = h;
    });
    const s = this;
    this.promise.then((c) => {
      if (!s._listeners) return;
      let h = s._listeners.length;
      for (; h-- > 0; )
        s._listeners[h](c);
      s._listeners = null;
    }), this.promise.then = (c) => {
      let h;
      const m = new Promise((y) => {
        s.subscribe(y), h = y;
      }).then(c);
      return m.cancel = function() {
        s.unsubscribe(h);
      }, m;
    }, n(function(h, m, y) {
      s.reason || (s.reason = new Ca(h, m, y), i(s.reason));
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
      token: new kf(function(c) {
        n = c;
      }),
      cancel: n
    };
  }
};
function Hy(e) {
  return function(i) {
    return e.apply(null, i);
  };
}
function Vy(e) {
  return rt.isObject(e) && e.isAxiosError === !0;
}
const Pi = {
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
Object.entries(Pi).forEach(([e, n]) => {
  Pi[n] === void 0 && (Pi[n] = e);
});
function Ef(e) {
  const n = new fo(e), i = Yp(fo.prototype.request, n);
  return rt.extend(i, fo.prototype, n, { allOwnKeys: !0 }), rt.extend(i, n, null, { allOwnKeys: !0 }), i.create = function(c) {
    return Ef(go(e, c));
  }, i;
}
const un = Ef(Sa);
un.Axios = fo;
un.CanceledError = Ca;
un.CancelToken = By;
un.isCancel = mf;
un.VERSION = ru;
un.toFormData = Yi;
un.AxiosError = Zt;
un.Cancel = un.CanceledError;
un.all = function(n) {
  return Promise.all(n);
};
un.spread = Hy;
un.isAxiosError = Vy;
un.mergeConfig = go;
un.AxiosHeaders = An;
un.formToJSON = (e) => ff(rt.isHTMLForm(e) ? new FormData(e) : e);
un.getAdapter = xf.getAdapter;
un.HttpStatusCode = Pi;
un.default = un;
const {
  Axios: eM,
  AxiosError: nM,
  CanceledError: rM,
  isCancel: oM,
  CancelToken: aM,
  VERSION: iM,
  all: sM,
  Cancel: lM,
  isAxiosError: uM,
  spread: cM,
  toFormData: dM,
  AxiosHeaders: pM,
  HttpStatusCode: fM,
  formToJSON: hM,
  getAdapter: mM,
  mergeConfig: gM,
  create: bM
} = un, Ki = un.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function Wd() {
  const e = "csrftoken=", i = decodeURIComponent(document.cookie).split(";");
  for (let s of i)
    if (s = s.trim(), s.indexOf(e) === 0)
      return s.substring(e.length);
  return "";
}
Ki.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
Ki.interceptors.response.use(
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
function Yd(e, n = {}) {
  const i = Cl(e), s = _e(null), c = _e(null), h = _e(!0), m = Ki.get(i, {
    headers: n
  }).then((y) => (c.value = y.data, h.value = !1, { loading: h, backendError: s, responseData: c })).catch((y) => (s.value = y, h.value = !1, { loading: h, backendError: s, responseData: c }));
  return {
    loading: h,
    backendError: s,
    responseData: c,
    then: (y, v) => m.then(y, v)
  };
}
function Rl(e, n, i = {}) {
  const s = Cl(e), c = _e(null), h = _e(null), m = _e(!0), y = Ki.post(s, Cl(n), {
    headers: i
  }).then((v) => (h.value = v.data, m.value = !1, { loading: m, backendError: c, responseData: h })).catch((v) => (c.value = v, m.value = !1, { loading: m, backendError: c, responseData: h }));
  return {
    loading: m,
    backendError: c,
    responseData: h,
    then: (v, E) => y.then(v, E)
  };
}
const Io = {
  async wspost(e, n, i = {}) {
    const s = {
      Authorization: "Bearer " + window.service_token
    }, { loading: c, backendError: h, responseData: m } = await Rl(
      window.service_url + e,
      n,
      { ...s, ...i }
    );
    if (h.value)
      throw new Error(h.value);
    return { loading: c, responseData: m };
  },
  async wsget(e, n = {}) {
    const i = {
      Authorization: "Bearer " + window.service_token
    }, { loading: s, backendError: c, responseData: h } = await Yd(
      window.service_url + e,
      { ...i, ...n }
    );
    if (c.value)
      throw new Error(c.value);
    return { loading: s, responseData: h };
  },
  async post(e, n, i = {}) {
    const s = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": Wd(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: c, backendError: h, responseData: m } = await Rl(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      n,
      { ...s, ...i }
    );
    if (h.value)
      throw new Error(h.value);
    return { loading: c, responseData: m };
  },
  async get(e, n = {}) {
    const i = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": Wd(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: s, backendError: c, responseData: h } = await Yd(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      { ...i, ...n }
    );
    if (c.value)
      throw new Error(c.value);
    return { loading: s, responseData: h };
  }
}, vr = {
  async getOperationplanDetails(e) {
    return Io.get(
      "operationplan/?reference=" + encodeURIComponent(e.reference),
      {}
    );
  },
  async getOperationplanDetailsBatch(e) {
    const n = e.map((i) => "reference=" + encodeURIComponent(i)).join("&");
    return Io.get("operationplan/?" + n, {});
  },
  async postToEngine(e) {
    const n = {
      Authorization: "Bearer " + window.service_token
    }, { backendError: i } = await Rl(
      (window.svc_url || window.service_url) + "operationplan/",
      e,
      n
    );
    if (i.value)
      throw new Error(i.value);
  },
  async postOperationplanDetails(e) {
    return Io.wspost("operationplan/", e);
  },
  async exportToERP(e) {
    return Io.post("erp/upload/", JSON.stringify(e));
  },
  async getKanbanData(e) {
    const n = new URLSearchParams(e).toString(), i = (location.pathname.startsWith(window.url_prefix) ? location.pathname.substring(window.url_prefix.length) : location.pathname) + "?" + n;
    return Io.get(
      i.startsWith("/") ? i.substring(1) : i,
      {}
    );
  },
  async getCalendarData(e) {
    return Io.get(e, {});
  }
}, Gd = {
  id: -1
};
class yr {
  constructor(n = {}) {
    Object.assign(this, Gd), Object.assign(this, n);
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
    return Object.keys(Gd).every(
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
}, Wy = (e, n) => {
  if (!e) return "";
  const i = new Date(e);
  return moment(i).format(n || window.dateformat);
}, ki = (e) => {
  if (!e) return "";
  if (e instanceof Date) return moment(e).format("YYYY-MM-DDTHH:mm:ss");
  const n = window.datetimeformat || "YYYY-MM-DDTHH:mm:ss", i = moment(e, n, !0);
  if (i.isValid()) return i.format("YYYY-MM-DDTHH:mm:ss");
  const s = window.dateformat || "YYYY-MM-DD", c = moment(e, s, !0);
  if (c.isValid()) return c.format("YYYY-MM-DDTHH:mm:ss");
  const h = moment(e);
  return h.isValid() ? h.format("YYYY-MM-DDTHH:mm:ss") : e;
};
function Yy(e, n = 300) {
  let i;
  return function(...c) {
    const h = () => {
      i = null, e.apply(this, c);
    };
    clearTimeout(i), i = setTimeout(h, n), i || e.apply(this, c);
  };
}
const Je = (e, n = 6) => {
  if (typeof e > "u" || e === "") return "";
  if (e !== "" && e !== null && !isNaN(e) && isFinite(e)) {
    e *= 1;
    const s = e < 0, c = Math.abs(e);
    let h = 0;
    c > 1e5 || n <= 0 ? h = String(parseFloat(c.toFixed())) : c > 1e4 || n <= 1 ? h = String(parseFloat(c.toFixed(1))) : c > 1e3 || n <= 2 ? h = String(parseFloat(c.toFixed(2))) : c > 100 || n <= 3 ? h = String(parseFloat(c.toFixed(3))) : c > 10 || n <= 4 ? h = String(parseFloat(c.toFixed(4))) : c > 1 || n <= 5 ? h = String(parseFloat(c.toFixed(5))) : h = String(parseFloat(c.toFixed(n))), h = (s ? "-" : "") + h;
    const m = jQuery("#grid").jqGrid(
      "getGridRes",
      "formatter.number.decimalSeparator"
    ) || ".";
    m !== "." && (h = h.replace(".", m));
    const y = jQuery("#grid").jqGrid(
      "getGridRes",
      "formatter.number.thousandsSeparator"
    ) || ",";
    if (c >= 1e3) {
      let v = h.lastIndexOf(m);
      v = v > -1 ? v : h.length;
      let E = m === void 0 ? "" : h.substring(v), C = -1, A;
      for (A = v; A > 0; A--)
        C++, C % 3 === 0 && A !== v && (!s || A > 1) && (E = y + E), E = h.charAt(A - 1) + E;
      h = E;
    }
    return h;
  }
  return (e ? e.toLocaleString() : null) || "0";
};
function Tl(e, n = 150) {
  let i;
  return (...s) => {
    clearTimeout(i), i = setTimeout(() => e(...s), n);
  };
}
function _n(e) {
  return e ? String(e).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function Gy(e) {
  return e ? {
    showTooltip: function(n, i) {
      let s = e.select("#tooltip");
      s.empty() && (s = e.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), s.html("" + n).style("display", "block"), this.moveTooltip(i);
    },
    hideTooltip: function(n) {
      e.select("#tooltip").style("display", "none");
      const i = n || e.event;
      if (i && typeof i.stopPropagation == "function")
        try {
          i.stopPropagation();
        } catch {
        }
    },
    moveTooltip: function(n) {
      const i = n || e.event || (typeof window < "u" ? window.event : null);
      if (!i) return;
      const s = i.pageX != null ? i.pageX : 0, c = i.pageY != null ? i.pageY : 0, h = s + 5;
      let m = c - 28;
      const y = e.select("#tooltip");
      if (y.empty() || !y.node()) return;
      const v = window.innerWidth - y.node().offsetWidth - 20, E = window.innerHeight - y.node().offsetHeight - 20;
      if (h > v && (m = c + 5), m > E && (m = c - y.node().offsetHeight - 25), y.style("left", h + "px"), y.style("top", m + "px"), typeof i.stopPropagation == "function")
        try {
          i.stopPropagation();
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
function Sn(e, n) {
  const i = { key: e, fallback: n };
  return document.dispatchEvent(new CustomEvent("preferences:get", { detail: i })), i.value;
}
function Cn(e) {
  document.dispatchEvent(
    new CustomEvent("preferences:set", { detail: { patch: e } })
  );
}
function Sf(e, n) {
  if (!(!e || typeof e != "object")) {
    try {
      if (e.preferences && n) {
        const i = ma();
        i.preferences = {
          ...i.preferences || {},
          [n]: e.preferences
        }, Hp({
          preferences: e.preferences,
          favorites: e.preferences.favorites || {}
        });
      }
    } catch {
    }
    try {
      const i = ma();
      i.syncMenu && i.syncMenu(e);
    } catch {
    }
  }
}
function Ll(e) {
  function n() {
    const h = [];
    for (const [m, y] of Object.entries(e.operationplanChanges))
      y.id = m, h.push(fa({ ...y, id: m }));
    return h;
  }
  function i(h) {
    return h.map((m) => {
      const y = { ...m };
      return delete y.end, delete y.start, y.startdate && (y.startdate = ki(y.startdate)), y.enddate && (y.enddate = ki(y.enddate)), y.operationplan__startdate && (y.operationplan__startdate = ki(y.operationplan__startdate)), y.operationplan__enddate && (y.operationplan__enddate = ki(y.operationplan__enddate)), y;
    });
  }
  async function s() {
    var E, C;
    const h = n();
    if (h.length === 0) return !1;
    const m = Sn("resolveConstraints", 1);
    Ur.isPlanningBoard && m ? await vr.postToEngine({
      resolveConstraints: m === 1,
      propagateFwd: !h.some(
        (A) => "end" in A || "enddate" in A || "operationplan__enddate" in A
      ),
      operationplans: i(h)
    }) : await vr.postToEngine(i(h)), e.operationplanChanges = {}, window.operationplanChanges = {};
    const y = document.getElementById("app"), v = ((E = e.operationplan) == null ? void 0 : E.reference) || ((C = e.operationplan) == null ? void 0 : C.operationplan__reference);
    return y && v && y.dispatchEvent(
      new CustomEvent("saved", { detail: { reference: v } })
    ), !0;
  }
  async function c() {
    const h = n();
    if (!(!h || h.length === 0))
      if (Ur.isPlanningBoard)
        await vr.postToEngine(h), e.undo();
      else {
        const m = i(h);
        try {
          await vr.postOperationplanDetails(m), e.undo();
        } catch (y) {
          e.setError({
            title: "Save failed",
            message: y.message || "Unknown error",
            type: "error"
          });
        }
      }
  }
  return { saveBatchChanges: s, savePendingChanges: c };
}
const cl = window.moment;
function Ai(e) {
  const { saveBatchChanges: n } = Ll(e);
  function i(y, v) {
    ["status", "operationplan__status"].includes(y) ? e.operationplan.status = v : y === "startdate" || y === "operationplan__startdate" ? (e.operationplan.start = v, e.operationplan[y] = v) : y === "enddate" || y === "operationplan__enddate" ? (e.operationplan.end = v, e.operationplan[y] = v) : y === "quantity" || y === "operationplan__quantity" ? (e.operationplan.quantity = parseFloat(v), e.operationplan[y] = parseFloat(v)) : y === "quantity_completed" || y === "operationplan__quantity_completed" ? (e.operationplan.quantity_completed = parseFloat(v), e.operationplan[y] = parseFloat(v)) : ((y === "remark" || y === "operationplan__remark") && (e.operationplan.remark = v), e.operationplan[y] = v);
  }
  function s(y, v) {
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
          E.forEach((C) => window.displayongrid(C, y, v));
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
  async function c(y, v) {
    s(y, v), e.editForm[y] = v;
    const E = e.operationplan.status;
    if (i(y, v), ["status", "operationplan__status"].includes(y) && e.mode === "kanban" && e.moveKanbanCard(e.operationplan.reference, E, v), e.selectedOperationplans.forEach((C) => {
      const A = typeof C == "string" ? C : C.id || C.reference || C.operationplan__reference;
      A && e.trackOperationplanChanges(A, y, v);
    }), e.selectedOperationplans.length === 0) {
      const C = e.operationplan.reference || e.operationplan.id;
      C && C !== -1 && e.trackOperationplanChanges(C, y, v);
    }
    Ur.isPlanningBoard && await n();
  }
  async function h(y) {
    return y === "no_action" || y === "erp_incr_export" ? !1 : (e.selectedOperationplans.forEach((v) => {
      const E = typeof v == "string" ? v : v.id || v.reference || v.operationplan__reference, C = typeof v == "object" && Object.prototype.hasOwnProperty.call(v, "operationplan__status") ? "operationplan__status" : "status";
      e.trackOperationplanChanges(E, C, y), typeof window.displayongrid == "function" && window.displayongrid(E, C, y);
    }), e.operationplan.status = y, e.selectedStatusCounts = {}, e.selectedOperationplans.forEach((v) => {
      var F;
      const E = typeof v == "string" ? v : v.reference || v.operationplan__reference, C = typeof v == "object" && Object.prototype.hasOwnProperty.call(v, "operationplan__status") ? "operationplan__status" : "status", A = typeof v == "string" ? void 0 : v[C], x = ((F = e.operationplanChanges[E]) == null ? void 0 : F[C]) || A || "proposed";
      e.selectedStatusCounts[x] = (e.selectedStatusCounts[x] || 0) + 1;
    }), Ur.isPlanningBoard ? await n() : !1);
  }
  async function m(y, v) {
    if (e.selectedOperationplans.length === 0 || !v) return !1;
    const E = y === "startdate" ? (F) => F.startdate || F.operationplan__startdate || F.start : (F) => F.enddate || F.operationplan__enddate || F.end;
    let C = null;
    if (e.selectedOperationplans.forEach((F) => {
      const B = E(F);
      if (!B) return;
      const R = new cl(B);
      R.isValid() && (C === null ? C = R : y === "startdate" ? R.isBefore(C) && (C = R) : R.isAfter(C) && (C = R));
    }), C === null) return !1;
    const A = new cl(v, "YYYY-MM-DDTHH:mm:ss");
    if (!A.isValid()) return !1;
    const x = A.diff(C);
    return e.selectedOperationplans.forEach((F) => {
      const B = typeof F == "string" ? F : F.reference || F.operationplan__reference, R = E(F);
      if (!R) return;
      const V = new cl(R);
      if (!V.isValid()) return;
      const D = V.clone().add(x, "milliseconds").format("YYYY-MM-DDTHH:mm:ss");
      e.trackOperationplanChanges(B, y, D);
    }), y === "startdate" ? (e.operationplan.start = v, e.operationplan.startdate = v, e.operationplan.operationplan__startdate = v) : (e.operationplan.end = v, e.operationplan.enddate = v, e.operationplan.operationplan__enddate = v), Ur.isPlanningBoard ? await n() : !1;
  }
  return { setEditFormValues: c, setStatus: h, shiftGroupDates: m };
}
const qr = window.moment, Nn = R0("operationplans", {
  state: () => ({
    // Data
    operationplan: new yr(),
    operationplans: {},
    selectedOperationplans: [],
    selectedStatusCounts: {},
    operationplanChanges: {},
    editForm: { quantity: null, startdate: "", enddate: "", remark: "" },
    mode: (() => {
      const e = Sn("mode") ?? window.mode ?? "table";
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
    dataRowHeight: Sn("height", null),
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
    kanbancolumns: Sn("columns") ?? [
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
      this.undo(!1, !1), this.mode = e, window.mode = e, Cn({ mode: e });
    },
    setCalendarMode(e) {
      this.calendarmode = e, Cn({ calendarmode: e });
    },
    setMultipleGanttSelectData(e) {
      this.multipleGanttSelectData = e;
    },
    setGrouping(e) {
      this.grouping = e, Cn({ grouping: e });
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
      var s, c;
      if (this.selectedOperationplans.length = 0, this.selectedOperationplans.push(...fa(i)), e.length === 0)
        this.operationplan = new yr();
      else if (n === !1)
        this.selectedOperationplans.length === 1 && await this.loadOperationplans(i, !0, i);
      else {
        const h = e[0];
        this.loading = !0, this.error.showError = !1;
        try {
          const m = await vr.getOperationplanDetails({
            reference: h
          }), y = fa(m.responseData.value), v = Array.isArray(y) ? y == null ? void 0 : y[0] : y;
          this.selectedOperationplans.length === 1 ? this.operationplan = v ? new yr(v) : new yr() : this.operationplan = new yr();
        } catch (m) {
          console.error("[loadOperationplans] error:", m), this.error = {
            title: "Failed to load operation plans",
            showError: !0,
            message: ((c = (s = m.response) == null ? void 0 : s.data) == null ? void 0 : c.message) || "An error occurred while loading operation plans",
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
        let c = e ? JSON.parse(JSON.stringify(e)) : void 0;
        const h = {
          field: this.groupBy,
          op: this.groupOperator,
          data: s
        };
        c == null ? c = {
          groupOp: "AND",
          rules: [h],
          groups: []
        } : c.groupOp === "AND" ? c.rules.push(h) : c = {
          groupOp: "AND",
          rules: [h],
          groups: [c]
        };
        try {
          const { responseData: m } = await vr.getKanbanData({
            ...n,
            filters: JSON.stringify(c)
          });
          this.kanbanoperationplans[s] = m.value, Sf(m.value, Ur.reportKey);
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
      return this._editComposable || (this._editComposable = Ai(this)), this._editComposable.setStatus(e);
    },
    setKanbanStatus(e, n, i, s, c) {
      var m, y;
      if (!this.kanbancolumns.includes(i)) return;
      (((m = this.operationplan) == null ? void 0 : m.reference) || ((y = this.operationplan) == null ? void 0 : y.operationplan__reference)) === c && (this.operationplan.status = i, Object.prototype.hasOwnProperty.call(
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
      const c = this.kanbanoperationplans[n];
      if (!c || !c.rows) return;
      const h = (E) => E.reference == e || E.operationplan__reference == e || E.id == e, m = [];
      for (let E = c.rows.length - 1; E >= 0; E--)
        h(c.rows[E]) && m.unshift(c.rows.splice(E, 1)[0]);
      if (m.length === 0) return;
      for (const E of m)
        E.status = i, Object.prototype.hasOwnProperty.call(
          E,
          "operationplan__status"
        ) && (E.operationplan__status = i), E.dirty = !0;
      this.kanbanoperationplans[i] || (this.kanbanoperationplans[i] = { rows: [], records: 0 });
      const y = this.kanbanoperationplans[i];
      let v = s;
      (v === null || v < 0 || v > y.rows.length) && (v = v === null ? 0 : y.rows.length), y.rows.splice(v, 0, ...m), c.records -= m.length, y.records += m.length;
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
      const e = Sn("mode");
      e && (this.mode = e);
      const n = Sn("calendarmode");
      n && (this.calendarmode = n);
      const i = Sn("grouping");
      i && (this.grouping = i);
      const s = Sn("groupingdir");
      s && (this.groupingdir = s);
      const c = Sn("sidx");
      c && (this.sidx = c);
      const h = Sn("sord");
      h && (this.sord = h), await this.loadOperationplans();
    },
    setShowTop(e) {
      this.showTop = e, Cn({ showTop: e });
    },
    setShowChildren(e) {
      this.showChildren = e, Cn({ showChildren: e });
    },
    setDataRowHeight(e) {
      this.dataRowHeight = e, Cn({ height: e });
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
      var c, h;
      const i = ((c = this.operationplan) == null ? void 0 : c.reference) || ((h = this.operationplan) == null ? void 0 : h.operationplan__reference);
      this.operationplan = new yr(), this.editForm = {
        setQuantity: null,
        setStart: "",
        setEnd: "",
        setRemark: ""
      }, this.selectedOperationplans = [], this.selectedStatusCounts = {}, this.operationplanChanges = {}, this.multipleGanttSelectData = null, this.multiSelectOperationplans = {}, window.operationplanChanges = fa(this.operationplanChanges);
      const s = document.getElementById("app");
      !e && s && i && s.dispatchEvent(
        new CustomEvent("saved", { detail: { reference: i } })
      ), this.mode === "kanban" && n && this.loadKanbanData();
    },
    async saveOperationplanChanges() {
      return this._saveComposable || (this._saveComposable = Ll(this)), this._saveComposable.savePendingChanges();
    },
    async saveBatchChanges() {
      return this._saveComposable || (this._saveComposable = Ll(this)), this._saveComposable.saveBatchChanges();
    },
    async erpExport() {
      var e, n, i, s, c;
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
        const y = await vr.exportToERP(h);
        ((n = y.responseData) == null ? void 0 : n.value) === "OK" ? (this.exportError = null, this.exportSuccess = !0) : (s = (i = y.responseData) == null ? void 0 : i.value[0]) != null && s.messages ? this.exportError = y.responseData.value[0].messages.join(`
`) : (c = y.responseData) != null && c.value.messages ? this.exportError = y.responseData.value.messages.join(`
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
      let c;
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
            v[3] === "duration" ? (c = new qr.duration(y[v[1]]).asSeconds(), c._d !== "Invalid Date" && (s[v[1]] === null ? s[v[1]] = c : s[v[1]] += c)) : isNaN(parseFloat(y[v[1]])) || (s[v[1]] === null ? s[v[1]] = parseFloat(y[v[1]]) : s[v[1]] += parseFloat(y[v[1]]));
          else if (v[2] === "max")
            ["color", "number", "currency"].indexOf(v[3]) !== -1 && y[v[1]] !== "" ? parseFloat(y[v[1]]) && (s[v[1]] === null ? s[v[1]] = parseFloat(y[v[1]]) : s[v[1]] = Math.max(
              s[v[1]],
              parseFloat(y[v[1]])
            )) : v[3] === "duration" ? (c = new qr.duration(y[v[1]]).asSeconds(), c._d !== "Invalid Date" && (s[v[1]] === null ? s[v[1]] = c : s[v[1]] = Math.max(
              s[v[1]],
              c
            ))) : v[3] === "date" && (h.add(v[1]), c = new qr(y[v[1]], [
              window.datetimeformat,
              qr.ISO_8601
            ]), c._d !== "Invalid Date" && (s[v[1]] === null || c.isAfter(s[v[1]])) && (s[v[1]] = c));
          else if (v[2] === "min") {
            if (["color", "number"].indexOf(v[3]) !== -1 && y[v[1]] !== "")
              c = parseFloat(y[v[1]]), isNaN(c) || (s[v[1]] === null ? s[v[1]] = c : s[v[1]] = Math.min(
                s[v[1]],
                c
              ));
            else if (v[3] === "duration")
              c = new qr.duration(y[v[1]]).asSeconds(), c._d !== "Invalid Date" && (s[v[1]] === null ? s[v[1]] = c : s[v[1]] = Math.min(
                s[v[1]],
                c
              ));
            else if (v[3] === "date") {
              h.add(v[1]);
              const E = new qr(y[v[1]], [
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
      }), s.start = s.startdate || s.operationplan__startdate, s.end = s.enddate || s.operationplan__enddate, h.forEach((y) => {
        s[y] != null && typeof s[y].format == "function" && (s[y] = s[y].format(
          "YYYY-MM-DD[T]HH:mm:ss"
        ));
      });
      const m = /* @__PURE__ */ new Map();
      e.forEach((y) => {
        (y.loadplans || []).forEach((E) => {
          var A;
          const C = (A = E.resource) == null ? void 0 : A.name;
          if (C)
            if (m.has(C)) {
              const x = m.get(C);
              (E.alternates || []).forEach(
                (F) => x.alternates.add(F.name)
              );
            } else {
              const x = /* @__PURE__ */ new Set();
              (E.alternates || []).forEach((F) => x.add(F.name)), m.set(C, {
                resource: E.resource,
                alternates: x
              });
            }
        });
        const v = y.resource || y.resources;
        v && Array.isArray(v) && v.forEach((E) => {
          if (!Array.isArray(E) || E.length < 2) return;
          const C = String(E[0]);
          !C || m.has(C) || m.set(C, {
            resource: { name: C },
            alternates: /* @__PURE__ */ new Set()
          });
        });
      }), s.loadplans = Array.from(m.entries()).sort((y, v) => y[0].localeCompare(v[0])).map(([, y]) => ({
        resource: y.resource,
        alternates: Array.from(y.alternates).map((v) => ({ name: v }))
      })), this.operationplan = new yr(s);
    },
    async fetchMultiSelectLoadplans(e) {
      var s;
      const i = e.map(
        (c) => typeof c == "string" ? c : c.reference || c.operationplan__reference
      ).filter(Boolean).filter((c) => !this.multiSelectLoadplans[c]);
      if (i.length !== 0)
        try {
          const c = await vr.getOperationplanDetailsBatch(i);
          (((s = c.responseData) == null ? void 0 : s.value) || c.data || []).forEach((m) => {
            m.loadplans && (this.multiSelectLoadplans[m.reference] = m.loadplans);
          });
        } catch (c) {
          console.error("Failed to fetch multi-select loadplans", c);
        }
    },
    expandOrCollapse(e, n) {
      const i = n === "downstream" ? this.operationplan.downstreamoperationplans : n === "upstream" ? this.operationplan.upstreamoperationplans : [];
      let s = e + 1;
      const c = i[e][0];
      for (i[e][11] === 0 ? i[e][11] = 1 : i[e][11] = 0; s < i.length && !(i[s][0] <= c); )
        i[s][0] > c + 1 || i[e][11] === 0 ? i[s][11] = 2 : s === i.length - 1 || i[s][0] >= i[s + 1][0] ? i[s][12] != null && i[s][12] === i[s + 1][12] ? i[s][11] = 1 : i[s][11] = 3 : i[s][0] === c + 1 && i[e][11] === 1 && (i[s][11] = 0), ++s;
    },
    setKanbanCardValue(e, n, i, s) {
      for (const c in this.kanbanoperationplans) {
        const h = this.kanbanoperationplans[c];
        if (!h || !h.rows) continue;
        h.rows.filter((y) => y.reference === e).forEach((y) => {
          let E = Object.keys(y).includes(n) ? n : n.includes("operationplan__") ? n.replace("operationplan__", "") : "operationplan__" + n;
          ["DO", "MO", "WO"].includes(y.type) && (E === "quantity" || E === "quantity_completed") && (["ResourceDetail", "InventoryDetail"].includes(
            Ur.reportKey.split(".").pop()
          ) || y.type === "DO") && (E = "operationplan__" + E.replace("operationplan__", "")), y[E] = s;
        });
      }
    },
    async setEditFormValues(e, n) {
      return this._editComposable || (this._editComposable = Ai(this)), this._editComposable.setEditFormValues(e, n);
    },
    async shiftGroupDates(e, n) {
      return this._editComposable || (this._editComposable = Ai(this)), this._editComposable.shiftGroupDates(e, n);
    },
    applyGridCellEdit: function({ reference: e, field: n, value: i }) {
      var c, h;
      const s = ((c = this.operationplan) == null ? void 0 : c.reference) || ((h = this.operationplan) == null ? void 0 : h.operationplan__reference);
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
        const s = parseFloat(i), c = isNaN(s) ? i : s;
        this.operationplanChanges[e].operationplan__quantity = c, this.operationplanChanges[e].quantity = c;
      } else n === "startdate" || n === "operationplan__startdate" || n === "start" ? (this.operationplanChanges[e].operationplan__startdate = i, this.operationplanChanges[e].start = i, this.operationplanChanges[e].startdate = i) : n === "enddate" || n === "operationplan__enddate" || n === "end" ? (this.operationplanChanges[e].operationplan__enddate = i, this.operationplanChanges[e].end = i, this.operationplanChanges[e].enddate = i) : this.operationplanChanges[e][n] = i;
      window.operationplanChanges = fa(this.operationplanChanges);
    }
  }
});
/*!
  * shared v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const qi = typeof window < "u", Hr = (e, n = !1) => n ? Symbol.for(e) : Symbol(e), Ky = (e, n, i) => Xy({ l: e, k: n, s: i }), Xy = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), fn = (e) => typeof e == "number" && isFinite(e), Cf = (e) => iu(e) === "[object Date]", zi = (e) => iu(e) === "[object RegExp]", au = (e) => rn(e) && Object.keys(e).length === 0, hn = Object.assign, Qy = Object.create, Ve = (e = null) => Qy(e);
let Kd;
const Xi = () => Kd || (Kd = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : Ve()), Jy = Object.prototype.hasOwnProperty;
function pr(e, n) {
  return Jy.call(e, n);
}
function pn(e, n) {
  const i = e[n];
  return pr(e, n) ? i : void 0;
}
function Of(e) {
  return pr(Object.prototype, e);
}
const nn = Array.isArray, Ze = (e) => typeof e == "function", le = (e) => typeof e == "string", en = (e) => typeof e == "boolean", Ne = (e) => e !== null && typeof e == "object", Zy = (e) => Ne(e) && Ze(e.then) && Ze(e.catch), Df = Object.prototype.toString, iu = (e) => Df.call(e), rn = (e) => iu(e) === "[object Object]", Mf = (e) => e == null ? "" : nn(e) || rn(e) && e.toString === Df ? JSON.stringify(e, null, 2) : String(e);
function su(e, n = "") {
  return e.reduce((i, s, c) => c === 0 ? i + s : i + n + s, "");
}
function t_(e, n) {
  typeof console < "u" && (console.warn("[intlify] " + e), n && console.warn(n.stack));
}
function Qi(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function e_(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Rf = /^javascript:/i, n_ = /^data:/i, r_ = /^(?:href|xlink:href|src|data|action|formaction)$/i, o_ = /^use$/i, a_ = /^(?:href|xlink:href)$/i, Tf = /&#(?:x([0-9a-f]+)|(\d+));?/gi, i_ = /&(?:Tab|NewLine);/g, s_ = /&colon;?/gi, l_ = /[\u0000-\u0020\u007f-\u009f]/g, u_ = /^on\w/i, c_ = /^srcdoc$/i, d_ = /^(?:base|animate|set|script|plaintext)$/i, p_ = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, dl = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, pl = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, Ei = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function Lf(e, n, i) {
  const s = n || i;
  if (!s)
    return e;
  const c = Number.parseInt(s, n ? 16 : 10);
  return c <= 127 ? String.fromCharCode(c) : e;
}
function Pf(e) {
  return e.replace(Tf, Lf).replace(i_, "").replace(s_, ":").replace(l_, "");
}
function f_(e) {
  return Rf.test(Pf(e));
}
function h_(e) {
  const n = /url\s*\(/gi;
  let i = "", s = 0, c;
  for (; (c = n.exec(e)) !== null; ) {
    const h = c.index, m = n.lastIndex - 1;
    let y = m + 1, v = 1, E = null;
    for (; y < e.length; y++) {
      const x = e[y];
      if (E) {
        x === E && (E = null);
        continue;
      }
      if (x === '"' || x === "'")
        E = x;
      else if (x === "(")
        v++;
      else if (x === ")" && (v--, v === 0))
        break;
    }
    if (v !== 0)
      break;
    const C = e.slice(m + 1, y).trim(), A = C.startsWith('"') && C.endsWith('"') || C.startsWith("'") && C.endsWith("'") ? C.slice(1, -1).trim() : C;
    i += e.slice(s, h), i += f_(A) ? "url(about:blank)" : e.slice(h, y + 1), s = y + 1;
  }
  return i + e.slice(s);
}
function Af(e, n, i = "") {
  if (r_.test(e)) {
    const c = Pf(n);
    if (Rf.test(c) || n_.test(c) && a_.test(e) && o_.test(i))
      return "about:blank";
  }
  const s = e.toLowerCase() === "style" ? h_(n) : n;
  return e_(s);
}
function lo(e) {
  return e.replace(/</g, "&lt;");
}
function m_(e, n, i, s, c) {
  let h = n;
  if (u_.test(n) ? (c.eventHandler = !0, h = `&#111;n${n.slice(2)}`) : c_.test(n) && (c.srcdoc = !0, h = `&#115;${n.slice(1)}`), i === void 0)
    return h;
  const m = s || "";
  return `${h}=${m}${Af(n, i, e)}${m}`;
}
const wr = 0, Xd = 1, Qd = 2, g_ = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, b_ = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, y_ = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, __ = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, v_ = /^(?:foreignobject|desc|title)$/, w_ = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, Nf = /^(?:mi|mo|mn|ms|mtext)$/, x_ = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Pl(e) {
  return e.replace(/[A-Z]+/g, (n) => n.toLowerCase());
}
function k_(e, n) {
  return !!e && e.namespace !== wr && (!e.integration || Nf.test(e.name) && (n === "mglyph" || n === "malignmark")) && !(e.name === "annotation-xml" && n === "svg");
}
function E_(e, n) {
  return b_.test(e) || e === "font" && (n.has("color") || n.has("face") || n.has("size"));
}
function lu(e, n, i) {
  let s = "";
  for (let c = e.length - 1; c >= n; c--) {
    const h = e[c];
    h.namespace === wr && h.name === "form" ? i[h.part] = lo(i[h.part]) : s += `</${h.name}>`;
  }
  return e.length = n, s;
}
function $f(e, n) {
  let i = e.length;
  for (; i > 0 && e[i - 1].namespace !== wr && !e[i - 1].integration; )
    i--;
  return lu(e, i, n);
}
function S_(e, n, i, s, c, h) {
  const m = n.length + 1;
  let y = "";
  const v = e[e.length - 1];
  if (k_(v, i)) {
    if (!E_(i, s)) {
      const E = v.namespace === Qd && i === "annotation-xml" ? Af("encoding", s.get("encoding") || "").replace(Tf, Lf) : "";
      if (E.includes("&")) {
        h.encoding = !0;
        return;
      }
      return c || e.push({
        name: i,
        namespace: v.namespace,
        integration: v.namespace === Xd ? v_.test(i) : Nf.test(i) || x_.test(E),
        part: m
      }), y;
    }
    y = $f(e, n);
  }
  if (y_.test(i))
    for (let E = e.length - 1; E >= 0; E--) {
      const C = e[E];
      if (C.namespace === wr ? __.test(C.name) : C.integration)
        break;
      if (C.namespace === wr && C.name === "p") {
        y += lu(e, E, n);
        break;
      }
    }
  if (!w_.test(i))
    return i === "svg" || i === "math" ? c || e.push({
      name: i,
      namespace: i === "svg" ? Xd : Qd,
      integration: !1,
      part: m
    }) : g_.test(i) || e.push({ name: i, namespace: wr, integration: !1, part: m }), y;
}
function C_(e, n, i) {
  let s = "";
  (i === "p" || i === "br") && (s = $f(e, n));
  let c = e.length - 1;
  for (; c >= 0 && e[c].namespace !== wr && e[c].name !== i; )
    c--;
  if (!(c >= 0 && e[c].namespace !== wr)) for (; c >= 0 && !(e[c].namespace === wr && e[c].name === i); )
    c--;
  return c < 0 ? i === "br" || i === "p" ? s : void 0 : (s += lu(e, c + 1, n), e.length = c, s);
}
function If(e, n, i) {
  dl.lastIndex = n;
  const s = dl.exec(e);
  if (!s)
    return;
  const [, c, h] = s;
  let m = s[0];
  const y = /* @__PURE__ */ new Map();
  let v;
  for (pl.lastIndex = dl.lastIndex; v = pl.exec(e); ) {
    const [E, C, A, x, F, B, R, V] = v;
    if (A) {
      const O = pl.lastIndex;
      return [
        c ? e.slice(n, O) : m + E,
        h,
        O,
        !c && C.endsWith("/"),
        y
      ];
    }
    if (F && !R)
      break;
    if (!c) {
      const O = F ? B : V, D = Pl(x);
      y.has(D) || y.set(D, O || ""), m += C + m_(h, x, O, F, i);
    }
  }
  return [m, h, -1, !1, y];
}
function O_(e, n, i) {
  for (let s = e.indexOf("</", n); s !== -1; s = e.indexOf("</", s + 2)) {
    const c = If(e, s, {});
    if (c && c[1].toLowerCase() === i.toLowerCase())
      return c[2] === -1 ? -1 : s;
  }
  return -1;
}
function D_(e) {
  const n = {}, i = [], s = [];
  let c = 0, h;
  for (; (h = e.indexOf("<", c)) !== -1; ) {
    i.push(e.slice(c, h)), c = h + 1;
    const m = If(e, h, n);
    if (m) {
      const [y, v, E, C, A] = m;
      if (E === -1) {
        n.unclosed = !0, i.push(lo(e.slice(h))), c = e.length;
        break;
      }
      if (c = E, y[1] === "/") {
        const x = C_(s, i, Pl(v));
        x === void 0 ? n.closed = !0 : (x && (n.closed = !0), i.push(x + y));
      } else if (d_.test(v))
        n.element = !0, i.push(lo(y));
      else {
        let x = "", F = y, B = C;
        if (p_.test(v)) {
          const V = O_(e, E, v);
          if (V === -1) {
            n.unclosed = !0, i.push(lo(y));
            continue;
          }
          x = lo(e.slice(E, V)), c = V, C && (n.selfClosing = !0, F = y.replace(/\/+>$/, ">"), B = !1);
        }
        const R = S_(s, i, Pl(v), A, B, n);
        R === void 0 ? (n.closed = !0, i.push(lo(y) + x)) : i.push(R, F + x);
      }
      continue;
    }
    if (Ei.lastIndex = h, Ei.test(e)) {
      i.push(e.slice(h, Ei.lastIndex)), c = Ei.lastIndex;
      continue;
    }
    e.startsWith("<!--", h) && (n.unclosed = !0), i.push("&lt;");
  }
  i.push(e.slice(c));
  for (let m = s.length - 1; m >= 0; m--) {
    const y = s[m];
    n.closed = !0, y.namespace === wr && y.name === "form" ? i[y.part] = lo(i[y.part]) : i.push(`</${y.name}>`);
  }
  return i.join("");
}
const Jd = (e) => !Ne(e) || nn(e);
function Ni(e, n) {
  if (Jd(e) || Jd(n) || n === Object.prototype)
    throw new Error("Invalid value");
  const i = [{ src: e, des: n }];
  for (; i.length; ) {
    const { src: s, des: c } = i.pop();
    Object.keys(s).forEach((h) => {
      if (h === "__proto__")
        return;
      const m = s[h];
      if (nn(m)) {
        const y = [];
        y.length = m.length, c[h] = y, i.push({ src: m, des: y });
      } else Ne(m) ? ((!Ne(c[h]) || nn(c[h])) && (c[h] = Ve()), i.push({ src: m, des: c[h] })) : c[h] = m;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function M_(e, n, i) {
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
}, R_ = 17;
function Ji(e, n, i = {}) {
  const { domain: s, messages: c, args: h } = i, m = e, y = new SyntaxError(String(m));
  return y.code = e, n && (y.location = n), y.domain = s, y;
}
function T_(e) {
  throw e;
}
const Cr = " ", L_ = "\r", qn = `
`, P_ = "\u2028", A_ = "\u2029";
function N_(e) {
  const n = e;
  let i = 0, s = 1, c = 1, h = 0;
  const m = (J) => n[J] === L_ && n[J + 1] === qn, y = (J) => n[J] === qn, v = (J) => n[J] === A_, E = (J) => n[J] === P_, C = (J) => m(J) || y(J) || v(J) || E(J), A = () => i, x = () => s, F = () => c, B = () => h, R = (J) => m(J) || v(J) || E(J) ? qn : n[J], V = () => R(i), O = () => R(i + h);
  function D() {
    return h = 0, C(i) && (s++, c = 0), m(i) && i++, i++, c++, n[i];
  }
  function Q() {
    return m(i + h) && h++, h++, n[i + h];
  }
  function X() {
    i = 0, s = 1, c = 1, h = 0;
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
    index: A,
    line: x,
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
const Or = void 0, Zd = "	", tp = "'", $_ = "tokenizer";
function I_(e, n = {}) {
  const i = n.location !== !1, s = N_(e), c = () => s.index(), h = () => M_(s.line(), s.column(), s.index()), m = h(), y = c(), v = {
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
  }, E = () => v, { onError: C } = n;
  function A(W, U, dt, ...It) {
    const se = E();
    if (U.column += dt, U.offset += dt, C) {
      const ce = i ? Al(se.startLoc, U) : null, Ce = Ji(W, ce, {
        domain: $_,
        args: It
      });
      C(Ce);
    }
  }
  function x(W, U, dt) {
    W.endLoc = h(), W.currentType = U;
    const It = { type: U };
    return i && (It.loc = Al(W.startLoc, W.endLoc)), dt != null && (It.value = dt), It;
  }
  const F = (W) => x(
    W,
    13
    /* TokenTypes.EOF */
  );
  function B(W, U) {
    return W.currentChar() === U ? (W.next(), U) : (A(He.EXPECTED_TOKEN, h(), 0, U), "");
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
    const { currentType: dt } = U;
    if (dt !== 2)
      return !1;
    R(W);
    const It = O(W.currentPeek());
    return W.resetPeek(), It;
  }
  function X(W, U) {
    const { currentType: dt } = U;
    if (dt !== 2)
      return !1;
    R(W);
    const It = W.currentPeek() === "-" ? W.peek() : W.currentPeek(), se = D(It);
    return W.resetPeek(), se;
  }
  function ct(W, U) {
    const { currentType: dt } = U;
    if (dt !== 2)
      return !1;
    R(W);
    const It = W.currentPeek() === tp;
    return W.resetPeek(), It;
  }
  function gt(W, U) {
    const { currentType: dt } = U;
    if (dt !== 7)
      return !1;
    R(W);
    const It = W.currentPeek() === ".";
    return W.resetPeek(), It;
  }
  function J(W, U) {
    const { currentType: dt } = U;
    if (dt !== 8)
      return !1;
    R(W);
    const It = O(W.currentPeek());
    return W.resetPeek(), It;
  }
  function Rt(W, U) {
    const { currentType: dt } = U;
    if (!(dt === 7 || dt === 11))
      return !1;
    R(W);
    const It = W.currentPeek() === ":";
    return W.resetPeek(), It;
  }
  function vt(W, U) {
    const { currentType: dt } = U;
    if (dt !== 9)
      return !1;
    const se = (() => {
      for (; W.currentPeek() === qn; )
        W.peek();
      const ce = W.currentPeek();
      return ce === "{" ? O(W.peek()) : ce === "@" || ce === "|" || ce === ":" || ce === "." || ce === Cr || !ce ? !1 : Ut(W, !1);
    })();
    return W.resetPeek(), se;
  }
  function Pt(W) {
    R(W);
    const U = W.currentPeek() === "|";
    return W.resetPeek(), U;
  }
  function Ut(W, U = !0) {
    let dt = !1, It = W.currentPeek();
    for (; It === Cr || It === qn; )
      dt = !0, W.peek(), It = W.currentPeek();
    let se = !0;
    return It === "{" || It === "@" || !It ? se = dt : It === "|" && (se = !dt), U && W.resetPeek(), se;
  }
  function ee(W, U) {
    const dt = W.currentChar();
    return dt === Or ? Or : U(dt) ? (W.next(), dt) : null;
  }
  function ne(W) {
    const U = W.charCodeAt(0);
    return U >= 97 && U <= 122 || // a-z
    U >= 65 && U <= 90 || // A-Z
    U >= 48 && U <= 57 || // 0-9
    U === 95 || // _
    U === 36;
  }
  function pt(W) {
    return ee(W, ne);
  }
  function be(W) {
    const U = W.charCodeAt(0);
    return U >= 97 && U <= 122 || // a-z
    U >= 65 && U <= 90 || // A-Z
    U >= 48 && U <= 57 || // 0-9
    U === 95 || // _
    U === 36 || // $
    U === 45;
  }
  function yt(W) {
    return ee(W, be);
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
  function de(W) {
    let U = "", dt = "";
    for (; U = re(W); )
      dt += U;
    return dt;
  }
  function qt(W) {
    let U = "";
    for (; ; ) {
      const dt = W.currentChar();
      if (dt === "\\") {
        const It = W.peek();
        It === "{" || It === "}" || It === "@" || It === "|" || It === "\\" ? (U += dt + It, W.next(), W.next()) : (W.resetPeek(), U += dt, W.next());
      } else {
        if (dt === "{" || dt === "}" || dt === "@" || dt === "|" || !dt)
          break;
        if (dt === Cr || dt === qn)
          if (Ut(W)) {
            let It = dt;
            do
              U += It, W.next(), It = W.currentChar();
            while (It === Cr || It === qn);
          } else {
            if (Pt(W))
              break;
            U += dt, W.next();
          }
        else
          U += dt, W.next();
      }
    }
    return U;
  }
  function he(W) {
    V(W);
    let U = "", dt = "";
    for (; U = yt(W); )
      dt += U;
    const It = W.currentChar();
    if (It && It !== "}" && It !== Or && It !== Cr && It !== qn && It !== "　") {
      const se = z(W);
      return A(He.INVALID_TOKEN_IN_PLACEHOLDER, h(), 0, dt + se), dt + se;
    }
    return W.currentChar() === Or && A(He.UNTERMINATED_CLOSING_BRACE, h(), 0), dt;
  }
  function Re(W) {
    V(W);
    let U = "";
    return W.currentChar() === "-" ? (W.next(), U += `-${de(W)}`) : U += de(W), W.currentChar() === Or && A(He.UNTERMINATED_CLOSING_BRACE, h(), 0), U;
  }
  function $e(W) {
    return W !== tp && W !== qn;
  }
  function Le(W) {
    V(W), B(W, "'");
    let U = "", dt = "";
    for (; U = ee(W, $e); )
      U === "\\" ? dt += ue(W) : dt += U;
    const It = W.currentChar();
    return It === qn || It === Or ? (A(He.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, h(), 0), It === qn && (W.next(), B(W, "'")), dt) : (B(W, "'"), dt);
  }
  function ue(W) {
    const U = W.currentChar();
    switch (U) {
      case "\\":
      case "'":
        return W.next(), `\\${U}`;
      case "u":
        return ye(W, U, 4);
      case "U":
        return ye(W, U, 6);
      default:
        return A(He.UNKNOWN_ESCAPE_SEQUENCE, h(), 0, U), "";
    }
  }
  function ye(W, U, dt) {
    B(W, U);
    let It = "";
    for (let se = 0; se < dt; se++) {
      const ce = Et(W);
      if (!ce) {
        A(He.INVALID_UNICODE_ESCAPE_SEQUENCE, h(), 0, `\\${U}${It}${W.currentChar()}`);
        break;
      }
      It += ce;
    }
    return `\\${U}${It}`;
  }
  function _t(W) {
    return W !== "{" && W !== "}" && W !== Cr && W !== qn;
  }
  function z(W) {
    V(W);
    let U = "", dt = "";
    for (; U = ee(W, _t); )
      dt += U;
    return dt;
  }
  function ot(W) {
    let U = "", dt = "";
    for (; U = pt(W); )
      dt += U;
    return dt;
  }
  function at(W) {
    return !(W === "{" || W === "@" || W === "|" || W === "(" || W === ")" || W === Cr || W === Zd || W === qn);
  }
  function Ft(W) {
    for (; W.currentChar() === Zd; )
      W.next();
    let U = "", dt;
    for (; (dt = W.currentChar()) && at(dt); )
      U += dt, W.next();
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
    let dt = null;
    switch (W.currentChar()) {
      case "{":
        return U.braceNest >= 1 && A(He.NOT_ALLOW_NEST_PLACEHOLDER, h(), 0), W.next(), dt = x(
          U,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), V(W), U.braceNest++, dt;
      case "}":
        return U.braceNest > 0 && U.currentType === 2 && A(He.EMPTY_PLACEHOLDER, h(), 0), W.next(), dt = x(
          U,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), U.braceNest--, U.braceNest > 0 && V(W), U.inLinked && U.braceNest === 0 && (U.inLinked = !1), dt;
      case "@":
        return U.braceNest > 0 && A(He.UNTERMINATED_CLOSING_BRACE, h(), 0), dt = Ht(W, U) || F(U), U.braceNest = 0, dt;
      default: {
        let se = !0, ce = !0, Ce = !0;
        if (Pt(W))
          return U.braceNest > 0 && A(He.UNTERMINATED_CLOSING_BRACE, h(), 0), dt = x(U, 1, te(W)), U.braceNest = 0, U.inLinked = !1, dt;
        if (U.braceNest > 0 && (U.currentType === 4 || U.currentType === 5 || U.currentType === 6))
          return A(He.UNTERMINATED_CLOSING_BRACE, h(), 0), U.braceNest = 0, $t(W, U);
        if (se = Q(W, U))
          return dt = x(U, 4, he(W)), V(W), dt;
        if (ce = X(W, U))
          return dt = x(U, 5, Re(W)), V(W), dt;
        if (Ce = ct(W, U))
          return dt = x(U, 6, Le(W)), V(W), dt;
        if (!se && !ce && !Ce)
          return dt = x(U, 12, z(W)), A(He.INVALID_TOKEN_IN_PLACEHOLDER, h(), 0, dt.value), V(W), dt;
        break;
      }
    }
    return dt;
  }
  function Ht(W, U) {
    const { currentType: dt } = U;
    let It = null;
    const se = W.currentChar();
    switch ((dt === 7 || dt === 8 || dt === 11 || dt === 9) && (se === qn || se === Cr) && A(He.INVALID_LINKED_FORMAT, h(), 0), se) {
      case "@":
        return W.next(), It = x(
          U,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), U.inLinked = !0, It;
      case ".":
        return V(W), W.next(), x(
          U,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return V(W), W.next(), x(
          U,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return Pt(W) ? (It = x(U, 1, te(W)), U.braceNest = 0, U.inLinked = !1, It) : gt(W, U) || Rt(W, U) ? (V(W), Ht(W, U)) : J(W, U) ? (V(W), x(U, 11, ot(W))) : vt(W, U) ? (V(W), se === "{" ? Qt(W, U) || It : x(U, 10, Ft(W))) : (dt === 7 && A(He.INVALID_LINKED_FORMAT, h(), 0), U.braceNest = 0, U.inLinked = !1, $t(W, U));
    }
  }
  function $t(W, U) {
    let dt = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (U.braceNest > 0)
      return Qt(W, U) || F(U);
    if (U.inLinked)
      return Ht(W, U) || F(U);
    switch (W.currentChar()) {
      case "{":
        return Qt(W, U) || F(U);
      case "}":
        return A(He.UNBALANCED_CLOSING_BRACE, h(), 0), W.next(), x(
          U,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Ht(W, U) || F(U);
      default: {
        if (Pt(W))
          return dt = x(U, 1, te(W)), U.braceNest = 0, U.inLinked = !1, dt;
        if (Ut(W))
          return x(U, 0, qt(W));
        break;
      }
    }
    return dt;
  }
  function wt() {
    const { currentType: W, offset: U, startLoc: dt, endLoc: It } = v;
    return v.lastType = W, v.lastOffset = U, v.lastStartLoc = dt, v.lastEndLoc = It, v.offset = c(), v.startLoc = h(), s.currentChar() === Or ? x(
      v,
      13
      /* TokenTypes.EOF */
    ) : $t(s, v);
  }
  return {
    nextToken: wt,
    currentOffset: c,
    currentPosition: h,
    context: E
  };
}
const F_ = "parser", q_ = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, z_ = /\\([\\@{}|])/g;
function j_(e, n) {
  return n;
}
function U_(e, n, i) {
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
function B_(e = {}) {
  const n = e.location !== !1, { onError: i } = e;
  function s(O, D, Q, X, ...ct) {
    const gt = O.currentPosition();
    if (gt.offset += X, gt.column += X, i) {
      const J = n ? Al(Q, gt) : null, Rt = Ji(D, J, {
        domain: F_,
        args: ct
      });
      i(Rt);
    }
  }
  function c(O, D, Q) {
    const X = { type: O };
    return n && (X.start = D, X.end = D, X.loc = { start: Q, end: Q }), X;
  }
  function h(O, D, Q, X) {
    n && (O.end = D, O.loc && (O.loc.end = Q));
  }
  function m(O, D) {
    const Q = O.context(), X = c(3, Q.offset, Q.startLoc);
    return X.value = D.replace(z_, j_), h(X, O.currentOffset(), O.currentPosition()), X;
  }
  function y(O, D) {
    const Q = O.context(), { lastOffset: X, lastStartLoc: ct } = Q, gt = c(5, X, ct);
    return gt.index = parseInt(D, 10), O.nextToken(), h(gt, O.currentOffset(), O.currentPosition()), gt;
  }
  function v(O, D) {
    const Q = O.context(), { lastOffset: X, lastStartLoc: ct } = Q, gt = c(4, X, ct);
    return gt.key = D, O.nextToken(), h(gt, O.currentOffset(), O.currentPosition()), gt;
  }
  function E(O, D) {
    const Q = O.context(), { lastOffset: X, lastStartLoc: ct } = Q, gt = c(9, X, ct);
    return gt.value = D.replace(q_, U_), O.nextToken(), h(gt, O.currentOffset(), O.currentPosition()), gt;
  }
  function C(O) {
    const D = O.nextToken(), Q = O.context(), { lastOffset: X, lastStartLoc: ct } = Q, gt = c(8, X, ct);
    return D.type !== 11 ? (s(O, He.UNEXPECTED_EMPTY_LINKED_MODIFIER, Q.lastStartLoc, 0), gt.value = "", h(gt, X, ct), {
      nextConsumeToken: D,
      node: gt
    }) : (D.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, Q.lastStartLoc, 0, br(D)), gt.value = D.value || "", h(gt, O.currentOffset(), O.currentPosition()), {
      node: gt
    });
  }
  function A(O, D) {
    const Q = O.context(), X = c(7, Q.offset, Q.startLoc);
    return X.value = D, h(X, O.currentOffset(), O.currentPosition()), X;
  }
  function x(O) {
    const D = O.context(), Q = c(6, D.offset, D.startLoc);
    let X = O.nextToken();
    if (X.type === 8) {
      const ct = C(O);
      Q.modifier = ct.node, X = ct.nextConsumeToken || O.nextToken();
    }
    switch (X.type !== 9 && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(X)), X = O.nextToken(), X.type === 2 && (X = O.nextToken()), X.type) {
      case 10:
        X.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(X)), Q.key = A(O, X.value || "");
        break;
      case 4:
        X.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(X)), Q.key = v(O, X.value || "");
        break;
      case 5:
        X.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(X)), Q.key = y(O, X.value || "");
        break;
      case 6:
        X.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(X)), Q.key = E(O, X.value || "");
        break;
      default: {
        s(O, He.UNEXPECTED_EMPTY_LINKED_KEY, D.lastStartLoc, 0);
        const ct = O.context(), gt = c(7, ct.offset, ct.startLoc);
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
    const D = O.context(), Q = D.currentType === 1 ? O.currentOffset() : D.offset, X = D.currentType === 1 ? D.endLoc : D.startLoc, ct = c(2, Q, X);
    ct.items = [];
    let gt = null;
    do {
      const vt = gt || O.nextToken();
      switch (gt = null, vt.type) {
        case 0:
          vt.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(vt)), ct.items.push(m(O, vt.value || ""));
          break;
        case 5:
          vt.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(vt)), ct.items.push(y(O, vt.value || ""));
          break;
        case 4:
          vt.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(vt)), ct.items.push(v(O, vt.value || ""));
          break;
        case 6:
          vt.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(vt)), ct.items.push(E(O, vt.value || ""));
          break;
        case 7: {
          const Pt = x(O);
          ct.items.push(Pt.node), gt = Pt.nextConsumeToken || null;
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
    const J = c(1, D, Q);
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
    const D = I_(O, hn({}, e)), Q = D.context(), X = c(0, Q.offset, Q.startLoc);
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
function H_(e, n = {}) {
  const i = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => i, helper: (h) => (i.helpers.add(h), h) };
}
function ep(e, n) {
  for (let i = 0; i < e.length; i++)
    uu(e[i], n);
}
function uu(e, n) {
  switch (e.type) {
    case 1:
      ep(e.cases, n), n.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      ep(e.items, n);
      break;
    case 6: {
      uu(e.key, n), n.helper(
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
function V_(e, n = {}) {
  const i = H_(e);
  i.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && uu(e.body, i);
  const s = i.context();
  e.helpers = Array.from(s.helpers);
}
function W_(e) {
  const n = e.body;
  return n.type === 2 ? np(n) : n.cases.forEach((i) => np(i)), e;
}
function np(e) {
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
      e.static = su(n);
      for (let i = 0; i < e.items.length; i++) {
        const s = e.items[i];
        (s.type === 3 || s.type === 9) && delete s.value;
      }
    }
  }
}
function Fo(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const n = e;
      Fo(n.body), n.b = n.body, delete n.body;
      break;
    }
    case 1: {
      const n = e, i = n.cases;
      for (let s = 0; s < i.length; s++)
        Fo(i[s]);
      n.c = i, delete n.cases;
      break;
    }
    case 2: {
      const n = e, i = n.items;
      for (let s = 0; s < i.length; s++)
        Fo(i[s]);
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
      Fo(n.key), n.k = n.key, delete n.key, n.modifier && (Fo(n.modifier), n.m = n.modifier, delete n.modifier);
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
function Y_(e, n) {
  const { filename: i, breakLineCode: s, needIndent: c } = n, h = n.location !== !1, m = {
    filename: i,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: s,
    needIndent: c,
    indentLevel: 0
  };
  h && e.loc && (m.source = e.loc.source);
  const y = () => m;
  function v(R, V) {
    m.code += R;
  }
  function E(R, V = !0) {
    const O = V ? s : "";
    v(c ? O + "  ".repeat(R) : O);
  }
  function C(R = !0) {
    const V = ++m.indentLevel;
    R && E(V);
  }
  function A(R = !0) {
    const V = --m.indentLevel;
    R && E(V);
  }
  function x() {
    E(m.indentLevel);
  }
  return {
    context: y,
    push: v,
    indent: C,
    deindent: A,
    newline: x,
    helper: (R) => `_${R}`,
    needIndent: () => m.needIndent
  };
}
function G_(e, n) {
  const { helper: i } = e;
  e.push(`${i(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), Uo(e, n.key), n.modifier ? (e.push(", "), Uo(e, n.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function K_(e, n) {
  const { helper: i, needIndent: s } = e;
  e.push(`${i(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(s());
  const c = n.items.length;
  for (let h = 0; h < c && (Uo(e, n.items[h]), h !== c - 1); h++)
    e.push(", ");
  e.deindent(s()), e.push("])");
}
function X_(e, n) {
  const { helper: i, needIndent: s } = e;
  if (n.cases.length > 1) {
    e.push(`${i(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(s());
    const c = n.cases.length;
    for (let h = 0; h < c && (Uo(e, n.cases[h]), h !== c - 1); h++)
      e.push(", ");
    e.deindent(s()), e.push("])");
  }
}
function Q_(e, n) {
  n.body ? Uo(e, n.body) : e.push("null");
}
function Uo(e, n) {
  const { helper: i } = e;
  switch (n.type) {
    case 0:
      Q_(e, n);
      break;
    case 1:
      X_(e, n);
      break;
    case 2:
      K_(e, n);
      break;
    case 6:
      G_(e, n);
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
const J_ = (e, n = {}) => {
  const i = le(n.mode) ? n.mode : "normal", s = le(n.filename) ? n.filename : "message.intl";
  n.sourceMap;
  const c = n.breakLineCode != null ? n.breakLineCode : i === "arrow" ? ";" : `
`, h = n.needIndent ? n.needIndent : i !== "arrow", m = e.helpers || [], y = Y_(e, {
    filename: s,
    breakLineCode: c,
    needIndent: h
  });
  y.push(i === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), y.indent(h), m.length > 0 && (y.push(`const { ${su(m.map((C) => `${C}: _${C}`), ", ")} } = ctx`), y.newline()), y.push("return "), Uo(y, e), y.deindent(h), y.push("}"), delete e.helpers;
  const { code: v, map: E } = y.context();
  return {
    ast: e,
    code: v,
    map: E ? E.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function Z_(e, n = {}) {
  const i = hn({}, n), s = !!i.jit, c = !!i.minify, h = i.optimize == null ? !0 : i.optimize, y = B_(i).parse(e);
  return s ? (h && W_(y), c && Fo(y), { ast: y, code: "" }) : (V_(y, i), J_(y, i));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function tv() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Xi().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function bo(e) {
  return Ne(e) && Zi(e) === 0 && (pr(e, "b") || pr(e, "body"));
}
const Ff = ["b", "body"];
function qf(e) {
  return Vr(e, Ff);
}
const zf = ["c", "cases"];
function ev(e) {
  return Vr(e, zf, []);
}
const jf = ["s", "static"];
function Uf(e) {
  return Vr(e, jf);
}
const Bf = ["i", "items"];
function nv(e) {
  return Vr(e, Bf, []);
}
const Hf = ["t", "type"];
function Zi(e) {
  return Vr(e, Hf);
}
const Vf = ["v", "value"];
function Si(e, n) {
  const i = Vr(e, Vf);
  if (i != null)
    return i;
  throw ya(n);
}
const Wf = ["m", "modifier"];
function rv(e) {
  return Vr(e, Wf);
}
const Yf = ["k", "key"];
function ov(e) {
  const n = Vr(e, Yf);
  if (n)
    return n;
  throw ya(
    6
    /* NodeTypes.Linked */
  );
}
function Vr(e, n, i) {
  for (let s = 0; s < n.length; s++) {
    const c = n[s];
    if (pr(e, c) && e[c] != null)
      return e[c];
  }
  return i;
}
const Gf = [
  ...Ff,
  ...zf,
  ...jf,
  ...Bf,
  ...Yf,
  ...Wf,
  ...Vf,
  ...Hf,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function ya(e) {
  return new Error(`unhandled node type: ${e}`);
}
function fl(e) {
  return (i) => av(i, e);
}
function av(e, n) {
  const i = qf(n);
  if (i == null)
    throw ya(
      0
      /* NodeTypes.Resource */
    );
  if (Zi(i) === 1) {
    const h = ev(i);
    return e.plural(h.reduce((m, y) => [
      ...m,
      rp(e, y)
    ], []));
  } else
    return rp(e, i);
}
function rp(e, n) {
  const i = Uf(n);
  if (i != null)
    return e.type === "text" ? i : e.normalize([i]);
  {
    const s = nv(n).reduce((c, h) => [...c, Nl(e, h)], []);
    return e.normalize(s);
  }
}
function Nl(e, n) {
  const i = Zi(n);
  switch (i) {
    case 3:
      return Si(n, i);
    case 9:
      return Si(n, i);
    case 4: {
      const s = n;
      if (pr(s, "k") && s.k)
        return e.interpolate(e.named(s.k));
      if (pr(s, "key") && s.key)
        return e.interpolate(e.named(s.key));
      throw ya(i);
    }
    case 5: {
      const s = n;
      if (pr(s, "i") && fn(s.i))
        return e.interpolate(e.list(s.i));
      if (pr(s, "index") && fn(s.index))
        return e.interpolate(e.list(s.index));
      throw ya(i);
    }
    case 6: {
      const s = n, c = rv(s), h = ov(s);
      return e.linked(Nl(e, h), c ? Nl(e, c) : void 0, e.type);
    }
    case 7:
      return Si(n, i);
    case 8:
      return Si(n, i);
    default:
      throw new Error(`unhandled node on format message part: ${i}`);
  }
}
const Kf = /* @__PURE__ */ Symbol("__staticMessage");
let op = Ve(), ap = /* @__PURE__ */ new Map(), hl = /* @__PURE__ */ new Map(), ip = [], Ci = 0;
const iv = 1e4, sv = 256;
function sp(e, n) {
  const i = qf(n);
  if (i != null && Zi(i) !== 1) {
    const s = Uf(i);
    le(s) && (e[Kf] = s);
  }
  return e;
}
function lv(e, n = {}) {
  let i = !1;
  const s = n.onError || T_;
  return n.onError = (c) => {
    i = !0, s(c);
  }, { ...Z_(e, n), detectError: i };
}
// @__NO_SIDE_EFFECTS__
function uv(e, n) {
  if (le(e)) {
    en(n.warnHtmlMessage) && n.warnHtmlMessage;
    const i = n.key === e, c = (i ? hl : ap).get(e);
    if (c)
      return c;
    const { ast: h, detectError: m } = lv(e, {
      ...n,
      location: !1,
      jit: !0
    }), y = fl(h);
    if (!m) {
      const v = sp(y, h);
      if (!i)
        ap.set(e, v);
      else if (e.length <= sv) {
        const E = ip[Ci];
        E !== void 0 && hl.delete(E), hl.set(e, v), ip[Ci] = e, Ci = (Ci + 1) % iv;
      }
    }
    return y;
  } else {
    if (!bo(e))
      return (() => e);
    const i = e.cacheKey;
    if (i) {
      const s = op[i];
      return s || (op[i] = sp(fl(e), e));
    } else
      return fl(e);
  }
}
let _a = null;
function cv(e) {
  _a = e;
}
function dv(e, n, i) {
  _a && _a.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: n,
    meta: i
  });
}
const pv = /* @__PURE__ */ fv("function:translate");
function fv(e) {
  return (n) => _a && _a.emit(e, n);
}
const Mr = {
  INVALID_ARGUMENT: R_,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, hv = 24;
function Rr(e) {
  return Ji(e, null, void 0);
}
function cu(e, n) {
  return n.locale != null ? up(n.locale) : up(e.locale);
}
const lp = /* @__PURE__ */ new WeakMap();
function up(e) {
  if (le(e))
    return e;
  if (Ze(e)) {
    const n = e.resolvedOnce ? lp.get(e) : void 0;
    if (n != null)
      return n;
    if (e.constructor.name === "Function") {
      const i = e();
      if (Zy(i))
        throw Rr(Mr.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return e.resolvedOnce && lp.set(e, i), i;
    } else
      throw Rr(Mr.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw Rr(Mr.NOT_SUPPORT_LOCALE_TYPE);
}
function mv(e, n, i) {
  return [.../* @__PURE__ */ new Set([
    i,
    ...nn(n) ? n : Ne(n) ? Object.keys(n).filter((s) => s !== "default") : le(n) ? [n] : [i]
  ])];
}
function gv(e, n, i) {
  const s = le(i) ? i : ji, c = e;
  let h;
  Ne(n) ? (c.__localeChainObjectCache || (c.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), h = c.__localeChainObjectCache.get(n), h || (h = /* @__PURE__ */ new Map(), c.__localeChainObjectCache.set(n, h))) : (c.__localeChainCache || (c.__localeChainCache = /* @__PURE__ */ new Map()), h = c.__localeChainCache.get(n), h || (h = /* @__PURE__ */ new Map(), c.__localeChainCache.set(n, h)));
  const m = h.get(s);
  if (m)
    return m;
  const y = [];
  let v = [i];
  for (; nn(v); )
    v = cp(y, v, n);
  const E = nn(n) || !rn(n) ? n : n.default ? n.default : null;
  return v = le(E) ? [E] : E, nn(v) && cp(y, v, !1), h.set(s, y), y;
}
function cp(e, n, i) {
  let s = !0;
  for (let c = 0; c < n.length && en(s); c++) {
    const h = n[c];
    le(h) && (s = bv(e, n[c], i));
  }
  return s;
}
function bv(e, n, i) {
  let s;
  const c = n.split("-");
  do {
    const h = c.join("-");
    s = yv(e, h, i), c.splice(-1, 1);
  } while (c.length && s === !0);
  return s;
}
function yv(e, n, i) {
  let s = !1;
  if (!e.includes(n) && (s = !0, n)) {
    s = n[n.length - 1] !== "!";
    const c = n.replace(/!/g, "");
    e.push(c), (nn(i) || rn(i)) && i[c] && (s = i[c]);
  }
  return s;
}
const dp = /* @__PURE__ */ new Set(Gf), Wr = [];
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
const _v = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function vv(e) {
  return _v.test(e);
}
function wv(e) {
  const n = e.charCodeAt(0), i = e.charCodeAt(e.length - 1);
  return n === i && (n === 34 || n === 39) ? e.slice(1, -1) : e;
}
function xv(e) {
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
function kv(e) {
  const n = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : vv(n) ? wv(n) : "*" + n;
}
function Ev(e) {
  const n = [];
  let i = -1, s = 0, c = 0, h, m, y, v, E, C, A, x = 0;
  const F = [];
  F[
    0
    /* Actions.APPEND */
  ] = () => {
    m === void 0 ? m = y : m += y;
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
    ](), c++;
  }, F[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (c > 0)
      c--, s = 4, F[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (c = 0, m === void 0 || (m = kv(m), m === !1))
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
      return i++, y = "\\" + R, F[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; s !== null; ) {
    if (i++, h = e[i], h === "\\" && B())
      continue;
    if (v = xv(h), A = Wr[s], E = A[v] || A.l || 8, E === 8)
      return;
    const R = s;
    if (s = E[0], s === 3 && R !== 3 && (x = i), E[1] !== void 0 && (C = F[E[1]], C)) {
      if (y = h, C() === !1)
        return;
      E[1] === 1 && R === 3 && (n[n.length - 1] = e.slice(x, i));
    }
    if (s === 7)
      return n;
  }
}
const ml = /* @__PURE__ */ new Map(), Sv = 1e4, Cv = 1e3, pp = [];
let Oi = 0;
function Ov(e, n) {
  return Ne(e) ? pn(e, n) : null;
}
function Dv(e, n) {
  if (!Ne(e))
    return null;
  let i = ml.get(n);
  if (!i) {
    const v = Ev(n);
    if (v && (i = { keys: v, ast: v.some((E) => dp.has(E)) }, n.length <= Cv)) {
      const E = pp[Oi];
      E !== void 0 && ml.delete(E), ml.set(n, i), pp[Oi] = n, Oi = (Oi + 1) % Sv;
    }
  }
  if (!i)
    return null;
  const { keys: s, ast: c } = i, h = s.length;
  let m = e, y = 0;
  for (; y < h; ) {
    const v = s[y];
    if (c && dp.has(v) && bo(m) || !Ne(m))
      return null;
    const E = pn(m, v);
    if (E === void 0 || Ze(m))
      return null;
    m = E, y++;
  }
  return m;
}
const Mv = "11.4.27", ts = -1, ji = "en-US", Ui = "", fp = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function Rv() {
  return {
    upper: (e, n) => n === "text" && le(e) ? e.toUpperCase() : n === "vnode" && Ne(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, n) => n === "text" && le(e) ? e.toLowerCase() : n === "vnode" && Ne(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, n) => n === "text" && le(e) ? fp(e) : n === "vnode" && Ne(e) && "__v_isVNode" in e ? fp(e.children) : e
  };
}
let Xf;
function Tv(e) {
  Xf = e;
}
let Qf;
function Lv(e) {
  Qf = e;
}
let Jf;
function Pv(e) {
  Jf = e;
}
let Zf = null;
const Av = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  Zf = e;
}, Nv = /* @__NO_SIDE_EFFECTS__ */ () => Zf;
let th = null;
const hp = (e) => {
  th = e;
}, $v = () => th;
let mp = 0;
function Iv(e = {}) {
  const n = Ze(e.onWarn) ? e.onWarn : t_, i = le(e.version) ? e.version : Mv, s = le(e.locale) || Ze(e.locale) ? e.locale : ji, c = Ze(s) ? ji : s, h = nn(e.fallbackLocale) || rn(e.fallbackLocale) || le(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : c, m = rn(e.messages) ? e.messages : gl(c), y = rn(e.datetimeFormats) ? e.datetimeFormats : gl(c), v = rn(e.numberFormats) ? e.numberFormats : gl(c), E = hn(Ve(), e.modifiers, Rv()), C = e.pluralRules || Ve(), A = Ze(e.missing) ? e.missing : null, x = en(e.missingWarn) || zi(e.missingWarn) ? e.missingWarn : !0, F = en(e.fallbackWarn) || zi(e.fallbackWarn) ? e.fallbackWarn : !0, B = !!e.fallbackFormat, R = !!e.unresolving, V = Ze(e.postTranslation) ? e.postTranslation : null, O = rn(e.processor) ? e.processor : null, D = en(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, Q = !!e.escapeParameter, X = Ze(e.messageCompiler) ? e.messageCompiler : Xf, ct = Ze(e.messageResolver) ? e.messageResolver : Qf || Ov, gt = Ze(e.localeFallbacker) ? e.localeFallbacker : Jf || mv, J = Ne(e.fallbackContext) ? e.fallbackContext : void 0, Rt = e, vt = Ne(Rt.__datetimeFormatters) ? Rt.__datetimeFormatters : /* @__PURE__ */ new Map(), Pt = Ne(Rt.__numberFormatters) ? Rt.__numberFormatters : /* @__PURE__ */ new Map(), Ut = Ne(Rt.__meta) ? Rt.__meta : {};
  mp++;
  const ee = {
    version: i,
    cid: mp,
    locale: s,
    fallbackLocale: h,
    messages: m,
    modifiers: E,
    pluralRules: C,
    missing: A,
    missingWarn: x,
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
  return ee.datetimeFormats = y, ee.numberFormats = v, ee.__datetimeFormatters = vt, ee.__numberFormatters = Pt, __INTLIFY_PROD_DEVTOOLS__ && dv(ee, i, Ut), ee;
}
const gl = (e) => ({ [e]: Ve() });
function eh(e, n, i, s, c) {
  const { missing: h, onWarn: m } = e;
  if (h !== null) {
    const y = h(e, i, n, c);
    return le(y) ? y : n;
  } else
    return n;
}
function gp(e, n) {
  var s, c;
  const i = e;
  Ne(n) ? (s = i.__localeChainObjectCache) == null || s.delete(n) : (c = i.__localeChainCache) == null || c.delete(n);
}
function Di(e, n, i) {
  gp(e, i), e.fallbackContext && gp(e.fallbackContext, i), e.localeFallbacker(e, i, n);
}
function Fv(e, n) {
  return e === n ? !1 : e.split("-")[0] === n.split("-")[0];
}
function qv(e, n) {
  const i = n.indexOf(e);
  if (i === -1)
    return !1;
  for (let s = i + 1; s < n.length; s++)
    if (Fv(e, n[s]))
      return !0;
  return !1;
}
function nh(e, n, i, s, c, h, m) {
  const { fallbackLocale: y, localeFallbacker: v, onWarn: E } = e, C = v(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    y,
    i
  );
  for (let A = 0; A < C.length; A++) {
    const x = C[A], F = pn(pn(s, x) || {}, n);
    if (rn(F) && le(x))
      return x;
    eh(e, n, x, c, m);
  }
  return null;
}
function rh(e, n, i) {
  let s = `${e}__${n}`;
  return rn(i) && !au(i) && (s = `${s}__${JSON.stringify(i)}`), s;
}
function oh(e, n, i) {
  for (const s in i) {
    const c = `${n}__${s}`;
    for (const h of e.keys())
      (h === c || h.startsWith(`${c}__`)) && e.delete(h);
  }
}
function ah(e, n, i, s) {
  const [, c, h, m] = e;
  let y = i;
  return le(c) ? n.key = c : rn(c) && Object.keys(c).forEach((v) => {
    s.includes(v) ? y[v] = c[v] : n[v] = c[v];
  }), le(h) ? n.locale = h : rn(h) && (y = h), rn(m) && (y = m), y;
}
function bp(e, ...n) {
  const { datetimeFormats: i, unresolving: s, onWarn: c } = e, { __datetimeFormatters: h } = e;
  if (!le(n[0]) && !Cf(n[0]) && !fn(n[0]))
    return Ui;
  const [m, y, v, E] = $l(...n), C = en(v.missingWarn) ? v.missingWarn : e.missingWarn, A = en(v.fallbackWarn) ? v.fallbackWarn : e.fallbackWarn, x = !!v.part, F = cu(e, v);
  if (!le(m) || m === "") {
    const D = new Intl.DateTimeFormat(F.replace(/!/g, ""), E);
    return x ? D.formatToParts(y) : D.format(y);
  }
  const B = nh(e, m, F, i, C, A, "datetime format");
  if (!le(B))
    return s ? ts : m;
  const R = i[B][m], V = rh(B, m, E);
  let O = h.get(V);
  return O || (O = new Intl.DateTimeFormat(B, hn({}, R, E)), h.set(V, O)), x ? O.formatToParts(y) : O.format(y);
}
const ih = [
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
function $l(...e) {
  const [n] = e, i = Ve(), s = Ve();
  let c;
  if (le(n)) {
    const m = n.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!m)
      throw Rr(Mr.INVALID_ISO_DATE_ARGUMENT);
    const y = m[3] ? m[3].trim().startsWith("T") ? `${m[1].trim()}${m[3].trim()}` : `${m[1].trim()}T${m[3].trim()}` : m[1].trim();
    c = new Date(y);
    try {
      c.toISOString();
    } catch {
      throw Rr(Mr.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (Cf(n)) {
    if (isNaN(n.getTime()))
      throw Rr(Mr.INVALID_DATE_ARGUMENT);
    c = n;
  } else if (fn(n))
    c = n;
  else
    throw Rr(Mr.INVALID_ARGUMENT);
  const h = ah(e, i, s, ih);
  return [i.key || "", c, i, h];
}
function yp(e, n, i) {
  oh(e.__datetimeFormatters, n, i);
}
function _p(e, ...n) {
  const { numberFormats: i, unresolving: s, onWarn: c } = e, { __numberFormatters: h } = e;
  if (!fn(n[0]))
    return Ui;
  const [m, y, v, E] = Il(...n), C = en(v.missingWarn) ? v.missingWarn : e.missingWarn, A = en(v.fallbackWarn) ? v.fallbackWarn : e.fallbackWarn, x = !!v.part, F = cu(e, v);
  if (!le(m) || m === "") {
    const D = new Intl.NumberFormat(F.replace(/!/g, ""), E);
    return x ? D.formatToParts(y) : D.format(y);
  }
  const B = nh(e, m, F, i, C, A, "number format");
  if (!le(B))
    return s ? ts : m;
  const R = i[B][m], V = rh(B, m, E);
  let O = h.get(V);
  return O || (O = new Intl.NumberFormat(B, hn({}, R, E)), h.set(V, O)), x ? O.formatToParts(y) : O.format(y);
}
const sh = [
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
function Il(...e) {
  const [n] = e, i = Ve(), s = Ve();
  if (!fn(n))
    throw Rr(Mr.INVALID_ARGUMENT);
  const c = n, h = ah(e, i, s, sh);
  return [i.key || "", c, i, h];
}
function vp(e, n, i) {
  oh(e.__numberFormatters, n, i);
}
const zv = (e) => e, jv = (e) => "", Uv = "text", Bv = (e) => e.length === 0 ? "" : su(e), Hv = Mf;
function bl(e, n) {
  return e = Math.abs(e), n === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function Vv(e) {
  var i, s;
  const n = fn(e.pluralIndex) ? e.pluralIndex : -1;
  return fn((i = e.named) == null ? void 0 : i.count) ? e.named.count : fn((s = e.named) == null ? void 0 : s.n) ? e.named.n : n;
}
function Wv(e) {
  const n = Ve();
  for (const i of Object.keys(e)) {
    const s = e[i];
    n[i] = le(s) ? Qi(s) : s;
  }
  return n;
}
function Yv(e = {}) {
  var Q, X, ct;
  const n = e.locale, i = Vv(e), s = le(n) && e.pluralRules && Ze(pn(e.pluralRules, n)) ? e.pluralRules[n] : bl, c = s === bl ? void 0 : bl, h = (gt) => gt[s(i, gt.length, c)], m = e.list || [], y = (gt) => m[gt], v = e.named || Ve(), E = fn(e.pluralIndex), C = e.escapeNamed ? Wv(v) : null, A = (gt) => {
    let J;
    return C && gt in C ? J = C[gt] : (J = Of(gt) ? pn(v, gt) : v[gt], C && le(J) && (J = Qi(J))), E && !J && (gt === "count" || gt === "n") ? e.pluralIndex : J;
  };
  function x(gt, J) {
    const Rt = Ze(e.messages) ? e.messages(gt, !!J) : Ne(e.messages) ? e.messages[gt] : !1;
    return Rt || (e.parent ? e.parent.message(gt) : jv);
  }
  const F = (gt) => e.modifiers ? pn(e.modifiers, gt) : zv, B = Ze((Q = e.processor) == null ? void 0 : Q.normalize) ? e.processor.normalize : Bv, R = Ze((X = e.processor) == null ? void 0 : X.interpolate) ? e.processor.interpolate : Hv, V = le((ct = e.processor) == null ? void 0 : ct.type) ? e.processor.type : Uv, D = {
    list: y,
    named: A,
    plural: h,
    linked: (gt, ...J) => {
      const [Rt, vt] = J;
      let Pt = "text", Ut = "";
      J.length === 1 ? Ne(Rt) ? (Ut = Rt.modifier || Ut, Pt = Rt.type || Pt) : le(Rt) && (Ut = Rt || Ut) : J.length === 2 && (le(Rt) && (Ut = Rt || Ut), le(vt) && (Pt = vt || Pt));
      const ee = x(gt, !0)(D), ne = ee === "" || ee === void 0 ? gt : ee, pt = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        Pt === "vnode" && nn(ne) && Ut ? ne[0] : ne
      );
      if (!Ut)
        return pt;
      const be = F(Ut);
      return Ze(be) ? be(pt, Pt) : pt;
    },
    message: x,
    type: V,
    interpolate: R,
    normalize: B,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: hn(Ve(), m, C || v, E ? { count: A("count"), n: A("n") } : {})
  };
  return D;
}
const wp = () => "", Gv = Object.freeze(Ve()), Tr = (e) => Ze(e), va = (e) => le(e) || bo(e) || Tr(e);
function xp(e, ...n) {
  const { fallbackFormat: i, postTranslation: s, unresolving: c, messageCompiler: h, fallbackLocale: m, messages: y } = e, [v, E] = ql(...n), C = en(E.missingWarn) ? E.missingWarn : e.missingWarn, A = en(E.fallbackWarn) ? E.fallbackWarn : e.fallbackWarn, x = en(E.escapeParameter) ? E.escapeParameter : e.escapeParameter, F = !!E.resolvedMessage, B = le(E.default) ? E.default : (en(E.default) ? E.default : i) ? h ? v : () => v : null, R = B != null && (le(B) || Ze(B)), V = cu(e, E);
  x && Kv(E);
  let [O, D, Q] = F ? [v, V, pn(y, V) || Ve()] : Fl(e, v, V, m, A, C), X = O, ct = v;
  if (!F && !va(X) && R && (X = B, ct = X), !F && (!va(X) || !le(D)))
    return c ? ts : v;
  let gt = !1;
  const J = () => {
    gt = !0;
  }, Rt = Tr(X) ? X : lh(e, v, D, X, ct, J);
  if (gt)
    return X;
  const vt = e.processor == null ? Rt[Kf] : void 0, Pt = vt === void 0 ? Yv(nw(e, D, Q, E, x)) : void 0, Ut = Jv(e, Rt, Pt, vt);
  let ee = s ? s(Ut, v) : Ut;
  if (x && le(ee) && (ee = D_(ee)), __INTLIFY_PROD_DEVTOOLS__) {
    const ne = {
      timestamp: Date.now(),
      key: le(v) ? v : Tr(X) ? X.key : "",
      locale: D || (Tr(X) ? X.locale : ""),
      format: le(X) ? X : Tr(X) ? X.source : "",
      message: ee
    };
    ne.meta = hn({}, e.__meta, /* @__PURE__ */ Nv() || {}), pv(ne);
  }
  return ee;
}
function Kv(e) {
  nn(e.list) && (e.list = e.list.map((n) => le(n) ? Qi(n) : n));
}
function Xv(e) {
  return le(e) ? e : Qi(Mf(e));
}
function Qv(e, n) {
  return !n || Ze(e == null ? void 0 : e.interpolate) ? e : hn({}, e, {
    interpolate: Xv
  });
}
function Fl(e, n, i, s, c, h) {
  const { messages: m, onWarn: y, messageResolver: v, localeFallbacker: E } = e, C = E(e, s, i);
  let A = Ve(), x, F = null;
  const B = "translate";
  for (let R = 0; R < C.length && (x = C[R], A = pn(m, x) || Ve(), (F = v(A, n)) === null && (F = pn(A, n)), !va(F)); R++)
    if (!qv(x, C)) {
      const V = eh(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        n,
        x,
        h,
        B
      );
      V !== n && (F = V);
    }
  return [F, x, A];
}
function lh(e, n, i, s, c, h) {
  const { messageCompiler: m, warnHtmlMessage: y } = e;
  if (Tr(s)) {
    const E = s;
    return E.locale = E.locale || i, E.key = E.key || n, E;
  }
  if (m == null) {
    const E = (() => s);
    return E.locale = i, E.key = n, E;
  }
  const v = m(s, tw(e, i, c, s, y, h));
  return v.locale = i, v.key = n, v.source = s, v;
}
function Jv(e, n, i, s) {
  return i ? n(i) : s;
}
function Zv(e) {
  const n = Object.getPrototypeOf(e);
  return n === Object.prototype || n === null;
}
function ql(...e) {
  const [n, i, s] = e;
  if (!le(n) && !fn(n) && !Tr(n) && !bo(n))
    throw Rr(Mr.INVALID_ARGUMENT);
  const c = fn(n) ? String(n) : (Tr(n), n);
  if (i === void 0 && s === void 0)
    return [c, Gv];
  const h = Ve();
  return fn(i) ? h.plural = i : le(i) ? h.default = i : rn(i) && !(au(i) && Zv(i)) ? h.named = i : nn(i) && (h.list = i), fn(s) ? h.plural = s : le(s) ? h.default = s : rn(s) && hn(h, s), [c, h];
}
function tw(e, n, i, s, c, h) {
  return {
    locale: n,
    key: i,
    warnHtmlMessage: c,
    onError: (m) => {
      throw h && h(m), m;
    },
    onCacheKey: (m) => Ky(n, i, m)
  };
}
function ew(e, n, i, s, c) {
  const { messages: h, messageResolver: m, localeFallbacker: y } = e, v = y(e, s, i);
  for (let E = 0; E < v.length; E++) {
    const C = pn(h, v[E]);
    if (C == null)
      continue;
    let A = C === c ? null : m(C, n);
    if (A === null && (A = pn(C, n)), va(A))
      return A;
  }
  return null;
}
function nw(e, n, i, s, c) {
  const { modifiers: h, pluralRules: m, messageResolver: y, fallbackLocale: v, fallbackContext: E } = e, C = en(s.fallbackWarn) ? s.fallbackWarn : e.fallbackWarn, A = en(s.missingWarn) ? s.missingWarn : e.missingWarn, F = {
    locale: n,
    modifiers: h,
    pluralRules: m,
    messages: (R, V) => {
      let O = y(i, R);
      if (O == null && V && E && ew(e, R, n, v, i) != null && (O = Fl(e, R, n, v, C, A)[0]), O == null && (E || V)) {
        const [D, , Q] = Fl(
          E || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          R,
          n,
          v,
          C,
          A
        );
        O = D ?? y(Q, R);
      }
      if (le(O) || bo(O)) {
        let D = !1;
        const X = lh(e, R, n, O, R, () => {
          D = !0;
        });
        return D ? wp : X;
      } else return Tr(O) ? O : wp;
    }
  }, B = Qv(e.processor, c);
  return B && (F.processor = B), s.list && (F.list = s.list), s.named && (F.named = s.named, c && (F.escapeNamed = !0)), fn(s.plural) && (F.pluralIndex = s.plural), F;
}
tv();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const rw = "11.4.27";
function ow() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Xi().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const Xn = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: hv,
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
  return Ji(e, null, void 0);
}
const zl = /* @__PURE__ */ Hr("__translateVNode"), jl = /* @__PURE__ */ Hr("__datetimeParts"), Ul = /* @__PURE__ */ Hr("__numberParts"), aw = Hr("__setPluralRules"), iw = /* @__PURE__ */ Hr("__injectWithOption"), qo = /* @__PURE__ */ Hr("__dispose");
let uh = null;
{
  const e = Xi().__VUE_INSTANCE_SETTERS__;
  nn(e) && e.push((n) => {
    uh = n;
  });
}
function uo(e) {
  return !!Of(e);
}
function wa(e) {
  if (!Ne(e) || bo(e))
    return e;
  for (const n in e)
    if (pr(e, n))
      if (!n.includes("."))
        Ne(e[n]) && wa(e[n]);
      else {
        const i = n.split("."), s = i.length - 1;
        let c = e, h = !1;
        for (let y = 0; y < s; y++) {
          if (i[y] === "__proto__")
            throw new Error(`unsafe key: ${i[y]}`);
          if (i[y] in c || (c[i[y]] = Ve()), !Ne(c[i[y]])) {
            h = !0;
            break;
          }
          if (bo(c[i[y]]) && Gf.includes(i[y + 1])) {
            h = !0;
            break;
          }
          c = c[i[y]];
        }
        h || (c[i[s]] = e[n], delete e[n]);
        const m = c[i[s]];
        Ne(m) && wa(m);
      }
  return e;
}
function ch(e, n) {
  const { messages: i, __i18n: s, messageResolver: c, flatJson: h } = n, m = rn(i) ? i : nn(s) ? Ve() : { [e]: Ve() };
  if (nn(s) && s.forEach((y) => {
    if ("locale" in y && "resource" in y) {
      const { locale: v, resource: E } = y;
      if (v) {
        if (uo(v))
          return;
        m[v] = pn(m, v) || Ve(), Ni(E, m[v]);
      } else
        Ni(E, m);
    } else
      le(y) && Ni(JSON.parse(y), m);
  }), c == null && h)
    for (const y in m)
      pr(m, y) && wa(m[y]);
  return m;
}
function dh(e) {
  return e.type;
}
function sw(e, n, i) {
  let s = Ne(n.messages) ? n.messages : Ve();
  "__i18nGlobal" in i && (s = ch(e.locale.value, {
    messages: s,
    __i18n: i.__i18nGlobal
  }));
  const c = Object.keys(s);
  c.length && c.forEach((h) => {
    e.mergeLocaleMessage(h, s[h]);
  });
  {
    if (Ne(n.datetimeFormats)) {
      const h = Object.keys(n.datetimeFormats);
      h.length && h.forEach((m) => {
        e.mergeDateTimeFormat(m, n.datetimeFormats[m]);
      });
    }
    if (Ne(n.numberFormats)) {
      const h = Object.keys(n.numberFormats);
      h.length && h.forEach((m) => {
        e.mergeNumberFormat(m, n.numberFormats[m]);
      });
    }
  }
}
function kp(e) {
  return Ye(k0, null, e, 0);
}
function du() {
  return uh ?? y0();
}
function ph(e) {
  return e.scope;
}
function lw(e, n) {
  const i = ph(e);
  i.active ? i.run(() => Up(n)) : n();
}
const Ep = "__INTLIFY_META__", Sp = () => [], uw = () => !1;
let Cp = 0;
function Op(e) {
  return ((n, i, s, c) => e(i, s, du() || void 0, c));
}
const cw = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = du();
  let n = null;
  return e && (n = dh(e)[Ep]) ? { [Ep]: n } : null;
};
function Bl(e = {}) {
  const { __root: n, __injectWithOption: i } = e, s = n === void 0, c = e.flatJson, h = qi ? _e : v0;
  let m = en(e.inheritLocale) ? e.inheritLocale : !0;
  const y = h(
    // prettier-ignore
    n && m ? n.locale.value : le(e.locale) ? e.locale : ji
  ), v = h(
    // prettier-ignore
    n && m ? n.fallbackLocale.value : le(e.fallbackLocale) || nn(e.fallbackLocale) || rn(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : y.value
  ), E = h(ch(y.value, e)), C = h(rn(e.datetimeFormats) ? e.datetimeFormats : { [y.value]: {} }), A = h(rn(e.numberFormats) ? e.numberFormats : { [y.value]: {} });
  let x = n ? n.missingWarn : en(e.missingWarn) || zi(e.missingWarn) ? e.missingWarn : !0, F = n ? n.fallbackWarn : en(e.fallbackWarn) || zi(e.fallbackWarn) ? e.fallbackWarn : !0, B = n ? n.fallbackRoot : en(e.fallbackRoot) ? e.fallbackRoot : !0, R = !!e.fallbackFormat, V = Ze(e.missing) ? e.missing : null, O = Ze(e.missing) ? Op(e.missing) : null, D = Ze(e.postTranslation) ? e.postTranslation : null, Q = n ? n.warnHtmlMessage : en(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, X = !!e.escapeParameter;
  const ct = n ? n.modifiers : rn(e.modifiers) ? e.modifiers : {};
  let gt = e.pluralRules || n && n.pluralRules, J;
  J = (() => {
    s && hp(null);
    const bt = {
      version: rw,
      locale: y.value,
      fallbackLocale: v.value,
      messages: E.value,
      modifiers: ct,
      pluralRules: gt,
      missing: O === null ? void 0 : O,
      missingWarn: x,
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
    bt.datetimeFormats = C.value, bt.numberFormats = A.value;
    const St = Iv(bt);
    return s && hp(St), St;
  })(), Di(J, y.value, v.value);
  function vt() {
    return [
      y.value,
      v.value,
      E.value,
      C.value,
      A.value
    ];
  }
  const Pt = jt({
    get: () => y.value,
    set: (bt) => {
      J.locale = bt, y.value = bt;
    }
  });
  function Ut(bt) {
    s || (J.fallbackContext = $v());
    try {
      return bt();
    } finally {
      s || (J.fallbackContext = void 0);
    }
  }
  function ee(bt) {
    Ut(() => Di(J, y.value, bt));
  }
  const ne = jt({
    get: () => v.value,
    set: (bt) => {
      v.value = bt, J.fallbackLocale = v.value, ee(v.value);
    }
  }), pt = jt(() => E.value), be = /* @__PURE__ */ jt(() => C.value), yt = /* @__PURE__ */ jt(() => A.value);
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
    O = Ze(bt) ? Op(bt) : null, V = Ze(bt) ? bt : null, J.missing = O;
  }
  const de = (bt, St, De, ke, Ae, Ie) => {
    vt();
    let on;
    try {
      __INTLIFY_PROD_DEVTOOLS__, on = Ut(() => bt(J));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (De !== "translate exists" && // for not `te` (e.g `t`)
    fn(on) && on === ts || De === "translate exists" && !on) {
      const [Qn, Vn, Jn] = St();
      return n && B ? ke(n) : Ae(Qn);
    } else {
      if (Ie(on))
        return on;
      throw ar(Xn.UNEXPECTED_RETURN_TYPE);
    }
  };
  function qt(...bt) {
    return de((St) => Reflect.apply(xp, null, [St, ...bt]), () => ql(...bt), "translate", (St) => Reflect.apply(St.t, St, [...bt]), (St) => St, (St) => le(St));
  }
  function he(...bt) {
    const [St, De, ke] = bt;
    if (ke && !Ne(ke))
      throw ar(Xn.INVALID_ARGUMENT);
    return qt(St, De, hn({ resolvedMessage: !0 }, ke || {}));
  }
  function Re(...bt) {
    return de((St) => Reflect.apply(bp, null, [St, ...bt]), () => $l(...bt), "datetime format", (St) => Reflect.apply(St.d, St, [...bt]), () => Ui, (St) => le(St) || nn(St));
  }
  function $e(...bt) {
    return de((St) => Reflect.apply(_p, null, [St, ...bt]), () => Il(...bt), "number format", (St) => Reflect.apply(St.n, St, [...bt]), () => Ui, (St) => le(St) || nn(St));
  }
  function Le(bt) {
    return bt.map((St) => le(St) || fn(St) || en(St) ? kp(String(St)) : St);
  }
  const ye = {
    normalize: Le,
    interpolate: (bt) => bt,
    type: "vnode"
  };
  function _t(...bt) {
    return de((St) => {
      let De;
      const ke = St;
      try {
        ke.processor = ye, De = Reflect.apply(xp, null, [ke, ...bt]);
      } finally {
        ke.processor = null;
      }
      return De;
    }, () => ql(...bt), "translate", (St) => St[zl](...bt), (St) => [kp(St)], (St) => nn(St));
  }
  function z(...bt) {
    return de((St) => Reflect.apply(_p, null, [St, ...bt]), () => Il(...bt), "number format", (St) => St[Ul](...bt), Sp, (St) => le(St) || nn(St));
  }
  function ot(...bt) {
    return de((St) => Reflect.apply(bp, null, [St, ...bt]), () => $l(...bt), "datetime format", (St) => St[jl](...bt), Sp, (St) => le(St) || nn(St));
  }
  function at(bt) {
    gt = bt, J.pluralRules = gt;
  }
  function Ft(bt, St) {
    const De = $t(bt), ke = J.messageResolver(De, St);
    return ke === null ? pn(De, St) : ke;
  }
  function te(bt, St) {
    return de(() => {
      if (!bt)
        return !1;
      const De = le(St) ? St : y.value, ke = le(St) ? [De] : J.localeFallbacker(J, v.value, De);
      for (let Ae = 0; Ae < ke.length; Ae++)
        if (va(Ft(ke[Ae], bt)))
          return !0;
      return !1;
    }, () => [bt], "translate exists", (De) => Reflect.apply(De.te, De, [bt, St]), uw, (De) => en(De));
  }
  function Qt(bt) {
    let St = null;
    const De = J.localeFallbacker(J, v.value, y.value);
    for (let ke = 0; ke < De.length; ke++) {
      const Ae = Ft(De[ke], bt);
      if (Ae != null) {
        St = Ae;
        break;
      }
    }
    return St;
  }
  function Ht(bt) {
    const St = Qt(bt);
    return St ?? (n && B ? n.tm(bt) || {} : {});
  }
  function $t(bt) {
    return pn(E.value, bt) || {};
  }
  function wt(bt, St) {
    uo(bt) || (c && wa(St), E.value[bt] = St, J.messages = E.value);
  }
  function W(bt, St) {
    uo(bt) || (E.value[bt] = pn(E.value, bt) || {}, c && wa(St), Ni(St, E.value[bt]), J.messages = E.value);
  }
  function U(bt) {
    return pn(C.value, bt) || {};
  }
  function dt(bt, St) {
    uo(bt) || (C.value[bt] = St, J.datetimeFormats = C.value, yp(J, bt, St));
  }
  function It(bt, St) {
    uo(bt) || (C.value[bt] = hn(pn(C.value, bt) || {}, St), J.datetimeFormats = C.value, yp(J, bt, St));
  }
  function se(bt) {
    return pn(A.value, bt) || {};
  }
  function ce(bt, St) {
    uo(bt) || (A.value[bt] = St, J.numberFormats = A.value, vp(J, bt, St));
  }
  function Ce(bt, St) {
    uo(bt) || (A.value[bt] = hn(pn(A.value, bt) || {}, St), J.numberFormats = A.value, vp(J, bt, St));
  }
  Cp++, Kn(v, () => ee(v.value), { deep: !0, flush: "sync" }), n && qi && (Kn(n.locale, (bt) => {
    m && (y.value = bt, J.locale = bt, Di(J, y.value, v.value));
  }), Kn(n.fallbackLocale, (bt) => {
    m && (v.value = bt, J.fallbackLocale = v.value, Di(J, y.value, v.value));
  }));
  const me = {
    id: Cp,
    locale: Pt,
    fallbackLocale: ne,
    get inheritLocale() {
      return m;
    },
    set inheritLocale(bt) {
      m = bt, bt && n && (Pt.value = n.locale.value, ne.value = n.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(E.value).sort();
    },
    messages: pt,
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
      return x;
    },
    set missingWarn(bt) {
      x = bt, J.missingWarn = x;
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
    [aw]: at
  };
  return me.datetimeFormats = be, me.numberFormats = yt, me.rt = he, me.te = te, me.tm = Ht, me.d = Re, me.n = $e, me.getDateTimeFormat = U, me.setDateTimeFormat = dt, me.mergeDateTimeFormat = It, me.getNumberFormat = se, me.setNumberFormat = ce, me.mergeNumberFormat = Ce, me[iw] = i, me[zl] = _t, me[jl] = ot, me[Ul] = z, me;
}
const pu = {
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
function dw({ slots: e }, n) {
  return n.length === 1 && n[0] === "default" ? (e.default ? e.default() : []).reduce((s, c) => [
    ...s,
    // prettier-ignore
    ...c.type === ge ? c.children : [c]
  ], []) : n.reduce((i, s) => {
    const c = e[s];
    return c && (i[s] = c()), i;
  }, Ve());
}
function fh() {
  return ge;
}
const pw = /* @__PURE__ */ ha({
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
  }, pu),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const { slots: i, attrs: s } = n, c = e.i18n || wn({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const h = () => {
        const v = Object.keys(i).filter((A) => A[0] !== "_"), E = Ve();
        e.locale && (E.locale = e.locale), e.plural !== void 0 && (E.plural = le(e.plural) ? +e.plural : e.plural);
        const C = dw(n, v);
        return c[zl](e.keypath, C, E);
      }, m = hn(Ve(), s), y = le(e.tag) || Ne(e.tag) ? e.tag : fh();
      return Ne(y) ? $i(y, m, { default: h }) : $i(y, m, h());
    };
  }
}), Dp = pw;
function fw(e) {
  return nn(e) && !le(e[0]);
}
function hh(e, n, i, s) {
  const { slots: c, attrs: h } = n;
  return () => {
    const m = () => {
      const E = { part: !0 };
      let C = Ve();
      e.locale && (E.locale = e.locale), le(e.format) ? E.key = e.format : Ne(e.format) && (le(e.format.key) && (E.key = e.format.key), C = Object.keys(e.format).reduce((F, B) => i.includes(B) ? hn(Ve(), F, { [B]: e.format[B] }) : F, Ve()));
      const A = s(e.value, E, C);
      let x = [E.key];
      return nn(A) ? x = A.map((F, B) => {
        const R = c[F.type], V = R ? R({ [F.type]: F.value, index: B, parts: A }) : [F.value];
        return fw(V) && (V[0].key = `${F.type}-${B}`), V;
      }) : le(A) && (x = [A]), x;
    }, y = hn(Ve(), h), v = le(e.tag) || Ne(e.tag) ? e.tag : fh();
    return Ne(v) ? $i(v, y, { default: m }) : $i(v, y, m());
  };
}
const hw = /* @__PURE__ */ ha({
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
  }, pu),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const i = e.i18n || wn({
      useScope: e.scope,
      __useComponent: !0
    });
    return hh(e, n, sh, (...s) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      i[Ul](...s)
    ));
  }
}), Mp = hw;
function mw(e, n) {
  const i = e;
  if (e.mode === "composition")
    return i.__getInstance(n) || e.global;
  {
    const s = i.__getInstance(n);
    return s != null ? s.__composer : e.global.__composer;
  }
}
function gw(e) {
  const n = (m) => {
    const { instance: y, value: v } = m;
    if (!y || !y.$)
      throw ar(Xn.UNEXPECTED_ERROR);
    const E = mw(e, y.$), C = Rp(v);
    return [
      Reflect.apply(E.t, E, [...Tp(C)]),
      E
    ];
  };
  return {
    created: (m, y) => {
      const [v, E] = n(y);
      if (qi) {
        const C = ph(y.instance.$);
        C.active && (m.__i18nWatcher = C.run(() => Kn(E.locale, () => {
          y.instance && y.instance.$forceUpdate();
        })));
      }
      m.__composer = E, m.textContent = v;
    },
    unmounted: (m) => {
      qi && m.__i18nWatcher && (m.__i18nWatcher(), m.__i18nWatcher = void 0, delete m.__i18nWatcher), m.__composer && (m.__composer = void 0, delete m.__composer);
    },
    beforeUpdate: (m, { value: y }) => {
      if (m.__composer) {
        const v = m.__composer, E = Rp(y);
        m.textContent = Reflect.apply(v.t, v, [
          ...Tp(E)
        ]);
      }
    },
    getSSRProps: (m) => {
      const [y] = n(m);
      return { textContent: y };
    }
  };
}
function Rp(e) {
  if (le(e))
    return { path: e };
  if (rn(e)) {
    if (!("path" in e))
      throw ar(Xn.REQUIRED_VALUE, "path");
    return e;
  } else
    throw ar(Xn.INVALID_VALUE);
}
function Tp(e) {
  const { path: n, locale: i, args: s, choice: c, plural: h } = e, m = {}, y = s || {};
  return le(i) && (m.locale = i), fn(c) && (m.plural = c), fn(h) && (m.plural = h), [n, y, m];
}
function bw(e, n, ...i) {
  const s = rn(i[0]) ? i[0] : {};
  (en(s.globalInstall) ? s.globalInstall : !0) && ([Dp.name, "I18nT"].forEach((h) => e.component(h, Dp)), [Mp.name, "I18nN"].forEach((h) => e.component(h, Mp)), [Ap.name, "I18nD"].forEach((h) => e.component(h, Ap))), e.directive("t", gw(n));
}
const yw = /* @__PURE__ */ Hr("global-vue-i18n");
function _w(e = {}) {
  const n = en(e.globalInjection) ? e.globalInjection : !0, i = /* @__PURE__ */ new Map(), [s, c] = vw(e), h = /* @__PURE__ */ Hr("");
  function m(C) {
    return i.get(C) || null;
  }
  function y(C, A) {
    i.set(C, A);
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
    install(C, ...A) {
      if (C.__VUE_I18N_SYMBOL__ = h, C.provide(C.__VUE_I18N_SYMBOL__, E), rn(A[0])) {
        const B = A[0];
        E.__composerExtend = B.__composerExtend, E.__vueI18nExtend = B.__vueI18nExtend;
      }
      let x = null;
      n && (x = Ow(C, E.global)), bw(C, E, ...A);
      const F = C.unmount;
      C.unmount = () => {
        x && x(), E.dispose(), F();
      };
    },
    // global accessor
    get global() {
      return c;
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
  return E;
}
function wn(e = {}) {
  const n = du();
  if (n == null)
    throw ar(Xn.MUST_BE_CALL_SETUP_TOP);
  if (!n.isCE && n.appContext.app != null && !n.appContext.app.__VUE_I18N_SYMBOL__)
    throw ar(Xn.NOT_INSTALLED);
  const i = ww(n), s = kw(i), c = dh(n), h = xw(e, c);
  if (h === "global")
    return sw(s, e, c), s;
  if (h === "parent") {
    let v = Lp(i, n, e.__useComponent);
    return v == null && (v = s), v;
  }
  if (h === "isolated") {
    if (i.mode !== "composition")
      throw ar(Xn.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const v = i, E = hn({}, e), C = Lp(i, n);
    E.__root = C || s;
    const A = Bl(E);
    return v.__composerExtend && (A[qo] = v.__composerExtend(A)), b0() && Up(() => {
      const F = A[qo];
      F && (F(), delete A[qo]);
    }), A;
  }
  const m = i;
  let y = m.__getInstance(n);
  if (y == null) {
    const v = hn({}, e);
    "__i18n" in c && (v.__i18n = c.__i18n), s && (v.__root = s), y = Bl(v), m.__composerExtend && (y[qo] = m.__composerExtend(y)), m.__setInstance(n, y), Sw(m, n, y);
  }
  return y;
}
function vw(e, n) {
  const i = w0(), s = i.run(() => Bl(e));
  if (s == null)
    throw ar(Xn.UNEXPECTED_ERROR);
  return [i, s];
}
function ww(e) {
  const n = _0(e.isCE ? yw : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!n)
    throw ar(e.isCE ? Xn.NOT_INSTALLED_WITH_PROVIDE : Xn.UNEXPECTED_ERROR);
  return n;
}
function xw(e, n) {
  return au(e) ? "__i18n" in n ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function kw(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function Lp(e, n, i = !1) {
  let s = null;
  const c = n.root;
  let h = Ew(n, i);
  for (; h != null; ) {
    const m = e;
    if (e.mode === "composition" && (s = m.__getInstance(h)), s != null || c === h)
      break;
    h = h.parent;
  }
  return s;
}
function Ew(e, n = !1) {
  return e == null ? null : n && e.vnode.ctx || e.parent;
}
function Sw(e, n, i) {
  _o(() => {
  }, n), lw(n, () => {
    const s = i;
    e.__deleteInstance(n);
    const c = s[qo];
    c && (c(), delete s[qo]);
  });
}
const Cw = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], Pp = ["t", "rt", "d", "n", "tm", "te"];
function Ow(e, n) {
  const i = /* @__PURE__ */ Object.create(null);
  return Cw.forEach((c) => {
    const h = Object.getOwnPropertyDescriptor(n, c);
    if (!h)
      throw ar(Xn.UNEXPECTED_ERROR);
    const m = x0(h.value) ? {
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
    Object.defineProperty(i, c, m);
  }), e.config.globalProperties.$i18n = i, Pp.forEach((c) => {
    const h = Object.getOwnPropertyDescriptor(n, c);
    if (!h || !h.value)
      throw ar(Xn.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${c}`, h);
  }), () => {
    delete e.config.globalProperties.$i18n, Pp.forEach((c) => {
      delete e.config.globalProperties[`$${c}`];
    });
  };
}
const Dw = /* @__PURE__ */ ha({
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
  }, pu),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const i = e.i18n || wn({
      useScope: e.scope,
      __useComponent: !0
    });
    return hh(e, n, ih, (...s) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      i[jl](...s)
    ));
  }
}), Ap = Dw;
ow();
Tv(uv);
Lv(Dv);
Pv(gv);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = Xi();
  e.__INTLIFY__ = !0, cv(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const Mw = { class: "card" }, Rw = { class: "card-title text-capitalize me-auto" }, Tw = {
  key: 0,
  class: ""
}, Lw = {
  key: 1,
  class: "pl3 text-capitalize"
}, Pw = {
  style: { "table-layout": "fixed" },
  class: "table table-sm table-hover table-borderless",
  id: "opplan-attributes-drvtable"
}, Aw = { key: 0 }, Nw = { style: { width: "120px" } }, $w = {
  id: "thead1",
  class: "text-capitalize"
}, Iw = {
  key: 0,
  class: "text-capitalize"
}, Fw = ["href"], qw = {
  key: 1,
  class: "text-capitalize"
}, zw = { key: 1 }, jw = { class: "text-capitalize" }, Uw = { id: "referencerow" }, Bw = { key: 2 }, Hw = { class: "text-capitalize" }, Vw = { id: "ownerrow" }, Ww = ["href"], Yw = { key: 3 }, Gw = { class: "text-capitalize" }, Kw = { id: "itemrow" }, Xw = ["href"], Qw = { key: 4 }, Jw = { style: { "max-width": "100%", "white-space": "nowrap", overflow: "hidden" } }, Zw = { key: 5 }, t1 = { class: "text-capitalize" }, e1 = { id: "supplierrow" }, n1 = ["href"], r1 = { key: 6 }, o1 = { style: { "max-width": "calc(100% - 120px)", "white-space": "nowrap", overflow: "hidden" } }, a1 = { style: { "max-width": "100%", "white-space": "nowrap", overflow: "hidden" } }, i1 = { key: 7 }, s1 = { class: "text-capitalize" }, l1 = { id: "locationrow" }, u1 = ["href"], c1 = { key: 8 }, d1 = { class: "text-capitalize" }, p1 = { key: 9 }, f1 = { class: "text-capitalize" }, h1 = { id: "originrow" }, m1 = ["href"], g1 = { key: 10 }, b1 = {
  key: 0,
  class: "text-capitalize"
}, y1 = {
  key: 1,
  class: "text-capitalize"
}, _1 = { id: "destinationrow" }, v1 = ["href"], w1 = { key: 11 }, x1 = {
  key: 0,
  class: "text-capitalize"
}, k1 = {
  key: 1,
  class: "text-capitalize"
}, E1 = {
  key: 2,
  class: "text-capitalize"
}, S1 = {
  key: 3,
  class: "text-capitalize"
}, C1 = {
  key: 4,
  class: "text-capitalize"
}, O1 = { key: 5 }, D1 = { key: 6 }, M1 = ["value"], R1 = ["readonly"], T1 = ["readonly"], L1 = { key: 12 }, P1 = { class: "text-capitalize" }, A1 = { key: 13 }, N1 = {
  key: 0,
  class: "text-capitalize"
}, $1 = {
  key: 1,
  class: "text-capitalize"
}, I1 = {
  key: 2,
  class: "text-capitalize"
}, F1 = {
  key: 3,
  class: "text-capitalize"
}, q1 = {
  key: 4,
  class: "text-capitalize"
}, z1 = { key: 5 }, j1 = { key: 6 }, U1 = ["value"], B1 = ["readonly"], H1 = ["readonly"], V1 = { class: "text-capitalize" }, W1 = { key: 0 }, Y1 = { key: 1 }, G1 = { key: 0 }, K1 = ["readonly"], X1 = ["readonly"], Q1 = { class: "text-capitalize" }, J1 = { key: 0 }, Z1 = { key: 1 }, t3 = { key: 2 }, e3 = { key: 3 }, n3 = {
  key: 14,
  id: "statusrow"
}, r3 = { class: "text-capitalize" }, o3 = {
  key: 0,
  class: "btn-group",
  role: "group"
}, a3 = ["disabled", "onClick"], i3 = ["disabled"], s3 = {
  key: 1,
  class: "btn-group",
  role: "group"
}, l3 = ["disabled"], u3 = ["disabled"], c3 = ["disabled"], d3 = ["disabled"], p3 = ["disabled"], f3 = ["disabled"], h3 = { key: 15 }, m3 = { class: "text-capitalize" }, g3 = {
  __name: "OperationplanFormCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  emits: ["opplan-form-changed", "widget-toggle"],
  setup(e, { emit: n }) {
    const { t: i } = wn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = Nn(), c = Ai(s), h = jt(() => s.exporting), m = e, y = n, v = jt(() => {
      var ne;
      return ((ne = m.widget[1]) == null ? void 0 : ne.collapsed) ?? !1;
    }), E = () => {
      var ne;
      (ne = m.widget) != null && ne[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: m.widget[0], state: !v.value }
        })
      );
    }, C = (ne) => Object.prototype.hasOwnProperty.call(s.operationplan, ne), A = jt(() => {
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
        ([pt]) => !ne.includes(pt) && Object.prototype.hasOwnProperty.call(s.operationplan, pt) && s.operationplan[pt] != null
      ).sort().reverse();
    }), x = window.editable || !1, F = window.actions || {};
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
    }, D = ["proposed", "approved", "confirmed", "completed", "closed"], Q = jt(() => s.selectedStatusCounts), X = jt(() => s.selectedOperationplans.length), ct = jt(() => !!s.selectedStatusCounts.proposed), gt = Yy(async (ne, pt) => {
      if (pt !== "") {
        try {
          await c.setEditFormValues(ne, pt);
        } catch (be) {
          console.error("Edit form save failed:", be);
        }
        y("opplan-form-changed");
      }
    }, 300);
    function J(ne, pt) {
      gt(ne, pt);
    }
    async function Rt(ne) {
      try {
        await c.setStatus(ne) && y("opplan-form-changed");
      } catch (pt) {
        console.error("Batch status change failed:", pt);
      }
    }
    async function vt(ne, pt) {
      try {
        await c.shiftGroupDates(ne, pt) && y("opplan-form-changed");
      } catch (be) {
        console.error("Batch date shift failed:", be);
      }
    }
    const Pt = window.formatDuration, Ut = jt(() => window.url_prefix || "");
    function ee(ne, pt = null) {
      if (pt == null || pt === "")
        return `${Ut.value}${ne}`;
      const be = encodeURIComponent(pt), yt = ne.endsWith("/") && !ne.includes("?") ? "/" : "";
      return `${Ut.value}${ne}${be}${yt}`;
    }
    return (ne, pt) => {
      var yt, Mt, re, xe, Et, de, qt, he, Re, $e, Le, ue, ye, _t, z, ot, at, Ft, te, Qt, Ht, $t;
      const be = xa("tooltip");
      return T(), P("div", Mw, [
        g("div", {
          class: "card-header d-flex align-items-center",
          onClick: E,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_operationplanpanel",
          "aria-expanded": "false",
          "aria-controls": "widget_operationplanpanel"
        }, [
          g("h5", Rw, [
            V.value ? (T(), P("span", Tw, j(w(i)("selected")) + " " + j(w(s).selectedOperationplans.length), 1)) : ut("", !0),
            w(s).operationplan.type && !V.value ? (T(), P("span", Lw, j(R[w(s).operationplan.type]), 1)) : ut("", !0)
          ]),
          pt[31] || (pt[31] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        ((yt = w(s).operationplan) == null ? void 0 : yt.quantity) !== void 0 ? (T(), P("div", {
          key: 0,
          class: Se(["card-body collapse", { show: !v.value }]),
          id: "widget_operationplanpanel",
          onShow: pt[30] || (pt[30] = (wt) => w(s).operationplan.reference || w(s).operationplan.operationplan__reference)
        }, [
          g("table", Pw, [
            g("tbody", null, [
              (Mt = w(s).operationplan.operation) != null && Mt.name || w(s).operationplan.name ? (T(), P("tr", Aw, [
                g("th", Nw, [
                  g("b", $w, j(w(i)("name")) + " ", 1)
                ]),
                g("th", null, [
                  C("operation") ? (T(), P("b", Iw, [
                    Bt(j(w(s).operationplan.operation.name) + " ", 1),
                    g("a", {
                      href: ee(
                        "/detail/input/operation/",
                        (re = w(s).operationplan.operation) == null ? void 0 : re.name
                      ),
                      "data-entity": "input/operation",
                      onClick: pt[0] || (pt[0] = Ee(() => {
                      }, ["stop"]))
                    }, [...pt[32] || (pt[32] = [
                      g("span", { class: "fa fa-caret-right" }, null, -1)
                    ])], 8, Fw)
                  ])) : ut("", !0),
                  C("operation") ? ut("", !0) : (T(), P("b", qw, j(w(s).operationplan.name), 1))
                ])
              ])) : ut("", !0),
              !V.value && w(s).operationplan.type !== "STCK" ? (T(), P("tr", zw, [
                g("td", null, [
                  g("b", jw, j(w(i)("reference")), 1)
                ]),
                g("td", Uw, j(w(s).operationplan.reference), 1)
              ])) : ut("", !0),
              w(s).operationplan.type === "MO" && w(s).operationplan.owner ? (T(), P("tr", Bw, [
                g("td", null, [
                  g("b", Hw, j(w(i)("owner")), 1)
                ]),
                g("td", Vw, [
                  Bt(j(w(s).operationplan.owner) + " ", 1),
                  g("a", {
                    href: ee(
                      "/detail/input/manufacturingorder/",
                      w(s).operationplan.reference
                    ),
                    "data-entity": "input/manufacturingorder",
                    onClick: pt[1] || (pt[1] = Ee(() => {
                    }, ["stop"]))
                  }, [...pt[33] || (pt[33] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, Ww)
                ])
              ])) : ut("", !0),
              w(s).operationplan.item !== null && !V.value ? (T(), P("tr", Yw, [
                g("td", null, [
                  g("b", Gw, j(w(i)("item")), 1)
                ]),
                g("td", Kw, [
                  Bt(j(w(s).operationplan.item) + " ", 1),
                  g("a", {
                    href: ee(
                      "/detail/input/item/",
                      w(s).operationplan.item
                    ),
                    "data-entity": "input/item",
                    onClick: pt[2] || (pt[2] = Ee(() => {
                    }, ["stop"]))
                  }, [...pt[34] || (pt[34] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, Xw)
                ])
              ])) : ut("", !0),
              w(s).operationplan.item__description !== null && !V.value ? (T(), P("tr", Qw, [
                pt[35] || (pt[35] = g("td", null, null, -1)),
                g("td", null, [
                  Oe((T(), P("div", Jw, [
                    Bt(j(w(s).operationplan.item__description), 1)
                  ])), [
                    [be, w(s).operationplan.item__description]
                  ])
                ])
              ])) : ut("", !0),
              w(s).operationplan.type === "PO" ? (T(), P("tr", Zw, [
                g("td", null, [
                  g("b", t1, j(w(i)("supplier")), 1)
                ]),
                g("td", e1, [
                  Bt(j(w(s).operationplan.supplier) + " ", 1),
                  g("a", {
                    href: ee(
                      "/detail/input/supplier/",
                      w(s).operationplan.supplier
                    ),
                    "data-entity": "input/supplier",
                    onClick: pt[3] || (pt[3] = Ee(() => {
                    }, ["stop"]))
                  }, [...pt[36] || (pt[36] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, n1)
                ])
              ])) : ut("", !0),
              w(s).operationplan.supplier__description !== null && !V.value ? (T(), P("tr", r1, [
                pt[37] || (pt[37] = g("td", null, null, -1)),
                g("td", o1, [
                  Oe((T(), P("div", a1, [
                    Bt(j(w(s).operationplan.supplier__description), 1)
                  ])), [
                    [be, w(s).operationplan.supplier__description]
                  ])
                ])
              ])) : ut("", !0),
              w(s).operationplan.location !== null && !V.value ? (T(), P("tr", i1, [
                g("td", null, [
                  g("b", s1, j(w(i)("location")), 1)
                ]),
                g("td", l1, [
                  Bt(j(w(s).operationplan.location) + " ", 1),
                  g("a", {
                    href: ee(
                      "/detail/input/location/",
                      w(s).operationplan.location
                    ),
                    "data-entity": "input/location",
                    onClick: pt[4] || (pt[4] = Ee(() => {
                    }, ["stop"]))
                  }, [...pt[38] || (pt[38] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, u1)
                ])
              ])) : ut("", !0),
              w(s).operationplan.batch ? (T(), P("tr", c1, [
                g("td", null, [
                  g("b", d1, j(w(i)("batch")), 1)
                ]),
                g("td", null, j(w(s).operationplan.batch), 1)
              ])) : ut("", !0),
              w(s).operationplan.type === "DO" ? (T(), P("tr", p1, [
                g("td", null, [
                  g("b", f1, j(w(i)("origin")), 1)
                ]),
                g("td", h1, [
                  Bt(j(w(s).operationplan.origin) + " ", 1),
                  g("a", {
                    href: ee(
                      "/detail/input/location/",
                      w(s).operationplan.origin
                    ),
                    "data-entity": "input/location",
                    onClick: pt[5] || (pt[5] = Ee(() => {
                    }, ["stop"]))
                  }, [...pt[39] || (pt[39] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, m1)
                ])
              ])) : ut("", !0),
              w(s).operationplan.type === "DO" ? (T(), P("tr", g1, [
                g("td", null, [
                  w(s).operationplan.type !== "STCK" ? (T(), P("b", b1, j(w(i)("destination")), 1)) : ut("", !0),
                  w(s).operationplan.type === "STCK" ? (T(), P("b", y1, j(w(i)("location")), 1)) : ut("", !0)
                ]),
                g("td", _1, [
                  Bt(j(w(s).operationplan.destination) + " ", 1),
                  g("a", {
                    href: ee(
                      "/detail/input/location/",
                      w(s).operationplan.destination
                    ),
                    "data-entity": "input/location",
                    onClick: pt[6] || (pt[6] = Ee(() => {
                    }, ["stop"]))
                  }, [...pt[40] || (pt[40] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, v1)
                ])
              ])) : ut("", !0),
              w(s).operationplan.type !== "STCK" ? (T(), P("tr", w1, [
                g("td", null, [
                  (w(s).operationplan.type === "MO" || w(s).operationplan.type === "WO") && !w(s).operationplan.colmodel ? (T(), P("b", x1, j(w(i)("start date")), 1)) : ut("", !0),
                  w(s).operationplan.type === "PO" && !w(s).operationplan.colmodel ? (T(), P("b", k1, j(w(i)("ordering date")), 1)) : ut("", !0),
                  w(s).operationplan.type === "DO" && !w(s).operationplan.colmodel ? (T(), P("b", E1, j(w(i)("shipping date")), 1)) : ut("", !0),
                  (xe = w(s).operationplan.colmodel) != null && xe.operationplan__startdate ? (T(), P("b", S1, j(w(i)(
                    w(s).operationplan.colmodel.operationplan__startdate.label
                  )), 1)) : ut("", !0),
                  (Et = w(s).operationplan.colmodel) != null && Et.startdate && !((de = w(s).operationplan.colmodel) != null && de.operationplan__startdate) ? (T(), P("b", C1, j(w(i)(w(s).operationplan.colmodel.startdate.label)), 1)) : ut("", !0),
                  (qt = w(s).operationplan.colmodel) != null && qt.startdate && !((he = w(s).operationplan.colmodel) != null && he.operationplan__startdate) && ((Re = w(s).operationplan.colmodel) != null && Re.startdate || V.value) ? (T(), P("small", O1, "  (" + j(w(i)((($e = w(s).operationplan.colmodel) == null ? void 0 : $e.startdate.type) || "min")) + ") ", 1)) : ut("", !0),
                  (Le = w(s).operationplan.colmodel) != null && Le.operationplan__startdate ? (T(), P("small", D1, "  (" + j(w(i)(
                    (ue = w(s).operationplan.colmodel) == null ? void 0 : ue.operationplan__startdate.type
                  )) + ") ", 1)) : ut("", !0)
                ]),
                g("td", null, [
                  V.value ? (T(), P("input", {
                    key: 0,
                    class: "form-control border-0 bg-transparent",
                    type: "datetime-local",
                    value: w(s).operationplan.startdate || w(s).operationplan.start,
                    readonly: "",
                    onInput: pt[7] || (pt[7] = (wt) => vt("startdate", wt.target.value))
                  }, null, 40, M1)) : ut("", !0),
                  !V.value && !C("operationplan__startdate") ? Oe((T(), P("input", {
                    key: 1,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": pt[8] || (pt[8] = (wt) => w(s).operationplan.start = wt),
                    onInput: pt[9] || (pt[9] = (wt) => J("startdate", wt.target.value)),
                    readonly: !w(x)
                  }, null, 40, R1)), [
                    [nr, w(s).operationplan.start]
                  ]) : ut("", !0),
                  !V.value && C("operationplan__startdate") ? Oe((T(), P("input", {
                    key: 2,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": pt[10] || (pt[10] = (wt) => w(s).operationplan.operationplan__startdate = wt),
                    onInput: pt[11] || (pt[11] = (wt) => J("startdate", wt.target.value)),
                    readonly: !w(x)
                  }, null, 40, T1)), [
                    [nr, w(s).operationplan.operationplan__startdate]
                  ]) : ut("", !0)
                ])
              ])) : ut("", !0),
              w(s).operationplan.setupend && !V.value ? (T(), P("tr", L1, [
                g("td", null, [
                  g("b", P1, j(w(i)("setup end date")), 1)
                ]),
                g("td", null, j(w(zr)(
                  w(s).operationplan.setupend || w(s).operationplan.operationplan__setupend
                )), 1)
              ])) : ut("", !0),
              w(s).operationplan.type !== "STCK" ? (T(), P("tr", A1, [
                g("td", null, [
                  w(s).operationplan.type === "MO" && !w(s).operationplan.colmodel ? (T(), P("b", N1, j(w(i)("end date")), 1)) : ut("", !0),
                  w(s).operationplan.type === "PO" && !w(s).operationplan.colmodel ? (T(), P("b", $1, j(w(i)("receipt date")), 1)) : ut("", !0),
                  w(s).operationplan.type === "DO" && !w(s).operationplan.colmodel ? (T(), P("b", I1, j(w(i)("receipt date")), 1)) : ut("", !0),
                  (ye = w(s).operationplan.colmodel) != null && ye.enddate && !((_t = w(s).operationplan.colmodel) != null && _t.operationplan__enddate) ? (T(), P("b", F1, j(w(i)(w(s).operationplan.colmodel.enddate.label)), 1)) : ut("", !0),
                  (z = w(s).operationplan.colmodel) != null && z.operationplan__enddate ? (T(), P("b", q1, j(w(i)(w(s).operationplan.colmodel.operationplan__enddate.label)), 1)) : ut("", !0),
                  pt[41] || (pt[41] = Bt("  ", -1)),
                  (ot = w(s).operationplan.colmodel) != null && ot.enddate && !((at = w(s).operationplan.colmodel) != null && at.operationplan__enddate) && ((Ft = w(s).operationplan.colmodel) != null && Ft.enddate || V.value) ? (T(), P("small", z1, "  (" + j(w(i)(((te = w(s).operationplan.colmodel) == null ? void 0 : te.enddate.type) || "max")) + ") ", 1)) : ut("", !0),
                  (Qt = w(s).operationplan.colmodel) != null && Qt.operationplan__enddate ? (T(), P("small", j1, " (" + j(w(i)(
                    (Ht = w(s).operationplan.colmodel) == null ? void 0 : Ht.operationplan__enddate.type
                  )) + ") ", 1)) : ut("", !0)
                ]),
                g("td", null, [
                  V.value ? (T(), P("input", {
                    key: 0,
                    class: "form-control border-0 bg-transparent",
                    type: "datetime-local",
                    value: w(s).operationplan.enddate || w(s).operationplan.end,
                    readonly: "",
                    onInput: pt[12] || (pt[12] = (wt) => vt("enddate", wt.target.value))
                  }, null, 40, U1)) : ut("", !0),
                  !V.value && !C("operationplan__enddate") ? Oe((T(), P("input", {
                    key: 1,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": pt[13] || (pt[13] = (wt) => w(s).operationplan.end = wt),
                    onInput: pt[14] || (pt[14] = (wt) => J("enddate", wt.target.value)),
                    readonly: !w(x)
                  }, null, 40, B1)), [
                    [nr, w(s).operationplan.end]
                  ]) : ut("", !0),
                  !V.value && C("operationplan__enddate") ? Oe((T(), P("input", {
                    key: 2,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": pt[15] || (pt[15] = (wt) => w(s).operationplan.operationplan__enddate = wt),
                    onInput: pt[16] || (pt[16] = (wt) => J("enddate", wt.target.value)),
                    readonly: !w(x)
                  }, null, 40, H1)), [
                    [nr, w(s).operationplan.operationplan__enddate]
                  ]) : ut("", !0)
                ])
              ])) : ut("", !0),
              g("tr", null, [
                g("td", null, [
                  g("b", V1, j(w(i)("quantity")), 1),
                  pt[42] || (pt[42] = Bt("  ", -1)),
                  V.value && w(s).operationplan.colmodel && !w(s).operationplan.colmodel.operationplan__quantity ? (T(), P("small", W1, "(" + j(w(i)(w(s).operationplan.colmodel.quantity.type)) + ") ", 1)) : ut("", !0),
                  V.value && w(s).operationplan.colmodel && w(s).operationplan.colmodel.operationplan__quantity ? (T(), P("small", Y1, "(" + j(w(i)(
                    w(s).operationplan.colmodel.operationplan__quantity.type
                  )) + ") ", 1)) : ut("", !0)
                ]),
                g("td", null, [
                  V.value || w(s).operationplan.type == "STCK" ? (T(), P("span", G1, j(w(Je)(
                    w(s).operationplan.operationplan__quantity || w(s).operationplan.quantity || 0
                  )), 1)) : ut("", !0),
                  !V.value && !C("operationplan__quantity") && w(s).operationplan.type !== "STCK" ? Oe((T(), P("input", {
                    key: 1,
                    class: "form-control",
                    type: "number",
                    "onUpdate:modelValue": pt[17] || (pt[17] = (wt) => w(s).operationplan.quantity = wt),
                    onInput: pt[18] || (pt[18] = (wt) => J("quantity", wt.target.value)),
                    readonly: !w(x)
                  }, null, 40, K1)), [
                    [nr, w(s).operationplan.quantity]
                  ]) : ut("", !0),
                  !V.value && C("operationplan__quantity") && w(s).operationplan.type !== "STCK" ? Oe((T(), P("input", {
                    key: 2,
                    class: "form-control",
                    type: "number",
                    "onUpdate:modelValue": pt[19] || (pt[19] = (wt) => w(s).operationplan.operationplan__quantity = wt),
                    onInput: pt[20] || (pt[20] = (wt) => J("quantity", wt.target.value)),
                    readonly: !w(x)
                  }, null, 40, X1)), [
                    [nr, w(s).operationplan.operationplan__quantity]
                  ]) : ut("", !0)
                ])
              ]),
              (T(!0), P(ge, null, Me(A.value, ([wt, W]) => (T(), P("tr", { key: wt }, [
                g("td", null, [
                  g("b", Q1, j(w(i)(W.label)), 1),
                  pt[43] || (pt[43] = Bt("   ", -1)),
                  g("small", null, "(" + j(w(i)(W.type)) + ")", 1)
                ]),
                ["number", "color", "currency", "currencyWithBlanks"].includes(
                  W.formatter
                ) ? (T(), P("td", J1, j(w(Je)(w(s).operationplan[wt])), 1)) : ut("", !0),
                W.formatter === "date" ? (T(), P("td", Z1, j(w(zr)(w(s).operationplan[wt])), 1)) : ut("", !0),
                W.formatter === "duration" ? (T(), P("td", t3, j(w(Pt)(w(s).operationplan[wt])), 1)) : ut("", !0),
                [
                  "date",
                  "number",
                  "color",
                  "currency",
                  "currencyWithBlanks",
                  "duration"
                ].includes(W.formatter) ? ut("", !0) : (T(), P("td", e3, j(w(s).operationplan[wt]), 1))
              ]))), 128)),
              w(s).operationplan.type !== "STCK" && w(s).selectedOperationplans.length > 0 ? (T(), P("tr", n3, [
                g("td", null, [
                  g("b", r3, j(w(i)("status")), 1)
                ]),
                g("td", null, [
                  V.value ? (T(), P("div", o3, [
                    (T(), P(ge, null, Me(D, (wt) => Oe((T(), P("button", {
                      key: wt,
                      type: "button",
                      class: Se([
                        "btn btn-sm text-capitalize",
                        Q.value[wt] === X.value ? "btn-secondary" : "btn-primary"
                      ]),
                      disabled: w(F).hasOwnProperty("erp_incr_export") || Q.value[wt] === X.value,
                      onClick: (W) => Rt(wt)
                    }, [
                      g("i", {
                        class: Se(O[wt])
                      }, null, 2),
                      Bt(" " + j(Q.value[wt] || 0), 1)
                    ], 10, a3)), [
                      [be, w(i)(wt)]
                    ])), 64)),
                    w(x) && w(F).hasOwnProperty("erp_incr_export") && ct.value ? (T(), P("button", {
                      key: 0,
                      id: "erp_incr_exportBtn",
                      type: "button",
                      class: "btn btn-primary text-capitalize",
                      disabled: h.value,
                      onClick: pt[21] || (pt[21] = (wt) => B())
                    }, [
                      h.value ? (T(), P(ge, { key: 0 }, [
                        pt[44] || (pt[44] = g("span", { class: "spinner-border spinner-border-sm me-1" }, null, -1)),
                        Bt(" " + j(w(i)("Exporting...")), 1)
                      ], 64)) : (T(), P(ge, { key: 1 }, [
                        Bt(j(w(i)("Export")), 1)
                      ], 64))
                    ], 8, i3)) : ut("", !0)
                  ])) : (T(), P("div", s3, [
                    !w(x) && w(s).operationplan.status === w(i)("proposed") || w(x) ? Oe((T(), P("button", {
                      key: 0,
                      id: "proposedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "proposed" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "proposed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: pt[22] || (pt[22] = (wt) => J("status", "proposed")),
                      disabled: w(F).hasOwnProperty("erp_incr_export") || !w(x)
                    }, [...pt[45] || (pt[45] = [
                      g("i", { class: "fa fa-unlock" }, null, -1)
                    ])], 10, l3)), [
                      [be, w(i)("proposed")]
                    ]) : ut("", !0),
                    !w(x) && w(s).operationplan.status === w(i)("approved") || w(x) ? Oe((T(), P("button", {
                      key: 1,
                      id: "approvedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "approved" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "approved" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: pt[23] || (pt[23] = (wt) => J("status", "approved")),
                      disabled: w(F).hasOwnProperty("erp_incr_export") || !w(x)
                    }, [...pt[46] || (pt[46] = [
                      g("i", { class: "fa fa-unlock-alt" }, null, -1)
                    ])], 10, u3)), [
                      [be, w(i)("approved")]
                    ]) : ut("", !0),
                    !w(x) && w(s).operationplan.status === w(i)("confirmed") || w(x) ? Oe((T(), P("button", {
                      key: 2,
                      id: "confirmedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "confirmed" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "confirmed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: pt[24] || (pt[24] = (wt) => J("status", "confirmed")),
                      disabled: w(F).hasOwnProperty("erp_incr_export") || !w(x)
                    }, [...pt[47] || (pt[47] = [
                      g("i", { class: "fa fa-lock" }, null, -1)
                    ])], 10, c3)), [
                      [be, w(i)("confirmed")]
                    ]) : ut("", !0),
                    !w(x) && w(s).operationplan.status === w(i)("completed") || w(x) ? Oe((T(), P("button", {
                      key: 3,
                      id: "completedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "completed" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "completed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: pt[25] || (pt[25] = (wt) => J("status", "completed")),
                      disabled: w(F).hasOwnProperty("erp_incr_export") || !w(x)
                    }, [...pt[48] || (pt[48] = [
                      g("i", { class: "fa fa-check" }, null, -1)
                    ])], 10, d3)), [
                      [be, w(i)("completed")]
                    ]) : ut("", !0),
                    !w(x) && w(s).operationplan.status === w(i)("closed") || w(x) ? Oe((T(), P("button", {
                      key: 4,
                      id: "closedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "closed" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "closed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: pt[26] || (pt[26] = (wt) => J("status", "closed")),
                      disabled: w(F).hasOwnProperty("erp_incr_export") || !w(x)
                    }, [...pt[49] || (pt[49] = [
                      g("i", { class: "fa fa-times" }, null, -1)
                    ])], 10, p3)), [
                      [be, w(i)("closed")]
                    ]) : ut("", !0),
                    w(x) && w(F).hasOwnProperty("erp_incr_export") && (w(s).operationplan.status === "proposed" || w(s).operationplan.operationplan__status === "proposed") ? (T(), P("button", {
                      key: 5,
                      id: "erp_incr_exportBtn",
                      type: "button",
                      class: "btn btn-primary text-capitalize",
                      disabled: h.value || !(($t = w(s).operationplan) != null && $t.reference),
                      onClick: pt[27] || (pt[27] = (wt) => B())
                    }, [
                      h.value ? (T(), P(ge, { key: 0 }, [
                        pt[50] || (pt[50] = g("span", { class: "spinner-border spinner-border-sm me-1" }, null, -1)),
                        Bt(" " + j(w(i)("Exporting...")), 1)
                      ], 64)) : (T(), P(ge, { key: 1 }, [
                        Bt(j(w(i)("Export")), 1)
                      ], 64))
                    ], 8, f3)) : ut("", !0)
                  ]))
                ])
              ])) : ut("", !0),
              C("remark") && w(s).operationplan.type !== "STCK" ? (T(), P("tr", h3, [
                g("td", null, [
                  g("b", m3, j(w(i)("remark")), 1)
                ]),
                g("td", null, [
                  Oe(g("input", {
                    class: "form-control",
                    "onUpdate:modelValue": pt[28] || (pt[28] = (wt) => w(s).operationplan.remark = wt),
                    onInput: pt[29] || (pt[29] = (wt) => J("remark", wt.target.value))
                  }, null, 544), [
                    [nr, w(s).operationplan.remark]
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
function b3(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var yl = { exports: {} }, Np;
function y3() {
  return Np || (Np = 1, (function(e) {
    (function() {
      var n = {
        version: "3.5.17"
      }, i = [].slice, s = function(t) {
        return i.call(t);
      }, c = this.document;
      function h(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function m(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (c)
        try {
          s(c.documentElement.childNodes)[0].nodeType;
        } catch {
          s = function(r) {
            for (var o = r.length, a = new Array(o); o--; ) a[o] = r[o];
            return a;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), c)
        try {
          c.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var y = this.Element.prototype, v = y.setAttribute, E = y.setAttributeNS, C = this.CSSStyleDeclaration.prototype, A = C.setProperty;
          y.setAttribute = function(r, o) {
            v.call(this, r, o + "");
          }, y.setAttributeNS = function(r, o, a) {
            E.call(this, r, o, a + "");
          }, C.setProperty = function(r, o, a) {
            A.call(this, r, o + "", a);
          };
        }
      n.ascending = x;
      function x(t, r) {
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
        if (o.length) return n.quantile(o.sort(x), 0.5);
      }, n.variance = function(t, r) {
        var o = t.length, a = 0, l, u, p = 0, d = -1, f = 0;
        if (arguments.length === 1)
          for (; ++d < o; )
            B(l = F(t[d])) && (u = l - a, a += u / ++f, p += u * (l - a));
        else
          for (; ++d < o; )
            B(l = F(r.call(t, t[d], d))) && (u = l - a, a += u / ++f, p += u * (l - a));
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
      var V = R(x);
      n.bisectLeft = V.left, n.bisect = n.bisectRight = V.right, n.bisector = function(t) {
        return R(t.length === 1 ? function(r, o) {
          return x(t(r), o);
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
          t.forEach(function(d, f) {
            o.set(d, f);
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
        has: Pt,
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
        empty: pt,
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
      function Pt(t) {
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
      function pt() {
        for (var t in this._) return !1;
        return !0;
      }
      n.nest = function() {
        var t = {}, r = [], o = [], a, l;
        function u(d, f, b) {
          if (b >= r.length) return l ? l.call(t, f) : a ? f.sort(a) : f;
          for (var _ = -1, k = f.length, S = r[b++], N, Y, M, L = new ct(), I; ++_ < k; )
            (I = L.get(N = S(Y = f[_]))) ? I.push(Y) : L.set(N, [Y]);
          return d ? (Y = d(), M = function(G, q) {
            Y.set(G, u(d, q, b));
          }) : (Y = {}, M = function(G, q) {
            Y[G] = u(d, q, b);
          }), L.forEach(M), Y;
        }
        function p(d, f) {
          if (f >= r.length) return d;
          var b = [], _ = o[f++];
          return d.forEach(function(k, S) {
            b.push({
              key: k,
              values: p(S, f)
            });
          }), _ ? b.sort(function(k, S) {
            return _(k.key, S.key);
          }) : b;
        }
        return t.map = function(d, f) {
          return u(f, d, 0);
        }, t.entries = function(d) {
          return p(u(n.map, d, 0), 0);
        }, t.key = function(d) {
          return r.push(d), t;
        }, t.sortKeys = function(d) {
          return o[r.length - 1] = d, t;
        }, t.sortValues = function(d) {
          return a = d, t;
        }, t.rollup = function(d) {
          return l = d, t;
        }, t;
      }, n.set = function(t) {
        var r = new be();
        if (t) for (var o = 0, a = t.length; o < a; ++o) r.add(t[o]);
        return r;
      };
      function be() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      X(be, {
        has: Pt,
        add: function(t) {
          return this._[Rt(t += "")] = !0, t;
        },
        remove: Ut,
        values: ee,
        size: ne,
        empty: pt,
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
        for (var t = new de(), r = -1, o = arguments.length; ++r < o; ) t[arguments[r]] = qt(t);
        return t;
      };
      function de() {
      }
      de.prototype.on = function(t, r) {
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
          for (var l = r, u = -1, p = l.length, d; ++u < p; ) (d = l[u].on) && d.apply(this, arguments);
          return t;
        }
        return a.on = function(l, u) {
          var p = o.get(l), d;
          return arguments.length < 2 ? p && p.on : (p && (p.on = null, r = r.slice(0, d = r.indexOf(p)).concat(r.slice(d + 1)), o.remove(l)), u && r.push(o.set(l, {
            on: u
          })), t);
        }, a;
      }
      n.event = null;
      function he() {
        n.event.preventDefault();
      }
      function Re() {
        for (var t = n.event, r; r = t.sourceEvent; ) t = r;
        return t;
      }
      function $e(t) {
        for (var r = new de(), o = 0, a = arguments.length; ++o < a; ) r[arguments[o]] = qt(r);
        return r.of = function(l, u) {
          return function(p) {
            try {
              var d = p.sourceEvent = n.event;
              p.target = t, n.event = p, r[p.type].apply(l, u);
            } finally {
              n.event = d;
            }
          };
        }, r;
      }
      n.requote = function(t) {
        return t.replace(Le, "\\$&");
      };
      var Le = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, ue = {}.__proto__ ? function(t, r) {
        t.__proto__ = r;
      } : function(t, r) {
        for (var o in r) t[o] = r[o];
      };
      function ye(t) {
        return ue(t, at), t;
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
        return n.select(c.documentElement);
      };
      var at = n.selection.prototype = [];
      at.select = function(t) {
        var r = [], o, a, l, u;
        t = Ft(t);
        for (var p = -1, d = this.length; ++p < d; ) {
          r.push(o = []), o.parentNode = (l = this[p]).parentNode;
          for (var f = -1, b = l.length; ++f < b; )
            (u = l[f]) ? (o.push(a = t.call(u, u.__data__, f, p)), a && "__data__" in u && (a.__data__ = u.__data__)) : o.push(null);
        }
        return ye(r);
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
          for (var p = this[l], d = -1, f = p.length; ++d < f; )
            (a = p[d]) && (r.push(o = s(t.call(a, a.__data__, d, l))), o.parentNode = a);
        return ye(r);
      };
      function te(t) {
        return typeof t == "function" ? t : function() {
          return z(t, this);
        };
      }
      var Qt = "http://www.w3.org/1999/xhtml", Ht = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: Qt,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      n.ns = {
        prefix: Ht,
        qualify: function(t) {
          var r = t.indexOf(":"), o = t;
          return r >= 0 && (o = t.slice(0, r)) !== "xmlns" && (t = t.slice(r + 1)), Ht.hasOwnProperty(o) ? {
            space: Ht[o],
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
        function d() {
          var f = r.apply(this, arguments);
          f == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, f);
        }
        return r == null ? t.local ? a : o : typeof r == "function" ? t.local ? d : p : t.local ? u : l;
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
          for (r in t) this.each(dt(r, t[r]));
          return this;
        }
        return this.each(dt(t, r));
      };
      function W(t) {
        return new RegExp("(?:^|\\s+)" + n.requote(t) + "(?:\\s+|$)", "g");
      }
      function U(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function dt(t, r) {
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
            for (o in t) this.each(se(o, t[o], r));
            return this;
          }
          if (a < 2) {
            var l = this.node();
            return m(l).getComputedStyle(l, null).getPropertyValue(t);
          }
          o = "";
        }
        return this.each(se(t, r, o));
      };
      function se(t, r, o) {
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
        return this.each(me);
      };
      function me() {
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
          var S, N = _.length, Y = k.length, M = Math.min(N, Y), L = new Array(Y), I = new Array(Y), G = new Array(N), q, H;
          if (r) {
            var lt = new ct(), st = new Array(N), it;
            for (S = -1; ++S < N; )
              (q = _[S]) && (lt.has(it = r.call(q, q.__data__, S)) ? G[S] = q : lt.set(it, q), st[S] = it);
            for (S = -1; ++S < Y; )
              (q = lt.get(it = r.call(k, H = k[S], S))) ? q !== !0 && (L[S] = q, q.__data__ = H) : I[S] = bt(H), lt.set(it, !0);
            for (S = -1; ++S < N; )
              S in st && lt.get(st[S]) !== !0 && (G[S] = _[S]);
          } else {
            for (S = -1; ++S < M; )
              q = _[S], H = k[S], q ? (q.__data__ = H, L[S] = q) : I[S] = bt(H);
            for (; S < Y; ++S)
              I[S] = bt(k[S]);
            for (; S < N; ++S)
              G[S] = _[S];
          }
          I.update = L, I.parentNode = L.parentNode = G.parentNode = _.parentNode, d.push(I), f.push(L), b.push(G);
        }
        var d = Ae([]), f = ye([]), b = ye([]);
        if (typeof t == "function")
          for (; ++o < a; )
            p(l = this[o], t.call(l, l.parentNode.__data__, o));
        else
          for (; ++o < a; )
            p(l = this[o], t);
        return f.enter = function() {
          return d;
        }, f.exit = function() {
          return b;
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
          for (var d = 0, f = a.length; d < f; d++)
            (l = a[d]) && t.call(l, l.__data__, d, u) && o.push(l);
        }
        return ye(r);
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
        return arguments.length || (t = x), function(r, o) {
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
          for (var l = t[o], u = 0, p = l.length, d; u < p; u++)
            (d = l[u]) && r(d, u, o);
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
      function Ae(t) {
        return ue(t, Ie), t;
      }
      var Ie = [];
      n.selection.enter = Ae, n.selection.enter.prototype = Ie, Ie.append = at.append, Ie.empty = at.empty, Ie.node = at.node, Ie.call = at.call, Ie.size = at.size, Ie.select = function(t) {
        for (var r = [], o, a, l, u, p, d = -1, f = this.length; ++d < f; ) {
          l = (u = this[d]).update, r.push(o = []), o.parentNode = u.parentNode;
          for (var b = -1, _ = u.length; ++b < _; )
            (p = u[b]) ? (o.push(l[b] = a = t.call(u.parentNode, p.__data__, b, d)), a.__data__ = p.__data__) : o.push(null);
        }
        return ye(r);
      }, Ie.insert = function(t, r) {
        return arguments.length < 2 && (r = on(this)), at.insert.call(this, t, r);
      };
      function on(t) {
        var r, o;
        return function(a, l, u) {
          var p = t[u].update, d = p.length, f;
          for (u != o && (o = u, r = 0), l >= r && (r = l + 1); !(f = p[r]) && ++r < d; ) ;
          return f;
        };
      }
      n.select = function(t) {
        var r;
        return typeof t == "string" ? (r = [_t(t, c)], r.parentNode = c.documentElement) : (r = [t], r.parentNode = h(t)), ye([r]);
      }, n.selectAll = function(t) {
        var r;
        return typeof t == "string" ? (r = s(z(t, c)), r.parentNode = c.documentElement) : (r = s(t), r.parentNode = null), ye([r]);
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
        p && (t = p, u = xn);
        function d() {
          var _ = this[a];
          _ && (this.removeEventListener(t, _, _.$), delete this[a]);
        }
        function f() {
          var _ = u(r, s(arguments));
          d.call(this), this.addEventListener(t, this[a] = _, _.$ = o), _._ = r;
        }
        function b() {
          var _ = new RegExp("^__on([^.]+)" + n.requote(t) + "$"), k;
          for (var S in this)
            if (k = S.match(_)) {
              var N = this[S];
              this.removeEventListener(k[1], N, N.$), delete this[S];
            }
        }
        return l ? r ? f : d : r ? Et : b;
      }
      var Vn = n.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      c && Vn.forEach(function(t) {
        "on" + t in c && Vn.remove(t);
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
      function xn(t, r) {
        var o = Jn(t, r);
        return function(a) {
          var l = this, u = a.relatedTarget;
          (!u || u !== l && !(u.compareDocumentPosition(l) & 8)) && o.call(l, a);
        };
      }
      var Gt, Lt = 0;
      function ie(t) {
        var r = ".dragsuppress-" + ++Lt, o = "click" + r, a = n.select(m(t)).on("touchmove" + r, he).on("dragstart" + r, he).on("selectstart" + r, he);
        if (Gt == null && (Gt = "onselectstart" in t ? !1 : re(t.style, "userSelect")), Gt) {
          var l = h(t).style, u = l[Gt];
          l[Gt] = "none";
        }
        return function(p) {
          if (a.on(r, null), Gt && (l[Gt] = u), p) {
            var d = function() {
              a.on(o, null);
            };
            a.on(o, function() {
              he(), d();
            }, !0), setTimeout(d, 0);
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
        function u(p, d, f, b, _) {
          return function() {
            var k = this, S = n.event.target.correspondingElement || n.event.target, N = k.parentNode, Y = t.of(k, arguments), M = 0, L = p(), I = ".drag" + (L == null ? "" : "-" + L), G, q = n.select(f(S)).on(b + I, st).on(_ + I, it), H = ie(S), lt = d(N, L);
            r ? (G = r.apply(k, arguments), G = [G.x - lt[0], G.y - lt[1]]) : G = [0, 0], Y({
              type: "dragstart"
            });
            function st() {
              var nt = d(N, L), xt, Ct;
              nt && (xt = nt[0] - lt[0], Ct = nt[1] - lt[1], M |= xt | Ct, lt = nt, Y({
                type: "drag",
                x: nt[0] + G[0],
                y: nt[1] + G[1],
                dx: xt,
                dy: Ct
              }));
            }
            function it() {
              d(N, L) && (q.on(b + I, null).on(_ + I, null), H(M), Y({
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
      var et = 1e-6, Yt = et * et, Ot = Math.PI, pe = 2 * Ot, Z = pe - et, ft = Ot / 2, K = Ot / 180, tt = 180 / Ot;
      function Vt(t) {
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
      function On(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function je(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var dn = Math.SQRT2, Dn = 2, Yr = 4;
      n.interpolateZoom = function(t, r) {
        var o = t[0], a = t[1], l = t[2], u = r[0], p = r[1], d = r[2], f = u - o, b = p - a, _ = f * f + b * b, k, S;
        if (_ < Yt)
          S = Math.log(d / l) / dn, k = function(G) {
            return [o + G * f, a + G * b, l * Math.exp(dn * G * S)];
          };
        else {
          var N = Math.sqrt(_), Y = (d * d - l * l + Yr * _) / (2 * l * Dn * N), M = (d * d - l * l - Yr * _) / (2 * d * Dn * N), L = Math.log(Math.sqrt(Y * Y + 1) - Y), I = Math.log(Math.sqrt(M * M + 1) - M);
          S = (I - L) / dn, k = function(G) {
            var q = G * S, H = cn(L), lt = l / (Dn * N) * (H * On(dn * q + L) - Qe(L));
            return [o + lt * f, a + lt * b, l * H / cn(dn * q + L)];
          };
        }
        return k.duration = S * 1e3, k;
      }, n.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, r, o, a, l = [960, 500], u = Gr, p = 250, d = 0, f = "mousedown.zoom", b = "mousemove.zoom", _ = "mouseup.zoom", k, S = "touchstart.zoom", N, Y = $e(q, "zoomstart", "zoom", "zoomend"), M, L, I, G;
        At || (At = "onwheel" in c ? (Kr = function() {
          return -n.event.deltaY * (n.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in c ? (Kr = function() {
          return n.event.wheelDelta;
        }, "mousewheel") : (Kr = function() {
          return -n.event.detail;
        }, "MozMousePixelScroll"));
        function q(mt) {
          mt.on(f, zt).on(At + ".zoom", kt).on("dblclick.zoom", Tt).on(S, ht);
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
              var fe = l[0], ve = l[1], Pe = o ? o[0] : fe / 2, Be = o ? o[1] : ve / 2, Rn = n.interpolateZoom([(Pe - t.x) / t.k, (Be - t.y) / t.k, fe / t.k], [(Pe - Xt.x) / Xt.k, (Be - Xt.y) / Xt.k, fe / Xt.k]);
              return function(Fn) {
                var Tn = Rn(Fn), Un = fe / Tn[2];
                this.__chart__ = t = {
                  x: Pe - Tn[0] * Un,
                  y: Be - Tn[1] * Un,
                  k: Un
                }, Wt(Dt);
              };
            }).each("interrupt.zoom", function() {
              Nt(Dt);
            }).each("end.zoom", function() {
              Nt(Dt);
            }) : (this.__chart__ = t, Ct(Dt), Wt(Dt), Nt(Dt));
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
        function nt(mt, Dt, Xt, fe) {
          mt.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, st(Math.pow(2, fe)), it(o = Dt, Xt), mt = n.select(mt), p > 0 && (mt = mt.transition().duration(p)), mt.call(q.event);
        }
        function xt() {
          L && L.domain(M.range().map(function(mt) {
            return (mt - t.x) / t.k;
          }).map(M.invert)), G && G.domain(I.range().map(function(mt) {
            return (mt - t.y) / t.k;
          }).map(I.invert));
        }
        function Ct(mt) {
          d++ || mt({
            type: "zoomstart"
          });
        }
        function Wt(mt) {
          xt(), mt({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function Nt(mt) {
          --d || (mt({
            type: "zoomend"
          }), o = null);
        }
        function zt() {
          var mt = this, Dt = Y.of(mt, arguments), Xt = 0, fe = n.select(m(mt)).on(b, Be).on(_, Rn), ve = H(n.mouse(mt)), Pe = ie(mt);
          gi.call(mt), Ct(Dt);
          function Be() {
            Xt = 1, it(n.mouse(mt), ve), Wt(Dt);
          }
          function Rn() {
            fe.on(b, null).on(_, null), Pe(Xt), Nt(Dt);
          }
        }
        function ht() {
          var mt = this, Dt = Y.of(mt, arguments), Xt = {}, fe = 0, ve, Pe = ".zoom-" + n.event.changedTouches[0].identifier, Be = "touchmove" + Pe, Rn = "touchend" + Pe, Fn = [], Tn = n.select(mt), Un = ie(mt);
          Bn(), Ct(Dt), Tn.on(f, null).on(S, Bn);
          function En() {
            var dr = n.touches(mt);
            return ve = t.k, dr.forEach(function(bn) {
              bn.identifier in Xt && (Xt[bn.identifier] = H(bn));
            }), dr;
          }
          function Bn() {
            var dr = n.event.target;
            n.select(dr).on(Be, io).on(Rn, g0), Fn.push(dr);
            for (var bn = n.event.changedTouches, tr = 0, gr = bn.length; tr < gr; ++tr)
              Xt[bn[tr].identifier] = null;
            var er = En(), Ao = Date.now();
            if (er.length === 1) {
              if (Ao - N < 500) {
                var so = er[0];
                nt(mt, so, Xt[so.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), he();
              }
              N = Ao;
            } else if (er.length > 1) {
              var so = er[0], Fr = er[1], vi = so[0] - Fr[0], wd = so[1] - Fr[1];
              fe = vi * vi + wd * wd;
            }
          }
          function io() {
            var dr = n.touches(mt), bn, tr, gr, er;
            gi.call(mt);
            for (var Ao = 0, so = dr.length; Ao < so; ++Ao, er = null)
              if (gr = dr[Ao], er = Xt[gr.identifier]) {
                if (tr) break;
                bn = gr, tr = er;
              }
            if (er) {
              var Fr = (Fr = gr[0] - bn[0]) * Fr + (Fr = gr[1] - bn[1]) * Fr, vi = fe && Math.sqrt(Fr / fe);
              bn = [(bn[0] + gr[0]) / 2, (bn[1] + gr[1]) / 2], tr = [(tr[0] + er[0]) / 2, (tr[1] + er[1]) / 2], st(vi * ve);
            }
            N = null, it(bn, tr), Wt(Dt);
          }
          function g0() {
            if (n.event.touches.length) {
              for (var dr = n.event.changedTouches, bn = 0, tr = dr.length; bn < tr; ++bn)
                delete Xt[dr[bn].identifier];
              for (var gr in Xt)
                return void En();
            }
            n.selectAll(Fn).on(Pe, null), Tn.on(f, zt).on(S, ht), Un(), Nt(Dt);
          }
        }
        function kt() {
          var mt = Y.of(this, arguments);
          k ? clearTimeout(k) : (gi.call(this), r = H(o = a || n.mouse(this)), Ct(mt)), k = setTimeout(function() {
            k = null, Nt(mt);
          }, 50), he(), st(Math.pow(2, Kr() * 2e-3) * t.k), it(o, r), Wt(mt);
        }
        function Tt() {
          var mt = n.mouse(this), Dt = Math.log(t.k) / Math.LN2;
          nt(this, mt, H(mt), n.event.shiftKey ? Math.ceil(Dt) - 1 : Math.floor(Dt) + 1);
        }
        return n.rebind(q, Y, "on");
      };
      var Gr = [0, 1 / 0], Kr, At;
      n.color = Te;
      function Te() {
      }
      Te.prototype.toString = function() {
        return this.rgb() + "";
      }, n.hsl = Ke;
      function Ke(t, r, o) {
        return this instanceof Ke ? (this.h = +t, this.s = +r, void (this.l = +o)) : arguments.length < 2 ? t instanceof Ke ? new Ke(t.h, t.s, t.l) : gu("" + t, bu, Ke) : new Ke(t, r, o);
      }
      var sr = Ke.prototype = new Te();
      sr.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ke(this.h, this.s, this.l / t);
      }, sr.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ke(this.h, this.s, t * this.l);
      }, sr.rgb = function() {
        return Mn(this.h, this.s, this.l);
      };
      function Mn(t, r, o) {
        var a, l;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, r = isNaN(r) || r < 0 ? 0 : r > 1 ? 1 : r, o = o < 0 ? 0 : o > 1 ? 1 : o, l = o <= 0.5 ? o * (1 + r) : o + r - o * r, a = 2 * o - l;
        function u(d) {
          return d > 360 ? d -= 360 : d < 0 && (d += 360), d < 60 ? a + (l - a) * d / 60 : d < 180 ? l : d < 240 ? a + (l - a) * (240 - d) / 60 : a;
        }
        function p(d) {
          return Math.round(u(d) * 255);
        }
        return new jn(p(t + 120), p(t), p(t - 120));
      }
      n.hcl = $n;
      function $n(t, r, o) {
        return this instanceof $n ? (this.h = +t, this.c = +r, void (this.l = +o)) : arguments.length < 2 ? t instanceof $n ? new $n(t.h, t.c, t.l) : t instanceof Fe ? hu(t.l, t.a, t.b) : hu((t = yu((t = n.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new $n(t, r, o);
      }
      var sn = $n.prototype = new Te();
      sn.brighter = function(t) {
        return new $n(this.h, this.c, Math.min(100, this.l + Wn * (arguments.length ? t : 1)));
      }, sn.darker = function(t) {
        return new $n(this.h, this.c, Math.max(0, this.l - Wn * (arguments.length ? t : 1)));
      }, sn.rgb = function() {
        return Ue(this.h, this.c, this.l).rgb();
      };
      function Ue(t, r, o) {
        return isNaN(t) && (t = 0), isNaN(r) && (r = 0), new Fe(o, Math.cos(t *= K) * r, Math.sin(t) * r);
      }
      n.lab = Fe;
      function Fe(t, r, o) {
        return this instanceof Fe ? (this.l = +t, this.a = +r, void (this.b = +o)) : arguments.length < 2 ? t instanceof Fe ? new Fe(t.l, t.a, t.b) : t instanceof $n ? Ue(t.h, t.c, t.l) : yu((t = jn(t)).r, t.g, t.b) : new Fe(t, r, o);
      }
      var Wn = 18, Yo = 0.95047, fr = 1, vo = 1.08883, rs = Fe.prototype = new Te();
      rs.brighter = function(t) {
        return new Fe(Math.min(100, this.l + Wn * (arguments.length ? t : 1)), this.a, this.b);
      }, rs.darker = function(t) {
        return new Fe(Math.max(0, this.l - Wn * (arguments.length ? t : 1)), this.a, this.b);
      }, rs.rgb = function() {
        return fu(this.l, this.a, this.b);
      };
      function fu(t, r, o) {
        var a = (t + 16) / 116, l = a + r / 500, u = a - o / 200;
        return l = os(l) * Yo, a = os(a) * fr, u = os(u) * vo, new jn(is(3.2404542 * l - 1.5371385 * a - 0.4985314 * u), is(-0.969266 * l + 1.8760108 * a + 0.041556 * u), is(0.0556434 * l - 0.2040259 * a + 1.0572252 * u));
      }
      function hu(t, r, o) {
        return t > 0 ? new $n(Math.atan2(o, r) * tt, Math.sqrt(r * r + o * o), t) : new $n(NaN, NaN, t);
      }
      function os(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function as(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function is(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      n.rgb = jn;
      function jn(t, r, o) {
        return this instanceof jn ? (this.r = ~~t, this.g = ~~r, void (this.b = ~~o)) : arguments.length < 2 ? t instanceof jn ? new jn(t.r, t.g, t.b) : gu("" + t, jn, Mn) : new jn(t, r, o);
      }
      function mu(t) {
        return new jn(t >> 16, t >> 8 & 255, t & 255);
      }
      function Oa(t) {
        return mu(t) + "";
      }
      var Da = jn.prototype = new Te();
      Da.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var r = this.r, o = this.g, a = this.b, l = 30;
        return !r && !o && !a ? new jn(l, l, l) : (r && r < l && (r = l), o && o < l && (o = l), a && a < l && (a = l), new jn(Math.min(255, r / t), Math.min(255, o / t), Math.min(255, a / t)));
      }, Da.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new jn(t * this.r, t * this.g, t * this.b);
      }, Da.hsl = function() {
        return bu(this.r, this.g, this.b);
      }, Da.toString = function() {
        return "#" + wo(this.r) + wo(this.g) + wo(this.b);
      };
      function wo(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function gu(t, r, o) {
        var a = 0, l = 0, u = 0, p, d, f;
        if (p = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), p)
          switch (d = p[2].split(","), p[1]) {
            case "hsl":
              return o(parseFloat(d[0]), parseFloat(d[1]) / 100, parseFloat(d[2]) / 100);
            case "rgb":
              return r(ls(d[0]), ls(d[1]), ls(d[2]));
          }
        return (f = Ma.get(t)) ? r(f.r, f.g, f.b) : (t != null && t.charAt(0) === "#" && !isNaN(f = parseInt(t.slice(1), 16)) && (t.length === 4 ? (a = (f & 3840) >> 4, a = a >> 4 | a, l = f & 240, l = l >> 4 | l, u = f & 15, u = u << 4 | u) : t.length === 7 && (a = (f & 16711680) >> 16, l = (f & 65280) >> 8, u = f & 255)), r(a, l, u));
      }
      function bu(t, r, o) {
        var a = Math.min(t /= 255, r /= 255, o /= 255), l = Math.max(t, r, o), u = l - a, p, d, f = (l + a) / 2;
        return u ? (d = f < 0.5 ? u / (l + a) : u / (2 - l - a), t == l ? p = (r - o) / u + (r < o ? 6 : 0) : r == l ? p = (o - t) / u + 2 : p = (t - r) / u + 4, p *= 60) : (p = NaN, d = f > 0 && f < 1 ? 0 : p), new Ke(p, d, f);
      }
      function yu(t, r, o) {
        t = ss(t), r = ss(r), o = ss(o);
        var a = as((0.4124564 * t + 0.3575761 * r + 0.1804375 * o) / Yo), l = as((0.2126729 * t + 0.7151522 * r + 0.072175 * o) / fr), u = as((0.0193339 * t + 0.119192 * r + 0.9503041 * o) / vo);
        return Fe(116 * l - 16, 500 * (a - l), 200 * (l - u));
      }
      function ss(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function ls(t) {
        var r = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(r * 2.55) : r;
      }
      var Ma = n.map({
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
      Ma.forEach(function(t, r) {
        Ma.set(t, mu(r));
      });
      function ze(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      n.functor = ze, n.xhr = us(yt);
      function us(t) {
        return function(r, o, a) {
          return arguments.length === 2 && typeof o == "function" && (a = o, o = null), Ra(r, o, t, a);
        };
      }
      function Ra(t, r, o, a) {
        var l = {}, u = n.dispatch("beforesend", "progress", "load", "error"), p = {}, d = new XMLHttpRequest(), f = null;
        this.XDomainRequest && !("withCredentials" in d) && /^(http(s)?:)?\/\//.test(t) && (d = new XDomainRequest()), "onload" in d ? d.onload = d.onerror = b : d.onreadystatechange = function() {
          d.readyState > 3 && b();
        };
        function b() {
          var _ = d.status, k;
          if (!_ && Rh(d) || _ >= 200 && _ < 300 || _ === 304) {
            try {
              k = o.call(l, d);
            } catch (S) {
              u.error.call(l, S);
              return;
            }
            u.load.call(l, k);
          } else
            u.error.call(l, d);
        }
        return d.onprogress = function(_) {
          var k = n.event;
          n.event = _;
          try {
            u.progress.call(l, d);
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
          if (arguments.length === 2 && typeof k == "function" && (S = k, k = null), d.open(_, t, !0), r != null && !("accept" in p) && (p.accept = r + ",*/*"), d.setRequestHeader) for (var N in p) d.setRequestHeader(N, p[N]);
          return r != null && d.overrideMimeType && d.overrideMimeType(r), f != null && (d.responseType = f), S != null && l.on("error", S).on("load", function(Y) {
            S(null, Y);
          }), u.beforesend.call(l, d), d.send(k ?? null), l;
        }, l.abort = function() {
          return d.abort(), l;
        }, n.rebind(l, u, "on"), a == null ? l : l.get(Mh(a));
      }
      function Mh(t) {
        return t.length === 1 ? function(r, o) {
          t(r == null ? o : null);
        } : t;
      }
      function Rh(t) {
        var r = t.responseType;
        return r && r !== "text" ? t.response : t.responseText;
      }
      n.dsv = function(t, r) {
        var o = new RegExp('["' + t + `
]`), a = t.charCodeAt(0);
        function l(b, _, k) {
          arguments.length < 3 && (k = _, _ = null);
          var S = Ra(b, r, _ == null ? u : p(_), k);
          return S.row = function(N) {
            return arguments.length ? S.response((_ = N) == null ? u : p(N)) : _;
          }, S;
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
          var k;
          return l.parseRows(b, function(S, N) {
            if (k) return k(S, N - 1);
            var Y = new Function("d", "return {" + S.map(function(M, L) {
              return JSON.stringify(M) + ": d[" + L + "]";
            }).join(",") + "}");
            k = _ ? function(M, L) {
              return _(Y(M), L);
            } : Y;
          });
        }, l.parseRows = function(b, _) {
          var k = {}, S = {}, N = [], Y = b.length, M = 0, L = 0, I, G;
          function q() {
            if (M >= Y) return S;
            if (G) return G = !1, k;
            var lt = M;
            if (b.charCodeAt(lt) === 34) {
              for (var st = lt; st++ < Y; )
                if (b.charCodeAt(st) === 34) {
                  if (b.charCodeAt(st + 1) !== 34) break;
                  ++st;
                }
              M = st + 2;
              var it = b.charCodeAt(st + 1);
              return it === 13 ? (G = !0, b.charCodeAt(st + 2) === 10 && ++M) : it === 10 && (G = !0), b.slice(lt + 1, st).replace(/""/g, '"');
            }
            for (; M < Y; ) {
              var it = b.charCodeAt(M++), nt = 1;
              if (it === 10) G = !0;
              else if (it === 13)
                G = !0, b.charCodeAt(M) === 10 && (++M, ++nt);
              else if (it !== a) continue;
              return b.slice(lt, M - nt);
            }
            return b.slice(lt);
          }
          for (; (I = q()) !== S; ) {
            for (var H = []; I !== k && I !== S; )
              H.push(I), I = q();
            _ && (H = _(H, L++)) == null || N.push(H);
          }
          return N;
        }, l.format = function(b) {
          if (Array.isArray(b[0])) return l.formatRows(b);
          var _ = new be(), k = [];
          return b.forEach(function(S) {
            for (var N in S)
              _.has(N) || k.push(_.add(N));
          }), [k.map(f).join(t)].concat(b.map(function(S) {
            return k.map(function(N) {
              return f(S[N]);
            }).join(t);
          })).join(`
`);
        }, l.formatRows = function(b) {
          return b.map(d).join(`
`);
        };
        function d(b) {
          return b.map(f).join(t);
        }
        function f(b) {
          return o.test(b) ? '"' + b.replace(/\"/g, '""') + '"' : b;
        }
        return l;
      }, n.csv = n.dsv(",", "text/csv"), n.tsv = n.dsv("	", "text/tab-separated-values");
      var Ta, La, Pa, Aa, _u = this[re(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      n.timer = function() {
        Na.apply(this, arguments);
      };
      function Na(t, r, o) {
        var a = arguments.length;
        a < 2 && (r = 0), a < 3 && (o = Date.now());
        var l = o + r, u = {
          c: t,
          t: l,
          n: null
        };
        return La ? La.n = u : Ta = u, La = u, Pa || (Aa = clearTimeout(Aa), Pa = 1, _u(cs)), u;
      }
      function cs() {
        var t = vu(), r = wu() - t;
        r > 24 ? (isFinite(r) && (clearTimeout(Aa), Aa = setTimeout(cs, r)), Pa = 0) : (Pa = 1, _u(cs));
      }
      n.timer.flush = function() {
        vu(), wu();
      };
      function vu() {
        for (var t = Date.now(), r = Ta; r; )
          t >= r.t && r.c(t - r.t) && (r.c = null), r = r.n;
        return t;
      }
      function wu() {
        for (var t, r = Ta, o = 1 / 0; r; )
          r.c ? (r.t < o && (o = r.t), r = (t = r).n) : r = t ? t.n = r.n : Ta = r.n;
        return La = t, o;
      }
      function ds(t, r) {
        return r - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      n.round = function(t, r) {
        return r ? Math.round(t * (r = Math.pow(10, r))) / r : Math.round(t);
      };
      var Th = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Lh);
      n.formatPrefix = function(t, r) {
        var o = 0;
        return (t = +t) && (t < 0 && (t *= -1), r && (t = n.round(t, ds(t, r))), o = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), o = Math.max(-24, Math.min(24, Math.floor((o - 1) / 3) * 3))), Th[8 + o / 3];
      };
      function Lh(t, r) {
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
      function Ph(t) {
        var r = t.decimal, o = t.thousands, a = t.grouping, l = t.currency, u = a && o ? function(p, d) {
          for (var f = p.length, b = [], _ = 0, k = a[0], S = 0; f > 0 && k > 0 && (S + k + 1 > d && (k = Math.max(1, d - S)), b.push(p.substring(f -= k, f + k)), !((S += k + 1) > d)); )
            k = a[_ = (_ + 1) % a.length];
          return b.reverse().join(o);
        } : yt;
        return function(p) {
          var d = xu.exec(p), f = d[1] || " ", b = d[2] || ">", _ = d[3] || "-", k = d[4] || "", S = d[5], N = +d[6], Y = d[7], M = d[8], L = d[9], I = 1, G = "", q = "", H = !1, lt = !0;
          switch (M && (M = +M.substring(1)), (S || f === "0" && b === "=") && (S = f = "0", b = "="), L) {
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
            var Wt = it.lastIndexOf("."), Nt, zt;
            if (Wt < 0) {
              var ht = lt ? it.lastIndexOf("e") : -1;
              ht < 0 ? (Nt = it, zt = "") : (Nt = it.substring(0, ht), zt = it.substring(ht));
            } else
              Nt = it.substring(0, Wt), zt = r + it.substring(Wt + 1);
            !S && Y && (Nt = u(Nt, 1 / 0));
            var kt = G.length + Nt.length + zt.length + (st ? 0 : xt.length), Tt = kt < N ? new Array(kt = N - kt + 1).join(f) : "";
            return st && (Nt = u(Tt + Nt, Tt.length ? N - zt.length : 1 / 0)), xt += G, it = Nt + zt, (b === "<" ? xt + it + Tt : b === ">" ? Tt + xt + it : b === "^" ? Tt.substring(0, kt >>= 1) + xt + it + Tt.substring(kt) : xt + (st ? it : Tt + it)) + nt;
          };
        };
      }
      var xu = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Ah = n.map({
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
          return (t = n.round(t, ds(t, r))).toFixed(Math.max(0, Math.min(20, ds(t * (1 + 1e-15), r))));
        }
      });
      function Nh(t) {
        return t + "";
      }
      var Jt = n.time = {}, kn = Date;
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
        function a(b) {
          var _ = t(b), k = u(_, 1);
          return b - _ < k - b ? _ : k;
        }
        function l(b) {
          return r(b = t(new kn(b - 1)), 1), b;
        }
        function u(b, _) {
          return r(b = new kn(+b), _), b;
        }
        function p(b, _, k) {
          var S = l(b), N = [];
          if (k > 1)
            for (; S < _; )
              o(S) % k || N.push(/* @__PURE__ */ new Date(+S)), r(S, 1);
          else
            for (; S < _; ) N.push(/* @__PURE__ */ new Date(+S)), r(S, 1);
          return N;
        }
        function d(b, _, k) {
          try {
            kn = xr;
            var S = new xr();
            return S._ = b, p(S, _, k);
          } finally {
            kn = Date;
          }
        }
        t.floor = t, t.round = a, t.ceil = l, t.offset = u, t.range = p;
        var f = t.utc = $a(t);
        return f.floor = f, f.round = $a(a), f.ceil = $a(l), f.offset = $a(u), f.range = d, t;
      }
      function $a(t) {
        return function(r, o) {
          try {
            kn = xr;
            var a = new xr();
            return a._ = r, t(a, o)._;
          } finally {
            kn = Date;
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
        var r = new kn(2e3, 0);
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
      function $h(t) {
        var r = t.dateTime, o = t.date, a = t.time, l = t.periods, u = t.days, p = t.shortDays, d = t.months, f = t.shortMonths;
        function b(ht) {
          var kt = ht.length;
          function Tt(mt) {
            for (var Dt = [], Xt = -1, fe = 0, ve, Pe, Be; ++Xt < kt; )
              ht.charCodeAt(Xt) === 37 && (Dt.push(ht.slice(fe, Xt)), (Pe = ku[ve = ht.charAt(++Xt)]) != null && (ve = ht.charAt(++Xt)), (Be = H[ve]) && (ve = Be(mt, Pe ?? (ve === "e" ? " " : "0"))), Dt.push(ve), fe = Xt + 1);
            return Dt.push(ht.slice(fe, Xt)), Dt.join("");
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
            var fe = Dt.Z != null && kn !== xr, ve = new (fe ? xr : kn)();
            return "j" in Dt ? ve.setFullYear(Dt.y, 0, Dt.j) : "W" in Dt || "U" in Dt ? ("w" in Dt || (Dt.w = "W" in Dt ? 1 : 0), ve.setFullYear(Dt.y, 0, 1), ve.setFullYear(Dt.y, 0, "W" in Dt ? (Dt.w + 6) % 7 + Dt.W * 7 - (ve.getDay() + 5) % 7 : Dt.w + Dt.U * 7 - (ve.getDay() + 6) % 7)) : ve.setFullYear(Dt.y, Dt.m, Dt.d), ve.setHours(Dt.H + (Dt.Z / 100 | 0), Dt.M + Dt.Z % 100, Dt.S, Dt.L), fe ? ve._ : ve;
          }, Tt.toString = function() {
            return ht;
          }, Tt;
        }
        function _(ht, kt, Tt, mt) {
          for (var Dt, Xt, fe, ve = 0, Pe = kt.length, Be = Tt.length; ve < Pe; ) {
            if (mt >= Be) return -1;
            if (Dt = kt.charCodeAt(ve++), Dt === 37) {
              if (fe = kt.charAt(ve++), Xt = lt[fe in ku ? kt.charAt(ve++) : fe], !Xt || (mt = Xt(ht, Tt, mt)) < 0) return -1;
            } else if (Dt != Tt.charCodeAt(mt++))
              return -1;
          }
          return mt;
        }
        b.utc = function(ht) {
          var kt = b(ht);
          function Tt(mt) {
            try {
              kn = xr;
              var Dt = new kn();
              return Dt._ = mt, kt(Dt);
            } finally {
              kn = Date;
            }
          }
          return Tt.parse = function(mt) {
            try {
              kn = xr;
              var Dt = kt.parse(mt);
              return Dt && Dt._;
            } finally {
              kn = Date;
            }
          }, Tt.toString = kt.toString, Tt;
        }, b.multi = b.utc.multi = Qh;
        var k = n.map(), S = Ia(u), N = Fa(u), Y = Ia(p), M = Fa(p), L = Ia(d), I = Fa(d), G = Ia(f), q = Fa(f);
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
            return d[ht.getMonth()];
          },
          c: b(r),
          d: function(ht, kt) {
            return In(ht.getDate(), kt, 2);
          },
          e: function(ht, kt) {
            return In(ht.getDate(), kt, 2);
          },
          H: function(ht, kt) {
            return In(ht.getHours(), kt, 2);
          },
          I: function(ht, kt) {
            return In(ht.getHours() % 12 || 12, kt, 2);
          },
          j: function(ht, kt) {
            return In(1 + Jt.dayOfYear(ht), kt, 3);
          },
          L: function(ht, kt) {
            return In(ht.getMilliseconds(), kt, 3);
          },
          m: function(ht, kt) {
            return In(ht.getMonth() + 1, kt, 2);
          },
          M: function(ht, kt) {
            return In(ht.getMinutes(), kt, 2);
          },
          p: function(ht) {
            return l[+(ht.getHours() >= 12)];
          },
          S: function(ht, kt) {
            return In(ht.getSeconds(), kt, 2);
          },
          U: function(ht, kt) {
            return In(Jt.sundayOfYear(ht), kt, 2);
          },
          w: function(ht) {
            return ht.getDay();
          },
          W: function(ht, kt) {
            return In(Jt.mondayOfYear(ht), kt, 2);
          },
          x: b(o),
          X: b(a),
          y: function(ht, kt) {
            return In(ht.getFullYear() % 100, kt, 2);
          },
          Y: function(ht, kt) {
            return In(ht.getFullYear() % 1e4, kt, 4);
          },
          Z: Kh,
          "%": function() {
            return "%";
          }
        }, lt = {
          a: st,
          A: it,
          b: nt,
          B: xt,
          c: Ct,
          d: Su,
          e: Su,
          H: Cu,
          I: Cu,
          j: Vh,
          L: Gh,
          m: Hh,
          M: Wh,
          p: zt,
          S: Yh,
          U: Fh,
          w: Ih,
          W: qh,
          x: Wt,
          X: Nt,
          y: jh,
          Y: zh,
          Z: Uh,
          "%": Xh
        };
        function st(ht, kt, Tt) {
          Y.lastIndex = 0;
          var mt = Y.exec(kt.slice(Tt));
          return mt ? (ht.w = M.get(mt[0].toLowerCase()), Tt + mt[0].length) : -1;
        }
        function it(ht, kt, Tt) {
          S.lastIndex = 0;
          var mt = S.exec(kt.slice(Tt));
          return mt ? (ht.w = N.get(mt[0].toLowerCase()), Tt + mt[0].length) : -1;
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
        function Wt(ht, kt, Tt) {
          return _(ht, H.x.toString(), kt, Tt);
        }
        function Nt(ht, kt, Tt) {
          return _(ht, H.X.toString(), kt, Tt);
        }
        function zt(ht, kt, Tt) {
          var mt = k.get(kt.slice(Tt, Tt += 2).toLowerCase());
          return mt == null ? -1 : (ht.p = mt, Tt);
        }
        return b;
      }
      var ku = {
        "-": "",
        _: " ",
        0: "0"
      }, tn = /^\s*\d+/, Eu = /^%/;
      function In(t, r, o) {
        var a = t < 0 ? "-" : "", l = (a ? -t : t) + "", u = l.length;
        return a + (u < o ? new Array(o - u + 1).join(r) + l : l);
      }
      function Ia(t) {
        return new RegExp("^(?:" + t.map(n.requote).join("|") + ")", "i");
      }
      function Fa(t) {
        for (var r = new ct(), o = -1, a = t.length; ++o < a; ) r.set(t[o].toLowerCase(), o);
        return r;
      }
      function Ih(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 1));
        return a ? (t.w = +a[0], o + a[0].length) : -1;
      }
      function Fh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o));
        return a ? (t.U = +a[0], o + a[0].length) : -1;
      }
      function qh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o));
        return a ? (t.W = +a[0], o + a[0].length) : -1;
      }
      function zh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 4));
        return a ? (t.y = +a[0], o + a[0].length) : -1;
      }
      function jh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 2));
        return a ? (t.y = Bh(+a[0]), o + a[0].length) : -1;
      }
      function Uh(t, r, o) {
        return /^[+-]\d{4}$/.test(r = r.slice(o, o + 5)) ? (t.Z = -r, o + 5) : -1;
      }
      function Bh(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Hh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 2));
        return a ? (t.m = a[0] - 1, o + a[0].length) : -1;
      }
      function Su(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 2));
        return a ? (t.d = +a[0], o + a[0].length) : -1;
      }
      function Vh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 3));
        return a ? (t.j = +a[0], o + a[0].length) : -1;
      }
      function Cu(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 2));
        return a ? (t.H = +a[0], o + a[0].length) : -1;
      }
      function Wh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 2));
        return a ? (t.M = +a[0], o + a[0].length) : -1;
      }
      function Yh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 2));
        return a ? (t.S = +a[0], o + a[0].length) : -1;
      }
      function Gh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 3));
        return a ? (t.L = +a[0], o + a[0].length) : -1;
      }
      function Kh(t) {
        var r = t.getTimezoneOffset(), o = r > 0 ? "-" : "+", a = D(r) / 60 | 0, l = D(r) % 60;
        return o + In(a, "0", 2) + In(l, "0", 2);
      }
      function Xh(t, r, o) {
        Eu.lastIndex = 0;
        var a = Eu.exec(r.slice(o, o + 1));
        return a ? o + a[0].length : -1;
      }
      function Qh(t) {
        for (var r = t.length, o = -1; ++o < r; ) t[o][0] = this(t[o][0]);
        return function(a) {
          for (var l = 0, u = t[l]; !u[1](a); ) u = t[++l];
          return u[0](a);
        };
      }
      n.locale = function(t) {
        return {
          numberFormat: Ph(t),
          timeFormat: $h(t)
        };
      };
      var Ou = n.locale({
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
      n.format = Ou.numberFormat, n.geo = {};
      function ps() {
      }
      ps.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          Du(t, this.t, qa), Du(qa.s, this.s, this), this.s ? this.t += qa.t : this.s = qa.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var qa = new ps();
      function Du(t, r, o) {
        var a = o.s = t + r, l = a - t, u = a - l;
        o.t = t - u + (r - l);
      }
      n.geo.stream = function(t, r) {
        t && Mu.hasOwnProperty(t.type) ? Mu[t.type](t, r) : za(t, r);
      };
      function za(t, r) {
        t && Ru.hasOwnProperty(t.type) && Ru[t.type](t, r);
      }
      var Mu = {
        Feature: function(t, r) {
          za(t.geometry, r);
        },
        FeatureCollection: function(t, r) {
          for (var o = t.features, a = -1, l = o.length; ++a < l; ) za(o[a].geometry, r);
        }
      }, Ru = {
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
          fs(t.coordinates, r, 0);
        },
        MultiLineString: function(t, r) {
          for (var o = t.coordinates, a = -1, l = o.length; ++a < l; ) fs(o[a], r, 0);
        },
        Polygon: function(t, r) {
          Tu(t.coordinates, r);
        },
        MultiPolygon: function(t, r) {
          for (var o = t.coordinates, a = -1, l = o.length; ++a < l; ) Tu(o[a], r);
        },
        GeometryCollection: function(t, r) {
          for (var o = t.geometries, a = -1, l = o.length; ++a < l; ) za(o[a], r);
        }
      };
      function fs(t, r, o) {
        var a = -1, l = t.length - o, u;
        for (r.lineStart(); ++a < l; ) u = t[a], r.point(u[0], u[1], u[2]);
        r.lineEnd();
      }
      function Tu(t, r) {
        var o = -1, a = t.length;
        for (r.polygonStart(); ++o < a; ) fs(t[o], r, 1);
        r.polygonEnd();
      }
      n.geo.area = function(t) {
        return ja = 0, n.geo.stream(t, Yn), ja;
      };
      var ja, Qr = new ps(), Yn = {
        sphere: function() {
          ja += 4 * Ot;
        },
        point: Et,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: function() {
          Qr.reset(), Yn.lineStart = Jh;
        },
        polygonEnd: function() {
          var t = 2 * Qr;
          ja += t < 0 ? 4 * Ot + t : t, Yn.lineStart = Yn.lineEnd = Yn.point = Et;
        }
      };
      function Jh() {
        var t, r, o, a, l;
        Yn.point = function(p, d) {
          Yn.point = u, o = (t = p) * K, a = Math.cos(d = (r = d) * K / 2 + Ot / 4), l = Math.sin(d);
        };
        function u(p, d) {
          p *= K, d = d * K / 2 + Ot / 4;
          var f = p - o, b = f >= 0 ? 1 : -1, _ = b * f, k = Math.cos(d), S = Math.sin(d), N = l * S, Y = a * k + N * Math.cos(_), M = N * b * Math.sin(_);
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
      function Ua(t, r) {
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2];
      }
      function xo(t, r) {
        return [t[1] * r[2] - t[2] * r[1], t[2] * r[0] - t[0] * r[2], t[0] * r[1] - t[1] * r[0]];
      }
      function hs(t, r) {
        t[0] += r[0], t[1] += r[1], t[2] += r[2];
      }
      function Ba(t, r) {
        return [t[0] * r, t[1] * r, t[2] * r];
      }
      function Ha(t) {
        var r = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= r, t[1] /= r, t[2] /= r;
      }
      function Va(t) {
        return [Math.atan2(t[1], t[0]), we(t[2])];
      }
      function Wa(t, r) {
        return D(t[0] - r[0]) < et && D(t[1] - r[1]) < et;
      }
      n.geo.bounds = /* @__PURE__ */ (function() {
        var t, r, o, a, l, u, p, d, f, b, _, k = {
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
          b.push(_ = [t = st, o = st]), it < r && (r = it), it > a && (a = it);
        }
        function N(st, it) {
          var nt = Jr([st * K, it * K]);
          if (d) {
            var xt = xo(d, nt), Ct = [xt[1], -xt[0], 0], Wt = xo(Ct, xt);
            Ha(Wt), Wt = Va(Wt);
            var Nt = st - l, zt = Nt > 0 ? 1 : -1, ht = Wt[0] * tt * zt, kt = D(Nt) > 180;
            if (kt ^ (zt * l < ht && ht < zt * st)) {
              var Tt = Wt[1] * tt;
              Tt > a && (a = Tt);
            } else if (ht = (ht + 360) % 360 - 180, kt ^ (zt * l < ht && ht < zt * st)) {
              var Tt = -Wt[1] * tt;
              Tt < r && (r = Tt);
            } else
              it < r && (r = it), it > a && (a = it);
            kt ? st < l ? q(t, st) > q(t, o) && (o = st) : q(st, o) > q(t, o) && (t = st) : o >= t ? (st < t && (t = st), st > o && (o = st)) : st > l ? q(t, st) > q(t, o) && (o = st) : q(st, o) > q(t, o) && (t = st);
          } else
            S(st, it);
          d = nt, l = st;
        }
        function Y() {
          k.point = N;
        }
        function M() {
          _[0] = t, _[1] = o, k.point = S, d = null;
        }
        function L(st, it) {
          if (d) {
            var nt = st - l;
            f += D(nt) > 180 ? nt + (nt > 0 ? 360 : -360) : nt;
          } else u = st, p = it;
          Yn.point(st, it), N(st, it);
        }
        function I() {
          Yn.lineStart();
        }
        function G() {
          L(u, p), Yn.lineEnd(), D(f) > et && (t = -(o = 180)), _[0] = t, _[1] = o, d = null;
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
          a = o = -(t = r = 1 / 0), b = [], n.geo.stream(st, k);
          var it = b.length;
          if (it) {
            b.sort(H);
            for (var nt = 1, xt = b[0], Ct, Wt = [xt]; nt < it; ++nt)
              Ct = b[nt], lt(Ct[0], xt) || lt(Ct[1], xt) ? (q(xt[0], Ct[1]) > q(xt[0], xt[1]) && (xt[1] = Ct[1]), q(Ct[0], xt[1]) > q(xt[0], xt[1]) && (xt[0] = Ct[0])) : Wt.push(xt = Ct);
            for (var Nt = -1 / 0, zt, it = Wt.length - 1, nt = 0, xt = Wt[it], Ct; nt <= it; xt = Ct, ++nt)
              Ct = Wt[nt], (zt = q(xt[1], Ct[0])) > Nt && (Nt = zt, t = Ct[0], o = xt[1]);
          }
          return b = _ = null, t === 1 / 0 || r === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, r], [o, a]];
        };
      })(), n.geo.centroid = function(t) {
        Go = Ya = Zr = to = Er = Lr = Pr = hr = ko = Eo = Ar = 0, n.geo.stream(t, lr);
        var r = ko, o = Eo, a = Ar, l = r * r + o * o + a * a;
        return l < Yt && (r = Lr, o = Pr, a = hr, Ya < et && (r = Zr, o = to, a = Er), l = r * r + o * o + a * a, l < Yt) ? [NaN, NaN] : [Math.atan2(o, r) * tt, we(a / Math.sqrt(l)) * tt];
      };
      var Go, Ya, Zr, to, Er, Lr, Pr, hr, ko, Eo, Ar, lr = {
        sphere: Et,
        point: ms,
        lineStart: Lu,
        lineEnd: Pu,
        polygonStart: function() {
          lr.lineStart = Zh;
        },
        polygonEnd: function() {
          lr.lineStart = Lu;
        }
      };
      function ms(t, r) {
        t *= K;
        var o = Math.cos(r *= K);
        Ko(o * Math.cos(t), o * Math.sin(t), Math.sin(r));
      }
      function Ko(t, r, o) {
        ++Go, Zr += (t - Zr) / Go, to += (r - to) / Go, Er += (o - Er) / Go;
      }
      function Lu() {
        var t, r, o;
        lr.point = function(l, u) {
          l *= K;
          var p = Math.cos(u *= K);
          t = p * Math.cos(l), r = p * Math.sin(l), o = Math.sin(u), lr.point = a, Ko(t, r, o);
        };
        function a(l, u) {
          l *= K;
          var p = Math.cos(u *= K), d = p * Math.cos(l), f = p * Math.sin(l), b = Math.sin(u), _ = Math.atan2(Math.sqrt((_ = r * b - o * f) * _ + (_ = o * d - t * b) * _ + (_ = t * f - r * d) * _), t * d + r * f + o * b);
          Ya += _, Lr += _ * (t + (t = d)), Pr += _ * (r + (r = f)), hr += _ * (o + (o = b)), Ko(t, r, o);
        }
      }
      function Pu() {
        lr.point = ms;
      }
      function Zh() {
        var t, r, o, a, l;
        lr.point = function(p, d) {
          t = p, r = d, lr.point = u, p *= K;
          var f = Math.cos(d *= K);
          o = f * Math.cos(p), a = f * Math.sin(p), l = Math.sin(d), Ko(o, a, l);
        }, lr.lineEnd = function() {
          u(t, r), lr.lineEnd = Pu, lr.point = ms;
        };
        function u(p, d) {
          p *= K;
          var f = Math.cos(d *= K), b = f * Math.cos(p), _ = f * Math.sin(p), k = Math.sin(d), S = a * k - l * _, N = l * b - o * k, Y = o * _ - a * b, M = Math.sqrt(S * S + N * N + Y * Y), L = o * b + a * _ + l * k, I = M && -oe(L) / M, G = Math.atan2(M, L);
          ko += I * S, Eo += I * N, Ar += I * Y, Ya += G, Lr += G * (o + (o = b)), Pr += G * (a + (a = _)), hr += G * (l + (l = k)), Ko(o, a, l);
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
      function Xo() {
        return !0;
      }
      function Nu(t, r, o, a, l) {
        var u = [], p = [];
        if (t.forEach(function(M) {
          if (!((L = M.length - 1) <= 0)) {
            var L, I = M[0], G = M[L];
            if (Wa(I, G)) {
              l.lineStart();
              for (var q = 0; q < L; ++q) l.point((I = M[q])[0], I[1]);
              l.lineEnd();
              return;
            }
            var H = new Ga(I, M, null, !0), lt = new Ga(I, null, H, !1);
            H.o = lt, u.push(H), p.push(lt), H = new Ga(G, M, null, !1), lt = new Ga(G, null, H, !0), H.o = lt, u.push(H), p.push(lt);
          }
        }), p.sort(r), $u(u), $u(p), !!u.length) {
          for (var d = 0, f = o, b = p.length; d < b; ++d)
            p[d].e = f = !f;
          for (var _ = u[0], k, S; ; ) {
            for (var N = _, Y = !0; N.v; ) if ((N = N.n) === _) return;
            k = N.z, l.lineStart();
            do {
              if (N.v = N.o.v = !0, N.e) {
                if (Y)
                  for (var d = 0, b = k.length; d < b; ++d) l.point((S = k[d])[0], S[1]);
                else
                  a(N.x, N.n.x, 1, l);
                N = N.n;
              } else {
                if (Y) {
                  k = N.p.z;
                  for (var d = k.length - 1; d >= 0; --d) l.point((S = k[d])[0], S[1]);
                } else
                  a(N.x, N.p.x, -1, l);
                N = N.p;
              }
              N = N.o, k = N.z, Y = !Y;
            } while (!N.v);
            l.lineEnd();
          }
        }
      }
      function $u(t) {
        if (r = t.length) {
          for (var r, o = 0, a = t[0], l; ++o < r; )
            a.n = l = t[o], l.p = a, a = l;
          a.n = l = t[0], l.p = a;
        }
      }
      function Ga(t, r, o, a) {
        this.x = t, this.z = r, this.o = o, this.e = a, this.v = !1, this.n = this.p = null;
      }
      function Iu(t, r, o, a) {
        return function(l, u) {
          var p = r(u), d = l.invert(a[0], a[1]), f = {
            point: b,
            lineStart: k,
            lineEnd: S,
            polygonStart: function() {
              f.point = q, f.lineStart = H, f.lineEnd = lt, N = [], I = [];
            },
            polygonEnd: function() {
              f.point = b, f.lineStart = k, f.lineEnd = S, N = n.merge(N);
              var st = am(d, I);
              N.length ? (L || (u.polygonStart(), L = !0), Nu(N, em, st, o, u)) : st && (L || (u.polygonStart(), L = !0), u.lineStart(), o(null, null, 1, u), u.lineEnd()), L && (u.polygonEnd(), L = !1), N = I = null;
            },
            sphere: function() {
              u.polygonStart(), u.lineStart(), o(null, null, 1, u), u.lineEnd(), u.polygonEnd();
            }
          };
          function b(st, it) {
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
            f.point = b, p.lineEnd();
          }
          var N, Y = Fu(), M = r(Y), L = !1, I, G;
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
                var xt = nt.length - 1, Ct = -1, Wt;
                if (xt > 0) {
                  for (L || (u.polygonStart(), L = !0), u.lineStart(); ++Ct < xt; ) u.point((Wt = nt[Ct])[0], Wt[1]);
                  u.lineEnd();
                }
                return;
              }
              xt > 1 && st & 2 && it.push(it.pop().concat(it.shift())), N.push(it.filter(tm));
            }
          }
          return f;
        };
      }
      function tm(t) {
        return t.length > 1;
      }
      function Fu() {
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
      function em(t, r) {
        return ((t = t.x)[0] < 0 ? t[1] - ft - et : ft - t[1]) - ((r = r.x)[0] < 0 ? r[1] - ft - et : ft - r[1]);
      }
      var qu = Iu(Xo, nm, om, [-Ot, -Ot / 2]);
      function nm(t) {
        var r = NaN, o = NaN, a = NaN, l;
        return {
          lineStart: function() {
            t.lineStart(), l = 1;
          },
          point: function(u, p) {
            var d = u > 0 ? Ot : -Ot, f = D(u - r);
            D(f - Ot) < et ? (t.point(r, o = (o + p) / 2 > 0 ? ft : -ft), t.point(a, o), t.lineEnd(), t.lineStart(), t.point(d, o), t.point(u, o), l = 0) : a !== d && f >= Ot && (D(r - a) < et && (r -= a * et), D(u - d) < et && (u -= d * et), o = rm(r, o, u, p), t.point(a, o), t.lineEnd(), t.lineStart(), t.point(d, o), l = 0), t.point(r = u, o = p), a = d;
          },
          lineEnd: function() {
            t.lineEnd(), r = o = NaN;
          },
          clean: function() {
            return 2 - l;
          }
        };
      }
      function rm(t, r, o, a) {
        var l, u, p = Math.sin(t - o);
        return D(p) > et ? Math.atan((Math.sin(r) * (u = Math.cos(a)) * Math.sin(o) - Math.sin(a) * (l = Math.cos(r)) * Math.sin(t)) / (l * u * p)) : (r + a) / 2;
      }
      function om(t, r, o, a) {
        var l;
        if (t == null)
          l = o * ft, a.point(-Ot, l), a.point(0, l), a.point(Ot, l), a.point(Ot, 0), a.point(Ot, -l), a.point(0, -l), a.point(-Ot, -l), a.point(-Ot, 0), a.point(-Ot, l);
        else if (D(t[0] - r[0]) > et) {
          var u = t[0] < r[0] ? Ot : -Ot;
          l = o * u / 2, a.point(-u, l), a.point(0, l), a.point(u, l);
        } else
          a.point(r[0], r[1]);
      }
      function am(t, r) {
        var o = t[0], a = t[1], l = [Math.sin(o), -Math.cos(o), 0], u = 0, p = 0;
        Qr.reset();
        for (var d = 0, f = r.length; d < f; ++d) {
          var b = r[d], _ = b.length;
          if (_)
            for (var k = b[0], S = k[0], N = k[1] / 2 + Ot / 4, Y = Math.sin(N), M = Math.cos(N), L = 1; ; ) {
              L === _ && (L = 0), t = b[L];
              var I = t[0], G = t[1] / 2 + Ot / 4, q = Math.sin(G), H = Math.cos(G), lt = I - S, st = lt >= 0 ? 1 : -1, it = st * lt, nt = it > Ot, xt = Y * q;
              if (Qr.add(Math.atan2(xt * st * Math.sin(it), M * H + xt * Math.cos(it))), u += nt ? lt + st * pe : lt, nt ^ S >= o ^ I >= o) {
                var Ct = xo(Jr(k), Jr(t));
                Ha(Ct);
                var Wt = xo(l, Ct);
                Ha(Wt);
                var Nt = (nt ^ lt >= 0 ? -1 : 1) * we(Wt[2]);
                (a > Nt || a === Nt && (Ct[0] || Ct[1])) && (p += nt ^ lt >= 0 ? 1 : -1);
              }
              if (!L++) break;
              S = I, Y = q, M = H, k = t;
            }
        }
        return (u < -et || u < et && Qr < -et) ^ p & 1;
      }
      function im(t) {
        var r = Math.cos(t), o = r > 0, a = D(r) > et, l = ws(t, 6 * K);
        return Iu(u, p, l, o ? [0, -t] : [-Ot, t - Ot]);
        function u(b, _) {
          return Math.cos(b) * Math.cos(_) > r;
        }
        function p(b) {
          var _, k, S, N, Y;
          return {
            lineStart: function() {
              N = S = !1, Y = 1;
            },
            point: function(M, L) {
              var I = [M, L], G, q = u(M, L), H = o ? q ? 0 : f(M, L) : q ? f(M + (M < 0 ? Ot : -Ot), L) : 0;
              if (!_ && (N = S = q) && b.lineStart(), q !== S && (G = d(_, I), (Wa(_, G) || Wa(I, G)) && (I[0] += et, I[1] += et, q = u(I[0], I[1]))), q !== S)
                Y = 0, q ? (b.lineStart(), G = d(I, _), b.point(G[0], G[1])) : (G = d(_, I), b.point(G[0], G[1]), b.lineEnd()), _ = G;
              else if (a && _ && o ^ q) {
                var lt;
                !(H & k) && (lt = d(I, _, !0)) && (Y = 0, o ? (b.lineStart(), b.point(lt[0][0], lt[0][1]), b.point(lt[1][0], lt[1][1]), b.lineEnd()) : (b.point(lt[1][0], lt[1][1]), b.lineEnd(), b.lineStart(), b.point(lt[0][0], lt[0][1])));
              }
              q && (!_ || !Wa(_, I)) && b.point(I[0], I[1]), _ = I, S = q, k = H;
            },
            lineEnd: function() {
              S && b.lineEnd(), _ = null;
            },
            clean: function() {
              return Y | (N && S) << 1;
            }
          };
        }
        function d(b, _, k) {
          var S = Jr(b), N = Jr(_), Y = [1, 0, 0], M = xo(S, N), L = Ua(M, M), I = M[0], G = L - I * I;
          if (!G) return !k && b;
          var q = r * L / G, H = -r * I / G, lt = xo(Y, M), st = Ba(Y, q), it = Ba(M, H);
          hs(st, it);
          var nt = lt, xt = Ua(st, nt), Ct = Ua(nt, nt), Wt = xt * xt - Ct * (Ua(st, st) - 1);
          if (!(Wt < 0)) {
            var Nt = Math.sqrt(Wt), zt = Ba(nt, (-xt - Nt) / Ct);
            if (hs(zt, st), zt = Va(zt), !k) return zt;
            var ht = b[0], kt = _[0], Tt = b[1], mt = _[1], Dt;
            kt < ht && (Dt = ht, ht = kt, kt = Dt);
            var Xt = kt - ht, fe = D(Xt - Ot) < et, ve = fe || Xt < et;
            if (!fe && mt < Tt && (Dt = Tt, Tt = mt, mt = Dt), ve ? fe ? Tt + mt > 0 ^ zt[1] < (D(zt[0] - ht) < et ? Tt : mt) : Tt <= zt[1] && zt[1] <= mt : Xt > Ot ^ (ht <= zt[0] && zt[0] <= kt)) {
              var Pe = Ba(nt, (-xt + Nt) / Ct);
              return hs(Pe, st), [zt, Va(Pe)];
            }
          }
        }
        function f(b, _) {
          var k = o ? t : Ot - t, S = 0;
          return b < -k ? S |= 1 : b > k && (S |= 2), _ < -k ? S |= 4 : _ > k && (S |= 8), S;
        }
      }
      function zu(t, r, o, a) {
        return function(l) {
          var u = l.a, p = l.b, d = u.x, f = u.y, b = p.x, _ = p.y, k = 0, S = 1, N = b - d, Y = _ - f, M;
          if (M = t - d, !(!N && M > 0)) {
            if (M /= N, N < 0) {
              if (M < k) return;
              M < S && (S = M);
            } else if (N > 0) {
              if (M > S) return;
              M > k && (k = M);
            }
            if (M = o - d, !(!N && M < 0)) {
              if (M /= N, N < 0) {
                if (M > S) return;
                M > k && (k = M);
              } else if (N > 0) {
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
                    x: d + k * N,
                    y: f + k * Y
                  }), S < 1 && (l.b = {
                    x: d + S * N,
                    y: f + S * Y
                  }), l;
                }
              }
            }
          }
        };
      }
      var Ka = 1e9;
      n.geo.clipExtent = function() {
        var t, r, o, a, l, u, p = {
          stream: function(d) {
            return l && (l.valid = !1), l = u(d), l.valid = !0, l;
          },
          extent: function(d) {
            return arguments.length ? (u = ju(t = +d[0][0], r = +d[0][1], o = +d[1][0], a = +d[1][1]), l && (l.valid = !1, l = null), p) : [[t, r], [o, a]];
          }
        };
        return p.extent([[0, 0], [960, 500]]);
      };
      function ju(t, r, o, a) {
        return function(d) {
          var f = d, b = Fu(), _ = zu(t, r, o, a), k, S, N, Y = {
            point: G,
            lineStart: Wt,
            lineEnd: Nt,
            polygonStart: function() {
              d = b, k = [], S = [], Ct = !0;
            },
            polygonEnd: function() {
              d = f, k = n.merge(k);
              var ht = M([t, a]), kt = Ct && ht, Tt = k.length;
              (kt || Tt) && (d.polygonStart(), kt && (d.lineStart(), L(null, null, 1, d), d.lineEnd()), Tt && Nu(k, u, ht, L, d), d.polygonEnd()), k = S = N = null;
            }
          };
          function M(ht) {
            for (var kt = 0, Tt = S.length, mt = ht[1], Dt = 0; Dt < Tt; ++Dt)
              for (var Xt = 1, fe = S[Dt], ve = fe.length, Pe = fe[0], Be; Xt < ve; ++Xt)
                Be = fe[Xt], Pe[1] <= mt ? Be[1] > mt && Kt(Pe, Be, ht) > 0 && ++kt : Be[1] <= mt && Kt(Pe, Be, ht) < 0 && --kt, Pe = Be;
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
            I(ht, kt) && d.point(ht, kt);
          }
          var q, H, lt, st, it, nt, xt, Ct;
          function Wt() {
            Y.point = zt, S && S.push(N = []), xt = !0, nt = !1, st = it = NaN;
          }
          function Nt() {
            k && (zt(q, H), lt && nt && b.rejoin(), k.push(b.buffer())), Y.point = G, nt && d.lineEnd();
          }
          function zt(ht, kt) {
            ht = Math.max(-Ka, Math.min(Ka, ht)), kt = Math.max(-Ka, Math.min(Ka, kt));
            var Tt = I(ht, kt);
            if (S && N.push([ht, kt]), xt)
              q = ht, H = kt, lt = Tt, xt = !1, Tt && (d.lineStart(), d.point(ht, kt));
            else if (Tt && nt) d.point(ht, kt);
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
              _(mt) ? (nt || (d.lineStart(), d.point(mt.a.x, mt.a.y)), d.point(mt.b.x, mt.b.y), Tt || d.lineEnd(), Ct = !1) : Tt && (d.lineStart(), d.point(ht, kt), Ct = !1);
            }
            st = ht, it = kt, nt = Tt;
          }
          return Y;
        };
        function l(d, f) {
          return D(d[0] - t) < et ? f > 0 ? 0 : 3 : D(d[0] - o) < et ? f > 0 ? 2 : 1 : D(d[1] - r) < et ? f > 0 ? 1 : 0 : f > 0 ? 3 : 2;
        }
        function u(d, f) {
          return p(d.x, f.x);
        }
        function p(d, f) {
          var b = l(d, 1), _ = l(f, 1);
          return b !== _ ? b - _ : b === 0 ? f[1] - d[1] : b === 1 ? d[0] - f[0] : b === 2 ? d[1] - f[1] : f[0] - d[0];
        }
      }
      function gs(t) {
        var r = 0, o = Ot / 3, a = _s(t), l = a(r, o);
        return l.parallels = function(u) {
          return arguments.length ? a(r = u[0] * Ot / 180, o = u[1] * Ot / 180) : [r / Ot * 180, o / Ot * 180];
        }, l;
      }
      function Uu(t, r) {
        var o = Math.sin(t), a = (o + Math.sin(r)) / 2, l = 1 + o * (2 * a - o), u = Math.sqrt(l) / a;
        function p(d, f) {
          var b = Math.sqrt(l - 2 * a * Math.sin(f)) / a;
          return [b * Math.sin(d *= a), u - b * Math.cos(d)];
        }
        return p.invert = function(d, f) {
          var b = u - f;
          return [Math.atan2(d, b) / a, we((l - (d * d + b * b) * a * a) / (2 * a))];
        }, p;
      }
      (n.geo.conicEqualArea = function() {
        return gs(Uu);
      }).raw = Uu, n.geo.albers = function() {
        return n.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, n.geo.albersUsa = function() {
        var t = n.geo.albers(), r = n.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), o = n.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), a, l = {
          point: function(b, _) {
            a = [b, _];
          }
        }, u, p, d;
        function f(b) {
          var _ = b[0], k = b[1];
          return a = null, u(_, k), a || (p(_, k), a) || d(_, k), a;
        }
        return f.invert = function(b) {
          var _ = t.scale(), k = t.translate(), S = (b[0] - k[0]) / _, N = (b[1] - k[1]) / _;
          return (N >= 0.12 && N < 0.234 && S >= -0.425 && S < -0.214 ? r : N >= 0.166 && N < 0.234 && S >= -0.214 && S < -0.115 ? o : t).invert(b);
        }, f.stream = function(b) {
          var _ = t.stream(b), k = r.stream(b), S = o.stream(b);
          return {
            point: function(N, Y) {
              _.point(N, Y), k.point(N, Y), S.point(N, Y);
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
        }, f.precision = function(b) {
          return arguments.length ? (t.precision(b), r.precision(b), o.precision(b), f) : t.precision();
        }, f.scale = function(b) {
          return arguments.length ? (t.scale(b), r.scale(b * 0.35), o.scale(b), f.translate(t.translate())) : t.scale();
        }, f.translate = function(b) {
          if (!arguments.length) return t.translate();
          var _ = t.scale(), k = +b[0], S = +b[1];
          return u = t.translate(b).clipExtent([[k - 0.455 * _, S - 0.238 * _], [k + 0.455 * _, S + 0.238 * _]]).stream(l).point, p = r.translate([k - 0.307 * _, S + 0.201 * _]).clipExtent([[k - 0.425 * _ + et, S + 0.12 * _ + et], [k - 0.214 * _ - et, S + 0.234 * _ - et]]).stream(l).point, d = o.translate([k - 0.205 * _, S + 0.212 * _]).clipExtent([[k - 0.214 * _ + et, S + 0.166 * _ + et], [k - 0.115 * _ - et, S + 0.234 * _ - et]]).stream(l).point, f;
        }, f.scale(1070);
      };
      var bs, ys, Nr = {
        point: Et,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: function() {
          ys = 0, Nr.lineStart = sm;
        },
        polygonEnd: function() {
          Nr.lineStart = Nr.lineEnd = Nr.point = Et, bs += D(ys / 2);
        }
      };
      function sm() {
        var t, r, o, a;
        Nr.point = function(u, p) {
          Nr.point = l, t = o = u, r = a = p;
        };
        function l(u, p) {
          ys += a * u - o * p, o = u, a = p;
        }
        Nr.lineEnd = function() {
          l(t, r);
        };
      }
      var Xa, Qa, Ja, Za, lm = {
        point: um,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: Et,
        polygonEnd: Et
      };
      function um(t, r) {
        t < Xa && (Xa = t), t > Ja && (Ja = t), r < Qa && (Qa = r), r > Za && (Za = r);
      }
      function cm() {
        var t = Bu(4.5), r = [], o = {
          point: a,
          lineStart: function() {
            o.point = l;
          },
          lineEnd: p,
          polygonStart: function() {
            o.lineEnd = d;
          },
          polygonEnd: function() {
            o.lineEnd = p, o.point = a;
          },
          pointRadius: function(f) {
            return t = Bu(f), o;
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
        function d() {
          r.push("Z");
        }
        return o;
      }
      function Bu(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var ur = {
        point: eo,
        lineStart: Hu,
        lineEnd: Vu,
        polygonStart: function() {
          ur.lineStart = dm;
        },
        polygonEnd: function() {
          ur.point = eo, ur.lineStart = Hu, ur.lineEnd = Vu;
        }
      };
      function eo(t, r) {
        Zr += t, to += r, ++Er;
      }
      function Hu() {
        var t, r;
        ur.point = function(a, l) {
          ur.point = o, eo(t = a, r = l);
        };
        function o(a, l) {
          var u = a - t, p = l - r, d = Math.sqrt(u * u + p * p);
          Lr += d * (t + a) / 2, Pr += d * (r + l) / 2, hr += d, eo(t = a, r = l);
        }
      }
      function Vu() {
        ur.point = eo;
      }
      function dm() {
        var t, r, o, a;
        ur.point = function(u, p) {
          ur.point = l, eo(t = o = u, r = a = p);
        };
        function l(u, p) {
          var d = u - o, f = p - a, b = Math.sqrt(d * d + f * f);
          Lr += b * (o + u) / 2, Pr += b * (a + p) / 2, hr += b, b = a * u - o * p, ko += b * (o + u), Eo += b * (a + p), Ar += b * 3, eo(o = u, a = p);
        }
        ur.lineEnd = function() {
          l(t, r);
        };
      }
      function pm(t) {
        var r = 4.5, o = {
          point: a,
          lineStart: function() {
            o.point = l;
          },
          lineEnd: p,
          polygonStart: function() {
            o.lineEnd = d;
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
          t.moveTo(f + r, b), t.arc(f, b, r, 0, pe);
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
        function d() {
          t.closePath();
        }
        return o;
      }
      function Wu(t) {
        var r = 0.5, o = Math.cos(30 * K), a = 16;
        function l(f) {
          return (a ? p : u)(f);
        }
        function u(f) {
          return Gu(f, function(b, _) {
            b = t(b, _), f.point(b[0], b[1]);
          });
        }
        function p(f) {
          var b, _, k, S, N, Y, M, L, I, G, q, H, lt = {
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
            d(L, I, M, G, q, H, L = Tt[0], I = Tt[1], M = zt, G = kt[0], q = kt[1], H = kt[2], a, f), f.point(L, I);
          }
          function xt() {
            lt.point = st, f.lineEnd();
          }
          function Ct() {
            it(), lt.point = Wt, lt.lineEnd = Nt;
          }
          function Wt(zt, ht) {
            nt(b = zt, ht), _ = L, k = I, S = G, N = q, Y = H, lt.point = nt;
          }
          function Nt() {
            d(L, I, M, G, q, H, _, k, b, S, N, Y, a, f), lt.lineEnd = xt, xt();
          }
          return lt;
        }
        function d(f, b, _, k, S, N, Y, M, L, I, G, q, H, lt) {
          var st = Y - f, it = M - b, nt = st * st + it * it;
          if (nt > 4 * r && H--) {
            var xt = k + I, Ct = S + G, Wt = N + q, Nt = Math.sqrt(xt * xt + Ct * Ct + Wt * Wt), zt = Math.asin(Wt /= Nt), ht = D(D(Wt) - 1) < et || D(_ - L) < et ? (_ + L) / 2 : Math.atan2(Ct, xt), kt = t(ht, zt), Tt = kt[0], mt = kt[1], Dt = Tt - f, Xt = mt - b, fe = it * Dt - st * Xt;
            (fe * fe / nt > r || D((st * Dt + it * Xt) / nt - 0.5) > 0.3 || k * I + S * G + N * q < o) && (d(f, b, _, k, S, N, Tt, mt, ht, xt /= Nt, Ct /= Nt, Wt, H, lt), lt.point(Tt, mt), d(Tt, mt, ht, xt, Ct, Wt, Y, M, L, I, G, q, H, lt));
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
          return bs = 0, n.geo.stream(f, a(Nr)), bs;
        }, p.centroid = function(f) {
          return Zr = to = Er = Lr = Pr = hr = ko = Eo = Ar = 0, n.geo.stream(f, a(ur)), Ar ? [ko / Ar, Eo / Ar] : hr ? [Lr / hr, Pr / hr] : Er ? [Zr / Er, to / Er] : [NaN, NaN];
        }, p.bounds = function(f) {
          return Ja = Za = -(Xa = Qa = 1 / 0), n.geo.stream(f, a(lm)), [[Xa, Qa], [Ja, Za]];
        }, p.projection = function(f) {
          return arguments.length ? (a = (r = f) ? f.stream || fm(f) : yt, d()) : r;
        }, p.context = function(f) {
          return arguments.length ? (l = (o = f) == null ? new cm() : new pm(f), typeof t != "function" && l.pointRadius(t), d()) : o;
        }, p.pointRadius = function(f) {
          return arguments.length ? (t = typeof f == "function" ? f : (l.pointRadius(+f), +f), p) : t;
        };
        function d() {
          return u = null, p;
        }
        return p.projection(n.geo.albersUsa()).context(null);
      };
      function fm(t) {
        var r = Wu(function(o, a) {
          return t([o * tt, a * tt]);
        });
        return function(o) {
          return Ku(r(o));
        };
      }
      n.geo.transform = function(t) {
        return {
          stream: function(r) {
            var o = new Yu(r);
            for (var a in t) o[a] = t[a];
            return o;
          }
        };
      };
      function Yu(t) {
        this.stream = t;
      }
      Yu.prototype = {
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
      function Gu(t, r) {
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
      n.geo.projection = $r, n.geo.projectionMutator = _s;
      function $r(t) {
        return _s(function() {
          return t;
        })();
      }
      function _s(t) {
        var r, o, a, l = Wu(function(nt, xt) {
          return nt = r(nt, xt), [nt[0] * u + N, Y - nt[1] * u];
        }), u = 150, p = 480, d = 250, f = 0, b = 0, _ = 0, k = 0, S = 0, N, Y, M = qu, L = yt, I = null, G = null, q;
        function H(nt) {
          return nt = a(nt[0] * K, nt[1] * K), [nt[0] * u + N, Y - nt[1] * u];
        }
        function lt(nt) {
          return nt = a.invert((nt[0] - N) / u, (Y - nt[1]) / u), nt && [nt[0] * tt, nt[1] * tt];
        }
        H.stream = function(nt) {
          return q && (q.valid = !1), q = Ku(M(o, l(L(nt)))), q.valid = !0, q;
        }, H.clipAngle = function(nt) {
          return arguments.length ? (M = nt == null ? (I = nt, qu) : im((I = +nt) * K), it()) : I;
        }, H.clipExtent = function(nt) {
          return arguments.length ? (G = nt, L = nt ? ju(nt[0][0], nt[0][1], nt[1][0], nt[1][1]) : yt, it()) : G;
        }, H.scale = function(nt) {
          return arguments.length ? (u = +nt, st()) : u;
        }, H.translate = function(nt) {
          return arguments.length ? (p = +nt[0], d = +nt[1], st()) : [p, d];
        }, H.center = function(nt) {
          return arguments.length ? (f = nt[0] % 360 * K, b = nt[1] % 360 * K, st()) : [f * tt, b * tt];
        }, H.rotate = function(nt) {
          return arguments.length ? (_ = nt[0] % 360 * K, k = nt[1] % 360 * K, S = nt.length > 2 ? nt[2] % 360 * K : 0, st()) : [_ * tt, k * tt, S * tt];
        }, n.rebind(H, l, "precision");
        function st() {
          a = Au(o = vs(_, k, S), r);
          var nt = r(f, b);
          return N = p - nt[0] * u, Y = d + nt[1] * u, it();
        }
        function it() {
          return q && (q.valid = !1, q = null), H;
        }
        return function() {
          return r = t.apply(this, arguments), H.invert = r.invert && lt, st();
        };
      }
      function Ku(t) {
        return Gu(t, function(r, o) {
          t.point(r * K, o * K);
        });
      }
      function Qo(t, r) {
        return [t, r];
      }
      (n.geo.equirectangular = function() {
        return $r(Qo);
      }).raw = Qo.invert = Qo, n.geo.rotation = function(t) {
        t = vs(t[0] % 360 * K, t[1] * K, t.length > 2 ? t[2] * K : 0);
        function r(o) {
          return o = t(o[0] * K, o[1] * K), o[0] *= tt, o[1] *= tt, o;
        }
        return r.invert = function(o) {
          return o = t.invert(o[0] * K, o[1] * K), o[0] *= tt, o[1] *= tt, o;
        }, r;
      };
      function Xu(t, r) {
        return [t > Ot ? t - pe : t < -Ot ? t + pe : t, r];
      }
      Xu.invert = Qo;
      function vs(t, r, o) {
        return t ? r || o ? Au(Ju(t), Zu(r, o)) : Ju(t) : r || o ? Zu(r, o) : Xu;
      }
      function Qu(t) {
        return function(r, o) {
          return r += t, [r > Ot ? r - pe : r < -Ot ? r + pe : r, o];
        };
      }
      function Ju(t) {
        var r = Qu(t);
        return r.invert = Qu(-t), r;
      }
      function Zu(t, r) {
        var o = Math.cos(t), a = Math.sin(t), l = Math.cos(r), u = Math.sin(r);
        function p(d, f) {
          var b = Math.cos(f), _ = Math.cos(d) * b, k = Math.sin(d) * b, S = Math.sin(f), N = S * o + _ * a;
          return [Math.atan2(k * l - N * u, _ * o - S * a), we(N * l + k * u)];
        }
        return p.invert = function(d, f) {
          var b = Math.cos(f), _ = Math.cos(d) * b, k = Math.sin(d) * b, S = Math.sin(f), N = S * l - k * u;
          return [Math.atan2(k * l + S * u, _ * o + N * a), we(N * o - _ * a)];
        }, p;
      }
      n.geo.circle = function() {
        var t = [0, 0], r, o = 6, a;
        function l() {
          var u = typeof t == "function" ? t.apply(this, arguments) : t, p = vs(-u[0] * K, -u[1] * K, 0).invert, d = [];
          return a(null, null, 1, {
            point: function(f, b) {
              d.push(f = p(f, b)), f[0] *= tt, f[1] *= tt;
            }
          }), {
            type: "Polygon",
            coordinates: [d]
          };
        }
        return l.origin = function(u) {
          return arguments.length ? (t = u, l) : t;
        }, l.angle = function(u) {
          return arguments.length ? (a = ws((r = +u) * K, o * K), l) : r;
        }, l.precision = function(u) {
          return arguments.length ? (a = ws(r * K, (o = +u) * K), l) : o;
        }, l.angle(90);
      };
      function ws(t, r) {
        var o = Math.cos(t), a = Math.sin(t);
        return function(l, u, p, d) {
          var f = p * r;
          l != null ? (l = tc(o, l), u = tc(o, u), (p > 0 ? l < u : l > u) && (l += p * pe)) : (l = t + p * pe, u = t - 0.5 * f);
          for (var b, _ = l; p > 0 ? _ > u : _ < u; _ -= f)
            d.point((b = Va([o, -a * Math.cos(_), -a * Math.sin(_)]))[0], b[1]);
        };
      }
      function tc(t, r) {
        var o = Jr(r);
        o[0] -= t, Ha(o);
        var a = oe(-o[1]);
        return ((-o[2] < 0 ? -a : a) + 2 * Math.PI - et) % (2 * Math.PI);
      }
      n.geo.distance = function(t, r) {
        var o = (r[0] - t[0]) * K, a = t[1] * K, l = r[1] * K, u = Math.sin(o), p = Math.cos(o), d = Math.sin(a), f = Math.cos(a), b = Math.sin(l), _ = Math.cos(l), k;
        return Math.atan2(Math.sqrt((k = _ * u) * k + (k = f * b - d * _ * p) * k), d * b + f * _ * p);
      }, n.geo.graticule = function() {
        var t, r, o, a, l, u, p, d, f = 10, b = f, _ = 90, k = 360, S, N, Y, M, L = 2.5;
        function I() {
          return {
            type: "MultiLineString",
            coordinates: G()
          };
        }
        function G() {
          return n.range(Math.ceil(a / _) * _, o, _).map(Y).concat(n.range(Math.ceil(d / k) * k, p, k).map(M)).concat(n.range(Math.ceil(r / f) * f, t, f).filter(function(q) {
            return D(q % _) > et;
          }).map(S)).concat(n.range(Math.ceil(u / b) * b, l, b).filter(function(q) {
            return D(q % k) > et;
          }).map(N));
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
            coordinates: [Y(a).concat(M(p).slice(1), Y(o).reverse().slice(1), M(d).reverse().slice(1))]
          };
        }, I.extent = function(q) {
          return arguments.length ? I.majorExtent(q).minorExtent(q) : I.minorExtent();
        }, I.majorExtent = function(q) {
          return arguments.length ? (a = +q[0][0], o = +q[1][0], d = +q[0][1], p = +q[1][1], a > o && (q = a, a = o, o = q), d > p && (q = d, d = p, p = q), I.precision(L)) : [[a, d], [o, p]];
        }, I.minorExtent = function(q) {
          return arguments.length ? (r = +q[0][0], t = +q[1][0], u = +q[0][1], l = +q[1][1], r > t && (q = r, r = t, t = q), u > l && (q = u, u = l, l = q), I.precision(L)) : [[r, u], [t, l]];
        }, I.step = function(q) {
          return arguments.length ? I.majorStep(q).minorStep(q) : I.minorStep();
        }, I.majorStep = function(q) {
          return arguments.length ? (_ = +q[0], k = +q[1], I) : [_, k];
        }, I.minorStep = function(q) {
          return arguments.length ? (f = +q[0], b = +q[1], I) : [f, b];
        }, I.precision = function(q) {
          return arguments.length ? (L = +q, S = ec(u, l, 90), N = nc(r, t, L), Y = ec(d, p, 90), M = nc(a, o, L), I) : L;
        }, I.majorExtent([[-180, -90 + et], [180, 90 - et]]).minorExtent([[-180, -80 - et], [180, 80 + et]]);
      };
      function ec(t, r, o) {
        var a = n.range(t, r - et, o).concat(r);
        return function(l) {
          return a.map(function(u) {
            return [l, u];
          });
        };
      }
      function nc(t, r, o) {
        var a = n.range(t, r - et, o).concat(r);
        return function(l) {
          return a.map(function(u) {
            return [u, l];
          });
        };
      }
      function xs(t) {
        return t.source;
      }
      function ks(t) {
        return t.target;
      }
      n.geo.greatArc = function() {
        var t = xs, r, o = ks, a;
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
        return hm(t[0] * K, t[1] * K, r[0] * K, r[1] * K);
      };
      function hm(t, r, o, a) {
        var l = Math.cos(r), u = Math.sin(r), p = Math.cos(a), d = Math.sin(a), f = l * Math.cos(t), b = l * Math.sin(t), _ = p * Math.cos(o), k = p * Math.sin(o), S = 2 * Math.asin(Math.sqrt(je(a - r) + l * p * je(o - t))), N = 1 / Math.sin(S), Y = S ? function(M) {
          var L = Math.sin(M *= S) * N, I = Math.sin(S - M) * N, G = I * f + L * _, q = I * b + L * k, H = I * u + L * d;
          return [Math.atan2(q, G) * tt, Math.atan2(H, Math.sqrt(G * G + q * q)) * tt];
        } : function() {
          return [t * tt, r * tt];
        };
        return Y.distance = S, Y;
      }
      n.geo.length = function(t) {
        return Es = 0, n.geo.stream(t, So), Es;
      };
      var Es, So = {
        sphere: Et,
        point: Et,
        lineStart: mm,
        lineEnd: Et,
        polygonStart: Et,
        polygonEnd: Et
      };
      function mm() {
        var t, r, o;
        So.point = function(l, u) {
          t = l * K, r = Math.sin(u *= K), o = Math.cos(u), So.point = a;
        }, So.lineEnd = function() {
          So.point = So.lineEnd = Et;
        };
        function a(l, u) {
          var p = Math.sin(u *= K), d = Math.cos(u), f = D((l *= K) - t), b = Math.cos(f);
          Es += Math.atan2(Math.sqrt((f = d * Math.sin(f)) * f + (f = o * p - r * d * b) * f), r * p + o * d * b), t = l, r = p, o = d;
        }
      }
      function Jo(t, r) {
        function o(a, l) {
          var u = Math.cos(a), p = Math.cos(l), d = t(u * p);
          return [d * p * Math.sin(a), d * Math.sin(l)];
        }
        return o.invert = function(a, l) {
          var u = Math.sqrt(a * a + l * l), p = r(u), d = Math.sin(p), f = Math.cos(p);
          return [Math.atan2(a * d, u * f), Math.asin(u && l * d / u)];
        }, o;
      }
      var rc = Jo(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (n.geo.azimuthalEqualArea = function() {
        return $r(rc);
      }).raw = rc;
      var oc = Jo(function(t) {
        var r = Math.acos(t);
        return r && r / Math.sin(r);
      }, yt);
      (n.geo.azimuthalEquidistant = function() {
        return $r(oc);
      }).raw = oc;
      function ac(t, r) {
        var o = Math.cos(t), a = function(d) {
          return Math.tan(Ot / 4 + d / 2);
        }, l = t === r ? Math.sin(t) : Math.log(o / Math.cos(r)) / Math.log(a(r) / a(t)), u = o * Math.pow(a(t), l) / l;
        if (!l) return ti;
        function p(d, f) {
          u > 0 ? f < -ft + et && (f = -ft + et) : f > ft - et && (f = ft - et);
          var b = u / Math.pow(a(f), l);
          return [b * Math.sin(l * d), u - b * Math.cos(l * d)];
        }
        return p.invert = function(d, f) {
          var b = u - f, _ = Vt(l) * Math.sqrt(d * d + b * b);
          return [Math.atan2(d, b) / l, 2 * Math.atan(Math.pow(u / _, 1 / l)) - ft];
        }, p;
      }
      (n.geo.conicConformal = function() {
        return gs(ac);
      }).raw = ac;
      function ic(t, r) {
        var o = Math.cos(t), a = t === r ? Math.sin(t) : (o - Math.cos(r)) / (r - t), l = o / a + t;
        if (D(a) < et) return Qo;
        function u(p, d) {
          var f = l - d;
          return [f * Math.sin(a * p), l - f * Math.cos(a * p)];
        }
        return u.invert = function(p, d) {
          var f = l - d;
          return [Math.atan2(p, f) / a, l - Vt(a) * Math.sqrt(p * p + f * f)];
        }, u;
      }
      (n.geo.conicEquidistant = function() {
        return gs(ic);
      }).raw = ic;
      var sc = Jo(function(t) {
        return 1 / t;
      }, Math.atan);
      (n.geo.gnomonic = function() {
        return $r(sc);
      }).raw = sc;
      function ti(t, r) {
        return [t, Math.log(Math.tan(Ot / 4 + r / 2))];
      }
      ti.invert = function(t, r) {
        return [t, 2 * Math.atan(Math.exp(r)) - ft];
      };
      function lc(t) {
        var r = $r(t), o = r.scale, a = r.translate, l = r.clipExtent, u;
        return r.scale = function() {
          var p = o.apply(r, arguments);
          return p === r ? u ? r.clipExtent(null) : r : p;
        }, r.translate = function() {
          var p = a.apply(r, arguments);
          return p === r ? u ? r.clipExtent(null) : r : p;
        }, r.clipExtent = function(p) {
          var d = l.apply(r, arguments);
          if (d === r) {
            if (u = p == null) {
              var f = Ot * o(), b = a();
              l([[b[0] - f, b[1] - f], [b[0] + f, b[1] + f]]);
            }
          } else u && (d = null);
          return d;
        }, r.clipExtent(null);
      }
      (n.geo.mercator = function() {
        return lc(ti);
      }).raw = ti;
      var uc = Jo(function() {
        return 1;
      }, Math.asin);
      (n.geo.orthographic = function() {
        return $r(uc);
      }).raw = uc;
      var cc = Jo(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (n.geo.stereographic = function() {
        return $r(cc);
      }).raw = cc;
      function Ss(t, r) {
        return [Math.log(Math.tan(Ot / 4 + r / 2)), -t];
      }
      Ss.invert = function(t, r) {
        return [-r, 2 * Math.atan(Math.exp(t)) - ft];
      }, (n.geo.transverseMercator = function() {
        var t = lc(Ss), r = t.center, o = t.rotate;
        return t.center = function(a) {
          return a ? r([-a[1], a[0]]) : (a = r(), [a[1], -a[0]]);
        }, t.rotate = function(a) {
          return a ? o([a[0], a[1], a.length > 2 ? a[2] + 90 : 90]) : (a = o(), [a[0], a[1], a[2] - 90]);
        }, o([0, 0, 90]);
      }).raw = Ss, n.geom = {};
      function Co(t) {
        return t[0];
      }
      function Zo(t) {
        return t[1];
      }
      n.geom.hull = function(t) {
        var r = Co, o = Zo;
        if (arguments.length) return a(t);
        function a(l) {
          if (l.length < 3) return [];
          var u = ze(r), p = ze(o), d, f = l.length, b = [], _ = [];
          for (d = 0; d < f; d++)
            b.push([+u.call(this, l[d], d), +p.call(this, l[d], d), d]);
          for (b.sort(gm), d = 0; d < f; d++) _.push([b[d][0], -b[d][1]]);
          var k = dc(b), S = dc(_), N = S[0] === k[0], Y = S[S.length - 1] === k[k.length - 1], M = [];
          for (d = k.length - 1; d >= 0; --d) M.push(l[b[k[d]][2]]);
          for (d = +N; d < S.length - Y; ++d) M.push(l[b[S[d]][2]]);
          return M;
        }
        return a.x = function(l) {
          return arguments.length ? (r = l, a) : r;
        }, a.y = function(l) {
          return arguments.length ? (o = l, a) : o;
        }, a;
      };
      function dc(t) {
        for (var r = t.length, o = [0, 1], a = 2, l = 2; l < r; l++) {
          for (; a > 1 && Kt(t[o[a - 2]], t[o[a - 1]], t[l]) <= 0; ) --a;
          o[a++] = l;
        }
        return o.slice(0, a);
      }
      function gm(t, r) {
        return t[0] - r[0] || t[1] - r[1];
      }
      n.geom.polygon = function(t) {
        return ue(t, ei), t;
      };
      var ei = n.geom.polygon.prototype = [];
      ei.area = function() {
        for (var t = -1, r = this.length, o, a = this[r - 1], l = 0; ++t < r; )
          o = a, a = this[t], l += o[1] * a[0] - o[0] * a[1];
        return l * 0.5;
      }, ei.centroid = function(t) {
        var r = -1, o = this.length, a = 0, l = 0, u, p = this[o - 1], d;
        for (arguments.length || (t = -1 / (6 * this.area())); ++r < o; )
          u = p, p = this[r], d = u[0] * p[1] - p[0] * u[1], a += (u[0] + p[0]) * d, l += (u[1] + p[1]) * d;
        return [a * t, l * t];
      }, ei.clip = function(t) {
        for (var r, o = pc(t), a = -1, l = this.length - pc(this), u, p, d = this[l - 1], f, b, _; ++a < l; ) {
          for (r = t.slice(), t.length = 0, f = this[a], b = r[(p = r.length - o) - 1], u = -1; ++u < p; )
            _ = r[u], Cs(_, d, f) ? (Cs(b, d, f) || t.push(Os(b, _, d, f)), t.push(_)) : Cs(b, d, f) && t.push(Os(b, _, d, f)), b = _;
          o && t.push(t[0]), d = f;
        }
        return t;
      };
      function Cs(t, r, o) {
        return (o[0] - r[0]) * (t[1] - r[1]) < (o[1] - r[1]) * (t[0] - r[0]);
      }
      function Os(t, r, o, a) {
        var l = t[0], u = o[0], p = r[0] - l, d = a[0] - u, f = t[1], b = o[1], _ = r[1] - f, k = a[1] - b, S = (d * (f - b) - k * (l - u)) / (k * p - d * _);
        return [l + S * p, f + S * _];
      }
      function pc(t) {
        var r = t[0], o = t[t.length - 1];
        return !(r[0] - o[0] || r[1] - o[1]);
      }
      var Oo, no, Do, fc = [], Ds, ta, hc = [];
      function bm() {
        oi(this), this.edge = this.site = this.circle = null;
      }
      function mc(t) {
        var r = fc.pop() || new bm();
        return r.site = t, r;
      }
      function Ms(t) {
        Ro(t), Do.remove(t), fc.push(t), oi(t);
      }
      function ym(t) {
        var r = t.circle, o = r.x, a = r.cy, l = {
          x: o,
          y: a
        }, u = t.P, p = t.N, d = [t];
        Ms(t);
        for (var f = u; f.circle && D(o - f.circle.x) < et && D(a - f.circle.cy) < et; )
          u = f.P, d.unshift(f), Ms(f), f = u;
        d.unshift(f), Ro(f);
        for (var b = p; b.circle && D(o - b.circle.x) < et && D(a - b.circle.cy) < et; )
          p = b.N, d.push(b), Ms(b), b = p;
        d.push(b), Ro(b);
        var _ = d.length, k;
        for (k = 1; k < _; ++k)
          b = d[k], f = d[k - 1], ni(b.edge, f.site, b.site, l);
        f = d[0], b = d[_ - 1], b.edge = ea(f.site, b.site, null, l), Mo(f), Mo(b);
      }
      function _m(t) {
        for (var r = t.x, o = t.y, a, l, u, p, d = Do._; d; )
          if (u = gc(d, o) - r, u > et) d = d.L;
          else if (p = r - vm(d, o), p > et) {
            if (!d.R) {
              a = d;
              break;
            }
            d = d.R;
          } else {
            u > -et ? (a = d.P, l = d) : p > -et ? (a = d, l = d.N) : a = l = d;
            break;
          }
        var f = mc(t);
        if (Do.insert(a, f), !(!a && !l)) {
          if (a === l) {
            Ro(a), l = mc(a.site), Do.insert(f, l), f.edge = l.edge = ea(a.site, f.site), Mo(a), Mo(l);
            return;
          }
          if (!l) {
            f.edge = ea(a.site, f.site);
            return;
          }
          Ro(a), Ro(l);
          var b = a.site, _ = b.x, k = b.y, S = t.x - _, N = t.y - k, Y = l.site, M = Y.x - _, L = Y.y - k, I = 2 * (S * L - N * M), G = S * S + N * N, q = M * M + L * L, H = {
            x: (L * G - N * q) / I + _,
            y: (S * q - M * G) / I + k
          };
          ni(l.edge, b, Y, H), f.edge = ea(b, t, null, H), l.edge = ea(t, Y, null, H), Mo(a), Mo(l);
        }
      }
      function gc(t, r) {
        var o = t.site, a = o.x, l = o.y, u = l - r;
        if (!u) return a;
        var p = t.P;
        if (!p) return -1 / 0;
        o = p.site;
        var d = o.x, f = o.y, b = f - r;
        if (!b) return d;
        var _ = d - a, k = 1 / u - 1 / b, S = _ / b;
        return k ? (-S + Math.sqrt(S * S - 2 * k * (_ * _ / (-2 * b) - f + b / 2 + l - u / 2))) / k + a : (a + d) / 2;
      }
      function vm(t, r) {
        var o = t.N;
        if (o) return gc(o, r);
        var a = t.site;
        return a.y === r ? a.x : 1 / 0;
      }
      function bc(t) {
        this.site = t, this.edges = [];
      }
      bc.prototype.prepare = function() {
        for (var t = this.edges, r = t.length, o; r--; )
          o = t[r].edge, (!o.b || !o.a) && t.splice(r, 1);
        return t.sort(yc), t.length;
      };
      function wm(t) {
        for (var r = t[0][0], o = t[1][0], a = t[0][1], l = t[1][1], u, p, d, f, b = no, _ = b.length, k, S, N, Y, M, L; _--; )
          if (k = b[_], !(!k || !k.prepare()))
            for (N = k.edges, Y = N.length, S = 0; S < Y; )
              L = N[S].end(), d = L.x, f = L.y, M = N[++S % Y].start(), u = M.x, p = M.y, (D(d - u) > et || D(f - p) > et) && (N.splice(S, 0, new ri(Sm(k.site, L, D(d - r) < et && l - f > et ? {
                x: r,
                y: D(u - r) < et ? p : l
              } : D(f - l) < et && o - d > et ? {
                x: D(p - l) < et ? u : o,
                y: l
              } : D(d - o) < et && f - a > et ? {
                x: o,
                y: D(u - o) < et ? p : a
              } : D(f - a) < et && d - r > et ? {
                x: D(p - a) < et ? u : r,
                y: a
              } : null), k.site, null)), ++Y);
      }
      function yc(t, r) {
        return r.angle - t.angle;
      }
      function xm() {
        oi(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function Mo(t) {
        var r = t.P, o = t.N;
        if (!(!r || !o)) {
          var a = r.site, l = t.site, u = o.site;
          if (a !== u) {
            var p = l.x, d = l.y, f = a.x - p, b = a.y - d, _ = u.x - p, L = u.y - d, k = 2 * (f * L - b * _);
            if (!(k >= -Yt)) {
              var S = f * f + b * b, N = _ * _ + L * L, Y = (L * S - b * N) / k, M = (f * N - _ * S) / k, L = M + d, I = hc.pop() || new xm();
              I.arc = t, I.site = l, I.x = Y + p, I.y = L + Math.sqrt(Y * Y + M * M), I.cy = L, t.circle = I;
              for (var G = null, q = ta._; q; )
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
              ta.insert(G, I), G || (Ds = I);
            }
          }
        }
      }
      function Ro(t) {
        var r = t.circle;
        r && (r.P || (Ds = r.N), ta.remove(r), hc.push(r), oi(r), t.circle = null);
      }
      function km(t) {
        for (var r = Oo, o = zu(t[0][0], t[0][1], t[1][0], t[1][1]), a = r.length, l; a--; )
          l = r[a], (!Em(l, t) || !o(l) || D(l.a.x - l.b.x) < et && D(l.a.y - l.b.y) < et) && (l.a = l.b = null, r.splice(a, 1));
      }
      function Em(t, r) {
        var o = t.b;
        if (o) return !0;
        var a = t.a, l = r[0][0], u = r[1][0], p = r[0][1], d = r[1][1], f = t.l, b = t.r, _ = f.x, k = f.y, S = b.x, N = b.y, Y = (_ + S) / 2, M = (k + N) / 2, L, I;
        if (N === k) {
          if (Y < l || Y >= u) return;
          if (_ > S) {
            if (!a) a = {
              x: Y,
              y: p
            };
            else if (a.y >= d) return;
            o = {
              x: Y,
              y: d
            };
          } else {
            if (!a) a = {
              x: Y,
              y: d
            };
            else if (a.y < p) return;
            o = {
              x: Y,
              y: p
            };
          }
        } else if (L = (_ - S) / (N - k), I = M - L * Y, L < -1 || L > 1)
          if (_ > S) {
            if (!a) a = {
              x: (p - I) / L,
              y: p
            };
            else if (a.y >= d) return;
            o = {
              x: (d - I) / L,
              y: d
            };
          } else {
            if (!a) a = {
              x: (d - I) / L,
              y: d
            };
            else if (a.y < p) return;
            o = {
              x: (p - I) / L,
              y: p
            };
          }
        else if (k < N) {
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
      function _c(t, r) {
        this.l = t, this.r = r, this.a = this.b = null;
      }
      function ea(t, r, o, a) {
        var l = new _c(t, r);
        return Oo.push(l), o && ni(l, t, r, o), a && ni(l, r, t, a), no[t.i].edges.push(new ri(l, t, r)), no[r.i].edges.push(new ri(l, r, t)), l;
      }
      function Sm(t, r, o) {
        var a = new _c(t, null);
        return a.a = r, a.b = o, Oo.push(a), a;
      }
      function ni(t, r, o, a) {
        !t.a && !t.b ? (t.a = a, t.l = r, t.r = o) : t.l === o ? t.b = a : t.a = a;
      }
      function ri(t, r, o) {
        var a = t.a, l = t.b;
        this.edge = t, this.site = r, this.angle = o ? Math.atan2(o.y - r.y, o.x - r.x) : t.l === r ? Math.atan2(l.x - a.x, a.y - l.y) : Math.atan2(a.x - l.x, l.y - a.y);
      }
      ri.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function Rs() {
        this._ = null;
      }
      function oi(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      Rs.prototype = {
        insert: function(t, r) {
          var o, a, l;
          if (t) {
            if (r.P = t, r.N = t.N, t.N && (t.N.P = r), t.N = r, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = r;
            } else
              t.R = r;
            o = t;
          } else this._ ? (t = vc(this._), r.P = null, r.N = t, t.P = t.L = r, o = t) : (r.P = r.N = null, this._ = r, o = null);
          for (r.L = r.R = null, r.U = o, r.C = !0, t = r; o && o.C; )
            a = o.U, o === a.L ? (l = a.R, l && l.C ? (o.C = l.C = !1, a.C = !0, t = a) : (t === o.R && (na(this, o), t = o, o = t.U), o.C = !1, a.C = !0, ra(this, a))) : (l = a.L, l && l.C ? (o.C = l.C = !1, a.C = !0, t = a) : (t === o.L && (ra(this, o), t = o, o = t.U), o.C = !1, a.C = !0, na(this, a))), o = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var r = t.U, o, a = t.L, l = t.R, u, p;
          if (a ? l ? u = vc(l) : u = a : u = l, r ? r.L === t ? r.L = u : r.R = u : this._ = u, a && l ? (p = u.C, u.C = t.C, u.L = a, a.U = u, u !== l ? (r = u.U, u.U = t.U, t = u.R, r.L = t, u.R = l, l.U = u) : (u.U = r, r = u, t = u.R)) : (p = t.C, t = u), t && (t.U = r), !p) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === r.L) {
                if (o = r.R, o.C && (o.C = !1, r.C = !0, na(this, r), o = r.R), o.L && o.L.C || o.R && o.R.C) {
                  (!o.R || !o.R.C) && (o.L.C = !1, o.C = !0, ra(this, o), o = r.R), o.C = r.C, r.C = o.R.C = !1, na(this, r), t = this._;
                  break;
                }
              } else if (o = r.L, o.C && (o.C = !1, r.C = !0, ra(this, r), o = r.L), o.L && o.L.C || o.R && o.R.C) {
                (!o.L || !o.L.C) && (o.R.C = !1, o.C = !0, na(this, o), o = r.L), o.C = r.C, r.C = o.L.C = !1, ra(this, r), t = this._;
                break;
              }
              o.C = !0, t = r, r = r.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function na(t, r) {
        var o = r, a = r.R, l = o.U;
        l ? l.L === o ? l.L = a : l.R = a : t._ = a, a.U = l, o.U = a, o.R = a.L, o.R && (o.R.U = o), a.L = o;
      }
      function ra(t, r) {
        var o = r, a = r.L, l = o.U;
        l ? l.L === o ? l.L = a : l.R = a : t._ = a, a.U = l, o.U = a, o.L = a.R, o.L && (o.L.U = o), a.R = o;
      }
      function vc(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function Ts(t, r) {
        var o = t.sort(Cm).pop(), a, l, u;
        for (Oo = [], no = new Array(t.length), Do = new Rs(), ta = new Rs(); ; )
          if (u = Ds, o && (!u || o.y < u.y || o.y === u.y && o.x < u.x))
            (o.x !== a || o.y !== l) && (no[o.i] = new bc(o), _m(o), a = o.x, l = o.y), o = t.pop();
          else if (u)
            ym(u.arc);
          else
            break;
        r && (km(r), wm(r));
        var p = {
          cells: no,
          edges: Oo
        };
        return Do = ta = Oo = no = null, p;
      }
      function Cm(t, r) {
        return r.y - t.y || r.x - t.x;
      }
      n.geom.voronoi = function(t) {
        var r = Co, o = Zo, a = r, l = o, u = ai;
        if (t) return p(t);
        function p(f) {
          var b = new Array(f.length), _ = u[0][0], k = u[0][1], S = u[1][0], N = u[1][1];
          return Ts(d(f), u).cells.forEach(function(Y, M) {
            var L = Y.edges, I = Y.site, G = b[M] = L.length ? L.map(function(q) {
              var H = q.start();
              return [H.x, H.y];
            }) : I.x >= _ && I.x <= S && I.y >= k && I.y <= N ? [[_, N], [S, N], [S, k], [_, k]] : [];
            G.point = f[M];
          }), b;
        }
        function d(f) {
          return f.map(function(b, _) {
            return {
              x: Math.round(a(b, _) / et) * et,
              y: Math.round(l(b, _) / et) * et,
              i: _
            };
          });
        }
        return p.links = function(f) {
          return Ts(d(f)).edges.filter(function(b) {
            return b.l && b.r;
          }).map(function(b) {
            return {
              source: f[b.l.i],
              target: f[b.r.i]
            };
          });
        }, p.triangles = function(f) {
          var b = [];
          return Ts(d(f)).cells.forEach(function(_, k) {
            for (var S = _.site, N = _.edges.sort(yc), Y = -1, M = N.length, L, I = N[M - 1].edge, G = I.l === S ? I.r : I.l; ++Y < M; )
              L = G, I = N[Y].edge, G = I.l === S ? I.r : I.l, k < L.i && k < G.i && Om(S, L, G) < 0 && b.push([f[k], f[L.i], f[G.i]]);
          }), b;
        }, p.x = function(f) {
          return arguments.length ? (a = ze(r = f), p) : r;
        }, p.y = function(f) {
          return arguments.length ? (l = ze(o = f), p) : o;
        }, p.clipExtent = function(f) {
          return arguments.length ? (u = f ?? ai, p) : u === ai ? null : u;
        }, p.size = function(f) {
          return arguments.length ? p.clipExtent(f && [[0, 0], f]) : u === ai ? null : u && u[1];
        }, p;
      };
      var ai = [[-1e6, -1e6], [1e6, 1e6]];
      function Om(t, r, o) {
        return (t.x - o.x) * (r.y - t.y) - (t.x - r.x) * (o.y - t.y);
      }
      n.geom.delaunay = function(t) {
        return n.geom.voronoi().triangles(t);
      }, n.geom.quadtree = function(t, r, o, a, l) {
        var u = Co, p = Zo, d;
        if (d = arguments.length)
          return u = Dm, p = Mm, d === 3 && (l = o, a = r, o = r = 0), f(t);
        function f(b) {
          var _, k = ze(u), S = ze(p), N, Y, M, L, I, G, q, H;
          if (r != null)
            I = r, G = o, q = a, H = l;
          else if (q = H = -(I = G = 1 / 0), N = [], Y = [], L = b.length, d) for (M = 0; M < L; ++M)
            _ = b[M], _.x < I && (I = _.x), _.y < G && (G = _.y), _.x > q && (q = _.x), _.y > H && (H = _.y), N.push(_.x), Y.push(_.y);
          else for (M = 0; M < L; ++M) {
            var lt = +k(_ = b[M], M), st = +S(_, M);
            lt < I && (I = lt), st < G && (G = st), lt > q && (q = lt), st > H && (H = st), N.push(lt), Y.push(st);
          }
          var it = q - I, nt = H - G;
          it > nt ? H = G + it : q = I + nt;
          function xt(Nt, zt, ht, kt, Tt, mt, Dt, Xt) {
            if (!(isNaN(ht) || isNaN(kt)))
              if (Nt.leaf) {
                var fe = Nt.x, ve = Nt.y;
                if (fe != null)
                  if (D(fe - ht) + D(ve - kt) < 0.01)
                    Ct(Nt, zt, ht, kt, Tt, mt, Dt, Xt);
                  else {
                    var Pe = Nt.point;
                    Nt.x = Nt.y = Nt.point = null, Ct(Nt, Pe, fe, ve, Tt, mt, Dt, Xt), Ct(Nt, zt, ht, kt, Tt, mt, Dt, Xt);
                  }
                else
                  Nt.x = ht, Nt.y = kt, Nt.point = zt;
              } else
                Ct(Nt, zt, ht, kt, Tt, mt, Dt, Xt);
          }
          function Ct(Nt, zt, ht, kt, Tt, mt, Dt, Xt) {
            var fe = (Tt + Dt) * 0.5, ve = (mt + Xt) * 0.5, Pe = ht >= fe, Be = kt >= ve, Rn = Be << 1 | Pe;
            Nt.leaf = !1, Nt = Nt.nodes[Rn] || (Nt.nodes[Rn] = wc()), Pe ? Tt = fe : Dt = fe, Be ? mt = ve : Xt = ve, xt(Nt, zt, ht, kt, Tt, mt, Dt, Xt);
          }
          var Wt = wc();
          if (Wt.add = function(Nt) {
            xt(Wt, Nt, +k(Nt, ++M), +S(Nt, M), I, G, q, H);
          }, Wt.visit = function(Nt) {
            oa(Nt, Wt, I, G, q, H);
          }, Wt.find = function(Nt) {
            return Rm(Wt, Nt[0], Nt[1], I, G, q, H);
          }, M = -1, r == null) {
            for (; ++M < L; )
              xt(Wt, b[M], N[M], Y[M], I, G, q, H);
            --M;
          } else b.forEach(Wt.add);
          return N = Y = b = _ = null, Wt;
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
      function Dm(t) {
        return t.x;
      }
      function Mm(t) {
        return t.y;
      }
      function wc() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function oa(t, r, o, a, l, u) {
        if (!t(r, o, a, l, u)) {
          var p = (o + l) * 0.5, d = (a + u) * 0.5, f = r.nodes;
          f[0] && oa(t, f[0], o, a, p, d), f[1] && oa(t, f[1], p, a, l, d), f[2] && oa(t, f[2], o, d, p, u), f[3] && oa(t, f[3], p, d, l, u);
        }
      }
      function Rm(t, r, o, a, l, u, p) {
        var d = 1 / 0, f;
        return (function b(_, k, S, N, Y) {
          if (!(k > u || S > p || N < a || Y < l)) {
            if (M = _.point) {
              var M, L = r - _.x, I = o - _.y, G = L * L + I * I;
              if (G < d) {
                var q = Math.sqrt(d = G);
                a = r - q, l = o - q, u = r + q, p = o + q, f = M;
              }
            }
            for (var H = _.nodes, lt = (k + N) * 0.5, st = (S + Y) * 0.5, it = r >= lt, nt = o >= st, xt = nt << 1 | it, Ct = xt + 4; xt < Ct; ++xt)
              if (_ = H[xt & 3]) switch (xt & 3) {
                case 0:
                  b(_, k, S, lt, st);
                  break;
                case 1:
                  b(_, lt, S, N, st);
                  break;
                case 2:
                  b(_, k, st, lt, Y);
                  break;
                case 3:
                  b(_, lt, st, N, Y);
                  break;
              }
          }
        })(t, a, l, u, p), f;
      }
      n.interpolateRgb = Ls;
      function Ls(t, r) {
        t = n.rgb(t), r = n.rgb(r);
        var o = t.r, a = t.g, l = t.b, u = r.r - o, p = r.g - a, d = r.b - l;
        return function(f) {
          return "#" + wo(Math.round(o + u * f)) + wo(Math.round(a + p * f)) + wo(Math.round(l + d * f));
        };
      }
      n.interpolateObject = xc;
      function xc(t, r) {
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
      n.interpolateString = kc;
      function kc(t, r) {
        var o = Ps.lastIndex = As.lastIndex = 0, a, l, u, p = -1, d = [], f = [];
        for (t = t + "", r = r + ""; (a = Ps.exec(t)) && (l = As.exec(r)); )
          (u = l.index) > o && (u = r.slice(o, u), d[p] ? d[p] += u : d[++p] = u), (a = a[0]) === (l = l[0]) ? d[p] ? d[p] += l : d[++p] = l : (d[++p] = null, f.push({
            i: p,
            x: Sr(a, l)
          })), o = As.lastIndex;
        return o < r.length && (u = r.slice(o), d[p] ? d[p] += u : d[++p] = u), d.length < 2 ? f[0] ? (r = f[0].x, function(b) {
          return r(b) + "";
        }) : function() {
          return r;
        } : (r = f.length, function(b) {
          for (var _ = 0, k; _ < r; ++_) d[(k = f[_]).i] = k.x(b);
          return d.join("");
        });
      }
      var Ps = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, As = new RegExp(Ps.source, "g");
      n.interpolate = ro;
      function ro(t, r) {
        for (var o = n.interpolators.length, a; --o >= 0 && !(a = n.interpolators[o](t, r)); ) ;
        return a;
      }
      n.interpolators = [function(t, r) {
        var o = typeof r;
        return (o === "string" ? Ma.has(r.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(r) ? Ls : kc : r instanceof Te ? Ls : Array.isArray(r) ? ii : o === "object" && isNaN(r) ? xc : Sr)(t, r);
      }], n.interpolateArray = ii;
      function ii(t, r) {
        var o = [], a = [], l = t.length, u = r.length, p = Math.min(t.length, r.length), d;
        for (d = 0; d < p; ++d) o.push(ro(t[d], r[d]));
        for (; d < l; ++d) a[d] = t[d];
        for (; d < u; ++d) a[d] = r[d];
        return function(f) {
          for (d = 0; d < p; ++d) a[d] = o[d](f);
          return a;
        };
      }
      var Ec = function() {
        return yt;
      }, Tm = n.map({
        linear: Ec,
        poly: Im,
        quad: function() {
          return Am;
        },
        cubic: function() {
          return Nm;
        },
        sin: function() {
          return Fm;
        },
        exp: function() {
          return qm;
        },
        circle: function() {
          return zm;
        },
        elastic: jm,
        back: Um,
        bounce: function() {
          return Bm;
        }
      }), Lm = n.map({
        in: yt,
        out: Sc,
        "in-out": Cc,
        "out-in": function(t) {
          return Cc(Sc(t));
        }
      });
      n.ease = function(t) {
        var r = t.indexOf("-"), o = r >= 0 ? t.slice(0, r) : t, a = r >= 0 ? t.slice(r + 1) : "in";
        return o = Tm.get(o) || Ec, a = Lm.get(a) || yt, Pm(a(o.apply(null, i.call(arguments, 1))));
      };
      function Pm(t) {
        return function(r) {
          return r <= 0 ? 0 : r >= 1 ? 1 : t(r);
        };
      }
      function Sc(t) {
        return function(r) {
          return 1 - t(1 - r);
        };
      }
      function Cc(t) {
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
      function $m(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var r = t * t, o = r * t;
        return 4 * (t < 0.5 ? o : 3 * (t - r) + o - 0.75);
      }
      function Im(t) {
        return function(r) {
          return Math.pow(r, t);
        };
      }
      function Fm(t) {
        return 1 - Math.cos(t * ft);
      }
      function qm(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function zm(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function jm(t, r) {
        var o;
        return arguments.length < 2 && (r = 0.45), arguments.length ? o = r / pe * Math.asin(1 / t) : (t = 1, o = r / 4), function(a) {
          return 1 + t * Math.pow(2, -10 * a) * Math.sin((a - o) * pe / r);
        };
      }
      function Um(t) {
        return t || (t = 1.70158), function(r) {
          return r * r * ((t + 1) * r - t);
        };
      }
      function Bm(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      n.interpolateHcl = Hm;
      function Hm(t, r) {
        t = n.hcl(t), r = n.hcl(r);
        var o = t.h, a = t.c, l = t.l, u = r.h - o, p = r.c - a, d = r.l - l;
        return isNaN(p) && (p = 0, a = isNaN(a) ? r.c : a), isNaN(u) ? (u = 0, o = isNaN(o) ? r.h : o) : u > 180 ? u -= 360 : u < -180 && (u += 360), function(f) {
          return Ue(o + u * f, a + p * f, l + d * f) + "";
        };
      }
      n.interpolateHsl = Vm;
      function Vm(t, r) {
        t = n.hsl(t), r = n.hsl(r);
        var o = t.h, a = t.s, l = t.l, u = r.h - o, p = r.s - a, d = r.l - l;
        return isNaN(p) && (p = 0, a = isNaN(a) ? r.s : a), isNaN(u) ? (u = 0, o = isNaN(o) ? r.h : o) : u > 180 ? u -= 360 : u < -180 && (u += 360), function(f) {
          return Mn(o + u * f, a + p * f, l + d * f) + "";
        };
      }
      n.interpolateLab = Wm;
      function Wm(t, r) {
        t = n.lab(t), r = n.lab(r);
        var o = t.l, a = t.a, l = t.b, u = r.l - o, p = r.a - a, d = r.b - l;
        return function(f) {
          return fu(o + u * f, a + p * f, l + d * f) + "";
        };
      }
      n.interpolateRound = Oc;
      function Oc(t, r) {
        return r -= t, function(o) {
          return Math.round(t + r * o);
        };
      }
      n.transform = function(t) {
        var r = c.createElementNS(n.ns.prefix.svg, "g");
        return (n.transform = function(o) {
          if (o != null) {
            r.setAttribute("transform", o);
            var a = r.transform.baseVal.consolidate();
          }
          return new Dc(a ? a.matrix : Gm);
        })(t);
      };
      function Dc(t) {
        var r = [t.a, t.b], o = [t.c, t.d], a = Rc(r), l = Mc(r, o), u = Rc(Ym(o, r, -l)) || 0;
        r[0] * o[1] < o[0] * r[1] && (r[0] *= -1, r[1] *= -1, a *= -1, l *= -1), this.rotate = (a ? Math.atan2(r[1], r[0]) : Math.atan2(-o[0], o[1])) * tt, this.translate = [t.e, t.f], this.scale = [a, u], this.skew = u ? Math.atan2(l, u) * tt : 0;
      }
      Dc.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function Mc(t, r) {
        return t[0] * r[0] + t[1] * r[1];
      }
      function Rc(t) {
        var r = Math.sqrt(Mc(t, t));
        return r && (t[0] /= r, t[1] /= r), r;
      }
      function Ym(t, r, o) {
        return t[0] += o * r[0], t[1] += o * r[1], t;
      }
      var Gm = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      n.interpolateTransform = Tc;
      function To(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Km(t, r, o, a) {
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
      function Xm(t, r, o, a) {
        t !== r ? (t - r > 180 ? r += 360 : r - t > 180 && (t += 360), a.push({
          i: o.push(To(o) + "rotate(", null, ")") - 2,
          x: Sr(t, r)
        })) : r && o.push(To(o) + "rotate(" + r + ")");
      }
      function Qm(t, r, o, a) {
        t !== r ? a.push({
          i: o.push(To(o) + "skewX(", null, ")") - 2,
          x: Sr(t, r)
        }) : r && o.push(To(o) + "skewX(" + r + ")");
      }
      function Jm(t, r, o, a) {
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
      function Tc(t, r) {
        var o = [], a = [];
        return t = n.transform(t), r = n.transform(r), Km(t.translate, r.translate, o, a), Xm(t.rotate, r.rotate, o, a), Qm(t.skew, r.skew, o, a), Jm(t.scale, r.scale, o, a), t = r = null, function(l) {
          for (var u = -1, p = a.length, d; ++u < p; ) o[(d = a[u]).i] = d.x(l);
          return o.join("");
        };
      }
      function Zm(t, r) {
        return r = (r -= t = +t) || 1 / r, function(o) {
          return (o - t) / r;
        };
      }
      function tg(t, r) {
        return r = (r -= t = +t) || 1 / r, function(o) {
          return Math.max(0, Math.min(1, (o - t) / r));
        };
      }
      n.layout = {}, n.layout.bundle = function() {
        return function(t) {
          for (var r = [], o = -1, a = t.length; ++o < a; ) r.push(eg(t[o]));
          return r;
        };
      };
      function eg(t) {
        for (var r = t.source, o = t.target, a = ng(r, o), l = [r]; r !== a; )
          r = r.parent, l.push(r);
        for (var u = l.length; o !== a; )
          l.splice(u, 0, o), o = o.parent;
        return l;
      }
      function Lc(t) {
        for (var r = [], o = t.parent; o != null; )
          r.push(t), t = o, o = o.parent;
        return r.push(t), r;
      }
      function ng(t, r) {
        if (t === r) return t;
        for (var o = Lc(t), a = Lc(r), l = o.pop(), u = a.pop(), p = null; l === u; )
          p = l, l = o.pop(), u = a.pop();
        return p;
      }
      n.layout.chord = function() {
        var t = {}, r, o, a, l, u = 0, p, d, f;
        function b() {
          var k = {}, S = [], N = n.range(l), Y = [], M, L, I, G, q;
          for (r = [], o = [], M = 0, G = -1; ++G < l; ) {
            for (L = 0, q = -1; ++q < l; )
              L += a[G][q];
            S.push(L), Y.push(n.range(l)), M += L;
          }
          for (p && N.sort(function(Wt, Nt) {
            return p(S[Wt], S[Nt]);
          }), d && Y.forEach(function(Wt, Nt) {
            Wt.sort(function(zt, ht) {
              return d(a[Nt][zt], a[Nt][ht]);
            });
          }), M = (pe - u * l) / M, L = 0, G = -1; ++G < l; ) {
            for (I = L, q = -1; ++q < l; ) {
              var H = N[G], lt = Y[H][q], st = a[H][lt], it = L, nt = L += st * M;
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
          return arguments.length ? (d = k, r = null, t) : d;
        }, t.sortChords = function(k) {
          return arguments.length ? (f = k, r && _(), t) : f;
        }, t.chords = function() {
          return r || b(), r;
        }, t.groups = function() {
          return o || b(), o;
        }, t;
      }, n.layout.force = function() {
        var t = {}, r = n.dispatch("start", "tick", "end"), o, a = [1, 1], l, u, p = 0.9, d = sg, f = lg, b = -30, _ = ug, k = 0.1, S = 0.64, N = [], Y = [], M, L, I;
        function G(H) {
          return function(lt, st, it, nt) {
            if (lt.point !== H) {
              var xt = lt.cx - H.x, Ct = lt.cy - H.y, Wt = nt - st, Nt = xt * xt + Ct * Ct;
              if (Wt * Wt / S < Nt) {
                if (Nt < _) {
                  var zt = lt.charge / Nt;
                  H.px -= xt * zt, H.py -= Ct * zt;
                }
                return !0;
              }
              if (lt.point && Nt && Nt < _) {
                var zt = lt.pointCharge / Nt;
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
          var H = N.length, lt = Y.length, st, it, nt, xt, Ct, Wt, Nt, zt, ht;
          for (it = 0; it < lt; ++it)
            nt = Y[it], xt = nt.source, Ct = nt.target, zt = Ct.x - xt.x, ht = Ct.y - xt.y, (Wt = zt * zt + ht * ht) && (Wt = u * L[it] * ((Wt = Math.sqrt(Wt)) - M[it]) / Wt, zt *= Wt, ht *= Wt, Ct.x -= zt * (Nt = xt.weight + Ct.weight ? xt.weight / (xt.weight + Ct.weight) : 0.5), Ct.y -= ht * Nt, xt.x += zt * (Nt = 1 - Nt), xt.y += ht * Nt);
          if ((Nt = u * k) && (zt = a[0] / 2, ht = a[1] / 2, it = -1, Nt))
            for (; ++it < H; )
              nt = N[it], nt.x += (zt - nt.x) * Nt, nt.y += (ht - nt.y) * Nt;
          if (b)
            for (Pc(st = n.geom.quadtree(N), u, I), it = -1; ++it < H; )
              (nt = N[it]).fixed || st.visit(G(nt));
          for (it = -1; ++it < H; )
            nt = N[it], nt.fixed ? (nt.x = nt.px, nt.y = nt.py) : (nt.x -= (nt.px - (nt.px = nt.x)) * p, nt.y -= (nt.py - (nt.py = nt.y)) * p);
          r.tick({
            type: "tick",
            alpha: u
          });
        }, t.nodes = function(H) {
          return arguments.length ? (N = H, t) : N;
        }, t.links = function(H) {
          return arguments.length ? (Y = H, t) : Y;
        }, t.size = function(H) {
          return arguments.length ? (a = H, t) : a;
        }, t.linkDistance = function(H) {
          return arguments.length ? (d = typeof H == "function" ? H : +H, t) : d;
        }, t.distance = t.linkDistance, t.linkStrength = function(H) {
          return arguments.length ? (f = typeof H == "function" ? H : +H, t) : f;
        }, t.friction = function(H) {
          return arguments.length ? (p = +H, t) : p;
        }, t.charge = function(H) {
          return arguments.length ? (b = typeof H == "function" ? H : +H, t) : b;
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
          }), o = Na(t.tick)), t) : u;
        }, t.start = function() {
          var H, lt = N.length, st = Y.length, it = a[0], nt = a[1], xt, Ct;
          for (H = 0; H < lt; ++H)
            (Ct = N[H]).index = H, Ct.weight = 0;
          for (H = 0; H < st; ++H)
            Ct = Y[H], typeof Ct.source == "number" && (Ct.source = N[Ct.source]), typeof Ct.target == "number" && (Ct.target = N[Ct.target]), ++Ct.source.weight, ++Ct.target.weight;
          for (H = 0; H < lt; ++H)
            Ct = N[H], isNaN(Ct.x) && (Ct.x = Wt("x", it)), isNaN(Ct.y) && (Ct.y = Wt("y", nt)), isNaN(Ct.px) && (Ct.px = Ct.x), isNaN(Ct.py) && (Ct.py = Ct.y);
          if (M = [], typeof d == "function") for (H = 0; H < st; ++H) M[H] = +d.call(this, Y[H], H);
          else for (H = 0; H < st; ++H) M[H] = d;
          if (L = [], typeof f == "function") for (H = 0; H < st; ++H) L[H] = +f.call(this, Y[H], H);
          else for (H = 0; H < st; ++H) L[H] = f;
          if (I = [], typeof b == "function") for (H = 0; H < lt; ++H) I[H] = +b.call(this, N[H], H);
          else for (H = 0; H < lt; ++H) I[H] = b;
          function Wt(Nt, zt) {
            if (!xt) {
              for (xt = new Array(lt), Tt = 0; Tt < lt; ++Tt)
                xt[Tt] = [];
              for (Tt = 0; Tt < st; ++Tt) {
                var ht = Y[Tt];
                xt[ht.source.index].push(ht.target), xt[ht.target.index].push(ht.source);
              }
            }
            for (var kt = xt[H], Tt = -1, mt = kt.length, Dt; ++Tt < mt; ) if (!isNaN(Dt = kt[Tt][Nt])) return Dt;
            return Math.random() * zt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (l || (l = n.behavior.drag().origin(yt).on("dragstart.force", rg).on("drag.force", q).on("dragend.force", og)), !arguments.length) return l;
          this.on("mouseover.force", ag).on("mouseout.force", ig).call(l);
        };
        function q(H) {
          H.px = n.event.x, H.py = n.event.y, t.resume();
        }
        return n.rebind(t, r, "on");
      };
      function rg(t) {
        t.fixed |= 2;
      }
      function og(t) {
        t.fixed &= -7;
      }
      function ag(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function ig(t) {
        t.fixed &= -5;
      }
      function Pc(t, r, o) {
        var a = 0, l = 0;
        if (t.charge = 0, !t.leaf)
          for (var u = t.nodes, p = u.length, d = -1, f; ++d < p; )
            f = u[d], f != null && (Pc(f, r, o), t.charge += f.charge, a += f.charge * f.cx, l += f.charge * f.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var b = r * o[t.point.index];
          t.charge += t.pointCharge = b, a += b * t.point.x, l += b * t.point.y;
        }
        t.cx = a / t.charge, t.cy = l / t.charge;
      }
      var sg = 20, lg = 1, ug = 1 / 0;
      n.layout.hierarchy = function() {
        var t = pg, r = cg, o = dg;
        function a(l) {
          var u = [l], p = [], d;
          for (l.depth = 0; (d = u.pop()) != null; )
            if (p.push(d), (b = r.call(a, d, d.depth)) && (f = b.length)) {
              for (var f, b, _; --f >= 0; )
                u.push(_ = b[f]), _.parent = d, _.depth = d.depth + 1;
              o && (d.value = 0), d.children = b;
            } else
              o && (d.value = +o.call(a, d, d.depth) || 0), delete d.children;
          return mr(l, function(k) {
            var S, N;
            t && (S = k.children) && S.sort(t), o && (N = k.parent) && (N.value += k.value);
          }), p;
        }
        return a.sort = function(l) {
          return arguments.length ? (t = l, a) : t;
        }, a.children = function(l) {
          return arguments.length ? (r = l, a) : r;
        }, a.value = function(l) {
          return arguments.length ? (o = l, a) : o;
        }, a.revalue = function(l) {
          return o && (ia(l, function(u) {
            u.children && (u.value = 0);
          }), mr(l, function(u) {
            var p;
            u.children || (u.value = +o.call(a, u, u.depth) || 0), (p = u.parent) && (p.value += u.value);
          })), l;
        }, a;
      };
      function aa(t, r) {
        return n.rebind(t, r, "sort", "children", "value"), t.nodes = t, t.links = fg, t;
      }
      function ia(t, r) {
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
      function cg(t) {
        return t.children;
      }
      function dg(t) {
        return t.value;
      }
      function pg(t, r) {
        return r.value - t.value;
      }
      function fg(t) {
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
        function o(u, p, d, f) {
          var b = u.children;
          if (u.x = p, u.y = u.depth * f, u.dx = d, u.dy = f, b && (k = b.length)) {
            var _ = -1, k, S, N;
            for (d = u.value ? d / u.value : 0; ++_ < k; )
              o(S = b[_], p, N = S.value * d, f), p += N;
          }
        }
        function a(u) {
          var p = u.children, d = 0;
          if (p && (b = p.length))
            for (var f = -1, b; ++f < b; ) d = Math.max(d, a(p[f]));
          return 1 + d;
        }
        function l(u, p) {
          var d = t.call(this, u, p);
          return o(d[0], 0, r[0], r[1] / a(d[0])), d;
        }
        return l.size = function(u) {
          return arguments.length ? (r = u, l) : r;
        }, aa(l, t);
      }, n.layout.pie = function() {
        var t = Number, r = Ac, o = 0, a = pe, l = 0;
        function u(p) {
          var d = p.length, f = p.map(function(G, q) {
            return +t.call(u, G, q);
          }), b = +(typeof o == "function" ? o.apply(this, arguments) : o), _ = (typeof a == "function" ? a.apply(this, arguments) : a) - b, k = Math.min(Math.abs(_) / d, +(typeof l == "function" ? l.apply(this, arguments) : l)), S = k * (_ < 0 ? -1 : 1), N = n.sum(f), Y = N ? (_ - d * S) / N : 0, M = n.range(d), L = [], I;
          return r != null && M.sort(r === Ac ? function(G, q) {
            return f[q] - f[G];
          } : function(G, q) {
            return r(p[G], p[q]);
          }), M.forEach(function(G) {
            L[G] = {
              data: p[G],
              value: I = f[G],
              startAngle: b,
              endAngle: b += I * Y + S,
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
        var t = yt, r = Ns, o = $s, a = gg, l = hg, u = mg;
        function p(d, f) {
          if (!(Y = d.length)) return d;
          var b = d.map(function(G, q) {
            return t.call(p, G, q);
          }), _ = b.map(function(G) {
            return G.map(function(q, H) {
              return [l.call(p, q, H), u.call(p, q, H)];
            });
          }), k = r.call(p, _, f);
          b = n.permute(b, k), _ = n.permute(_, k);
          var S = o.call(p, _, f), N = b[0].length, Y, M, L, I;
          for (L = 0; L < N; ++L)
            for (a.call(p, b[0][L], I = S[L], _[0][L][1]), M = 1; M < Y; ++M)
              a.call(p, b[M][L], I += _[M - 1][L][1], _[M][L][1]);
          return d;
        }
        return p.values = function(d) {
          return arguments.length ? (t = d, p) : t;
        }, p.order = function(d) {
          return arguments.length ? (r = typeof d == "function" ? d : bg.get(d) || Ns, p) : r;
        }, p.offset = function(d) {
          return arguments.length ? (o = typeof d == "function" ? d : yg.get(d) || $s, p) : o;
        }, p.x = function(d) {
          return arguments.length ? (l = d, p) : l;
        }, p.y = function(d) {
          return arguments.length ? (u = d, p) : u;
        }, p.out = function(d) {
          return arguments.length ? (a = d, p) : a;
        }, p;
      };
      function hg(t) {
        return t.x;
      }
      function mg(t) {
        return t.y;
      }
      function gg(t, r, o) {
        t.y0 = r, t.y = o;
      }
      var bg = n.map({
        "inside-out": function(t) {
          var r = t.length, o, a, l = t.map(_g), u = t.map(vg), p = n.range(r).sort(function(k, S) {
            return l[k] - l[S];
          }), d = 0, f = 0, b = [], _ = [];
          for (o = 0; o < r; ++o)
            a = p[o], d < f ? (d += u[a], b.push(a)) : (f += u[a], _.push(a));
          return _.reverse().concat(b);
        },
        reverse: function(t) {
          return n.range(t.length).reverse();
        },
        default: Ns
      }), yg = n.map({
        silhouette: function(t) {
          var r = t.length, o = t[0].length, a = [], l = 0, u, p, d, f = [];
          for (p = 0; p < o; ++p) {
            for (u = 0, d = 0; u < r; u++) d += t[u][p][1];
            d > l && (l = d), a.push(d);
          }
          for (p = 0; p < o; ++p)
            f[p] = (l - a[p]) / 2;
          return f;
        },
        wiggle: function(t) {
          var r = t.length, o = t[0], a = o.length, l, u, p, d, f, b, _, k, S, N = [];
          for (N[0] = k = S = 0, u = 1; u < a; ++u) {
            for (l = 0, d = 0; l < r; ++l) d += t[l][u][1];
            for (l = 0, f = 0, _ = o[u][0] - o[u - 1][0]; l < r; ++l) {
              for (p = 0, b = (t[l][u][1] - t[l][u - 1][1]) / (2 * _); p < l; ++p)
                b += (t[p][u][1] - t[p][u - 1][1]) / _;
              f += b * t[l][u][1];
            }
            N[u] = k -= d ? f / d * _ : 0, k < S && (S = k);
          }
          for (u = 0; u < a; ++u) N[u] -= S;
          return N;
        },
        expand: function(t) {
          var r = t.length, o = t[0].length, a = 1 / r, l, u, p, d = [];
          for (u = 0; u < o; ++u) {
            for (l = 0, p = 0; l < r; l++) p += t[l][u][1];
            if (p) for (l = 0; l < r; l++) t[l][u][1] /= p;
            else for (l = 0; l < r; l++) t[l][u][1] = a;
          }
          for (u = 0; u < o; ++u) d[u] = 0;
          return d;
        },
        zero: $s
      });
      function Ns(t) {
        return n.range(t.length);
      }
      function $s(t) {
        for (var r = -1, o = t[0].length, a = []; ++r < o; ) a[r] = 0;
        return a;
      }
      function _g(t) {
        for (var r = 1, o = 0, a = t[0][1], l, u = t.length; r < u; ++r)
          (l = t[r][1]) > a && (o = r, a = l);
        return o;
      }
      function vg(t) {
        return t.reduce(wg, 0);
      }
      function wg(t, r) {
        return t + r[1];
      }
      n.layout.histogram = function() {
        var t = !0, r = Number, o = kg, a = xg;
        function l(u, S) {
          for (var d = [], f = u.map(r, this), b = o.call(this, f, S), _ = a.call(this, b, f, S), k, S = -1, N = f.length, Y = _.length - 1, M = t ? 1 : 1 / N, L; ++S < Y; )
            k = d[S] = [], k.dx = _[S + 1] - (k.x = _[S]), k.y = 0;
          if (Y > 0)
            for (S = -1; ++S < N; )
              L = f[S], L >= b[0] && L <= b[1] && (k = d[n.bisect(_, L, 1, Y) - 1], k.y += M, k.push(u[S]));
          return d;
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
      function xg(t, r) {
        return Nc(t, Math.ceil(Math.log(r.length) / Math.LN2 + 1));
      }
      function Nc(t, r) {
        for (var o = -1, a = +t[0], l = (t[1] - a) / r, u = []; ++o <= r; ) u[o] = l * o + a;
        return u;
      }
      function kg(t) {
        return [n.min(t), n.max(t)];
      }
      n.layout.pack = function() {
        var t = n.layout.hierarchy().sort(Eg), r = 0, o = [1, 1], a;
        function l(u, p) {
          var d = t.call(this, u, p), f = d[0], b = o[0], _ = o[1], k = a == null ? Math.sqrt : typeof a == "function" ? a : function() {
            return a;
          };
          if (f.x = f.y = 0, mr(f, function(N) {
            N.r = +k(N.value);
          }), mr(f, Fc), r) {
            var S = r * (a ? 1 : Math.max(2 * f.r / b, 2 * f.r / _)) / 2;
            mr(f, function(N) {
              N.r += S;
            }), mr(f, Fc), mr(f, function(N) {
              N.r -= S;
            });
          }
          return qc(f, b / 2, _ / 2, a ? 1 : 1 / Math.max(2 * f.r / b, 2 * f.r / _)), d;
        }
        return l.size = function(u) {
          return arguments.length ? (o = u, l) : o;
        }, l.radius = function(u) {
          return arguments.length ? (a = u == null || typeof u == "function" ? u : +u, l) : a;
        }, l.padding = function(u) {
          return arguments.length ? (r = +u, l) : r;
        }, aa(l, t);
      };
      function Eg(t, r) {
        return t.value - r.value;
      }
      function Is(t, r) {
        var o = t._pack_next;
        t._pack_next = r, r._pack_prev = t, r._pack_next = o, o._pack_prev = r;
      }
      function $c(t, r) {
        t._pack_next = r, r._pack_prev = t;
      }
      function Ic(t, r) {
        var o = r.x - t.x, a = r.y - t.y, l = t.r + r.r;
        return 0.999 * l * l > o * o + a * a;
      }
      function Fc(t) {
        if (!(r = t.children) || !(S = r.length)) return;
        var r, o = 1 / 0, a = -1 / 0, l = 1 / 0, u = -1 / 0, p, d, f, b, _, k, S;
        function N(H) {
          o = Math.min(H.x - H.r, o), a = Math.max(H.x + H.r, a), l = Math.min(H.y - H.r, l), u = Math.max(H.y + H.r, u);
        }
        if (r.forEach(Sg), p = r[0], p.x = -p.r, p.y = 0, N(p), S > 1 && (d = r[1], d.x = d.r, d.y = 0, N(d), S > 2))
          for (f = r[2], zc(p, d, f), N(f), Is(p, f), p._pack_prev = f, Is(f, d), d = p._pack_next, b = 3; b < S; b++) {
            zc(p, d, f = r[b]);
            var Y = 0, M = 1, L = 1;
            for (_ = d._pack_next; _ !== d; _ = _._pack_next, M++)
              if (Ic(_, f)) {
                Y = 1;
                break;
              }
            if (Y == 1)
              for (k = p._pack_prev; k !== _._pack_prev && !Ic(k, f); k = k._pack_prev, L++)
                ;
            Y ? (M < L || M == L && d.r < p.r ? $c(p, d = _) : $c(p = k, d), b--) : (Is(p, f), d = f, N(f));
          }
        var I = (o + a) / 2, G = (l + u) / 2, q = 0;
        for (b = 0; b < S; b++)
          f = r[b], f.x -= I, f.y -= G, q = Math.max(q, f.r + Math.sqrt(f.x * f.x + f.y * f.y));
        t.r = q, r.forEach(Cg);
      }
      function Sg(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Cg(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function qc(t, r, o, a) {
        var l = t.children;
        if (t.x = r += a * t.x, t.y = o += a * t.y, t.r *= a, l)
          for (var u = -1, p = l.length; ++u < p; ) qc(l[u], r, o, a);
      }
      function zc(t, r, o) {
        var a = t.r + o.r, l = r.x - t.x, u = r.y - t.y;
        if (a && (l || u)) {
          var p = r.r + o.r, d = l * l + u * u;
          p *= p, a *= a;
          var f = 0.5 + (a - p) / (2 * d), b = Math.sqrt(Math.max(0, 2 * p * (a + d) - (a -= d) * a - p * p)) / (2 * d);
          o.x = t.x + f * l + b * u, o.y = t.y + f * u - b * l;
        } else
          o.x = t.x + a, o.y = t.y;
      }
      n.layout.tree = function() {
        var t = n.layout.hierarchy().sort(null).value(null), r = jc, o = [1, 1], a = null;
        function l(_, k) {
          var S = t.call(this, _, k), N = S[0], Y = u(N);
          if (mr(Y, p), Y.parent.m = -Y.z, ia(Y, d), a) ia(N, b);
          else {
            var M = N, L = N, I = N;
            ia(N, function(lt) {
              lt.x < M.x && (M = lt), lt.x > L.x && (L = lt), lt.depth > I.depth && (I = lt);
            });
            var G = r(M, L) / 2 - M.x, q = o[0] / (L.x + r(L, M) / 2 + G), H = o[1] / (I.depth || 1);
            ia(N, function(lt) {
              lt.x = (lt.x + G) * q, lt.y = lt.depth * H;
            });
          }
          return S;
        }
        function u(_) {
          for (var k = {
            A: null,
            children: [_]
          }, S = [k], N; (N = S.pop()) != null; )
            for (var Y = N.children, M, L = 0, I = Y.length; L < I; ++L)
              S.push((Y[L] = M = {
                _: Y[L],
                parent: N,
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
          var k = _.children, S = _.parent.children, N = _.i ? S[_.i - 1] : null;
          if (k.length) {
            Dg(_);
            var Y = (k[0].z + k[k.length - 1].z) / 2;
            N ? (_.z = N.z + r(_._, N._), _.m = _.z - Y) : _.z = Y;
          } else N && (_.z = N.z + r(_._, N._));
          _.parent.A = f(_, N, _.parent.A || S[0]);
        }
        function d(_) {
          _._.x = _.z + _.parent.m, _.m += _.parent.m;
        }
        function f(_, k, S) {
          if (k) {
            for (var N = _, Y = _, M = k, L = N.parent.children[0], I = N.m, G = Y.m, q = M.m, H = L.m, lt; M = qs(M), N = Fs(N), M && N; )
              L = Fs(L), Y = qs(Y), Y.a = _, lt = M.z + q - N.z - I + r(M._, N._), lt > 0 && (Og(Mg(M, _, S), _, lt), I += lt, G += lt), q += M.m, I += N.m, H += L.m, G += Y.m;
            M && !qs(Y) && (Y.t = M, Y.m += q - G), N && !Fs(L) && (L.t = N, L.m += I - H, S = _);
          }
          return S;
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
        }, aa(l, t);
      };
      function jc(t, r) {
        return t.parent == r.parent ? 1 : 2;
      }
      function Fs(t) {
        var r = t.children;
        return r.length ? r[0] : t.t;
      }
      function qs(t) {
        var r = t.children, o;
        return (o = r.length) ? r[o - 1] : t.t;
      }
      function Og(t, r, o) {
        var a = o / (r.i - t.i);
        r.c -= a, r.s += o, t.c += a, r.z += o, r.m += o;
      }
      function Dg(t) {
        for (var r = 0, o = 0, a = t.children, l = a.length, u; --l >= 0; )
          u = a[l], u.z += r, u.m += r, r += u.s + (o += u.c);
      }
      function Mg(t, r, o) {
        return t.a.parent === r.parent ? t.a : o;
      }
      n.layout.cluster = function() {
        var t = n.layout.hierarchy().sort(null).value(null), r = jc, o = [1, 1], a = !1;
        function l(u, p) {
          var d = t.call(this, u, p), f = d[0], b, _ = 0;
          mr(f, function(M) {
            var L = M.children;
            L && L.length ? (M.x = Tg(L), M.y = Rg(L)) : (M.x = b ? _ += r(M, b) : 0, M.y = 0, b = M);
          });
          var k = Uc(f), S = Bc(f), N = k.x - r(k, S) / 2, Y = S.x + r(S, k) / 2;
          return mr(f, a ? function(M) {
            M.x = (M.x - f.x) * o[0], M.y = (f.y - M.y) * o[1];
          } : function(M) {
            M.x = (M.x - N) / (Y - N) * o[0], M.y = (1 - (f.y ? M.y / f.y : 1)) * o[1];
          }), d;
        }
        return l.separation = function(u) {
          return arguments.length ? (r = u, l) : r;
        }, l.size = function(u) {
          return arguments.length ? (a = (o = u) == null, l) : a ? null : o;
        }, l.nodeSize = function(u) {
          return arguments.length ? (a = (o = u) != null, l) : a ? o : null;
        }, aa(l, t);
      };
      function Rg(t) {
        return 1 + n.max(t, function(r) {
          return r.y;
        });
      }
      function Tg(t) {
        return t.reduce(function(r, o) {
          return r + o.x;
        }, 0) / t.length;
      }
      function Uc(t) {
        var r = t.children;
        return r && r.length ? Uc(r[0]) : t;
      }
      function Bc(t) {
        var r = t.children, o;
        return r && (o = r.length) ? Bc(r[o - 1]) : t;
      }
      n.layout.treemap = function() {
        var t = n.layout.hierarchy(), r = Math.round, o = [1, 1], a = null, l = zs, u = !1, p, d = "squarify", f = 0.5 * (1 + Math.sqrt(5));
        function b(M, L) {
          for (var I = -1, G = M.length, q, H; ++I < G; )
            H = (q = M[I]).value * (L < 0 ? 0 : L), q.area = isNaN(H) || H <= 0 ? 0 : H;
        }
        function _(M) {
          var L = M.children;
          if (L && L.length) {
            var I = l(M), G = [], q = L.slice(), H, lt = 1 / 0, st, it = d === "slice" ? I.dx : d === "dice" ? I.dy : d === "slice-dice" ? M.depth & 1 ? I.dy : I.dx : Math.min(I.dx, I.dy), nt;
            for (b(q, I.dx * I.dy / M.value), G.area = 0; (nt = q.length) > 0; )
              G.push(H = q[nt - 1]), G.area += H.area, d !== "squarify" || (st = S(G, it)) <= lt ? (q.pop(), lt = st) : (G.area -= G.pop().area, N(G, it, I, !1), it = Math.min(I.dx, I.dy), G.length = G.area = 0, lt = 1 / 0);
            G.length && (N(G, it, I, !0), G.length = G.area = 0), L.forEach(_);
          }
        }
        function k(M) {
          var L = M.children;
          if (L && L.length) {
            var I = l(M), G = L.slice(), q, H = [];
            for (b(G, I.dx * I.dy / M.value), H.area = 0; q = G.pop(); )
              H.push(q), H.area += q.area, q.z != null && (N(H, q.z ? I.dx : I.dy, I, !G.length), H.length = H.area = 0);
            L.forEach(k);
          }
        }
        function S(M, L) {
          for (var I = M.area, G, q = 0, H = 1 / 0, lt = -1, st = M.length; ++lt < st; )
            (G = M[lt].area) && (G < H && (H = G), G > q && (q = G));
          return I *= I, L *= L, I ? Math.max(L * q * f / I, I / (L * H * f)) : 1 / 0;
        }
        function N(M, L, I, G) {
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
          return I.x = I.y = 0, I.value ? (I.dx = o[0], I.dy = o[1]) : I.dx = I.dy = 0, p && t.revalue(I), b([I], I.dx * I.dy / I.value), (p ? k : _)(I), u && (p = L), L;
        }
        return Y.size = function(M) {
          return arguments.length ? (o = M, Y) : o;
        }, Y.padding = function(M) {
          if (!arguments.length) return a;
          function L(q) {
            var H = M.call(Y, q, q.depth);
            return H == null ? zs(q) : Hc(q, typeof H == "number" ? [H, H, H, H] : H);
          }
          function I(q) {
            return Hc(q, M);
          }
          var G;
          return l = (a = M) == null ? zs : (G = typeof M) == "function" ? L : (G === "number" && (M = [M, M, M, M]), I), Y;
        }, Y.round = function(M) {
          return arguments.length ? (r = M ? Math.round : Number, Y) : r != Number;
        }, Y.sticky = function(M) {
          return arguments.length ? (u = M, p = null, Y) : u;
        }, Y.ratio = function(M) {
          return arguments.length ? (f = M, Y) : f;
        }, Y.mode = function(M) {
          return arguments.length ? (d = M + "", Y) : d;
        }, aa(Y, t);
      };
      function zs(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function Hc(t, r) {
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
      function si(t) {
        return t.rangeExtent ? t.rangeExtent() : Lo(t.range());
      }
      function Lg(t, r, o, a) {
        var l = o(t[0], t[1]), u = a(r[0], r[1]);
        return function(p) {
          return u(l(p));
        };
      }
      function li(t, r) {
        var o = 0, a = t.length - 1, l = t[o], u = t[a], p;
        return u < l && (p = o, o = a, a = p, p = l, l = u, u = p), t[o] = r.floor(l), t[a] = r.ceil(u), t;
      }
      function Vc(t) {
        return t ? {
          floor: function(r) {
            return Math.floor(r / t) * t;
          },
          ceil: function(r) {
            return Math.ceil(r / t) * t;
          }
        } : Pg;
      }
      var Pg = {
        floor: yt,
        ceil: yt
      };
      function Ag(t, r, o, a) {
        var l = [], u = [], p = 0, d = Math.min(t.length, r.length) - 1;
        for (t[d] < t[0] && (t = t.slice().reverse(), r = r.slice().reverse()); ++p <= d; )
          l.push(o(t[p - 1], t[p])), u.push(a(r[p - 1], r[p]));
        return function(f) {
          var b = n.bisect(t, f, 1, d) - 1;
          return u[b](l[b](f));
        };
      }
      n.scale.linear = function() {
        return Wc([0, 1], [0, 1], ro, !1);
      };
      function Wc(t, r, o, a) {
        var l, u;
        function p() {
          var f = Math.min(t.length, r.length) > 2 ? Ag : Lg, b = a ? tg : Zm;
          return l = f(t, r, b, o), u = f(r, t, b, ro), d;
        }
        function d(f) {
          return l(f);
        }
        return d.invert = function(f) {
          return u(f);
        }, d.domain = function(f) {
          return arguments.length ? (t = f.map(Number), p()) : t;
        }, d.range = function(f) {
          return arguments.length ? (r = f, p()) : r;
        }, d.rangeRound = function(f) {
          return d.range(f).interpolate(Oc);
        }, d.clamp = function(f) {
          return arguments.length ? (a = f, p()) : a;
        }, d.interpolate = function(f) {
          return arguments.length ? (o = f, p()) : o;
        }, d.ticks = function(f) {
          return Us(t, f);
        }, d.tickFormat = function(f, b) {
          return Bs(t, f, b);
        }, d.nice = function(f) {
          return Yc(t, f), p();
        }, d.copy = function() {
          return Wc(t, r, o, a);
        }, p();
      }
      function js(t, r) {
        return n.rebind(t, r, "range", "rangeRound", "interpolate", "clamp");
      }
      function Yc(t, r) {
        return li(t, Vc(Po(t, r)[2])), li(t, Vc(Po(t, r)[2])), t;
      }
      function Po(t, r) {
        r == null && (r = 10);
        var o = Lo(t), a = o[1] - o[0], l = Math.pow(10, Math.floor(Math.log(a / r) / Math.LN10)), u = r / a * l;
        return u <= 0.15 ? l *= 10 : u <= 0.35 ? l *= 5 : u <= 0.75 && (l *= 2), o[0] = Math.ceil(o[0] / l) * l, o[1] = Math.floor(o[1] / l) * l + l * 0.5, o[2] = l, o;
      }
      function Us(t, r) {
        return n.range.apply(n, Po(t, r));
      }
      function Bs(t, r, o) {
        var a = Po(t, r);
        if (o) {
          var l = xu.exec(o);
          if (l.shift(), l[8] === "s") {
            var u = n.formatPrefix(Math.max(D(a[0]), D(a[1])));
            return l[7] || (l[7] = "." + ui(u.scale(a[2]))), l[8] = "f", o = n.format(l.join("")), function(p) {
              return o(u.scale(p)) + u.symbol;
            };
          }
          l[7] || (l[7] = "." + $g(l[8], a)), o = l.join("");
        } else
          o = ",." + ui(a[2]) + "f";
        return n.format(o);
      }
      var Ng = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function ui(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function $g(t, r) {
        var o = ui(r[2]);
        return t in Ng ? Math.abs(o - ui(Math.max(D(r[0]), D(r[1])))) + +(t !== "e") : o - (t === "%") * 2;
      }
      n.scale.log = function() {
        return Gc(n.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Gc(t, r, o, a) {
        function l(d) {
          return (o ? Math.log(d < 0 ? 0 : d) : -Math.log(d > 0 ? 0 : -d)) / Math.log(r);
        }
        function u(d) {
          return o ? Math.pow(r, d) : -Math.pow(r, -d);
        }
        function p(d) {
          return t(l(d));
        }
        return p.invert = function(d) {
          return u(t.invert(d));
        }, p.domain = function(d) {
          return arguments.length ? (o = d[0] >= 0, t.domain((a = d.map(Number)).map(l)), p) : a;
        }, p.base = function(d) {
          return arguments.length ? (r = +d, t.domain(a.map(l)), p) : r;
        }, p.nice = function() {
          var d = li(a.map(l), o ? Math : Ig);
          return t.domain(d), a = d.map(u), p;
        }, p.ticks = function() {
          var d = Lo(a), f = [], b = d[0], _ = d[1], k = Math.floor(l(b)), S = Math.ceil(l(_)), N = r % 1 ? 2 : r;
          if (isFinite(S - k)) {
            if (o) {
              for (; k < S; k++) for (var Y = 1; Y < N; Y++) f.push(u(k) * Y);
              f.push(u(k));
            } else
              for (f.push(u(k)); k++ < S; ) for (var Y = N - 1; Y > 0; Y--) f.push(u(k) * Y);
            for (k = 0; f[k] < b; k++)
              ;
            for (S = f.length; f[S - 1] > _; S--)
              ;
            f = f.slice(k, S);
          }
          return f;
        }, p.tickFormat = function(d, f) {
          if (!arguments.length) return Kc;
          arguments.length < 2 ? f = Kc : typeof f != "function" && (f = n.format(f));
          var b = Math.max(1, r * d / p.ticks().length);
          return function(_) {
            var k = _ / u(Math.round(l(_)));
            return k * r < r - 0.5 && (k *= r), k <= b ? f(_) : "";
          };
        }, p.copy = function() {
          return Gc(t.copy(), r, o, a);
        }, js(p, t);
      }
      var Kc = n.format(".0e"), Ig = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      n.scale.pow = function() {
        return Xc(n.scale.linear(), 1, [0, 1]);
      };
      function Xc(t, r, o) {
        var a = ci(r), l = ci(1 / r);
        function u(p) {
          return t(a(p));
        }
        return u.invert = function(p) {
          return l(t.invert(p));
        }, u.domain = function(p) {
          return arguments.length ? (t.domain((o = p.map(Number)).map(a)), u) : o;
        }, u.ticks = function(p) {
          return Us(o, p);
        }, u.tickFormat = function(p, d) {
          return Bs(o, p, d);
        }, u.nice = function(p) {
          return u.domain(Yc(o, p));
        }, u.exponent = function(p) {
          return arguments.length ? (a = ci(r = p), l = ci(1 / r), t.domain(o.map(a)), u) : r;
        }, u.copy = function() {
          return Xc(t.copy(), r, o);
        }, js(u, t);
      }
      function ci(t) {
        return function(r) {
          return r < 0 ? -Math.pow(-r, t) : Math.pow(r, t);
        };
      }
      n.scale.sqrt = function() {
        return n.scale.pow().exponent(0.5);
      }, n.scale.ordinal = function() {
        return Qc([], {
          t: "range",
          a: [[]]
        });
      };
      function Qc(t, r) {
        var o, a, l;
        function u(d) {
          return a[((o.get(d) || (r.t === "range" ? o.set(d, t.push(d)) : NaN)) - 1) % a.length];
        }
        function p(d, f) {
          return n.range(t.length).map(function(b) {
            return d + f * b;
          });
        }
        return u.domain = function(d) {
          if (!arguments.length) return t;
          t = [], o = new ct();
          for (var f = -1, b = d.length, _; ++f < b; ) o.has(_ = d[f]) || o.set(_, t.push(_));
          return u[r.t].apply(u, r.a);
        }, u.range = function(d) {
          return arguments.length ? (a = d, l = 0, r = {
            t: "range",
            a: arguments
          }, u) : a;
        }, u.rangePoints = function(d, f) {
          arguments.length < 2 && (f = 0);
          var b = d[0], _ = d[1], k = t.length < 2 ? (b = (b + _) / 2, 0) : (_ - b) / (t.length - 1 + f);
          return a = p(b + k * f / 2, k), l = 0, r = {
            t: "rangePoints",
            a: arguments
          }, u;
        }, u.rangeRoundPoints = function(d, f) {
          arguments.length < 2 && (f = 0);
          var b = d[0], _ = d[1], k = t.length < 2 ? (b = _ = Math.round((b + _) / 2), 0) : (_ - b) / (t.length - 1 + f) | 0;
          return a = p(b + Math.round(k * f / 2 + (_ - b - (t.length - 1 + f) * k) / 2), k), l = 0, r = {
            t: "rangeRoundPoints",
            a: arguments
          }, u;
        }, u.rangeBands = function(d, f, b) {
          arguments.length < 2 && (f = 0), arguments.length < 3 && (b = f);
          var _ = d[1] < d[0], k = d[_ - 0], S = d[1 - _], N = (S - k) / (t.length - f + 2 * b);
          return a = p(k + N * b, N), _ && a.reverse(), l = N * (1 - f), r = {
            t: "rangeBands",
            a: arguments
          }, u;
        }, u.rangeRoundBands = function(d, f, b) {
          arguments.length < 2 && (f = 0), arguments.length < 3 && (b = f);
          var _ = d[1] < d[0], k = d[_ - 0], S = d[1 - _], N = Math.floor((S - k) / (t.length - f + 2 * b));
          return a = p(k + Math.round((S - k - (t.length - f) * N) / 2), N), _ && a.reverse(), l = Math.round(N * (1 - f)), r = {
            t: "rangeRoundBands",
            a: arguments
          }, u;
        }, u.rangeBand = function() {
          return l;
        }, u.rangeExtent = function() {
          return Lo(r.a[0]);
        }, u.copy = function() {
          return Qc(t, r);
        }, u.domain(t);
      }
      n.scale.category10 = function() {
        return n.scale.ordinal().range(Fg);
      }, n.scale.category20 = function() {
        return n.scale.ordinal().range(qg);
      }, n.scale.category20b = function() {
        return n.scale.ordinal().range(zg);
      }, n.scale.category20c = function() {
        return n.scale.ordinal().range(jg);
      };
      var Fg = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Oa), qg = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Oa), zg = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Oa), jg = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Oa);
      n.scale.quantile = function() {
        return Jc([], []);
      };
      function Jc(t, r) {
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
          return arguments.length ? (t = u.map(F).filter(B).sort(x), a()) : t;
        }, l.range = function(u) {
          return arguments.length ? (r = u, a()) : r;
        }, l.quantiles = function() {
          return o;
        }, l.invertExtent = function(u) {
          return u = r.indexOf(u), u < 0 ? [NaN, NaN] : [u > 0 ? o[u - 1] : t[0], u < o.length ? o[u] : t[t.length - 1]];
        }, l.copy = function() {
          return Jc(t, r);
        }, a();
      }
      n.scale.quantize = function() {
        return Zc(0, 1, [0, 1]);
      };
      function Zc(t, r, o) {
        var a, l;
        function u(d) {
          return o[Math.max(0, Math.min(l, Math.floor(a * (d - t))))];
        }
        function p() {
          return a = o.length / (r - t), l = o.length - 1, u;
        }
        return u.domain = function(d) {
          return arguments.length ? (t = +d[0], r = +d[d.length - 1], p()) : [t, r];
        }, u.range = function(d) {
          return arguments.length ? (o = d, p()) : o;
        }, u.invertExtent = function(d) {
          return d = o.indexOf(d), d = d < 0 ? NaN : d / a + t, [d, d + 1 / a];
        }, u.copy = function() {
          return Zc(t, r, o);
        }, p();
      }
      n.scale.threshold = function() {
        return td([0.5], [0, 1]);
      };
      function td(t, r) {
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
          return td(t, r);
        }, o;
      }
      n.scale.identity = function() {
        return ed([0, 1]);
      };
      function ed(t) {
        function r(o) {
          return +o;
        }
        return r.invert = r, r.domain = r.range = function(o) {
          return arguments.length ? (t = o.map(r), r) : t;
        }, r.ticks = function(o) {
          return Us(t, o);
        }, r.tickFormat = function(o, a) {
          return Bs(t, o, a);
        }, r.copy = function() {
          return ed(t);
        }, r;
      }
      n.svg = {};
      function Ug() {
        return 0;
      }
      n.svg.arc = function() {
        var t = Bg, r = Hg, o = Ug, a = di, l = nd, u = rd, p = Vg;
        function d() {
          var b = Math.max(0, +t.apply(this, arguments)), _ = Math.max(0, +r.apply(this, arguments)), k = l.apply(this, arguments) - ft, S = u.apply(this, arguments) - ft, N = Math.abs(S - k), Y = k > S ? 0 : 1;
          if (_ < b && (M = _, _ = b, b = M), N >= Z) return f(_, Y) + (b ? f(b, 1 - Y) : "") + "Z";
          var M, L, I, G, q = 0, H = 0, lt, st, it, nt, xt, Ct, Wt, Nt, zt = [];
          if ((G = (+p.apply(this, arguments) || 0) / 2) && (I = a === di ? Math.sqrt(b * b + _ * _) : +a.apply(this, arguments), Y || (H *= -1), _ && (H = we(I / _ * Math.sin(G))), b && (q = we(I / b * Math.sin(G)))), _) {
            lt = _ * Math.cos(k + H), st = _ * Math.sin(k + H), it = _ * Math.cos(S - H), nt = _ * Math.sin(S - H);
            var ht = Math.abs(S - k - 2 * H) <= Ot ? 0 : 1;
            if (H && pi(lt, st, it, nt) === Y ^ ht) {
              var kt = (k + S) / 2;
              lt = _ * Math.cos(kt), st = _ * Math.sin(kt), it = nt = null;
            }
          } else
            lt = st = 0;
          if (b) {
            xt = b * Math.cos(S - q), Ct = b * Math.sin(S - q), Wt = b * Math.cos(k + q), Nt = b * Math.sin(k + q);
            var Tt = Math.abs(k - S + 2 * q) <= Ot ? 0 : 1;
            if (q && pi(xt, Ct, Wt, Nt) === 1 - Y ^ Tt) {
              var mt = (k + S) / 2;
              xt = b * Math.cos(mt), Ct = b * Math.sin(mt), Wt = Nt = null;
            }
          } else
            xt = Ct = 0;
          if (N > et && (M = Math.min(Math.abs(_ - b) / 2, +o.apply(this, arguments))) > 1e-3) {
            L = b < _ ^ Y ? 0 : 1;
            var Dt = M, Xt = M;
            if (N < Ot) {
              var fe = Wt == null ? [xt, Ct] : it == null ? [lt, st] : Os([lt, st], [Wt, Nt], [it, nt], [xt, Ct]), ve = lt - fe[0], Pe = st - fe[1], Be = it - fe[0], Rn = nt - fe[1], Fn = 1 / Math.sin(Math.acos((ve * Be + Pe * Rn) / (Math.sqrt(ve * ve + Pe * Pe) * Math.sqrt(Be * Be + Rn * Rn))) / 2), Tn = Math.sqrt(fe[0] * fe[0] + fe[1] * fe[1]);
              Xt = Math.min(M, (b - Tn) / (Fn - 1)), Dt = Math.min(M, (_ - Tn) / (Fn + 1));
            }
            if (it != null) {
              var Un = fi(Wt == null ? [xt, Ct] : [Wt, Nt], [lt, st], _, Dt, Y), En = fi([it, nt], [xt, Ct], _, Dt, Y);
              M === Dt ? zt.push("M", Un[0], "A", Dt, ",", Dt, " 0 0,", L, " ", Un[1], "A", _, ",", _, " 0 ", 1 - Y ^ pi(Un[1][0], Un[1][1], En[1][0], En[1][1]), ",", Y, " ", En[1], "A", Dt, ",", Dt, " 0 0,", L, " ", En[0]) : zt.push("M", Un[0], "A", Dt, ",", Dt, " 0 1,", L, " ", En[0]);
            } else
              zt.push("M", lt, ",", st);
            if (Wt != null) {
              var Bn = fi([lt, st], [Wt, Nt], b, -Xt, Y), io = fi([xt, Ct], it == null ? [lt, st] : [it, nt], b, -Xt, Y);
              M === Xt ? zt.push("L", io[0], "A", Xt, ",", Xt, " 0 0,", L, " ", io[1], "A", b, ",", b, " 0 ", Y ^ pi(io[1][0], io[1][1], Bn[1][0], Bn[1][1]), ",", 1 - Y, " ", Bn[1], "A", Xt, ",", Xt, " 0 0,", L, " ", Bn[0]) : zt.push("L", io[0], "A", Xt, ",", Xt, " 0 0,", L, " ", Bn[0]);
            } else
              zt.push("L", xt, ",", Ct);
          } else
            zt.push("M", lt, ",", st), it != null && zt.push("A", _, ",", _, " 0 ", ht, ",", Y, " ", it, ",", nt), zt.push("L", xt, ",", Ct), Wt != null && zt.push("A", b, ",", b, " 0 ", Tt, ",", 1 - Y, " ", Wt, ",", Nt);
          return zt.push("Z"), zt.join("");
        }
        function f(b, _) {
          return "M0," + b + "A" + b + "," + b + " 0 1," + _ + " 0," + -b + "A" + b + "," + b + " 0 1," + _ + " 0," + b;
        }
        return d.innerRadius = function(b) {
          return arguments.length ? (t = ze(b), d) : t;
        }, d.outerRadius = function(b) {
          return arguments.length ? (r = ze(b), d) : r;
        }, d.cornerRadius = function(b) {
          return arguments.length ? (o = ze(b), d) : o;
        }, d.padRadius = function(b) {
          return arguments.length ? (a = b == di ? di : ze(b), d) : a;
        }, d.startAngle = function(b) {
          return arguments.length ? (l = ze(b), d) : l;
        }, d.endAngle = function(b) {
          return arguments.length ? (u = ze(b), d) : u;
        }, d.padAngle = function(b) {
          return arguments.length ? (p = ze(b), d) : p;
        }, d.centroid = function() {
          var b = (+t.apply(this, arguments) + +r.apply(this, arguments)) / 2, _ = (+l.apply(this, arguments) + +u.apply(this, arguments)) / 2 - ft;
          return [Math.cos(_) * b, Math.sin(_) * b];
        }, d;
      };
      var di = "auto";
      function Bg(t) {
        return t.innerRadius;
      }
      function Hg(t) {
        return t.outerRadius;
      }
      function nd(t) {
        return t.startAngle;
      }
      function rd(t) {
        return t.endAngle;
      }
      function Vg(t) {
        return t && t.padAngle;
      }
      function pi(t, r, o, a) {
        return (t - o) * r - (r - a) * t > 0 ? 0 : 1;
      }
      function fi(t, r, o, a, l) {
        var u = t[0] - r[0], p = t[1] - r[1], d = (l ? a : -a) / Math.sqrt(u * u + p * p), f = d * p, b = -d * u, _ = t[0] + f, k = t[1] + b, S = r[0] + f, N = r[1] + b, Y = (_ + S) / 2, M = (k + N) / 2, L = S - _, I = N - k, G = L * L + I * I, q = o - a, H = _ * N - S * k, lt = (I < 0 ? -1 : 1) * Math.sqrt(Math.max(0, q * q * G - H * H)), st = (H * I - L * lt) / G, it = (-H * L - I * lt) / G, nt = (H * I + L * lt) / G, xt = (-H * L + I * lt) / G, Ct = st - Y, Wt = it - M, Nt = nt - Y, zt = xt - M;
        return Ct * Ct + Wt * Wt > Nt * Nt + zt * zt && (st = nt, it = xt), [[st - f, it - b], [st * o / q, it * o / q]];
      }
      function od(t) {
        var r = Co, o = Zo, a = Xo, l = cr, u = l.key, p = 0.7;
        function d(f) {
          var b = [], _ = [], k = -1, S = f.length, N, Y = ze(r), M = ze(o);
          function L() {
            b.push("M", l(t(_), p));
          }
          for (; ++k < S; )
            a.call(this, N = f[k], k) ? _.push([+Y.call(this, N, k), +M.call(this, N, k)]) : _.length && (L(), _ = []);
          return _.length && L(), b.length ? b.join("") : null;
        }
        return d.x = function(f) {
          return arguments.length ? (r = f, d) : r;
        }, d.y = function(f) {
          return arguments.length ? (o = f, d) : o;
        }, d.defined = function(f) {
          return arguments.length ? (a = f, d) : a;
        }, d.interpolate = function(f) {
          return arguments.length ? (typeof f == "function" ? u = l = f : u = (l = Hs.get(f) || cr).key, d) : u;
        }, d.tension = function(f) {
          return arguments.length ? (p = f, d) : p;
        }, d;
      }
      n.svg.line = function() {
        return od(yt);
      };
      var Hs = n.map({
        linear: cr,
        "linear-closed": ad,
        step: Wg,
        "step-before": Vs,
        "step-after": Ws,
        basis: id,
        "basis-open": Xg,
        "basis-closed": Qg,
        bundle: Jg,
        cardinal: Kg,
        "cardinal-open": Yg,
        "cardinal-closed": Gg,
        monotone: e0
      });
      Hs.forEach(function(t, r) {
        r.key = t, r.closed = /-closed$/.test(t);
      });
      function cr(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function ad(t) {
        return t.join("L") + "Z";
      }
      function Wg(t) {
        for (var r = 0, o = t.length, a = t[0], l = [a[0], ",", a[1]]; ++r < o; ) l.push("H", (a[0] + (a = t[r])[0]) / 2, "V", a[1]);
        return o > 1 && l.push("H", a[0]), l.join("");
      }
      function Vs(t) {
        for (var r = 0, o = t.length, a = t[0], l = [a[0], ",", a[1]]; ++r < o; ) l.push("V", (a = t[r])[1], "H", a[0]);
        return l.join("");
      }
      function Ws(t) {
        for (var r = 0, o = t.length, a = t[0], l = [a[0], ",", a[1]]; ++r < o; ) l.push("H", (a = t[r])[0], "V", a[1]);
        return l.join("");
      }
      function Yg(t, r) {
        return t.length < 4 ? cr(t) : t[1] + hi(t.slice(1, -1), Ys(t, r));
      }
      function Gg(t, r) {
        return t.length < 3 ? ad(t) : t[0] + hi((t.push(t[0]), t), Ys([t[t.length - 2]].concat(t, [t[1]]), r));
      }
      function Kg(t, r) {
        return t.length < 3 ? cr(t) : t[0] + hi(t, Ys(t, r));
      }
      function hi(t, r) {
        if (r.length < 1 || t.length != r.length && t.length != r.length + 2)
          return cr(t);
        var o = t.length != r.length, a = "", l = t[0], u = t[1], p = r[0], d = p, f = 1;
        if (o && (a += "Q" + (u[0] - p[0] * 2 / 3) + "," + (u[1] - p[1] * 2 / 3) + "," + u[0] + "," + u[1], l = t[1], f = 2), r.length > 1) {
          d = r[1], u = t[f], f++, a += "C" + (l[0] + p[0]) + "," + (l[1] + p[1]) + "," + (u[0] - d[0]) + "," + (u[1] - d[1]) + "," + u[0] + "," + u[1];
          for (var b = 2; b < r.length; b++, f++)
            u = t[f], d = r[b], a += "S" + (u[0] - d[0]) + "," + (u[1] - d[1]) + "," + u[0] + "," + u[1];
        }
        if (o) {
          var _ = t[f];
          a += "Q" + (u[0] + d[0] * 2 / 3) + "," + (u[1] + d[1] * 2 / 3) + "," + _[0] + "," + _[1];
        }
        return a;
      }
      function Ys(t, r) {
        for (var o = [], a = (1 - r) / 2, l, u = t[0], p = t[1], d = 1, f = t.length; ++d < f; )
          l = u, u = p, p = t[d], o.push([a * (p[0] - l[0]), a * (p[1] - l[1])]);
        return o;
      }
      function id(t) {
        if (t.length < 3) return cr(t);
        var r = 1, o = t.length, a = t[0], l = a[0], u = a[1], p = [l, l, l, (a = t[1])[0]], d = [u, u, u, a[1]], f = [l, ",", u, "L", Zn(Ir, p), ",", Zn(Ir, d)];
        for (t.push(t[o - 1]); ++r <= o; )
          a = t[r], p.shift(), p.push(a[0]), d.shift(), d.push(a[1]), Gs(f, p, d);
        return t.pop(), f.push("L", a), f.join("");
      }
      function Xg(t) {
        if (t.length < 4) return cr(t);
        for (var r = [], o = -1, a = t.length, l, u = [0], p = [0]; ++o < 3; )
          l = t[o], u.push(l[0]), p.push(l[1]);
        for (r.push(Zn(Ir, u) + "," + Zn(Ir, p)), --o; ++o < a; )
          l = t[o], u.shift(), u.push(l[0]), p.shift(), p.push(l[1]), Gs(r, u, p);
        return r.join("");
      }
      function Qg(t) {
        for (var r, o = -1, a = t.length, l = a + 4, u, p = [], d = []; ++o < 4; )
          u = t[o % a], p.push(u[0]), d.push(u[1]);
        for (r = [Zn(Ir, p), ",", Zn(Ir, d)], --o; ++o < l; )
          u = t[o % a], p.shift(), p.push(u[0]), d.shift(), d.push(u[1]), Gs(r, p, d);
        return r.join("");
      }
      function Jg(t, r) {
        var o = t.length - 1;
        if (o)
          for (var a = t[0][0], l = t[0][1], u = t[o][0] - a, p = t[o][1] - l, d = -1, f, b; ++d <= o; )
            f = t[d], b = d / o, f[0] = r * f[0] + (1 - r) * (a + b * u), f[1] = r * f[1] + (1 - r) * (l + b * p);
        return id(t);
      }
      function Zn(t, r) {
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2] + t[3] * r[3];
      }
      var sd = [0, 2 / 3, 1 / 3, 0], ld = [0, 1 / 3, 2 / 3, 0], Ir = [0, 1 / 6, 2 / 3, 1 / 6];
      function Gs(t, r, o) {
        t.push("C", Zn(sd, r), ",", Zn(sd, o), ",", Zn(ld, r), ",", Zn(ld, o), ",", Zn(Ir, r), ",", Zn(Ir, o));
      }
      function Ks(t, r) {
        return (r[1] - t[1]) / (r[0] - t[0]);
      }
      function Zg(t) {
        for (var r = 0, o = t.length - 1, a = [], l = t[0], u = t[1], p = a[0] = Ks(l, u); ++r < o; )
          a[r] = (p + (p = Ks(l = u, u = t[r + 1]))) / 2;
        return a[r] = p, a;
      }
      function t0(t) {
        for (var r = [], o, a, l, u, p = Zg(t), d = -1, f = t.length - 1; ++d < f; )
          o = Ks(t[d], t[d + 1]), D(o) < et ? p[d] = p[d + 1] = 0 : (a = p[d] / o, l = p[d + 1] / o, u = a * a + l * l, u > 9 && (u = o * 3 / Math.sqrt(u), p[d] = u * a, p[d + 1] = u * l));
        for (d = -1; ++d <= f; )
          u = (t[Math.min(f, d + 1)][0] - t[Math.max(0, d - 1)][0]) / (6 * (1 + p[d] * p[d])), r.push([u || 0, p[d] * u || 0]);
        return r;
      }
      function e0(t) {
        return t.length < 3 ? cr(t) : t[0] + hi(t, t0(t));
      }
      n.svg.line.radial = function() {
        var t = od(ud);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function ud(t) {
        for (var r, o = -1, a = t.length, l, u; ++o < a; )
          r = t[o], l = r[0], u = r[1] - ft, r[0] = l * Math.cos(u), r[1] = l * Math.sin(u);
        return t;
      }
      function cd(t) {
        var r = Co, o = Co, a = 0, l = Zo, u = Xo, p = cr, d = p.key, f = p, b = "L", _ = 0.7;
        function k(S) {
          var N = [], Y = [], M = [], L = -1, I = S.length, G, q = ze(r), H = ze(a), lt = r === o ? function() {
            return it;
          } : ze(o), st = a === l ? function() {
            return nt;
          } : ze(l), it, nt;
          function xt() {
            N.push("M", p(t(M), _), b, f(t(Y.reverse()), _), "Z");
          }
          for (; ++L < I; )
            u.call(this, G = S[L], L) ? (Y.push([it = +q.call(this, G, L), nt = +H.call(this, G, L)]), M.push([+lt.call(this, G, L), +st.call(this, G, L)])) : Y.length && (xt(), Y = [], M = []);
          return Y.length && xt(), N.length ? N.join("") : null;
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
          return arguments.length ? (typeof S == "function" ? d = p = S : d = (p = Hs.get(S) || cr).key, f = p.reverse || p, b = p.closed ? "M" : "L", k) : d;
        }, k.tension = function(S) {
          return arguments.length ? (_ = S, k) : _;
        }, k;
      }
      Vs.reverse = Ws, Ws.reverse = Vs, n.svg.area = function() {
        return cd(yt);
      }, n.svg.area.radial = function() {
        var t = cd(ud);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, n.svg.chord = function() {
        var t = xs, r = ks, o = n0, a = nd, l = rd;
        function u(_, k) {
          var S = p(this, t, _, k), N = p(this, r, _, k);
          return "M" + S.p0 + f(S.r, S.p1, S.a1 - S.a0) + (d(S, N) ? b(S.r, S.p1, S.r, S.p0) : b(S.r, S.p1, N.r, N.p0) + f(N.r, N.p1, N.a1 - N.a0) + b(N.r, N.p1, S.r, S.p0)) + "Z";
        }
        function p(_, k, S, N) {
          var Y = k.call(_, S, N), M = o.call(_, Y, N), L = a.call(_, Y, N) - ft, I = l.call(_, Y, N) - ft;
          return {
            r: M,
            a0: L,
            a1: I,
            p0: [M * Math.cos(L), M * Math.sin(L)],
            p1: [M * Math.cos(I), M * Math.sin(I)]
          };
        }
        function d(_, k) {
          return _.a0 == k.a0 && _.a1 == k.a1;
        }
        function f(_, k, S) {
          return "A" + _ + "," + _ + " 0 " + +(S > Ot) + ",1 " + k;
        }
        function b(_, k, S, N) {
          return "Q 0,0 " + N;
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
      function n0(t) {
        return t.radius;
      }
      n.svg.diagonal = function() {
        var t = xs, r = ks, o = dd;
        function a(l, u) {
          var p = t.call(this, l, u), d = r.call(this, l, u), f = (p.y + d.y) / 2, b = [p, {
            x: p.x,
            y: f
          }, {
            x: d.x,
            y: f
          }, d];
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
      function dd(t) {
        return [t.x, t.y];
      }
      n.svg.diagonal.radial = function() {
        var t = n.svg.diagonal(), r = dd, o = t.projection;
        return t.projection = function(a) {
          return arguments.length ? o(r0(r = a)) : r;
        }, t;
      };
      function r0(t) {
        return function() {
          var r = t.apply(this, arguments), o = r[0], a = r[1] - ft;
          return [o * Math.cos(a), o * Math.sin(a)];
        };
      }
      n.svg.symbol = function() {
        var t = a0, r = o0;
        function o(a, l) {
          return (fd.get(t.call(this, a, l)) || pd)(r.call(this, a, l));
        }
        return o.type = function(a) {
          return arguments.length ? (t = ze(a), o) : t;
        }, o.size = function(a) {
          return arguments.length ? (r = ze(a), o) : r;
        }, o;
      };
      function o0() {
        return 64;
      }
      function a0() {
        return "circle";
      }
      function pd(t) {
        var r = Math.sqrt(t / Ot);
        return "M0," + r + "A" + r + "," + r + " 0 1,1 0," + -r + "A" + r + "," + r + " 0 1,1 0," + r + "Z";
      }
      var fd = n.map({
        circle: pd,
        cross: function(t) {
          var r = Math.sqrt(t / 5) / 2;
          return "M" + -3 * r + "," + -r + "H" + -r + "V" + -3 * r + "H" + r + "V" + -r + "H" + 3 * r + "V" + r + "H" + r + "V" + 3 * r + "H" + -r + "V" + r + "H" + -3 * r + "Z";
        },
        diamond: function(t) {
          var r = Math.sqrt(t / (2 * hd)), o = r * hd;
          return "M0," + -r + "L" + o + ",0 0," + r + " " + -o + ",0Z";
        },
        square: function(t) {
          var r = Math.sqrt(t) / 2;
          return "M" + -r + "," + -r + "L" + r + "," + -r + " " + r + "," + r + " " + -r + "," + r + "Z";
        },
        "triangle-down": function(t) {
          var r = Math.sqrt(t / mi), o = r * mi / 2;
          return "M0," + o + "L" + r + "," + -o + " " + -r + "," + -o + "Z";
        },
        "triangle-up": function(t) {
          var r = Math.sqrt(t / mi), o = r * mi / 2;
          return "M0," + -o + "L" + r + "," + o + " " + -r + "," + o + "Z";
        }
      });
      n.svg.symbolTypes = fd.keys();
      var mi = Math.sqrt(3), hd = Math.tan(30 * K);
      at.transition = function(t) {
        for (var r = oo || ++gd, o = Qs(t), a = [], l, u, p = bi || {
          time: Date.now(),
          ease: $m,
          delay: 0,
          duration: 250
        }, d = -1, f = this.length; ++d < f; ) {
          a.push(l = []);
          for (var b = this[d], _ = -1, k = b.length; ++_ < k; )
            (u = b[_]) && yi(u, _, o, r, p), l.push(u);
        }
        return sa(a, o, r);
      }, at.interrupt = function(t) {
        return this.each(t == null ? gi : md(Qs(t)));
      };
      var gi = md(Qs());
      function md(t) {
        return function() {
          var r, o, a;
          (r = this[t]) && (a = r[o = r.active]) && (a.timer.c = null, a.timer.t = NaN, --r.count ? delete r[o] : delete this[t], r.active += 0.5, a.event && a.event.interrupt.call(this, this.__data__, a.index));
        };
      }
      function sa(t, r, o) {
        return ue(t, ln), t.namespace = r, t.id = o, t;
      }
      var ln = [], gd = 0, oo, bi;
      ln.call = at.call, ln.empty = at.empty, ln.node = at.node, ln.size = at.size, n.transition = function(t, r) {
        return t && t.transition ? oo ? t.transition(r) : t : n.selection().transition(t);
      }, n.transition.prototype = ln, ln.select = function(t) {
        var r = this.id, o = this.namespace, a = [], l, u, p;
        t = Ft(t);
        for (var d = -1, f = this.length; ++d < f; ) {
          a.push(l = []);
          for (var b = this[d], _ = -1, k = b.length; ++_ < k; )
            (p = b[_]) && (u = t.call(p, p.__data__, _, d)) ? ("__data__" in p && (u.__data__ = p.__data__), yi(u, _, o, r, p[o][r]), l.push(u)) : l.push(null);
        }
        return sa(a, o, r);
      }, ln.selectAll = function(t) {
        var r = this.id, o = this.namespace, a = [], l, u, p, d, f;
        t = te(t);
        for (var b = -1, _ = this.length; ++b < _; )
          for (var k = this[b], S = -1, N = k.length; ++S < N; )
            if (p = k[S]) {
              f = p[o][r], u = t.call(p, p.__data__, S, b), a.push(l = []);
              for (var Y = -1, M = u.length; ++Y < M; )
                (d = u[Y]) && yi(d, Y, o, r, f), l.push(d);
            }
        return sa(a, o, r);
      }, ln.filter = function(t) {
        var r = [], o, a, l;
        typeof t != "function" && (t = St(t));
        for (var u = 0, p = this.length; u < p; u++) {
          r.push(o = []);
          for (var a = this[u], d = 0, f = a.length; d < f; d++)
            (l = a[d]) && t.call(l, l.__data__, d, u) && o.push(l);
        }
        return sa(r, this.namespace, this.id);
      }, ln.tween = function(t, r) {
        var o = this.id, a = this.namespace;
        return arguments.length < 2 ? this.node()[a][o].tween.get(t) : ke(this, r == null ? function(l) {
          l[a][o].tween.remove(t);
        } : function(l) {
          l[a][o].tween.set(t, r);
        });
      };
      function Xs(t, r, o, a) {
        var l = t.id, u = t.namespace;
        return ke(t, typeof o == "function" ? function(p, d, f) {
          p[u][l].tween.set(r, a(o.call(p, p.__data__, d, f)));
        } : (o = a(o), function(p) {
          p[u][l].tween.set(r, o);
        }));
      }
      ln.attr = function(t, r) {
        if (arguments.length < 2) {
          for (r in t) this.attr(r, t[r]);
          return this;
        }
        var o = t == "transform" ? Tc : ro, a = n.ns.qualify(t);
        function l() {
          this.removeAttribute(a);
        }
        function u() {
          this.removeAttributeNS(a.space, a.local);
        }
        function p(f) {
          return f == null ? l : (f += "", function() {
            var b = this.getAttribute(a), _;
            return b !== f && (_ = o(b, f), function(k) {
              this.setAttribute(a, _(k));
            });
          });
        }
        function d(f) {
          return f == null ? u : (f += "", function() {
            var b = this.getAttributeNS(a.space, a.local), _;
            return b !== f && (_ = o(b, f), function(k) {
              this.setAttributeNS(a.space, a.local, _(k));
            });
          });
        }
        return Xs(this, "attr." + t, r, a.local ? d : p);
      }, ln.attrTween = function(t, r) {
        var o = n.ns.qualify(t);
        function a(u, p) {
          var d = r.call(this, u, p, this.getAttribute(o));
          return d && function(f) {
            this.setAttribute(o, d(f));
          };
        }
        function l(u, p) {
          var d = r.call(this, u, p, this.getAttributeNS(o.space, o.local));
          return d && function(f) {
            this.setAttributeNS(o.space, o.local, d(f));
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
            var d = m(this).getComputedStyle(this, null).getPropertyValue(t), f;
            return d !== p && (f = ro(d, p), function(b) {
              this.style.setProperty(t, f(b), o);
            });
          });
        }
        return Xs(this, "style." + t, r, u);
      }, ln.styleTween = function(t, r, o) {
        arguments.length < 3 && (o = "");
        function a(l, u) {
          var p = r.call(this, l, u, m(this).getComputedStyle(this, null).getPropertyValue(t));
          return p && function(d) {
            this.style.setProperty(t, p(d), o);
          };
        }
        return this.tween("style." + t, a);
      }, ln.text = function(t) {
        return Xs(this, "text", t, i0);
      };
      function i0(t) {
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
        return arguments.length < 1 ? this.node()[o][r].ease : (typeof t != "function" && (t = n.ease.apply(n, arguments)), ke(this, function(a) {
          a[o][r].ease = t;
        }));
      }, ln.delay = function(t) {
        var r = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][r].delay : ke(this, typeof t == "function" ? function(a, l, u) {
          a[o][r].delay = +t.call(a, a.__data__, l, u);
        } : (t = +t, function(a) {
          a[o][r].delay = t;
        }));
      }, ln.duration = function(t) {
        var r = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][r].duration : ke(this, typeof t == "function" ? function(a, l, u) {
          a[o][r].duration = Math.max(1, t.call(a, a.__data__, l, u));
        } : (t = Math.max(1, t), function(a) {
          a[o][r].duration = t;
        }));
      }, ln.each = function(t, r) {
        var o = this.id, a = this.namespace;
        if (arguments.length < 2) {
          var l = bi, u = oo;
          try {
            oo = o, ke(this, function(p, d, f) {
              bi = p[a][o], t.call(p, p.__data__, d, f);
            });
          } finally {
            bi = l, oo = u;
          }
        } else
          ke(this, function(p) {
            var d = p[a][o];
            (d.event || (d.event = n.dispatch("start", "end", "interrupt"))).on(t, r);
          });
        return this;
      }, ln.transition = function() {
        for (var t = this.id, r = ++gd, o = this.namespace, a = [], l, u, p, d, f = 0, b = this.length; f < b; f++) {
          a.push(l = []);
          for (var u = this[f], _ = 0, k = u.length; _ < k; _++)
            (p = u[_]) && (d = p[o][t], yi(p, _, o, r, {
              time: d.time,
              ease: d.ease,
              delay: d.delay + d.duration,
              duration: d.duration
            })), l.push(p);
        }
        return sa(a, o, r);
      };
      function Qs(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function yi(t, r, o, a, l) {
        var u = t[o] || (t[o] = {
          active: 0,
          count: 0
        }), p = u[a], d, f, b, _, k;
        function S(M) {
          var L = p.delay;
          if (f.t = L + d, L <= M) return N(M - L);
          f.c = N;
        }
        function N(M) {
          var L = u.active, I = u[L];
          I && (I.timer.c = null, I.timer.t = NaN, --u.count, delete u[L], I.event && I.event.interrupt.call(t, t.__data__, I.index));
          for (var G in u)
            if (+G < a) {
              var q = u[G];
              q.timer.c = null, q.timer.t = NaN, --u.count, delete u[G];
            }
          f.c = Y, Na(function() {
            return f.c && Y(M || 1) && (f.c = null, f.t = NaN), 1;
          }, 0, d), u.active = a, p.event && p.event.start.call(t, t.__data__, r), k = [], p.tween.forEach(function(H, lt) {
            (lt = lt.call(t, t.__data__, r)) && k.push(lt);
          }), _ = p.ease, b = p.duration;
        }
        function Y(M) {
          for (var L = M / b, I = _(L), G = k.length; G > 0; )
            k[--G].call(t, I);
          if (L >= 1)
            return p.event && p.event.end.call(t, t.__data__, r), --u.count ? delete u[a] : delete t[o], 1;
        }
        p || (d = l.time, f = Na(S, 0, d), p = u[a] = {
          tween: new ct(),
          time: d,
          timer: f,
          delay: l.delay,
          duration: l.duration,
          ease: l.ease,
          index: r
        }, l = null, ++u.count);
      }
      n.svg.axis = function() {
        var t = n.scale.linear(), r = bd, o = 6, a = 6, l = 3, u = [10], p = null, d;
        function f(b) {
          b.each(function() {
            var _ = n.select(this), k = this.__chart__ || t, S = this.__chart__ = t.copy(), N = p ?? (S.ticks ? S.ticks.apply(S, u) : S.domain()), Y = d ?? (S.tickFormat ? S.tickFormat.apply(S, u) : yt), M = _.selectAll(".tick").data(N, S), L = M.enter().insert("g", ".domain").attr("class", "tick").style("opacity", et), I = n.transition(M.exit()).style("opacity", et).remove(), G = n.transition(M.order()).style("opacity", 1), q = Math.max(o, 0) + l, H, lt = si(S), st = _.selectAll(".domain").data([0]), it = (st.enter().append("path").attr("class", "domain"), n.transition(st));
            L.append("line"), L.append("text");
            var nt = L.select("line"), xt = G.select("line"), Ct = M.select("text").text(Y), Wt = L.select("text"), Nt = G.select("text"), zt = r === "top" || r === "left" ? -1 : 1, ht, kt, Tt, mt;
            if (r === "bottom" || r === "top" ? (H = l0, ht = "x", Tt = "y", kt = "x2", mt = "y2", Ct.attr("dy", zt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), it.attr("d", "M" + lt[0] + "," + zt * a + "V0H" + lt[1] + "V" + zt * a)) : (H = u0, ht = "y", Tt = "x", kt = "y2", mt = "x2", Ct.attr("dy", ".32em").style("text-anchor", zt < 0 ? "end" : "start"), it.attr("d", "M" + zt * a + "," + lt[0] + "H0V" + lt[1] + "H" + zt * a)), nt.attr(mt, zt * o), Wt.attr(Tt, zt * q), xt.attr(kt, 0).attr(mt, zt * o), Nt.attr(ht, 0).attr(Tt, zt * q), S.rangeBand) {
              var Dt = S, Xt = Dt.rangeBand() / 2;
              k = S = function(fe) {
                return Dt(fe) + Xt;
              };
            } else k.rangeBand ? k = S : I.call(H, S, k);
            L.call(H, k, S), G.call(H, S, S);
          });
        }
        return f.scale = function(b) {
          return arguments.length ? (t = b, f) : t;
        }, f.orient = function(b) {
          return arguments.length ? (r = b in s0 ? b + "" : bd, f) : r;
        }, f.ticks = function() {
          return arguments.length ? (u = s(arguments), f) : u;
        }, f.tickValues = function(b) {
          return arguments.length ? (p = b, f) : p;
        }, f.tickFormat = function(b) {
          return arguments.length ? (d = b, f) : d;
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
      var bd = "bottom", s0 = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function l0(t, r, o) {
        t.attr("transform", function(a) {
          var l = r(a);
          return "translate(" + (isFinite(l) ? l : o(a)) + ",0)";
        });
      }
      function u0(t, r, o) {
        t.attr("transform", function(a) {
          var l = r(a);
          return "translate(0," + (isFinite(l) ? l : o(a)) + ")";
        });
      }
      n.svg.brush = function() {
        var t = $e(_, "brushstart", "brush", "brushend"), r = null, o = null, a = [0, 0], l = [0, 0], u, p, d = !0, f = !0, b = Js[0];
        function _(M) {
          M.each(function() {
            var L = n.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", Y).on("touchstart.brush", Y), I = L.selectAll(".background").data([0]);
            I.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), L.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var G = L.selectAll(".resize").data(b, yt);
            G.exit().remove(), G.enter().append("g").attr("class", function(st) {
              return "resize " + st;
            }).style("cursor", function(st) {
              return c0[st];
            }).append("rect").attr("x", function(st) {
              return /[ew]$/.test(st) ? -3 : null;
            }).attr("y", function(st) {
              return /^[ns]/.test(st) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), G.style("display", _.empty() ? "none" : null);
            var q = n.transition(L), H = n.transition(I), lt;
            r && (lt = si(r), H.attr("x", lt[0]).attr("width", lt[1] - lt[0]), S(q)), o && (lt = si(o), H.attr("y", lt[0]).attr("height", lt[1] - lt[0]), N(q)), k(q);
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
              var q = ii(a, I.x), H = ii(l, I.y);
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
        function N(M) {
          M.select(".extent").attr("y", l[0]), M.selectAll(".extent,.e>rect,.w>rect").attr("height", l[1] - l[0]);
        }
        function Y() {
          var M = this, L = n.select(n.event.target), I = t.of(M, arguments), G = n.select(M), q = L.datum(), H = !/^(n|s)$/.test(q) && r, lt = !/^(e|w)$/.test(q) && o, st = L.classed("extent"), it = ie(M), nt, xt = n.mouse(M), Ct, Wt = n.select(m(M)).on("keydown.brush", ht).on("keyup.brush", kt);
          if (n.event.changedTouches ? Wt.on("touchmove.brush", Tt).on("touchend.brush", Dt) : Wt.on("mousemove.brush", Tt).on("mouseup.brush", Dt), G.interrupt().selectAll("*").interrupt(), st)
            xt[0] = a[0] - xt[0], xt[1] = l[0] - xt[1];
          else if (q) {
            var Nt = +/w$/.test(q), zt = +/^n/.test(q);
            Ct = [a[1 - Nt] - xt[0], l[1 - zt] - xt[1]], xt[0] = a[Nt], xt[1] = l[zt];
          } else n.event.altKey && (nt = xt.slice());
          G.style("pointer-events", "none").selectAll(".resize").style("display", null), n.select("body").style("cursor", L.style("cursor")), I({
            type: "brushstart"
          }), Tt();
          function ht() {
            n.event.keyCode == 32 && (st || (nt = null, xt[0] -= a[1], xt[1] -= l[1], st = 2), he());
          }
          function kt() {
            n.event.keyCode == 32 && st == 2 && (xt[0] += a[1], xt[1] += l[1], st = 0, he());
          }
          function Tt() {
            var Xt = n.mouse(M), fe = !1;
            Ct && (Xt[0] += Ct[0], Xt[1] += Ct[1]), st || (n.event.altKey ? (nt || (nt = [(a[0] + a[1]) / 2, (l[0] + l[1]) / 2]), xt[0] = a[+(Xt[0] < nt[0])], xt[1] = l[+(Xt[1] < nt[1])]) : nt = null), H && mt(Xt, r, 0) && (S(G), fe = !0), lt && mt(Xt, o, 1) && (N(G), fe = !0), fe && (k(G), I({
              type: "brush",
              mode: st ? "move" : "resize"
            }));
          }
          function mt(Xt, fe, ve) {
            var Pe = si(fe), Be = Pe[0], Rn = Pe[1], Fn = xt[ve], Tn = ve ? l : a, Un = Tn[1] - Tn[0], En, Bn;
            if (st && (Be -= Fn, Rn -= Un + Fn), En = (ve ? f : d) ? Math.max(Be, Math.min(Rn, Xt[ve])) : Xt[ve], st ? Bn = (En += Fn) + Un : (nt && (Fn = Math.max(Be, Math.min(Rn, 2 * nt[ve] - En))), Fn < En ? (Bn = En, En = Fn) : Bn = Fn), Tn[0] != En || Tn[1] != Bn)
              return ve ? p = null : u = null, Tn[0] = En, Tn[1] = Bn, !0;
          }
          function Dt() {
            Tt(), G.style("pointer-events", "all").selectAll(".resize").style("display", _.empty() ? "none" : null), n.select("body").style("cursor", null), Wt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), it(), I({
              type: "brushend"
            });
          }
        }
        return _.x = function(M) {
          return arguments.length ? (r = M, b = Js[!r << 1 | !o], _) : r;
        }, _.y = function(M) {
          return arguments.length ? (o = M, b = Js[!r << 1 | !o], _) : o;
        }, _.clamp = function(M) {
          return arguments.length ? (r && o ? (d = !!M[0], f = !!M[1]) : r ? d = !!M : o && (f = !!M), _) : r && o ? [d, f] : r ? d : o ? f : null;
        }, _.extent = function(M) {
          var L, I, G, q, H;
          return arguments.length ? (r && (L = M[0], I = M[1], o && (L = L[0], I = I[0]), u = [L, I], r.invert && (L = r(L), I = r(I)), I < L && (H = L, L = I, I = H), (L != a[0] || I != a[1]) && (a = [L, I])), o && (G = M[0], q = M[1], r && (G = G[1], q = q[1]), p = [G, q], o.invert && (G = o(G), q = o(q)), q < G && (H = G, G = q, q = H), (G != l[0] || q != l[1]) && (l = [G, q])), _) : (r && (u ? (L = u[0], I = u[1]) : (L = a[0], I = a[1], r.invert && (L = r.invert(L), I = r.invert(I)), I < L && (H = L, L = I, I = H))), o && (p ? (G = p[0], q = p[1]) : (G = l[0], q = l[1], o.invert && (G = o.invert(G), q = o.invert(q)), q < G && (H = G, G = q, q = H))), r && o ? [[L, G], [I, q]] : r ? [L, I] : o && [G, q]);
        }, _.clear = function() {
          return _.empty() || (a = [0, 0], l = [0, 0], u = p = null), _;
        }, _.empty = function() {
          return !!r && a[0] == a[1] || !!o && l[0] == l[1];
        }, n.rebind(_, t, "on");
      };
      var c0 = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, Js = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Zs = Jt.format = Ou.timeFormat, yd = Zs.utc, _d = yd("%Y-%m-%dT%H:%M:%S.%LZ");
      Zs.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? tl : _d;
      function tl(t) {
        return t.toISOString();
      }
      tl.parse = function(t) {
        var r = new Date(t);
        return isNaN(r) ? null : r;
      }, tl.toString = _d.toString, Jt.second = Xr(function(t) {
        return new kn(Math.floor(t / 1e3) * 1e3);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Jt.seconds = Jt.second.range, Jt.seconds.utc = Jt.second.utc.range, Jt.minute = Xr(function(t) {
        return new kn(Math.floor(t / 6e4) * 6e4);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Jt.minutes = Jt.minute.range, Jt.minutes.utc = Jt.minute.utc.range, Jt.hour = Xr(function(t) {
        var r = t.getTimezoneOffset() / 60;
        return new kn((Math.floor(t / 36e5 - r) + r) * 36e5);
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
      function el(t, r, o) {
        function a(u) {
          return t(u);
        }
        a.invert = function(u) {
          return ao(t.invert(u));
        }, a.domain = function(u) {
          return arguments.length ? (t.domain(u), a) : t.domain().map(ao);
        };
        function l(u, p) {
          var d = u[1] - u[0], f = d / p, b = n.bisect(_i, f);
          return b == _i.length ? [r.year, Po(u.map(function(_) {
            return _ / 31536e6;
          }), p)[2]] : b ? r[f / _i[b - 1] < _i[b] / f ? b - 1 : b] : [p0, Po(u, p)[2]];
        }
        return a.nice = function(u, p) {
          var d = a.domain(), f = Lo(d), b = u == null ? l(f, 10) : typeof u == "number" && l(f, u);
          b && (u = b[0], p = b[1]);
          function _(k) {
            return !isNaN(k) && !u.range(k, ao(+k + 1), p).length;
          }
          return a.domain(li(d, p > 1 ? {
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
          var d = Lo(a.domain()), f = u == null ? l(d, 10) : typeof u == "number" ? l(d, u) : !u.range && [{
            range: u
          }, p];
          return f && (u = f[0], p = f[1]), u.range(d[0], ao(+d[1] + 1), p < 1 ? 1 : p);
        }, a.tickFormat = function() {
          return o;
        }, a.copy = function() {
          return el(t.copy(), r, o);
        }, js(a, t);
      }
      function ao(t) {
        return new Date(t);
      }
      var _i = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], nl = [[Jt.second, 1], [Jt.second, 5], [Jt.second, 15], [Jt.second, 30], [Jt.minute, 1], [Jt.minute, 5], [Jt.minute, 15], [Jt.minute, 30], [Jt.hour, 1], [Jt.hour, 3], [Jt.hour, 6], [Jt.hour, 12], [Jt.day, 1], [Jt.day, 2], [Jt.week, 1], [Jt.month, 1], [Jt.month, 3], [Jt.year, 1]], d0 = Zs.multi([[".%L", function(t) {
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
      }], ["%Y", Xo]]), p0 = {
        range: function(t, r, o) {
          return n.range(Math.ceil(t / o) * o, +r, o).map(ao);
        },
        floor: yt,
        ceil: yt
      };
      nl.year = Jt.year, Jt.scale = function() {
        return el(n.scale.linear(), nl, d0);
      };
      var vd = nl.map(function(t) {
        return [t[0].utc, t[1]];
      }), f0 = yd.multi([[".%L", function(t) {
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
      }], ["%Y", Xo]]);
      vd.year = Jt.year.utc, Jt.scale.utc = function() {
        return el(n.scale.linear(), vd, f0);
      }, n.text = us(function(t) {
        return t.responseText;
      }), n.json = function(t, r) {
        return Ra(t, "application/json", h0, r);
      };
      function h0(t) {
        return JSON.parse(t.responseText);
      }
      n.html = function(t, r) {
        return Ra(t, "text/html", m0, r);
      };
      function m0(t) {
        var r = c.createRange();
        return r.selectNode(c.body), r.createContextualFragment(t.responseText);
      }
      n.xml = us(function(t) {
        return t.responseXML;
      }), e.exports ? e.exports = n : this.d3 = n;
    }).call(globalThis);
  })(yl)), yl.exports;
}
var _3 = y3();
const gn = /* @__PURE__ */ b3(_3), v3 = { id: "card_inventorygraph" }, w3 = { class: "card-title text-capitalize fs-5 me-auto" }, x3 = { class: "table table-sm table-borderless" }, k3 = {
  role: "gridcell",
  "aria-describedby": "grid_graph"
}, E3 = {
  __name: "InventoryGraphCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const n = Gy(gn), { t: i } = wn({
      useScope: "global",
      inheritLocale: !0
    }), s = Nn(), c = e, h = _e(null);
    let m = null;
    const y = jt(() => {
      var B;
      return ((B = c.widget[1]) == null ? void 0 : B.collapsed) ?? !1;
    }), v = () => {
      var B;
      (B = c.widget) != null && B[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: c.widget[0], state: !y.value }
        })
      );
    }, E = jt(() => {
      var B;
      return ((B = s.operationplan) == null ? void 0 : B.inventoryreport) || [];
    }), C = jt(() => E.value.length > 0), A = jt(() => window.url_prefix || "");
    function x() {
      var xe;
      if (!h.value || (gn.select(h.value).select("svg").remove(), !C.value)) return;
      const B = E.value, R = { top: 10, right: 10, bottom: 30, left: 40 }, V = h.value.getBoundingClientRect(), O = Math.max((V.width || 600) - R.left - R.right, 0), D = (V.height || 400) - R.top - R.bottom, Q = [];
      let X = 0;
      for (const Et of B)
        Q.push(Et[0]), X = Math.max(Et[0].length, X);
      const ct = gn.scale.ordinal().domain(Q).rangeRoundBands([0, O], 0), gt = ct.rangeBand();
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
        const de = Et.slice(4), qt = Math.min(...de), he = Math.max(...de);
        qt < Rt && (Rt = qt), he > J && (J = he);
      }
      const Pt = gn.scale.linear().domain([Rt, J]).rangeRound([D, 0]), Ut = Pt(0), ee = gn.select(h.value).append("svg").attr("class", "graphcell").attr("width", O + R.left + R.right).attr("height", D + R.top + R.bottom).append("g").attr("transform", `translate(${R.left},${R.top})`);
      ee.selectAll("g").data(vt).enter().append("g").attr("transform", (Et) => `translate(${ct(Et.bucket)},0)`).each(function(Et) {
        const de = gn.select(this);
        if (Et.produced_total > 0) {
          const qt = Pt(Et.produced_total), he = Pt(Et.produced_confirmed);
          Et.produced_confirmed > 0 && de.append("rect").attr("width", gt / 2).attr("height", Ut - he).attr("x", gt / 2).attr("y", he).style("fill", "var(--frepple-color-produced-confirmed, #113C5E)"), Et.produced_proposed > 0 && de.append("rect").attr("width", gt / 2).attr("height", he - qt).attr("x", gt / 2).attr("y", qt).style("fill", "var(--frepple-color-produced, #2B95EC)");
        }
        if (Et.consumed_total > 0) {
          const qt = Pt(Et.consumed_total), he = Pt(Et.consumed_confirmed);
          Et.consumed_confirmed > 0 && de.append("rect").attr("width", gt / 2).attr("height", Ut - he).attr("y", he).style("fill", "var(--frepple-color-consumed-confirmed, #7B5E08)"), Et.consumed_proposed > 0 && de.append("rect").attr("width", gt / 2).attr("height", he - qt).attr("y", qt).style("fill", "var(--frepple-color-consumed, #F6BD0F)");
        }
        de.append("rect").attr("height", D).attr("width", gt).attr("fill-opacity", (qt) => qt.startinv >= 0 && (qt.startinv >= qt.safetystock || qt.safetystock === 0) ? 0 : 0.2).attr("fill", (qt) => {
          let he;
          if (qt.startinv < 0)
            he = 0;
          else {
            if (qt.startinv >= qt.safetystock || qt.safetystock === 0)
              return null;
            he = Math.round(qt.startinv / qt.safetystock * 165);
          }
          const Re = `gradient_${he}`;
          if (gn.select(`#${Re}`).empty()) {
            const Le = gn.select("#gradients").append("linearGradient").attr("id", Re).attr("x1", 0).attr("x2", 0).attr("y1", 0).attr("y2", 1);
            Le.append("stop").attr("offset", "0%").attr("stop-color", `rgb(255,${he},0)`).attr("stop-opacity", 0), Le.append("stop").attr("offset", "40%").attr("stop-color", `rgb(255,${he},0)`).attr("stop-opacity", 1), Le.append("stop").attr("offset", "60%").attr("stop-color", `rgb(255,${he},0)`).attr("stop-opacity", 1), Le.append("stop").attr("offset", "100%").attr("stop-color", `rgb(255,${he},0)`).attr("stop-opacity", 0);
          }
          return `url(#${Re})`;
        }).on("click", (qt) => {
          gn.event.defaultPrevented || qt.produced_total === 0 && qt.consumed_total === 0 || (n.hideTooltip(gn.event), window.location = `${A.value}/data/input/operationplanmaterial/buffer/${_n(qt.buffer)}/?noautofilter&flowdate__gte=${qt.startdate}&flowdate__lt=${qt.enddate}`, gn.event.stopPropagation());
        }).on("mouseenter", (qt) => {
          const he = `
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
          n.showTooltip(he, gn.event);
        }).on("mouseleave", () => {
          n.hideTooltip(gn.event);
        }).on("mousemove", () => {
          n.moveTooltip(gn.event);
        });
      });
      const ne = gn.svg.axis().scale(Pt).orient("left").tickFormat(gn.format("s"));
      ee.append("g").attr("class", "y axis").call(ne), Rt < 0 && J > 0 && ee.append("line").attr("x1", 0).attr("x2", O).attr("y1", Pt(0)).attr("y2", Pt(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
      const pt = gn.svg.line().x((Et) => ct(Et.bucket) + gt / 2).y((Et) => Pt(Et.startinv));
      ee.append("path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", pt(vt));
      const be = gn.svg.line().x((Et) => ct(Et.bucket) + gt / 2).y((Et) => Pt(Et.safetystock));
      ee.append("path").attr("class", "graphline").attr("stroke", "var(--frepple-color-safetystock, #FF0000)").attr("d", be(vt));
      const yt = Math.ceil(B.length / O * X * 10), Mt = [];
      for (let Et = 0; Et < B.length; Et++)
        Et % yt === 0 && Mt.push(B[Et][0]);
      const re = gn.svg.axis().scale(ct).tickValues(Mt).orient("bottom");
      ee.append("g").attr("class", "x axis").attr("transform", `translate(0,${D})`).call(re);
    }
    const F = Tl(x, 150);
    return Kn(
      () => {
        var B;
        return [(B = s.operationplan) == null ? void 0 : B.reference, E.value.length];
      },
      async () => {
        await po(), x();
      }
    ), _o(async () => {
      if (h.value) {
        const B = document.getElementById("widget_inventorygraph");
        B && (m = new ResizeObserver((R) => {
          const { width: V, height: O } = R[0].contentRect;
          V > 0 && O > 0 && F();
        }), m.observe(B)), await po(), x();
      }
    }), Bp(() => {
      m && m.disconnect();
    }), (B, R) => (T(), P("div", v3, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: v,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_inventorygraph",
        "aria-expanded": "false",
        "aria-controls": "widget_inventorygraph"
      }, [
        g("h5", w3, j(w(i)("inventory")), 1),
        R[0] || (R[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_inventorygraph",
        class: Se(["card-body collapse overflow-hidden", { show: !y.value }])
      }, [
        g("table", x3, [
          g("tbody", null, [
            g("tr", null, [
              g("td", k3, [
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
}, S3 = { class: "card-title text-capitalize fs-5 me-auto" }, C3 = {
  id: "inventory_table",
  class: "table-responsive"
}, O3 = { class: "table table-sm table-hover table-borderless" }, D3 = ["id"], M3 = { class: "text-nowrap" }, R3 = { class: "text-center" }, T3 = {
  key: 0,
  class: "text-capitalize"
}, L3 = {
  key: 1,
  class: "text-capitalize"
}, P3 = { style: { position: "sticky", left: "0px", background: "var(--bs-card-bg)" } }, A3 = { class: "text-capitalize text-nowrap" }, N3 = {
  __name: "InventoryDataCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = wn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = jt(() => i.operationplan || {}), c = jt(() => s.value.inventoryreport || []), h = [
      n("start inventory"),
      n("safety stock"),
      n("total consumed"),
      n("consumed proposed"),
      n("consumed confirmed"),
      n("total produced"),
      n("produced proposed"),
      n("produced confirmed"),
      n("end inventory")
    ], m = e, y = jt(() => {
      var A;
      return ((A = m.widget[1]) == null ? void 0 : A.collapsed) ?? !1;
    }), v = () => {
      var A;
      (A = m.widget) != null && A[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: m.widget[0], state: !y.value }
        })
      );
    }, E = jt(() => (c.value || []).map((A) => {
      const x = Array.isArray(A) ? A.slice(4).map((X) => X ?? "") : [], F = x[0] ?? 0, B = x[1] ?? 0;
      let R = !1;
      (F < B || F < 0) && (R = !0);
      let V = !1, O = null;
      R ? (O = 0, V = !0) : x[0] >= x[1] || x[1] === 0 ? V = !1 : (O = Math.round(x[0] / x[1] * 165), V = !0);
      const D = V ? `background: linear-gradient(white 0%, rgba(255,${O},0,0.2) 40%, rgba(255,${O},0,0.2) 60%, white 100%);` : "background: var(--bs-card-bg);", Q = `${A[1] ? A[1] : ""} - ${A[2] ? A[2] : ""}`;
      return {
        label: A[0] || "",
        italic: !!A[3],
        title: Q,
        values: x,
        style: D,
        isRed: R
      };
    }));
    function C(A, x) {
      if (A === "" || A === null || A === void 0) return "";
      const F = Number(A);
      return x !== 0 && x !== 8 && F === 0 ? "" : Je(F);
    }
    return (A, x) => {
      const F = xa("tooltip");
      return T(), P("div", null, [
        g("div", {
          class: "card-header d-flex align-items-center",
          onClick: v,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_inventorydata",
          "aria-expanded": "false",
          "aria-controls": "widget_inventorydata"
        }, [
          g("h5", S3, j(w(n)("inventory")), 1),
          x[0] || (x[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        g("div", {
          class: Se(["card-body collapse", y.value ? "" : "show"]),
          id: "widget_inventorydata"
        }, [
          g("div", C3, [
            g("table", O3, [
              g("colgroup", null, [
                x[1] || (x[1] = g("col", null, null, -1)),
                (T(!0), P(ge, null, Me(E.value, (B, R) => (T(), P("col", {
                  key: R,
                  id: `col${R}`,
                  style: _r(B.style)
                }, null, 12, D3))), 128))
              ]),
              g("thead", M3, [
                g("tr", R3, [
                  x[2] || (x[2] = g("td", { style: { position: "sticky", left: "0px", background: "var(--bs-card-bg)" } }, null, -1)),
                  (T(!0), P(ge, null, Me(E.value, (B, R) => Oe((T(), P("td", {
                    key: R,
                    "data-bs-placement": "top",
                    style: { background: "var(--bs-card-bg)" }
                  }, [
                    B.italic ? (T(), P("span", T3, j(B.label), 1)) : (T(), P("b", L3, j(B.label), 1))
                  ])), [
                    [F, B.title]
                  ])), 128))
                ])
              ]),
              g("tbody", null, [
                (T(), P(ge, null, Me(h, (B, R) => g("tr", { key: R }, [
                  g("td", P3, [
                    g("span", A3, j(B), 1)
                  ]),
                  (T(!0), P(ge, null, Me(E.value, (V, O) => {
                    var D;
                    return T(), P("td", {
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
}, $3 = { class: "card-title text-capitalize fs-5 me-auto" }, I3 = { class: "table table-sm table-hover table-borderless" }, F3 = { class: "text-capitalize" }, q3 = { class: "text-capitalize" }, z3 = { class: "text-capitalize" }, j3 = { key: 0 }, U3 = { colspan: "3" }, B3 = { colspan: "3" }, H3 = {
  __name: "ProblemsCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = wn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = e, c = jt(() => {
      var x;
      return ((x = s.widget[1]) == null ? void 0 : x.collapsed) ?? !1;
    }), h = () => {
      var x;
      (x = s.widget) != null && x[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !c.value }
        })
      );
    }, m = jt(() => {
      var x;
      return ((x = i.operationplan) == null ? void 0 : x.problems) || [];
    }), y = jt(() => m.value.length > 0), v = jt(() => {
      var x;
      return ((x = i.operationplan) == null ? void 0 : x.info) || "";
    }), E = jt(() => v.value ? v.value.split(`
`).filter((x) => x.trim() !== "") : []), C = jt(() => E.value.length > 0), A = jt(() => y.value || C.value);
    return (x, F) => (T(), P("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_problems",
        "aria-expanded": "false",
        "aria-controls": "widget_problems"
      }, [
        g("h5", $3, j(w(n)("problems")), 1),
        F[0] || (F[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_problems",
        class: Se(["card-body collapse", { show: !c.value }])
      }, [
        g("table", I3, [
          g("thead", null, [
            g("tr", null, [
              g("td", null, [
                g("b", F3, j(w(n)("name")), 1)
              ]),
              g("td", null, [
                g("b", q3, j(w(n)("start")), 1)
              ]),
              g("td", null, [
                g("b", z3, j(w(n)("end")), 1)
              ])
            ])
          ]),
          g("tbody", null, [
            A.value ? ut("", !0) : (T(), P("tr", j3, [
              g("td", U3, j(w(n)("no problems")), 1)
            ])),
            (T(!0), P(ge, null, Me(m.value, (B, R) => (T(), P("tr", {
              key: `problem-${R}`
            }, [
              g("td", null, j(B.description), 1),
              g("td", null, j(B.start), 1),
              g("td", null, j(B.end), 1)
            ]))), 128)),
            (T(!0), P(ge, null, Me(E.value, (B, R) => (T(), P("tr", {
              key: `info-${R}`
            }, [
              g("td", B3, j(B), 1)
            ]))), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, V3 = { class: "card-title text-capitalize fs-5 me-auto" }, W3 = { class: "table table-sm table-hover table-borderless" }, Y3 = { class: "text-capitalize" }, G3 = { key: 0 }, K3 = { class: "text-capitalize" }, X3 = { key: 0 }, Q3 = ["colspan"], J3 = { key: 0 }, Z3 = ["href"], t2 = {
  key: 1,
  style: { "white-space": "nowrap" }
}, e2 = { class: "dropdown d-inline-flex align-items-center" }, n2 = {
  class: "form-control w-auto dropdown-toggle",
  "data-bs-toggle": "dropdown",
  type: "button",
  style: { "min-width": "150px" }
}, r2 = { class: "dropdown-menu" }, o2 = ["onClick"], a2 = ["onClick"], i2 = ["href"], s2 = { key: 2 }, l2 = {
  __name: "ResourcesCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = wn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = e, c = jt(() => {
      var B;
      return ((B = s.widget[1]) == null ? void 0 : B.collapsed) ?? !1;
    }), h = () => {
      var B;
      (B = s.widget) != null && B[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !c.value }
        })
      );
    }, m = jt(() => i.selectedOperationplans.length > 1), y = jt(() => i.multiSelectLoadplans), v = jt(() => {
      var B;
      if (m.value && i.selectedOperationplans.length > 0) {
        const R = /* @__PURE__ */ new Map();
        return i.selectedOperationplans.forEach((V) => {
          var Q;
          const O = typeof V == "string" ? V : V.reference || V.operationplan__reference, D = ((Q = y.value) == null ? void 0 : Q[O]) || V.loadplans;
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
    function A(B, R) {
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
        x(V, R);
    }
    function x(B, R) {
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
    return (B, R) => (T(), P("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_resources",
        "aria-expanded": "false",
        "aria-controls": "widget_resources"
      }, [
        g("h5", V3, j(w(n)("resource")), 1),
        R[2] || (R[2] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_resources",
        class: Se(["card-body collapse", { show: !c.value }])
      }, [
        g("table", W3, [
          g("thead", null, [
            g("tr", null, [
              g("td", null, [
                g("b", Y3, j(w(n)("name")), 1)
              ]),
              m.value ? ut("", !0) : (T(), P("td", G3, [
                g("b", K3, j(w(n)("quantity")), 1)
              ]))
            ])
          ]),
          g("tbody", null, [
            E.value ? ut("", !0) : (T(), P("tr", X3, [
              g("td", {
                colspan: m.value ? 1 : 2
              }, j(w(n)("no resources")), 9, Q3)
            ])),
            (T(!0), P(ge, null, Me(v.value, (V, O) => {
              var D, Q, X, ct, gt;
              return T(), P("tr", { key: O }, [
                !V.alternates || V.alternates.length === 0 ? (T(), P("td", J3, [
                  Bt(j((D = V.resource) == null ? void 0 : D.name) + " ", 1),
                  g("a", {
                    href: `${C.value}/detail/input/resource/${w(_n)((Q = V.resource) == null ? void 0 : Q.name)}/`,
                    onClick: R[0] || (R[0] = Ee(() => {
                    }, ["stop"]))
                  }, [...R[3] || (R[3] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, Z3)
                ])) : (T(), P("td", t2, [
                  g("div", e2, [
                    g("button", n2, j((X = V.resource) == null ? void 0 : X.name), 1),
                    g("ul", r2, [
                      g("li", null, [
                        g("a", {
                          role: "menuitem",
                          class: "dropdown-item text-capitalize",
                          onClick: Ee((J) => {
                            var Rt;
                            return A(
                              V,
                              (Rt = V.resource) == null ? void 0 : Rt.name
                            );
                          }, ["prevent"])
                        }, j((ct = V.resource) == null ? void 0 : ct.name), 9, o2)
                      ]),
                      (T(!0), P(ge, null, Me(V.alternates, (J, Rt) => (T(), P("li", { key: Rt }, [
                        g("a", {
                          role: "menuitem",
                          class: "dropdown-item text-capitalize",
                          onClick: Ee((vt) => A(V, J.name), ["prevent"])
                        }, j(J.name), 9, a2)
                      ]))), 128))
                    ]),
                    g("a", {
                      href: `${C.value}/detail/input/resource/${w(_n)((gt = V.resource) == null ? void 0 : gt.name)}/`,
                      onClick: R[1] || (R[1] = Ee(() => {
                      }, ["stop"]))
                    }, [...R[4] || (R[4] = [
                      g("span", { class: "fa fa-caret-right ps-1" }, null, -1)
                    ])], 8, i2)
                  ])
                ])),
                m.value ? ut("", !0) : (T(), P("td", s2, j(w(Je)(V.quantity || 0)), 1))
              ]);
            }), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, u2 = { class: "card-title text-capitalize fs-5 me-auto" }, c2 = {
  class: "table table-sm table-hover table-borderless",
  style: { "table-layout": "auto", width: "100%" }
}, d2 = { key: 0 }, p2 = { style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" } }, f2 = { class: "text-capitalize" }, h2 = { class: "w-auto text-center px-3" }, m2 = { class: "text-capitalize text-center" }, g2 = { class: "w-auto text-center px-3" }, b2 = { class: "text-capitalize text-center" }, y2 = { class: "w-auto text-center px-3" }, _2 = { class: "text-capitalize text-center" }, v2 = { class: "w-auto text-center px-3" }, w2 = { class: "text-capitalize text-center" }, x2 = { key: 1 }, k2 = { style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" } }, E2 = { class: "text-capitalize" }, S2 = { class: "w-auto text-center px-3" }, C2 = { class: "text-capitalize" }, O2 = { class: "w-auto text-center px-3" }, D2 = { class: "text-capitalize" }, M2 = { class: "w-auto text-center px-3" }, R2 = { class: "text-capitalize" }, T2 = { key: 0 }, L2 = { colspan: "5" }, P2 = {
  key: 0,
  style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" }
}, A2 = { class: "d-flex align-items-center" }, N2 = {
  key: 0,
  class: "text-truncate",
  style: { "min-width": "0", "padding-right": "3px" }
}, $2 = {
  key: 1,
  class: "text-truncate",
  style: { "min-width": "0", "padding-right": "3px" }
}, I2 = ["href"], F2 = {
  key: 1,
  style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" }
}, q2 = { class: "dropdown d-flex w-100" }, z2 = {
  class: "btn btn-primary text-capitalize",
  "data-bs-toggle": "dropdown",
  type: "button",
  style: { "min-width": "150px" }
}, j2 = { class: "dropdown-menu" }, U2 = ["onClick"], B2 = ["onClick"], H2 = {
  key: 2,
  class: "w-auto text-center px-3"
}, V2 = { class: "w-auto text-center px-3" }, W2 = { class: "w-auto text-center px-3" }, Y2 = {
  class: "w-auto text-center px-3",
  style: { "white-space": "nowrap" }
}, G2 = {
  __name: "BuffersCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const n = jt(() => window.url_prefix || ""), { t: i } = wn({
      useScope: "global",
      inheritLocale: !0
    }), s = Nn(), c = e, h = jt(() => {
      var x;
      return ((x = c.widget[1]) == null ? void 0 : x.collapsed) ?? !1;
    }), m = () => {
      var x;
      (x = c.widget) != null && x[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: c.widget[0], state: !h.value }
        })
      );
    }, y = jt(() => {
      const x = s.operationplan;
      return x && x.flowplans && Array.isArray(x.flowplans) && x.flowplans.length > 0;
    }), v = jt(() => s.operationplan.flowplans || []);
    function E(x, F) {
      var R;
      const B = (R = x.buffer) == null ? void 0 : R.item;
      if (F !== B) {
        const V = s.operationplan;
        if (V && V.flowplans) {
          const O = V.flowplans.find(
            (D) => {
              var Q;
              return ((Q = D.buffer) == null ? void 0 : Q.item) === B;
            }
          );
          O && (O.buffer.item = F, C(B, F), A());
        }
      }
    }
    function C(x, F) {
      var Q;
      const B = document.querySelector("#grid");
      if (!B) return;
      const R = window.jQuery(B), V = R.jqGrid("getGridParam", "selarrrow"), O = (Q = R.jqGrid("getGridParam", "colModel")) == null ? void 0 : Q.find((X) => X.name === "material");
      if (!O || !V) return;
      const D = R.jqGrid("getCell", V, "material");
      if (O.formatter === "detail" && D === x)
        R.jqGrid("setCell", V, "material", F, "dirty-cell"), R.jqGrid("setRowData", V, !1, "edited");
      else if (O.formatter === "listdetail") {
        const X = [], ct = s.operationplan;
        ct && ct.flowplans && ct.flowplans.forEach((gt) => {
          var J;
          X.push([(J = gt.buffer) == null ? void 0 : J.item, gt.quantity]);
        }), R.jqGrid("setCell", V, "material", X, "dirty-cell"), R.jqGrid("setRowData", V, !1, "edited");
      }
    }
    function A() {
      const x = document.querySelector("#save"), F = document.querySelector("#undo");
      x && (x.classList.remove("btn-primary"), x.classList.add("btn-danger"), x.disabled = !1), F && (F.classList.remove("btn-primary"), F.classList.add("btn-danger"), F.disabled = !1);
    }
    return (x, F) => {
      const B = xa("tooltip");
      return T(), P("div", null, [
        g("div", {
          class: "card-header d-flex align-items-center",
          onClick: m,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_bufferspanel",
          "aria-expanded": "false",
          "aria-controls": "widget_bufferspanel"
        }, [
          g("h5", u2, j(w(i)("items")), 1),
          F[1] || (F[1] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        g("div", {
          id: "widget_bufferspanel",
          class: Se(["card-body collapse", { show: !h.value }]),
          style: { "max-height": "50vh", "overflow-y": "auto", "overflow-x": "hidden" }
        }, [
          g("table", c2, [
            g("thead", null, [
              w(s).operationplan.type === "DO" ? (T(), P("tr", d2, [
                g("th", p2, [
                  g("b", f2, j(w(i)("item")), 1)
                ]),
                g("th", h2, [
                  g("b", m2, j(w(i)("location")), 1)
                ]),
                g("th", g2, [
                  g("b", b2, j(w(i)("quantity")), 1)
                ]),
                g("th", y2, [
                  g("b", _2, j(w(i)("onhand")), 1)
                ]),
                g("th", v2, [
                  g("b", w2, j(w(i)("date")), 1)
                ])
              ])) : (T(), P("tr", x2, [
                g("th", k2, [
                  g("b", E2, j(w(i)("item")), 1)
                ]),
                g("th", S2, [
                  g("b", C2, j(w(i)("quantity")), 1)
                ]),
                g("th", O2, [
                  g("b", D2, j(w(i)("onhand")), 1)
                ]),
                g("th", M2, [
                  g("b", R2, j(w(i)("date")), 1)
                ])
              ]))
            ]),
            g("tbody", null, [
              y.value ? ut("", !0) : (T(), P("tr", T2, [
                g("td", L2, j(w(i)("no movements")), 1)
              ])),
              (T(!0), P(ge, null, Me(v.value, (R, V) => {
                var O, D, Q, X, ct, gt, J, Rt;
                return T(), P("tr", {
                  key: V,
                  class: Se(V === 0 && R.quantity > 0 ? "border-top" : "")
                }, [
                  R.alternates ? (T(), P("td", F2, [
                    g("div", q2, [
                      g("button", z2, j((gt = R.buffer) == null ? void 0 : gt.item), 1),
                      g("ul", j2, [
                        g("li", null, [
                          g("a", {
                            role: "menuitem",
                            class: "dropdown-item text-capitalize",
                            onClick: Ee((vt) => {
                              var Pt;
                              return E(R, (Pt = R.buffer) == null ? void 0 : Pt.item);
                            }, ["prevent"])
                          }, j((J = R.buffer) == null ? void 0 : J.item), 9, U2)
                        ]),
                        (T(!0), P(ge, null, Me(R.alternates, (vt, Pt) => (T(), P("li", { key: Pt }, [
                          g("a", {
                            role: "menuitem",
                            class: "dropdown-item text-capitalize",
                            onClick: Ee((Ut) => E(R, vt), ["prevent"])
                          }, j(vt), 9, B2)
                        ]))), 128))
                      ])
                    ])
                  ])) : (T(), P("td", P2, [
                    g("div", A2, [
                      (O = R.buffer) != null && O.description ? Oe((T(), P("span", N2, [
                        Bt(j((D = R.buffer) == null ? void 0 : D.item), 1)
                      ])), [
                        [B, R.buffer.description]
                      ]) : Oe((T(), P("span", $2, [
                        Bt(j((Q = R.buffer) == null ? void 0 : Q.item), 1)
                      ])), [
                        [B, (X = R.buffer) == null ? void 0 : X.item]
                      ]),
                      g("a", {
                        href: `${n.value}/detail/input/item/${w(_n)((ct = R.buffer) == null ? void 0 : ct.item)}/`,
                        onClick: F[0] || (F[0] = Ee(() => {
                        }, ["stop"])),
                        class: "flex-shrink-0"
                      }, [...F[2] || (F[2] = [
                        g("span", { class: "fa fa-caret-right" }, null, -1)
                      ])], 8, I2)
                    ])
                  ])),
                  w(s).operationplan.type === "DO" ? (T(), P("td", H2, j((Rt = R.buffer) == null ? void 0 : Rt.location), 1)) : ut("", !0),
                  g("td", V2, j(w(Je)(R.quantity)), 1),
                  g("td", W2, j(w(Je)(R.onhand)), 1),
                  g("td", Y2, j(w(zr)(R.date)), 1)
                ], 2);
              }), 128))
            ])
          ])
        ], 2)
      ]);
    };
  }
}, K2 = { class: "card-title text-capitalize fs-5 me-auto" }, X2 = { key: 0 }, Q2 = {
  key: 1,
  class: "table-responsive"
}, J2 = { class: "table table-sm table-hover table-borderless" }, Z2 = { class: "text-capitalize" }, tx = { class: "text-capitalize" }, ex = { class: "text-capitalize" }, nx = { class: "text-capitalize" }, rx = ["href"], ox = { key: 0 }, ax = {
  key: 1,
  style: { "padding-right": "3px" }
}, ix = ["href"], sx = {
  __name: "DemandPeggingCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = wn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = e, c = jt(() => {
      var E;
      return ((E = s.widget[1]) == null ? void 0 : E.collapsed) ?? !1;
    }), h = () => {
      var E;
      (E = s.widget) != null && E[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !c.value }
        })
      );
    }, m = jt(() => {
      var E;
      return ((E = i.operationplan) == null ? void 0 : E.pegging_demand) || [];
    }), y = jt(() => m.value.length > 0), v = jt(() => window.url_prefix || "");
    return (E, C) => {
      const A = xa("tooltip");
      return T(), P("div", null, [
        g("div", {
          class: "card-header d-flex align-items-center",
          onClick: h,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_demandpegging",
          "aria-expanded": "false",
          "aria-controls": "widget_demandpegging"
        }, [
          g("h5", K2, j(w(n)("demand")), 1),
          C[2] || (C[2] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        g("div", {
          id: "widget_demandpegging",
          class: Se(["card-body collapse mb-1", { show: !c.value }]),
          style: { "max-height": "15em", overflow: "auto" }
        }, [
          y.value ? (T(), P("div", Q2, [
            g("table", J2, [
              g("thead", null, [
                g("tr", null, [
                  g("td", null, [
                    g("b", Z2, j(w(n)("name")), 1)
                  ]),
                  g("td", null, [
                    g("b", tx, j(w(n)("item")), 1)
                  ]),
                  g("td", null, [
                    g("b", ex, j(w(n)("due")), 1)
                  ]),
                  g("td", null, [
                    g("b", nx, j(w(n)("quantity")), 1)
                  ])
                ])
              ]),
              g("tbody", null, [
                (T(!0), P(ge, null, Me(m.value, (x, F) => {
                  var B, R, V, O, D, Q, X, ct, gt, J;
                  return T(), P("tr", { key: F }, [
                    g("td", null, [
                      Bt(j((B = x.demand) == null ? void 0 : B.name) + " ", 1),
                      g("a", {
                        href: `${v.value}${(R = x.demand) != null && R.forecast ? "/detail/forecast/forecast/" : "/detail/input/demand/"}${w(_n)((V = x.demand) == null ? void 0 : V.name)}/`,
                        onClick: C[0] || (C[0] = Ee(() => {
                        }, ["stop"]))
                      }, [...C[3] || (C[3] = [
                        g("span", { class: "fa fa-caret-right" }, null, -1)
                      ])], 8, rx)
                    ]),
                    g("td", null, [
                      (D = (O = x.demand) == null ? void 0 : O.item) != null && D.description ? Oe((T(), P("span", ox, [
                        Bt(j(x.demand.item.name), 1)
                      ])), [
                        [A, x.demand.item.description]
                      ]) : (T(), P("span", ax, j((X = (Q = x.demand) == null ? void 0 : Q.item) == null ? void 0 : X.name), 1)),
                      g("a", {
                        href: `${v.value}/detail/input/item/${w(_n)((gt = (ct = x.demand) == null ? void 0 : ct.item) == null ? void 0 : gt.name)}/`,
                        onClick: C[1] || (C[1] = Ee(() => {
                        }, ["stop"]))
                      }, [...C[4] || (C[4] = [
                        g("span", { class: "fa fa-caret-right" }, null, -1)
                      ])], 8, ix)
                    ]),
                    g("td", null, j((J = x.demand) == null ? void 0 : J.due), 1),
                    g("td", null, j(w(Je)(x.quantity)), 1)
                  ]);
                }), 128))
              ])
            ])
          ])) : (T(), P("div", X2, j(w(n)("There is no demand requiring this supply.")), 1))
        ], 2)
      ]);
    };
  }
}, lx = { class: "card-title text-capitalize fs-5 me-auto" }, ux = { class: "table table-sm table-hover table-borderless" }, cx = { class: "text-capitalize" }, dx = { key: 0 }, px = { colspan: "8" }, fx = ["href"], hx = { key: 0 }, mx = ["href"], gx = ["href"], bx = ["href"], yx = ["href"], _x = ["href"], vx = ["href"], wx = {
  __name: "NetworkStatusCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = wn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = e, c = jt(() => {
      var V;
      return ((V = s.widget[1]) == null ? void 0 : V.collapsed) ?? !1;
    }), h = () => {
      var V;
      (V = s.widget) != null && V[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !c.value }
        })
      );
    }, m = jt(() => {
      var V;
      return ((V = i.operationplan) == null ? void 0 : V.network) || [];
    }), y = jt(() => m.value.length > 0), v = jt(() => window.url_prefix || "");
    function E(V, O) {
      return `${v.value}/data/input/operationplanmaterial/buffer/${_n(V + " @ " + O)}/`;
    }
    function C(V, O) {
      return `${E(V, O)}?noautofilter&operationplan__status__in=approved,confirmed&operationplan__type=PO&quantity__gt=0`;
    }
    function A(V, O) {
      return `${E(V, O)}?noautofilter&operationplan__status__in=approved,confirmed&operationplan__type=DO`;
    }
    function x(V, O) {
      return `${E(V, O)}?noautofilter&operationplan__status__in=approved,confirmed&operationplan__type__in=WO,MO&quantity__gt=0`;
    }
    function F(V, O, D) {
      return `${v.value}/data/input/demand/?noautofilter&status__in=open,quote&item=${_n(V)}&location=${_n(O)}&due__lt=${_n(D)}`;
    }
    function B(V, O, D) {
      return `${v.value}/data/input/demand/?noautofilter&status__in=open,quote&item=${_n(V)}&location=${_n(O)}&due__gte=${_n(D)}`;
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
    return (V, O) => (T(), P("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_networkstatus",
        "aria-expanded": "false",
        "aria-controls": "widget_networkstatus"
      }, [
        g("h5", lx, j(w(n)("network status")), 1),
        O[7] || (O[7] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_networkstatus",
        class: Se(["card-body collapse", { show: !c.value }])
      }, [
        g("table", ux, [
          g("thead", null, [
            g("tr", null, [
              (T(), P(ge, null, Me(R, (D) => g("td", { key: D }, [
                g("b", cx, j(w(n)(D)), 1)
              ])), 64))
            ])
          ]),
          g("tbody", null, [
            y.value ? ut("", !0) : (T(), P("tr", dx, [
              g("td", px, j(w(n)("no network information")), 1)
            ])),
            (T(!0), P(ge, null, Me(m.value, (D, Q) => (T(), P("tr", { key: Q }, [
              g("td", null, [
                Bt(j(D[0]) + " ", 1),
                g("a", {
                  href: `${v.value}/detail/input/item/${w(_n)(D[0])}/`,
                  onClick: O[0] || (O[0] = Ee(() => {
                  }, ["stop"]))
                }, [...O[8] || (O[8] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, fx),
                D[1] === !0 ? (T(), P("small", hx, j(w(n)("superseded")), 1)) : ut("", !0)
              ]),
              g("td", null, [
                Bt(j(D[2]) + " ", 1),
                g("a", {
                  href: `${v.value}/detail/input/location/${w(_n)(D[2])}/`,
                  onClick: O[1] || (O[1] = Ee(() => {
                  }, ["stop"]))
                }, [...O[9] || (O[9] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, mx)
              ]),
              g("td", null, j(w(Je)(D[3])), 1),
              g("td", null, [
                Bt(j(w(Je)(D[4])) + " ", 1),
                D[4] > 0 ? (T(), P("a", {
                  key: 0,
                  href: C(D[0], D[2]),
                  onClick: O[2] || (O[2] = Ee(() => {
                  }, ["stop"]))
                }, [...O[10] || (O[10] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, gx)) : ut("", !0)
              ]),
              g("td", null, [
                Bt(j(w(Je)(D[5])) + " ", 1),
                D[5] != 0 ? (T(), P("a", {
                  key: 0,
                  href: A(D[0], D[2]),
                  onClick: O[3] || (O[3] = Ee(() => {
                  }, ["stop"]))
                }, [...O[11] || (O[11] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, bx)) : ut("", !0)
              ]),
              g("td", null, [
                Bt(j(w(Je)(D[6])) + " ", 1),
                D[6] > 0 ? (T(), P("a", {
                  key: 0,
                  href: x(D[0], D[2]),
                  onClick: O[4] || (O[4] = Ee(() => {
                  }, ["stop"]))
                }, [...O[12] || (O[12] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, yx)) : ut("", !0)
              ]),
              g("td", null, [
                Bt(j(w(Je)(D[7])) + " ", 1),
                D[7] > 0 ? (T(), P("a", {
                  key: 0,
                  href: F(D[0], D[2], D[9]),
                  onClick: O[5] || (O[5] = Ee(() => {
                  }, ["stop"]))
                }, [...O[13] || (O[13] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, _x)) : ut("", !0)
              ]),
              g("td", null, [
                Bt(j(w(Je)(D[8])) + " ", 1),
                D[8] > 0 ? (T(), P("a", {
                  key: 0,
                  href: B(D[0], D[2], D[9]),
                  onClick: O[6] || (O[6] = Ee(() => {
                  }, ["stop"]))
                }, [...O[14] || (O[14] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, vx)) : ut("", !0)
              ])
            ]))), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, xx = { class: "card-title text-capitalize fs-5 me-auto" }, kx = { class: "table table-sm table-hover table-borderless" }, Ex = { class: "text-capitalize" }, Sx = { class: "text-capitalize" }, Cx = { class: "text-capitalize" }, Ox = { class: "text-capitalize" }, Dx = { class: "text-capitalize" }, Mx = { class: "text-capitalize" }, Rx = { class: "text-capitalize" }, Tx = { class: "text-capitalize" }, Lx = { class: "text-capitalize" }, Px = { class: "text-capitalize" }, Ax = { key: 0 }, Nx = { colspan: "8" }, $x = ["onClick"], Ix = ["onClick"], Fx = {
  key: 2,
  class: "fa fa-fw fa-circle-thin"
}, qx = { key: 0 }, zx = ["href"], jx = { key: 1 }, Ux = ["href"], Bx = { key: 2 }, Hx = ["href"], Vx = { key: 3 }, Wx = ["href"], Yx = { key: 4 }, Gx = ["href"], Kx = { key: 5 }, Xx = { key: 6 }, Qx = ["href"], Jx = { key: 7 }, Zx = ["href"], tk = ["href"], ek = {
  __name: "DownstreamCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = wn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Nn(), s = i.operationplan, c = e, h = jt(() => {
      var C;
      return ((C = c.widget[1]) == null ? void 0 : C.collapsed) ?? !1;
    }), m = () => {
      var C;
      (C = c.widget) != null && C[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: c.widget[0], state: !h.value }
        })
      );
    }, y = jt(() => i.operationplan.downstreamoperationplans ? i.operationplan.downstreamoperationplans.filter(
      (C) => C[11] != 2
    ) : []), v = jt(() => window.url_prefix || "");
    function E(C, A = null) {
      if (A == null || A === "")
        return `${v.value}${C}`;
      const x = encodeURIComponent(A), F = C.endsWith("/") && !C.includes("?") ? "/" : "";
      return `${v.value}${C}${x}${F}`;
    }
    return (C, A) => (T(), P("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_downstream",
        "aria-expanded": "false",
        "aria-controls": "widget_downstream",
        onClick: m
      }, [
        g("h5", xx, j(w(n)("downstream operations")), 1),
        A[0] || (A[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_downstream",
        class: Se(["card-body collapse", { show: !h.value }]),
        style: { "max-height": "15em", "overflow-y": "auto", "overflow-x": "hidden" }
      }, [
        g("table", kx, [
          g("thead", null, [
            g("tr", null, [
              g("td", null, [
                g("b", Ex, j(w(n)("level")), 1)
              ]),
              g("td", null, [
                g("b", Sx, j(w(n)("reference")), 1)
              ]),
              g("td", null, [
                g("b", Cx, j(w(n)("type")), 1)
              ]),
              g("td", null, [
                g("b", Ox, j(w(n)("operation")), 1)
              ]),
              g("td", null, [
                g("b", Dx, j(w(n)("status")), 1)
              ]),
              g("td", null, [
                g("b", Mx, j(w(n)("item")), 1)
              ]),
              g("td", null, [
                g("b", Rx, j(w(n)("location")), 1)
              ]),
              g("td", null, [
                g("b", Tx, j(w(n)("start date")), 1)
              ]),
              g("td", null, [
                g("b", Lx, j(w(n)("end date")), 1)
              ]),
              g("td", null, [
                g("b", Px, j(w(n)("quantity")), 1)
              ])
            ])
          ]),
          g("tbody", null, [
            w(s).downstreamoperationplans ? (T(!0), P(ge, { key: 1 }, Me(y.value, (x, F) => (T(), P("tr", { key: F }, [
              g("td", null, [
                x[11] == 0 ? (T(), P("span", {
                  key: 0,
                  class: "fa fa-fw fa-caret-right",
                  onClick: (B) => w(i).expandOrCollapse(F, "downstream")
                }, null, 8, $x)) : ut("", !0),
                x[11] == 1 ? (T(), P("span", {
                  key: 1,
                  class: "fa fa-fw fa-caret-down",
                  onClick: (B) => w(i).expandOrCollapse(F, "downstream")
                }, null, 8, Ix)) : ut("", !0),
                x[11] == 3 ? (T(), P("span", Fx)) : ut("", !0),
                Bt("  " + j(x[0]), 1)
              ]),
              x[2] === "MO" ? (T(), P("td", qx, [
                Bt(j(x[1]) + " ", 1),
                g("a", {
                  href: E(
                    "/data/input/manufacturingorder/?noautofilter&parentreference=",
                    x[1]
                  )
                }, [...A[1] || (A[1] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, zx)
              ])) : ut("", !0),
              x[2] === "WO" ? (T(), P("td", jx, [
                Bt(j(x[1]) + " ", 1),
                g("a", {
                  href: E(
                    "/data/input/workorder/?noautofilter&parentreference=",
                    x[1]
                  )
                }, [...A[2] || (A[2] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Ux)
              ])) : ut("", !0),
              x[2] === "DO" ? (T(), P("td", Bx, [
                Bt(j(x[1]) + " ", 1),
                g("a", {
                  href: E(
                    "/data/input/distributionorder/?noautofilter&parentreference=",
                    x[1]
                  )
                }, [...A[3] || (A[3] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Hx)
              ])) : ut("", !0),
              x[2] === "PO" ? (T(), P("td", Vx, [
                Bt(j(x[1]) + " ", 1),
                g("a", {
                  href: E(
                    "/data/input/purchaseorder/?noautofilter&parentreference=",
                    x[1]
                  )
                }, [...A[4] || (A[4] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Wx)
              ])) : ut("", !0),
              x[2] === "DLVR" ? (T(), P("td", Yx, [
                Bt(j(x[1]) + " ", 1),
                g("a", {
                  href: E(
                    "/data/input/deliveryorder/?noautofilter&parentreference=",
                    x[1]
                  )
                }, [...A[5] || (A[5] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Gx)
              ])) : ut("", !0),
              x[2] === "STCK" ? (T(), P("td", Kx, j(x[1]), 1)) : ut("", !0),
              g("td", null, j(x[2]), 1),
              ["MO", "WO"].includes(x[2]) ? (T(), P("td", Xx, [
                Bt(j(x[3]) + " ", 1),
                g("a", {
                  href: E("/detail/input/operation/", x[3]),
                  role: "input/operation"
                }, [...A[6] || (A[6] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Qx)
              ])) : ut("", !0),
              ["MO", "WO"].includes(x[2]) ? ut("", !0) : (T(), P("td", Jx, j(x[3]), 1)),
              g("td", null, j(x[4]), 1),
              g("td", null, [
                Bt(j(x[5]) + " ", 1),
                x[5] ? (T(), P("a", {
                  key: 0,
                  href: E("/detail/input/item/", x[5]),
                  role: "input/item"
                }, [...A[7] || (A[7] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Zx)) : ut("", !0)
              ]),
              g("td", null, [
                Bt(j(x[6]) + " ", 1),
                x[6] ? (T(), P("a", {
                  key: 0,
                  href: E("/detail/input/location/", x[6]),
                  role: "input/location"
                }, [...A[8] || (A[8] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, tk)) : ut("", !0)
              ]),
              g("td", null, j(x[7]), 1),
              g("td", null, j(x[8]), 1),
              g("td", null, j(w(Je)(x[9])) + " / " + j(w(Je)(x[10])), 1)
            ]))), 128)) : (T(), P("tr", Ax, [
              g("td", Nx, j(w(n)("no downstream information")), 1)
            ]))
          ])
        ])
      ], 2)
    ]));
  }
}, nk = { class: "card-title fs-5 me-auto text-capitalize" }, rk = { class: "table table-sm table-hover table-borderless" }, ok = { class: "text-capitalize" }, ak = { class: "text-capitalize" }, ik = { class: "text-capitalize" }, sk = { class: "text-capitalize" }, lk = { class: "text-capitalize" }, uk = { class: "text-capitalize" }, ck = { class: "text-capitalize" }, dk = { class: "text-capitalize" }, pk = { class: "text-capitalize" }, fk = { class: "text-capitalize" }, hk = { key: 0 }, mk = { colspan: "8" }, gk = ["onClick"], bk = ["onClick"], yk = {
  key: 2,
  class: "fa fa-fw fa-circle-thin"
}, _k = { key: 0 }, vk = ["href"], wk = { key: 1 }, xk = ["href"], kk = { key: 2 }, Ek = ["href"], Sk = { key: 3 }, Ck = ["href"], Ok = { key: 4 }, Dk = { key: 5 }, Mk = ["href"], Rk = { key: 6 }, Tk = ["href"], Lk = ["href"], Pk = {
  __name: "UpstreamCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = wn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Nn(), s = i.operationplan, c = e, h = jt(() => {
      var C;
      return ((C = c.widget[1]) == null ? void 0 : C.collapsed) ?? !1;
    }), m = () => {
      var C;
      (C = c.widget) != null && C[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: c.widget[0], state: !h.value }
        })
      );
    }, y = jt(() => i.operationplan.upstreamoperationplans ? i.operationplan.upstreamoperationplans.filter(
      (C) => C[11] !== 2
    ) : []), v = jt(() => window.url_prefix || "");
    function E(C, A = null) {
      if (A == null || A === "")
        return `${v.value}${C}`;
      const x = encodeURIComponent(A), F = C.endsWith("/") && !C.includes("?") ? "/" : "";
      return `${v.value}${C}${x}${F}`;
    }
    return (C, A) => (T(), P("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        "data-bs-toggle": "collapse",
        onClick: m,
        "data-bs-target": "#widget_upstream",
        "aria-expanded": "false",
        "aria-controls": "widget_upstream"
      }, [
        g("h5", nk, j(w(n)("upstream operations")), 1),
        A[2] || (A[2] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_upstream",
        class: Se(["card-body collapse", { show: !h.value }]),
        style: { "max-height": "15em", "overflow-y": "auto", "overflow-x": "hidden" }
      }, [
        g("table", rk, [
          g("thead", null, [
            g("tr", null, [
              g("td", null, [
                g("b", ok, j(w(n)("level")), 1)
              ]),
              g("td", null, [
                g("b", ak, j(w(n)("reference")), 1)
              ]),
              g("td", null, [
                g("b", ik, j(w(n)("type")), 1)
              ]),
              g("td", null, [
                g("b", sk, j(w(n)("operation")), 1)
              ]),
              g("td", null, [
                g("b", lk, j(w(n)("status")), 1)
              ]),
              g("td", null, [
                g("b", uk, j(w(n)("item")), 1)
              ]),
              g("td", null, [
                g("b", ck, j(w(n)("location")), 1)
              ]),
              g("td", null, [
                g("b", dk, j(w(n)("start date")), 1)
              ]),
              g("td", null, [
                g("b", pk, j(w(n)("end date")), 1)
              ]),
              g("td", null, [
                g("b", fk, j(w(n)("quantity")), 1)
              ])
            ])
          ]),
          g("tbody", null, [
            w(s).upstreamoperationplans ? ut("", !0) : (T(), P("tr", hk, [
              g("td", mk, j(w(n)("no upstream information")), 1)
            ])),
            (T(!0), P(ge, null, Me(y.value, (x, F) => (T(), P("tr", { key: F }, [
              g("td", null, [
                x[11] == 0 ? (T(), P("span", {
                  key: 0,
                  class: "fa fa-fw fa-caret-right",
                  onClick: (B) => w(i).expandOrCollapse(F, "upstream")
                }, null, 8, gk)) : ut("", !0),
                x[11] == 1 ? (T(), P("span", {
                  key: 1,
                  class: "fa fa-fw fa-caret-down",
                  onClick: (B) => w(i).expandOrCollapse(F, "upstream")
                }, null, 8, bk)) : ut("", !0),
                x[11] == 3 ? (T(), P("span", yk)) : ut("", !0),
                Bt("  " + j(x[0]), 1)
              ]),
              x[2] === "MO" ? (T(), P("td", _k, [
                Bt(j(x[1]) + " ", 1),
                g("a", {
                  href: E(
                    "/data/input/manufacturingorder/?noautofilter&parentreference=",
                    x[1]
                  )
                }, [...A[3] || (A[3] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, vk)
              ])) : ut("", !0),
              x[2] === "WO" ? (T(), P("td", wk, [
                Bt(j(x[1]) + " ", 1),
                g("a", {
                  href: E(
                    "/data/input/workorder/?noautofilter&parentreference=",
                    x[1]
                  )
                }, [...A[4] || (A[4] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, xk)
              ])) : ut("", !0),
              x[2] === "DO" ? (T(), P("td", kk, [
                Bt(j(x[1]) + " ", 1),
                g("a", {
                  href: E(
                    "/data/input/distributionorder/?noautofilter&parentreference=",
                    x[1]
                  )
                }, [...A[5] || (A[5] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Ek)
              ])) : ut("", !0),
              x[2] === "PO" ? (T(), P("td", Sk, [
                Bt(j(x[1]) + " ", 1),
                g("a", {
                  href: E(
                    "/data/input/purchaseorder/?noautofilter&parentreference=",
                    x[1]
                  )
                }, [...A[6] || (A[6] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Ck)
              ])) : ut("", !0),
              x[2] === "STCK" ? (T(), P("td", Ok, j(x[1]), 1)) : ut("", !0),
              g("td", null, j(x[2]), 1),
              ["MO", "WO"].includes(x[2]) ? (T(), P("td", Dk, [
                Bt(j(x[3]) + " ", 1),
                g("a", {
                  href: E("/detail/input/operation/", x[3]),
                  role: "input/operation"
                }, [...A[7] || (A[7] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Mk)
              ])) : ut("", !0),
              ["MO", "WO"].includes(x[2]) ? ut("", !0) : (T(), P("td", Rk, j(x[3]), 1)),
              g("td", null, j(x[4]), 1),
              g("td", null, [
                Bt(j(x[5]) + " ", 1),
                x[5] ? (T(), P("a", {
                  key: 0,
                  href: E("/detail/input/item/", x[5]),
                  role: "input/item",
                  onClick: A[0] || (A[0] = (B) => w(i).opendetail(C.event))
                }, [...A[8] || (A[8] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Tk)) : ut("", !0)
              ]),
              g("td", null, [
                Bt(j(x[6]) + " ", 1),
                x[6] ? (T(), P("a", {
                  key: 0,
                  href: E("/detail/input/location/", x[6]),
                  role: "input/location",
                  onClick: A[1] || (A[1] = (B) => w(i).opendetail(C.event))
                }, [...A[9] || (A[9] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Lk)) : ut("", !0)
              ]),
              g("td", null, j(x[7]), 1),
              g("td", null, j(x[8]), 1),
              g("td", null, j(w(Je)(x[9])) + " / " + j(w(Je)(x[10])), 1)
            ]))), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, Ak = { class: "card-title text-capitalize fs-5 me-auto" }, Nk = { class: "table-responsive" }, $k = { class: "table table-hover table-sm" }, Ik = { class: "text-capitalize" }, Fk = { key: 0 }, qk = { colspan: "9" }, zk = {
  __name: "SupplyInformationCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = wn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = e, c = jt(() => {
      var E;
      return ((E = s.widget[1]) == null ? void 0 : E.collapsed) ?? !1;
    }), h = () => {
      var E;
      (E = s.widget) != null && E[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !c.value }
        })
      );
    }, m = jt(() => {
      var E, C;
      return ((C = (E = i.operationplan) == null ? void 0 : E.attributes) == null ? void 0 : C.supply) || [];
    }), y = jt(() => m.value.length > 0), v = [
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
    return (E, C) => (T(), P("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_supply",
        "aria-expanded": "false",
        "aria-controls": "widget_supply"
      }, [
        g("h5", Ak, j(w(n)("supply information")), 1),
        C[0] || (C[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_supply",
        class: Se(["card-body collapse", { show: !c.value }])
      }, [
        g("div", Nk, [
          g("table", $k, [
            g("thead", null, [
              g("tr", null, [
                (T(), P(ge, null, Me(v, (A) => g("td", { key: A }, [
                  g("b", Ik, j(w(n)(A)), 1)
                ])), 64))
              ])
            ]),
            g("tbody", null, [
              y.value ? ut("", !0) : (T(), P("tr", Fk, [
                g("td", qk, j(w(n)("no supply information")), 1)
              ])),
              (T(!0), P(ge, null, Me(m.value, (A, x) => (T(), P("tr", { key: x }, [
                (T(!0), P(ge, null, Me(A, (F, B) => (T(), P("td", { key: B }, j(F), 1))), 128))
              ]))), 128))
            ])
          ])
        ])
      ], 2)
    ]));
  }
}, jk = { key: 0 }, Uk = { class: "card-title text-capitalize fs-5 me-auto" }, Bk = { class: "table-responsive" }, Hk = { class: "table table-hover table-sm table-borderless" }, Vk = { class: "text-capitalize" }, Wk = { class: "text-capitalize" }, Yk = { class: "text-capitalize" }, Gk = { key: 0 }, Kk = { class: "text-capitalize" }, Xk = { key: 1 }, Qk = { class: "text-capitalize" }, Jk = { key: 2 }, Zk = { class: "text-capitalize" }, tE = { key: 3 }, eE = { class: "text-capitalize" }, nE = { key: 0 }, rE = ["colspan"], oE = ["href"], aE = ["href"], iE = { key: 0 }, sE = { key: 1 }, lE = { key: 2 }, uE = { key: 3 }, cE = {
  __name: "MultipleOperationplansCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = wn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = e, c = jt(() => {
      var J;
      return ((J = s.widget[1]) == null ? void 0 : J.collapsed) ?? !1;
    }), h = () => {
      var J;
      (J = s.widget) != null && J[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !c.value }
        })
      );
    }, m = jt(() => i.multipleGanttSelectData), y = jt(() => {
      var J;
      return ((J = m.value) == null ? void 0 : J.entityType) || null;
    }), v = jt(() => y.value === "resource"), E = jt(() => y.value === "buffer"), C = jt(() => y.value === "demand"), A = jt(() => m.value ? v.value ? m.value.operationplans || [] : E.value ? m.value.flowplans || [] : C.value ? m.value.pegging || [] : [] : []), x = jt(() => A.value.length > 0);
    function F(J) {
      var Rt, vt;
      return v.value ? J.reference : E.value ? (Rt = J.operationplan) == null ? void 0 : Rt.reference : C.value ? (vt = J.operationplan) == null ? void 0 : vt.reference : "";
    }
    function B(J) {
      var Rt, vt, Pt, Ut, ee;
      return v.value ? (Rt = J.operation) == null ? void 0 : Rt.name : E.value ? (Pt = (vt = J.operationplan) == null ? void 0 : vt.operation) == null ? void 0 : Pt.name : C.value ? (ee = (Ut = J.operationplan) == null ? void 0 : Ut.operation) == null ? void 0 : ee.name : "";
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
      const Pt = {
        PO: "purchaseorder",
        DO: "distributionorder",
        WO: "workorder"
      }[vt] || "manufacturingorder";
      return `${X}/detail/input/${Pt}/${_n(Rt)}/`;
    }
    function gt(J) {
      const Rt = B(J);
      return Rt ? `${X}/detail/input/operation/${_n(Rt)}/` : "";
    }
    return (J, Rt) => m.value ? (T(), P("div", jk, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_multiple_gantt",
        "aria-expanded": "false",
        "aria-controls": "widget_multiple_gantt"
      }, [
        g("h5", Uk, j(w(n)("operationplans")), 1),
        Rt[0] || (Rt[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_multiple_gantt",
        class: Se(["card-body collapse", { show: !c.value }])
      }, [
        g("div", Bk, [
          g("table", Hk, [
            g("thead", null, [
              g("tr", null, [
                g("th", null, [
                  g("b", Vk, j(w(n)("reference")), 1)
                ]),
                g("th", null, [
                  g("b", Wk, j(w(n)("operation")), 1)
                ]),
                g("th", null, [
                  g("b", Yk, j(w(n)("quantity")), 1)
                ]),
                E.value ? (T(), P("th", Gk, [
                  g("b", Kk, j(w(n)("onhand")), 1)
                ])) : ut("", !0),
                E.value ? (T(), P("th", Xk, [
                  g("b", Qk, j(w(n)("date")), 1)
                ])) : ut("", !0),
                E.value ? ut("", !0) : (T(), P("th", Jk, [
                  g("b", Zk, j(w(n)("start")), 1)
                ])),
                E.value ? ut("", !0) : (T(), P("th", tE, [
                  g("b", eE, j(w(n)("end")), 1)
                ]))
              ])
            ]),
            g("tbody", null, [
              x.value ? ut("", !0) : (T(), P("tr", nE, [
                g("td", {
                  colspan: (E.value, 5)
                }, j(w(n)("no operations planned")), 9, rE)
              ])),
              (T(!0), P(ge, null, Me(A.value, (vt, Pt) => (T(), P("tr", { key: Pt }, [
                g("td", null, [
                  Bt(j(F(vt)) + " ", 1),
                  ct(vt) ? (T(), P("a", {
                    key: 0,
                    href: ct(vt)
                  }, [...Rt[1] || (Rt[1] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, oE)) : ut("", !0)
                ]),
                g("td", null, [
                  Bt(j(B(vt)) + " ", 1),
                  gt(vt) ? (T(), P("a", {
                    key: 0,
                    href: gt(vt)
                  }, [...Rt[2] || (Rt[2] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, aE)) : ut("", !0)
                ]),
                g("td", null, j(R(vt)), 1),
                E.value ? (T(), P("td", iE, j(V(vt)), 1)) : ut("", !0),
                E.value ? (T(), P("td", sE, j(Q(vt)), 1)) : ut("", !0),
                E.value ? ut("", !0) : (T(), P("td", lE, j(O(vt)), 1)),
                E.value ? ut("", !0) : (T(), P("td", uE, j(D(vt)), 1))
              ]))), 128))
            ])
          ])
        ])
      ], 2)
    ])) : ut("", !0);
  }
}, Bi = `<div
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
typeof window < "u" && !window.kanban_card_template && (window.kanban_card_template = Bi, window.kanban_card_template_promise = Promise.resolve(Bi));
const dE = ha({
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
    const n = jt(() => window.url_prefix || ""), { t: i } = wn({
      useScope: "global",
      inheritLocale: !0
    }), s = Nn(), c = _e(0);
    Kn(
      () => {
        var D, Q;
        return [(D = e.opplan) == null ? void 0 : D.quantity, (Q = e.opplan) == null ? void 0 : Q.operationplan__quantity];
      },
      () => {
        c.value++;
      },
      { deep: !0 }
    );
    const h = window.mode, m = Ur.reportKey.split(".").pop(), y = !0, v = window.actions, E = "duration";
    function C(D, Q) {
      const X = D.startdate || D.operationplan__startdate;
      return X ? Q instanceof Date ? X.getFullYear() === Q.getFullYear() && X.getMonth() === Q.getMonth() && X.getDate() === Q.getDate() : window.moment(X).isSame(Q.date, "day") : !1;
    }
    function A(D, Q) {
      let X = D.enddate || D.operationplan__enddate;
      return X ? (X > (D.startdate || D.operationplan__startdate) && (X = new Date(X - 1)), Q instanceof Date ? X.getFullYear() === Q.getFullYear() && X.getMonth() === Q.getMonth() && X.getDate() === Q.getDate() : window.moment(X).isSame(Q.date, "day")) : !1;
    }
    function x(D) {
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
      cardVersion: c,
      mode: h,
      reportKey: m,
      editable: y,
      actions: v,
      calendarmode: E,
      isStart: C,
      isEnd: A,
      isSelected: x,
      getStatus: F,
      setStatus: B,
      changeCard: R,
      getStatusIcon: V,
      displayStatusIcon: O,
      numberFormat: Je,
      dateTimeFormat: zr,
      adminEscape: _n,
      dateFormat: Wy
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
      return window.kanban_card_template || (window.kanban_card_template = Bi), ha({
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
        template: Bi
      });
    }
  }
}), pE = { class: "row kanban-columns" }, fE = ["data-column"], hE = {
  draggable: "true",
  class: "card-header"
}, mE = { class: "dropdown float-end" }, gE = {
  class: "dropdown-menu dropdown-menu-right",
  style: { "min-width": "0" }
}, bE = ["onClick"], yE = { class: "card-title text-capitalize" }, _E = { class: "badge" }, vE = {
  key: 0,
  style: { "font-size": "65%" }
}, wE = ["data-column"], xE = ["data-index", "onClick"], $p = !0, kE = {
  __name: "KanbanBoard",
  setup(e) {
    const n = /* @__PURE__ */ new WeakMap(), { t: i } = wn({
      useScope: "global",
      inheritLocale: !0
    }), s = Nn(), c = window.actions;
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
              onMove: () => !(Object.hasOwn(c, "erp_incr_export") || !$p),
              onEnd: (O) => {
                var Rt, vt, Pt;
                const D = (vt = (Rt = O.item) == null ? void 0 : Rt.querySelector("[data-reference]")) == null ? void 0 : vt.getAttribute("data-reference"), Q = O.from.getAttribute("data-column"), X = O.item.parentElement.getAttribute("data-column");
                if (!D || !X || !Q || Object.hasOwn(c, "erp_incr_export") || !$p) return;
                window.isDataSaved = !1;
                const ct = (Pt = s.kanbanoperationplans[Q]) == null ? void 0 : Pt.rows;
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
                  (X) => y.value.includes(X) && !O.includes(X)
                );
                s.kanbancolumns = [...O, ...Q], Cn({ columns: [...O] });
              }
            });
            n.set(F, R);
          }
        }
      } catch (x) {
        console.error("Failed to load kanban data:", x);
      }
    });
    const h = jt(() => s.kanbancolumns), m = jt(() => h.value.filter(
      (x) => !y.value.includes(x)
    )), y = _e([]), v = jt(() => {
      const x = {};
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
        x[F] = B;
      }), x;
    });
    function E(x) {
      y.value.push(x), Cn({ columns: [...m.value] });
    }
    function C(x) {
      if (x.color === void 0 || x.color === "") return [void 0, ""];
      const F = parseInt(x.color);
      if (x.inventory_item || x.leadtime) {
        if (!isNaN(F))
          return F >= 100 && F < 999999 ? ["rgba(0,128,0,0.5)", Math.round(x.computed_color) + "%"] : F === 0 ? ["rgba(255,0,0,0.5)", Math.round(x.computed_color) + "%"] : F === 999999 ? [void 0, ""] : [
            "rgba(255," + Math.round(F / 100 * 255) + ",0,0.5)",
            Math.round(x.computed_color) + "%"
          ];
      } else {
        let B = Math.round(parseInt(x.delay) / 8640) / 10;
        if (isNaN(B) && (B = Math.round(parseInt(x.operationplan__delay) / 8640) / 10), parseInt(x.criticality) === 999 || parseInt(x.operationplan__criticality) === 999)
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
    function A(x) {
      s.operationplan.reference && s.operationplan.reference == x.reference && x.selected || s.operationplan.operationplan__reference && s.operationplan.operationplan__reference == x.reference && x.selected || (x.selected = !0, s.loadOperationplans([x.reference], !0, [x.reference], !0));
    }
    return (x, F) => w(s).mode === "kanban" ? (T(), zn(E0, {
      key: 0,
      to: "#kanban"
    }, [
      g("div", pE, [
        (T(!0), P(ge, null, Me(m.value, (B) => {
          var R, V, O, D;
          return T(), P("div", {
            key: B,
            "data-column": B,
            class: "col gy-3 kanban-col"
          }, [
            g("div", {
              class: Se(["card kanbancolumn", { hidden: y.value.includes(B) }])
            }, [
              g("div", hE, [
                g("div", mE, [
                  F[0] || (F[0] = g("a", {
                    class: "dropdown-toggle",
                    style: { cursor: "pointer" },
                    "data-bs-toggle": "dropdown",
                    "aria-haspopup": "true",
                    "aria-expanded": "true"
                  }, [
                    g("i", { class: "fa fa-ellipsis-h" })
                  ], -1)),
                  g("ul", gE, [
                    g("li", null, [
                      g("a", {
                        class: "dropdown-item text-capitalize",
                        onClick: (Q) => E(B)
                      }, j(w(i)("hide")), 9, bE)
                    ])
                  ])
                ]),
                g("h3", yE, [
                  Bt(j(B) + "   ", 1),
                  g("span", _E, [
                    Bt(j((R = v.value[B]) == null ? void 0 : R.records) + " ", 1),
                    ((V = v.value[B]) == null ? void 0 : V.records) > ((O = v.value[B]) == null ? void 0 : O.rows.length) ? (T(), P("span", vE, j((D = v.value[B]) == null ? void 0 : D.rows.length) + " " + j(w(i)("shown")), 1)) : ut("", !0)
                  ])
                ])
              ]),
              g("div", {
                class: "card-body column-body",
                style: { "overflow-y": "auto" },
                "data-column": B
              }, [
                v.value[B] ? (T(!0), P(ge, { key: 0 }, Me(v.value[B].rows, (Q, X) => (T(), P("div", {
                  class: "card-kanban",
                  key: Q.id || Q.reference,
                  "data-index": X,
                  onClick: (ct) => A(Q)
                }, [
                  Ye(dE, {
                    opplan: Q,
                    opplan_index: X
                  }, null, 8, ["opplan", "opplan_index"])
                ], 8, xE))), 128)) : ut("", !0)
              ], 8, wE)
            ], 2)
          ], 8, fE);
        }), 128))
      ])
    ])) : ut("", !0);
  }
}, EE = { class: "modal-content" }, SE = { class: "modal-header" }, CE = { class: "modal-title" }, OE = {
  key: 0,
  class: "mb-3"
}, DE = { class: "mb-0" }, ME = {
  key: 1,
  class: "mt-3"
}, RE = { class: "modal-footer justify-content-between" }, TE = {
  key: 0,
  class: "modal-backdrop fade show"
}, da = {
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
    const i = e, s = n, c = jt({
      get: () => i.modelValue,
      set: (y) => s("update:modelValue", y)
    }), h = () => {
      c.value = !1, s("close");
    }, m = (y) => {
      y.target === y.currentTarget && h();
    };
    return (y, v) => (T(), P("div", null, [
      Ye(xd, { name: "modal-fade" }, {
        default: an(() => [
          c.value ? (T(), P("div", {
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
              g("div", EE, [
                g("div", SE, [
                  g("h5", CE, j(e.title), 1),
                  e.closable ? (T(), P("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: h
                  })) : ut("", !0)
                ]),
                g("div", {
                  class: "modal-body",
                  style: _r(
                    e.scrollable ? { maxHeight: "350px", overflow: "auto" } : null
                  )
                }, [
                  e.message ? (T(), P("div", OE, [
                    g("p", DE, j(e.message), 1)
                  ])) : ut("", !0),
                  e.details ? (T(), P("div", ME, j(e.details), 1)) : ut("", !0),
                  Pn(y.$slots, "content")
                ], 4),
                g("div", RE, [
                  Pn(y.$slots, "actions", {}, () => [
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
          ])) : ut("", !0)
        ]),
        _: 3
      }),
      Ye(xd, { name: "modal-backdrop-fade" }, {
        default: an(() => [
          c.value ? (T(), P("div", TE)) : ut("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, LE = { class: "modal-dialog modal-dialog-centered" }, PE = { class: "modal-content" }, AE = { class: "modal-header bg-danger" }, NE = { class: "modal-title" }, $E = {
  class: "modal-body",
  style: { "max-height": "350px", overflow: "auto" }
}, IE = {
  key: 0,
  class: "mb-3"
}, FE = { class: "mb-0" }, qE = {
  key: 1,
  class: "mt-3"
}, zE = { class: "modal-footer" }, jE = {
  key: 1,
  class: "modal-backdrop fade show"
}, mh = {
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
    const i = e, s = n, c = jt({
      get: () => i.modelValue,
      set: (y) => s("update:modelValue", y)
    }), h = () => {
      c.value = !1, s("close");
    }, m = (y) => {
      y.target === y.currentTarget && h();
    };
    return (y, v) => (T(), P("div", null, [
      c.value ? (T(), P("div", {
        key: 0,
        class: "modal fade show",
        style: { display: "block", "z-index": "10000" },
        tabindex: "-1",
        role: "dialog",
        onClick: m
      }, [
        g("div", LE, [
          g("div", PE, [
            g("div", AE, [
              g("h5", NE, j(e.title), 1),
              g("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                onClick: h
              })
            ]),
            g("div", $E, [
              e.message ? (T(), P("div", IE, [
                g("p", FE, j(e.message), 1)
              ])) : ut("", !0),
              e.details ? (T(), P("div", qE, j(e.details), 1)) : ut("", !0),
              Pn(y.$slots, "content")
            ]),
            g("div", zE, [
              Pn(y.$slots, "actions", {}, () => [
                g("button", {
                  type: "button",
                  class: "btn btn-primary",
                  onClick: h
                }, " Close ")
              ])
            ])
          ])
        ])
      ])) : ut("", !0),
      c.value ? (T(), P("div", jE)) : ut("", !0)
    ]));
  }
}, UE = { class: "row" }, BE = ["data-widget", "data-widget-width"], HE = ["data-widget"], VE = {
  __name: "OperationplanDetails",
  emits: ["opplan-form-changed", "resource-changed"],
  setup(e, { emit: n }) {
    function i(z, ot = {}) {
      let at = [];
      function Ft(Ht, $t, wt) {
        Ht.addEventListener($t, wt), at.push({ el: Ht, event: $t, handler: wt });
      }
      function te(Ht) {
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
              const ie = Lt.selectedReferences || Lt.selectedRows;
              z.loadOperationplans(
                [Lt.reference],
                Lt.status,
                ie,
                window.savedData,
                Lt.forceRefresh || !1
              );
            }
          } else
            z.undo(!0);
        }, W = (Gt, Lt) => {
          const ie = (Gt == null ? void 0 : Gt.detail) || {};
          if (ie.status === !1 && !Lt) {
            if (z._postSaveReference) {
              z._postSaveReference = null;
              return;
            }
            z.undo(!0);
            return;
          }
          if (ie.operationplanData && ie.colModel) {
            z.processAggregatedInfo(ie.operationplanData, ie.colModel);
            return;
          }
          const Xe = ie.selectedRows || [], mn = [];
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
        }, dt = Tl(
          ({ reference: Gt, field: Lt, value: ie }) => {
            z.applyGridCellEdit({ reference: Gt, field: Lt, value: ie }), window.isDataSaved = !1;
          },
          10
        ), It = (Gt) => {
          const Lt = Gt == null ? void 0 : Gt.detail;
          if (Lt && Lt.field && typeof Lt.value < "u")
            try {
              dt({
                reference: Lt.reference,
                field: Lt.field,
                value: Lt.value
              });
            } catch (ie) {
              console.warn(
                "Failed to apply grid cell edit from displayonpanel event",
                ie
              );
            }
        }, se = (Gt) => {
          const Lt = (Gt == null ? void 0 : Gt.detail) || {};
          Lt.field && (window.isDataSaved = !1, z.applyGridCellEdit({
            reference: Lt.reference,
            field: Lt.field,
            value: Lt.value
          }));
        }, ce = () => {
          var Gt;
          return (Gt = ot.onTriggerSave) == null ? void 0 : Gt.call(ot);
        }, Ce = () => {
          var Gt;
          return (Gt = ot.onTriggerCopy) == null ? void 0 : Gt.call(ot);
        }, me = (Gt) => {
          var Lt;
          return (Lt = ot.onTriggerDelete) == null ? void 0 : Lt.call(ot, Gt);
        }, bt = () => z.undo(), St = (Gt) => {
          const Lt = (Gt == null ? void 0 : Gt.detail) || {};
          Lt.mode && z.setMode(Lt.mode);
        }, De = (Gt) => {
          const Lt = (Gt == null ? void 0 : Gt.detail) || {};
          Lt.status && z.setStatus(Lt.status);
        }, ke = Tl(() => {
          try {
            z.dataRowHeight != null && Cn({ height: z.dataRowHeight });
          } catch (Gt) {
            console.warn("Failed to save row height preference", Gt);
          }
        }, 400), Ae = (Gt) => {
          ((Gt == null ? void 0 : Gt.detail) || {}).source === "dragend" && ke();
        }, Ie = (Gt) => {
          var ie;
          const Lt = (Gt == null ? void 0 : Gt.detail) || {};
          !Lt.mode || !Lt.modeChangeFunction || (z.hasChanges ? (ie = ot.onAttemptModeChange) == null || ie.call(ot, Lt) : Lt.modeChangeFunction());
        }, on = (Gt) => {
          const Lt = Gt == null ? void 0 : Gt.detail;
          Lt ? z.setMultipleGanttSelectData(Lt) : z.undo(!0);
        }, Qn = (Gt) => {
          var ie, Xe;
          const Lt = ((ie = Gt == null ? void 0 : Gt.detail) == null ? void 0 : ie.reference) || ((Xe = z.operationplan) == null ? void 0 : Xe.reference);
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
          const ie = ((Gt == null ? void 0 : Gt.detail) || {}).fav || {}, Xe = () => {
            var et;
            const Ge = {};
            if (ie.columns && Array.isArray(ie.columns) && (z.kanbancolumns = ie.columns, window.columns = ie.columns, Ge.columns = ie.columns), typeof ie.grouping < "u" && (z.setGrouping(ie.grouping), window.grouping = ie.grouping, typeof ie.groupingdir < "u" && (z.groupingdir = ie.groupingdir, window.groupingdir = ie.groupingdir, Ge.groupingdir = ie.groupingdir)), ie.widgets) {
              Ge.widgets = ie.widgets;
              try {
                (et = ot.onApplyFavoriteWidgets) == null || et.call(ot, ie.widgets);
              } catch (Yt) {
                console.warn("Failed to apply favorite widgets", Yt);
              }
            }
            Object.keys(Ge).length && Cn(Ge), typeof ie.filter < "u" && xn(ie.filter);
          };
          try {
            z.hasChanges ? (mn = ot.onAttemptModeChange) == null || mn.call(ot, {
              mode: z.mode,
              modeChangeFunction: Xe
            }) : Xe();
          } catch (Ge) {
            console.warn("Failed to apply favorite detail prefs", Ge);
          }
        }, xn = (Gt) => {
          try {
            const Lt = typeof Gt == "string" ? Gt : JSON.stringify(Gt);
            let ie = null;
            try {
              ie = Lt ? JSON.parse(Lt) : null;
            } catch (Xe) {
              console.warn(
                "Failed to parse favorite filter, keeping current filter",
                Xe
              );
              return;
            }
            window.initialfilter = ie, window.thefilter = ie, typeof z.setCurrentFilter == "function" ? z.setCurrentFilter(ie || "") : z.currentFilter = ie || "", z.mode === "kanban" ? z.loadKanbanData(ie) : z.mode && z.mode.startsWith("calendar") && z.loadCalendarData(ie);
          } catch (Lt) {
            console.warn("Failed to apply favorite filter", Lt);
          }
        };
        Ft(Ht, "singleSelect", wt), Ft(Ht, "allSelect", W), Ft(Ht, "processAggregatedInfo", U), Ft(Ht, "displayonpanel", It), Ft(Ht, "gridCellEdited", se), Ft(Ht, "triggerSave", ce), Ft(Ht, "triggerCopy", Ce), Ft(Ht, "triggerDelete", me), Ft(Ht, "triggerUndo", bt), Ft(Ht, "setMode", St), Ft(Ht, "refreshStatus", De), Ft(Ht, "setRowHeight", Ae), Ft(Ht, "attemptModeChange", Ie), Ft(Ht, "multipleGanttSelect", on), Ft(Ht, "saved", Qn), Ft(Ht, "triggerERPExport", Vn), Ft(Ht, "favorite-apply", Jn);
      }
      function Qt() {
        for (const { el: Ht, event: $t, handler: wt } of at)
          Ht.removeEventListener($t, wt);
        at = [];
      }
      return { attach: te, detach: Qt };
    }
    const { t: s } = wn({
      useScope: "global",
      inheritLocale: !0
    }), c = n, h = _e(null), m = Nn(), y = _e(!1), v = _e([]), E = _e(""), C = _e(!1), A = _e([]), x = _e(""), F = _e(""), B = async () => {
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
      const z = A.value, ot = F.value;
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
            ), $(".cbox, #cb_grid.cbox").prop("checked", !1), C.value = !1, A.value = [], m.loadKanbanData();
          },
          error: function(at) {
            if (at.status == 401) {
              location.reload();
              return;
            }
            x.value = at.responseText;
          }
        });
      } catch (at) {
        console.error("Delete failed:", at), x.value = at.message || "Delete failed";
      }
    }, V = _e(0), O = _e({}), D = () => [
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
        widgets: Qt.widgets.map(([Ht, $t]) => [
          Ht,
          { ...$t, collapsed: ot[Ht] ?? $t.collapsed ?? !1 }
        ])
      }))
    })), X = jt(() => (V.value, Q(Sn("widgets"), O.value))), ct = jt(() => m.isKanbanMode), gt = _e(!1), J = _e(!1), Rt = _e(!1), vt = _e(""), Pt = jt(() => m.exporting);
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
    function pt(z) {
      return {
        operationplan: g3,
        inventorygraph: E3,
        inventorydata: N3,
        operationproblems: H3,
        operationresources: l2,
        operationflowplans: G2,
        operationdemandpegging: sx,
        networkstatus: wx,
        downstreamoperationplans: ek,
        upstreamoperationplans: Pk,
        supplyinformation: zk,
        multipleGanttOperationplans: cE
      }[z] || null;
    }
    function be(z) {
      c("opplan-form-changed", z);
    }
    function yt(z) {
      c("resource-changed", z);
    }
    function Mt(z) {
      var at, Ft, te, Qt;
      if (z === "multipleGanttOperationplans")
        return m.multipleGanttSelectData !== null;
      if (z === "operationresources") {
        if (((Ft = (at = m.operationplan) == null ? void 0 : at.loadplans) == null ? void 0 : Ft.length) > 0) return !0;
        if (((te = m.selectedOperationplans) == null ? void 0 : te.length) > 1) {
          for (const Ht of m.selectedOperationplans) {
            const $t = typeof Ht == "string" ? Ht : (Ht == null ? void 0 : Ht.reference) || (Ht == null ? void 0 : Ht.opplanerationplan__reference), wt = $t && ((Qt = m.multiSelectLoadplans) == null ? void 0 : Qt[$t]) || (Ht == null ? void 0 : Ht.loadplans);
            if ((wt == null ? void 0 : wt.length) > 0) return !0;
            const W = (Ht == null ? void 0 : Ht.resource) || (Ht == null ? void 0 : Ht.resources);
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
      return xe(Sn("widgets") || D());
    }
    function de() {
      var te, Qt, Ht, $t;
      const z = Sn("widgets") || [];
      if (typeof window.widget > "u" || typeof window.widget.getConfig != "function")
        return Et();
      const ot = window.widget.getConfig();
      if (!ot || !ot.length) return Et();
      const at = {};
      for (const wt of z)
        for (const [W, U] of ((Qt = (te = wt.cols) == null ? void 0 : te[0]) == null ? void 0 : Qt.widgets) || []) at[W] = U;
      const Ft = /* @__PURE__ */ new Set();
      for (const wt of ot)
        for (const [W] of (($t = (Ht = wt.cols) == null ? void 0 : Ht[0]) == null ? void 0 : $t.widgets) || []) Ft.add(W);
      return xe(
        ot.map((wt) => {
          var dt, It, se, ce, Ce;
          const W = (((It = (dt = wt.cols) == null ? void 0 : dt[0]) == null ? void 0 : It.widgets) || []).filter(([me]) => at[me]).map(([me]) => [me, at[me]]), U = z.find((me) => me.name === wt.name);
          for (const [me, bt] of ((ce = (se = U == null ? void 0 : U.cols) == null ? void 0 : se[0]) == null ? void 0 : ce.widgets) || [])
            Ft.has(me) || W.push([me, bt]);
          return { ...wt, cols: [{ ...((Ce = wt.cols) == null ? void 0 : Ce[0]) || {}, widgets: W }] };
        })
      );
    }
    const qt = /* @__PURE__ */ new WeakMap();
    function he(z) {
      try {
        const ot = z && de();
        if (!ot) return;
        Cn({ widgets: ot }), V.value++, po(() => {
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
              onEnd: he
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
      O.value = ot, Cn({ widgets: z }), V.value++, po(() => {
        try {
          Re();
        } catch (at) {
          console.warn("Failed to re-init widgets after favorite restore", at);
        }
      });
    }
    const ue = i(m, {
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
        z.length > 0 && (v.value = z, E.value = "", y.value = !0);
      },
      onTriggerDelete: (z) => {
        var Ft;
        const ot = m.selectedOperationplans || [], at = ((Ft = z == null ? void 0 : z.detail) == null ? void 0 : Ft.url) || window.url_prefix + "/data/operationplan/operationplan/";
        F.value = at, ot.length === 1 ? location.href = at + encodeURIComponent(ot[0]) + "/delete/" : ot.length > 0 && (A.value = ot, x.value = "", C.value = !0);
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
    }), ye = (z) => {
      const ot = (z == null ? void 0 : z.detail) || {};
      ot.widget && (O.value = {
        ...O.value,
        [ot.widget]: ot.state
      }, po(() => {
        Cn({ widgets: Et() });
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
      ue.attach(z), h.value = z, z.addEventListener("widget-toggle", ye), z.addEventListener("collect-preferences", _t), (ot = Sn("widgets")) != null && ot.length || Cn({ widgets: D() }), Re();
    }), Bp(() => {
      ue.detach(), $e(), h.value && (h.value.removeEventListener("widget-toggle", ye), h.value.removeEventListener(
        "collect-preferences",
        _t
      ));
    }), (z, ot) => (T(), P("div", UE, [
      Ye(da, {
        modelValue: gt.value,
        "onUpdate:modelValue": ot[0] || (ot[0] = (at) => gt.value = at),
        title: w(s)("Save or cancel your changes first"),
        message: w(s)("There are unsaved changes on this page."),
        type: "warning"
      }, {
        actions: an(() => [
          g("button", {
            type: "button",
            class: "btn btn-primary",
            onClick: ne
          }, j(w(s)("Return to page")), 1),
          g("button", {
            type: "button",
            class: "btn btn-danger",
            onClick: ee
          }, j(w(s)("Save")), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message"]),
      Ye(da, {
        modelValue: y.value,
        "onUpdate:modelValue": ot[2] || (ot[2] = (at) => y.value = at),
        title: w(s)("Copy data"),
        message: w(s)("You are about to duplicate %s objects").replace(
          "%s",
          v.value.length
        ),
        details: E.value,
        type: E.value ? "error" : "info"
      }, {
        actions: an(() => [
          g("button", {
            type: "button",
            class: "btn btn-gray",
            onClick: ot[1] || (ot[1] = (at) => y.value = !1)
          }, j(w(s)("Cancel")), 1),
          g("button", {
            type: "button",
            class: "btn btn-primary",
            onClick: B
          }, j(w(s)("Confirm")), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message", "details", "type"]),
      Ye(da, {
        modelValue: C.value,
        "onUpdate:modelValue": ot[4] || (ot[4] = (at) => C.value = at),
        title: w(s)("Delete data"),
        message: w(s)(
          "You are about to delete %s objects AND ALL RELATED RECORDS!"
        ).replace("%s", A.value.length),
        details: x.value,
        type: x.value ? "error" : "warning"
      }, {
        actions: an(() => [
          g("button", {
            type: "button",
            class: "btn btn-gray",
            onClick: ot[3] || (ot[3] = (at) => C.value = !1)
          }, j(w(s)("Cancel")), 1),
          g("button", {
            type: "button",
            class: "btn btn-primary",
            onClick: R
          }, j(w(s)("Confirm")), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message", "details", "type"]),
      Ye(da, {
        modelValue: J.value,
        "onUpdate:modelValue": ot[6] || (ot[6] = (at) => J.value = at),
        title: w(s)("Export"),
        message: w(s)("Export selected records?")
      }, {
        actions: an(() => [
          g("button", {
            type: "button",
            class: "btn btn-gray",
            onClick: ot[5] || (ot[5] = (at) => J.value = !1)
          }, j(Pt.value ? w(s)("Close") : w(s)("Cancel")), 1),
          Pt.value ? ut("", !0) : (T(), P("button", {
            key: 0,
            type: "button",
            class: "btn btn-primary",
            onClick: re
          }, j(w(s)("Confirm")), 1))
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message"]),
      Ye(da, {
        modelValue: w(m).exportSuccess,
        "onUpdate:modelValue": ot[7] || (ot[7] = (at) => w(m).exportSuccess = at),
        title: w(s)("Export successful"),
        message: w(s)("Export successful"),
        type: "info"
      }, null, 8, ["modelValue", "title", "message"]),
      Ye(mh, {
        modelValue: Rt.value,
        "onUpdate:modelValue": ot[8] || (ot[8] = (at) => Rt.value = at),
        title: w(s)("Export message"),
        details: vt.value
      }, null, 8, ["modelValue", "title", "details"]),
      ct.value ? (T(), zn(kE, { key: 0 })) : ut("", !0),
      (T(!0), P(ge, null, Me(X.value, (at) => {
        var Ft, te, Qt;
        return T(), P("div", {
          key: V.value + ":" + at.name,
          class: Se(["widget-list col-12", "col-lg-" + (((Ft = at.cols) == null ? void 0 : Ft[0].width) || "6")]),
          "data-widget": at.name,
          "data-widget-width": ((te = at.cols) == null ? void 0 : te[0].width) || "6"
        }, [
          (Qt = at.cols) != null && Qt[0] ? (T(!0), P(ge, { key: 0 }, Me(at.cols[0].widgets || [], (Ht, $t) => (T(), P(ge, {
            key: Ht[0] || $t
          }, [
            Mt(Ht[0]) ? (T(), P("div", {
              key: 0,
              class: "card widget mb-3",
              "data-widget": Ht[0]
            }, [
              (T(), zn(S0(pt(Ht[0])), {
                widget: Ht,
                onOpplanFormChanged: be,
                onResourceChanged: yt
              }, null, 40, ["widget"]))
            ], 8, HE)) : ut("", !0)
          ], 64))), 128)) : ut("", !0)
        ], 10, BE);
      }), 128))
    ]));
  }
}, WE = { class: "mb-3" }, YE = {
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
    return (s, c) => {
      var h, m, y, v, E;
      return T(), P("main", null, [
        g("div", null, [
          g("div", WE, [
            Ye(VE)
          ]),
          Ye(mh, {
            modelValue: i.value,
            "onUpdate:modelValue": c[0] || (c[0] = (C) => i.value = C),
            title: ((h = w(n).error) == null ? void 0 : h.title) || "Error",
            message: ((m = w(n).error) == null ? void 0 : m.message) || "",
            details: ((y = w(n).error) == null ? void 0 : y.details) || "",
            type: ((v = w(n).error) == null ? void 0 : v.type) || "error",
            "show-details": !!((E = w(n).error) != null && E.details)
          }, null, 8, ["modelValue", "title", "message", "details", "type", "show-details"])
        ])
      ]);
    };
  }
}, _l = (e) => e && typeof e == "object" && !Array.isArray(e), Hl = (e, ...n) => {
  if (!n.length) return e;
  const i = n.shift();
  if (_l(e) && _l(i))
    for (const s in i)
      _l(i[s]) ? (e[s] || Object.assign(e, { [s]: {} }), Hl(e[s], i[s])) : Object.assign(e, { [s]: i[s] });
  return Hl(e, ...n);
}, GE = Hl(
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
function KE(e) {
  return _w({
    globalInjection: !0,
    locale: document.documentElement.lang,
    fallbackLocale: "en",
    messages: e,
    missingWarn: !1,
    fallbackWarn: !1
  });
}
const XE = KE(GE), QE = { show: 500, hide: 100 };
function gh(e) {
  return typeof e == "string" ? { title: e } : { ...e || {} };
}
function bh(e, n) {
  return n.title ?? e.getAttribute("data-bs-title") ?? e.getAttribute("title") ?? "";
}
function yh(e, n) {
  if (e.hasAttribute("data-bs-delay"))
    try {
      return JSON.parse(e.getAttribute("data-bs-delay"));
    } catch {
    }
  return n.delay !== void 0 ? n.delay : { ...QE };
}
function _h(e, n) {
  const i = gh(n);
  return JSON.stringify([
    bh(e, i),
    i.placement ?? e.getAttribute("data-bs-placement") ?? "top",
    i.trigger ?? "hover",
    yh(e, i),
    i.html ?? e.getAttribute("data-bs-html") ?? "false"
  ]);
}
function JE(e, n) {
  const i = gh(n), s = bh(e, i);
  s && e.setAttribute("data-bs-title", s);
  const c = e.getAttribute("data-bs-html");
  return window.bootstrap.Tooltip.getOrCreateInstance(e, {
    container: "body",
    trigger: i.trigger ?? "hover",
    placement: i.placement ?? e.getAttribute("data-bs-placement") ?? "top",
    delay: yh(e, i),
    html: i.html ?? c === "true"
  });
}
function ZE(e) {
  return e == null || e === !1 ? !1 : typeof e == "string" ? e !== "" : e.title !== null && e.title !== void 0 && e.title !== "";
}
function tS(e) {
  return vh(e).some(
    (n) => n.classList.contains("show") || n.getAttribute("aria-expanded") === "true"
  );
}
function Ip(e, n) {
  var s;
  const i = window.bootstrap.Tooltip.getInstance(e);
  if (i && i.dispose(), e.removeAttribute("data-bs-original-title"), !ZE(n)) {
    e._vTooltipSig = null;
    return;
  }
  JE(e, n), tS(e) && ((s = window.bootstrap.Tooltip.getInstance(e)) == null || s.disable()), e._vTooltipSig = _h(e, n);
}
function vh(e) {
  var n;
  return (n = e.matches) != null && n.call(e, '[data-bs-toggle="dropdown"]') ? [e] : [...e.querySelectorAll('[data-bs-toggle="dropdown"]')];
}
function Fp(e) {
  const n = vh(e);
  if (!n.length)
    return null;
  const i = () => {
    const c = window.bootstrap.Tooltip.getInstance(e);
    c && (c.hide(), c.disable());
  }, s = () => {
    var c;
    (c = window.bootstrap.Tooltip.getInstance(e)) == null || c.enable();
  };
  return n.forEach((c) => {
    c.addEventListener("show.bs.dropdown", i), c.addEventListener("hide.bs.dropdown", s);
  }), () => {
    n.forEach((c) => {
      c.removeEventListener("show.bs.dropdown", i), c.removeEventListener("hide.bs.dropdown", s);
    });
  };
}
function vl(e) {
  typeof e._vTooltipDropdownCleanup == "function" && (e._vTooltipDropdownCleanup(), e._vTooltipDropdownCleanup = null);
}
const eS = {
  mounted(e, n) {
    window.bootstrap && (Ip(e, n.value), vl(e), e._vTooltipDropdownCleanup = Fp(e));
  },
  updated(e, n) {
    window.bootstrap && (_h(e, n.value) !== e._vTooltipSig && Ip(e, n.value), vl(e), e._vTooltipDropdownCleanup = Fp(e));
  },
  unmounted(e) {
    if (vl(e), !window.bootstrap) return;
    const n = window.bootstrap.Tooltip.getInstance(e);
    n && n.dispose(), e._vTooltipSig = null;
  }
}, wh = "operationplan:mount-request", xh = "operationplan:mounted", kh = "operationplan:unmount-request", Eh = "operationplan:unmounted", Bo = C0({
  dirty: {}
});
function pa(e) {
  return String(e).padStart(2, "0");
}
function nS(e) {
  const n = e instanceof Date ? e : new Date(e);
  return `${n.getFullYear()}-${pa(n.getMonth() + 1)}-${pa(n.getDate())} ${pa(n.getHours())}:${pa(n.getMinutes())}:${pa(n.getSeconds())}`;
}
function rS(e, n, i, s = {}) {
  if (!e || !n) return;
  const c = i instanceof Date ? nS(i) : i, h = Bo.dirty[e] || { id: e };
  s.hasOperationplanReference && (h.operationplan__reference = e), h[n] = c, Bo.dirty[e] = h;
}
function qp() {
  Bo.dirty = {};
}
function oS() {
  return Object.values(Bo.dirty);
}
function aS() {
  return Object.keys(Bo.dirty).length > 0;
}
const iS = 864e5;
function es() {
  return typeof window < "u" ? window.moment : void 0;
}
function Wo(e) {
  const n = es();
  if (!n) return null;
  const i = n(e);
  return typeof i.locale == "function" ? i.locale("en") : i;
}
function Hi(e) {
  return String(e).padStart(2, "0");
}
function zp(e) {
  const n = es();
  return n ? n(e).format("YYYY-MM-DD HH:MM:SS") : `${e.getFullYear()}-${Hi(e.getMonth() + 1)}-${Hi(e.getDate())} 00:00:00`;
}
function zo(e) {
  const n = new Date(e);
  return n.setHours(0, 0, 0, 0), n;
}
function jr(e, n) {
  return e.getFullYear() === n.getFullYear() && e.getMonth() === n.getMonth() && e.getDate() === n.getDate();
}
function wl(e) {
  return `${e.getFullYear()}-${Hi(e.getMonth() + 1)}-${Hi(e.getDate())}`;
}
const sS = {
  calendarmonth: { months: 1 },
  calendarweek: { days: 7 },
  calendarday: { days: 1 }
};
function lS(e, n, i) {
  const s = sS[e] || { days: 1 }, c = new Date(n), h = c.getFullYear() + i * (s.years || 0), m = c.getMonth() + i * (s.months || 0), y = c.getDate() + i * (s.days || 0);
  if (c.setFullYear(h, m, y), e === "calendarmonth") {
    const v = new Date(h, m + 1, 1);
    if (v.getTime() <= c.getTime())
      return new Date(v - iS);
  }
  return c;
}
function uS(e) {
  const n = e.getFullYear(), i = e.getMonth(), s = new Date(n, i, 1), c = 1 - s.getDay(), h = c > 0 ? 7 - c : -c, m = new Date(s);
  h > 0 && m.setDate(-h + 1);
  const y = new Date(m);
  return y.setDate(y.getDate() + 42), { start: m, end: y };
}
function cS(e) {
  const n = e.getFullYear(), i = e.getMonth(), s = e.getDate(), c = e.getDay(), h = new Date(n, i, s - c), m = new Date(n, i, s - c + 7);
  return { start: h, end: m };
}
function dS(e) {
  const n = e.getFullYear(), i = e.getMonth(), s = e.getDate();
  return {
    start: new Date(n, i, s),
    end: new Date(n, i, s + 1)
  };
}
function pS(e, n) {
  return e === "calendarmonth" ? uS(n) : e === "calendarweek" ? cS(n) : dS(n);
}
function xl(e, n) {
  const i = new Array(n), s = new Date(e);
  s.setHours(12);
  let c = 0;
  for (; c < n; )
    i[c++] = new Date(s), s.setDate(s.getDate() + 1);
  return i;
}
function Sh(e) {
  const n = new Date(e.getFullYear(), 0, 1).getDay(), i = new Date(
    e.getFullYear(),
    0,
    (n <= 4 ? 5 : 12) - n
  ), c = new Date(
    e.getFullYear(),
    e.getMonth(),
    e.getDate() + (4 - e.getDay())
  ) - i;
  return 1 + Math.round(c / 6048e5);
}
function fS(e) {
  const n = e.start, i = n.getDate(), s = (n.getMonth() + (i !== 1 ? 1 : 0)) % 12, c = n.getFullYear() + (i !== 1 && s === 0 ? 1 : 0), h = new Date(c, s, 1), m = Wo(h);
  return m ? m.format("MMMM YYYY") : h.toDateString();
}
function hS(e) {
  const n = Wo(e.start);
  return `${n ? n.format("MMMM YYYY") : e.start.toDateString()}, Week ${Sh(e.start)}`;
}
function mS(e) {
  const n = Wo(e.start);
  return n ? n.format("MMMM DD, YYYY") : e.start.toDateString();
}
function gS(e, n) {
  return e === "calendarmonth" ? fS(n) : e === "calendarweek" ? hS(n) : mS(n);
}
function bS(e) {
  const n = Wo(e);
  return n ? n.format("ddd") : e.toDateString().slice(0, 3);
}
function yS(e) {
  const n = Wo(e);
  return n ? n.format("D") : String(e.getDate());
}
function _S(e) {
  const n = Wo(e);
  return n ? n.format("ddd D") : e.toDateString();
}
function Ch(e) {
  if (!e) return "";
  const n = es();
  return n ? n(e).format(window.dateformat || "YYYY-MM-DD") : new Date(e).toLocaleDateString();
}
function vS(e) {
  if (!e) return "";
  const n = es();
  if (!n) return new Date(e).toLocaleString();
  const i = n(e);
  return i.year() > 1971 ? i.format(window.datetimeformat || "YYYY-MM-DD HH:mm:ss") : "";
}
function Vl(e, n = 6) {
  if (e == null || e === "") return "";
  const i = typeof window < "u" ? window.grid : void 0;
  if (i && typeof i.formatNumber == "function")
    return i.formatNumber(e, n);
  const s = Number(e);
  return Number.isNaN(s) ? String(e) : String(s);
}
function wS(e) {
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
      return ["rgba(0,128,0,0.5)", -i + " " + Mi("days early")];
    if (i === 0)
      return ["rgba(0,128,0,0.5)", Mi("on time")];
    if (i > 0)
      return n > 100 || n < 0 ? ["rgba(255,0,0,0.5)", i + " " + Mi("days late")] : [
        "rgba(255," + Math.round(n / 100 * 255) + ",0,0.5)",
        i + " " + Mi("days late")
      ];
  }
  return [void 0, ""];
}
function Mi(e) {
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
function Vi(e) {
  return e.enddate || e.operationplan__enddate || null;
}
function xS(e, n) {
  const i = yo(e);
  if (!i) return !1;
  const s = new Date(i);
  return n instanceof Date ? jr(s, n) : jr(s, n.date);
}
function kS(e, n) {
  let i = Vi(e);
  if (!i) return !1;
  i = new Date(i);
  const s = yo(e);
  return s && i > new Date(s) && (i = new Date(i - 1)), n instanceof Date ? jr(i, n) : jr(i, n.date);
}
function ES(e, n, i, s = null) {
  const c = n instanceof Date ? n : n.date, h = yo(e), m = Vi(e), y = () => {
    if (!m) return null;
    const v = new Date(m);
    return h && v > new Date(h) ? new Date(v - 1) : v;
  };
  switch (i) {
    case "start":
      return h ? jr(new Date(h), c) : !1;
    case "end": {
      const v = y();
      return v ? jr(v, c) : !1;
    }
    case "start_end": {
      const v = y();
      return (h ? jr(new Date(h), c) : !1) || (v ? jr(v, c) : !1);
    }
    case "duration": {
      const v = s && s.start ? new Date(s.start) : null, E = h ? new Date(h) : v ? new Date(v) : null;
      if (!E) return !1;
      const C = v && E < v ? new Date(v) : E, A = m ? new Date(m) : new Date(E);
      let x = A;
      A > E && (x = new Date(A.getTime() - 1));
      const F = zo(C), B = zo(x), R = zo(new Date(c));
      return R.getTime() >= F.getTime() && R.getTime() <= B.getTime();
    }
    default:
      return !0;
  }
}
function SS(e, n) {
  const i = yo(e) ? new Date(yo(e)) : null, s = Vi(e) ? new Date(Vi(e)) : null, c = n.start, h = n.end;
  return !((s || i) <= c || (i || s) >= h);
}
function CS(e, n) {
  const i = yo(e), s = yo(n);
  return (i ? new Date(i).getTime() : 0) - (s ? new Date(s).getTime() : 0);
}
const OS = ["value"], DS = ["value"], MS = ["value"], RS = ["value"], TS = { key: 1 }, Gn = {
  __name: "CardField",
  props: {
    opplan: { type: Object, required: !0 },
    field: { type: String, required: !0 },
    kind: { type: String, default: "quantity" },
    editable: { type: Boolean, default: !1 },
    changeCard: { type: Function, required: !0 }
  },
  setup(e) {
    const n = e, i = _e(void 0), s = jt(
      () => Object.prototype.hasOwnProperty.call(
        n.opplan,
        "operationplan__" + n.field
      ) ? "operationplan__" + n.field : n.field
    ), c = jt(() => !!n.opplan.selected), h = jt(
      () => !!(n.opplan.__dirty && n.opplan.__dirty[s.value])
    ), m = jt(() => n.opplan[s.value]), y = jt(() => n.kind !== "remark" ? !0 : !!(m.value || n.editable && c.value)), v = jt(() => n.kind === "quantity" ? Vl(m.value !== void 0 ? m.value : 0) : n.kind === "datetime" ? vS(m.value) : Ch(m.value));
    function E(x) {
      return String(x).padStart(2, "0");
    }
    function C(x) {
      if (!x) return "";
      const F = new Date(x);
      if (Number.isNaN(F.getTime())) return "";
      const B = `${F.getFullYear()}-${E(F.getMonth() + 1)}-${E(F.getDate())}`;
      return n.kind === "date" ? B : `${B}T${E(F.getHours())}:${E(F.getMinutes())}`;
    }
    function A(x) {
      n.changeCard(n.opplan, s.value, i.value, x);
    }
    return (x, F) => y.value ? (T(), P("p", {
      key: 0,
      class: Se({ dirty: h.value })
    }, [
      e.editable && c.value ? (T(), P(ge, { key: 0 }, [
        e.kind === "quantity" ? (T(), P("input", {
          key: 0,
          class: "form-control",
          type: "number",
          step: "0",
          min: "0",
          value: m.value,
          onFocus: F[0] || (F[0] = (B) => i.value = m.value),
          onChange: F[1] || (F[1] = (B) => A(B.target.value))
        }, null, 40, OS)) : e.kind === "date" ? (T(), P("input", {
          key: 1,
          class: "form-control",
          type: "date",
          value: C(m.value),
          onFocus: F[2] || (F[2] = (B) => i.value = m.value),
          onChange: F[3] || (F[3] = (B) => A(B.target.value))
        }, null, 40, DS)) : e.kind === "datetime" ? (T(), P("input", {
          key: 2,
          class: "form-control",
          type: "datetime-local",
          value: C(m.value),
          onFocus: F[4] || (F[4] = (B) => i.value = m.value),
          onChange: F[5] || (F[5] = (B) => A(B.target.value))
        }, null, 40, MS)) : (T(), P("input", {
          key: 3,
          class: "form-control",
          value: m.value,
          onFocus: F[6] || (F[6] = (B) => i.value = m.value),
          onChange: F[7] || (F[7] = (B) => A(B.target.value))
        }, null, 40, RS))
      ], 64)) : (T(), P("span", TS, j(v.value), 1))
    ], 2)) : ut("", !0);
  }
}, LS = ["data-reference", "draggable"], PS = { key: 0 }, AS = {
  key: 0,
  class: "badge bg-danger float-end"
}, NS = {
  key: 1,
  class: "fa fa-step-backward"
}, $S = ["title"], IS = {
  key: 2,
  class: "fa fa-step-forward"
}, FS = {
  key: 4,
  class: "btn-group",
  role: "group"
}, qS = ["title", "onClick"], zS = ["title", "onClick"], jS = ["href"], US = { key: 0 }, BS = ["href"], HS = ["href"], VS = { key: 1 }, WS = {
  key: 0,
  class: "badge bg-danger float-end"
}, YS = {
  key: 1,
  class: "fa fa-step-backward"
}, GS = ["title"], KS = {
  key: 2,
  class: "fa fa-step-forward"
}, XS = {
  key: 4,
  class: "btn-group",
  role: "group"
}, QS = ["title", "onClick"], JS = ["title", "onClick"], ZS = ["href"], tC = { key: 0 }, eC = ["href"], nC = ["href"], rC = { key: 2 }, oC = {
  key: 0,
  class: "badge bg-danger float-end"
}, aC = {
  key: 1,
  class: "fa fa-step-backward"
}, iC = ["title"], sC = {
  key: 2,
  class: "fa fa-step-forward"
}, lC = {
  key: 4,
  class: "btn-group",
  role: "group"
}, uC = ["title", "onClick"], cC = ["title", "onClick"], dC = { key: 0 }, pC = ["href"], fC = { key: 1 }, hC = ["href"], mC = { key: 2 }, gC = {
  key: 3,
  "data-no-drag": ""
}, bC = ["title"], yC = ["href"], _C = { key: 0 }, vC = {
  key: 4,
  "data-no-drag": ""
}, wC = ["title"], xC = { key: 0 }, kC = ["href"], EC = { key: 1 }, SC = ["href"], kl = {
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
    ), c = jt(
      () => Object.prototype.hasOwnProperty.call(n.opplan, "operationplan__status")
    ), h = jt(
      () => n.editable && !!n.opplan.selected
    );
    function m(B) {
      return ae(B);
    }
    function y(B, R) {
      return xS(B, R);
    }
    function v(B, R) {
      return kS(B, R);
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
    function A(B) {
      return typeof window < "u" && typeof window.admin_escape == "function" ? window.admin_escape(B) : encodeURIComponent(B ?? "");
    }
    function x(B, R) {
      return `${typeof window < "u" && window.url_prefix || ""}/detail/input/${B}/${A(R)}/`;
    }
    function F(B, R, V) {
      n.changeCard(n.opplan, B, R, V);
    }
    return (B, R) => (T(), P("div", {
      class: Se(["card", {
        "calendar-event-inner": (e.mode === "calendarweek" || e.mode === "calendarday") && e.calendarmode === "duration",
        active: !!e.opplan.selected,
        dirty: !!e.opplan.dirty
      }]),
      style: _r({ "overflow-y": "hidden", "background-color": e.opplan.color }),
      "data-reference": e.opplan.id || e.opplan.reference,
      draggable: e.editable
    }, [
      s.value === "PO" ? (T(), P("div", PS, [
        g("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (T(), P("span", AS, j(m("unsaved")), 1)) : ut("", !0),
          y(e.opplan, e.dt) ? (T(), P("i", NS)) : ut("", !0),
          R[11] || (R[11] = Bt("  ", -1)),
          g("i", {
            class: "fa fa-shopping-cart",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Purchase Order")
          }, null, 8, $S),
          R[12] || (R[12] = Bt("  ", -1)),
          g("strong", null, j(e.opplan.operationplan__reference || e.opplan.reference), 1),
          R[13] || (R[13] = Bt("  ", -1)),
          v(e.opplan, e.dt) ? (T(), P("i", IS)) : ut("", !0),
          R[14] || (R[14] = Bt("  ", -1)),
          h.value ? ut("", !0) : (T(), P("i", {
            key: 3,
            class: Se(C.value),
            "aria-hidden": "true"
          }, null, 2)),
          h.value ? (T(), P("span", FS, [
            (T(), P(ge, null, Me(i, (V) => (T(), P(ge, { key: V }, [
              c.value ? (T(), P("button", {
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
                g("i", {
                  class: Se(E(V))
                }, null, 2)
              ], 10, zS)) : (T(), P("button", {
                key: 0,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.status === V }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: m(V),
                onClick: Ee((O) => F("status", e.opplan.status, V), ["stop"])
              }, [
                g("i", {
                  class: Se(E(V))
                }, null, 2)
              ], 10, qS))
            ], 64))), 64))
          ])) : ut("", !0)
        ]),
        g("p", null, [
          Bt(j(e.opplan.item__name || e.opplan.item) + "  ", 1),
          g("a", {
            href: x("item", e.opplan.item__name || e.opplan.item),
            onClick: R[0] || (R[0] = Ee(() => {
            }, ["stop"]))
          }, [...R[15] || (R[15] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, jS)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), P("p", US, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ut("", !0),
        g("p", null, [
          Bt(j(e.opplan.location) + "  ", 1),
          g("a", {
            href: x("location", e.opplan.location),
            onClick: R[1] || (R[1] = Ee(() => {
            }, ["stop"]))
          }, [...R[16] || (R[16] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, BS)
        ]),
        g("p", null, [
          Bt(j(e.opplan.operationplan__supplier || e.opplan.supplier) + "  ", 1),
          g("a", {
            href: x("supplier", e.opplan.supplier),
            onClick: R[2] || (R[2] = Ee(() => {
            }, ["stop"]))
          }, [...R[17] || (R[17] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, HS)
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
      ])) : s.value === "DO" ? (T(), P("div", VS, [
        g("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (T(), P("span", WS, j(m("unsaved")), 1)) : ut("", !0),
          y(e.opplan, e.dt) ? (T(), P("i", YS)) : ut("", !0),
          R[18] || (R[18] = Bt("  ", -1)),
          g("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Distribution Order")
          }, null, 8, GS),
          R[19] || (R[19] = Bt("  ", -1)),
          g("strong", null, j(e.opplan.operationplan__reference || e.opplan.reference), 1),
          R[20] || (R[20] = Bt("  ", -1)),
          v(e.opplan, e.dt) ? (T(), P("i", KS)) : ut("", !0),
          R[21] || (R[21] = Bt("  ", -1)),
          h.value ? ut("", !0) : (T(), P("i", {
            key: 3,
            class: Se(C.value),
            "aria-hidden": "true"
          }, null, 2)),
          h.value ? (T(), P("span", XS, [
            (T(), P(ge, null, Me(i, (V) => (T(), P(ge, { key: V }, [
              c.value ? (T(), P("button", {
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
                g("i", {
                  class: Se(E(V))
                }, null, 2)
              ], 10, JS)) : (T(), P("button", {
                key: 0,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.status === V }]),
                title: m(V),
                onClick: Ee((O) => F("status", e.opplan.status, V), ["stop"])
              }, [
                g("i", {
                  class: Se(E(V))
                }, null, 2)
              ], 10, QS))
            ], 64))), 64))
          ])) : ut("", !0)
        ]),
        g("p", null, [
          Bt(j(e.opplan.item__name || e.opplan.item) + "  ", 1),
          g("a", {
            href: x("item", e.opplan.item__name || e.opplan.item),
            onClick: R[3] || (R[3] = Ee(() => {
            }, ["stop"]))
          }, [...R[22] || (R[22] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, ZS)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), P("p", tC, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ut("", !0),
        g("p", null, [
          Bt(j(e.opplan.operationplan__origin || e.opplan.origin) + "  ", 1),
          g("a", {
            href: x("location", e.opplan.operationplan__origin || e.opplan.origin),
            onClick: R[4] || (R[4] = Ee(() => {
            }, ["stop"]))
          }, [...R[23] || (R[23] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, eC)
        ]),
        g("p", null, [
          Bt(j(e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location) + "  ", 1),
          g("a", {
            href: x(
              "location",
              e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location
            ),
            onClick: R[5] || (R[5] = Ee(() => {
            }, ["stop"]))
          }, [...R[24] || (R[24] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, nC)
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
      ])) : s.value === "MO" || s.value === "WO" ? (T(), P("div", rC, [
        g("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (T(), P("span", oC, j(m("unsaved")), 1)) : ut("", !0),
          y(e.opplan, e.dt) ? (T(), P("i", aC)) : ut("", !0),
          R[25] || (R[25] = Bt("  ", -1)),
          g("i", {
            class: "fa fa-wrench",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Manufacturing Order")
          }, null, 8, iC),
          R[26] || (R[26] = Bt("  ", -1)),
          g("strong", null, j(e.opplan.operationplan__reference || e.opplan.reference), 1),
          R[27] || (R[27] = Bt("  ", -1)),
          v(e.opplan, e.dt) ? (T(), P("i", sC)) : ut("", !0),
          R[28] || (R[28] = Bt("  ", -1)),
          h.value ? ut("", !0) : (T(), P("i", {
            key: 3,
            class: Se(C.value),
            "aria-hidden": "true"
          }, null, 2)),
          h.value ? (T(), P("span", lC, [
            (T(), P(ge, null, Me(i, (V) => (T(), P(ge, { key: V }, [
              c.value ? (T(), P("button", {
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
                g("i", {
                  class: Se(E(V))
                }, null, 2)
              ], 10, cC)) : (T(), P("button", {
                key: 0,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.status === V }]),
                title: m(V),
                onClick: Ee((O) => F("status", e.opplan.status, V), ["stop"])
              }, [
                g("i", {
                  class: Se(E(V))
                }, null, 2)
              ], 10, uC))
            ], 64))), 64))
          ])) : ut("", !0)
        ]),
        e.opplan.item__name || e.opplan.operationplan__item__name ? (T(), P("p", dC, [
          Bt(j(e.opplan.item__name || e.opplan.operationplan__item__name) + "  ", 1),
          g("a", {
            href: x("item", e.opplan.item__name || e.opplan.operationplan__item__name),
            onClick: R[6] || (R[6] = Ee(() => {
            }, ["stop"]))
          }, [...R[29] || (R[29] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, pC)
        ])) : ut("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), P("p", fC, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ut("", !0),
        g("p", null, [
          Bt(j(e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation) + "  ", 1),
          g("a", {
            href: x(
              "operation",
              e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation
            ),
            onClick: R[7] || (R[7] = Ee(() => {
            }, ["stop"]))
          }, [...R[30] || (R[30] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, hC)
        ]),
        e.opplan.operation__description || e.opplan.operationplan__operation__description ? (T(), P("p", mC, j(e.opplan.operation__description || e.opplan.operationplan__operation__description) + "  ", 1)) : ut("", !0),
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
      ])) : s.value === "STCK" ? (T(), P("div", gC, [
        g("p", null, [
          g("i", {
            class: "fa fa-box",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Stock")
          }, null, 8, bC),
          R[32] || (R[32] = Bt("  ", -1)),
          g("strong", null, j(e.opplan.item__name) + " @ " + j(e.opplan.location), 1),
          R[33] || (R[33] = Bt("  ", -1)),
          g("a", {
            href: x(
              "buffer",
              (e.opplan.item__name || e.opplan.item) + " @ " + e.opplan.location
            ),
            onClick: R[8] || (R[8] = Ee(() => {
            }, ["stop"]))
          }, [...R[31] || (R[31] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, yC)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), P("p", _C, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ut("", !0),
        g("p", null, j(w(Vl)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : s.value === "DLVR" ? (T(), P("div", vC, [
        g("p", null, [
          g("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Delivery")
          }, null, 8, wC),
          R[34] || (R[34] = Bt("  ", -1)),
          g("strong", null, j(e.opplan.demands && e.opplan.demands[0] ? e.opplan.demands[0][1] : ""), 1)
        ]),
        e.opplan.item__name ? (T(), P("p", xC, [
          Bt(j(e.opplan.item) + "  ", 1),
          g("a", {
            href: x("item", e.opplan.item__name),
            onClick: R[9] || (R[9] = Ee(() => {
            }, ["stop"]))
          }, [...R[35] || (R[35] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, kC)
        ])) : ut("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), P("p", EC, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ut("", !0),
        g("p", null, [
          Bt(j(e.opplan.location) + "  ", 1),
          g("a", {
            href: x("location", e.opplan.location),
            onClick: R[10] || (R[10] = Ee(() => {
            }, ["stop"]))
          }, [...R[36] || (R[36] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, SC)
        ]),
        g("p", null, j(w(Ch)(e.opplan.operationplan__enddate || e.opplan.enddate)), 1),
        g("p", null, j(w(Vl)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : ut("", !0)
    ], 14, LS));
  }
}, CC = {
  key: 0,
  class: "text-center mt-3"
}, OC = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, DC = { key: 2 }, MC = { class: "row calendar-navbar" }, RC = { class: "col-auto me-auto ver-align-middle" }, TC = { key: 0 }, LC = {
  class: "dropdown-toggle form-control",
  style: { width: "auto" },
  type: "button",
  name: "grouping",
  "data-bs-toggle": "dropdown"
}, PC = {
  class: "dropdown-menu",
  "aria-labelledby": "grouping"
}, AC = ["onClick"], NC = { class: "col-1 hor-align-right ver-align-middle" }, $C = { class: "calendar-header col-2" }, IC = { class: "badge bg-primary" }, FC = {
  key: 0,
  style: { "font-size": "65%" }
}, qC = { class: "col-1 alignleft ver-align-middle" }, zC = { class: "col-auto ms-auto ver-align-middle" }, jC = { class: "dropdown" }, UC = {
  class: "form-control dropdown-toggle w-auto",
  type: "button",
  "aria-expanded": "false",
  name: "calmode",
  "data-bs-toggle": "dropdown"
}, BC = {
  class: "dropdown-menu",
  "aria-labelledby": "calmode"
}, HC = { key: 0 }, VC = { class: "table table-bordered table-fixed monthview-datetable" }, WC = {
  class: "calendar-week-column text-center",
  title: "week number"
}, YC = { class: "table table-bordered table-fixed monthview-datetable" }, GC = ["data-row"], KC = ["rowspan"], XC = { class: "calendar-week-column text-center" }, QC = ["data-date", "onDrop"], JC = ["onClick", "onDragstart"], ZC = { key: 1 }, tO = { class: "table table-bordered table-fixed weekview-header" }, eO = { class: "table table-bordered table-fixed" }, nO = ["data-row"], rO = { key: 0 }, oO = ["data-date", "onDrop"], aO = ["onClick", "onDragstart"], iO = { key: 2 }, sO = { class: "table table-bordered table-fixed" }, lO = ["data-row"], uO = { key: 0 }, cO = ["data-date"], dO = ["onClick"], pO = {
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
    const n = e, i = jt(() => "calendar" + n.calendarMode), s = _e(!0), c = _e(null), h = _e([]), m = _e(0), y = _e(null), v = _e(ee()), E = _e(!0), C = _e({}), A = jt(() => Object.keys(C.value).length > 0), x = typeof window < "u" && window.preferences || {}, F = _e(
      x.grouping ?? Sn("grouping", null) ?? null
    ), B = _e(
      x.groupingdir || Sn("groupingdir", "asc") || "asc"
    ), R = _e(
      x.calendarmode || Sn("calendarmode", null) || n.defaultCalendarmode || "duration"
    ), V = jt(() => ({
      start: ae("View start events"),
      end: ae("View end events"),
      start_end: ae("View start and end events"),
      duration: ae("View full duration")
    }));
    function O() {
      if (n.anchorDate) {
        const _t = new Date(n.anchorDate);
        if (!Number.isNaN(_t.getTime())) return zo(_t);
      }
      if (typeof window < "u" && window.currentdate) {
        const _t = new Date(window.currentdate);
        if (!Number.isNaN(_t.getTime())) return zo(_t);
      }
      return zo(/* @__PURE__ */ new Date());
    }
    const D = _e(O()), Q = jt(
      () => pS(i.value, D.value)
    ), X = jt(() => gS(i.value, Q.value)), ct = jt(() => Q.value.start), gt = jt(
      () => xl(Q.value.start, 7).map((_t) => bS(_t))
    ), J = jt(
      () => xl(Q.value.start, 7).map((_t) => ({
        date: _t,
        key: wl(_t),
        label: _S(_t)
      }))
    ), Rt = jt(() => {
      const _t = xl(Q.value.start, 42), z = Q.value.start, ot = z.getDate(), at = (z.getMonth() + (ot !== 1 ? 1 : 0)) % 12, Ft = _t.map((Qt) => ({
        date: Qt,
        key: wl(Qt),
        label: yS(Qt),
        secondary: Qt.getMonth() !== at
      })), te = [];
      for (let Qt = 0; Qt < 6; Qt++) {
        const Ht = Ft.slice(Qt * 7, Qt * 7 + 7);
        te.push({ days: Ht, week: Sh(Ht[3].date) });
      }
      return te;
    }), vt = jt(
      () => h.value.filter((_t) => SS(_t, Q.value))
    ), Pt = jt(() => {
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
        (ot) => (!F.value || (ot[F.value] || "") === (z || "")) && ES(ot, _t, R.value, Q.value)
      ).sort(CS) : [];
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
    function pt() {
      const _t = n.store && n.store.base || "/spa", z = n.store && n.store.prefix || "";
      return n.reportPath === _t || n.reportPath.startsWith(_t + "/") ? z + n.reportPath.slice(_t.length) : z + n.reportPath;
    }
    function be(_t) {
      const z = { ..._t };
      return z.type = z.operationplan__type || z.type || (typeof window < "u" ? window.default_operationplan_type : void 0), Object.prototype.hasOwnProperty.call(z, "enddate") && (z.enddate = new Date(z.enddate)), Object.prototype.hasOwnProperty.call(z, "operationplan__enddate") && (z.operationplan__enddate = new Date(z.operationplan__enddate), z.enddate = z.operationplan__enddate), Object.prototype.hasOwnProperty.call(z, "startdate") && (z.startdate = new Date(z.startdate)), Object.prototype.hasOwnProperty.call(z, "operationplan__startdate") && (z.operationplan__startdate = new Date(z.operationplan__startdate), z.startdate = z.operationplan__startdate), Object.prototype.hasOwnProperty.call(z, "quantity") && (z.quantity = parseFloat(z.quantity)), Object.prototype.hasOwnProperty.call(z, "operationplan__quantity") && (z.operationplan__quantity = parseFloat(z.operationplan__quantity)), Object.prototype.hasOwnProperty.call(z, "quantity_completed") && (z.quantity_completed = parseFloat(z.quantity_completed)), Object.prototype.hasOwnProperty.call(
        z,
        "operationplan__quantity_completed"
      ) && (z.operationplan__quantity_completed = parseFloat(
        z.operationplan__quantity_completed
      )), Object.prototype.hasOwnProperty.call(z, "operationplan__status") && (z.status = z.operationplan__status), Object.prototype.hasOwnProperty.call(z, "operationplan__origin") && (z.origin = z.operationplan__origin), [z.color, z.inventory_status] = wS(z), z.id === void 0 && z.operationplan__reference !== void 0 && (z.id = z.operationplan__reference), z.reference === void 0 && z.operationplan__reference !== void 0 && (z.reference = z.operationplan__reference), z;
    }
    async function yt() {
      s.value = !0, c.value = null;
      try {
        const _t = n.search || "", z = new URLSearchParams(
          _t.startsWith("?") ? _t.slice(1) : _t
        );
        z.set("format", "calendar"), z.set("calendarstart", zp(Q.value.start)), z.set("calendarend", zp(Q.value.end));
        const ot = typeof window < "u" && window.preferences || {};
        if (!z.has("sidx") && ot.sidx && z.set("sidx", ot.sidx), !z.has("sord") && ot.sord && z.set("sord", ot.sord), !z.has("filters")) {
          const $t = typeof window < "u" && (window.thefilter || window.initialfilter) || null;
          $t && z.set("filters", typeof $t == "string" ? $t : JSON.stringify($t));
        }
        const at = `${pt()}?${z.toString()}`.replace(/^\//, ""), Ft = await vr.getCalendarData(at), te = Ft && Ft.responseData ? Ft.responseData : Ft, Qt = te && te.value !== void 0 ? te.value : te, Ht = Qt && Qt.rows || [];
        m.value = Qt && Qt.records || Ht.length, Sf(Qt, window.reportkey), h.value = Ht.map(be).filter(($t) => $t.reference || $t.id), y.value && !h.value.some(($t) => $t === y.value) && (y.value = null);
      } catch (_t) {
        c.value = _t;
      } finally {
        s.value = !1;
      }
    }
    function Mt(_t) {
      D.value = lS(
        i.value,
        D.value,
        _t
      ), yt();
    }
    function re(_t) {
      F.value = _t, Cn({ grouping: _t }), yt();
    }
    function xe(_t) {
      B.value = _t, Cn({ groupingdir: _t });
    }
    function Et(_t) {
      R.value = _t, Cn({ calendarmode: _t });
    }
    function de() {
      if (typeof document > "u") return;
      const _t = document.getElementById("save"), z = document.getElementById("undo");
      _t && (_t.classList.remove("btn-primary", "btn-danger"), _t.classList.add("btn-danger"), _t.disabled = !1), z && (z.classList.remove("btn-primary", "btn-danger"), z.classList.add("btn-danger"), z.disabled = !1);
    }
    function qt(_t, z, ot, at) {
      Object.prototype.hasOwnProperty.call(_t, z + "Original") || (_t[z + "Original"] = ot), _t.dirty = !0, _t.__dirty || (_t.__dirty = {}), _t.__dirty[z] = !0, at !== void 0 && (_t[z] = at);
      const Ft = _t.id || _t.reference;
      rS(Ft, z, at, {
        hasOperationplanReference: Object.prototype.hasOwnProperty.call(
          _t,
          "operationplan__reference"
        )
      }), de();
    }
    function he(_t) {
      if (y.value) {
        if (y.value.reference && y.value.reference === _t.reference && _t.selected || y.value.operationplan__reference && y.value.operationplan__reference === _t.reference && _t.selected)
          return;
        delete y.value.selected;
      }
      _t.selected = !0, y.value = _t;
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
      let Ht = Qt ? Qt.getAttribute("data-row") : te;
      if (F.value === "resource" && te === Ht && ot.getTime() === at.getTime()) {
        _t.preventDefault();
        return;
      } else if (F.value !== "resource" && ot.getTime() === at.getTime()) {
        _t.preventDefault(), Ht = te;
        return;
      }
      for (const $t of h.value) {
        if (($t.id || $t.reference) != Ft) continue;
        const wt = (dt) => Object.prototype.hasOwnProperty.call($t, dt), W = Le($t, ot), U = ue($t, ot);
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
          const dt = (at - ot) / 864e5;
          if (wt("operationplan__startdate")) {
            const It = new Date($t.operationplan__startdate);
            It.setDate($t.operationplan__startdate.getDate() + dt), qt(
              $t,
              "operationplan__startdate",
              $t.operationplan__startdate,
              It
            ), $t.operationplan__startdate = It, $t.startdate = It, $t.operationplan__enddate < It && ($t.operationplan__enddate = at);
          } else if (wt("startdate")) {
            const It = new Date($t.startdate);
            It.setDate($t.startdate.getDate() + dt), qt($t, "startdate", $t.startdate, It), $t.startdate = It, $t.enddate < It && ($t.enddate = It);
          }
        }
        te !== Ht && $t.resource == te && (qt($t, "resource", $t.resource, Ht), $t.resource = Ht);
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
    function ue(_t, z) {
      let ot = _t.enddate || _t.operationplan__enddate;
      if (!ot) return !1;
      ot = new Date(ot);
      const at = _t.startdate || _t.operationplan__startdate;
      return at && ot > new Date(at) && (ot = new Date(ot - 1)), ot.getFullYear() === z.getFullYear() && ot.getMonth() === z.getMonth() && ot.getDate() === z.getDate();
    }
    function ye() {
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
      C.value = typeof window < "u" && window.groupingcfg || {}, v.value = ee(), window.addEventListener("spa-board-reload", ye), yt();
    }), Yl(() => {
      window.removeEventListener("spa-board-reload", ye);
    }), (_t, z) => (T(), P("div", null, [
      s.value ? (T(), P("div", CC, [...z[13] || (z[13] = [
        g("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : c.value ? (T(), P("div", OC, [
        Bt(j(w(ae)("Failed to load calendar data.")) + " ", 1),
        g("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: Ee(yt, ["prevent"])
        }, j(w(ae)("Retry")), 1)
      ])) : (T(), P("div", DC, [
        g("div", MC, [
          g("div", RC, [
            A.value ? (T(), P("span", TC, [
              g("button", LC, [
                Bt(j(F.value ? w(ae)("Group by") + " " + C.value[F.value] : w(ae)("No grouping")) + "  ", 1),
                z[14] || (z[14] = g("i", { class: "caret" }, null, -1))
              ]),
              g("ul", PC, [
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: z[0] || (z[0] = (ot) => re(null))
                  }, j(w(ae)("No grouping")), 1)
                ]),
                (T(!0), P(ge, null, Me(C.value, (ot, at) => (T(), P("li", { key: at }, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: (Ft) => re(at)
                  }, j(w(ae)("Group by")) + " " + j(ot), 9, AC)
                ]))), 128))
              ])
            ])) : ut("", !0)
          ]),
          g("div", NC, [
            g("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: z[1] || (z[1] = (ot) => Mt(-1))
            }, [...z[15] || (z[15] = [
              g("i", { class: "fa fa-chevron-left" }, null, -1)
            ])])
          ]),
          g("div", $C, [
            Bt(j(X.value) + " ", 1),
            g("span", IC, [
              Bt(j(m.value) + " ", 1),
              m.value > h.value.length ? (T(), P("span", FC, j(h.value.length) + " " + j(w(ae)("shown")), 1)) : ut("", !0)
            ])
          ]),
          g("div", qC, [
            g("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: z[2] || (z[2] = (ot) => Mt(1))
            }, [...z[16] || (z[16] = [
              g("i", { class: "fa fa-chevron-right" }, null, -1)
            ])])
          ]),
          g("div", zC, [
            g("div", jC, [
              g("button", UC, [
                Bt(j(V.value[R.value]) + "  ", 1),
                z[17] || (z[17] = g("i", { class: "caret" }, null, -1))
              ]),
              g("ul", BC, [
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: z[3] || (z[3] = (ot) => Et("start"))
                  }, j(V.value.start), 1)
                ]),
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: z[4] || (z[4] = (ot) => Et("end"))
                  }, j(V.value.end), 1)
                ]),
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: z[5] || (z[5] = (ot) => Et("start_end"))
                  }, j(V.value.start_end), 1)
                ]),
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: z[6] || (z[6] = (ot) => Et("duration"))
                  }, j(V.value.duration), 1)
                ])
              ])
            ])
          ])
        ]),
        e.calendarMode === "month" ? (T(), P("div", HC, [
          g("div", null, [
            g("table", VC, [
              g("thead", null, [
                g("tr", null, [
                  F.value && B.value !== "desc" ? (T(), P("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: z[7] || (z[7] = (ot) => xe("desc"))
                  }, [
                    Bt(j(C.value[F.value]) + " ", 1),
                    z[18] || (z[18] = g("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : ut("", !0),
                  F.value && B.value === "desc" ? (T(), P("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: z[8] || (z[8] = (ot) => xe("asc"))
                  }, [
                    Bt(j(C.value[F.value]) + " ", 1),
                    z[19] || (z[19] = g("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : ut("", !0),
                  Oe(g("th", WC, " # ", 512), [
                    [kd, E.value]
                  ]),
                  (T(!0), P(ge, null, Me(gt.value, (ot, at) => (T(), P("th", {
                    key: at,
                    class: "text-center"
                  }, [
                    g("small", null, j(ot), 1)
                  ]))), 128)),
                  g("th", {
                    class: "gutter-column",
                    style: _r({ width: v.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          g("div", {
            id: "scrollmonthview",
            class: "scrollable",
            style: _r({ height: ne(45) + "px" })
          }, [
            g("table", YC, [
              (T(!0), P(ge, null, Me(Pt.value, (ot) => (T(), P("tbody", { key: ot }, [
                (T(!0), P(ge, null, Me(Rt.value, (at, Ft) => (T(), P("tr", {
                  key: Ft,
                  "data-row": ot
                }, [
                  F.value && Ft === 0 ? (T(), P("td", {
                    key: 0,
                    rowspan: Rt.value.length
                  }, j(ot), 9, KC)) : ut("", !0),
                  Oe(g("td", XC, [
                    g("small", null, j(at.week), 1)
                  ], 512), [
                    [kd, E.value]
                  ]),
                  (T(!0), P(ge, null, Me(at.days, (te) => (T(), P("td", {
                    key: te.key,
                    class: Se(["text-center datecell", { "calendar-outside": te.secondary }]),
                    "data-date": te.key,
                    onDragover: z[9] || (z[9] = Ee(() => {
                    }, ["prevent"])),
                    onDrop: (Qt) => $e(Qt, te.key)
                  }, [
                    g("div", null, [
                      g("p", null, [
                        g("strong", null, j(te.label), 1)
                      ]),
                      (T(!0), P(ge, null, Me(Ut(te.date, ot), (Qt) => (T(), P("div", {
                        key: Qt.id || Qt.reference,
                        class: "card-month",
                        onClick: (Ht) => he(Qt),
                        onDragstart: (Ht) => Re(Ht, Qt, te.key)
                      }, [
                        Ye(kl, {
                          opplan: Qt,
                          mode: i.value,
                          calendarmode: R.value,
                          editable: e.editable,
                          dt: te,
                          "change-card": qt
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 40, JC))), 128))
                    ])
                  ], 42, QC))), 128))
                ], 8, GC))), 128))
              ]))), 128))
            ])
          ], 4)
        ])) : e.calendarMode === "week" ? (T(), P("div", ZC, [
          g("div", null, [
            g("table", tO, [
              g("thead", null, [
                g("tr", null, [
                  F.value && B.value !== "desc" ? (T(), P("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: z[10] || (z[10] = (ot) => xe("desc"))
                  }, [
                    Bt(j(C.value[F.value]) + " ", 1),
                    z[20] || (z[20] = g("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : ut("", !0),
                  F.value && B.value === "desc" ? (T(), P("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: z[11] || (z[11] = (ot) => xe("asc"))
                  }, [
                    Bt(j(C.value[F.value]) + " ", 1),
                    z[21] || (z[21] = g("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : ut("", !0),
                  (T(!0), P(ge, null, Me(J.value, (ot) => (T(), P("th", {
                    key: ot.key,
                    class: "text-center weekview-header-label"
                  }, j(ot.label), 1))), 128)),
                  g("th", {
                    class: "gutter-column",
                    style: _r({ width: v.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          g("div", {
            id: "scrollweekview",
            class: "scrollable",
            style: _r({ height: ne(60) + "px" })
          }, [
            g("table", eO, [
              g("tbody", null, [
                (T(!0), P(ge, null, Me(Pt.value, (ot) => (T(), P("tr", {
                  key: ot,
                  "data-row": ot
                }, [
                  F.value ? (T(), P("td", rO, j(ot), 1)) : ut("", !0),
                  (T(!0), P(ge, null, Me(J.value, (at) => (T(), P("td", {
                    key: at.key,
                    class: "datecell",
                    "data-date": at.key,
                    onDragover: z[12] || (z[12] = Ee(() => {
                    }, ["prevent"])),
                    onDrop: (Ft) => $e(Ft, at.key)
                  }, [
                    (T(!0), P(ge, null, Me(Ut(at.date, ot), (Ft) => (T(), P("div", {
                      key: Ft.id || Ft.reference,
                      class: "card-month",
                      onClick: (te) => he(Ft),
                      onDragstart: (te) => Re(te, Ft, at.key)
                    }, [
                      Ye(kl, {
                        opplan: Ft,
                        mode: i.value,
                        calendarmode: R.value,
                        editable: e.editable,
                        dt: at,
                        "change-card": qt
                      }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                    ], 40, aO))), 128))
                  ], 40, oO))), 128))
                ], 8, nO))), 128))
              ])
            ])
          ], 4)
        ])) : (T(), P("div", iO, [
          g("div", {
            id: "scrolldayview",
            class: "scrollable",
            style: _r({ height: ne(25) + "px" })
          }, [
            g("table", sO, [
              g("tbody", null, [
                (T(!0), P(ge, null, Me(Pt.value, (ot) => (T(), P("tr", {
                  key: ot,
                  "data-row": ot
                }, [
                  F.value ? (T(), P("td", uO, j(ot), 1)) : ut("", !0),
                  g("td", {
                    class: "datecell",
                    "data-date": w(wl)(ct.value)
                  }, [
                    g("div", null, [
                      (T(!0), P(ge, null, Me(Ut(ct.value, ot), (at) => (T(), P("div", {
                        key: at.id || at.reference,
                        class: "card-month",
                        onClick: (Ft) => he(at)
                      }, [
                        Ye(kl, {
                          opplan: at,
                          mode: i.value,
                          calendarmode: R.value,
                          editable: e.editable,
                          dt: { date: ct.value },
                          "change-card": qt
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 8, dO))), 128))
                    ])
                  ], 8, cO)
                ], 8, lO))), 128))
              ])
            ])
          ], 4)
        ]))
      ]))
    ]));
  }
}, fO = {
  key: 0,
  id: "filterform"
}, hO = { class: "input-group d-inline-flex w-auto" }, mO = ["placeholder"], gO = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, bO = { class: "row" }, yO = {
  id: "save_undo",
  class: "col-auto"
}, _O = { class: "d-inline-block me-1" }, vO = {
  class: "btn btn-primary",
  disabled: "",
  id: "save"
}, wO = { class: "d-inline-block me-1" }, xO = {
  class: "btn btn-primary",
  disabled: "",
  id: "undo"
}, kO = ["value"], EO = ["name"], SO = { class: "dropdown d-inline" }, CO = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, OO = {
  class: "dropdown-menu",
  id: "actionsul"
}, DO = ["name"], MO = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, RO = {
  class: "btn-group me-1",
  role: "group"
}, TO = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "gridmode",
  name: "mode"
}, LO = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "kanbanmode",
  name: "mode"
}, PO = {
  class: "btn-group dropdown",
  "data-bs-placement": "top"
}, AO = { class: "dropdown-menu" }, NO = {
  class: "dropdown-item",
  id: "calendarmonth"
}, $O = { href: "#" }, IO = {
  class: "dropdown-item",
  id: "calendarweek"
}, FO = { href: "#" }, qO = {
  class: "dropdown-item",
  id: "calendarday"
}, zO = { href: "#" }, jO = { class: "d-inline-block" }, UO = { class: "d-inline-block" }, BO = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomin",
  "data-bs-placement": "top"
}, HO = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomout",
  "data-bs-placement": "top"
}, VO = { class: "row text-center" }, WO = {
  id: "content-main",
  class: "col-md-12",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, YO = { style: { "min-height": "120px" } }, GO = {
  key: 0,
  class: "text-center py-4"
}, KO = {
  key: 1,
  class: "alert alert-warning py-2 mt-2"
}, XO = {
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
        const de = document.createElement("script");
        Mt && (de.type = "module"), de.src = yt, de.dataset.spaOp = yt, de.onload = () => re(), de.onerror = () => xe(new Error(`failed to load ${yt}`)), document.head.appendChild(de);
      });
    }
    function s({ meta: yt, origin: Mt, store: re, t: xe }) {
      let Et = "table";
      const de = _e("table");
      let qt = "duration", he = "asc", Re = null, $e = null, Le = !1;
      const ue = _e("idle"), ye = _e(null), _t = _e(null);
      let z = 0;
      const ot = yt.extra && yt.extra.proxied ? `/svc/${re.database}/` : `${location.protocol}//${yt.extra && yt.extra.port}/`, at = yt.extra && yt.extra.token || "";
      let Ft = yt.filters || void 0, te = Ft;
      const Qt = yt.report || {}, Ht = yt.permissions || {}, $t = !!(Qt.editable && Ht.haschangeperm);
      function wt() {
        window.reportkey = yt.reportkey, Hp(yt), window.initialfilter = Ft, window.default_sort = yt.default_sort || "", window.currency = "", window.editable = $t, window.service_url = ot, window.svc_url = ot, window.operationplanChanges = {}, window.isDataSaved = !1, window.mode = Et, window.service_token = at, window.groupingcfg = yt.extra && yt.extra.groupingcfg || null, window.groupBy = yt.extra && yt.extra.groupBy || null, window.default_operationplan_type = yt.extra && yt.extra.default_operationplan_type || null, window.language = re.language, window.currentdate = yt.extra && yt.extra.currentdate, window.actions = {};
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
        ].includes(et) ? Et = et : (Et = yt.preferences && yt.preferences.mode || "table", Et === "gantt" && (Et = "table")), qt = yt.preferences && yt.preferences.calendarmode || Qt.calendarmode || "duration", Re = yt.preferences && yt.preferences.grouping || null, he = yt.preferences && yt.preferences.groupingdir || "asc", window.mode = Et, de.value = Et;
      }
      function W(et, Yt) {
        return !et || !et.trim() ? Yt : new Function("return [" + et + "];")();
      }
      function U() {
        const et = Mt.search && Mt.search.length > 0;
        return Mt.path + Mt.prefix + (Mt.search || "") + (et ? "&format=json" : "?format=json");
      }
      function dt(et) {
        for (const Yt of ["#gridmode", "#kanbanmode", "#calendarmode"])
          window.jQuery(Yt).removeClass("active");
        window.jQuery(`#${et}`).addClass("active");
      }
      function It(et) {
        window.__spaOpMode = et;
      }
      let se = [];
      function ce(et, Yt) {
        const Ot = document.getElementById("app"), pe = { detail: Yt };
        if (ue.value === "ready" && Ot) {
          Ot.dispatchEvent(new CustomEvent(et, pe));
          return;
        }
        se.push({ name: et, payload: pe });
      }
      function Ce() {
        const et = document.getElementById("app");
        if (et)
          for (; se.length; ) {
            const Yt = se.shift();
            et.dispatchEvent(new CustomEvent(Yt.name, Yt.payload));
          }
      }
      function me(et, Yt) {
        ce("attemptModeChange", {
          mode: et,
          modeChangeFunction: Yt
        });
      }
      function bt(et, Yt) {
        window.preferences.height = Math.floor(
          window.jQuery("#content-main").height()
        ), Et = et, window.mode = et, window.preferences.mode = et, de.value = et, ce("setMode", { mode: et }), It(et), dt(Yt), window.grid.saveColumnConfiguration();
      }
      function St() {
        const et = window.jQuery, Yt = et("#grid").jqGrid && et("#grid").jqGrid("getDataIDs") || [], Ot = window.upload.selectedReferences || [];
        return Ot.length === 0 ? window.upload.selectedRows = [] : window.upload.selectedRows = Yt.filter((pe) => {
          const Z = et("#grid").getRowData(pe);
          return Ot.includes(Z.operationplan__reference);
        }), window.upload.selectedRows;
      }
      window.getVisibleSelectedIds = St;
      function De(et, Yt, Ot) {
        const pe = window.jQuery;
        pe("#" + et).removeClass("edited").addClass("edited");
        const Z = Yt.includes("__") ? Yt.substring(Yt.lastIndexOf("__") + 2) : Yt;
        if (Z === "startdate" || Z === "enddate" || Z === "quantity" || Z === "quantity_completed" || Z === "remark" || Z === "status" && ["proposed", "approved", "confirmed", "completed", "closed"].indexOf(
          Ot
        ) > -1) {
          let ft = Z;
          const K = pe("#grid").jqGrid("getGridParam", "colModel") || [];
          let tt = null;
          const Vt = "operationplan__" + Z;
          for (const Kt of K)
            if (Kt.name === Yt) {
              ft = Yt, tt = Yt;
              break;
            }
          if (!tt)
            for (const Kt of K) {
              if (Kt.name === Vt) {
                tt = Vt;
                break;
              }
              Kt.name === Z && (tt = Z);
            }
          tt && (ft = tt), pe("#grid").jqGrid("setCell", et, ft, Ot, "dirty-cell"), pe("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
        }
      }
      window.displayongrid = De;
      function ke(et, Yt) {
        const Ot = window.jQuery, pe = Yt && Yt.height ? Yt.height() : Ot("#content-main").height();
        Ot("#grid").setGridWidth(Ot("#content-main").width()), Ot("#grid").setGridHeight(pe - 60), Ot(".column-body").removeClass("d-none").css("height", pe - 60);
      }
      window.setHeights = ke;
      function Ae() {
        const et = window.jQuery, Yt = {
          height: Math.floor(et("#content-main").height()),
          width: Math.floor(et("#fields").width() || 0),
          mode: Et,
          calendarmode: qt,
          columns: window.preferences && window.preferences.columns || void 0,
          grouping: Re,
          groupingdir: he,
          detailwidth: Math.floor(et("#detailspanel").width() || 0),
          widgets: window.preferences && window.preferences.widgets !== void 0 ? window.preferences.widgets : void 0
        }, Ot = document.getElementById("app");
        if (Ot)
          try {
            const pe = new CustomEvent("collect-preferences", { detail: Yt });
            Ot.dispatchEvent(pe);
            const Z = pe.detail;
            Z && typeof Z == "object" && Object.assign(Yt, Z);
          } catch (pe) {
            console.warn("Failed to collect preferences from Vue", pe);
          }
        return Yt;
      }
      window.extraPreference = Ae;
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
          const pe = et("#grid").jqGrid(
            "getCell",
            Ot.id,
            "operationplan__reference"
          );
          pe && (Ot.operationplan__reference = pe);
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
            ce("triggerUndo", { execute: "undo" }), window.upload.undo(), Ot("#save i").addClass("hidden"), Ot(".ng-dirty").removeClass("ng-dirty"), typeof Yt < "u" && Yt(), window.isDataSaved = !0, Et === "table" && Ot("#grid").jqGrid("setGridParam", { datatype: "json" }).trigger("reloadGrid");
          },
          error: window.ajaxerror
        }), window.operationplanChanges = {};
      }
      window.saveData = Qn;
      function Vn() {
        const et = window.jQuery, Yt = Qt.editable && Qt.multiselect && !yt.is_popup && Ht.hasaddperm, Ot = {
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
          onPaging: (pe) => window.grid.saveColumnConfiguration(pe),
          resizeStop: () => window.grid.saveColumnConfiguration(),
          autowidth: !0,
          shrinkToFit: !1,
          height: Qt.height ? Qt.height : Math.max(
            150,
            et(window).height() - et("#grid").offset().top - (Qt.heightmargin || 85)
          ),
          onSelectRow: function(pe, Z) {
            const ft = et("#grid").getRowData(pe), K = ft.operationplan__reference ? ft.operationplan__reference : pe, Vt = (et("#grid").jqGrid("getGridParam", "selarrrow") || []).filter((oe) => String(oe) !== "cb"), Kt = Vt.map((oe) => {
              const we = et("#grid").getRowData(oe);
              return we && we.operationplan__reference ? we.operationplan__reference : oe;
            });
            ce("singleSelect", {
              execute: "displayInfo",
              reference: K,
              status: Z,
              selectedRows: Vt,
              selectedReferences: Kt
            }), window.upload.selectedRows = Vt, window.upload.selectedReferences = Kt;
          },
          onSelectAll: function(pe, Z) {
            ce("allSelect", {
              execute: "displayInfo",
              status: Z,
              selectedRows: pe
            }), et("#actions1").prop("disabled", !Z);
            const ft = et("#grid").jqGrid("getGridParam", "selarrrow") || [];
            window.upload.selectedRows = ft.filter((K) => K.id !== "cb"), window.upload.selectedReferences = window.upload.selectedRows.map(
              (K) => et("#grid").getRowData(K).operationplan__reference || K
            );
          },
          afterSaveCell: function(pe, Z, ft) {
            const K = et("#grid").getRowData(pe), tt = K.operationplan__reference ? K.operationplan__reference : pe;
            ce("displayonpanel", {
              rowid: pe,
              reference: tt,
              field: Z,
              value: ft
            }), window.isDataSaved = !1;
          },
          multiboxonly: !1,
          loadComplete: function(pe) {
            Jn();
          }
        };
        return $t && (Ot.cellEdit = !0, Ot.cellsubmit = "clientArray", Ot.editurl = Mt.path + Mt.prefix, Ot.afterEditCell = window.grid.afterEditCell, Ot.beforeSaveCell = window.upload.select), Yt && (Ot.multiselect = !0, Ot.noCellSelection = !0, Ot.formatCell = function(pe, Z, ft, K, tt) {
          return window.editrow = K, window.editcol = tt, ft;
        }), yt.filters && (Ot.postData = { filters: JSON.stringify(yt.filters) }), Ot;
      }
      function Jn(et) {
        const Yt = window.jQuery, Ot = St(), pe = Object.keys(window.operationplanChanges || {});
        if (pe.length > 0) {
          for (const K of pe)
            if (Ot.includes(K))
              for (const tt of Object.keys(
                window.operationplanChanges[K]
              ))
                try {
                  const Vt = Yt("#grid").jqGrid("getGridParam", "selarrrow") || [];
                  let Kt = K;
                  const oe = Vt.find(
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
          ce("displayonpanel", K), ce("singleSelect", {
            execute: "displayInfo",
            reference: tt,
            selectedRows: [ft],
            selectedReferences: [tt]
          });
        } else if (St().length > 1) {
          const K = [];
          for (const tt of St())
            K.push(Yt("#grid").getRowData(tt));
          ce("processAggregatedInfo", {
            selectiondata: K,
            colModel: Yt("#grid").jqGrid("getGridParam", "colModel")
          });
        } else
          ce("allSelect", {
            execute: "displayInfo",
            status: !1,
            selectedRows: []
          });
      }
      function xn() {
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
        wt(), await Gt(), ue.value = "loading", ye.value = null;
        try {
          await Promise.all(
            n(re).map((Ot) => i(Ot.src, Ot.module))
          );
        } catch (Ot) {
          if (Yt !== z) return;
          ue.value = "error", ye.value = Ot && Ot.message || String(Ot), Le = !1;
          return;
        }
        if (Yt === z) {
          try {
            await Ed(wh, xh, {
              target: document.getElementById("app")
            });
          } catch (Ot) {
            if (Yt !== z) return;
            ue.value = "error", ye.value = Ot && Ot.message || "Detail panel failed to load", Le = !1;
            return;
          }
          if (Yt === z) {
            if (ue.value = "ready", ye.value = null, Ce(), xn(), window.preferences && window.preferences.height) {
              const Ot = Math.max(150, Math.floor(window.preferences.height));
              et("#content-main").css("height", Ot + "px"), _t.value = Ot, setTimeout(ke, 100);
            } else
              _t.value = Math.max(150, et("#content-main").height() || 220);
            Xe(), dt(
              Et === "table" ? "gridmode" : Et === "kanban" ? "kanbanmode" : "calendarmode"
            ), It(Et);
            try {
              const Ot = document.getElementById("resize-handle"), pe = document.getElementById("content-main");
              if (Ot && pe) {
                let Z = !1, ft = 0, K = 0;
                const tt = (oe) => {
                  if (!Z) return;
                  const we = Math.max(150, K + (oe.clientY - ft));
                  pe.style.height = we + "px", _t.value = we, ke();
                }, Vt = () => {
                  Z && (Z = !1, typeof window.preferences < "u" && (window.preferences.height = Math.floor(
                    pe.getBoundingClientRect().height
                  )), _t.value = Math.floor(
                    pe.getBoundingClientRect().height
                  ), window.grid && typeof window.grid.saveColumnConfiguration == "function" && window.grid.saveColumnConfiguration(), window.removeEventListener("pointermove", tt), window.removeEventListener("pointerup", Vt));
                }, Kt = (oe) => {
                  Z = !0, ft = oe.clientY, K = pe.getBoundingClientRect().height;
                  try {
                    oe.target.setPointerCapture(oe.pointerId);
                  } catch {
                  }
                  window.addEventListener("pointermove", tt), window.addEventListener("pointerup", Vt);
                };
                Ot.addEventListener("pointerdown", Kt), window.__opPlanResizeCleanup = () => {
                  Ot.removeEventListener("pointerdown", Kt), window.removeEventListener("pointermove", tt), window.removeEventListener("pointerup", Vt);
                };
              }
            } catch (Ot) {
              console.warn("Failed to bind resizable", Ot);
            }
            window.addEventListener("resize", mn);
          }
        }
      }
      function ie(et) {
        return String(et).startsWith("calendar");
      }
      function Xe() {
        const et = window.jQuery;
        et("#gridmode").off("click").on(
          "click",
          () => me("table", () => bt("table", "gridmode"))
        ), et("#kanbanmode").off("click").on(
          "click",
          () => me("kanban", () => bt("kanban", "kanbanmode"))
        ), et("#calendarmonth").off("click").on(
          "click",
          () => me(
            "calendarmonth",
            () => bt("calendarmonth", "calendarmode")
          )
        ), et("#calendarweek").off("click").on(
          "click",
          () => me(
            "calendarweek",
            () => bt("calendarweek", "calendarmode")
          )
        ), et("#calendarday").off("click").on(
          "click",
          () => me(
            "calendarday",
            () => bt("calendarday", "calendarmode")
          )
        ), et("#save").off("click").on("click", (Yt) => {
          Yt.stopImmediatePropagation(), Et === "kanban" ? ce("triggerSave", { execute: "triggerSave" }) : ie(Et) ? aS() && (et("#save i").removeClass("d-none").addClass("d-inline"), window.saveData(oS(), () => {
            qp(), et("#save i").addClass("d-none"), et("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload"));
          })) : window.upload.save();
        }), et("#undo").off("click").on("click", () => {
          if (ie(Et)) {
            qp(), et("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload")), ce("triggerUndo", { execute: "undo" });
            return;
          }
          ce("triggerUndo", { execute: "undo" }), window.upload.undo();
        }), et("#actionsul li a, button#actions1").off("click").on("click", function(Yt) {
          let Ot = et(this).attr("name") || et(this).prop("name");
          Ot || (Ot = et(this).parent().attr("name") || et(this).parent().prop("name")), !Ot && et("#actions").length && (Ot = et("#actions").val()), (Et === "kanban" || String(Et).startsWith("calendar")) && Ot === "erp_incr_export" ? ce("triggerERPExport", { mode: Et }) : Ot && (ce("refreshStatus", {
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
        if (++z, ue.value = "idle", se = [], !!et) {
          window.removeEventListener("resize", mn), clearTimeout($e);
          try {
            await Ed(kh, Eh, {}, 2e3);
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
        mode: de,
        editable: $t,
        getDirtyData: on,
        widgetStatus: ue,
        widgetError: ye,
        contentHeight: _t
      };
    }
    const c = e, h = N0(), m = ma(), y = _e(0), v = jt(() => c.meta.report || {}), E = jt(() => c.meta.permissions || {}), C = jt(() => c.meta.actions || []), A = jt(
      () => !!(v.value.editable && E.value.haschangeperm)
    ), x = jt(() => h.path), F = s({
      meta: c.meta,
      origin: { path: c.origin, prefix: "", search: c.search },
      store: m,
      t: ae
    }), B = F.contentHeight, R = F.mode, V = F.widgetStatus, O = jt(
      () => String(R.value).startsWith("calendar")
    ), D = jt(() => R.value === "calendarweek" ? "week" : R.value === "calendarday" ? "day" : "month");
    Kn(
      () => Object.keys(Bo.dirty).length,
      (yt) => {
        const Mt = document.getElementById("save"), re = document.getElementById("undo");
        Mt && (yt > 0 ? (Mt.classList.remove("btn-primary"), Mt.classList.add("btn-danger"), Mt.disabled = !1, re && (re.classList.remove("btn-primary"), re.classList.add("btn-danger"), re.disabled = !1)) : (Mt.classList.add("btn-primary"), Mt.classList.remove("btn-danger"), Mt.disabled = !0, re && (re.classList.add("btn-primary"), re.classList.remove("btn-danger"), re.disabled = !0)));
      }
    );
    function Q() {
      y.value += 1;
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
      window.grid.showExport(!0, c.meta.scenario_permissions);
    }
    function Pt() {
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
      const yt = c.meta.model;
      yt && (window.location.href = `${m.prefix}/data/${yt.app_label}/${yt.model_name}/add/`);
    }
    function pt() {
      const yt = document.getElementById("app");
      yt ? yt.dispatchEvent(new CustomEvent("triggerCopy")) : window.grid.showCopy();
    }
    function be() {
      const yt = c.meta.model, Mt = yt ? `${m.prefix}/data/${yt.app_label}/${yt.model_name}/` : "", re = document.getElementById("app");
      re ? re.dispatchEvent(new CustomEvent("triggerDelete", { detail: { url: Mt } })) : window.grid.showDelete(Mt);
    }
    return _o(async () => {
      await po(), await F.init(), window.addEventListener("spa-board-reload", Q);
    }), Yl(() => {
      window.removeEventListener("spa-board-reload", Q), F.destroy();
    }), (yt, Mt) => {
      const re = xa("tooltip");
      return T(), P("div", null, [
        Ye(w(L0), { meta: e.meta }, {
          filter: an(() => [
            Mt[3] || (Mt[3] = Bt(" ", -1)),
            v.value.filterable ? (T(), P("span", fO, [
              Mt[1] || (Mt[1] = g("span", { id: "curfilter" }, null, -1)),
              Mt[2] || (Mt[2] = Bt("   ", -1)),
              g("div", hO, [
                g("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: w(ae)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: X,
                  onKeydown: ct
                }, null, 40, mO),
                Oe((T(), P("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: gt
                }, [...Mt[0] || (Mt[0] = [
                  g("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [re, w(ae)("Filter editor")]
                ])
              ]),
              Oe((T(), P("div", gO, [
                g("div", { class: "ms-1" }, [
                  g("i", {
                    id: "resetfilter",
                    onClick: J,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [re, w(We)(w(ae)("clear filters"))]
              ])
            ])) : ut("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        g("div", bO, [
          g("div", yO, [
            !e.meta.is_popup && v.value.editable && E.value.haschangeperm ? (T(), P(ge, { key: 0 }, [
              Oe((T(), P("span", _O, [
                g("button", vO, [
                  Mt[4] || (Mt[4] = g("i", { class: "fa fa-spinner fa-spin d-none" }, null, -1)),
                  Bt(" " + j(w(We)(w(ae)("Save"))), 1)
                ])
              ])), [
                [re, w(We)(w(ae)("save changes"))]
              ]),
              Oe((T(), P("span", wO, [
                g("button", xO, j(w(We)(w(ae)("Undo"))), 1)
              ])), [
                [re, w(We)(w(ae)("undo changes"))]
              ]),
              C.value.length ? (T(), P(ge, { key: 0 }, [
                C.value.length === 1 ? (T(), P(ge, { key: 0 }, [
                  g("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: C.value[0].name
                  }, null, 8, kO),
                  g("button", {
                    class: "btn btn-primary me-1",
                    disabled: "",
                    id: "actions1",
                    name: C.value[0].name
                  }, j(w(We)(C.value[0].label)), 9, EO)
                ], 64)) : (T(), P(ge, { key: 1 }, [
                  Mt[5] || (Mt[5] = g("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  g("div", SO, [
                    g("button", CO, [
                      g("span", null, j(w(We)(w(ae)("select action"))), 1)
                    ]),
                    g("ul", OO, [
                      (T(!0), P(ge, null, Me(C.value, (xe) => (T(), P("li", {
                        key: xe.name
                      }, [
                        g("a", {
                          class: "dropdown-item",
                          name: xe.name
                        }, j(w(We)(xe.label)), 9, DO)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : ut("", !0)
            ], 64)) : ut("", !0)
          ]),
          g("div", MO, [
            g("div", RO, [
              Oe((T(), P("button", TO, [...Mt[6] || (Mt[6] = [
                g("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [re, w(We)(w(ae)("display table"))]
              ]),
              Oe((T(), P("button", LO, [...Mt[7] || (Mt[7] = [
                g("span", {
                  class: "fa fa-columns fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [re, w(We)(w(ae)("display kanban cards"))]
              ]),
              Oe((T(), P("div", PO, [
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
                g("ul", AO, [
                  g("li", NO, [
                    g("a", $O, j(w(We)(w(ae)("month"))), 1)
                  ]),
                  g("li", IO, [
                    g("a", FO, j(w(We)(w(ae)("week"))), 1)
                  ]),
                  g("li", qO, [
                    g("a", zO, j(w(We)(w(ae)("day"))), 1)
                  ])
                ])
              ])), [
                [re, w(We)(w(ae)("display calendar"))]
              ])
            ]),
            E.value.hasaddperm ? Oe((T(), P("button", {
              key: 0,
              class: "btn btn-sm btn-primary me-1",
              onClick: ne,
              "data-bs-placement": "top"
            }, [...Mt[9] || (Mt[9] = [
              g("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [re, w(ae)("Create new object")]
            ]) : ut("", !0),
            Oe((T(), P("span", jO, [
              E.value.hasaddperm && !e.meta.is_popup && v.value.canDuplicate ? (T(), P("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "copy_selected",
                onClick: pt,
                "data-bs-placement": "top"
              }, [...Mt[10] || (Mt[10] = [
                g("span", { class: "fa fa-copy" }, null, -1)
              ])])) : ut("", !0)
            ])), [
              [re, w(We)(w(ae)("Copy selected objects"))]
            ]),
            Oe((T(), P("span", UO, [
              E.value.hasdeleteperm && !e.meta.is_popup ? (T(), P("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "delete_selected",
                onClick: be,
                "data-bs-placement": "top"
              }, [...Mt[11] || (Mt[11] = [
                g("span", { class: "fa fa-minus" }, null, -1)
              ])])) : ut("", !0)
            ])), [
              [re, w(We)(w(ae)("Delete selected objects"))]
            ]),
            v.value.hasTimeBuckets ? Oe((T(), P("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: Rt,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...Mt[12] || (Mt[12] = [
              g("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [re, w(We)(w(ae)("set time horizon"))]
            ]) : ut("", !0),
            Oe((T(), P("button", BO, [...Mt[13] || (Mt[13] = [
              g("span", { class: "fa fa-search-plus" }, null, -1)
            ])])), [
              [re, w(We)(w(ae)("Zoom in"))]
            ]),
            Oe((T(), P("button", HO, [...Mt[14] || (Mt[14] = [
              g("span", { class: "fa fa-search-minus" }, null, -1)
            ])])), [
              [re, w(We)(w(ae)("Zoom out"))]
            ]),
            E.value.hasaddperm ? Oe((T(), P("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: ee
            }, [...Mt[15] || (Mt[15] = [
              g("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [re, w(We)(w(ae)("Import CSV or Excel file"))]
            ]) : ut("", !0),
            Oe((T(), P("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: vt,
              "data-bs-placement": "top"
            }, [...Mt[16] || (Mt[16] = [
              g("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [re, w(We)(w(ae)("export as CSV or Excel file"))]
            ]),
            Oe((T(), P("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: Pt,
              "data-bs-placement": "top"
            }, [...Mt[17] || (Mt[17] = [
              g("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [re, w(We)(w(ae)("customize"))]
            ])
          ])
        ]),
        g("div", null, [
          g("div", VO, [
            g("div", WO, [
              g("div", {
                id: "tablemode",
                class: Se({ "d-none": w(R) !== "table" })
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
                class: Se(["col-md-12", { "d-none": !O.value }])
              }, [
                O.value ? (T(), zn(pO, {
                  key: "cal-" + y.value,
                  height: w(B),
                  "report-path": x.value,
                  search: e.search,
                  "calendar-mode": D.value,
                  "anchor-date": e.meta.current_date,
                  "default-calendarmode": v.value.calendarmode,
                  "horizon-start": e.meta.report_startdate,
                  "horizon-end": e.meta.report_enddate,
                  editable: A.value,
                  store: w(m)
                }, null, 8, ["height", "report-path", "search", "calendar-mode", "anchor-date", "default-calendarmode", "horizon-start", "horizon-end", "editable", "store"])) : ut("", !0)
              ], 2),
              g("div", {
                id: "kanban",
                class: Se(["row", { "d-none": w(R) !== "kanban" }])
              }, null, 2)
            ])
          ]),
          Mt[19] || (Mt[19] = O0('<div class="row" style="text-align:center;"><div class="col"><span id="resize-handle" class="fa fa-bars handle" style="display:inline-block;touch-action:none;cursor:ns-resize;"></span></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
        ]),
        g("div", YO, [
          w(V) === "loading" ? (T(), P("div", GO, [...Mt[20] || (Mt[20] = [
            g("div", {
              class: "spinner-border",
              role: "status",
              "aria-hidden": "true"
            }, null, -1)
          ])])) : w(V) === "error" ? (T(), P("div", KO, [
            Mt[21] || (Mt[21] = Bt(" Detail panel failed to load ", -1)),
            g("button", {
              class: "btn btn-sm btn-outline-secondary ms-2",
              type: "button",
              onClick: Ut
            }, " Retry ")
          ])) : ut("", !0),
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
}, QO = {
  key: 0,
  class: "text-center mt-5"
}, JO = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, ZO = {
  __name: "OperationPlanReportView",
  setup(e) {
    const { meta: n, loading: i, error: s, isNotFound: c, reload: h, origin: m, search: y } = Kl(["operationplan"]);
    return (v, E) => (T(), P("div", null, [
      w(i) ? (T(), P("div", QO, [...E[1] || (E[1] = [
        g("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : w(c) ? (T(), zn(w(Xl), { key: 1 })) : w(s) ? (T(), P("div", JO, [
        Bt(j(w(ae)("Failed to load this report.")) + " ", 1),
        g("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: E[0] || (E[0] = Ee((...C) => w(h) && w(h)(...C), ["prevent"]))
        }, j(w(ae)("Retry")), 1)
      ])) : w(n) ? (T(), zn(XO, {
        key: 3,
        meta: w(n),
        origin: w(m),
        search: w(y)
      }, null, 8, ["meta", "origin", "search"])) : ut("", !0)
    ]));
  }
}, tD = { class: "row" }, eD = { class: "row" }, nD = { key: 0 }, rD = {
  class: "row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly",
  style: { "max-width": "1400px" }
}, oD = { class: "col-auto d-flex align-items-center" }, aD = { class: "d-inline-block me-3" }, iD = ["disabled"], sD = { class: "d-inline-block me-2" }, lD = { class: "mt-1 help-block" }, uD = { class: "d-inline-block me-2" }, cD = { class: "mt-1 help-block" }, dD = { class: "d-inline-block me-2" }, pD = { class: "mt-1 help-block" }, fD = { class: "col-auto d-flex align-items-center" }, hD = ["id", "onUpdate:modelValue"], mD = { class: "mt-1 help-block" }, gD = { class: "col-auto d-flex align-items-center" }, bD = { class: "d-inline-block ms-2 me-2" }, yD = { class: "mt-1 help-block" }, _D = { class: "d-inline-block" }, vD = { class: "mt-1 help-block" }, wD = {
  __name: "CalendarDetailView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    function n({
      t: vt = (ne) => ne,
      onViewChange: Pt = null,
      d3: Ut = null,
      graph: ee = null
    } = {}) {
      let ne = [], pt = /* @__PURE__ */ new Date(), be = /* @__PURE__ */ new Date(), yt = /* @__PURE__ */ new Date(), Mt = /* @__PURE__ */ new Date(), re = 0, xe = 0, Et = null, de = null, qt = null, he = null, Re = null, $e = null, Le = null, ue = null, ye = null;
      function _t(U) {
        var It, se, ce;
        const dt = U === "focus" ? ue : ye;
        if (dt) {
          if (dt.nodeType === 1) {
            if ((It = dt.matches) != null && It.call(
              dt,
              "#focusgraph,#contextgraph,[data-d3-focus],[data-d3-context]"
            ))
              return dt;
            const Ce = U === "focus" ? "#focusgraph,[data-d3-focus]" : "#contextgraph,[data-d3-context]", me = (se = dt.querySelector) == null ? void 0 : se.call(dt, Ce);
            return me || dt;
          }
          if (typeof dt == "object" && ((ce = dt.el) == null ? void 0 : ce.nodeType) === 1) return dt.el;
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
          U[0] = new Date(U[0]), U[1] = new Date(U[1]), Et || (Et = U[0]), de = U[1], U[3] < re && (re = U[3]), U[3] > xe && (xe = U[3]), U[5] < re && (re = U[5]), U[5] > xe && (xe = U[5]);
      }
      function Ht() {
        Pt && Pt(yt, Mt);
      }
      function $t() {
        const U = Ut;
        if (!U || !U.scale || typeof U.scale.linear != "function") return;
        const dt = z(), It = at(dt), se = Ft(dt);
        te(dt);
        const ce = U.select(dt).append("svg").attr("width", It).attr("height", se), Ce = U.scale.linear().rangeRound([50, It]).domain([Et, de]), me = U.scale.linear().rangeRound([0, se]).domain([xe, re]), bt = [];
        let St = null, De = 0;
        for (const Ie of ne) {
          St === null && (bt.push([Ce(yt), me(0)]), St = me(Ie[5]), bt.push([Ce(yt), St]));
          const on = Ce(Ie[1]);
          bt.push([on, St !== null ? St : me(re)]), St = me(Ie[3]), bt.push([on, St]), De = on;
        }
        bt.push([De, me(0)]), bt.push([Ce(pt), me(0)]);
        const ke = U.svg.line().x((Ie) => Ie[0]).y((Ie) => Ie[1]);
        ce.append("svg:path").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("stroke-width", 0).attr("d", ke(bt)), qt = U.svg.brush().x(Ce).extent([yt, Mt]).on("brush", function() {
          if (qt.empty())
            yt = new Date(pt.getTime()), Mt = new Date(be.getTime());
          else {
            const Ie = qt.extent();
            yt = new Date(Ie[0]), Mt = new Date(Ie[1]);
          }
          Ht(), wt();
        });
        const Ae = ce.append("g").call(qt);
        Ae.selectAll(".extent").attr("x", Ce(yt)).attr("width", Ce(Mt) - Ce(yt)).attr("y", se / 4).attr("fill", "gray").attr("opacity", 0.4).attr("height", se / 2), Ae.selectAll(".resize").append("rect").attr("width", 4).attr("fill", "gray").attr("transform", "translate(-2," + se / 4 + ")").attr("rx", 2).attr("ry", 2).attr("height", se / 2);
      }
      function wt(U = null) {
        const dt = Ut;
        if (!dt || !dt.scale || typeof dt.scale.linear != "function") return;
        const It = ot(), se = at(It), ce = Ft(It), Ce = ee;
        let me = U;
        if (!me && typeof window < "u" && window.jQuery)
          try {
            me = window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || [];
          } catch {
            me = [];
          }
        me = me || [], te(It);
        const bt = dt.select(It).append("svg").attr("width", se).attr("height", ce).append("g").attr("transform", "translate(50,10)");
        bt.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", se - 50).attr("height", ce);
        const St = dt.scale.linear().rangeRound([0, se - 50]).domain([yt, Mt]), De = dt.scale.linear().rangeRound([0, ce - 30]).domain([xe, re]), ke = [];
        let Ae = null, Ie = 0;
        for (const Lt of ne) {
          const ie = St(Lt[1]);
          Ae === null && (ke.push([St(yt), De(0)]), Ae = De(Lt[5]), ke.push([St(yt), Ae])), ke.push([ie, Ae !== null ? Ae : De(re)]), Ae = De(Lt[3]), ke.push([ie, Ae]), Ie = ie;
        }
        ke.push([Ie, De(0)]), ke.push([St(yt), De(0)]);
        const on = dt.svg.line().x((Lt) => Lt[0]).y((Lt) => Lt[1]);
        bt.append("svg:path").attr("stroke", "#E68BBA00").attr("stroke-width", 0).attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("clip-path", "url(#clip)").attr("d", on(ke)), bt.selectAll("g").data(ne).enter().append("rect").filter((Lt) => Lt[1] >= yt && Lt[0] <= Mt).attr("x", (Lt) => St(Lt[0])).attr("width", (Lt) => St(Lt[1]) - St(Lt[0])).attr("y", 0).attr("fill", "black").attr("height", ce - 20).attr("opacity", (Lt) => me.includes("" + Lt[4]) ? 0.2 : 0).attr("clip-path", "url(#clip)").on("mouseenter", function(Lt) {
          if (typeof window < "u" && window.jQuery)
            try {
              window.jQuery("#grid").jqGrid("resetSelection"), Lt[4] && window.jQuery("#grid").jqGrid("setSelection", Lt[4], !1);
            } catch {
            }
          const ie = typeof window < "u" && window.gettext || ((Yt) => Yt), Xe = typeof window < "u" ? window.datetimeformat : void 0, mn = typeof window < "u" ? window.moment : null, Ge = (Yt) => mn ? mn(Yt).format(Xe) : String(Yt), et = typeof window < "u" && window.interpolate || ((Yt, Ot) => Ot.reduce((pe, Z) => pe.replace("%s", Z), Yt));
          Lt[4] ? Ce && Ce.showTooltip(
            et(
              ie(
                "Between %s<br>and %s<br>the entry %s<br>sets value %s"
              ),
              [Ge(Lt[0]), Ge(Lt[1]), Lt[4], Lt[5]]
            ),
            dt.event
          ) : Ce && Ce.showTooltip(
            et(
              ie("Between %s<br>and %s<br>the default value %s is set"),
              [Ge(Lt[0]), Ge(Lt[1]), Lt[5]]
            ),
            dt.event
          );
        }).on("mouseleave", () => Ce && Ce.hideTooltip(dt.event)).on("mousemove", () => Ce && Ce.moveTooltip(dt.event));
        const Qn = dt.svg.axis().scale(De).orient("left").ticks(4).tickFormat(dt.format("s"));
        bt.append("g").attr("class", "y axis").call(Qn);
        const Vn = [], Jn = Math.max((Mt - yt) / 10, 864e5);
        let xn = new Date(yt.getTime() + 864e5);
        for (; xn < Mt; )
          xn = new Date(xn.getFullYear(), xn.getMonth(), xn.getDate()), Vn.push(xn), xn = new Date(xn.getTime() + Jn);
        const Gt = dt.svg.axis().scale(St).orient("bottom").tickValues(Vn).tickFormat((Lt) => {
          const ie = typeof window < "u" ? window.moment : null;
          return ie ? ie(new Date(Lt)).format(
            typeof window < "u" ? window.dateformat : void 0
          ) : new Date(Lt).toLocaleDateString();
        });
        bt.append("g").attr("class", "x axis").attr("transform", "translate(0," + (ce - 30) + ")").call(Gt), he = dt.behavior.zoom().x(St).on("zoom", function() {
          const Lt = $e.getTime() - Re.getTime(), ie = Lt / dt.event.scale - Lt, Xe = 0;
          yt = new Date(
            Re.getTime() - ie / 2 + Xe
          ), Mt = new Date(
            $e.getTime() + ie / 2 + Xe
          ), yt < pt && (yt = new Date(pt.getTime())), Mt > be && (Mt = new Date(be.getTime())), qt.extent([yt, Mt]), Ht(), $t(), wt();
        }).on("zoomstart", function() {
          Re = new Date(yt.getTime()), $e = new Date(Mt.getTime());
        }), bt.call(he);
      }
      function W() {
        $t(), wt();
      }
      return {
        // Vue-idiomatic mount: D3Chart passes the container element (or an object
        // { focus, context }). Classic pages keep calling init() with globals.
        mount(U, dt = null, It = null) {
          var ce, Ce;
          const se = It || dt;
          if (U && (U.nodeType === 1 ? (ue = ((ce = U.querySelector) == null ? void 0 : ce.call(U, "[data-d3-focus],#focusgraph")) || U, ye = ((Ce = U.querySelector) == null ? void 0 : Ce.call(U, "[data-d3-context],#contextgraph")) || U, ue === ye && U.childElementCount > 1 && (ue = U.children[0], ye = U.children[1] || U)) : typeof U == "object" && (U.focus && (ue = U.focus), U.context && (ye = U.context), U.focusEl && (ue = U.focusEl), U.contextEl && (ye = U.contextEl))), se && typeof se == "object" && (se.focus && (ue = se.focus), se.context && (ye = se.context), se.events)) {
            this.setEvents(se.events);
            return;
          }
          if (dt && dt.events) {
            this.setEvents(dt.events);
            return;
          }
          W();
        },
        update(U) {
          U && U.events ? this.setEvents(U.events) : W();
        },
        init(U, dt, It) {
          ne = U || [], pt = dt, be = It, yt = new Date(pt.getTime()), Mt = new Date((pt.getTime() + be.getTime()) / 2), re = 0, xe = 0, Et = null, de = null, Qt(), W(), Ht(), Le = () => W();
          try {
            typeof window < "u" && window.jQuery ? window.jQuery(window).resize(Le) : typeof window < "u" && window.addEventListener("resize", Le);
          } catch {
          }
        },
        drawFocus: wt,
        /** Replace the timeline after the data changed, keeping the view range. */
        setEvents(U) {
          ne = U || [], re = 0, xe = 0, Et = null, de = null, Qt(), W();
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
            wi(U || ue), wi(U || ye), U || (wi(
              typeof document < "u" ? document.getElementById("focusgraph") : null
            ), wi(
              typeof document < "u" ? document.getElementById("contextgraph") : null
            ));
          } catch {
          }
          ue = null, ye = null;
        }
      };
    }
    const i = e, s = ma(), c = _e(null), h = _e(null), m = _e(null), y = jt(
      () => !!(i.meta.permissions && i.meta.permissions.hasaddperm)
    ), v = [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday"
    ], E = _e(v.map(() => !0)), C = _e(""), A = _e(""), x = _e(""), F = _e("00:00:00"), B = _e("23:59:59");
    function R(vt, Pt) {
      if (!vt) return Pt;
      const Ut = new Date(typeof vt == "string" ? vt.replace(" ", "T") : vt);
      return isNaN(Ut.getTime()) ? Pt : Ut;
    }
    function V(vt) {
      const Pt = (Ut) => ("0" + Ut).slice(-2);
      return `${vt.getFullYear()}-${Pt(vt.getMonth() + 1)}-${Pt(vt.getDate())}T00:00`;
    }
    function O(vt, Pt) {
      C.value = V(vt), A.value = V(Pt);
    }
    function D() {
      return {
        events: (i.meta.extra || {}).events || [],
        horizonStart: R(i.meta.report_startdate, /* @__PURE__ */ new Date()),
        horizonEnd: R(i.meta.report_enddate, /* @__PURE__ */ new Date())
      };
    }
    const { renderer: Q, mount: X } = P0({
      el: c,
      autoResize: !1,
      enabled: !1,
      factory: ({ d3: vt, graph: Pt }) => n({
        t: ae,
        onViewChange: O,
        d3: vt,
        graph: Pt
      }),
      mountArgs: () => ({
        focus: h.value,
        context: m.value
      }),
      prepare: (vt) => {
        const Pt = D();
        vt.init(Pt.events, Pt.horizonStart, Pt.horizonEnd);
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
        const vt = s.prefix || "", Pt = vt && i.origin.startsWith(vt) ? i.origin.slice(vt.length) : i.origin, Ut = await Sd(`${Pt}?format=events`, {}, s);
        Q.value && Ut && Ut.events && Q.value.setEvents(Ut.events);
      } catch (vt) {
        console.error("Failed to refresh calendar events", vt);
      }
      window.jQuery && window.jQuery("#grid").trigger("reloadGrid");
    }
    async function Rt() {
      if (!Q.value) return;
      const vt = i.meta.extra || {}, Pt = [
        {
          calendar: vt.calendar,
          startdate: C.value,
          enddate: A.value,
          value: x.value,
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
        await Sd(
          "/api/input/calendarbucket/",
          {
            method: "POST",
            body: JSON.stringify(Pt),
            headers: { "Content-Type": "application/json" }
          },
          s
        ), await J();
      } catch (Ut) {
        console.error("Failed to add calendar bucket", Ut);
      }
    }
    return (vt, Pt) => (T(), zn(w(Vp), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "post-title": w(ae)("detail"),
      "help-url": "user-interface/plan-analysis/calendar-detail.html",
      "save-callback": J,
      onGridReady: ct,
      onRowSelected: gt
    }, {
      "before-table": an(() => [
        g("div", {
          ref_key: "chartHostEl",
          ref: c
        }, [
          g("div", tD, [
            g("div", {
              ref_key: "focusGraphEl",
              ref: h,
              "data-d3-focus": "",
              id: "focusgraph",
              style: { clear: "both", height: "210px", padding: "10px" }
            }, null, 512)
          ]),
          g("div", eD, [
            g("div", {
              ref_key: "contextGraphEl",
              ref: m,
              "data-d3-context": "",
              id: "contextgraph",
              style: { clear: "both", height: "50px", padding: "10px" }
            }, null, 512)
          ])
        ], 512),
        y.value ? (T(), P("form", nD, [
          g("div", rD, [
            g("div", oD, [
              g("div", aD, [
                g("button", {
                  type: "button",
                  class: "btn btn-primary d-block",
                  id: "add_button",
                  disabled: !x.value,
                  onClick: Rt
                }, j(w(We)(w(ae)("Add"))), 9, iD)
              ]),
              g("div", sD, [
                Oe(g("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_start_date",
                  "onUpdate:modelValue": Pt[0] || (Pt[0] = (Ut) => C.value = Ut)
                }, null, 512), [
                  [nr, C.value]
                ]),
                g("div", lD, j(w(We)(w(ae)("start date"))), 1)
              ]),
              g("div", uD, [
                Oe(g("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_end_date",
                  "onUpdate:modelValue": Pt[1] || (Pt[1] = (Ut) => A.value = Ut)
                }, null, 512), [
                  [nr, A.value]
                ]),
                g("div", cD, j(w(We)(w(ae)("end date"))), 1)
              ]),
              g("div", dD, [
                Oe(g("input", {
                  type: "number",
                  style: { width: "6em" },
                  class: "form-control d-inline",
                  id: "add_value",
                  "onUpdate:modelValue": Pt[2] || (Pt[2] = (Ut) => x.value = Ut)
                }, null, 512), [
                  [nr, x.value]
                ]),
                g("div", pD, j(w(We)(w(ae)("value"))), 1)
              ])
            ]),
            g("div", fD, [
              (T(), P(ge, null, Me(v, (Ut, ee) => g("div", {
                key: Ut,
                class: "d-inline-block",
                style: { "text-align": "center" }
              }, [
                Oe(g("input", {
                  class: "form-check-input",
                  type: "checkbox",
                  id: "add_" + Ut,
                  "onUpdate:modelValue": (ne) => E.value[ee] = ne
                }, null, 8, hD), [
                  [D0, E.value[ee]]
                ]),
                g("div", mD, "  " + j(w(We)(w(ae)(Ut))) + "  ", 1)
              ])), 64))
            ]),
            g("div", gD, [
              g("div", bD, [
                Oe(g("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_start_time",
                  "onUpdate:modelValue": Pt[3] || (Pt[3] = (Ut) => F.value = Ut)
                }, null, 512), [
                  [nr, F.value]
                ]),
                g("div", yD, j(w(We)(w(ae)("start time"))), 1)
              ]),
              g("div", _D, [
                Oe(g("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_end_time",
                  "onUpdate:modelValue": Pt[4] || (Pt[4] = (Ut) => B.value = Ut)
                }, null, 512), [
                  [nr, B.value]
                ]),
                g("div", vD, j(w(We)(w(ae)("end time"))), 1)
              ])
            ])
          ])
        ])) : ut("", !0)
      ]),
      _: 1
    }, 8, ["meta", "origin", "search", "post-title"]));
  }
}, xD = {
  key: 0,
  class: "text-center mt-5"
}, kD = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, ED = {
  __name: "CalendarDetailReportView",
  setup(e) {
    const { meta: n, loading: i, error: s, isNotFound: c, reload: h, origin: m, search: y } = Kl(["calendardetail"]);
    return (v, E) => (T(), P("div", null, [
      w(i) ? (T(), P("div", xD, [...E[1] || (E[1] = [
        g("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : w(c) ? (T(), zn(w(Xl), { key: 1 })) : w(s) ? (T(), P("div", kD, [
        Bt(j(w(ae)("Failed to load this report.")) + " ", 1),
        g("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: E[0] || (E[0] = Ee((...C) => w(h) && w(h)(...C), ["prevent"]))
        }, j(w(ae)("Retry")), 1)
      ])) : w(n) ? (T(), zn(wD, {
        key: 3,
        meta: w(n),
        origin: w(m),
        search: w(y)
      }, null, 8, ["meta", "origin", "search"])) : ut("", !0)
    ]));
  }
}, SD = { style: { "text-align": "center" } }, El = 150, CD = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const n = _e(null);
    function i() {
      return typeof window > "u" ? 345 : Math.max(El, Math.min(345, window.innerHeight - 340));
    }
    function s() {
      return typeof window > "u" ? 1 / 0 : Math.max(El, window.innerHeight - 150);
    }
    const c = _e(i());
    let h = !1, m = 0, y = 0;
    function v(x) {
      h = !0, m = x.clientY, y = c.value;
      try {
        x.target.setPointerCapture(x.pointerId);
      } catch {
      }
      x.preventDefault();
    }
    function E(x) {
      if (!h) return;
      const F = y + (x.clientY - m);
      c.value = Math.max(El, Math.min(s(), F));
    }
    function C() {
      h = !1;
    }
    function A() {
      c.value > s() && (c.value = s());
    }
    return _o(() => {
      window.addEventListener("pointermove", E), window.addEventListener("pointerup", C), window.addEventListener("resize", A);
    }), Yl(() => {
      window.removeEventListener("pointermove", E), window.removeEventListener("pointerup", C), window.removeEventListener("resize", A);
    }), (x, F) => (T(), zn(w(Vp), {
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
          style: _r({
            clear: "both",
            height: c.value + "px",
            overflow: "hidden"
          })
        }, null, 4),
        g("div", SD, [
          g("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: v
          }, null, 32)
        ]),
        F[0] || (F[0] = g("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
};
function OD(e) {
  const n = e || (typeof document < "u" ? document : null);
  if (!(!n || typeof n.querySelectorAll != "function"))
    try {
      n.querySelectorAll("svg").forEach((i) => i.remove());
    } catch {
    }
}
const DD = {
  key: 0,
  class: "text-center mt-5"
}, MD = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, RD = {
  __name: "PathReportView",
  setup(e) {
    function n({
      prefix: E = "",
      t: C = (x) => x,
      d3: A = null
    } = {}) {
      let x = [], F = [], B = {}, R = {}, V = {}, O = {}, D = 0, Q = 0, X = 150, ct = null, gt = null, J = null, Rt = null, vt = null, Pt = null, Ut = null, ee = null, ne = { translate: [0, 0], scale: 1 }, pt = null, be = null, yt = null, Mt = null, re = !1;
      const xe = {}, Et = {}, de = {};
      let qt = null;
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
      function ue(Z) {
        if (Z === void 0 || Z === "") return "";
        let ft = "";
        for (const K in Z) {
          const tt = Array.isArray(Z[K]) ? Z[K][0] : Z[K];
          ft += tt + `<a href="${E}/detail/input/resource/` + window.admin_escape(String(tt)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
        }
        return ft;
      }
      function ye(Z) {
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
        let Vt = null;
        for (const On of tt) {
          const je = z(K.jqGrid("getRowData", On));
          if (je && Z.indexOf(je) >= 0) {
            const dn = K.find("#" + ft.escapeSelector(String(On)));
            dn.addClass("table-success"), Vt || (Vt = dn);
          }
        }
        if (!Vt) return;
        const Kt = Vt.closest(".ui-jqgrid-bdiv");
        if (!Kt.length) return;
        const oe = Vt[0].offsetTop, we = Kt.scrollTop(), Qe = Kt.height(), cn = Vt.outerHeight();
        (oe < we || oe + cn > we + Qe) && Kt.stop().animate({ scrollTop: oe - Qe / 2 + cn / 2 }, 200);
      }
      function te(Z) {
        const ft = _t();
        ft && (ft.textContent = Z.tooltip ? Z.tooltip.join(`
`) : Z.name, ft.style.display = "block"), Ft(Z.operationNames || [Z.name]);
      }
      function Qt() {
        const Z = _t(), ft = typeof window < "u" ? window.jQuery : null, K = A.event;
        if (!Z || !ft || !K) return;
        const tt = ft(Z).outerWidth(), Vt = ft(Z).outerHeight();
        let Kt = K.clientX + 10, oe = K.clientY - 32;
        Kt + tt > window.innerWidth && (Kt = K.clientX - tt - 10), oe + Vt > window.innerHeight && (oe = K.clientY - Vt - 8), oe < 0 && (oe = K.clientY + 16), Z.style.left = Kt + "px", Z.style.top = oe + "px";
      }
      function Ht() {
        const Z = _t();
        Z && (Z.style.display = "none"), at();
      }
      function $t(Z) {
        if (!ct || !Ut) return;
        const ft = ct.attr("viewBox");
        if (!ft) return;
        const [K, tt, Vt, Kt] = ft.split(/[\s,]+/).map(Number), oe = ne.scale || 1, [we, Qe] = ne.translate || [0, 0], cn = Z.x * oe + we, On = Z.y * oe + Qe, je = 60;
        if (cn > K + je && cn < K + Vt - je && On > tt + je && On < tt + Kt - je)
          return;
        const dn = K + Vt / 2 - Z.x * oe, Dn = tt + Kt / 2 - Z.y * oe;
        Ut.translate([dn, Dn]), ne = { translate: [dn, Dn], scale: oe };
        const Yr = "translate(" + dn + "," + Dn + ") scale(" + oe + ")";
        for (const Gr of [gt, ee])
          Gr && Gr.transition().duration(300).attr("transform", Yr);
      }
      function wt(Z, ft) {
        J && J.each(function(K) {
          if (!K || !(K.id === Z.id || K.operationNames && K.operationNames.indexOf(ft) >= 0)) return;
          const Vt = A.select(this);
          this.style.setProperty(
            "--node-translate",
            Vt.attr("transform") || "translate(0,0)"
          ), Vt.classed("path-node-highlight", !0);
        });
      }
      function W() {
        J && A.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
      }
      function U(Z) {
        const ft = typeof window < "u" ? window.jQuery : null;
        if (!ft) return;
        const K = ft("#grid").jqGrid("getRowData", ft(Z).attr("id")), tt = z(K);
        if (!tt || !(tt in B)) return;
        const Vt = x[B[tt]];
        Vt && ($t(Vt), wt(Vt, tt));
      }
      function dt(Z) {
        const ft = Z.currentTarget;
        yt && clearTimeout(yt), Mt = ft, yt = setTimeout(() => {
          yt = null, Mt === ft && U(ft);
        }, 1e3);
      }
      function It() {
        yt && (clearTimeout(yt), yt = null), Mt = null, W();
      }
      function se() {
        const Z = typeof window < "u" ? window.jQuery : null;
        !Z || re || (Z(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", dt), Z(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", It), re = !0);
      }
      function ce() {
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
      function me(Z) {
        let ft = Z.halfW || 52, K = Z.halfH || 14;
        return (Z.type === "routing" || Z.type === "alternate" || Z.type === "split") && Z.numsuboperations > 0 && (Z.type === "alternate" || Z.type === "split" ? K = 13 * (2 + Z.numsuboperations) : K = 13 * 1.4), [ft, K];
      }
      function bt() {
        if (!ct) return;
        const Z = Ce();
        if (!Z) return;
        let ft = 1 / 0, K = -1 / 0, tt = 1 / 0, Vt = -1 / 0;
        for (const je of x) {
          if (!de[je.id]) continue;
          const [dn, Dn] = me(je);
          je.x - dn < ft && (ft = je.x - dn), je.x + dn > K && (K = je.x + dn), je.y - Dn < tt && (tt = je.y - Dn), je.y + Dn > Vt && (Vt = je.y + Dn);
        }
        if (!isFinite(ft) || !isFinite(tt)) return;
        tt -= 50;
        const Kt = 40;
        let oe = ft - Kt, we = tt - Kt, Qe = K - ft + 2 * Kt, cn = Vt - tt + 2 * Kt;
        const On = Z.width / Z.height;
        if (Qe / cn < On) {
          const je = cn * On;
          oe -= (je - Qe) / 2, Qe = je;
        } else {
          const je = Qe / On;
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
        if (be && (clearTimeout(be), be = null), !!pt) {
          try {
            pt.disconnect();
          } catch {
          }
          pt = null;
        }
      }
      function ke() {
        De();
        const Z = Re();
        !Z || typeof ResizeObserver > "u" || (pt = new ResizeObserver(() => {
          be && clearTimeout(be), be = setTimeout(() => {
            be = null, St();
          }, 120);
        }), pt.observe(Z));
      }
      function Ae(Z, ft) {
        const K = {}, tt = [Z];
        for (K[Z] = !0; tt.length; ) {
          const Vt = tt.pop();
          for (const Kt of F) {
            const oe = Kt.source.id, we = Kt.target.id;
            let Qe = -1;
            ft ? we === Vt && (Qe = oe) : oe === Vt && (Qe = we), Qe >= 0 && !K[Qe] && (K[Qe] = !0, tt.push(Qe));
          }
        }
        return K;
      }
      function Ie(Z) {
        const ft = {};
        for (const K of x) K.level === Z && (ft[K.id] = !0);
        return ft;
      }
      function on(Z, ft) {
        let K = !0;
        for (; K; ) {
          K = !1;
          for (const tt of x) {
            if (!Z[tt.id] || tt.parent < 0) continue;
            const Vt = x[tt.parent];
            if (!(!Vt || Vt.type !== "routing")) {
              Z[Vt.id] || (Z[Vt.id] = !0, K = !0);
              for (const Kt of x)
                if (Kt.parent === Vt.id) {
                  Z[Kt.id] || (Z[Kt.id] = !0, K = !0);
                  const oe = Ae(Kt.id, ft);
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
          for (const tt of x) {
            if (!Z[tt.id] || tt.parent < 0) continue;
            const Vt = x[tt.parent];
            if (!Vt || Vt.type !== "routing") continue;
            const Kt = Ae(tt.id, !0);
            for (const oe in Kt) {
              const we = x[parseInt(oe)];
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
          for (const tt of x) {
            if (!Z[tt.id] || !$e(tt)) continue;
            const Vt = Ae(tt.id, !0);
            for (const Kt in Vt)
              !ft[Kt] && !Z[Kt] && (Z[Kt] = !0, K = !0);
          }
        }
        return Z;
      }
      function Jn(Z, ft) {
        for (const K of x) {
          if (K.type !== "resource" || ft && ft[K.id]) continue;
          let tt = !0, Vt = !1;
          for (const Kt of F)
            if (Kt.type === "load" && Kt.target.id === K.id && (Vt = !0, !Z[Kt.source.id])) {
              tt = !1;
              break;
            }
          Vt && tt && (Z[K.id] = !0);
        }
        return Z;
      }
      function xn(Z, ft) {
        let K = !0;
        for (; K; ) {
          K = !1;
          for (const tt of x) {
            if (Z[tt.id] || ft && ft[tt.id] || !$e(tt)) continue;
            let Vt = !1, Kt = !0;
            for (const oe of F) {
              if (oe.type !== "flow") continue;
              let we = null;
              if (oe.source.id === tt.id && oe.target.type === "buffer" ? we = oe.target : oe.target.id === tt.id && oe.source.type === "buffer" && (we = oe.source), !!we && (Vt = !0, !Z[we.id])) {
                Kt = !1;
                break;
              }
            }
            Vt && Kt && (Z[tt.id] = !0, K = !0);
          }
        }
        return Z;
      }
      function Gt(Z, ft) {
        for (const K of x) {
          if (K.type !== "buffer" || ft[K.id]) continue;
          let tt = !1, Vt = !0;
          for (const Kt of F)
            if (Kt.type === "flow" && Kt.target.id === K.id && $e(Kt.source) && (tt = !0, !Z[Kt.source.id])) {
              Vt = !1;
              break;
            }
          tt && Vt && (Z[K.id] = !0);
        }
        return Z;
      }
      function Lt() {
        for (const tt of x) de[tt.id] = !0;
        const Z = {};
        let ft = null, K = null;
        for (const tt in xe)
          xe[tt] && (ft === null || parseFloat(tt) < ft) && (ft = parseFloat(tt));
        for (const tt in Et)
          Et[tt] && (K === null || parseFloat(tt) > K) && (K = parseFloat(tt));
        if (ft !== null) {
          let tt = {};
          const Vt = Ie(ft);
          for (const Kt in Vt) Z[Kt] = !0;
          for (const Kt in Vt) {
            const oe = Ae(parseInt(Kt), !0);
            for (const we in oe)
              Vt[we] || (tt[we] = !0);
          }
          tt = on(tt, !0), tt = Gt(
            tt,
            Z
          ), tt = xn(
            tt,
            Z
          ), tt = Jn(
            tt,
            Z
          );
          for (const Kt in tt)
            Z[Kt] || (de[Kt] = !1);
        }
        if (K !== null) {
          let tt = {};
          const Vt = Ie(K), Kt = {};
          for (const oe in Vt) {
            Z[oe] = !0;
            const we = Ae(parseInt(oe), !0);
            for (const Qe in we) Kt[Qe] = !0;
          }
          for (const oe in Vt) {
            const we = Ae(parseInt(oe), !1);
            for (const Qe in we)
              Vt[Qe] || (tt[Qe] = !0);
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
          ), tt = xn(
            tt,
            Z
          ), tt = Jn(
            tt,
            Z
          );
          for (const oe in tt)
            Z[oe] || (de[oe] = !1);
        }
        J && J.style("display", (tt) => de[tt.id] ? null : "none"), Rt && Rt.style(
          "display",
          (tt) => de[tt.source.id] && de[tt.target.id] ? null : "none"
        ), vt && (vt.style("display", (tt) => {
          for (const Vt in xe)
            if (xe[Vt] && tt.level > parseFloat(Vt))
              return "none";
          for (const Vt in Et)
            if (Et[Vt] && tt.level < parseFloat(Vt))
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
      function ie(Z, ft) {
        const K = ft === "upstream" ? xe : Et;
        if (K[Z]) delete K[Z];
        else {
          for (const tt in K) K[tt] && delete K[tt];
          K[Z] = !0;
        }
        Lt();
      }
      function Xe(Z, ft) {
        A.event.stopPropagation(), ie(Z.level, ft);
      }
      function mn(Z) {
        if (Z.parent >= 0 && Z.suboperindex >= 0) {
          const ft = x[Z.parent], K = ft && ft.halfW ? 2 * ft.halfW : 105, tt = ft && ft.numsuboperations > 0 ? ft.numsuboperations : 1, Vt = 8, Kt = 4, oe = (K - 2 * Vt) / tt;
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
                K.x = x[K.parent].x, K.y = x[K.parent].y + (K.suboperindex + x[K.parent].numsuboperations + 1) * 30 - 5;
              else {
                const tt = x[K.parent], Vt = tt && tt.halfW ? 2 * tt.halfW : 105, Kt = Vt / 2, oe = 8;
                K.y = x[K.parent].y, K.x = x[K.parent].x - Kt + oe + (K.suboperindex - 0.5) * (Vt - 2 * oe) / x[K.parent].numsuboperations;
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
        for (const K of x) {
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
        const ft = A, K = Re();
        if (!ft || !K) return;
        x = [], F = [], B = {}, R = {}, V = {}, O = {}, D = 0, Q = 0;
        for (const At in xe) delete xe[At];
        for (const At in Et) delete Et[At];
        const tt = Z && Z.rows || [];
        let Vt = -1;
        const Kt = {};
        for (const At of tt) {
          const Te = At.operation || At.item || At.id;
          if (!Te || Te in B && At.type !== "purchase") continue;
          const Ke = parseInt(At.realdepth) || 0;
          O[Ke] = !0, Ke < D && (D = Ke), Ke > Q && (Q = Ke);
          let sr = -1;
          At.parentoper != null && At.parentoper in B && (sr = B[At.parentoper]);
          let Mn = "operation";
          (At.alternate === "true" || At.alternate === !0) && (Mn = "operation_alternate"), ["alternate", "routing", "split"].includes(At.type) ? Mn = At.type : At.type === "purchase" ? Mn = "itemsupplier" : At.type === "distribution" && (Mn = At.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
          const $n = At.numsuboperations != null ? Math.abs(parseInt(At.numsuboperations)) : 0;
          let sn = -1;
          if (Mn === "itemsupplier" && Array.isArray(At.buffers)) {
            const Ue = At.buffers.map((Fe) => Fe[0]).sort().join("|");
            Ue && Ue in Kt && (sn = Kt[Ue]);
          }
          if (sn < 0)
            Vt += 1, sn = x.push({
              id: Vt,
              level: Ke,
              name: Te,
              operationNames: [Te],
              item: At.item || Te,
              tooltip: At.type === "purchase" ? [
                Te.replace(" from ", ` from:
`) + " (" + (At.priority || 1) + ")"
              ] : [Te],
              weight: 1,
              type: Mn,
              parent: sr,
              suboperindex: At.suboperation != null ? parseInt(At.suboperation) : 0,
              numsuboperations: $n,
              halfW: 52,
              halfH: 13,
              y: 1e3 + Vt,
              charge: sr > -1 ? 0 : -200
            }) - 1;
          else if (Mn === "itemsupplier") {
            const Ue = Te.split(" from "), Fe = (Ue.length > 1 ? Ue[1] : Te) + " (" + (At.priority || 1) + ")", Wn = x[sn];
            Wn.tooltip.indexOf(Fe) < 0 && Wn.tooltip.push(Fe), Wn.operationNames.indexOf(Te) < 0 && Wn.operationNames.push(Te);
          }
          if (B[Te] = x[sn].id, Array.isArray(At.blockedby))
            for (const Ue of At.blockedby)
              Ue && Ue[0] in B && F.push({
                source: x[B[Ue[0]]],
                target: x[sn],
                type: "depends"
              });
          if (Array.isArray(At.blocking))
            for (const Ue of At.blocking)
              Ue && Ue[0] in B && F.push({
                source: x[sn],
                target: x[B[Ue[0]]],
                type: "depends"
              });
          if (Array.isArray(At.resources))
            for (const Ue of At.resources) {
              const Fe = Ue && Ue[0];
              Fe && (Fe in R || (Vt += 1, R[Fe] = x.push({
                id: Vt,
                level: Ke,
                name: Fe,
                weight: 1,
                type: "resource",
                parent: -1,
                suboperindex: 0,
                numsuboperations: 0,
                halfW: 34,
                halfH: 14,
                y: 900 + Vt,
                charge: -200
              }) - 1), F.push({
                source: x[sn],
                target: x[R[Fe]],
                type: "load"
              }));
            }
          if (Array.isArray(At.buffers))
            for (const Ue of At.buffers) {
              const Fe = Ue && Ue[0];
              if (!Fe) continue;
              const Wn = Ue[1] > 0, Yo = Ue[2] === "infinite", fr = Wn ? Ke - 0.5 : Ke + 0.5;
              if (fr < D && (D = fr), fr > Q && (Q = fr), Fe in V) {
                const vo = x[V[Fe]];
                vo.level < fr && (vo.level = fr), Yo && (vo.infinite = !0), Wn ? F.push({
                  source: x[sn],
                  target: x[V[Fe]],
                  type: "flow"
                }) : F.push({
                  source: x[V[Fe]],
                  target: x[sn],
                  type: "flow"
                });
              } else
                Vt += 1, V[Fe] = x.push({
                  id: Vt,
                  level: fr,
                  name: Fe,
                  weight: 1,
                  type: "buffer",
                  infinite: Yo,
                  parent: -1,
                  suboperindex: 0,
                  numsuboperations: 0,
                  halfW: 30,
                  halfH: 10,
                  y: 1050,
                  charge: -200
                }) - 1, Wn ? F.push({
                  source: x[sn],
                  target: x[V[Fe]],
                  type: "flow"
                }) : F.push({
                  source: x[V[Fe]],
                  target: x[sn],
                  type: "flow"
                });
            }
        }
        if (!x.length) return;
        let oe = !0, we = 50;
        for (; oe && we-- > 0; ) {
          oe = !1;
          for (const At of F) {
            if (At.type !== "flow" && At.type !== "depends") continue;
            const Te = At.source, Ke = At.target;
            if (At.type === "depends" && Te.parent >= 0 && Te.parent === Ke.parent)
              continue;
            let sr = Te.level;
            Te.parent >= 0 && x[Te.parent] && (sr = Math.max(sr, x[Te.parent].level));
            let Mn = Ke.level;
            if (Ke.parent >= 0 && x[Ke.parent] && (Mn = Math.max(Mn, x[Ke.parent].level)), sr > Mn) continue;
            const $n = Te.type === "buffer" || Ke.type === "buffer" ? 0.5 : 1, sn = Mn + $n;
            let Ue = Te;
            Te.parent >= 0 && x[Te.parent] && (Ue = x[Te.parent]), Ue.level < sn && (Ue.level = sn, sn > Q && (Q = sn), oe = !0);
          }
        }
        const Qe = {};
        for (const At of x) Qe[At.level] = !0;
        const cn = Object.keys(Qe).map(parseFloat).sort((At, Te) => At - Te), On = {};
        for (let At = 0; At < cn.length; At++)
          On[cn[At]] = At * 0.5;
        for (const At of x) At.level = On[At.level];
        const je = {};
        for (const At in O) {
          const Te = parseFloat(At);
          On[Te] !== void 0 && (je[On[Te]] = !0);
        }
        O = je, D = cn.length > 0 ? 0 : D, Q = cn.length > 0 ? (cn.length - 1) * 0.5 : Q, K.innerHTML = "", he();
        const dn = Ce(), Dn = dn ? dn.width : K.clientWidth || 800, Yr = 2e3;
        X = Dn / (Q - D + 1), X < 500 && (X = 500);
        for (const At of x) At.x = X * (0.5 + Q - At.level);
        Pt = ft.layout.force().charge((At) => At.charge || -200).linkDistance(70).size([Dn, Yr]).nodes(x).links(F).start(), ct = ft.select(K).append("svg").attr("width", Dn).attr("height", Yr).attr("preserveAspectRatio", "xMinYMin meet"), gt = ct.append("g");
        const Gr = ct.append("defs"), Kr = (At, Te) => {
          Gr.append("marker").attr("id", At).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", Te);
        };
        Kr("path-arrow", "#475569"), Kr("path-arrow-load", "#94a3b8"), Rt = gt.selectAll("path.graphlink").data(F).enter().append("path").attr("class", (At) => "graphlink " + At.type).attr("fill", "none").attr(
          "stroke",
          (At) => At.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
        ).attr("stroke-width", (At) => At.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (At) => At.type === "load" ? "5,4" : null).attr(
          "marker-end",
          (At) => At.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
        ), J = gt.selectAll("g.path-node").data(x).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(At) {
          ft.event && ft.event.defaultPrevented || (window.location.href = `${E}/detail/input/${ye(At)}/${window.admin_escape(At.name)}/`);
        }).on("mouseover", function(At) {
          te(At);
        }).on("mousemove", function() {
          Qt();
        }).on("mouseout", function() {
          const At = A.event;
          At && At.relatedTarget && this.contains(At.relatedTarget) || Ht();
        }).call(Pt.drag), J.filter((At) => At.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (At) => Le(At.type)), J.filter((At) => At.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (At) => Le(At.type)), J.filter((At) => At.type !== "resource" && At.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (At) => Le(At.type)), J.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text(
          (At) => At.name && At.name.length > 16 ? At.name.slice(0, 15) + "…" : At.name
        ), Pt.on("tick", Ge), pe(), Ut = ft.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
          ne = {
            translate: [ft.event.translate[0], ft.event.translate[1]],
            scale: ft.event.scale
          };
          const At = "translate(" + ne.translate + ") scale(" + ne.scale + ")";
          gt.attr("transform", At), ee && ee.attr("transform", At);
        }), ct.call(Ut).on("dblclick.zoom", null), Lt(), se(), ke(), bt();
      }
      function pe(Z) {
        const ft = [];
        for (const tt in O) ft.push(parseFloat(tt));
        ft.sort((tt, Vt) => tt - Vt);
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
        globals: { reslistfmt: ue },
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
          if (ce(), De(), yt && (clearTimeout(yt), yt = null), Mt = null, Ht(), W(), Pt && Pt.stop(), ct)
            try {
              ct.remove();
            } catch {
            }
          try {
            OD(Z || qt);
          } catch {
          }
          J = null, Rt = null, vt = null, ee = null, ct = null, gt = null, ne = { translate: [0, 0], scale: 1 }, (!Z || Z === qt) && (qt = null);
        }
      };
    }
    Gl(A0, n);
    const { meta: i, loading: s, error: c, isNotFound: h, reload: m, origin: y, search: v } = Kl(["path"]);
    return (E, C) => (T(), P("div", null, [
      w(s) ? (T(), P("div", DD, [...C[1] || (C[1] = [
        g("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : w(h) ? (T(), zn(w(Xl), { key: 1 })) : w(c) ? (T(), P("div", MD, [
        Bt(j(w(ae)("Failed to load this report.")) + " ", 1),
        g("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: C[0] || (C[0] = Ee((...A) => w(m) && w(m)(...A), ["prevent"]))
        }, j(w(ae)("Retry")), 1)
      ])) : w(i) ? (T(), zn(CD, {
        key: 3,
        meta: w(i),
        origin: w(y),
        search: w(v)
      }, null, 8, ["meta", "origin", "search"])) : ut("", !0)
    ]));
  }
};
function TD(e) {
  const n = window.gettext ? window.gettext("days") : "days";
  let i = 0, s = 0, c, h = [], m = [];
  if (e === void 0 || e === "" || e === null)
    return "";
  if (typeof e == "number")
    s = e, c = Math.sign(s);
  else
    switch (c = e.indexOf("-") > -1 ? -1 : 1, h = e.replace(/ +/g, " ").split(" "), h.length === 1 ? (m = e.split(":"), i = 0) : (m = h[1].split(":"), i = h[0] !== "" ? parseFloat(h[0]) : 0), m.length) {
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
  s = Math.abs(s), i = c < 0 ? Math.floor(s / 86400) : Math.ceil(s / 86400);
  let y = "";
  const v = c * i;
  return v <= 0 ? y = '<div class="invStatus" style="background-color: #008000">' : v > 7 ? y = '<div class="invStatus" style="background-color: #f00">' : y = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - v / 7) * 255) + ',0)">', y + (c * i).toString() + " " + n + "</div>";
}
function LD(e, n, i) {
  const s = parseFloat(i.plannedquantity);
  return (isNaN(s) || parseFloat(i.quantity) - s > 0) && i.status !== "closed" && i.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(e) + "</div>" : window.grid.formatNumber(e);
}
function PD(e, n, i) {
  const s = parseFloat(i.delay);
  return isNaN(s) || i.status === "closed" || i.status === "canceled" ? "" : s <= 0 ? 'style="background-color: #008000"' : s > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - s / 7) * 255) + ',0)"';
}
function AD() {
  return { globals: { delayfmt: TD, plannedquantitycellattr: LD } };
}
function ND() {
  return { globals: { enddatecellattr: PD } };
}
const $D = {
  role: "group",
  class: "btn-group btn-group-justified"
}, ID = ["href"], FD = ["href"], qD = {
  __name: "DemandListView",
  setup(e) {
    const i = ma().prefix || "";
    return Gl(Wp, AD), (s, c) => (T(), zn(w(Ql), {
      title: w(ae)("sales orders"),
      "help-url": "modeling-wizard/master-data/sales-orders.html"
    }, {
      save_undo_buttons: an((h) => [
        Pn(s.$slots, "save_undo_buttons", rr(or(h)))
      ]),
      toolicons: an((h) => [
        Pn(s.$slots, "toolicons", rr(or(h)))
      ]),
      "toolicons-extra": an((h) => [
        Pn(s.$slots, "toolicons-extra", rr(or(h)))
      ]),
      after_table: an((h) => [
        Pn(s.$slots, "after_table", rr(or(h)))
      ]),
      "empty-message": an(() => [
        g("h3", null, j(w(ae)("Define sales orders")), 1),
        c[2] || (c[2] = g("br", null, null, -1)),
        Bt(" " + j(w(ae)(
          "The sales orders table contains all the orders placed by your customers."
        )), 1),
        c[3] || (c[3] = g("br", null, null, -1)),
        c[4] || (c[4] = g("br", null, null, -1)),
        Bt(" " + j(w(ae)(
          'Orders in the status "open" are still be delivered and will be planned.'
        )), 1),
        c[5] || (c[5] = g("br", null, null, -1)),
        c[6] || (c[6] = g("br", null, null, -1)),
        Bt(" " + j(w(ae)(
          'Orders in the status "closed" represent the sales history, and are used to compute a statistical sales forecast for the future.'
        )), 1),
        c[7] || (c[7] = g("br", null, null, -1)),
        c[8] || (c[8] = g("br", null, null, -1)),
        c[9] || (c[9] = g("br", null, null, -1)),
        c[10] || (c[10] = g("br", null, null, -1)),
        g("div", $D, [
          g("a", {
            href: w(i) + "/data/input/demand/add/",
            class: "btn btn-primary"
          }, [
            Bt(j(w(ae)("Create a single sales order")), 1),
            c[0] || (c[0] = g("br", null, null, -1)),
            Bt(j(w(ae)("in a form")), 1)
          ], 8, ID),
          g("a", {
            href: w(i) + "/wizard/load/production/?currentstep=2",
            class: "btn btn-primary"
          }, [
            Bt(j(w(ae)("Wizard to upload sale orders")), 1),
            c[1] || (c[1] = g("br", null, null, -1)),
            Bt(j(w(ae)("from a spreadsheet")), 1)
          ], 8, FD)
        ]),
        c[11] || (c[11] = g("br", null, null, -1))
      ]),
      _: 3
    }, 8, ["title"]));
  }
}, zD = {
  __name: "DeliveryOrderListView",
  setup(e) {
    return Gl(Wp, ND), (n, i) => (T(), zn(w(Ql), { "help-url": "model-reference/delivery-orders.html" }, {
      save_undo_buttons: an((s) => [
        Pn(n.$slots, "save_undo_buttons", rr(or(s)))
      ]),
      toolicons: an((s) => [
        Pn(n.$slots, "toolicons", rr(or(s)))
      ]),
      "toolicons-extra": an((s) => [
        Pn(n.$slots, "toolicons-extra", rr(or(s)))
      ]),
      after_table: an((s) => [
        Pn(n.$slots, "after_table", rr(or(s)))
      ]),
      _: 3
    }));
  }
}, jD = {
  __name: "InputGridReportView",
  setup(e) {
    return (n, i) => (T(), zn(w(Ql), null, {
      save_undo_buttons: an((s) => [
        Pn(n.$slots, "save_undo_buttons", rr(or(s)))
      ]),
      toolicons: an((s) => [
        Pn(n.$slots, "toolicons", rr(or(s)))
      ]),
      "toolicons-extra": an((s) => [
        Pn(n.$slots, "toolicons-extra", rr(or(s)))
      ]),
      after_table: an((s) => [
        Pn(n.$slots, "after_table", rr(or(s)))
      ]),
      _: 3
    }));
  }
};
let jo = null, Wl = null;
function Oh(e) {
  const n = e instanceof HTMLElement ? e : document.getElementById("app");
  if (!n) throw new Error('operationplan widget host "#app" not found');
  if (jo && Wl === n) return jo;
  Dh();
  const i = M0(YE);
  return i.use(XE), i.use(T0()), i.directive("tooltip", eS), i.mount(n), jo = i, Wl = n, i;
}
function Dh() {
  if (jo) {
    try {
      jo.unmount();
    } catch {
    }
    jo = null, Wl = null;
  }
}
function UD(e) {
  const n = e && e.detail ? e.detail : {}, i = n.requestId, s = n.target;
  let c = !0, h = "";
  try {
    Oh(s);
  } catch (m) {
    c = !1, h = m && m.message || String(m);
  }
  document.dispatchEvent(
    new CustomEvent(xh, { detail: { requestId: i, ok: c, error: h } })
  );
}
function BD(e) {
  const i = (e && e.detail ? e.detail : {}).requestId;
  let s = !0;
  try {
    Dh();
  } catch {
    s = !1;
  }
  document.dispatchEvent(
    new CustomEvent(Eh, { detail: { requestId: i, ok: s } })
  );
}
document.addEventListener(wh, UD);
document.addEventListener(kh, BD);
const jp = () => {
  try {
    Oh();
  } catch {
  }
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", jp) : jp();
const ns = (e) => (n, i, s, c) => ({
  path: n,
  name: i,
  component: e,
  meta: { app: "input", reportKey: s, ...c || {} }
}), yn = ns(jD), HD = ns(qD), Sl = ns(zD), qe = (e, n, i) => ({
  path: e,
  name: n,
  component: ZO,
  meta: { app: "input", reportKey: i }
}), Dr = ns(RD), VD = [
  // Master data grids.
  yn(
    "/data/input/buffer/",
    "input-buffer-list",
    "freppledb.input.views.inventory.BufferList"
  ),
  yn(
    "/data/input/calendar/",
    "input-calendar-list",
    "freppledb.input.views.manufacturing.CalendarList"
  ),
  yn(
    "/data/input/calendarbucket/",
    "input-calendarbucket-list",
    "freppledb.input.views.manufacturing.CalendarBucketList"
  ),
  yn(
    "/data/input/customer/",
    "input-customer-list",
    "freppledb.input.views.sales.CustomerList"
  ),
  Sl(
    "/data/input/deliveryorder/",
    "input-deliveryorder-list",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  HD(
    "/data/input/demand/",
    "input-demand-list",
    "freppledb.input.views.sales.DemandList"
  ),
  yn(
    "/data/input/item/",
    "input-item-list",
    "freppledb.input.views.sales.ItemList"
  ),
  yn(
    "/data/input/itemdistribution/",
    "input-itemdistribution-list",
    "freppledb.input.views.inventory.ItemDistributionList"
  ),
  yn(
    "/data/input/itemsupplier/",
    "input-itemsupplier-list",
    "freppledb.input.views.purchasing.ItemSupplierList"
  ),
  yn(
    "/data/input/location/",
    "input-location-list",
    "freppledb.input.views.sales.LocationList"
  ),
  yn(
    "/data/input/operation/",
    "input-operation-list",
    "freppledb.input.views.manufacturing.OperationList"
  ),
  yn(
    "/data/input/operationdependency/",
    "input-operationdependency-list",
    "freppledb.input.views.manufacturing.OperationDependencyList"
  ),
  yn(
    "/data/input/operationmaterial/",
    "input-operationmaterial-list",
    "freppledb.input.views.manufacturing.OperationMaterialList"
  ),
  yn(
    "/data/input/operationresource/",
    "input-operationresource-list",
    "freppledb.input.views.manufacturing.OperationResourceList"
  ),
  yn(
    "/data/input/resourceskill/",
    "input-resourceskill-list",
    "freppledb.input.views.capacity.ResourceSkillList"
  ),
  yn(
    "/data/input/setupmatrix/",
    "input-setupmatrix-list",
    "freppledb.input.views.capacity.SetupMatrixList"
  ),
  yn(
    "/data/input/setuprule/",
    "input-setuprule-list",
    "freppledb.input.views.capacity.SetupRuleList"
  ),
  yn(
    "/data/input/skill/",
    "input-skill-list",
    "freppledb.input.views.capacity.SkillList"
  ),
  yn(
    "/data/input/supplier/",
    "input-supplier-list",
    "freppledb.input.views.purchasing.SupplierList"
  ),
  Sl(
    "/data/input/deliveryorder/item/:name(.+)/",
    "input-deliveryorder-item",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  Sl(
    "/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-deliveryorder-consumed",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  yn(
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
    component: ED,
    meta: {
      app: "input",
      reportKey: "freppledb.input.views.manufacturing.CalendarDetail",
      // Legacy generic: "<title> for <entity>".
      title: No("calendar", (e, { params: n }) => {
        const i = n && n.name ? String(n.name) : "";
        return i ? `${ae(e)} for ${i}` : ae(e);
      })
    }
  },
  // Supply path (upstream) and where-used (downstream) trees.
  // PathReportView imports the D3 path renderer.
  Dr(
    "/supplypath/buffer/:name(.+)/",
    "input-supplypath-buffer",
    "freppledb.input.views.utils.UpstreamBufferPath",
    {
      title: No("buffer", (e, { params: n }) => {
        const i = n && n.name ? String(n.name) : "";
        return i ? `${ae(e)} ${i}` : ae(e);
      })
    }
  ),
  Dr(
    "/supplypath/demand/:name(.+)/",
    "input-supplypath-demand",
    "freppledb.input.views.utils.UpstreamDemandPath",
    {
      title: No("demand", (e, { params: n }) => {
        const i = n && n.name ? String(n.name) : "";
        return i ? `${ae(e)} ${i}` : ae(e);
      })
    }
  ),
  Dr(
    "/supplypath/item/:name(.+)/",
    "input-supplypath-item",
    "freppledb.input.views.utils.UpstreamItemPath",
    {
      title: No("item", (e, { params: n }) => {
        const i = n && n.name ? String(n.name) : "";
        return i ? `${ae(e)} ${i}` : ae(e);
      })
    }
  ),
  Dr(
    "/supplypath/operation/:name(.+)/",
    "input-supplypath-operation",
    "freppledb.input.views.utils.UpstreamOperationPath",
    {
      title: No("operation", (e, { params: n }) => {
        const i = n && n.name ? String(n.name) : "";
        return i ? `${ae(e)} ${i}` : ae(e);
      })
    }
  ),
  Dr(
    "/supplypath/resource/:name(.+)/",
    "input-supplypath-resource",
    "freppledb.input.views.utils.UpstreamResourcePath",
    {
      title: No("resource", (e, { params: n }) => {
        const i = n && n.name ? String(n.name) : "";
        return i ? `${ae(e)} ${i}` : ae(e);
      })
    }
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
], WD = "input", YD = 100, yM = { app: WD, order: YD, routes: VD };
export {
  WD as app,
  yM as default,
  Oh as mountWidget,
  YD as order,
  VD as routes,
  Dh as unmountWidget
};
