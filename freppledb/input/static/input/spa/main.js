import { toValue as Dl, ref as ye, toRaw as ha, getCurrentScope as y0, onScopeDispose as Bp, getCurrentInstance as _0, inject as v0, computed as zt, watch as Xn, onMounted as _o, shallowRef as w0, effectScope as x0, isRef as k0, defineComponent as ma, h as $i, Fragment as he, createVNode as Ge, Text as E0, resolveDirective as xa, openBlock as T, createElementBlock as A, createElementVNode as g, toDisplayString as U, unref as w, createCommentVNode as ct, normalizeClass as Se, createTextVNode as Vt, withModifiers as Ee, withDirectives as Oe, vModelText as nr, renderList as De, nextTick as zr, onUnmounted as Vp, normalizeStyle as _r, onBeforeUnmount as Wi, createBlock as zn, Teleport as S0, Transition as kd, withCtx as rn, renderSlot as Ln, resolveDynamicComponent as C0, reactive as O0, vShow as Ed, createStaticVNode as D0, vModelCheckbox as M0, provide as Kl, normalizeProps as rr, guardReactiveProps as or, createApp as R0 } from "vue";
import { defineStore as T0, createPinia as P0 } from "pinia";
import { useSpaStore as Uo, applyPreferencesResponse as Hp, t as ie, DetailHeader as L0, capfirst as Ye, callWidget as Sd, publishPreferences as A0, applyGridPreferenceChanges as N0, useReportScreen as Xl, NotFound as Ql, useD3Chart as $0, FreppleGrid as Wp, clearScopedSvgs as wi, apiFetch as Cd, TreeCreatorKey as I0, FormatterCreatorKey as Yp, GridReportView as Jl, defineRouteTitle as No } from "@spa";
import { useRoute as F0 } from "vue-router";
function Gp(e, n) {
  return function() {
    return e.apply(n, arguments);
  };
}
const { toString: q0 } = Object.prototype, { getPrototypeOf: Vr } = Object, { iterator: ka, toStringTag: Kp } = Symbol, ga = (({ hasOwnProperty: e }) => (n, i) => e.call(n, i))(Object.prototype), Xp = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), Qp = (e, n, i) => e === Object.prototype || !i && n === null, z0 = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const n = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && n.push(...Object.getOwnPropertySymbols(e)), n.every((i) => {
    if (Xp(i))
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
    const c = Vr(i);
    if (Qp(i, c, i === e))
      return !1;
    if (ga(i, n))
      return !0;
    i = c;
  }
  return !1;
}, j0 = (e, n) => e != null && ba(e, n) ? e[n] : void 0, U0 = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const n = Vr(e);
  if (n === null && z0(e))
    return e;
  const i = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null), c = [];
  let h = e;
  for (; h != null && c.indexOf(h) === -1; ) {
    c.push(h);
    const m = h === e ? n : Vr(h);
    if (Qp(h, m, h === e))
      break;
    const y = Object.getOwnPropertyNames(h);
    Object.getOwnPropertySymbols && y.push(...Object.getOwnPropertySymbols(h));
    for (const v of y)
      Xp(v) || ga(s, v) || (i[v] = e[v], s[v] = !0);
    h = m;
  }
  return i;
}, Zl = /* @__PURE__ */ ((e) => (n) => {
  const i = q0.call(n);
  return e[i] || (e[i] = i.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), ir = (e) => (e = e.toLowerCase(), (n) => Zl(n) === e), Yi = (e) => (n) => typeof n === e, { isArray: ho } = Array, mo = Yi("undefined");
function Ho(e) {
  return e !== null && !mo(e) && e.constructor !== null && !mo(e.constructor) && Vn(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Jp = ir("ArrayBuffer");
function B0(e) {
  let n;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? n = ArrayBuffer.isView(e) : n = e && e.buffer && Jp(e.buffer), n;
}
const V0 = Yi("string"), Vn = Yi("function"), Zp = Yi("number"), Wo = (e) => e !== null && typeof e == "object", H0 = (e) => e === !0 || e === !1, Ri = (e) => {
  if (!Wo(e))
    return !1;
  const n = Vr(e);
  return (n === null || n === Object.prototype || Vr(n) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !ba(e, Kp) && !ba(e, ka);
}, W0 = (e) => {
  if (!Wo(e) || Ho(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Y0 = ir("Date"), G0 = ir("File"), K0 = (e) => !!(e && typeof e.uri < "u"), X0 = (e) => e && typeof e.getParts < "u", Q0 = ir("Blob"), J0 = ir("FileList"), Z0 = ir("Set"), tb = (e) => Wo(e) && Vn(e.pipe);
function eb() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Od = eb(), Dd = typeof Od.FormData < "u" ? Od.FormData : void 0, nb = (e) => {
  if (!e) return !1;
  if (Dd && e instanceof Dd) return !0;
  const n = Vr(e);
  if (!n || n === Object.prototype || !Vn(e.append)) return !1;
  const i = Zl(e);
  return i === "formdata" || // detect form-data instance
  i === "object" && Vn(e.toString) && e.toString() === "[object FormData]";
}, rb = ir("URLSearchParams"), [ob, ab, ib, sb] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(ir), lb = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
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
function tf(e, n) {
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
const po = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, ef = (e) => !mo(e) && e !== po;
function Ml(...e) {
  const { caseless: n, skipUndefined: i } = ef(this) && this || {}, s = {}, c = (h, m) => {
    if (m === "__proto__" || m === "constructor" || m === "prototype")
      return;
    const y = n && typeof m == "string" && tf(s, m) || m, v = ga(s, y) ? s[y] : void 0;
    Ri(v) && Ri(h) ? s[y] = Ml(v, h) : Ri(h) ? s[y] = Ml({}, h) : ho(h) ? s[y] = h.slice() : (!i || !mo(h)) && (s[y] = h);
  };
  for (let h = 0, m = e.length; h < m; h++) {
    const y = e[h];
    if (!y || Ho(y) || (Ea(y, c), typeof y != "object" || ho(y)))
      continue;
    const v = Object.getOwnPropertySymbols(y);
    for (let k = 0; k < v.length; k++) {
      const C = v[k];
      vb.call(y, C) && c(y[C], C);
    }
  }
  return s;
}
const ub = (e, n, i, { allOwnKeys: s } = {}) => (Ea(
  n,
  (c, h) => {
    i && Vn(c) ? Object.defineProperty(e, h, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: Gp(c, i),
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
), e), cb = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), db = (e, n, i, s) => {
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
}, pb = (e, n, i, s) => {
  let c, h, m;
  const y = {};
  if (n = n || {}, e == null) return n;
  do {
    for (c = Object.getOwnPropertyNames(e), h = c.length; h-- > 0; )
      m = c[h], (!s || s(m, e, n)) && !y[m] && (n[m] = e[m], y[m] = !0);
    e = i !== !1 && Vr(e);
  } while (e && (!i || i(e, n)) && e !== Object.prototype);
  return n;
}, fb = (e, n, i) => {
  e = String(e), (i === void 0 || i > e.length) && (i = e.length), i -= n.length;
  const s = e.indexOf(n, i);
  return s !== -1 && s === i;
}, hb = (e) => {
  if (!e) return null;
  if (ho(e)) return e;
  let n = e.length;
  if (!Zp(n)) return null;
  const i = new Array(n);
  for (; n-- > 0; )
    i[n] = e[n];
  return i;
}, mb = /* @__PURE__ */ ((e) => (n) => e && n instanceof e)(typeof Uint8Array < "u" && Vr(Uint8Array)), gb = (e, n) => {
  const s = (e && e[ka]).call(e);
  let c;
  for (; (c = s.next()) && !c.done; ) {
    const h = c.value;
    n.call(e, h[0], h[1]);
  }
}, bb = (e, n) => {
  let i;
  const s = [];
  for (; (i = e.exec(n)) !== null; )
    s.push(i);
  return s;
}, yb = ir("HTMLFormElement"), _b = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(i, s, c) {
  return s.toUpperCase() + c;
}), { propertyIsEnumerable: vb } = Object.prototype, wb = ir("RegExp"), nf = (e, n) => {
  const i = Object.getOwnPropertyDescriptors(e), s = {};
  Ea(i, (c, h) => {
    let m;
    (m = n(c, h, e)) !== !1 && (s[h] = m || c);
  }), Object.defineProperties(e, s);
}, xb = (e) => {
  nf(e, (n, i) => {
    if (Vn(e) && ["arguments", "caller", "callee"].includes(i))
      return !1;
    const s = e[i];
    if (Vn(s)) {
      if (n.enumerable = !1, "writable" in n) {
        n.writable = !1;
        return;
      }
      n.set || (n.set = () => {
        throw Error("Can not rewrite read-only method '" + i + "'");
      });
    }
  });
}, kb = (e, n) => {
  const i = {}, s = (c) => {
    c.forEach((h) => {
      i[h] = !0;
    });
  };
  return ho(e) ? s(e) : s(String(e).split(n)), i;
}, Eb = () => {
}, Sb = (e, n) => e != null && Number.isFinite(e = +e) ? e : n;
function Cb(e) {
  return !!(e && Vn(e.append) && e[Kp] === "FormData" && e[ka]);
}
const Ob = (e) => {
  const n = /* @__PURE__ */ new WeakSet(), i = (s) => {
    if (Wo(s)) {
      if (n.has(s))
        return;
      if (Ho(s))
        return s;
      if (!("toJSON" in s)) {
        n.add(s);
        let c;
        if (Z0(s)) {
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
}, Db = ir("AsyncFunction"), Mb = (e) => e && (Wo(e) || Vn(e)) && Vn(e.then) && Vn(e.catch), rf = ((e, n) => e ? setImmediate : n ? ((i, s) => (po.addEventListener(
  "message",
  ({ source: c, data: h }) => {
    c === po && h === i && s.length && s.shift()();
  },
  !1
), (c) => {
  s.push(c), po.postMessage(i, "*");
}))(`axios@${Math.random()}`, []) : (i) => setTimeout(i))(typeof setImmediate == "function", Vn(po.postMessage)), Rb = typeof queueMicrotask < "u" ? queueMicrotask.bind(po) : typeof process < "u" && process.nextTick || rf, of = (e) => e != null && Vn(e[ka]), Tb = (e) => e != null && ba(e, ka) && of(e), rt = {
  isArray: ho,
  isArrayBuffer: Jp,
  isBuffer: Ho,
  isFormData: nb,
  isArrayBufferView: B0,
  isString: V0,
  isNumber: Zp,
  isBoolean: H0,
  isObject: Wo,
  isPlainObject: Ri,
  isEmptyObject: W0,
  isReadableStream: ob,
  isRequest: ab,
  isResponse: ib,
  isHeaders: sb,
  isUndefined: mo,
  isDate: Y0,
  isFile: G0,
  isReactNativeBlob: K0,
  isReactNative: X0,
  isBlob: Q0,
  isRegExp: wb,
  isFunction: Vn,
  isStream: tb,
  isURLSearchParams: rb,
  isTypedArray: mb,
  isFileList: J0,
  forEach: Ea,
  merge: Ml,
  extend: ub,
  trim: lb,
  stripBOM: cb,
  inherits: db,
  toFlatObject: pb,
  kindOf: Zl,
  kindOfTest: ir,
  endsWith: fb,
  toArray: hb,
  forEachEntry: gb,
  matchAll: bb,
  isHTMLForm: yb,
  hasOwnProperty: ga,
  hasOwnProp: ga,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: ba,
  getSafeProp: j0,
  toSafeFlatObject: U0,
  reduceDescriptors: nf,
  freezeMethods: xb,
  toObjectSet: kb,
  toCamelCase: _b,
  noop: Eb,
  toFiniteNumber: Sb,
  findKey: tf,
  global: po,
  isContextDefined: ef,
  isSpecCompliantForm: Cb,
  toJSONObject: Ob,
  isAsyncFn: Db,
  isThenable: Mb,
  setImmediate: rf,
  asap: Rb,
  isIterable: of,
  isSafeIterable: Tb
}, Pb = rt.toObjectSet([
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
]), Lb = (e) => {
  const n = {};
  let i, s, c;
  return e && e.split(`
`).forEach(function(m) {
    c = m.indexOf(":"), i = m.substring(0, c).trim().toLowerCase(), s = m.substring(c + 1).trim();
    const y = rt.hasOwnProp(n, i);
    !i || y && rt.hasOwnProp(Pb, i) || (i === "set-cookie" ? y ? n[i].push(s) : n[i] = [s] : n[i] = y ? n[i] + ", " + s : s);
  }), n;
};
function Ab(e) {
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
const Nb = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), $b = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function tu(e, n) {
  return rt.isArray(e) ? e.map((i) => tu(i, n)) : Ab(String(e).replace(n, ""));
}
const Ib = (e) => tu(e, Nb), Fb = (e) => tu(e, $b);
function af(e) {
  const n = /* @__PURE__ */ Object.create(null);
  return rt.forEach(e.toJSON(), (i, s) => {
    n[s] = Fb(i);
  }), n;
}
const Md = Symbol("internals");
function ua(e) {
  return e && String(e).trim().toLowerCase();
}
function Ti(e) {
  return e === !1 || e == null ? e : rt.isArray(e) ? e.map(Ti) : Ib(String(e));
}
function qb(e) {
  const n = /* @__PURE__ */ Object.create(null), i = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let s;
  for (; s = i.exec(e); )
    n[s[1]] = s[2];
  return n;
}
const zb = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function ol(e) {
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
function jb(e) {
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
function Ub(e) {
  const n = /* @__PURE__ */ Object.create(null), i = String(e);
  let s = 0, c = !1, h = !1;
  function m(y) {
    const v = ol(i.slice(s, y)), k = v.indexOf("=");
    if (k < 1)
      return;
    const C = ol(v.slice(0, k));
    if (!zb.test(C))
      return;
    const N = C.toLowerCase();
    if (N === "__proto__" || N === "constructor" || N === "prototype")
      return;
    const E = ol(v.slice(k + 1));
    n[N] = jb(E);
  }
  for (let y = 0; y < i.length; y++) {
    const v = i.charCodeAt(y);
    c ? h ? h = !1 : v === 92 ? h = !0 : v === 34 && (c = !1) : v === 34 ? c = !0 : (v === 44 || v === 59) && (m(y), s = y + 1);
  }
  return m(i.length), n;
}
const Bb = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function al(e, n, i, s, c) {
  if (rt.isFunction(s))
    return s.call(this, n, i);
  if (c && (n = i), !!rt.isString(n)) {
    if (rt.isString(s))
      return n.indexOf(s) !== -1;
    if (rt.isRegExp(s))
      return s.test(n);
  }
}
function Vb(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (n, i, s) => i.toUpperCase() + s);
}
function Hb(e, n) {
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
    function h(y, v, k) {
      const C = ua(v);
      if (!C)
        return;
      const N = rt.findKey(c, C);
      (!N || c[N] === void 0 || k === !0 || k === void 0 && c[N] !== !1) && (c[N || v] = Ti(y));
    }
    const m = (y, v) => rt.forEach(y, (k, C) => h(k, C, v));
    if (rt.isPlainObject(n) || n instanceof this.constructor)
      m(n, i);
    else if (rt.isString(n) && (n = n.trim()) && !Bb(n))
      m(Lb(n), i);
    else if (rt.isObject(n) && rt.isSafeIterable(n)) {
      let y = /* @__PURE__ */ Object.create(null), v, k;
      for (const C of n) {
        if (!rt.isArray(C))
          throw new TypeError("Object iterator must return a key-value pair");
        k = C[0], rt.hasOwnProp(y, k) ? (v = y[k], y[k] = rt.isArray(v) ? [...v, C[1]] : [v, C[1]]) : y[k] = C[1];
      }
      m(y, i);
    } else
      n != null && h(i, n, s);
    return this;
  }
  get(n, i) {
    if (n = ua(n), n) {
      const s = rt.findKey(this, n);
      if (s) {
        const c = this[s];
        if (!i)
          return c;
        if (i === !0)
          return qb(c);
        if (rt.isFunction(i))
          return i.call(this, c, s);
        if (rt.isRegExp(i))
          return i.exec(c);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(n, i) {
    if (n = ua(n), n) {
      const s = rt.findKey(this, n);
      return !!(s && this[s] !== void 0 && (!i || al(this, this[s], s, i)));
    }
    return !1;
  }
  delete(n, i) {
    const s = this;
    let c = !1;
    function h(m) {
      if (m = ua(m), m) {
        const y = rt.findKey(s, m);
        y && (!i || al(s, s[y], y, i)) && (delete s[y], c = !0);
      }
    }
    return rt.isArray(n) ? n.forEach(h) : h(n), c;
  }
  clear(n) {
    const i = Object.keys(this);
    let s = i.length, c = !1;
    for (; s--; ) {
      const h = i[s];
      (!n || al(this, this[h], h, n, !0)) && (delete this[h], c = !0);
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
      const y = n ? Vb(h) : String(h).trim();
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
    return Ub(n);
  }
  static concat(n, ...i) {
    const s = new this(n);
    return i.forEach((c) => s.set(c)), s;
  }
  static accessor(n) {
    const s = (this[Md] = this[Md] = {
      accessors: {}
    }).accessors, c = this.prototype;
    function h(m) {
      const y = ua(m);
      s[y] || (Hb(c, m), s[y] = !0);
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
function Wb(e) {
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
function Yb(e, n) {
  const i = new Set(n.map((h) => String(h).toLowerCase())), s = [], c = (h) => {
    if (h === null || typeof h != "object" || rt.isBuffer(h)) return h;
    if (s.indexOf(h) !== -1) return;
    h instanceof An && (h = h.toJSON()), s.push(h);
    let m;
    if (rt.isArray(h))
      m = [], h.forEach((y, v) => {
        const k = c(y);
        rt.isUndefined(k) || (m[v] = k);
      });
    else {
      if (!rt.isPlainObject(h) && Wb(h))
        return s.pop(), h;
      m = /* @__PURE__ */ Object.create(null);
      for (const [y, v] of Object.entries(h)) {
        const k = i.has(y.toLowerCase()) ? Ii : c(v);
        rt.isUndefined(k) || (m[y] = k);
      }
    }
    return s.pop(), m;
  };
  return c(e);
}
function Rd(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function Gb(e) {
  return e.errors.map((i) => {
    try {
      return i && i.message ? Rd(i.message) : Rd(i);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let ne = class sf extends Error {
  static from(n, i, s, c, h, m) {
    let y = n.message;
    !y && rt.isArray(n.errors) && n.errors.length && (y = Gb(n));
    const v = new sf(y, i || n.code, s, c, h);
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
    const n = this.config, i = n && rt.hasOwnProp(n, "redact") ? n.redact : void 0, s = rt.isArray(i) && i.length > 0 ? Yb(n, i) : rt.toJSONObject(n);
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
ne.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
ne.ERR_BAD_OPTION = "ERR_BAD_OPTION";
ne.ECONNABORTED = "ECONNABORTED";
ne.ETIMEDOUT = "ETIMEDOUT";
ne.ECONNREFUSED = "ECONNREFUSED";
ne.ERR_NETWORK = "ERR_NETWORK";
ne.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
ne.ERR_DEPRECATED = "ERR_DEPRECATED";
ne.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
ne.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
ne.ERR_CANCELED = "ERR_CANCELED";
ne.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
ne.ERR_INVALID_URL = "ERR_INVALID_URL";
ne.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const Kb = null, lf = 100;
function Rl(e) {
  return rt.isPlainObject(e) || rt.isArray(e);
}
function uf(e) {
  return rt.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function il(e, n, i) {
  return e ? e.concat(n).map(function(c, h) {
    return c = uf(c), !i && h ? "[" + c + "]" : c;
  }).join(i ? "." : "") : n;
}
function Xb(e) {
  return rt.isArray(e) && !e.some(Rl);
}
const Qb = rt.toFlatObject(rt, {}, null, function(n) {
  return /^is[A-Z]/.test(n);
});
function Gi(e, n, i) {
  if (!rt.isObject(e))
    throw new TypeError("target must be an object");
  n = n || new FormData();
  const s = (O, Z) => {
    const Q = rt.getSafeProp(i, O);
    return rt.isUndefined(Q) ? Z : Q;
  }, c = s("metaTokens", !0), h = s("visitor") || R, m = s("dots", !1), y = s("indexes", !1), v = s("Blob") || typeof Blob < "u" && Blob, k = s("maxDepth", lf), C = v && rt.isSpecCompliantForm(n), N = [];
  if (!rt.isFunction(h))
    throw new TypeError("visitor must be a function");
  function E(O) {
    if (O === null) return "";
    if (rt.isDate(O))
      return O.toISOString();
    if (rt.isBoolean(O))
      return O.toString();
    if (!C && rt.isBlob(O))
      throw new ne("Blob is not supported. Use a Buffer instead.");
    if (rt.isArrayBuffer(O) || rt.isTypedArray(O)) {
      if (C && typeof v == "function")
        return new v([O]);
      throw new ne(
        "Blob is not supported. Use a Buffer instead.",
        ne.ERR_NOT_SUPPORT
      );
    }
    return O;
  }
  function L(O) {
    if (O > k)
      throw new ne(
        "Object is too deeply nested (" + O + " levels). Max depth: " + k,
        ne.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function W(O, Z) {
    if (k === 1 / 0)
      return JSON.stringify(O);
    const Q = [];
    return JSON.stringify(O, function(mt, J) {
      if (!rt.isObject(J))
        return J;
      for (; Q.length && Q[Q.length - 1] !== this; )
        Q.pop();
      return Q.push(J), L(Z + Q.length - 1), J;
    });
  }
  function R(O, Z, Q) {
    let ut = O;
    if (rt.isReactNative(n) && rt.isReactNativeBlob(O))
      return n.append(il(Q, Z, m), E(O)), !1;
    if (O && !Q && typeof O == "object") {
      if (rt.endsWith(Z, "{}"))
        Z = c ? Z : Z.slice(0, -2), O = W(O, 1);
      else if (rt.isArray(O) && Xb(O) || (rt.isFileList(O) || rt.endsWith(Z, "[]")) && (ut = rt.toArray(O)))
        return Z = uf(Z), ut.forEach(function(J, Rt) {
          !(rt.isUndefined(J) || J === null) && n.append(
            // eslint-disable-next-line no-nested-ternary
            y === !0 ? il([Z], Rt, m) : y === null ? Z : Z + "[]",
            E(J)
          );
        }), !1;
    }
    return Rl(O) ? !0 : (n.append(il(Q, Z, m), E(O)), !1);
  }
  const j = Object.assign(Qb, {
    defaultVisitor: R,
    convertValue: E,
    isVisitable: Rl
  });
  function D(O, Z, Q = 0) {
    if (!rt.isUndefined(O)) {
      if (L(Q), N.indexOf(O) !== -1)
        throw new Error("Circular reference detected in " + Z.join("."));
      N.push(O), rt.forEach(O, function(mt, J) {
        (!(rt.isUndefined(mt) || mt === null) && h.call(n, mt, rt.isString(J) ? J.trim() : J, Z, j)) === !0 && D(mt, Z ? Z.concat(J) : [J], Q + 1);
      }), N.pop();
    }
  }
  if (!rt.isObject(e))
    throw new TypeError("data must be an object");
  return D(e), n;
}
function Td(e) {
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
function eu(e, n) {
  this._pairs = [], e && Gi(e, this, n);
}
const cf = eu.prototype;
cf.append = function(n, i) {
  this._pairs.push([n, i]);
};
cf.toString = function(n) {
  const i = n ? (s) => n.call(this, s, Td) : Td;
  return this._pairs.map(function(c) {
    return i(c[0]) + "=" + i(c[1]);
  }, "").join("&");
};
function Jb(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function df(e, n, i) {
  if (!n)
    return e;
  e = e || "";
  const s = rt.isFunction(i) ? {
    serialize: i
  } : i, c = rt.getSafeProp(s, "encode") || Jb, h = rt.getSafeProp(s, "serialize");
  let m;
  if (h ? m = h(n, s) : m = rt.isURLSearchParams(n) ? n.toString() : new eu(n, s).toString(c), m) {
    const y = e.indexOf("#");
    y !== -1 && (e = e.slice(0, y)), e += (e.indexOf("?") === -1 ? "?" : "&") + m;
  }
  return e;
}
const ca = Symbol("internals");
function pf(e) {
  return e ? e.length : 0;
}
function Pd(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function da(e, n) {
  const i = e.handlers, s = pf(i);
  i !== n.handlersRef ? (n.handlersRef = i, n.handlerEntries.clear()) : s !== n.handlersLength && (s ? n.handlerEntries.forEach(function(h, m) {
    i[h.index] !== h.handler && n.handlerEntries.delete(m);
  }) : n.handlerEntries.clear()), n.handlersLength = s;
}
class Ld {
  constructor() {
    this.handlers = [], this[ca] = {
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
    }, h = this[ca];
    this.handlers == null && (this.handlers = []), da(this, h);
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
    const i = this[ca];
    da(this, i);
    const s = i.handlerEntries.get(n);
    if (s) {
      if (i.handlerEntries.delete(n), this.handlers[s.index] !== s.handler)
        return;
      this.handlers[s.index] = null, i.iterationDepth || (Pd(this.handlers), i.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], da(this, this[ca]));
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
    const i = this[ca];
    da(this, i), i.iterationDepth++;
    try {
      rt.forEach(this.handlers, function(c) {
        c !== null && n(c);
      });
    } finally {
      --i.iterationDepth || (da(this, i), Pd(this.handlers), i.handlersLength = pf(this.handlers));
    }
  }
}
const nu = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, Zb = typeof URLSearchParams < "u" ? URLSearchParams : eu, ty = typeof FormData < "u" ? FormData : null, ey = typeof Blob < "u" ? Blob : null, ny = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Zb,
    FormData: ty,
    Blob: ey
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, ru = typeof window < "u" && typeof document < "u", Tl = typeof navigator == "object" && navigator || void 0, ry = ru && (!Tl || ["ReactNative", "NativeScript", "NS"].indexOf(Tl.product) < 0), oy = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", ay = ru && window.location.href || "http://localhost", iy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ru,
  hasStandardBrowserEnv: ry,
  hasStandardBrowserWebWorkerEnv: oy,
  navigator: Tl,
  origin: ay
}, Symbol.toStringTag, { value: "Module" })), vn = {
  ...iy,
  ...ny
};
function sy(e, n) {
  return Gi(e, new vn.classes.URLSearchParams(), {
    visitor: function(i, s, c, h) {
      return vn.isNode && rt.isBuffer(i) ? (this.append(s, i.toString("base64")), !1) : h.defaultVisitor.apply(this, arguments);
    },
    ...n
  });
}
const Ad = lf;
function ff(e) {
  if (e > Ad)
    throw new ne(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + Ad,
      ne.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function ly(e) {
  const n = [], i = /[^.[\]]+|\[([^.[\]]*)]/g;
  let s;
  for (; (s = i.exec(e)) !== null; )
    ff(n.length), n.push(s[0] === "[]" ? "" : s[1] || s[0]);
  return n;
}
function uy(e) {
  const n = {}, i = Object.keys(e);
  let s;
  const c = i.length;
  let h;
  for (s = 0; s < c; s++)
    h = i[s], n[h] = e[h];
  return n;
}
function hf(e) {
  function n(i, s, c, h) {
    ff(h);
    let m = i[h++];
    if (m === "__proto__") return !0;
    const y = Number.isFinite(+m), v = h >= i.length;
    return m = !m && rt.isArray(c) ? c.length : m, v ? (rt.hasOwnProp(c, m) ? c[m] = rt.isArray(c[m]) ? c[m].concat(s) : [c[m], s] : c[m] = s, !y) : ((!rt.hasOwnProp(c, m) || !rt.isObject(c[m])) && (c[m] = []), n(i, s, c[m], h) && rt.isArray(c[m]) && (c[m] = uy(c[m])), !y);
  }
  if (rt.isFormData(e) && rt.isFunction(e.entries)) {
    const i = {};
    return rt.forEachEntry(e, (s, c) => {
      n(ly(s), c, i, 0);
    }), i;
  }
  return null;
}
const mf = Object.freeze([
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
function cy(e, n, i) {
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
  transitional: nu,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(n, i) {
      const s = i.getContentType() || "", c = s.indexOf("application/json") > -1, h = rt.isObject(n);
      if (h && rt.isHTMLForm(n) && (n = new FormData(n)), rt.isFormData(n))
        return c ? JSON.stringify(hf(n)) : n;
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
          return sy(n, v).toString();
        if ((y = rt.isFileList(n)) || s.indexOf("multipart/form-data") > -1) {
          const k = $o(this, "env"), C = k && k.FormData;
          return Gi(
            y ? { "files[]": n } : n,
            C && new C(),
            v
          );
        }
      }
      return h || c ? (i.setContentType("application/json", !1), cy(n)) : n;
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
            throw v.name === "SyntaxError" ? ne.from(v, ne.ERR_BAD_RESPONSE, this, null, $o(this, "response")) : v;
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
rt.forEach(mf, (e) => {
  Sa.headers[e] = {};
});
function sl(e, n) {
  const i = this || Sa, s = n || i, c = An.from(s.headers);
  let h = s.data;
  return rt.forEach(e, function(y) {
    h = y.call(i, h, c.normalize(), n ? n.status : void 0);
  }), c.normalize(), h;
}
function gf(e) {
  return !!(e && e.__CANCEL__);
}
let Ca = class extends ne {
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
    super(n ?? "canceled", ne.ERR_CANCELED, i, s), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function bf(e, n, i) {
  const s = i.config.validateStatus;
  !i.status || !s || s(i.status) ? e(i) : n(new ne(
    "Request failed with status code " + i.status,
    i.status >= 400 && i.status < 500 ? ne.ERR_BAD_REQUEST : ne.ERR_BAD_RESPONSE,
    i.config,
    i.request,
    i
  ));
}
const dy = /[\t\n\r]/g;
function yf(e) {
  if (typeof e != "string")
    return e;
  let n = 0;
  for (; n < e.length && e.charCodeAt(n) <= 32; )
    n++;
  return e.slice(n).replace(dy, "");
}
function ll(e) {
  const n = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return n && n[1] || "";
}
function py(e, n) {
  e = e || 10;
  const i = new Array(e), s = new Array(e);
  let c = 0, h = 0, m;
  return n = n !== void 0 ? n : 1e3, function(v) {
    const k = Date.now(), C = s[h];
    m || (m = k), i[c] = v, s[c] = k;
    let N = h, E = 0;
    for (; N !== c; )
      E += i[N++], N = N % e;
    if (c = (c + 1) % e, c === h && (h = (h + 1) % e), k - m < n)
      return;
    const L = C && k - C;
    return L ? Math.round(E * 1e3 / L) : void 0;
  };
}
function fy(e, n) {
  let i = 0, s = 1e3 / n, c, h;
  const m = (C, N = Date.now()) => {
    i = N, c = null, h && (clearTimeout(h), h = null), e(...C);
  };
  return [(...C) => {
    const N = Date.now(), E = N - i;
    E >= s ? m(C, N) : (c = C, h || (h = setTimeout(() => {
      h = null, m(c);
    }, s - E)));
  }, () => c && m(c), (...C) => m(C)];
}
const Fi = (e, n, i = 3) => {
  let s = 0;
  const c = py(50, 250);
  return fy((h) => {
    if (!h || !rt.isNumber(h.loaded))
      return;
    const m = h.loaded, y = h.lengthComputable ? h.total : void 0, v = Math.max(0, y != null ? Math.min(m, y) : m), k = Math.max(0, v - s), C = c(k);
    s = Math.max(s, v);
    const N = {
      loaded: v,
      total: y,
      progress: y ? v / y : void 0,
      bytes: k,
      rate: C || void 0,
      estimated: C && y ? (y - v) / C : void 0,
      event: h,
      lengthComputable: y != null,
      [n ? "download" : "upload"]: !0
    };
    e(N);
  }, i);
}, Nd = (e, n) => {
  const i = e != null;
  return [
    (s) => n[0]({
      lengthComputable: i,
      total: e,
      loaded: s
    }),
    n[1]
  ];
}, $d = (e, n = rt.asap) => (...i) => n(() => e(...i)), hy = vn.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, n) => (i) => (i = new URL(i, vn.origin), e.protocol === i.protocol && e.host === i.host && (n || e.port === i.port)))(
  new URL(vn.origin),
  vn.navigator && /(msie|trident)/i.test(vn.navigator.userAgent)
) : () => !0, my = vn.hasStandardBrowserEnv ? (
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
function gy(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function by(e, n) {
  if (!n)
    return e;
  let i = e.length;
  for (; i > 0 && e.charCodeAt(i - 1) === 47; )
    i--;
  return e.slice(0, i) + "/" + n.replace(/^\/+/, "");
}
const yy = /^https?:(?!\/\/)/i;
function _y(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (n, i, s = "") => `${i}${s}${Ii}`);
}
function vy(e) {
  const n = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Ii}@`), i = n.indexOf("#"), c = (i === -1 ? n : n.slice(0, i)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${Ii}`
  );
  return i === -1 ? c : `${c}#${_y(n.slice(i + 1))}`;
}
function Id(e, n) {
  if (typeof e == "string") {
    const i = yf(e);
    if (yy.test(i))
      throw new ne(
        `Invalid URL ${JSON.stringify(vy(i))}: missing "//" after protocol`,
        ne.ERR_INVALID_URL,
        n
      );
  }
}
function _f(e, n, i, s) {
  Id(n, s);
  let c = !gy(n);
  return e && (c || i === !1) ? (Id(e, s), by(e, n)) : n;
}
const Fd = (e) => e instanceof An ? { ...e } : e, wy = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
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
  function s(C, N, E, L) {
    return rt.isPlainObject(C) && rt.isPlainObject(N) ? rt.merge.call({ caseless: L }, C, N) : rt.isPlainObject(N) ? rt.merge({}, N) : rt.isArray(N) ? N.slice() : N;
  }
  function c(C, N, E, L) {
    if (rt.isUndefined(N)) {
      if (!rt.isUndefined(C))
        return s(void 0, C, E, L);
    } else return s(C, N, E, L);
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
  function y(C) {
    const N = rt.hasOwnProp(n, "transitional") ? n.transitional : void 0;
    if (!rt.isUndefined(N))
      if (rt.isPlainObject(N)) {
        if (rt.hasOwnProp(N, C))
          return N[C];
      } else
        return;
    const E = rt.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (rt.isPlainObject(E) && rt.hasOwnProp(E, C))
      return E[C];
  }
  function v(C, N, E) {
    if (rt.hasOwnProp(n, E))
      return s(C, N);
    if (rt.hasOwnProp(e, E))
      return s(void 0, C);
  }
  const k = {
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
    headers: (C, N, E) => c(Fd(C), Fd(N), E, !0)
  };
  return rt.forEach(wy({ ...e, ...n }), function(N) {
    if (N === "__proto__" || N === "constructor" || N === "prototype") return;
    const E = rt.hasOwnProp(k, N) ? k[N] : c, L = rt.hasOwnProp(e, N) ? e[N] : void 0, W = rt.hasOwnProp(n, N) ? n[N] : void 0, R = E(L, W, N);
    rt.isUndefined(R) && E !== v || (i[N] = R);
  }), rt.hasOwnProp(n, "validateStatus") && rt.isUndefined(n.validateStatus) && y("validateStatusUndefinedResolves") === !1 && (rt.hasOwnProp(e, "validateStatus") ? i.validateStatus = s(void 0, e.validateStatus) : delete i.validateStatus), i;
}
const xy = ["content-type", "content-length"];
function ky(e, n, i) {
  if (i !== "content-only") {
    e.set(n);
    return;
  }
  Object.entries(n || {}).forEach(([s, c]) => {
    xy.includes(s.toLowerCase()) && e.set(s, c);
  });
}
const Ey = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (n, i) => String.fromCharCode(parseInt(i, 16))
);
function vf(e) {
  const n = go({}, e), i = (E) => rt.hasOwnProp(n, E) ? n[E] : void 0, s = i("data");
  let c = i("withXSRFToken");
  const h = i("xsrfHeaderName"), m = i("xsrfCookieName");
  let y = i("headers");
  const v = i("auth"), k = i("baseURL"), C = i("allowAbsoluteUrls"), N = i("url");
  if (n.headers = y = An.from(y), n.url = df(
    _f(k, N, C, n),
    i("params"),
    i("paramsSerializer")
  ), v) {
    const E = rt.getSafeProp(v, "username") || "", L = rt.getSafeProp(v, "password") || "";
    try {
      y.set(
        "Authorization",
        "Basic " + btoa(E + ":" + (L ? Ey(L) : ""))
      );
    } catch (W) {
      throw ne.from(W, ne.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (rt.isFormData(s)) {
    const E = rt.getSafeProp(s, "getHeaders");
    vn.hasStandardBrowserEnv || vn.hasStandardBrowserWebWorkerEnv || rt.isReactNative(s) ? y.setContentType(void 0) : rt.isFunction(E) && ky(y, E.call(s), i("formDataHeaderPolicy"));
  }
  if (vn.hasStandardBrowserEnv && (rt.isFunction(c) && (c = c(n)), c === !0 || c == null && hy(n.url))) {
    const L = h && m && my.read(m);
    L && y.set(h, L);
  }
  return n;
}
const Sy = typeof XMLHttpRequest < "u", Cy = Sy && function(e) {
  return new Promise(function(i, s) {
    const c = vf(e);
    let h = c.data;
    const m = An.from(c.headers).normalize();
    let { responseType: y, onUploadProgress: v, onDownloadProgress: k } = c, C, N, E, L, W, R;
    function j() {
      L && L(), W && W(), c.cancelToken && c.cancelToken.unsubscribe(C), c.signal && c.signal.removeEventListener("abort", C);
    }
    let D = new XMLHttpRequest();
    D.open(c.method.toUpperCase(), c.url, !0), D.timeout = c.timeout;
    function O(Q) {
      if (!D)
        return;
      if (D.status === 0 && (ll(yf(c.url)) || ll(vn.origin)) !== "file" && !(D.responseURL && D.responseURL.startsWith("file:"))) {
        s(new ne("Request aborted", ne.ECONNABORTED, e, D)), j(), D = null;
        return;
      }
      try {
        Q ? R && R(Q) : W && W();
      } catch (Rt) {
        setTimeout(() => {
          throw Rt;
        });
      }
      if (!D)
        return;
      const ut = An.from(
        "getAllResponseHeaders" in D && D.getAllResponseHeaders()
      ), J = {
        data: !y || y === "text" || y === "json" ? D.responseText : D.response,
        status: D.status,
        statusText: D.statusText,
        headers: ut,
        config: e,
        request: D
      };
      bf(
        function(wt) {
          i(wt), j();
        },
        function(wt) {
          s(wt), j();
        },
        J
      ), D = null;
    }
    "onloadend" in D ? D.onloadend = O : D.onreadystatechange = function() {
      !D || D.readyState !== 4 || D.status === 0 && !(D.responseURL && D.responseURL.startsWith("file:")) || setTimeout(O);
    }, D.onabort = function() {
      D && (s(new ne("Request aborted", ne.ECONNABORTED, e, D)), j(), D = null);
    }, D.onerror = function(ut) {
      const mt = ut && ut.message ? ut.message : "Network Error", J = new ne(mt, ne.ERR_NETWORK, e, D);
      J.event = ut || null, s(J), j(), D = null;
    }, D.ontimeout = function() {
      let ut = c.timeout ? "timeout of " + c.timeout + "ms exceeded" : "timeout exceeded";
      const mt = c.transitional || nu;
      c.timeoutErrorMessage && (ut = c.timeoutErrorMessage), s(
        new ne(
          ut,
          mt.clarifyTimeoutError ? ne.ETIMEDOUT : ne.ECONNABORTED,
          e,
          D
        )
      ), j(), D = null;
    }, h === void 0 && m.setContentType(null), "setRequestHeader" in D && rt.forEach(af(m), function(ut, mt) {
      D.setRequestHeader(mt, ut);
    }), rt.isUndefined(c.withCredentials) || (D.withCredentials = !!c.withCredentials), y && y !== "json" && (D.responseType = c.responseType), k && ([E, W, R] = Fi(
      k,
      !0
    ), D.addEventListener("progress", E)), v && D.upload && ([N, L] = Fi(v), D.upload.addEventListener("progress", N), D.upload.addEventListener("loadend", L)), (c.cancelToken || c.signal) && (C = (Q) => {
      D && (s(!Q || Q.type ? new Ca(null, e, D) : Q), D.abort(), j(), D = null);
    }, c.cancelToken && c.cancelToken.subscribe(C), c.signal && (c.signal.aborted ? C() : c.signal.addEventListener("abort", C)));
    const Z = ll(c.url);
    if (Z && !vn.protocols.includes(Z)) {
      s(
        new ne(
          "Unsupported protocol " + Z + ":",
          ne.ERR_BAD_REQUEST,
          e
        )
      ), j();
      return;
    }
    D.send(h || null);
  });
}, Oy = (e, n) => {
  if (e = e ? e.filter(Boolean) : [], !n && !e.length)
    return;
  const i = new AbortController();
  let s = !1;
  const c = function(v) {
    if (!s) {
      s = !0, m();
      const k = v instanceof Error ? v : this.reason;
      i.abort(
        k instanceof ne ? k : new Ca(k instanceof Error ? k.message : k)
      );
    }
  };
  let h = n && setTimeout(() => {
    h = null, c(new ne(`timeout of ${n}ms exceeded`, ne.ETIMEDOUT));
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
}, Dy = function* (e, n) {
  let i = e.byteLength;
  if (i < n) {
    yield e;
    return;
  }
  let s = 0, c;
  for (; s < i; )
    c = s + n, yield e.slice(s, c), s = c;
}, My = async function* (e, n) {
  for await (const i of Ry(e))
    yield* Dy(i, n);
}, Ry = async function* (e) {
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
}, qd = (e, n, i, s) => {
  const c = My(e, n);
  let h = 0, m, y = (v) => {
    m || (m = !0, s && s(v));
  };
  return new ReadableStream(
    {
      async pull(v) {
        try {
          const { done: k, value: C } = await c.next();
          if (k) {
            y(), v.close();
            return;
          }
          let N = C.byteLength;
          if (i) {
            let E = h += N;
            i(E);
          }
          v.enqueue(new Uint8Array(C));
        } catch (k) {
          throw y(k), k;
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
}, zd = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, wf = (e, n, i) => n + 2 < i && zd(e.charCodeAt(n + 1)) && zd(e.charCodeAt(n + 2)), jd = (e) => e <= 57 ? e - 48 : (e & 223) - 55, Ty = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, Py = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, Ly = (e) => {
  const n = Math.floor(e / 4), i = e % 4;
  return n * 3 + (i === 2 ? 1 : i === 3 ? 2 : 0);
}, Ay = (e) => {
  const n = e.length;
  let i = 0;
  return n > 0 && e.charCodeAt(n - 1) === 61 && (i++, n > 1 && e.charCodeAt(n - 2) === 61 && i++), Math.floor((n - i) * 3 / 4);
}, Ny = (e) => {
  const n = e.length;
  let i = 0, s = 0, c = !1;
  for (let h = 0; h < n; h++) {
    let m = e.charCodeAt(h);
    if (m === 37 && wf(e, h, n) && (m = jd(e.charCodeAt(h + 1)) * 16 + jd(e.charCodeAt(h + 2)), h += 2), !Py(m)) {
      if (m === 61) {
        s++;
        continue;
      }
      if (!Ty(m) || s > 0) {
        c = !0;
        continue;
      }
      i++;
    }
  }
  return c || s > 2 || s > 0 && (i + s) % 4 !== 0 || i % 4 === 1 ? Ay(e) : Ly(i);
}, $y = (e, n) => {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const i = e.indexOf(",");
  if (i < 0) return 0;
  const s = e.slice(5, i), c = e.slice(i + 1);
  if (/;base64/i.test(s))
    return n(c);
  let m = 0;
  for (let y = 0, v = c.length; y < v; y++) {
    const k = c.charCodeAt(y);
    if (k === 37 && wf(c, y, v))
      m += 1, y += 2;
    else if (k < 128)
      m += 1;
    else if (k < 2048)
      m += 2;
    else if (k >= 55296 && k <= 56319 && y + 1 < v) {
      const C = c.charCodeAt(y + 1);
      C >= 56320 && C <= 57343 ? (m += 4, y++) : m += 3;
    } else
      m += 3;
  }
  return m;
};
function Iy(e) {
  const n = typeof e == "string" ? e.indexOf("#") : -1;
  return $y(
    n === -1 ? e : e.slice(0, n),
    Ny
  );
}
const ou = "1.20.0", Ud = 64 * 1024, Fy = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: xi } = rt, qy = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (n, i) => String.fromCharCode(parseInt(i, 16))
), Bd = (e) => {
  if (!rt.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Vd = (e, ...n) => {
  try {
    return !!e(...n);
  } catch {
    return !1;
  }
}, zy = (e) => {
  const n = e.indexOf("://");
  let i = e;
  return n !== -1 && (i = i.slice(n + 3)), i.includes("@") || i.includes(":");
}, jy = (e) => {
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
  const { fetch: c, Request: h, Response: m } = e, y = c ? xi(c) : typeof fetch == "function", v = xi(h), k = xi(m);
  if (!y)
    return !1;
  const C = y && xi(i), N = y && (typeof s == "function" ? /* @__PURE__ */ ((D) => (O) => D.encode(O))(new s()) : async (D) => new Uint8Array(await new h(D).arrayBuffer())), E = v && C && Vd(() => {
    let D = !1;
    const O = new h(vn.origin, {
      body: new i(),
      method: "POST",
      get duplex() {
        return D = !0, "half";
      }
    }), Z = O.headers.has("Content-Type");
    return O.body != null && O.body.cancel(), D && !Z;
  }), L = k && C && Vd(() => rt.isReadableStream(new m("").body)), W = {
    stream: L && ((D) => D.body)
  };
  y && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((D) => {
    !W[D] && (W[D] = (O, Z) => {
      let Q = O && O[D];
      if (Q)
        return Q.call(O);
      throw new ne(
        `Response type '${D}' is not supported`,
        ne.ERR_NOT_SUPPORT,
        Z
      );
    });
  });
  const R = async (D) => {
    if (D == null)
      return 0;
    if (rt.isBlob(D))
      return D.size;
    if (rt.isSpecCompliantForm(D))
      return (await new h(vn.origin, {
        method: "POST",
        body: D
      }).arrayBuffer()).byteLength;
    if (rt.isArrayBufferView(D) || rt.isArrayBuffer(D))
      return D.byteLength;
    if (rt.isURLSearchParams(D) && (D = D + ""), rt.isString(D))
      return (await N(D)).byteLength;
  }, j = async (D, O) => {
    const Z = rt.toFiniteNumber(D.getContentLength());
    return Z ?? R(O);
  };
  return async (D) => {
    let {
      url: O,
      method: Z,
      data: Q,
      signal: ut,
      cancelToken: mt,
      timeout: J,
      onDownloadProgress: Rt,
      onUploadProgress: wt,
      responseType: At,
      headers: Ht,
      withCredentials: Qt = "same-origin",
      fetchOptions: ae,
      maxContentLength: ft,
      maxBodyLength: ge,
      maxRedirects: yt
    } = vf(D);
    const Mt = rt.isNumber(ft) && ft > -1, Xt = rt.isNumber(ge) && ge > -1, we = (ce) => rt.hasOwnProp(D, ce) ? D[ce] : void 0;
    let Et = c || fetch;
    At = At ? (At + "").toLowerCase() : "text";
    let ue = Oy(
      [ut, mt && mt.toAbortSignal()],
      J
    ), It = null;
    const pe = ue && ue.unsubscribe && (() => {
      ue.unsubscribe();
    });
    let Me, Ie = null;
    const Te = () => new ne(
      "Request body larger than maxBodyLength limit",
      ne.ERR_BAD_REQUEST,
      D,
      It
    );
    try {
      let ce;
      const be = we("auth");
      if (be) {
        const it = rt.getSafeProp(be, "username") || "", H = rt.getSafeProp(be, "password") || "";
        ce = {
          username: it,
          password: H
        };
      }
      if (zy(O)) {
        const it = new URL(O, vn.origin);
        if (!ce && (it.username || it.password)) {
          const H = Bd(it.username), B = Bd(it.password);
          ce = {
            username: H,
            password: B
          };
        }
        (it.username || it.password) && (it.username = "", it.password = "", O = it.href);
      }
      if (ce && (Ht.delete("authorization"), Ht.set(
        "Authorization",
        "Basic " + btoa(qy((ce.username || "") + ":" + (ce.password || "")))
      )), Mt && typeof O == "string" && O.startsWith("data:") && Iy(O) > ft)
        throw new ne(
          "maxContentLength size of " + ft + " exceeded",
          ne.ERR_BAD_RESPONSE,
          D,
          It
        );
      if (Xt && Z !== "get" && Z !== "head") {
        const it = await R(Q);
        if (typeof it == "number" && isFinite(it) && (Me = it, it > ge))
          throw Te();
      }
      const Le = Xt && (rt.isReadableStream(Q) || rt.isStream(Q)), _t = (it, H, B) => qd(
        it,
        Ud,
        (pt) => {
          if (Xt && pt > ge)
            throw Ie = Te();
          H && H(pt);
        },
        B
      );
      if (E && Z !== "get" && Z !== "head" && (wt || Le)) {
        if (Me = Me ?? await j(Ht, Q), Me !== 0 || Le) {
          let it = new h(O, {
            method: "POST",
            body: Q,
            duplex: "half"
          }), H;
          if (rt.isFormData(Q) && (H = it.headers.get("content-type")) && Ht.setContentType(H), it.body) {
            const [B, pt] = wt && Nd(
              Me,
              Fi($d(wt))
            ) || [];
            Q = _t(it.body, B, pt);
          }
        }
      } else if (Le && !v && C && Z !== "get" && Z !== "head")
        Q = _t(Q);
      else if (Le && v && !E && Z !== "get" && Z !== "head")
        throw new ne(
          "Stream request bodies are not supported by the current fetch implementation",
          ne.ERR_NOT_SUPPORT,
          D,
          It
        );
      rt.isString(Qt) || (Qt = Qt ? "include" : "omit");
      const q = v && "credentials" in h.prototype;
      if (rt.isFormData(Q)) {
        const it = Ht.getContentType();
        it && /^multipart\/form-data/i.test(it) && !/boundary=/i.test(it) && Ht.delete("content-type");
      }
      Ht.set("User-Agent", "axios/" + ou, !1);
      const K = ae == null ? ae : Object.assign(/* @__PURE__ */ Object.create(null), ae);
      K && (delete K.body, delete K.headers, delete K.method, delete K.signal, delete K.duplex, delete K.credentials);
      const dt = Object.assign(/* @__PURE__ */ Object.create(null), K, {
        signal: ue,
        method: Z.toUpperCase(),
        headers: af(Ht.normalize()),
        body: Q,
        duplex: "half",
        credentials: q ? Qt : void 0
      });
      v && (rt.forEach(Fy, (it, H) => {
        dt[H] === void 0 && (dt[H] = it);
      }), dt.signal === void 0 && (dt.signal = null), dt.body === void 0 && (dt.body = null)), yt === 0 && (dt.redirect = "manual", K && (K.redirect = "manual")), It = v && new h(O, dt);
      let Ft = await (v ? Et(It, K) : Et(O, dt));
      const re = An.from(Ft.headers);
      if (Mt) {
        const it = rt.toFiniteNumber(re.getContentLength());
        if (it != null && it > ft)
          throw new ne(
            "maxContentLength size of " + ft + " exceeded",
            ne.ERR_BAD_RESPONSE,
            D,
            It
          );
      }
      const oe = L && (At === "stream" || At === "response");
      if (L && Ft.body && (Rt || Mt || oe && pe)) {
        const it = {};
        ["status", "statusText", "headers"].forEach((se) => {
          it[se] = Ft[se];
        });
        const H = rt.toFiniteNumber(re.getContentLength()), [B, pt] = Rt && Nd(
          H,
          Fi($d(Rt), !0)
        ) || [];
        let jt = 0;
        const te = (se) => {
          if (Mt && (jt = se, jt > ft))
            throw new ne(
              "maxContentLength size of " + ft + " exceeded",
              ne.ERR_BAD_RESPONSE,
              D,
              It
            );
          B && B(se);
        };
        Ft = new m(
          qd(Ft.body, Ud, te, () => {
            pt && pt(), pe && pe();
          }),
          it
        );
      }
      At = At || "text";
      let Ut = await W[rt.findKey(W, At) || "text"](
        Ft,
        D
      );
      if (Mt && !L && !oe) {
        let it;
        if (Ut != null && (typeof Ut.byteLength == "number" ? it = Ut.byteLength : typeof Ut.size == "number" ? it = Ut.size : typeof Ut == "string" && (it = typeof s == "function" ? new s().encode(Ut).byteLength : Ut.length)), typeof it == "number" && it > ft)
          throw new ne(
            "maxContentLength size of " + ft + " exceeded",
            ne.ERR_BAD_RESPONSE,
            D,
            It
          );
      }
      return !oe && pe && pe(), await new Promise((it, H) => {
        bf(it, H, {
          data: Ut,
          headers: An.from(Ft.headers),
          status: Ft.status,
          statusText: Ft.statusText,
          config: D,
          request: It
        });
      });
    } catch (ce) {
      if (pe && pe(), ue && ue.aborted && ue.reason instanceof ne) {
        const be = ue.reason;
        throw be.config = D, It && (be.request = It), ce !== be && Object.defineProperty(be, "cause", {
          __proto__: null,
          value: ce,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), be;
      }
      if (Ie)
        throw It && !Ie.request && (Ie.request = It), Ie;
      if (ce instanceof ne)
        throw It && !ce.request && (ce.request = It), ce;
      if (ce && ce.name === "TypeError" && /Load failed|fetch/i.test(ce.message)) {
        const be = new ne(
          "Network Error",
          ne.ERR_NETWORK,
          D,
          It,
          ce && ce.response
        );
        throw Object.defineProperty(be, "cause", {
          __proto__: null,
          value: ce.cause || ce,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), be;
      }
      throw ne.from(ce, ce && ce.code, D, It, ce && ce.response);
    }
  };
}, Uy = /* @__PURE__ */ new Map(), xf = (e) => {
  let n = e && e.env || {};
  const { fetch: i, Request: s, Response: c } = n, h = [s, c, i];
  let m = h.length, y = m, v, k, C = Uy;
  for (; y--; )
    v = h[y], k = C.get(v), k === void 0 && C.set(v, k = y ? /* @__PURE__ */ new Map() : jy(n)), C = k;
  return k;
};
xf();
const au = {
  http: Kb,
  xhr: Cy,
  fetch: {
    get: xf
  }
};
rt.forEach(au, (e, n) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: n });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: n });
  }
});
const Hd = (e) => `- ${e}`, By = (e) => rt.isFunction(e) || e === null || e === !1;
function Vy(e, n) {
  e = rt.isArray(e) ? e : [e];
  const { length: i } = e;
  let s, c;
  const h = {};
  for (let m = 0; m < i; m++) {
    s = e[m];
    let y;
    if (c = s, !By(s) && (c = au[(y = String(s)).toLowerCase()], c === void 0))
      throw new ne(`Unknown adapter '${y}'`);
    if (c && (rt.isFunction(c) || (c = c.get(n))))
      break;
    h[y || "#" + m] = c;
  }
  if (!c) {
    const m = Object.entries(h).map(
      ([v, k]) => `adapter ${v} ` + (k === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let y = i ? m.length > 1 ? `since :
` + m.map(Hd).join(`
`) : " " + Hd(m[0]) : "as no adapter specified";
    throw new ne(
      "There is no suitable adapter to dispatch the request " + y,
      ne.ERR_NOT_SUPPORT
    );
  }
  return c;
}
const kf = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Vy,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: au
};
function ul(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Ca(null, e);
}
function cl(e) {
  const n = rt.toSafeFlatObject(e);
  return ul(n), n.headers = An.from(rt.getSafeProp(n, "headers")), n.data = sl.call(n, n.transformRequest), ["post", "put", "patch"].indexOf(n.method) !== -1 && n.headers.setContentType("application/x-www-form-urlencoded", !1), kf.getAdapter(n.adapter || Sa.adapter, n)(n).then(
    function(c) {
      ul(n), n.response = c;
      try {
        c.data = sl.call(n, n.transformResponse, c);
      } finally {
        delete n.response;
      }
      return c.headers = An.from(c.headers), c;
    },
    function(c) {
      if (!gf(c) && (ul(n), c && c.response)) {
        n.response = c.response;
        try {
          c.response.data = sl.call(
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
const Ki = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, n) => {
  Ki[e] = function(s) {
    return typeof s === e || "a" + (n < 1 ? "n " : " ") + e;
  };
});
const Wd = {};
Ki.transitional = function(n, i, s) {
  function c(h, m) {
    return "[Axios v" + ou + "] Transitional option '" + h + "'" + m + (s ? ". " + s : "");
  }
  return (h, m, y) => {
    if (n === !1)
      throw new ne(
        c(m, " has been removed" + (i ? " in " + i : "")),
        ne.ERR_DEPRECATED
      );
    return i && !Wd[m] && (Wd[m] = !0, console.warn(
      c(
        m,
        " has been deprecated since v" + i + " and will be removed in the near future"
      )
    )), n ? n(h, m, y) : !0;
  };
};
Ki.spelling = function(n) {
  return (i, s) => (console.warn(`${s} is likely a misspelling of ${n}`), !0);
};
function Hy(e, n, i) {
  if (typeof e != "object" || e === null)
    throw new ne("options must be an object", ne.ERR_BAD_OPTION_VALUE);
  const s = Object.keys(e);
  let c = s.length;
  for (; c-- > 0; ) {
    const h = s[c], m = Object.prototype.hasOwnProperty.call(n, h) ? n[h] : void 0;
    if (m) {
      const y = e[h], v = y === void 0 || m(y, h, e);
      if (v !== !0)
        throw new ne(
          "option " + h + " must be " + v,
          ne.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (i !== !0)
      throw new ne("Unknown option " + h, ne.ERR_BAD_OPTION);
  }
}
const Pi = {
  assertOptions: Hy,
  validators: Ki
}, Pn = Pi.validators;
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
`, y + 1), k = v === -1 ? "" : m.slice(v + 1);
            String(s.stack).endsWith(k) || (s.stack += `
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
    s !== void 0 && Pi.assertOptions(
      s,
      {
        silentJSONParsing: Pn.transitional(Pn.boolean),
        forcedJSONParsing: Pn.transitional(Pn.boolean),
        clarifyTimeoutError: Pn.transitional(Pn.boolean),
        legacyInterceptorReqResOrdering: Pn.transitional(Pn.boolean),
        advertiseZstdAcceptEncoding: Pn.transitional(Pn.boolean),
        validateStatusUndefinedResolves: Pn.transitional(Pn.boolean)
      },
      !1
    ), c != null && (rt.isFunction(c) ? i.paramsSerializer = {
      serialize: c
    } : Pi.assertOptions(
      c,
      {
        encode: Pn.function,
        serialize: Pn.function
      },
      !0
    )), i.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? i.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : i.allowAbsoluteUrls = !0), Pi.assertOptions(
      i,
      {
        baseUrl: Pn.spelling("baseURL"),
        withXsrfToken: Pn.spelling("withXSRFToken")
      },
      !0
    ), i.method = (rt.getSafeProp(i, "method") || rt.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let m = h && rt.merge(h.common, h[i.method]);
    h && rt.forEach(mf.concat("common"), (W) => {
      delete h[W];
    }), i.headers = An.concat(m, h);
    const y = [];
    let v = !0;
    this.interceptors.request.forEach(function(R) {
      if (typeof R.runWhen == "function" && R.runWhen(i) === !1)
        return;
      v = v && R.synchronous;
      const j = i.transitional || nu;
      j && j.legacyInterceptorReqResOrdering ? y.unshift(R.fulfilled, R.rejected) : y.push(R.fulfilled, R.rejected);
    });
    const k = [];
    this.interceptors.response.forEach(function(R) {
      k.push(R.fulfilled, R.rejected);
    });
    let C, N = 0, E;
    if (!v) {
      const W = [cl.bind(this), void 0];
      for (W.unshift(...y), W.push(...k), E = W.length, C = Promise.resolve(i); N < E; )
        C = C.then(W[N++], W[N++]);
      return C;
    }
    E = y.length;
    let L = i;
    for (; N < E; ) {
      const W = y[N++], R = y[N++];
      try {
        L = W ? W(L) : L;
      } catch (j) {
        if (!R) {
          C = Promise.reject(j);
          break;
        }
        try {
          const D = R.call(this, j);
          rt.isThenable(D) && (C = Promise.resolve(D).then(
            () => cl.call(this, L)
          ));
        } catch (D) {
          C = Promise.reject(D);
        }
        break;
      }
    }
    if (!C)
      try {
        C = cl.call(this, L);
      } catch (W) {
        C = Promise.reject(W);
      }
    for (N = 0, E = k.length; N < E; )
      C = C.then(k[N++], k[N++]);
    return C;
  }
  getUri(n) {
    n = go(this.defaults, n);
    const i = _f(n.baseURL, n.url, n.allowAbsoluteUrls, n);
    return df(i, n.params, n.paramsSerializer);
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
let Wy = class Ef {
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
      token: new Ef(function(c) {
        n = c;
      }),
      cancel: n
    };
  }
};
function Yy(e) {
  return function(i) {
    return e.apply(null, i);
  };
}
function Gy(e) {
  return rt.isObject(e) && e.isAxiosError === !0;
}
const Li = {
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
Object.entries(Li).forEach(([e, n]) => {
  Li[n] === void 0 && (Li[n] = e);
});
function Sf(e) {
  const n = new fo(e), i = Gp(fo.prototype.request, n);
  return rt.extend(i, fo.prototype, n, { allOwnKeys: !0 }), rt.extend(i, n, null, { allOwnKeys: !0 }), i.create = function(c) {
    return Sf(go(e, c));
  }, i;
}
const ln = Sf(Sa);
ln.Axios = fo;
ln.CanceledError = Ca;
ln.CancelToken = Wy;
ln.isCancel = gf;
ln.VERSION = ou;
ln.toFormData = Gi;
ln.AxiosError = ne;
ln.Cancel = ln.CanceledError;
ln.all = function(n) {
  return Promise.all(n);
};
ln.spread = Yy;
ln.isAxiosError = Gy;
ln.mergeConfig = go;
ln.AxiosHeaders = An;
ln.formToJSON = (e) => hf(rt.isHTMLForm(e) ? new FormData(e) : e);
ln.getAdapter = kf.getAdapter;
ln.HttpStatusCode = Li;
ln.default = ln;
const {
  Axios: oM,
  AxiosError: aM,
  CanceledError: iM,
  isCancel: sM,
  CancelToken: lM,
  VERSION: uM,
  all: cM,
  Cancel: dM,
  isAxiosError: pM,
  spread: fM,
  toFormData: hM,
  AxiosHeaders: mM,
  HttpStatusCode: gM,
  formToJSON: bM,
  getAdapter: yM,
  mergeConfig: _M,
  create: vM
} = ln, Xi = ln.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function Yd() {
  const e = "csrftoken=", i = decodeURIComponent(document.cookie).split(";");
  for (let s of i)
    if (s = s.trim(), s.indexOf(e) === 0)
      return s.substring(e.length);
  return "";
}
Xi.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
Xi.interceptors.response.use(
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
function Gd(e, n = {}) {
  const i = Dl(e), s = ye(null), c = ye(null), h = ye(!0), m = Xi.get(i, {
    headers: n
  }).then((y) => (c.value = y.data, h.value = !1, { loading: h, backendError: s, responseData: c })).catch((y) => (s.value = y, h.value = !1, { loading: h, backendError: s, responseData: c }));
  return {
    loading: h,
    backendError: s,
    responseData: c,
    then: (y, v) => m.then(y, v)
  };
}
function Pl(e, n, i = {}) {
  const s = Dl(e), c = ye(null), h = ye(null), m = ye(!0), y = Xi.post(s, Dl(n), {
    headers: i
  }).then((v) => (h.value = v.data, m.value = !1, { loading: m, backendError: c, responseData: h })).catch((v) => (c.value = v, m.value = !1, { loading: m, backendError: c, responseData: h }));
  return {
    loading: m,
    backendError: c,
    responseData: h,
    then: (v, k) => y.then(v, k)
  };
}
function Ky() {
  const e = {};
  try {
    const n = Uo();
    n && n.menuVersion != null && (e["X-Menu-Version"] = String(n.menuVersion));
    const i = typeof window < "u" ? window.reportkey : null, s = i && n && typeof n.getPreferenceVersion == "function" && n.getPreferenceVersion(i);
    s && (e["X-Preferences-Version"] = String(s));
  } catch {
  }
  return e;
}
const Io = {
  async wspost(e, n, i = {}) {
    const s = {
      Authorization: "Bearer " + window.service_token
    }, { loading: c, backendError: h, responseData: m } = await Pl(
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
    }, { loading: s, backendError: c, responseData: h } = await Gd(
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
      "X-CSRFToken": Yd(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: c, backendError: h, responseData: m } = await Pl(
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
      "X-CSRFToken": Yd(),
      "Content-Type": "application/json;charset=utf-8",
      ...Ky()
    }, { loading: s, backendError: c, responseData: h } = await Gd(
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
    }, { backendError: i } = await Pl(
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
}, Kd = {
  id: -1
};
class yr {
  constructor(n = {}) {
    Object.assign(this, Kd), Object.assign(this, n);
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
    return Object.keys(Kd).every(
      (n) => this[n] !== void 0 && this[n] !== null
    );
  }
  // Update properties while preserving existing ones
  update(n = []) {
    return Object.assign(this, Object.fromEntries(n)), this;
  }
}
const Br = {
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
}, jr = (e, n) => {
  if (!e) return "";
  const i = new Date(e);
  return moment(i).format(n || window.datetimeformat);
}, Xy = (e, n) => {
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
function Qy(e, n = 300) {
  let i;
  return function(...c) {
    const h = () => {
      i = null, e.apply(this, c);
    };
    clearTimeout(i), i = setTimeout(h, n), i || e.apply(this, c);
  };
}
const Xe = (e, n = 6) => {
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
      let k = m === void 0 ? "" : h.substring(v), C = -1, N;
      for (N = v; N > 0; N--)
        C++, C % 3 === 0 && N !== v && (!s || N > 1) && (k = y + k), k = h.charAt(N - 1) + k;
      h = k;
    }
    return h;
  }
  return (e ? e.toLocaleString() : null) || "0";
};
function Ll(e, n = 150) {
  let i;
  return (...s) => {
    clearTimeout(i), i = setTimeout(() => e(...s), n);
  };
}
function _n(e) {
  return e ? String(e).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function Jy(e) {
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
      const v = window.innerWidth - y.node().offsetWidth - 20, k = window.innerHeight - y.node().offsetHeight - 20;
      if (h > v && (m = c + 5), m > k && (m = c - y.node().offsetHeight - 25), y.style("left", h + "px"), y.style("top", m + "px"), typeof i.stopPropagation == "function")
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
function Cf(e, n) {
  if (!(!e || typeof e != "object")) {
    try {
      (e.preferences || e.preferences_version) && n && Hp(
        Uo(),
        n,
        e.preferences,
        e.preferences_version
      );
    } catch {
    }
    try {
      const i = Uo();
      i.syncMenu && i.syncMenu(e);
    } catch {
    }
  }
}
function Al(e) {
  function n() {
    const h = [];
    for (const [m, y] of Object.entries(e.operationplanChanges))
      y.id = m, h.push(ha({ ...y, id: m }));
    return h;
  }
  function i(h) {
    return h.map((m) => {
      const y = { ...m };
      return delete y.end, delete y.start, y.startdate && (y.startdate = ki(y.startdate)), y.enddate && (y.enddate = ki(y.enddate)), y.operationplan__startdate && (y.operationplan__startdate = ki(y.operationplan__startdate)), y.operationplan__enddate && (y.operationplan__enddate = ki(y.operationplan__enddate)), y;
    });
  }
  async function s() {
    var k, C;
    const h = n();
    if (h.length === 0) return !1;
    const m = Sn("resolveConstraints", 1);
    Br.isPlanningBoard && m ? await vr.postToEngine({
      resolveConstraints: m === 1,
      propagateFwd: !h.some(
        (N) => "end" in N || "enddate" in N || "operationplan__enddate" in N
      ),
      operationplans: i(h)
    }) : await vr.postToEngine(i(h)), e.operationplanChanges = {}, window.operationplanChanges = {};
    const y = document.getElementById("app"), v = ((k = e.operationplan) == null ? void 0 : k.reference) || ((C = e.operationplan) == null ? void 0 : C.operationplan__reference);
    return y && v && y.dispatchEvent(
      new CustomEvent("saved", { detail: { reference: v } })
    ), !0;
  }
  async function c() {
    const h = n();
    if (!(!h || h.length === 0))
      if (Br.isPlanningBoard)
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
const dl = window.moment;
function Ai(e) {
  const { saveBatchChanges: n } = Al(e);
  function i(y, v) {
    ["status", "operationplan__status"].includes(y) ? e.operationplan.status = v : y === "startdate" || y === "operationplan__startdate" ? (e.operationplan.start = v, e.operationplan[y] = v) : y === "enddate" || y === "operationplan__enddate" ? (e.operationplan.end = v, e.operationplan[y] = v) : y === "quantity" || y === "operationplan__quantity" ? (e.operationplan.quantity = parseFloat(v), e.operationplan[y] = parseFloat(v)) : y === "quantity_completed" || y === "operationplan__quantity_completed" ? (e.operationplan.quantity_completed = parseFloat(v), e.operationplan[y] = parseFloat(v)) : ((y === "remark" || y === "operationplan__remark") && (e.operationplan.remark = v), e.operationplan[y] = v);
  }
  function s(y, v) {
    switch (e.mode) {
      case "table":
        if (typeof window.displayongrid == "function") {
          let k = [];
          if (window.jQuery && (k = (window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || []).filter(Boolean)), k.length === 0 && (k = e.selectedOperationplans.map(
            (C) => typeof C == "string" ? C : C.id || C.reference || C.operationplan__reference
          ).filter(Boolean)), k.length === 0) {
            const C = e.operationplan.reference || e.operationplan.id;
            C && C !== -1 && k.push(C);
          }
          k.forEach((C) => window.displayongrid(C, y, v));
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
    const k = e.operationplan.status;
    if (i(y, v), ["status", "operationplan__status"].includes(y) && e.mode === "kanban" && e.moveKanbanCard(e.operationplan.reference, k, v), e.selectedOperationplans.forEach((C) => {
      const N = typeof C == "string" ? C : C.id || C.reference || C.operationplan__reference;
      N && e.trackOperationplanChanges(N, y, v);
    }), e.selectedOperationplans.length === 0) {
      const C = e.operationplan.reference || e.operationplan.id;
      C && C !== -1 && e.trackOperationplanChanges(C, y, v);
    }
    Br.isPlanningBoard && await n();
  }
  async function h(y) {
    return y === "no_action" || y === "erp_incr_export" ? !1 : (e.selectedOperationplans.forEach((v) => {
      const k = typeof v == "string" ? v : v.id || v.reference || v.operationplan__reference, C = typeof v == "object" && Object.prototype.hasOwnProperty.call(v, "operationplan__status") ? "operationplan__status" : "status";
      e.trackOperationplanChanges(k, C, y), typeof window.displayongrid == "function" && window.displayongrid(k, C, y);
    }), e.operationplan.status = y, e.selectedStatusCounts = {}, e.selectedOperationplans.forEach((v) => {
      var L;
      const k = typeof v == "string" ? v : v.reference || v.operationplan__reference, C = typeof v == "object" && Object.prototype.hasOwnProperty.call(v, "operationplan__status") ? "operationplan__status" : "status", N = typeof v == "string" ? void 0 : v[C], E = ((L = e.operationplanChanges[k]) == null ? void 0 : L[C]) || N || "proposed";
      e.selectedStatusCounts[E] = (e.selectedStatusCounts[E] || 0) + 1;
    }), Br.isPlanningBoard ? await n() : !1);
  }
  async function m(y, v) {
    if (e.selectedOperationplans.length === 0 || !v) return !1;
    const k = y === "startdate" ? (L) => L.startdate || L.operationplan__startdate || L.start : (L) => L.enddate || L.operationplan__enddate || L.end;
    let C = null;
    if (e.selectedOperationplans.forEach((L) => {
      const W = k(L);
      if (!W) return;
      const R = new dl(W);
      R.isValid() && (C === null ? C = R : y === "startdate" ? R.isBefore(C) && (C = R) : R.isAfter(C) && (C = R));
    }), C === null) return !1;
    const N = new dl(v, "YYYY-MM-DDTHH:mm:ss");
    if (!N.isValid()) return !1;
    const E = N.diff(C);
    return e.selectedOperationplans.forEach((L) => {
      const W = typeof L == "string" ? L : L.reference || L.operationplan__reference, R = k(L);
      if (!R) return;
      const j = new dl(R);
      if (!j.isValid()) return;
      const O = j.clone().add(E, "milliseconds").format("YYYY-MM-DDTHH:mm:ss");
      e.trackOperationplanChanges(W, y, O);
    }), y === "startdate" ? (e.operationplan.start = v, e.operationplan.startdate = v, e.operationplan.operationplan__startdate = v) : (e.operationplan.end = v, e.operationplan.enddate = v, e.operationplan.operationplan__enddate = v), Br.isPlanningBoard ? await n() : !1;
  }
  return { setEditFormValues: c, setStatus: h, shiftGroupDates: m };
}
const qr = window.moment, Nn = T0("operationplans", {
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
      if (this.selectedOperationplans.length = 0, this.selectedOperationplans.push(...ha(i)), e.length === 0)
        this.operationplan = new yr();
      else if (n === !1)
        this.selectedOperationplans.length === 1 && await this.loadOperationplans(i, !0, i);
      else {
        const h = e[0];
        this.loading = !0, this.error.showError = !1;
        try {
          const m = await vr.getOperationplanDetails({
            reference: h
          }), y = ha(m.responseData.value), v = Array.isArray(y) ? y == null ? void 0 : y[0] : y;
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
          this.kanbanoperationplans[s] = m.value, Cf(m.value, Br.reportKey);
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
      const h = (k) => k.reference == e || k.operationplan__reference == e || k.id == e, m = [];
      for (let k = c.rows.length - 1; k >= 0; k--)
        h(c.rows[k]) && m.unshift(c.rows.splice(k, 1)[0]);
      if (m.length === 0) return;
      for (const k of m)
        k.status = i, Object.prototype.hasOwnProperty.call(
          k,
          "operationplan__status"
        ) && (k.operationplan__status = i), k.dirty = !0;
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
      }, this.selectedOperationplans = [], this.selectedStatusCounts = {}, this.operationplanChanges = {}, this.multipleGanttSelectData = null, this.multiSelectOperationplans = {}, window.operationplanChanges = ha(this.operationplanChanges);
      const s = document.getElementById("app");
      !e && s && i && s.dispatchEvent(
        new CustomEvent("saved", { detail: { reference: i } })
      ), this.mode === "kanban" && n && this.loadKanbanData();
    },
    async saveOperationplanChanges() {
      return this._saveComposable || (this._saveComposable = Al(this)), this._saveComposable.savePendingChanges();
    },
    async saveBatchChanges() {
      return this._saveComposable || (this._saveComposable = Al(this)), this._saveComposable.saveBatchChanges();
    },
    async erpExport() {
      var e, n, i, s, c;
      try {
        const h = [], m = (v) => {
          var C;
          const k = v.operationplan || v;
          return {
            reference: v.reference || k.reference || v.operationplan__reference,
            type: v.type || k.type || v.operationplan__type || v.ordertype || k.ordertype || ((C = this.multiSelectOperationplans[v.reference || k.reference]) == null ? void 0 : C.type),
            quantity: v.quantity ?? k.quantity ?? v.operationplan__quantity,
            enddate: v.end || k.end || v.enddate || v.operationplan__enddate
          };
        };
        if (this.selectedOperationplans.length > 0)
          for (const v of this.selectedOperationplans)
            if (typeof v == "string") {
              const k = this.operationplans[v];
              k && h.push(m(k));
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
              const k = new qr(y[v[1]], [
                window.datetimeformat,
                qr.ISO_8601
              ]);
              k._d !== "Invalid Date" && (s[v[1]] === null ? s[v[1]] = k : s[v[1]] = qr.min(
                s[v[1]],
                k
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
        (y.loadplans || []).forEach((k) => {
          var N;
          const C = (N = k.resource) == null ? void 0 : N.name;
          if (C)
            if (m.has(C)) {
              const E = m.get(C);
              (k.alternates || []).forEach(
                (L) => E.alternates.add(L.name)
              );
            } else {
              const E = /* @__PURE__ */ new Set();
              (k.alternates || []).forEach((L) => E.add(L.name)), m.set(C, {
                resource: k.resource,
                alternates: E
              });
            }
        });
        const v = y.resource || y.resources;
        v && Array.isArray(v) && v.forEach((k) => {
          if (!Array.isArray(k) || k.length < 2) return;
          const C = String(k[0]);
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
          let k = Object.keys(y).includes(n) ? n : n.includes("operationplan__") ? n.replace("operationplan__", "") : "operationplan__" + n;
          ["DO", "MO", "WO"].includes(y.type) && (k === "quantity" || k === "quantity_completed") && (["ResourceDetail", "InventoryDetail"].includes(
            Br.reportKey.split(".").pop()
          ) || y.type === "DO") && (k = "operationplan__" + k.replace("operationplan__", "")), y[k] = s;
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
      window.operationplanChanges = ha(this.operationplanChanges);
    }
  }
});
/*!
  * shared v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const qi = typeof window < "u", Hr = (e, n = !1) => n ? Symbol.for(e) : Symbol(e), Zy = (e, n, i) => t_({ l: e, k: n, s: i }), t_ = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), pn = (e) => typeof e == "number" && isFinite(e), Of = (e) => su(e) === "[object Date]", zi = (e) => su(e) === "[object RegExp]", iu = (e) => en(e) && Object.keys(e).length === 0, fn = Object.assign, e_ = Object.create, We = (e = null) => e_(e);
let Xd;
const Qi = () => Xd || (Xd = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : We()), n_ = Object.prototype.hasOwnProperty;
function pr(e, n) {
  return n_.call(e, n);
}
function dn(e, n) {
  const i = e[n];
  return pr(e, n) ? i : void 0;
}
function Df(e) {
  return pr(Object.prototype, e);
}
const tn = Array.isArray, Qe = (e) => typeof e == "function", le = (e) => typeof e == "string", Ze = (e) => typeof e == "boolean", $e = (e) => e !== null && typeof e == "object", r_ = (e) => $e(e) && Qe(e.then) && Qe(e.catch), Mf = Object.prototype.toString, su = (e) => Mf.call(e), en = (e) => su(e) === "[object Object]", Rf = (e) => e == null ? "" : tn(e) || en(e) && e.toString === Mf ? JSON.stringify(e, null, 2) : String(e);
function lu(e, n = "") {
  return e.reduce((i, s, c) => c === 0 ? i + s : i + n + s, "");
}
function o_(e, n) {
  typeof console < "u" && (console.warn("[intlify] " + e), n && console.warn(n.stack));
}
function Ji(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function a_(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Tf = /^javascript:/i, i_ = /^data:/i, s_ = /^(?:href|xlink:href|src|data|action|formaction)$/i, l_ = /^use$/i, u_ = /^(?:href|xlink:href)$/i, Pf = /&#(?:x([0-9a-f]+)|(\d+));?/gi, c_ = /&(?:Tab|NewLine);/g, d_ = /&colon;?/gi, p_ = /[\u0000-\u0020\u007f-\u009f]/g, f_ = /^on\w/i, h_ = /^srcdoc$/i, m_ = /^(?:base|animate|set|script|plaintext)$/i, g_ = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, pl = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, fl = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, Ei = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function Lf(e, n, i) {
  const s = n || i;
  if (!s)
    return e;
  const c = Number.parseInt(s, n ? 16 : 10);
  return c <= 127 ? String.fromCharCode(c) : e;
}
function Af(e) {
  return e.replace(Pf, Lf).replace(c_, "").replace(d_, ":").replace(p_, "");
}
function b_(e) {
  return Tf.test(Af(e));
}
function y_(e) {
  const n = /url\s*\(/gi;
  let i = "", s = 0, c;
  for (; (c = n.exec(e)) !== null; ) {
    const h = c.index, m = n.lastIndex - 1;
    let y = m + 1, v = 1, k = null;
    for (; y < e.length; y++) {
      const E = e[y];
      if (k) {
        E === k && (k = null);
        continue;
      }
      if (E === '"' || E === "'")
        k = E;
      else if (E === "(")
        v++;
      else if (E === ")" && (v--, v === 0))
        break;
    }
    if (v !== 0)
      break;
    const C = e.slice(m + 1, y).trim(), N = C.startsWith('"') && C.endsWith('"') || C.startsWith("'") && C.endsWith("'") ? C.slice(1, -1).trim() : C;
    i += e.slice(s, h), i += b_(N) ? "url(about:blank)" : e.slice(h, y + 1), s = y + 1;
  }
  return i + e.slice(s);
}
function Nf(e, n, i = "") {
  if (s_.test(e)) {
    const c = Af(n);
    if (Tf.test(c) || i_.test(c) && u_.test(e) && l_.test(i))
      return "about:blank";
  }
  const s = e.toLowerCase() === "style" ? y_(n) : n;
  return a_(s);
}
function uo(e) {
  return e.replace(/</g, "&lt;");
}
function __(e, n, i, s, c) {
  let h = n;
  if (f_.test(n) ? (c.eventHandler = !0, h = `&#111;n${n.slice(2)}`) : h_.test(n) && (c.srcdoc = !0, h = `&#115;${n.slice(1)}`), i === void 0)
    return h;
  const m = s || "";
  return `${h}=${m}${Nf(n, i, e)}${m}`;
}
const wr = 0, Qd = 1, Jd = 2, v_ = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, w_ = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, x_ = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, k_ = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, E_ = /^(?:foreignobject|desc|title)$/, S_ = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, $f = /^(?:mi|mo|mn|ms|mtext)$/, C_ = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Nl(e) {
  return e.replace(/[A-Z]+/g, (n) => n.toLowerCase());
}
function O_(e, n) {
  return !!e && e.namespace !== wr && (!e.integration || $f.test(e.name) && (n === "mglyph" || n === "malignmark")) && !(e.name === "annotation-xml" && n === "svg");
}
function D_(e, n) {
  return w_.test(e) || e === "font" && (n.has("color") || n.has("face") || n.has("size"));
}
function uu(e, n, i) {
  let s = "";
  for (let c = e.length - 1; c >= n; c--) {
    const h = e[c];
    h.namespace === wr && h.name === "form" ? i[h.part] = uo(i[h.part]) : s += `</${h.name}>`;
  }
  return e.length = n, s;
}
function If(e, n) {
  let i = e.length;
  for (; i > 0 && e[i - 1].namespace !== wr && !e[i - 1].integration; )
    i--;
  return uu(e, i, n);
}
function M_(e, n, i, s, c, h) {
  const m = n.length + 1;
  let y = "";
  const v = e[e.length - 1];
  if (O_(v, i)) {
    if (!D_(i, s)) {
      const k = v.namespace === Jd && i === "annotation-xml" ? Nf("encoding", s.get("encoding") || "").replace(Pf, Lf) : "";
      if (k.includes("&")) {
        h.encoding = !0;
        return;
      }
      return c || e.push({
        name: i,
        namespace: v.namespace,
        integration: v.namespace === Qd ? E_.test(i) : $f.test(i) || C_.test(k),
        part: m
      }), y;
    }
    y = If(e, n);
  }
  if (x_.test(i))
    for (let k = e.length - 1; k >= 0; k--) {
      const C = e[k];
      if (C.namespace === wr ? k_.test(C.name) : C.integration)
        break;
      if (C.namespace === wr && C.name === "p") {
        y += uu(e, k, n);
        break;
      }
    }
  if (!S_.test(i))
    return i === "svg" || i === "math" ? c || e.push({
      name: i,
      namespace: i === "svg" ? Qd : Jd,
      integration: !1,
      part: m
    }) : v_.test(i) || e.push({ name: i, namespace: wr, integration: !1, part: m }), y;
}
function R_(e, n, i) {
  let s = "";
  (i === "p" || i === "br") && (s = If(e, n));
  let c = e.length - 1;
  for (; c >= 0 && e[c].namespace !== wr && e[c].name !== i; )
    c--;
  if (!(c >= 0 && e[c].namespace !== wr)) for (; c >= 0 && !(e[c].namespace === wr && e[c].name === i); )
    c--;
  return c < 0 ? i === "br" || i === "p" ? s : void 0 : (s += uu(e, c + 1, n), e.length = c, s);
}
function Ff(e, n, i) {
  pl.lastIndex = n;
  const s = pl.exec(e);
  if (!s)
    return;
  const [, c, h] = s;
  let m = s[0];
  const y = /* @__PURE__ */ new Map();
  let v;
  for (fl.lastIndex = pl.lastIndex; v = fl.exec(e); ) {
    const [k, C, N, E, L, W, R, j] = v;
    if (N) {
      const D = fl.lastIndex;
      return [
        c ? e.slice(n, D) : m + k,
        h,
        D,
        !c && C.endsWith("/"),
        y
      ];
    }
    if (L && !R)
      break;
    if (!c) {
      const D = L ? W : j, O = Nl(E);
      y.has(O) || y.set(O, D || ""), m += C + __(h, E, D, L, i);
    }
  }
  return [m, h, -1, !1, y];
}
function T_(e, n, i) {
  for (let s = e.indexOf("</", n); s !== -1; s = e.indexOf("</", s + 2)) {
    const c = Ff(e, s, {});
    if (c && c[1].toLowerCase() === i.toLowerCase())
      return c[2] === -1 ? -1 : s;
  }
  return -1;
}
function P_(e) {
  const n = {}, i = [], s = [];
  let c = 0, h;
  for (; (h = e.indexOf("<", c)) !== -1; ) {
    i.push(e.slice(c, h)), c = h + 1;
    const m = Ff(e, h, n);
    if (m) {
      const [y, v, k, C, N] = m;
      if (k === -1) {
        n.unclosed = !0, i.push(uo(e.slice(h))), c = e.length;
        break;
      }
      if (c = k, y[1] === "/") {
        const E = R_(s, i, Nl(v));
        E === void 0 ? n.closed = !0 : (E && (n.closed = !0), i.push(E + y));
      } else if (m_.test(v))
        n.element = !0, i.push(uo(y));
      else {
        let E = "", L = y, W = C;
        if (g_.test(v)) {
          const j = T_(e, k, v);
          if (j === -1) {
            n.unclosed = !0, i.push(uo(y));
            continue;
          }
          E = uo(e.slice(k, j)), c = j, C && (n.selfClosing = !0, L = y.replace(/\/+>$/, ">"), W = !1);
        }
        const R = M_(s, i, Nl(v), N, W, n);
        R === void 0 ? (n.closed = !0, i.push(uo(y) + E)) : i.push(R, L + E);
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
    n.closed = !0, y.namespace === wr && y.name === "form" ? i[y.part] = uo(i[y.part]) : i.push(`</${y.name}>`);
  }
  return i.join("");
}
const Zd = (e) => !$e(e) || tn(e);
function Ni(e, n) {
  if (Zd(e) || Zd(n) || n === Object.prototype)
    throw new Error("Invalid value");
  const i = [{ src: e, des: n }];
  for (; i.length; ) {
    const { src: s, des: c } = i.pop();
    Object.keys(s).forEach((h) => {
      if (h === "__proto__")
        return;
      const m = s[h];
      if (tn(m)) {
        const y = [];
        y.length = m.length, c[h] = y, i.push({ src: m, des: y });
      } else $e(m) ? ((!$e(c[h]) || tn(c[h])) && (c[h] = We()), i.push({ src: m, des: c[h] })) : c[h] = m;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function L_(e, n, i) {
  return { line: e, column: n, offset: i };
}
function $l(e, n, i) {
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
}, A_ = 17;
function Zi(e, n, i = {}) {
  const { domain: s, messages: c, args: h } = i, m = e, y = new SyntaxError(String(m));
  return y.code = e, n && (y.location = n), y.domain = s, y;
}
function N_(e) {
  throw e;
}
const Cr = " ", $_ = "\r", qn = `
`, I_ = "\u2028", F_ = "\u2029";
function q_(e) {
  const n = e;
  let i = 0, s = 1, c = 1, h = 0;
  const m = (J) => n[J] === $_ && n[J + 1] === qn, y = (J) => n[J] === qn, v = (J) => n[J] === F_, k = (J) => n[J] === I_, C = (J) => m(J) || y(J) || v(J) || k(J), N = () => i, E = () => s, L = () => c, W = () => h, R = (J) => m(J) || v(J) || k(J) ? qn : n[J], j = () => R(i), D = () => R(i + h);
  function O() {
    return h = 0, C(i) && (s++, c = 0), m(i) && i++, i++, c++, n[i];
  }
  function Z() {
    return m(i + h) && h++, h++, n[i + h];
  }
  function Q() {
    i = 0, s = 1, c = 1, h = 0;
  }
  function ut(J = 0) {
    h = J;
  }
  function mt() {
    const J = i + h;
    for (; J !== i; )
      O();
    h = 0;
  }
  return {
    index: N,
    line: E,
    column: L,
    peekOffset: W,
    charAt: R,
    currentChar: j,
    currentPeek: D,
    next: O,
    peek: Z,
    reset: Q,
    resetPeek: ut,
    skipToPeek: mt
  };
}
const Or = void 0, tp = "	", ep = "'", z_ = "tokenizer";
function j_(e, n = {}) {
  const i = n.location !== !1, s = q_(e), c = () => s.index(), h = () => L_(s.line(), s.column(), s.index()), m = h(), y = c(), v = {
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
  }, k = () => v, { onError: C } = n;
  function N(H, B, pt, ...jt) {
    const te = k();
    if (B.column += pt, B.offset += pt, C) {
      const se = i ? $l(te.startLoc, B) : null, Ce = Zi(H, se, {
        domain: z_,
        args: jt
      });
      C(Ce);
    }
  }
  function E(H, B, pt) {
    H.endLoc = h(), H.currentType = B;
    const jt = { type: B };
    return i && (jt.loc = $l(H.startLoc, H.endLoc)), pt != null && (jt.value = pt), jt;
  }
  const L = (H) => E(
    H,
    13
    /* TokenTypes.EOF */
  );
  function W(H, B) {
    return H.currentChar() === B ? (H.next(), B) : (N(He.EXPECTED_TOKEN, h(), 0, B), "");
  }
  function R(H) {
    let B = "";
    for (; H.currentPeek() === Cr || H.currentPeek() === qn; )
      B += H.currentPeek(), H.peek();
    return B;
  }
  function j(H) {
    const B = R(H);
    return H.skipToPeek(), B;
  }
  function D(H) {
    if (H === Or)
      return !1;
    const B = H.charCodeAt(0);
    return B >= 97 && B <= 122 || // a-z
    B >= 65 && B <= 90 || // A-Z
    B === 95;
  }
  function O(H) {
    if (H === Or)
      return !1;
    const B = H.charCodeAt(0);
    return B >= 48 && B <= 57;
  }
  function Z(H, B) {
    const { currentType: pt } = B;
    if (pt !== 2)
      return !1;
    R(H);
    const jt = D(H.currentPeek());
    return H.resetPeek(), jt;
  }
  function Q(H, B) {
    const { currentType: pt } = B;
    if (pt !== 2)
      return !1;
    R(H);
    const jt = H.currentPeek() === "-" ? H.peek() : H.currentPeek(), te = O(jt);
    return H.resetPeek(), te;
  }
  function ut(H, B) {
    const { currentType: pt } = B;
    if (pt !== 2)
      return !1;
    R(H);
    const jt = H.currentPeek() === ep;
    return H.resetPeek(), jt;
  }
  function mt(H, B) {
    const { currentType: pt } = B;
    if (pt !== 7)
      return !1;
    R(H);
    const jt = H.currentPeek() === ".";
    return H.resetPeek(), jt;
  }
  function J(H, B) {
    const { currentType: pt } = B;
    if (pt !== 8)
      return !1;
    R(H);
    const jt = D(H.currentPeek());
    return H.resetPeek(), jt;
  }
  function Rt(H, B) {
    const { currentType: pt } = B;
    if (!(pt === 7 || pt === 11))
      return !1;
    R(H);
    const jt = H.currentPeek() === ":";
    return H.resetPeek(), jt;
  }
  function wt(H, B) {
    const { currentType: pt } = B;
    if (pt !== 9)
      return !1;
    const te = (() => {
      for (; H.currentPeek() === qn; )
        H.peek();
      const se = H.currentPeek();
      return se === "{" ? D(H.peek()) : se === "@" || se === "|" || se === ":" || se === "." || se === Cr || !se ? !1 : Ht(H, !1);
    })();
    return H.resetPeek(), te;
  }
  function At(H) {
    R(H);
    const B = H.currentPeek() === "|";
    return H.resetPeek(), B;
  }
  function Ht(H, B = !0) {
    let pt = !1, jt = H.currentPeek();
    for (; jt === Cr || jt === qn; )
      pt = !0, H.peek(), jt = H.currentPeek();
    let te = !0;
    return jt === "{" || jt === "@" || !jt ? te = pt : jt === "|" && (te = !pt), B && H.resetPeek(), te;
  }
  function Qt(H, B) {
    const pt = H.currentChar();
    return pt === Or ? Or : B(pt) ? (H.next(), pt) : null;
  }
  function ae(H) {
    const B = H.charCodeAt(0);
    return B >= 97 && B <= 122 || // a-z
    B >= 65 && B <= 90 || // A-Z
    B >= 48 && B <= 57 || // 0-9
    B === 95 || // _
    B === 36;
  }
  function ft(H) {
    return Qt(H, ae);
  }
  function ge(H) {
    const B = H.charCodeAt(0);
    return B >= 97 && B <= 122 || // a-z
    B >= 65 && B <= 90 || // A-Z
    B >= 48 && B <= 57 || // 0-9
    B === 95 || // _
    B === 36 || // $
    B === 45;
  }
  function yt(H) {
    return Qt(H, ge);
  }
  function Mt(H) {
    const B = H.charCodeAt(0);
    return B >= 48 && B <= 57;
  }
  function Xt(H) {
    return Qt(H, Mt);
  }
  function we(H) {
    const B = H.charCodeAt(0);
    return B >= 48 && B <= 57 || // 0-9
    B >= 65 && B <= 70 || // A-F
    B >= 97 && B <= 102;
  }
  function Et(H) {
    return Qt(H, we);
  }
  function ue(H) {
    let B = "", pt = "";
    for (; B = Xt(H); )
      pt += B;
    return pt;
  }
  function It(H) {
    let B = "";
    for (; ; ) {
      const pt = H.currentChar();
      if (pt === "\\") {
        const jt = H.peek();
        jt === "{" || jt === "}" || jt === "@" || jt === "|" || jt === "\\" ? (B += pt + jt, H.next(), H.next()) : (H.resetPeek(), B += pt, H.next());
      } else {
        if (pt === "{" || pt === "}" || pt === "@" || pt === "|" || !pt)
          break;
        if (pt === Cr || pt === qn)
          if (Ht(H)) {
            let jt = pt;
            do
              B += jt, H.next(), jt = H.currentChar();
            while (jt === Cr || jt === qn);
          } else {
            if (At(H))
              break;
            B += pt, H.next();
          }
        else
          B += pt, H.next();
      }
    }
    return B;
  }
  function pe(H) {
    j(H);
    let B = "", pt = "";
    for (; B = yt(H); )
      pt += B;
    const jt = H.currentChar();
    if (jt && jt !== "}" && jt !== Or && jt !== Cr && jt !== qn && jt !== "　") {
      const te = _t(H);
      return N(He.INVALID_TOKEN_IN_PLACEHOLDER, h(), 0, pt + te), pt + te;
    }
    return H.currentChar() === Or && N(He.UNTERMINATED_CLOSING_BRACE, h(), 0), pt;
  }
  function Me(H) {
    j(H);
    let B = "";
    return H.currentChar() === "-" ? (H.next(), B += `-${ue(H)}`) : B += ue(H), H.currentChar() === Or && N(He.UNTERMINATED_CLOSING_BRACE, h(), 0), B;
  }
  function Ie(H) {
    return H !== ep && H !== qn;
  }
  function Te(H) {
    j(H), W(H, "'");
    let B = "", pt = "";
    for (; B = Qt(H, Ie); )
      B === "\\" ? pt += ce(H) : pt += B;
    const jt = H.currentChar();
    return jt === qn || jt === Or ? (N(He.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, h(), 0), jt === qn && (H.next(), W(H, "'")), pt) : (W(H, "'"), pt);
  }
  function ce(H) {
    const B = H.currentChar();
    switch (B) {
      case "\\":
      case "'":
        return H.next(), `\\${B}`;
      case "u":
        return be(H, B, 4);
      case "U":
        return be(H, B, 6);
      default:
        return N(He.UNKNOWN_ESCAPE_SEQUENCE, h(), 0, B), "";
    }
  }
  function be(H, B, pt) {
    W(H, B);
    let jt = "";
    for (let te = 0; te < pt; te++) {
      const se = Et(H);
      if (!se) {
        N(He.INVALID_UNICODE_ESCAPE_SEQUENCE, h(), 0, `\\${B}${jt}${H.currentChar()}`);
        break;
      }
      jt += se;
    }
    return `\\${B}${jt}`;
  }
  function Le(H) {
    return H !== "{" && H !== "}" && H !== Cr && H !== qn;
  }
  function _t(H) {
    j(H);
    let B = "", pt = "";
    for (; B = Qt(H, Le); )
      pt += B;
    return pt;
  }
  function q(H) {
    let B = "", pt = "";
    for (; B = ft(H); )
      pt += B;
    return pt;
  }
  function K(H) {
    return !(H === "{" || H === "@" || H === "|" || H === "(" || H === ")" || H === Cr || H === tp || H === qn);
  }
  function dt(H) {
    for (; H.currentChar() === tp; )
      H.next();
    let B = "", pt;
    for (; (pt = H.currentChar()) && K(pt); )
      B += pt, H.next();
    return B;
  }
  function Ft(H) {
    j(H);
    const B = W(
      H,
      "|"
      /* TokenChars.Pipe */
    );
    return j(H), B;
  }
  function re(H, B) {
    let pt = null;
    switch (H.currentChar()) {
      case "{":
        return B.braceNest >= 1 && N(He.NOT_ALLOW_NEST_PLACEHOLDER, h(), 0), H.next(), pt = E(
          B,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), j(H), B.braceNest++, pt;
      case "}":
        return B.braceNest > 0 && B.currentType === 2 && N(He.EMPTY_PLACEHOLDER, h(), 0), H.next(), pt = E(
          B,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), B.braceNest--, B.braceNest > 0 && j(H), B.inLinked && B.braceNest === 0 && (B.inLinked = !1), pt;
      case "@":
        return B.braceNest > 0 && N(He.UNTERMINATED_CLOSING_BRACE, h(), 0), pt = oe(H, B) || L(B), B.braceNest = 0, pt;
      default: {
        let te = !0, se = !0, Ce = !0;
        if (At(H))
          return B.braceNest > 0 && N(He.UNTERMINATED_CLOSING_BRACE, h(), 0), pt = E(B, 1, Ft(H)), B.braceNest = 0, B.inLinked = !1, pt;
        if (B.braceNest > 0 && (B.currentType === 4 || B.currentType === 5 || B.currentType === 6))
          return N(He.UNTERMINATED_CLOSING_BRACE, h(), 0), B.braceNest = 0, Ut(H, B);
        if (te = Z(H, B))
          return pt = E(B, 4, pe(H)), j(H), pt;
        if (se = Q(H, B))
          return pt = E(B, 5, Me(H)), j(H), pt;
        if (Ce = ut(H, B))
          return pt = E(B, 6, Te(H)), j(H), pt;
        if (!te && !se && !Ce)
          return pt = E(B, 12, _t(H)), N(He.INVALID_TOKEN_IN_PLACEHOLDER, h(), 0, pt.value), j(H), pt;
        break;
      }
    }
    return pt;
  }
  function oe(H, B) {
    const { currentType: pt } = B;
    let jt = null;
    const te = H.currentChar();
    switch ((pt === 7 || pt === 8 || pt === 11 || pt === 9) && (te === qn || te === Cr) && N(He.INVALID_LINKED_FORMAT, h(), 0), te) {
      case "@":
        return H.next(), jt = E(
          B,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), B.inLinked = !0, jt;
      case ".":
        return j(H), H.next(), E(
          B,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return j(H), H.next(), E(
          B,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return At(H) ? (jt = E(B, 1, Ft(H)), B.braceNest = 0, B.inLinked = !1, jt) : mt(H, B) || Rt(H, B) ? (j(H), oe(H, B)) : J(H, B) ? (j(H), E(B, 11, q(H))) : wt(H, B) ? (j(H), te === "{" ? re(H, B) || jt : E(B, 10, dt(H))) : (pt === 7 && N(He.INVALID_LINKED_FORMAT, h(), 0), B.braceNest = 0, B.inLinked = !1, Ut(H, B));
    }
  }
  function Ut(H, B) {
    let pt = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (B.braceNest > 0)
      return re(H, B) || L(B);
    if (B.inLinked)
      return oe(H, B) || L(B);
    switch (H.currentChar()) {
      case "{":
        return re(H, B) || L(B);
      case "}":
        return N(He.UNBALANCED_CLOSING_BRACE, h(), 0), H.next(), E(
          B,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return oe(H, B) || L(B);
      default: {
        if (At(H))
          return pt = E(B, 1, Ft(H)), B.braceNest = 0, B.inLinked = !1, pt;
        if (Ht(H))
          return E(B, 0, It(H));
        break;
      }
    }
    return pt;
  }
  function it() {
    const { currentType: H, offset: B, startLoc: pt, endLoc: jt } = v;
    return v.lastType = H, v.lastOffset = B, v.lastStartLoc = pt, v.lastEndLoc = jt, v.offset = c(), v.startLoc = h(), s.currentChar() === Or ? E(
      v,
      13
      /* TokenTypes.EOF */
    ) : Ut(s, v);
  }
  return {
    nextToken: it,
    currentOffset: c,
    currentPosition: h,
    context: k
  };
}
const U_ = "parser", B_ = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, V_ = /\\([\\@{}|])/g;
function H_(e, n) {
  return n;
}
function W_(e, n, i) {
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
function Y_(e = {}) {
  const n = e.location !== !1, { onError: i } = e;
  function s(D, O, Z, Q, ...ut) {
    const mt = D.currentPosition();
    if (mt.offset += Q, mt.column += Q, i) {
      const J = n ? $l(Z, mt) : null, Rt = Zi(O, J, {
        domain: U_,
        args: ut
      });
      i(Rt);
    }
  }
  function c(D, O, Z) {
    const Q = { type: D };
    return n && (Q.start = O, Q.end = O, Q.loc = { start: Z, end: Z }), Q;
  }
  function h(D, O, Z, Q) {
    n && (D.end = O, D.loc && (D.loc.end = Z));
  }
  function m(D, O) {
    const Z = D.context(), Q = c(3, Z.offset, Z.startLoc);
    return Q.value = O.replace(V_, H_), h(Q, D.currentOffset(), D.currentPosition()), Q;
  }
  function y(D, O) {
    const Z = D.context(), { lastOffset: Q, lastStartLoc: ut } = Z, mt = c(5, Q, ut);
    return mt.index = parseInt(O, 10), D.nextToken(), h(mt, D.currentOffset(), D.currentPosition()), mt;
  }
  function v(D, O) {
    const Z = D.context(), { lastOffset: Q, lastStartLoc: ut } = Z, mt = c(4, Q, ut);
    return mt.key = O, D.nextToken(), h(mt, D.currentOffset(), D.currentPosition()), mt;
  }
  function k(D, O) {
    const Z = D.context(), { lastOffset: Q, lastStartLoc: ut } = Z, mt = c(9, Q, ut);
    return mt.value = O.replace(B_, W_), D.nextToken(), h(mt, D.currentOffset(), D.currentPosition()), mt;
  }
  function C(D) {
    const O = D.nextToken(), Z = D.context(), { lastOffset: Q, lastStartLoc: ut } = Z, mt = c(8, Q, ut);
    return O.type !== 11 ? (s(D, He.UNEXPECTED_EMPTY_LINKED_MODIFIER, Z.lastStartLoc, 0), mt.value = "", h(mt, Q, ut), {
      nextConsumeToken: O,
      node: mt
    }) : (O.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, Z.lastStartLoc, 0, br(O)), mt.value = O.value || "", h(mt, D.currentOffset(), D.currentPosition()), {
      node: mt
    });
  }
  function N(D, O) {
    const Z = D.context(), Q = c(7, Z.offset, Z.startLoc);
    return Q.value = O, h(Q, D.currentOffset(), D.currentPosition()), Q;
  }
  function E(D) {
    const O = D.context(), Z = c(6, O.offset, O.startLoc);
    let Q = D.nextToken();
    if (Q.type === 8) {
      const ut = C(D);
      Z.modifier = ut.node, Q = ut.nextConsumeToken || D.nextToken();
    }
    switch (Q.type !== 9 && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, O.lastStartLoc, 0, br(Q)), Q = D.nextToken(), Q.type === 2 && (Q = D.nextToken()), Q.type) {
      case 10:
        Q.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, O.lastStartLoc, 0, br(Q)), Z.key = N(D, Q.value || "");
        break;
      case 4:
        Q.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, O.lastStartLoc, 0, br(Q)), Z.key = v(D, Q.value || "");
        break;
      case 5:
        Q.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, O.lastStartLoc, 0, br(Q)), Z.key = y(D, Q.value || "");
        break;
      case 6:
        Q.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, O.lastStartLoc, 0, br(Q)), Z.key = k(D, Q.value || "");
        break;
      default: {
        s(D, He.UNEXPECTED_EMPTY_LINKED_KEY, O.lastStartLoc, 0);
        const ut = D.context(), mt = c(7, ut.offset, ut.startLoc);
        return mt.value = "", h(mt, ut.offset, ut.startLoc), Z.key = mt, h(Z, ut.offset, ut.startLoc), {
          nextConsumeToken: Q,
          node: Z
        };
      }
    }
    return h(Z, D.currentOffset(), D.currentPosition()), {
      node: Z
    };
  }
  function L(D) {
    const O = D.context(), Z = O.currentType === 1 ? D.currentOffset() : O.offset, Q = O.currentType === 1 ? O.endLoc : O.startLoc, ut = c(2, Z, Q);
    ut.items = [];
    let mt = null;
    do {
      const wt = mt || D.nextToken();
      switch (mt = null, wt.type) {
        case 0:
          wt.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, O.lastStartLoc, 0, br(wt)), ut.items.push(m(D, wt.value || ""));
          break;
        case 5:
          wt.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, O.lastStartLoc, 0, br(wt)), ut.items.push(y(D, wt.value || ""));
          break;
        case 4:
          wt.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, O.lastStartLoc, 0, br(wt)), ut.items.push(v(D, wt.value || ""));
          break;
        case 6:
          wt.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, O.lastStartLoc, 0, br(wt)), ut.items.push(k(D, wt.value || ""));
          break;
        case 7: {
          const At = E(D);
          ut.items.push(At.node), mt = At.nextConsumeToken || null;
          break;
        }
      }
    } while (O.currentType !== 13 && O.currentType !== 1);
    const J = O.currentType === 1 ? O.lastOffset : D.currentOffset(), Rt = O.currentType === 1 ? O.lastEndLoc : D.currentPosition();
    return h(ut, J, Rt), ut;
  }
  function W(D, O, Z, Q) {
    const ut = D.context();
    let mt = Q.items.length === 0;
    const J = c(1, O, Z);
    J.cases = [], J.cases.push(Q);
    do {
      const Rt = L(D);
      mt || (mt = Rt.items.length === 0), J.cases.push(Rt);
    } while (ut.currentType !== 13);
    return mt && s(D, He.MUST_HAVE_MESSAGES_IN_PLURAL, Z, 0), h(J, D.currentOffset(), D.currentPosition()), J;
  }
  function R(D) {
    const O = D.context(), { offset: Z, startLoc: Q } = O, ut = L(D);
    return O.currentType === 13 ? ut : W(D, Z, Q, ut);
  }
  function j(D) {
    const O = j_(D, fn({}, e)), Z = O.context(), Q = c(0, Z.offset, Z.startLoc);
    return n && Q.loc && (Q.loc.source = D), Q.body = R(O), e.onCacheKey && (Q.cacheKey = e.onCacheKey(D)), Z.currentType !== 13 && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, Z.lastStartLoc, 0, D[Z.offset] || ""), h(Q, O.currentOffset(), O.currentPosition()), Q;
  }
  return { parse: j };
}
function br(e) {
  if (e.type === 13)
    return "EOF";
  const n = (e.value || "").replace(/\r?\n/gu, "\\n");
  return n.length > 10 ? n.slice(0, 9) + "…" : n;
}
function G_(e, n = {}) {
  const i = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => i, helper: (h) => (i.helpers.add(h), h) };
}
function np(e, n) {
  for (let i = 0; i < e.length; i++)
    cu(e[i], n);
}
function cu(e, n) {
  switch (e.type) {
    case 1:
      np(e.cases, n), n.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      np(e.items, n);
      break;
    case 6: {
      cu(e.key, n), n.helper(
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
function K_(e, n = {}) {
  const i = G_(e);
  i.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && cu(e.body, i);
  const s = i.context();
  e.helpers = Array.from(s.helpers);
}
function X_(e) {
  const n = e.body;
  return n.type === 2 ? rp(n) : n.cases.forEach((i) => rp(i)), e;
}
function rp(e) {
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
      e.static = lu(n);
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
function Q_(e, n) {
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
  function v(R, j) {
    m.code += R;
  }
  function k(R, j = !0) {
    const D = j ? s : "";
    v(c ? D + "  ".repeat(R) : D);
  }
  function C(R = !0) {
    const j = ++m.indentLevel;
    R && k(j);
  }
  function N(R = !0) {
    const j = --m.indentLevel;
    R && k(j);
  }
  function E() {
    k(m.indentLevel);
  }
  return {
    context: y,
    push: v,
    indent: C,
    deindent: N,
    newline: E,
    helper: (R) => `_${R}`,
    needIndent: () => m.needIndent
  };
}
function J_(e, n) {
  const { helper: i } = e;
  e.push(`${i(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), Bo(e, n.key), n.modifier ? (e.push(", "), Bo(e, n.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function Z_(e, n) {
  const { helper: i, needIndent: s } = e;
  e.push(`${i(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(s());
  const c = n.items.length;
  for (let h = 0; h < c && (Bo(e, n.items[h]), h !== c - 1); h++)
    e.push(", ");
  e.deindent(s()), e.push("])");
}
function tv(e, n) {
  const { helper: i, needIndent: s } = e;
  if (n.cases.length > 1) {
    e.push(`${i(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(s());
    const c = n.cases.length;
    for (let h = 0; h < c && (Bo(e, n.cases[h]), h !== c - 1); h++)
      e.push(", ");
    e.deindent(s()), e.push("])");
  }
}
function ev(e, n) {
  n.body ? Bo(e, n.body) : e.push("null");
}
function Bo(e, n) {
  const { helper: i } = e;
  switch (n.type) {
    case 0:
      ev(e, n);
      break;
    case 1:
      tv(e, n);
      break;
    case 2:
      Z_(e, n);
      break;
    case 6:
      J_(e, n);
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
const nv = (e, n = {}) => {
  const i = le(n.mode) ? n.mode : "normal", s = le(n.filename) ? n.filename : "message.intl";
  n.sourceMap;
  const c = n.breakLineCode != null ? n.breakLineCode : i === "arrow" ? ";" : `
`, h = n.needIndent ? n.needIndent : i !== "arrow", m = e.helpers || [], y = Q_(e, {
    filename: s,
    breakLineCode: c,
    needIndent: h
  });
  y.push(i === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), y.indent(h), m.length > 0 && (y.push(`const { ${lu(m.map((C) => `${C}: _${C}`), ", ")} } = ctx`), y.newline()), y.push("return "), Bo(y, e), y.deindent(h), y.push("}"), delete e.helpers;
  const { code: v, map: k } = y.context();
  return {
    ast: e,
    code: v,
    map: k ? k.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function rv(e, n = {}) {
  const i = fn({}, n), s = !!i.jit, c = !!i.minify, h = i.optimize == null ? !0 : i.optimize, y = Y_(i).parse(e);
  return s ? (h && X_(y), c && Fo(y), { ast: y, code: "" }) : (K_(y, i), nv(y, i));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function ov() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Qi().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function bo(e) {
  return $e(e) && ts(e) === 0 && (pr(e, "b") || pr(e, "body"));
}
const qf = ["b", "body"];
function zf(e) {
  return Wr(e, qf);
}
const jf = ["c", "cases"];
function av(e) {
  return Wr(e, jf, []);
}
const Uf = ["s", "static"];
function Bf(e) {
  return Wr(e, Uf);
}
const Vf = ["i", "items"];
function iv(e) {
  return Wr(e, Vf, []);
}
const Hf = ["t", "type"];
function ts(e) {
  return Wr(e, Hf);
}
const Wf = ["v", "value"];
function Si(e, n) {
  const i = Wr(e, Wf);
  if (i != null)
    return i;
  throw ya(n);
}
const Yf = ["m", "modifier"];
function sv(e) {
  return Wr(e, Yf);
}
const Gf = ["k", "key"];
function lv(e) {
  const n = Wr(e, Gf);
  if (n)
    return n;
  throw ya(
    6
    /* NodeTypes.Linked */
  );
}
function Wr(e, n, i) {
  for (let s = 0; s < n.length; s++) {
    const c = n[s];
    if (pr(e, c) && e[c] != null)
      return e[c];
  }
  return i;
}
const Kf = [
  ...qf,
  ...jf,
  ...Uf,
  ...Vf,
  ...Gf,
  ...Yf,
  ...Wf,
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
function hl(e) {
  return (i) => uv(i, e);
}
function uv(e, n) {
  const i = zf(n);
  if (i == null)
    throw ya(
      0
      /* NodeTypes.Resource */
    );
  if (ts(i) === 1) {
    const h = av(i);
    return e.plural(h.reduce((m, y) => [
      ...m,
      op(e, y)
    ], []));
  } else
    return op(e, i);
}
function op(e, n) {
  const i = Bf(n);
  if (i != null)
    return e.type === "text" ? i : e.normalize([i]);
  {
    const s = iv(n).reduce((c, h) => [...c, Il(e, h)], []);
    return e.normalize(s);
  }
}
function Il(e, n) {
  const i = ts(n);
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
      if (pr(s, "i") && pn(s.i))
        return e.interpolate(e.list(s.i));
      if (pr(s, "index") && pn(s.index))
        return e.interpolate(e.list(s.index));
      throw ya(i);
    }
    case 6: {
      const s = n, c = sv(s), h = lv(s);
      return e.linked(Il(e, h), c ? Il(e, c) : void 0, e.type);
    }
    case 7:
      return Si(n, i);
    case 8:
      return Si(n, i);
    default:
      throw new Error(`unhandled node on format message part: ${i}`);
  }
}
const Xf = /* @__PURE__ */ Symbol("__staticMessage");
let ap = We(), ip = /* @__PURE__ */ new Map(), ml = /* @__PURE__ */ new Map(), sp = [], Ci = 0;
const cv = 1e4, dv = 256;
function lp(e, n) {
  const i = zf(n);
  if (i != null && ts(i) !== 1) {
    const s = Bf(i);
    le(s) && (e[Xf] = s);
  }
  return e;
}
function pv(e, n = {}) {
  let i = !1;
  const s = n.onError || N_;
  return n.onError = (c) => {
    i = !0, s(c);
  }, { ...rv(e, n), detectError: i };
}
// @__NO_SIDE_EFFECTS__
function fv(e, n) {
  if (le(e)) {
    Ze(n.warnHtmlMessage) && n.warnHtmlMessage;
    const i = n.key === e, c = (i ? ml : ip).get(e);
    if (c)
      return c;
    const { ast: h, detectError: m } = pv(e, {
      ...n,
      location: !1,
      jit: !0
    }), y = hl(h);
    if (!m) {
      const v = lp(y, h);
      if (!i)
        ip.set(e, v);
      else if (e.length <= dv) {
        const k = sp[Ci];
        k !== void 0 && ml.delete(k), ml.set(e, v), sp[Ci] = e, Ci = (Ci + 1) % cv;
      }
    }
    return y;
  } else {
    if (!bo(e))
      return (() => e);
    const i = e.cacheKey;
    if (i) {
      const s = ap[i];
      return s || (ap[i] = lp(hl(e), e));
    } else
      return hl(e);
  }
}
let _a = null;
function hv(e) {
  _a = e;
}
function mv(e, n, i) {
  _a && _a.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: n,
    meta: i
  });
}
const gv = /* @__PURE__ */ bv("function:translate");
function bv(e) {
  return (n) => _a && _a.emit(e, n);
}
const Mr = {
  INVALID_ARGUMENT: A_,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, yv = 24;
function Rr(e) {
  return Zi(e, null, void 0);
}
function du(e, n) {
  return n.locale != null ? cp(n.locale) : cp(e.locale);
}
const up = /* @__PURE__ */ new WeakMap();
function cp(e) {
  if (le(e))
    return e;
  if (Qe(e)) {
    const n = e.resolvedOnce ? up.get(e) : void 0;
    if (n != null)
      return n;
    if (e.constructor.name === "Function") {
      const i = e();
      if (r_(i))
        throw Rr(Mr.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return e.resolvedOnce && up.set(e, i), i;
    } else
      throw Rr(Mr.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw Rr(Mr.NOT_SUPPORT_LOCALE_TYPE);
}
function _v(e, n, i) {
  return [.../* @__PURE__ */ new Set([
    i,
    ...tn(n) ? n : $e(n) ? Object.keys(n).filter((s) => s !== "default") : le(n) ? [n] : [i]
  ])];
}
function vv(e, n, i) {
  const s = le(i) ? i : ji, c = e;
  let h;
  $e(n) ? (c.__localeChainObjectCache || (c.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), h = c.__localeChainObjectCache.get(n), h || (h = /* @__PURE__ */ new Map(), c.__localeChainObjectCache.set(n, h))) : (c.__localeChainCache || (c.__localeChainCache = /* @__PURE__ */ new Map()), h = c.__localeChainCache.get(n), h || (h = /* @__PURE__ */ new Map(), c.__localeChainCache.set(n, h)));
  const m = h.get(s);
  if (m)
    return m;
  const y = [];
  let v = [i];
  for (; tn(v); )
    v = dp(y, v, n);
  const k = tn(n) || !en(n) ? n : n.default ? n.default : null;
  return v = le(k) ? [k] : k, tn(v) && dp(y, v, !1), h.set(s, y), y;
}
function dp(e, n, i) {
  let s = !0;
  for (let c = 0; c < n.length && Ze(s); c++) {
    const h = n[c];
    le(h) && (s = wv(e, n[c], i));
  }
  return s;
}
function wv(e, n, i) {
  let s;
  const c = n.split("-");
  do {
    const h = c.join("-");
    s = xv(e, h, i), c.splice(-1, 1);
  } while (c.length && s === !0);
  return s;
}
function xv(e, n, i) {
  let s = !1;
  if (!e.includes(n) && (s = !0, n)) {
    s = n[n.length - 1] !== "!";
    const c = n.replace(/!/g, "");
    e.push(c), (tn(i) || en(i)) && i[c] && (s = i[c]);
  }
  return s;
}
const pp = /* @__PURE__ */ new Set(Kf), Yr = [];
Yr[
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
Yr[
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
Yr[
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
Yr[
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
Yr[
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
Yr[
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
Yr[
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
const kv = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function Ev(e) {
  return kv.test(e);
}
function Sv(e) {
  const n = e.charCodeAt(0), i = e.charCodeAt(e.length - 1);
  return n === i && (n === 34 || n === 39) ? e.slice(1, -1) : e;
}
function Cv(e) {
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
function Ov(e) {
  const n = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : Ev(n) ? Sv(n) : "*" + n;
}
function Dv(e) {
  const n = [];
  let i = -1, s = 0, c = 0, h, m, y, v, k, C, N, E = 0;
  const L = [];
  L[
    0
    /* Actions.APPEND */
  ] = () => {
    m === void 0 ? m = y : m += y;
  }, L[
    1
    /* Actions.PUSH */
  ] = () => {
    m !== void 0 && (n.push(m), m = void 0);
  }, L[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    L[
      0
      /* Actions.APPEND */
    ](), c++;
  }, L[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (c > 0)
      c--, s = 4, L[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (c = 0, m === void 0 || (m = Ov(m), m === !1))
        return !1;
      L[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function W() {
    const R = e[i + 1];
    if (s === 5 && R === "'" || s === 6 && R === '"')
      return i++, y = "\\" + R, L[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; s !== null; ) {
    if (i++, h = e[i], h === "\\" && W())
      continue;
    if (v = Cv(h), N = Yr[s], k = N[v] || N.l || 8, k === 8)
      return;
    const R = s;
    if (s = k[0], s === 3 && R !== 3 && (E = i), k[1] !== void 0 && (C = L[k[1]], C)) {
      if (y = h, C() === !1)
        return;
      k[1] === 1 && R === 3 && (n[n.length - 1] = e.slice(E, i));
    }
    if (s === 7)
      return n;
  }
}
const gl = /* @__PURE__ */ new Map(), Mv = 1e4, Rv = 1e3, fp = [];
let Oi = 0;
function Tv(e, n) {
  return $e(e) ? dn(e, n) : null;
}
function Pv(e, n) {
  if (!$e(e))
    return null;
  let i = gl.get(n);
  if (!i) {
    const v = Dv(n);
    if (v && (i = { keys: v, ast: v.some((k) => pp.has(k)) }, n.length <= Rv)) {
      const k = fp[Oi];
      k !== void 0 && gl.delete(k), gl.set(n, i), fp[Oi] = n, Oi = (Oi + 1) % Mv;
    }
  }
  if (!i)
    return null;
  const { keys: s, ast: c } = i, h = s.length;
  let m = e, y = 0;
  for (; y < h; ) {
    const v = s[y];
    if (c && pp.has(v) && bo(m) || !$e(m))
      return null;
    const k = dn(m, v);
    if (k === void 0 || Qe(m))
      return null;
    m = k, y++;
  }
  return m;
}
const Lv = "11.4.27", es = -1, ji = "en-US", Ui = "", hp = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function Av() {
  return {
    upper: (e, n) => n === "text" && le(e) ? e.toUpperCase() : n === "vnode" && $e(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, n) => n === "text" && le(e) ? e.toLowerCase() : n === "vnode" && $e(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, n) => n === "text" && le(e) ? hp(e) : n === "vnode" && $e(e) && "__v_isVNode" in e ? hp(e.children) : e
  };
}
let Qf;
function Nv(e) {
  Qf = e;
}
let Jf;
function $v(e) {
  Jf = e;
}
let Zf;
function Iv(e) {
  Zf = e;
}
let th = null;
const Fv = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  th = e;
}, qv = /* @__NO_SIDE_EFFECTS__ */ () => th;
let eh = null;
const mp = (e) => {
  eh = e;
}, zv = () => eh;
let gp = 0;
function jv(e = {}) {
  const n = Qe(e.onWarn) ? e.onWarn : o_, i = le(e.version) ? e.version : Lv, s = le(e.locale) || Qe(e.locale) ? e.locale : ji, c = Qe(s) ? ji : s, h = tn(e.fallbackLocale) || en(e.fallbackLocale) || le(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : c, m = en(e.messages) ? e.messages : bl(c), y = en(e.datetimeFormats) ? e.datetimeFormats : bl(c), v = en(e.numberFormats) ? e.numberFormats : bl(c), k = fn(We(), e.modifiers, Av()), C = e.pluralRules || We(), N = Qe(e.missing) ? e.missing : null, E = Ze(e.missingWarn) || zi(e.missingWarn) ? e.missingWarn : !0, L = Ze(e.fallbackWarn) || zi(e.fallbackWarn) ? e.fallbackWarn : !0, W = !!e.fallbackFormat, R = !!e.unresolving, j = Qe(e.postTranslation) ? e.postTranslation : null, D = en(e.processor) ? e.processor : null, O = Ze(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, Z = !!e.escapeParameter, Q = Qe(e.messageCompiler) ? e.messageCompiler : Qf, ut = Qe(e.messageResolver) ? e.messageResolver : Jf || Tv, mt = Qe(e.localeFallbacker) ? e.localeFallbacker : Zf || _v, J = $e(e.fallbackContext) ? e.fallbackContext : void 0, Rt = e, wt = $e(Rt.__datetimeFormatters) ? Rt.__datetimeFormatters : /* @__PURE__ */ new Map(), At = $e(Rt.__numberFormatters) ? Rt.__numberFormatters : /* @__PURE__ */ new Map(), Ht = $e(Rt.__meta) ? Rt.__meta : {};
  gp++;
  const Qt = {
    version: i,
    cid: gp,
    locale: s,
    fallbackLocale: h,
    messages: m,
    modifiers: k,
    pluralRules: C,
    missing: N,
    missingWarn: E,
    fallbackWarn: L,
    fallbackFormat: W,
    unresolving: R,
    postTranslation: j,
    processor: D,
    warnHtmlMessage: O,
    escapeParameter: Z,
    messageCompiler: Q,
    messageResolver: ut,
    localeFallbacker: mt,
    fallbackContext: J,
    onWarn: n,
    __meta: Ht
  };
  return Qt.datetimeFormats = y, Qt.numberFormats = v, Qt.__datetimeFormatters = wt, Qt.__numberFormatters = At, __INTLIFY_PROD_DEVTOOLS__ && mv(Qt, i, Ht), Qt;
}
const bl = (e) => ({ [e]: We() });
function nh(e, n, i, s, c) {
  const { missing: h, onWarn: m } = e;
  if (h !== null) {
    const y = h(e, i, n, c);
    return le(y) ? y : n;
  } else
    return n;
}
function bp(e, n) {
  var s, c;
  const i = e;
  $e(n) ? (s = i.__localeChainObjectCache) == null || s.delete(n) : (c = i.__localeChainCache) == null || c.delete(n);
}
function Di(e, n, i) {
  bp(e, i), e.fallbackContext && bp(e.fallbackContext, i), e.localeFallbacker(e, i, n);
}
function Uv(e, n) {
  return e === n ? !1 : e.split("-")[0] === n.split("-")[0];
}
function Bv(e, n) {
  const i = n.indexOf(e);
  if (i === -1)
    return !1;
  for (let s = i + 1; s < n.length; s++)
    if (Uv(e, n[s]))
      return !0;
  return !1;
}
function rh(e, n, i, s, c, h, m) {
  const { fallbackLocale: y, localeFallbacker: v, onWarn: k } = e, C = v(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    y,
    i
  );
  for (let N = 0; N < C.length; N++) {
    const E = C[N], L = dn(dn(s, E) || {}, n);
    if (en(L) && le(E))
      return E;
    nh(e, n, E, c, m);
  }
  return null;
}
function oh(e, n, i) {
  let s = `${e}__${n}`;
  return en(i) && !iu(i) && (s = `${s}__${JSON.stringify(i)}`), s;
}
function ah(e, n, i) {
  for (const s in i) {
    const c = `${n}__${s}`;
    for (const h of e.keys())
      (h === c || h.startsWith(`${c}__`)) && e.delete(h);
  }
}
function ih(e, n, i, s) {
  const [, c, h, m] = e;
  let y = i;
  return le(c) ? n.key = c : en(c) && Object.keys(c).forEach((v) => {
    s.includes(v) ? y[v] = c[v] : n[v] = c[v];
  }), le(h) ? n.locale = h : en(h) && (y = h), en(m) && (y = m), y;
}
function yp(e, ...n) {
  const { datetimeFormats: i, unresolving: s, onWarn: c } = e, { __datetimeFormatters: h } = e;
  if (!le(n[0]) && !Of(n[0]) && !pn(n[0]))
    return Ui;
  const [m, y, v, k] = Fl(...n), C = Ze(v.missingWarn) ? v.missingWarn : e.missingWarn, N = Ze(v.fallbackWarn) ? v.fallbackWarn : e.fallbackWarn, E = !!v.part, L = du(e, v);
  if (!le(m) || m === "") {
    const O = new Intl.DateTimeFormat(L.replace(/!/g, ""), k);
    return E ? O.formatToParts(y) : O.format(y);
  }
  const W = rh(e, m, L, i, C, N, "datetime format");
  if (!le(W))
    return s ? es : m;
  const R = i[W][m], j = oh(W, m, k);
  let D = h.get(j);
  return D || (D = new Intl.DateTimeFormat(W, fn({}, R, k)), h.set(j, D)), E ? D.formatToParts(y) : D.format(y);
}
const sh = [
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
function Fl(...e) {
  const [n] = e, i = We(), s = We();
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
  } else if (Of(n)) {
    if (isNaN(n.getTime()))
      throw Rr(Mr.INVALID_DATE_ARGUMENT);
    c = n;
  } else if (pn(n))
    c = n;
  else
    throw Rr(Mr.INVALID_ARGUMENT);
  const h = ih(e, i, s, sh);
  return [i.key || "", c, i, h];
}
function _p(e, n, i) {
  ah(e.__datetimeFormatters, n, i);
}
function vp(e, ...n) {
  const { numberFormats: i, unresolving: s, onWarn: c } = e, { __numberFormatters: h } = e;
  if (!pn(n[0]))
    return Ui;
  const [m, y, v, k] = ql(...n), C = Ze(v.missingWarn) ? v.missingWarn : e.missingWarn, N = Ze(v.fallbackWarn) ? v.fallbackWarn : e.fallbackWarn, E = !!v.part, L = du(e, v);
  if (!le(m) || m === "") {
    const O = new Intl.NumberFormat(L.replace(/!/g, ""), k);
    return E ? O.formatToParts(y) : O.format(y);
  }
  const W = rh(e, m, L, i, C, N, "number format");
  if (!le(W))
    return s ? es : m;
  const R = i[W][m], j = oh(W, m, k);
  let D = h.get(j);
  return D || (D = new Intl.NumberFormat(W, fn({}, R, k)), h.set(j, D)), E ? D.formatToParts(y) : D.format(y);
}
const lh = [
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
function ql(...e) {
  const [n] = e, i = We(), s = We();
  if (!pn(n))
    throw Rr(Mr.INVALID_ARGUMENT);
  const c = n, h = ih(e, i, s, lh);
  return [i.key || "", c, i, h];
}
function wp(e, n, i) {
  ah(e.__numberFormatters, n, i);
}
const Vv = (e) => e, Hv = (e) => "", Wv = "text", Yv = (e) => e.length === 0 ? "" : lu(e), Gv = Rf;
function yl(e, n) {
  return e = Math.abs(e), n === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function Kv(e) {
  var i, s;
  const n = pn(e.pluralIndex) ? e.pluralIndex : -1;
  return pn((i = e.named) == null ? void 0 : i.count) ? e.named.count : pn((s = e.named) == null ? void 0 : s.n) ? e.named.n : n;
}
function Xv(e) {
  const n = We();
  for (const i of Object.keys(e)) {
    const s = e[i];
    n[i] = le(s) ? Ji(s) : s;
  }
  return n;
}
function Qv(e = {}) {
  var Z, Q, ut;
  const n = e.locale, i = Kv(e), s = le(n) && e.pluralRules && Qe(dn(e.pluralRules, n)) ? e.pluralRules[n] : yl, c = s === yl ? void 0 : yl, h = (mt) => mt[s(i, mt.length, c)], m = e.list || [], y = (mt) => m[mt], v = e.named || We(), k = pn(e.pluralIndex), C = e.escapeNamed ? Xv(v) : null, N = (mt) => {
    let J;
    return C && mt in C ? J = C[mt] : (J = Df(mt) ? dn(v, mt) : v[mt], C && le(J) && (J = Ji(J))), k && !J && (mt === "count" || mt === "n") ? e.pluralIndex : J;
  };
  function E(mt, J) {
    const Rt = Qe(e.messages) ? e.messages(mt, !!J) : $e(e.messages) ? e.messages[mt] : !1;
    return Rt || (e.parent ? e.parent.message(mt) : Hv);
  }
  const L = (mt) => e.modifiers ? dn(e.modifiers, mt) : Vv, W = Qe((Z = e.processor) == null ? void 0 : Z.normalize) ? e.processor.normalize : Yv, R = Qe((Q = e.processor) == null ? void 0 : Q.interpolate) ? e.processor.interpolate : Gv, j = le((ut = e.processor) == null ? void 0 : ut.type) ? e.processor.type : Wv, O = {
    list: y,
    named: N,
    plural: h,
    linked: (mt, ...J) => {
      const [Rt, wt] = J;
      let At = "text", Ht = "";
      J.length === 1 ? $e(Rt) ? (Ht = Rt.modifier || Ht, At = Rt.type || At) : le(Rt) && (Ht = Rt || Ht) : J.length === 2 && (le(Rt) && (Ht = Rt || Ht), le(wt) && (At = wt || At));
      const Qt = E(mt, !0)(O), ae = Qt === "" || Qt === void 0 ? mt : Qt, ft = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        At === "vnode" && tn(ae) && Ht ? ae[0] : ae
      );
      if (!Ht)
        return ft;
      const ge = L(Ht);
      return Qe(ge) ? ge(ft, At) : ft;
    },
    message: E,
    type: j,
    interpolate: R,
    normalize: W,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: fn(We(), m, C || v, k ? { count: N("count"), n: N("n") } : {})
  };
  return O;
}
const xp = () => "", Jv = Object.freeze(We()), Tr = (e) => Qe(e), va = (e) => le(e) || bo(e) || Tr(e);
function kp(e, ...n) {
  const { fallbackFormat: i, postTranslation: s, unresolving: c, messageCompiler: h, fallbackLocale: m, messages: y } = e, [v, k] = jl(...n), C = Ze(k.missingWarn) ? k.missingWarn : e.missingWarn, N = Ze(k.fallbackWarn) ? k.fallbackWarn : e.fallbackWarn, E = Ze(k.escapeParameter) ? k.escapeParameter : e.escapeParameter, L = !!k.resolvedMessage, W = le(k.default) ? k.default : (Ze(k.default) ? k.default : i) ? h ? v : () => v : null, R = W != null && (le(W) || Qe(W)), j = du(e, k);
  E && Zv(k);
  let [D, O, Z] = L ? [v, j, dn(y, j) || We()] : zl(e, v, j, m, N, C), Q = D, ut = v;
  if (!L && !va(Q) && R && (Q = W, ut = Q), !L && (!va(Q) || !le(O)))
    return c ? es : v;
  let mt = !1;
  const J = () => {
    mt = !0;
  }, Rt = Tr(Q) ? Q : uh(e, v, O, Q, ut, J);
  if (mt)
    return Q;
  const wt = e.processor == null ? Rt[Xf] : void 0, At = wt === void 0 ? Qv(iw(e, O, Z, k, E)) : void 0, Ht = nw(e, Rt, At, wt);
  let Qt = s ? s(Ht, v) : Ht;
  if (E && le(Qt) && (Qt = P_(Qt)), __INTLIFY_PROD_DEVTOOLS__) {
    const ae = {
      timestamp: Date.now(),
      key: le(v) ? v : Tr(Q) ? Q.key : "",
      locale: O || (Tr(Q) ? Q.locale : ""),
      format: le(Q) ? Q : Tr(Q) ? Q.source : "",
      message: Qt
    };
    ae.meta = fn({}, e.__meta, /* @__PURE__ */ qv() || {}), gv(ae);
  }
  return Qt;
}
function Zv(e) {
  tn(e.list) && (e.list = e.list.map((n) => le(n) ? Ji(n) : n));
}
function tw(e) {
  return le(e) ? e : Ji(Rf(e));
}
function ew(e, n) {
  return !n || Qe(e == null ? void 0 : e.interpolate) ? e : fn({}, e, {
    interpolate: tw
  });
}
function zl(e, n, i, s, c, h) {
  const { messages: m, onWarn: y, messageResolver: v, localeFallbacker: k } = e, C = k(e, s, i);
  let N = We(), E, L = null;
  const W = "translate";
  for (let R = 0; R < C.length && (E = C[R], N = dn(m, E) || We(), (L = v(N, n)) === null && (L = dn(N, n)), !va(L)); R++)
    if (!Bv(E, C)) {
      const j = nh(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        n,
        E,
        h,
        W
      );
      j !== n && (L = j);
    }
  return [L, E, N];
}
function uh(e, n, i, s, c, h) {
  const { messageCompiler: m, warnHtmlMessage: y } = e;
  if (Tr(s)) {
    const k = s;
    return k.locale = k.locale || i, k.key = k.key || n, k;
  }
  if (m == null) {
    const k = (() => s);
    return k.locale = i, k.key = n, k;
  }
  const v = m(s, ow(e, i, c, s, y, h));
  return v.locale = i, v.key = n, v.source = s, v;
}
function nw(e, n, i, s) {
  return i ? n(i) : s;
}
function rw(e) {
  const n = Object.getPrototypeOf(e);
  return n === Object.prototype || n === null;
}
function jl(...e) {
  const [n, i, s] = e;
  if (!le(n) && !pn(n) && !Tr(n) && !bo(n))
    throw Rr(Mr.INVALID_ARGUMENT);
  const c = pn(n) ? String(n) : (Tr(n), n);
  if (i === void 0 && s === void 0)
    return [c, Jv];
  const h = We();
  return pn(i) ? h.plural = i : le(i) ? h.default = i : en(i) && !(iu(i) && rw(i)) ? h.named = i : tn(i) && (h.list = i), pn(s) ? h.plural = s : le(s) ? h.default = s : en(s) && fn(h, s), [c, h];
}
function ow(e, n, i, s, c, h) {
  return {
    locale: n,
    key: i,
    warnHtmlMessage: c,
    onError: (m) => {
      throw h && h(m), m;
    },
    onCacheKey: (m) => Zy(n, i, m)
  };
}
function aw(e, n, i, s, c) {
  const { messages: h, messageResolver: m, localeFallbacker: y } = e, v = y(e, s, i);
  for (let k = 0; k < v.length; k++) {
    const C = dn(h, v[k]);
    if (C == null)
      continue;
    let N = C === c ? null : m(C, n);
    if (N === null && (N = dn(C, n)), va(N))
      return N;
  }
  return null;
}
function iw(e, n, i, s, c) {
  const { modifiers: h, pluralRules: m, messageResolver: y, fallbackLocale: v, fallbackContext: k } = e, C = Ze(s.fallbackWarn) ? s.fallbackWarn : e.fallbackWarn, N = Ze(s.missingWarn) ? s.missingWarn : e.missingWarn, L = {
    locale: n,
    modifiers: h,
    pluralRules: m,
    messages: (R, j) => {
      let D = y(i, R);
      if (D == null && j && k && aw(e, R, n, v, i) != null && (D = zl(e, R, n, v, C, N)[0]), D == null && (k || j)) {
        const [O, , Z] = zl(
          k || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          R,
          n,
          v,
          C,
          N
        );
        D = O ?? y(Z, R);
      }
      if (le(D) || bo(D)) {
        let O = !1;
        const Q = uh(e, R, n, D, R, () => {
          O = !0;
        });
        return O ? xp : Q;
      } else return Tr(D) ? D : xp;
    }
  }, W = ew(e.processor, c);
  return W && (L.processor = W), s.list && (L.list = s.list), s.named && (L.named = s.named, c && (L.escapeNamed = !0)), pn(s.plural) && (L.pluralIndex = s.plural), L;
}
ov();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const sw = "11.4.27";
function lw() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Qi().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const Qn = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: yv,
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
  return Zi(e, null, void 0);
}
const Ul = /* @__PURE__ */ Hr("__translateVNode"), Bl = /* @__PURE__ */ Hr("__datetimeParts"), Vl = /* @__PURE__ */ Hr("__numberParts"), uw = Hr("__setPluralRules"), cw = /* @__PURE__ */ Hr("__injectWithOption"), qo = /* @__PURE__ */ Hr("__dispose");
let ch = null;
{
  const e = Qi().__VUE_INSTANCE_SETTERS__;
  tn(e) && e.push((n) => {
    ch = n;
  });
}
function co(e) {
  return !!Df(e);
}
function wa(e) {
  if (!$e(e) || bo(e))
    return e;
  for (const n in e)
    if (pr(e, n))
      if (!n.includes("."))
        $e(e[n]) && wa(e[n]);
      else {
        const i = n.split("."), s = i.length - 1;
        let c = e, h = !1;
        for (let y = 0; y < s; y++) {
          if (i[y] === "__proto__")
            throw new Error(`unsafe key: ${i[y]}`);
          if (i[y] in c || (c[i[y]] = We()), !$e(c[i[y]])) {
            h = !0;
            break;
          }
          if (bo(c[i[y]]) && Kf.includes(i[y + 1])) {
            h = !0;
            break;
          }
          c = c[i[y]];
        }
        h || (c[i[s]] = e[n], delete e[n]);
        const m = c[i[s]];
        $e(m) && wa(m);
      }
  return e;
}
function dh(e, n) {
  const { messages: i, __i18n: s, messageResolver: c, flatJson: h } = n, m = en(i) ? i : tn(s) ? We() : { [e]: We() };
  if (tn(s) && s.forEach((y) => {
    if ("locale" in y && "resource" in y) {
      const { locale: v, resource: k } = y;
      if (v) {
        if (co(v))
          return;
        m[v] = dn(m, v) || We(), Ni(k, m[v]);
      } else
        Ni(k, m);
    } else
      le(y) && Ni(JSON.parse(y), m);
  }), c == null && h)
    for (const y in m)
      pr(m, y) && wa(m[y]);
  return m;
}
function ph(e) {
  return e.type;
}
function dw(e, n, i) {
  let s = $e(n.messages) ? n.messages : We();
  "__i18nGlobal" in i && (s = dh(e.locale.value, {
    messages: s,
    __i18n: i.__i18nGlobal
  }));
  const c = Object.keys(s);
  c.length && c.forEach((h) => {
    e.mergeLocaleMessage(h, s[h]);
  });
  {
    if ($e(n.datetimeFormats)) {
      const h = Object.keys(n.datetimeFormats);
      h.length && h.forEach((m) => {
        e.mergeDateTimeFormat(m, n.datetimeFormats[m]);
      });
    }
    if ($e(n.numberFormats)) {
      const h = Object.keys(n.numberFormats);
      h.length && h.forEach((m) => {
        e.mergeNumberFormat(m, n.numberFormats[m]);
      });
    }
  }
}
function Ep(e) {
  return Ge(E0, null, e, 0);
}
function pu() {
  return ch ?? _0();
}
function fh(e) {
  return e.scope;
}
function pw(e, n) {
  const i = fh(e);
  i.active ? i.run(() => Bp(n)) : n();
}
const Sp = "__INTLIFY_META__", Cp = () => [], fw = () => !1;
let Op = 0;
function Dp(e) {
  return ((n, i, s, c) => e(i, s, pu() || void 0, c));
}
const hw = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = pu();
  let n = null;
  return e && (n = ph(e)[Sp]) ? { [Sp]: n } : null;
};
function Hl(e = {}) {
  const { __root: n, __injectWithOption: i } = e, s = n === void 0, c = e.flatJson, h = qi ? ye : w0;
  let m = Ze(e.inheritLocale) ? e.inheritLocale : !0;
  const y = h(
    // prettier-ignore
    n && m ? n.locale.value : le(e.locale) ? e.locale : ji
  ), v = h(
    // prettier-ignore
    n && m ? n.fallbackLocale.value : le(e.fallbackLocale) || tn(e.fallbackLocale) || en(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : y.value
  ), k = h(dh(y.value, e)), C = h(en(e.datetimeFormats) ? e.datetimeFormats : { [y.value]: {} }), N = h(en(e.numberFormats) ? e.numberFormats : { [y.value]: {} });
  let E = n ? n.missingWarn : Ze(e.missingWarn) || zi(e.missingWarn) ? e.missingWarn : !0, L = n ? n.fallbackWarn : Ze(e.fallbackWarn) || zi(e.fallbackWarn) ? e.fallbackWarn : !0, W = n ? n.fallbackRoot : Ze(e.fallbackRoot) ? e.fallbackRoot : !0, R = !!e.fallbackFormat, j = Qe(e.missing) ? e.missing : null, D = Qe(e.missing) ? Dp(e.missing) : null, O = Qe(e.postTranslation) ? e.postTranslation : null, Z = n ? n.warnHtmlMessage : Ze(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, Q = !!e.escapeParameter;
  const ut = n ? n.modifiers : en(e.modifiers) ? e.modifiers : {};
  let mt = e.pluralRules || n && n.pluralRules, J;
  J = (() => {
    s && mp(null);
    const bt = {
      version: sw,
      locale: y.value,
      fallbackLocale: v.value,
      messages: k.value,
      modifiers: ut,
      pluralRules: mt,
      missing: D === null ? void 0 : D,
      missingWarn: E,
      fallbackWarn: L,
      fallbackFormat: R,
      unresolving: !0,
      postTranslation: O === null ? void 0 : O,
      warnHtmlMessage: Z,
      escapeParameter: Q,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    bt.datetimeFormats = C.value, bt.numberFormats = N.value;
    const Ot = jv(bt);
    return s && mp(Ot), Ot;
  })(), Di(J, y.value, v.value);
  function wt() {
    return [
      y.value,
      v.value,
      k.value,
      C.value,
      N.value
    ];
  }
  const At = zt({
    get: () => y.value,
    set: (bt) => {
      J.locale = bt, y.value = bt;
    }
  });
  function Ht(bt) {
    s || (J.fallbackContext = zv());
    try {
      return bt();
    } finally {
      s || (J.fallbackContext = void 0);
    }
  }
  function Qt(bt) {
    Ht(() => Di(J, y.value, bt));
  }
  const ae = zt({
    get: () => v.value,
    set: (bt) => {
      v.value = bt, J.fallbackLocale = v.value, Qt(v.value);
    }
  }), ft = zt(() => k.value), ge = /* @__PURE__ */ zt(() => C.value), yt = /* @__PURE__ */ zt(() => N.value);
  function Mt() {
    return Qe(O) ? O : null;
  }
  function Xt(bt) {
    O = bt, J.postTranslation = bt;
  }
  function we() {
    return j;
  }
  function Et(bt) {
    D = Qe(bt) ? Dp(bt) : null, j = Qe(bt) ? bt : null, J.missing = D;
  }
  const ue = (bt, Ot, xe, ke, Ae, Fe) => {
    wt();
    let on;
    try {
      __INTLIFY_PROD_DEVTOOLS__, on = Ht(() => bt(J));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (xe !== "translate exists" && // for not `te` (e.g `t`)
    pn(on) && on === es || xe === "translate exists" && !on) {
      const [Hn, Wn, Jn] = Ot();
      return n && W ? ke(n) : Ae(Hn);
    } else {
      if (Fe(on))
        return on;
      throw ar(Qn.UNEXPECTED_RETURN_TYPE);
    }
  };
  function It(...bt) {
    return ue((Ot) => Reflect.apply(kp, null, [Ot, ...bt]), () => jl(...bt), "translate", (Ot) => Reflect.apply(Ot.t, Ot, [...bt]), (Ot) => Ot, (Ot) => le(Ot));
  }
  function pe(...bt) {
    const [Ot, xe, ke] = bt;
    if (ke && !$e(ke))
      throw ar(Qn.INVALID_ARGUMENT);
    return It(Ot, xe, fn({ resolvedMessage: !0 }, ke || {}));
  }
  function Me(...bt) {
    return ue((Ot) => Reflect.apply(yp, null, [Ot, ...bt]), () => Fl(...bt), "datetime format", (Ot) => Reflect.apply(Ot.d, Ot, [...bt]), () => Ui, (Ot) => le(Ot) || tn(Ot));
  }
  function Ie(...bt) {
    return ue((Ot) => Reflect.apply(vp, null, [Ot, ...bt]), () => ql(...bt), "number format", (Ot) => Reflect.apply(Ot.n, Ot, [...bt]), () => Ui, (Ot) => le(Ot) || tn(Ot));
  }
  function Te(bt) {
    return bt.map((Ot) => le(Ot) || pn(Ot) || Ze(Ot) ? Ep(String(Ot)) : Ot);
  }
  const be = {
    normalize: Te,
    interpolate: (bt) => bt,
    type: "vnode"
  };
  function Le(...bt) {
    return ue((Ot) => {
      let xe;
      const ke = Ot;
      try {
        ke.processor = be, xe = Reflect.apply(kp, null, [ke, ...bt]);
      } finally {
        ke.processor = null;
      }
      return xe;
    }, () => jl(...bt), "translate", (Ot) => Ot[Ul](...bt), (Ot) => [Ep(Ot)], (Ot) => tn(Ot));
  }
  function _t(...bt) {
    return ue((Ot) => Reflect.apply(vp, null, [Ot, ...bt]), () => ql(...bt), "number format", (Ot) => Ot[Vl](...bt), Cp, (Ot) => le(Ot) || tn(Ot));
  }
  function q(...bt) {
    return ue((Ot) => Reflect.apply(yp, null, [Ot, ...bt]), () => Fl(...bt), "datetime format", (Ot) => Ot[Bl](...bt), Cp, (Ot) => le(Ot) || tn(Ot));
  }
  function K(bt) {
    mt = bt, J.pluralRules = mt;
  }
  function dt(bt, Ot) {
    const xe = Ut(bt), ke = J.messageResolver(xe, Ot);
    return ke === null ? dn(xe, Ot) : ke;
  }
  function Ft(bt, Ot) {
    return ue(() => {
      if (!bt)
        return !1;
      const xe = le(Ot) ? Ot : y.value, ke = le(Ot) ? [xe] : J.localeFallbacker(J, v.value, xe);
      for (let Ae = 0; Ae < ke.length; Ae++)
        if (va(dt(ke[Ae], bt)))
          return !0;
      return !1;
    }, () => [bt], "translate exists", (xe) => Reflect.apply(xe.te, xe, [bt, Ot]), fw, (xe) => Ze(xe));
  }
  function re(bt) {
    let Ot = null;
    const xe = J.localeFallbacker(J, v.value, y.value);
    for (let ke = 0; ke < xe.length; ke++) {
      const Ae = dt(xe[ke], bt);
      if (Ae != null) {
        Ot = Ae;
        break;
      }
    }
    return Ot;
  }
  function oe(bt) {
    const Ot = re(bt);
    return Ot ?? (n && W ? n.tm(bt) || {} : {});
  }
  function Ut(bt) {
    return dn(k.value, bt) || {};
  }
  function it(bt, Ot) {
    co(bt) || (c && wa(Ot), k.value[bt] = Ot, J.messages = k.value);
  }
  function H(bt, Ot) {
    co(bt) || (k.value[bt] = dn(k.value, bt) || {}, c && wa(Ot), Ni(Ot, k.value[bt]), J.messages = k.value);
  }
  function B(bt) {
    return dn(C.value, bt) || {};
  }
  function pt(bt, Ot) {
    co(bt) || (C.value[bt] = Ot, J.datetimeFormats = C.value, _p(J, bt, Ot));
  }
  function jt(bt, Ot) {
    co(bt) || (C.value[bt] = fn(dn(C.value, bt) || {}, Ot), J.datetimeFormats = C.value, _p(J, bt, Ot));
  }
  function te(bt) {
    return dn(N.value, bt) || {};
  }
  function se(bt, Ot) {
    co(bt) || (N.value[bt] = Ot, J.numberFormats = N.value, wp(J, bt, Ot));
  }
  function Ce(bt, Ot) {
    co(bt) || (N.value[bt] = fn(dn(N.value, bt) || {}, Ot), J.numberFormats = N.value, wp(J, bt, Ot));
  }
  Op++, Xn(v, () => Qt(v.value), { deep: !0, flush: "sync" }), n && qi && (Xn(n.locale, (bt) => {
    m && (y.value = bt, J.locale = bt, Di(J, y.value, v.value));
  }), Xn(n.fallbackLocale, (bt) => {
    m && (v.value = bt, J.fallbackLocale = v.value, Di(J, y.value, v.value));
  }));
  const ve = {
    id: Op,
    locale: At,
    fallbackLocale: ae,
    get inheritLocale() {
      return m;
    },
    set inheritLocale(bt) {
      m = bt, bt && n && (At.value = n.locale.value, ae.value = n.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(k.value).sort();
    },
    messages: ft,
    get modifiers() {
      return ut;
    },
    get pluralRules() {
      return mt || {};
    },
    get isGlobal() {
      return s;
    },
    get missingWarn() {
      return E;
    },
    set missingWarn(bt) {
      E = bt, J.missingWarn = E;
    },
    get fallbackWarn() {
      return L;
    },
    set fallbackWarn(bt) {
      L = bt, J.fallbackWarn = L;
    },
    get fallbackRoot() {
      return W;
    },
    set fallbackRoot(bt) {
      W = bt;
    },
    get fallbackFormat() {
      return R;
    },
    set fallbackFormat(bt) {
      R = bt, J.fallbackFormat = R;
    },
    get warnHtmlMessage() {
      return Z;
    },
    set warnHtmlMessage(bt) {
      Z = bt, J.warnHtmlMessage = bt;
    },
    get escapeParameter() {
      return Q;
    },
    set escapeParameter(bt) {
      Q = bt, J.escapeParameter = bt;
    },
    t: It,
    getLocaleMessage: Ut,
    setLocaleMessage: it,
    mergeLocaleMessage: H,
    getPostTranslationHandler: Mt,
    setPostTranslationHandler: Xt,
    getMissingHandler: we,
    setMissingHandler: Et,
    [uw]: K
  };
  return ve.datetimeFormats = ge, ve.numberFormats = yt, ve.rt = pe, ve.te = Ft, ve.tm = oe, ve.d = Me, ve.n = Ie, ve.getDateTimeFormat = B, ve.setDateTimeFormat = pt, ve.mergeDateTimeFormat = jt, ve.getNumberFormat = te, ve.setNumberFormat = se, ve.mergeNumberFormat = Ce, ve[cw] = i, ve[Ul] = Le, ve[Bl] = q, ve[Vl] = _t, ve;
}
const fu = {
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
function mw({ slots: e }, n) {
  return n.length === 1 && n[0] === "default" ? (e.default ? e.default() : []).reduce((s, c) => [
    ...s,
    // prettier-ignore
    ...c.type === he ? c.children : [c]
  ], []) : n.reduce((i, s) => {
    const c = e[s];
    return c && (i[s] = c()), i;
  }, We());
}
function hh() {
  return he;
}
const gw = /* @__PURE__ */ ma({
  /* eslint-disable */
  name: "i18n-t",
  props: fn({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (e) => pn(e) || !isNaN(e)
    }
  }, fu),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const { slots: i, attrs: s } = n, c = e.i18n || wn({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const h = () => {
        const v = Object.keys(i).filter((N) => N[0] !== "_"), k = We();
        e.locale && (k.locale = e.locale), e.plural !== void 0 && (k.plural = le(e.plural) ? +e.plural : e.plural);
        const C = mw(n, v);
        return c[Ul](e.keypath, C, k);
      }, m = fn(We(), s), y = le(e.tag) || $e(e.tag) ? e.tag : hh();
      return $e(y) ? $i(y, m, { default: h }) : $i(y, m, h());
    };
  }
}), Mp = gw;
function bw(e) {
  return tn(e) && !le(e[0]);
}
function mh(e, n, i, s) {
  const { slots: c, attrs: h } = n;
  return () => {
    const m = () => {
      const k = { part: !0 };
      let C = We();
      e.locale && (k.locale = e.locale), le(e.format) ? k.key = e.format : $e(e.format) && (le(e.format.key) && (k.key = e.format.key), C = Object.keys(e.format).reduce((L, W) => i.includes(W) ? fn(We(), L, { [W]: e.format[W] }) : L, We()));
      const N = s(e.value, k, C);
      let E = [k.key];
      return tn(N) ? E = N.map((L, W) => {
        const R = c[L.type], j = R ? R({ [L.type]: L.value, index: W, parts: N }) : [L.value];
        return bw(j) && (j[0].key = `${L.type}-${W}`), j;
      }) : le(N) && (E = [N]), E;
    }, y = fn(We(), h), v = le(e.tag) || $e(e.tag) ? e.tag : hh();
    return $e(v) ? $i(v, y, { default: m }) : $i(v, y, m());
  };
}
const yw = /* @__PURE__ */ ma({
  /* eslint-disable */
  name: "i18n-n",
  props: fn({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, fu),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const i = e.i18n || wn({
      useScope: e.scope,
      __useComponent: !0
    });
    return mh(e, n, lh, (...s) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      i[Vl](...s)
    ));
  }
}), Rp = yw;
function _w(e, n) {
  const i = e;
  if (e.mode === "composition")
    return i.__getInstance(n) || e.global;
  {
    const s = i.__getInstance(n);
    return s != null ? s.__composer : e.global.__composer;
  }
}
function vw(e) {
  const n = (m) => {
    const { instance: y, value: v } = m;
    if (!y || !y.$)
      throw ar(Qn.UNEXPECTED_ERROR);
    const k = _w(e, y.$), C = Tp(v);
    return [
      Reflect.apply(k.t, k, [...Pp(C)]),
      k
    ];
  };
  return {
    created: (m, y) => {
      const [v, k] = n(y);
      if (qi) {
        const C = fh(y.instance.$);
        C.active && (m.__i18nWatcher = C.run(() => Xn(k.locale, () => {
          y.instance && y.instance.$forceUpdate();
        })));
      }
      m.__composer = k, m.textContent = v;
    },
    unmounted: (m) => {
      qi && m.__i18nWatcher && (m.__i18nWatcher(), m.__i18nWatcher = void 0, delete m.__i18nWatcher), m.__composer && (m.__composer = void 0, delete m.__composer);
    },
    beforeUpdate: (m, { value: y }) => {
      if (m.__composer) {
        const v = m.__composer, k = Tp(y);
        m.textContent = Reflect.apply(v.t, v, [
          ...Pp(k)
        ]);
      }
    },
    getSSRProps: (m) => {
      const [y] = n(m);
      return { textContent: y };
    }
  };
}
function Tp(e) {
  if (le(e))
    return { path: e };
  if (en(e)) {
    if (!("path" in e))
      throw ar(Qn.REQUIRED_VALUE, "path");
    return e;
  } else
    throw ar(Qn.INVALID_VALUE);
}
function Pp(e) {
  const { path: n, locale: i, args: s, choice: c, plural: h } = e, m = {}, y = s || {};
  return le(i) && (m.locale = i), pn(c) && (m.plural = c), pn(h) && (m.plural = h), [n, y, m];
}
function ww(e, n, ...i) {
  const s = en(i[0]) ? i[0] : {};
  (Ze(s.globalInstall) ? s.globalInstall : !0) && ([Mp.name, "I18nT"].forEach((h) => e.component(h, Mp)), [Rp.name, "I18nN"].forEach((h) => e.component(h, Rp)), [Np.name, "I18nD"].forEach((h) => e.component(h, Np))), e.directive("t", vw(n));
}
const xw = /* @__PURE__ */ Hr("global-vue-i18n");
function kw(e = {}) {
  const n = Ze(e.globalInjection) ? e.globalInjection : !0, i = /* @__PURE__ */ new Map(), [s, c] = Ew(e), h = /* @__PURE__ */ Hr("");
  function m(C) {
    return i.get(C) || null;
  }
  function y(C, N) {
    i.set(C, N);
  }
  function v(C) {
    i.delete(C);
  }
  const k = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(C, ...N) {
      if (C.__VUE_I18N_SYMBOL__ = h, C.provide(C.__VUE_I18N_SYMBOL__, k), en(N[0])) {
        const W = N[0];
        k.__composerExtend = W.__composerExtend, k.__vueI18nExtend = W.__vueI18nExtend;
      }
      let E = null;
      n && (E = Tw(C, k.global)), ww(C, k, ...N);
      const L = C.unmount;
      C.unmount = () => {
        E && E(), k.dispose(), L();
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
  return k;
}
function wn(e = {}) {
  const n = pu();
  if (n == null)
    throw ar(Qn.MUST_BE_CALL_SETUP_TOP);
  if (!n.isCE && n.appContext.app != null && !n.appContext.app.__VUE_I18N_SYMBOL__)
    throw ar(Qn.NOT_INSTALLED);
  const i = Sw(n), s = Ow(i), c = ph(n), h = Cw(e, c);
  if (h === "global")
    return dw(s, e, c), s;
  if (h === "parent") {
    let v = Lp(i, n, e.__useComponent);
    return v == null && (v = s), v;
  }
  if (h === "isolated") {
    if (i.mode !== "composition")
      throw ar(Qn.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const v = i, k = fn({}, e), C = Lp(i, n);
    k.__root = C || s;
    const N = Hl(k);
    return v.__composerExtend && (N[qo] = v.__composerExtend(N)), y0() && Bp(() => {
      const L = N[qo];
      L && (L(), delete N[qo]);
    }), N;
  }
  const m = i;
  let y = m.__getInstance(n);
  if (y == null) {
    const v = fn({}, e);
    "__i18n" in c && (v.__i18n = c.__i18n), s && (v.__root = s), y = Hl(v), m.__composerExtend && (y[qo] = m.__composerExtend(y)), m.__setInstance(n, y), Mw(m, n, y);
  }
  return y;
}
function Ew(e, n) {
  const i = x0(), s = i.run(() => Hl(e));
  if (s == null)
    throw ar(Qn.UNEXPECTED_ERROR);
  return [i, s];
}
function Sw(e) {
  const n = v0(e.isCE ? xw : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!n)
    throw ar(e.isCE ? Qn.NOT_INSTALLED_WITH_PROVIDE : Qn.UNEXPECTED_ERROR);
  return n;
}
function Cw(e, n) {
  return iu(e) ? "__i18n" in n ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function Ow(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function Lp(e, n, i = !1) {
  let s = null;
  const c = n.root;
  let h = Dw(n, i);
  for (; h != null; ) {
    const m = e;
    if (e.mode === "composition" && (s = m.__getInstance(h)), s != null || c === h)
      break;
    h = h.parent;
  }
  return s;
}
function Dw(e, n = !1) {
  return e == null ? null : n && e.vnode.ctx || e.parent;
}
function Mw(e, n, i) {
  _o(() => {
  }, n), pw(n, () => {
    const s = i;
    e.__deleteInstance(n);
    const c = s[qo];
    c && (c(), delete s[qo]);
  });
}
const Rw = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], Ap = ["t", "rt", "d", "n", "tm", "te"];
function Tw(e, n) {
  const i = /* @__PURE__ */ Object.create(null);
  return Rw.forEach((c) => {
    const h = Object.getOwnPropertyDescriptor(n, c);
    if (!h)
      throw ar(Qn.UNEXPECTED_ERROR);
    const m = k0(h.value) ? {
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
  }), e.config.globalProperties.$i18n = i, Ap.forEach((c) => {
    const h = Object.getOwnPropertyDescriptor(n, c);
    if (!h || !h.value)
      throw ar(Qn.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${c}`, h);
  }), () => {
    delete e.config.globalProperties.$i18n, Ap.forEach((c) => {
      delete e.config.globalProperties[`$${c}`];
    });
  };
}
const Pw = /* @__PURE__ */ ma({
  /* eslint-disable */
  name: "i18n-d",
  props: fn({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, fu),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const i = e.i18n || wn({
      useScope: e.scope,
      __useComponent: !0
    });
    return mh(e, n, sh, (...s) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      i[Bl](...s)
    ));
  }
}), Np = Pw;
lw();
Nv(fv);
$v(Pv);
Iv(vv);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = Qi();
  e.__INTLIFY__ = !0, hv(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const Lw = { class: "card" }, Aw = { class: "card-title text-capitalize me-auto" }, Nw = {
  key: 0,
  class: ""
}, $w = {
  key: 1,
  class: "pl3 text-capitalize"
}, Iw = {
  style: { "table-layout": "fixed" },
  class: "table table-sm table-hover table-borderless",
  id: "opplan-attributes-drvtable"
}, Fw = { key: 0 }, qw = { style: { width: "120px" } }, zw = {
  id: "thead1",
  class: "text-capitalize"
}, jw = {
  key: 0,
  class: "text-capitalize"
}, Uw = ["href"], Bw = {
  key: 1,
  class: "text-capitalize"
}, Vw = { key: 1 }, Hw = { class: "text-capitalize" }, Ww = { id: "referencerow" }, Yw = { key: 2 }, Gw = { class: "text-capitalize" }, Kw = { id: "ownerrow" }, Xw = ["href"], Qw = { key: 3 }, Jw = { class: "text-capitalize" }, Zw = { id: "itemrow" }, t1 = ["href"], e1 = { key: 4 }, n1 = { style: { "max-width": "100%", "white-space": "nowrap", overflow: "hidden" } }, r1 = { key: 5 }, o1 = { class: "text-capitalize" }, a1 = { id: "supplierrow" }, i1 = ["href"], s1 = { key: 6 }, l1 = { style: { "max-width": "calc(100% - 120px)", "white-space": "nowrap", overflow: "hidden" } }, u1 = { style: { "max-width": "100%", "white-space": "nowrap", overflow: "hidden" } }, c1 = { key: 7 }, d1 = { class: "text-capitalize" }, p1 = { id: "locationrow" }, f1 = ["href"], h1 = { key: 8 }, m1 = { class: "text-capitalize" }, g1 = { key: 9 }, b1 = { class: "text-capitalize" }, y1 = { id: "originrow" }, _1 = ["href"], v1 = { key: 10 }, w1 = {
  key: 0,
  class: "text-capitalize"
}, x1 = {
  key: 1,
  class: "text-capitalize"
}, k1 = { id: "destinationrow" }, E1 = ["href"], S1 = { key: 11 }, C1 = {
  key: 0,
  class: "text-capitalize"
}, O1 = {
  key: 1,
  class: "text-capitalize"
}, D1 = {
  key: 2,
  class: "text-capitalize"
}, M1 = {
  key: 3,
  class: "text-capitalize"
}, R1 = {
  key: 4,
  class: "text-capitalize"
}, T1 = { key: 5 }, P1 = { key: 6 }, L1 = ["value"], A1 = ["readonly"], N1 = ["readonly"], $1 = { key: 12 }, I1 = { class: "text-capitalize" }, F1 = { key: 13 }, q1 = {
  key: 0,
  class: "text-capitalize"
}, z1 = {
  key: 1,
  class: "text-capitalize"
}, j1 = {
  key: 2,
  class: "text-capitalize"
}, U1 = {
  key: 3,
  class: "text-capitalize"
}, B1 = {
  key: 4,
  class: "text-capitalize"
}, V1 = { key: 5 }, H1 = { key: 6 }, W1 = ["value"], Y1 = ["readonly"], G1 = ["readonly"], K1 = { class: "text-capitalize" }, X1 = { key: 0 }, Q1 = { key: 1 }, J1 = { key: 0 }, Z1 = ["readonly"], t3 = ["readonly"], e3 = { class: "text-capitalize" }, n3 = { key: 0 }, r3 = { key: 1 }, o3 = { key: 2 }, a3 = { key: 3 }, i3 = {
  key: 14,
  id: "statusrow"
}, s3 = { class: "text-capitalize" }, l3 = {
  key: 0,
  class: "btn-group",
  role: "group"
}, u3 = ["disabled", "onClick"], c3 = ["disabled"], d3 = {
  key: 1,
  class: "btn-group",
  role: "group"
}, p3 = ["disabled"], f3 = ["disabled"], h3 = ["disabled"], m3 = ["disabled"], g3 = ["disabled"], b3 = ["disabled"], y3 = { key: 15 }, _3 = { class: "text-capitalize" }, v3 = {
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
    }), s = Nn(), c = Ai(s), h = zt(() => s.exporting), m = e, y = n, v = zt(() => {
      var ae;
      return ((ae = m.widget[1]) == null ? void 0 : ae.collapsed) ?? !1;
    }), k = () => {
      var ae;
      (ae = m.widget) != null && ae[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: m.widget[0], state: !v.value }
        })
      );
    }, C = (ae) => Object.prototype.hasOwnProperty.call(s.operationplan, ae), N = zt(() => {
      if (window.debug && console.log("filteredColmodel:", s.operationplan.colmodel), !s.operationplan || !s.operationplan.colmodel)
        return [];
      const ae = [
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
        ([ft]) => !ae.includes(ft) && Object.prototype.hasOwnProperty.call(s.operationplan, ft) && s.operationplan[ft] != null
      ).sort().reverse();
    }), E = window.editable || !1, L = window.actions || {};
    function W() {
      const ae = document.getElementById("app");
      ae && ae.dispatchEvent(new CustomEvent("triggerERPExport"));
    }
    const R = {
      MO: i("manufacturing order"),
      WO: i("work order"),
      PO: i("purchase order"),
      DO: i("distribution order"),
      STCK: i("stock"),
      DLVR: i("delivery")
    }, j = zt(
      () => s.selectedOperationplans.length !== 1
    ), D = {
      proposed: "fa fa-unlock",
      approved: "fa fa-unlock-alt",
      confirmed: "fa fa-lock",
      completed: "fa fa-check",
      closed: "fa fa-times"
    }, O = ["proposed", "approved", "confirmed", "completed", "closed"], Z = zt(() => s.selectedStatusCounts), Q = zt(() => s.selectedOperationplans.length), ut = zt(() => !!s.selectedStatusCounts.proposed), mt = Qy(async (ae, ft) => {
      if (ft !== "") {
        try {
          await c.setEditFormValues(ae, ft);
        } catch (ge) {
          console.error("Edit form save failed:", ge);
        }
        y("opplan-form-changed");
      }
    }, 300);
    function J(ae, ft) {
      mt(ae, ft);
    }
    async function Rt(ae) {
      try {
        await c.setStatus(ae) && y("opplan-form-changed");
      } catch (ft) {
        console.error("Batch status change failed:", ft);
      }
    }
    async function wt(ae, ft) {
      try {
        await c.shiftGroupDates(ae, ft) && y("opplan-form-changed");
      } catch (ge) {
        console.error("Batch date shift failed:", ge);
      }
    }
    const At = window.formatDuration, Ht = zt(() => window.url_prefix || "");
    function Qt(ae, ft = null) {
      if (ft == null || ft === "")
        return `${Ht.value}${ae}`;
      const ge = encodeURIComponent(ft), yt = ae.endsWith("/") && !ae.includes("?") ? "/" : "";
      return `${Ht.value}${ae}${ge}${yt}`;
    }
    return (ae, ft) => {
      var yt, Mt, Xt, we, Et, ue, It, pe, Me, Ie, Te, ce, be, Le, _t, q, K, dt, Ft, re, oe, Ut;
      const ge = xa("tooltip");
      return T(), A("div", Lw, [
        g("div", {
          class: "card-header d-flex align-items-center",
          onClick: k,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_operationplanpanel",
          "aria-expanded": "false",
          "aria-controls": "widget_operationplanpanel"
        }, [
          g("h5", Aw, [
            j.value ? (T(), A("span", Nw, U(w(i)("selected")) + " " + U(w(s).selectedOperationplans.length), 1)) : ct("", !0),
            w(s).operationplan.type && !j.value ? (T(), A("span", $w, U(R[w(s).operationplan.type]), 1)) : ct("", !0)
          ]),
          ft[31] || (ft[31] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        ((yt = w(s).operationplan) == null ? void 0 : yt.quantity) !== void 0 ? (T(), A("div", {
          key: 0,
          class: Se(["card-body collapse", { show: !v.value }]),
          id: "widget_operationplanpanel",
          onShow: ft[30] || (ft[30] = (it) => w(s).operationplan.reference || w(s).operationplan.operationplan__reference)
        }, [
          g("table", Iw, [
            g("tbody", null, [
              (Mt = w(s).operationplan.operation) != null && Mt.name || w(s).operationplan.name ? (T(), A("tr", Fw, [
                g("th", qw, [
                  g("b", zw, U(w(i)("name")) + " ", 1)
                ]),
                g("th", null, [
                  C("operation") ? (T(), A("b", jw, [
                    Vt(U(w(s).operationplan.operation.name) + " ", 1),
                    g("a", {
                      href: Qt(
                        "/detail/input/operation/",
                        (Xt = w(s).operationplan.operation) == null ? void 0 : Xt.name
                      ),
                      "data-entity": "input/operation",
                      onClick: ft[0] || (ft[0] = Ee(() => {
                      }, ["stop"]))
                    }, [...ft[32] || (ft[32] = [
                      g("span", { class: "fa fa-caret-right" }, null, -1)
                    ])], 8, Uw)
                  ])) : ct("", !0),
                  C("operation") ? ct("", !0) : (T(), A("b", Bw, U(w(s).operationplan.name), 1))
                ])
              ])) : ct("", !0),
              !j.value && w(s).operationplan.type !== "STCK" ? (T(), A("tr", Vw, [
                g("td", null, [
                  g("b", Hw, U(w(i)("reference")), 1)
                ]),
                g("td", Ww, U(w(s).operationplan.reference), 1)
              ])) : ct("", !0),
              w(s).operationplan.type === "MO" && w(s).operationplan.owner ? (T(), A("tr", Yw, [
                g("td", null, [
                  g("b", Gw, U(w(i)("owner")), 1)
                ]),
                g("td", Kw, [
                  Vt(U(w(s).operationplan.owner) + " ", 1),
                  g("a", {
                    href: Qt(
                      "/detail/input/manufacturingorder/",
                      w(s).operationplan.reference
                    ),
                    "data-entity": "input/manufacturingorder",
                    onClick: ft[1] || (ft[1] = Ee(() => {
                    }, ["stop"]))
                  }, [...ft[33] || (ft[33] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, Xw)
                ])
              ])) : ct("", !0),
              w(s).operationplan.item !== null && !j.value ? (T(), A("tr", Qw, [
                g("td", null, [
                  g("b", Jw, U(w(i)("item")), 1)
                ]),
                g("td", Zw, [
                  Vt(U(w(s).operationplan.item) + " ", 1),
                  g("a", {
                    href: Qt(
                      "/detail/input/item/",
                      w(s).operationplan.item
                    ),
                    "data-entity": "input/item",
                    onClick: ft[2] || (ft[2] = Ee(() => {
                    }, ["stop"]))
                  }, [...ft[34] || (ft[34] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, t1)
                ])
              ])) : ct("", !0),
              w(s).operationplan.item__description !== null && !j.value ? (T(), A("tr", e1, [
                ft[35] || (ft[35] = g("td", null, null, -1)),
                g("td", null, [
                  Oe((T(), A("div", n1, [
                    Vt(U(w(s).operationplan.item__description), 1)
                  ])), [
                    [ge, w(s).operationplan.item__description]
                  ])
                ])
              ])) : ct("", !0),
              w(s).operationplan.type === "PO" ? (T(), A("tr", r1, [
                g("td", null, [
                  g("b", o1, U(w(i)("supplier")), 1)
                ]),
                g("td", a1, [
                  Vt(U(w(s).operationplan.supplier) + " ", 1),
                  g("a", {
                    href: Qt(
                      "/detail/input/supplier/",
                      w(s).operationplan.supplier
                    ),
                    "data-entity": "input/supplier",
                    onClick: ft[3] || (ft[3] = Ee(() => {
                    }, ["stop"]))
                  }, [...ft[36] || (ft[36] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, i1)
                ])
              ])) : ct("", !0),
              w(s).operationplan.supplier__description !== null && !j.value ? (T(), A("tr", s1, [
                ft[37] || (ft[37] = g("td", null, null, -1)),
                g("td", l1, [
                  Oe((T(), A("div", u1, [
                    Vt(U(w(s).operationplan.supplier__description), 1)
                  ])), [
                    [ge, w(s).operationplan.supplier__description]
                  ])
                ])
              ])) : ct("", !0),
              w(s).operationplan.location !== null && !j.value ? (T(), A("tr", c1, [
                g("td", null, [
                  g("b", d1, U(w(i)("location")), 1)
                ]),
                g("td", p1, [
                  Vt(U(w(s).operationplan.location) + " ", 1),
                  g("a", {
                    href: Qt(
                      "/detail/input/location/",
                      w(s).operationplan.location
                    ),
                    "data-entity": "input/location",
                    onClick: ft[4] || (ft[4] = Ee(() => {
                    }, ["stop"]))
                  }, [...ft[38] || (ft[38] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, f1)
                ])
              ])) : ct("", !0),
              w(s).operationplan.batch ? (T(), A("tr", h1, [
                g("td", null, [
                  g("b", m1, U(w(i)("batch")), 1)
                ]),
                g("td", null, U(w(s).operationplan.batch), 1)
              ])) : ct("", !0),
              w(s).operationplan.type === "DO" ? (T(), A("tr", g1, [
                g("td", null, [
                  g("b", b1, U(w(i)("origin")), 1)
                ]),
                g("td", y1, [
                  Vt(U(w(s).operationplan.origin) + " ", 1),
                  g("a", {
                    href: Qt(
                      "/detail/input/location/",
                      w(s).operationplan.origin
                    ),
                    "data-entity": "input/location",
                    onClick: ft[5] || (ft[5] = Ee(() => {
                    }, ["stop"]))
                  }, [...ft[39] || (ft[39] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, _1)
                ])
              ])) : ct("", !0),
              w(s).operationplan.type === "DO" ? (T(), A("tr", v1, [
                g("td", null, [
                  w(s).operationplan.type !== "STCK" ? (T(), A("b", w1, U(w(i)("destination")), 1)) : ct("", !0),
                  w(s).operationplan.type === "STCK" ? (T(), A("b", x1, U(w(i)("location")), 1)) : ct("", !0)
                ]),
                g("td", k1, [
                  Vt(U(w(s).operationplan.destination) + " ", 1),
                  g("a", {
                    href: Qt(
                      "/detail/input/location/",
                      w(s).operationplan.destination
                    ),
                    "data-entity": "input/location",
                    onClick: ft[6] || (ft[6] = Ee(() => {
                    }, ["stop"]))
                  }, [...ft[40] || (ft[40] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, E1)
                ])
              ])) : ct("", !0),
              w(s).operationplan.type !== "STCK" ? (T(), A("tr", S1, [
                g("td", null, [
                  (w(s).operationplan.type === "MO" || w(s).operationplan.type === "WO") && !w(s).operationplan.colmodel ? (T(), A("b", C1, U(w(i)("start date")), 1)) : ct("", !0),
                  w(s).operationplan.type === "PO" && !w(s).operationplan.colmodel ? (T(), A("b", O1, U(w(i)("ordering date")), 1)) : ct("", !0),
                  w(s).operationplan.type === "DO" && !w(s).operationplan.colmodel ? (T(), A("b", D1, U(w(i)("shipping date")), 1)) : ct("", !0),
                  (we = w(s).operationplan.colmodel) != null && we.operationplan__startdate ? (T(), A("b", M1, U(w(i)(
                    w(s).operationplan.colmodel.operationplan__startdate.label
                  )), 1)) : ct("", !0),
                  (Et = w(s).operationplan.colmodel) != null && Et.startdate && !((ue = w(s).operationplan.colmodel) != null && ue.operationplan__startdate) ? (T(), A("b", R1, U(w(i)(w(s).operationplan.colmodel.startdate.label)), 1)) : ct("", !0),
                  (It = w(s).operationplan.colmodel) != null && It.startdate && !((pe = w(s).operationplan.colmodel) != null && pe.operationplan__startdate) && ((Me = w(s).operationplan.colmodel) != null && Me.startdate || j.value) ? (T(), A("small", T1, "  (" + U(w(i)(((Ie = w(s).operationplan.colmodel) == null ? void 0 : Ie.startdate.type) || "min")) + ") ", 1)) : ct("", !0),
                  (Te = w(s).operationplan.colmodel) != null && Te.operationplan__startdate ? (T(), A("small", P1, "  (" + U(w(i)(
                    (ce = w(s).operationplan.colmodel) == null ? void 0 : ce.operationplan__startdate.type
                  )) + ") ", 1)) : ct("", !0)
                ]),
                g("td", null, [
                  j.value ? (T(), A("input", {
                    key: 0,
                    class: "form-control border-0 bg-transparent",
                    type: "datetime-local",
                    value: w(s).operationplan.startdate || w(s).operationplan.start,
                    readonly: "",
                    onInput: ft[7] || (ft[7] = (it) => wt("startdate", it.target.value))
                  }, null, 40, L1)) : ct("", !0),
                  !j.value && !C("operationplan__startdate") ? Oe((T(), A("input", {
                    key: 1,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": ft[8] || (ft[8] = (it) => w(s).operationplan.start = it),
                    onInput: ft[9] || (ft[9] = (it) => J("startdate", it.target.value)),
                    readonly: !w(E)
                  }, null, 40, A1)), [
                    [nr, w(s).operationplan.start]
                  ]) : ct("", !0),
                  !j.value && C("operationplan__startdate") ? Oe((T(), A("input", {
                    key: 2,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": ft[10] || (ft[10] = (it) => w(s).operationplan.operationplan__startdate = it),
                    onInput: ft[11] || (ft[11] = (it) => J("startdate", it.target.value)),
                    readonly: !w(E)
                  }, null, 40, N1)), [
                    [nr, w(s).operationplan.operationplan__startdate]
                  ]) : ct("", !0)
                ])
              ])) : ct("", !0),
              w(s).operationplan.setupend && !j.value ? (T(), A("tr", $1, [
                g("td", null, [
                  g("b", I1, U(w(i)("setup end date")), 1)
                ]),
                g("td", null, U(w(jr)(
                  w(s).operationplan.setupend || w(s).operationplan.operationplan__setupend
                )), 1)
              ])) : ct("", !0),
              w(s).operationplan.type !== "STCK" ? (T(), A("tr", F1, [
                g("td", null, [
                  w(s).operationplan.type === "MO" && !w(s).operationplan.colmodel ? (T(), A("b", q1, U(w(i)("end date")), 1)) : ct("", !0),
                  w(s).operationplan.type === "PO" && !w(s).operationplan.colmodel ? (T(), A("b", z1, U(w(i)("receipt date")), 1)) : ct("", !0),
                  w(s).operationplan.type === "DO" && !w(s).operationplan.colmodel ? (T(), A("b", j1, U(w(i)("receipt date")), 1)) : ct("", !0),
                  (be = w(s).operationplan.colmodel) != null && be.enddate && !((Le = w(s).operationplan.colmodel) != null && Le.operationplan__enddate) ? (T(), A("b", U1, U(w(i)(w(s).operationplan.colmodel.enddate.label)), 1)) : ct("", !0),
                  (_t = w(s).operationplan.colmodel) != null && _t.operationplan__enddate ? (T(), A("b", B1, U(w(i)(w(s).operationplan.colmodel.operationplan__enddate.label)), 1)) : ct("", !0),
                  ft[41] || (ft[41] = Vt("  ", -1)),
                  (q = w(s).operationplan.colmodel) != null && q.enddate && !((K = w(s).operationplan.colmodel) != null && K.operationplan__enddate) && ((dt = w(s).operationplan.colmodel) != null && dt.enddate || j.value) ? (T(), A("small", V1, "  (" + U(w(i)(((Ft = w(s).operationplan.colmodel) == null ? void 0 : Ft.enddate.type) || "max")) + ") ", 1)) : ct("", !0),
                  (re = w(s).operationplan.colmodel) != null && re.operationplan__enddate ? (T(), A("small", H1, " (" + U(w(i)(
                    (oe = w(s).operationplan.colmodel) == null ? void 0 : oe.operationplan__enddate.type
                  )) + ") ", 1)) : ct("", !0)
                ]),
                g("td", null, [
                  j.value ? (T(), A("input", {
                    key: 0,
                    class: "form-control border-0 bg-transparent",
                    type: "datetime-local",
                    value: w(s).operationplan.enddate || w(s).operationplan.end,
                    readonly: "",
                    onInput: ft[12] || (ft[12] = (it) => wt("enddate", it.target.value))
                  }, null, 40, W1)) : ct("", !0),
                  !j.value && !C("operationplan__enddate") ? Oe((T(), A("input", {
                    key: 1,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": ft[13] || (ft[13] = (it) => w(s).operationplan.end = it),
                    onInput: ft[14] || (ft[14] = (it) => J("enddate", it.target.value)),
                    readonly: !w(E)
                  }, null, 40, Y1)), [
                    [nr, w(s).operationplan.end]
                  ]) : ct("", !0),
                  !j.value && C("operationplan__enddate") ? Oe((T(), A("input", {
                    key: 2,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": ft[15] || (ft[15] = (it) => w(s).operationplan.operationplan__enddate = it),
                    onInput: ft[16] || (ft[16] = (it) => J("enddate", it.target.value)),
                    readonly: !w(E)
                  }, null, 40, G1)), [
                    [nr, w(s).operationplan.operationplan__enddate]
                  ]) : ct("", !0)
                ])
              ])) : ct("", !0),
              g("tr", null, [
                g("td", null, [
                  g("b", K1, U(w(i)("quantity")), 1),
                  ft[42] || (ft[42] = Vt("  ", -1)),
                  j.value && w(s).operationplan.colmodel && !w(s).operationplan.colmodel.operationplan__quantity ? (T(), A("small", X1, "(" + U(w(i)(w(s).operationplan.colmodel.quantity.type)) + ") ", 1)) : ct("", !0),
                  j.value && w(s).operationplan.colmodel && w(s).operationplan.colmodel.operationplan__quantity ? (T(), A("small", Q1, "(" + U(w(i)(
                    w(s).operationplan.colmodel.operationplan__quantity.type
                  )) + ") ", 1)) : ct("", !0)
                ]),
                g("td", null, [
                  j.value || w(s).operationplan.type == "STCK" ? (T(), A("span", J1, U(w(Xe)(
                    w(s).operationplan.operationplan__quantity || w(s).operationplan.quantity || 0
                  )), 1)) : ct("", !0),
                  !j.value && !C("operationplan__quantity") && w(s).operationplan.type !== "STCK" ? Oe((T(), A("input", {
                    key: 1,
                    class: "form-control",
                    type: "number",
                    "onUpdate:modelValue": ft[17] || (ft[17] = (it) => w(s).operationplan.quantity = it),
                    onInput: ft[18] || (ft[18] = (it) => J("quantity", it.target.value)),
                    readonly: !w(E)
                  }, null, 40, Z1)), [
                    [nr, w(s).operationplan.quantity]
                  ]) : ct("", !0),
                  !j.value && C("operationplan__quantity") && w(s).operationplan.type !== "STCK" ? Oe((T(), A("input", {
                    key: 2,
                    class: "form-control",
                    type: "number",
                    "onUpdate:modelValue": ft[19] || (ft[19] = (it) => w(s).operationplan.operationplan__quantity = it),
                    onInput: ft[20] || (ft[20] = (it) => J("quantity", it.target.value)),
                    readonly: !w(E)
                  }, null, 40, t3)), [
                    [nr, w(s).operationplan.operationplan__quantity]
                  ]) : ct("", !0)
                ])
              ]),
              (T(!0), A(he, null, De(N.value, ([it, H]) => (T(), A("tr", { key: it }, [
                g("td", null, [
                  g("b", e3, U(w(i)(H.label)), 1),
                  ft[43] || (ft[43] = Vt("   ", -1)),
                  g("small", null, "(" + U(w(i)(H.type)) + ")", 1)
                ]),
                ["number", "color", "currency", "currencyWithBlanks"].includes(
                  H.formatter
                ) ? (T(), A("td", n3, U(w(Xe)(w(s).operationplan[it])), 1)) : ct("", !0),
                H.formatter === "date" ? (T(), A("td", r3, U(w(jr)(w(s).operationplan[it])), 1)) : ct("", !0),
                H.formatter === "duration" ? (T(), A("td", o3, U(w(At)(w(s).operationplan[it])), 1)) : ct("", !0),
                [
                  "date",
                  "number",
                  "color",
                  "currency",
                  "currencyWithBlanks",
                  "duration"
                ].includes(H.formatter) ? ct("", !0) : (T(), A("td", a3, U(w(s).operationplan[it]), 1))
              ]))), 128)),
              w(s).operationplan.type !== "STCK" && w(s).selectedOperationplans.length > 0 ? (T(), A("tr", i3, [
                g("td", null, [
                  g("b", s3, U(w(i)("status")), 1)
                ]),
                g("td", null, [
                  j.value ? (T(), A("div", l3, [
                    (T(), A(he, null, De(O, (it) => Oe((T(), A("button", {
                      key: it,
                      type: "button",
                      class: Se([
                        "btn btn-sm text-capitalize",
                        Z.value[it] === Q.value ? "btn-secondary" : "btn-primary"
                      ]),
                      disabled: w(L).hasOwnProperty("erp_incr_export") || Z.value[it] === Q.value,
                      onClick: (H) => Rt(it)
                    }, [
                      g("i", {
                        class: Se(D[it])
                      }, null, 2),
                      Vt(" " + U(Z.value[it] || 0), 1)
                    ], 10, u3)), [
                      [ge, w(i)(it)]
                    ])), 64)),
                    w(E) && w(L).hasOwnProperty("erp_incr_export") && ut.value ? (T(), A("button", {
                      key: 0,
                      id: "erp_incr_exportBtn",
                      type: "button",
                      class: "btn btn-primary text-capitalize",
                      disabled: h.value,
                      onClick: ft[21] || (ft[21] = (it) => W())
                    }, [
                      h.value ? (T(), A(he, { key: 0 }, [
                        ft[44] || (ft[44] = g("span", { class: "spinner-border spinner-border-sm me-1" }, null, -1)),
                        Vt(" " + U(w(i)("Exporting...")), 1)
                      ], 64)) : (T(), A(he, { key: 1 }, [
                        Vt(U(w(i)("Export")), 1)
                      ], 64))
                    ], 8, c3)) : ct("", !0)
                  ])) : (T(), A("div", d3, [
                    !w(E) && w(s).operationplan.status === w(i)("proposed") || w(E) ? Oe((T(), A("button", {
                      key: 0,
                      id: "proposedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "proposed" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "proposed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: ft[22] || (ft[22] = (it) => J("status", "proposed")),
                      disabled: w(L).hasOwnProperty("erp_incr_export") || !w(E)
                    }, [...ft[45] || (ft[45] = [
                      g("i", { class: "fa fa-unlock" }, null, -1)
                    ])], 10, p3)), [
                      [ge, w(i)("proposed")]
                    ]) : ct("", !0),
                    !w(E) && w(s).operationplan.status === w(i)("approved") || w(E) ? Oe((T(), A("button", {
                      key: 1,
                      id: "approvedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "approved" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "approved" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: ft[23] || (ft[23] = (it) => J("status", "approved")),
                      disabled: w(L).hasOwnProperty("erp_incr_export") || !w(E)
                    }, [...ft[46] || (ft[46] = [
                      g("i", { class: "fa fa-unlock-alt" }, null, -1)
                    ])], 10, f3)), [
                      [ge, w(i)("approved")]
                    ]) : ct("", !0),
                    !w(E) && w(s).operationplan.status === w(i)("confirmed") || w(E) ? Oe((T(), A("button", {
                      key: 2,
                      id: "confirmedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "confirmed" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "confirmed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: ft[24] || (ft[24] = (it) => J("status", "confirmed")),
                      disabled: w(L).hasOwnProperty("erp_incr_export") || !w(E)
                    }, [...ft[47] || (ft[47] = [
                      g("i", { class: "fa fa-lock" }, null, -1)
                    ])], 10, h3)), [
                      [ge, w(i)("confirmed")]
                    ]) : ct("", !0),
                    !w(E) && w(s).operationplan.status === w(i)("completed") || w(E) ? Oe((T(), A("button", {
                      key: 3,
                      id: "completedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "completed" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "completed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: ft[25] || (ft[25] = (it) => J("status", "completed")),
                      disabled: w(L).hasOwnProperty("erp_incr_export") || !w(E)
                    }, [...ft[48] || (ft[48] = [
                      g("i", { class: "fa fa-check" }, null, -1)
                    ])], 10, m3)), [
                      [ge, w(i)("completed")]
                    ]) : ct("", !0),
                    !w(E) && w(s).operationplan.status === w(i)("closed") || w(E) ? Oe((T(), A("button", {
                      key: 4,
                      id: "closedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "closed" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "closed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: ft[26] || (ft[26] = (it) => J("status", "closed")),
                      disabled: w(L).hasOwnProperty("erp_incr_export") || !w(E)
                    }, [...ft[49] || (ft[49] = [
                      g("i", { class: "fa fa-times" }, null, -1)
                    ])], 10, g3)), [
                      [ge, w(i)("closed")]
                    ]) : ct("", !0),
                    w(E) && w(L).hasOwnProperty("erp_incr_export") && (w(s).operationplan.status === "proposed" || w(s).operationplan.operationplan__status === "proposed") ? (T(), A("button", {
                      key: 5,
                      id: "erp_incr_exportBtn",
                      type: "button",
                      class: "btn btn-primary text-capitalize",
                      disabled: h.value || !((Ut = w(s).operationplan) != null && Ut.reference),
                      onClick: ft[27] || (ft[27] = (it) => W())
                    }, [
                      h.value ? (T(), A(he, { key: 0 }, [
                        ft[50] || (ft[50] = g("span", { class: "spinner-border spinner-border-sm me-1" }, null, -1)),
                        Vt(" " + U(w(i)("Exporting...")), 1)
                      ], 64)) : (T(), A(he, { key: 1 }, [
                        Vt(U(w(i)("Export")), 1)
                      ], 64))
                    ], 8, b3)) : ct("", !0)
                  ]))
                ])
              ])) : ct("", !0),
              C("remark") && w(s).operationplan.type !== "STCK" ? (T(), A("tr", y3, [
                g("td", null, [
                  g("b", _3, U(w(i)("remark")), 1)
                ]),
                g("td", null, [
                  Oe(g("input", {
                    class: "form-control",
                    "onUpdate:modelValue": ft[28] || (ft[28] = (it) => w(s).operationplan.remark = it),
                    onInput: ft[29] || (ft[29] = (it) => J("remark", it.target.value))
                  }, null, 544), [
                    [nr, w(s).operationplan.remark]
                  ])
                ])
              ])) : ct("", !0)
            ])
          ])
        ], 34)) : ct("", !0)
      ]);
    };
  }
};
function w3(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var _l = { exports: {} }, $p;
function x3() {
  return $p || ($p = 1, (function(e) {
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
          var y = this.Element.prototype, v = y.setAttribute, k = y.setAttributeNS, C = this.CSSStyleDeclaration.prototype, N = C.setProperty;
          y.setAttribute = function(r, o) {
            v.call(this, r, o + "");
          }, y.setAttributeNS = function(r, o, a) {
            k.call(this, r, o, a + "");
          }, C.setProperty = function(r, o, a) {
            N.call(this, r, o + "", a);
          };
        }
      n.ascending = E;
      function E(t, r) {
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
      function L(t) {
        return t === null ? NaN : +t;
      }
      function W(t) {
        return !isNaN(t);
      }
      n.sum = function(t, r) {
        var o = 0, a = t.length, l, u = -1;
        if (arguments.length === 1)
          for (; ++u < a; ) W(l = +t[u]) && (o += l);
        else
          for (; ++u < a; ) W(l = +r.call(t, t[u], u)) && (o += l);
        return o;
      }, n.mean = function(t, r) {
        var o = 0, a = t.length, l, u = -1, p = a;
        if (arguments.length === 1)
          for (; ++u < a; ) W(l = L(t[u])) ? o += l : --p;
        else
          for (; ++u < a; ) W(l = L(r.call(t, t[u], u))) ? o += l : --p;
        if (p) return o / p;
      }, n.quantile = function(t, r) {
        var o = (t.length - 1) * r + 1, a = Math.floor(o), l = +t[a - 1], u = o - a;
        return u ? l + u * (t[a] - l) : l;
      }, n.median = function(t, r) {
        var o = [], a = t.length, l, u = -1;
        if (arguments.length === 1)
          for (; ++u < a; ) W(l = L(t[u])) && o.push(l);
        else
          for (; ++u < a; ) W(l = L(r.call(t, t[u], u))) && o.push(l);
        if (o.length) return n.quantile(o.sort(E), 0.5);
      }, n.variance = function(t, r) {
        var o = t.length, a = 0, l, u, p = 0, d = -1, f = 0;
        if (arguments.length === 1)
          for (; ++d < o; )
            W(l = L(t[d])) && (u = l - a, a += u / ++f, p += u * (l - a));
        else
          for (; ++d < o; )
            W(l = L(r.call(t, t[d], d))) && (u = l - a, a += u / ++f, p += u * (l - a));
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
      var j = R(E);
      n.bisectLeft = j.left, n.bisect = n.bisectRight = j.right, n.bisector = function(t) {
        return R(t.length === 1 ? function(r, o) {
          return E(t(r), o);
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
      var O = Math.abs;
      n.range = function(t, r, o) {
        if (arguments.length < 3 && (o = 1, arguments.length < 2 && (r = t, t = 0)), (r - t) / o === 1 / 0) throw new Error("infinite range");
        var a = [], l = Z(O(o)), u = -1, p;
        if (t *= l, r *= l, o *= l, o < 0) for (; (p = t + o * ++u) > r; ) a.push(p / l);
        else for (; (p = t + o * ++u) < r; ) a.push(p / l);
        return a;
      };
      function Z(t) {
        for (var r = 1; t * r % 1; ) r *= 10;
        return r;
      }
      function Q(t, r) {
        for (var o in r)
          Object.defineProperty(t.prototype, o, {
            value: r[o],
            enumerable: !1
          });
      }
      n.map = function(t, r) {
        var o = new ut();
        if (t instanceof ut)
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
      function ut() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var mt = "__proto__", J = "\0";
      Q(ut, {
        has: At,
        get: function(t) {
          return this._[Rt(t)];
        },
        set: function(t, r) {
          return this._[Rt(t)] = r;
        },
        remove: Ht,
        keys: Qt,
        values: function() {
          var t = [];
          for (var r in this._) t.push(this._[r]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var r in this._) t.push({
            key: wt(r),
            value: this._[r]
          });
          return t;
        },
        size: ae,
        empty: ft,
        forEach: function(t) {
          for (var r in this._) t.call(this, wt(r), this._[r]);
        }
      });
      function Rt(t) {
        return (t += "") === mt || t[0] === J ? J + t : t;
      }
      function wt(t) {
        return (t += "")[0] === J ? t.slice(1) : t;
      }
      function At(t) {
        return Rt(t) in this._;
      }
      function Ht(t) {
        return (t = Rt(t)) in this._ && delete this._[t];
      }
      function Qt() {
        var t = [];
        for (var r in this._) t.push(wt(r));
        return t;
      }
      function ae() {
        var t = 0;
        for (var r in this._) ++t;
        return t;
      }
      function ft() {
        for (var t in this._) return !1;
        return !0;
      }
      n.nest = function() {
        var t = {}, r = [], o = [], a, l;
        function u(d, f, b) {
          if (b >= r.length) return l ? l.call(t, f) : a ? f.sort(a) : f;
          for (var _ = -1, x = f.length, S = r[b++], I, Y, M, P = new ut(), F; ++_ < x; )
            (F = P.get(I = S(Y = f[_]))) ? F.push(Y) : P.set(I, [Y]);
          return d ? (Y = d(), M = function(G, z) {
            Y.set(G, u(d, z, b));
          }) : (Y = {}, M = function(G, z) {
            Y[G] = u(d, z, b);
          }), P.forEach(M), Y;
        }
        function p(d, f) {
          if (f >= r.length) return d;
          var b = [], _ = o[f++];
          return d.forEach(function(x, S) {
            b.push({
              key: x,
              values: p(S, f)
            });
          }), _ ? b.sort(function(x, S) {
            return _(x.key, S.key);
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
        var r = new ge();
        if (t) for (var o = 0, a = t.length; o < a; ++o) r.add(t[o]);
        return r;
      };
      function ge() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      Q(ge, {
        has: At,
        add: function(t) {
          return this._[Rt(t += "")] = !0, t;
        },
        remove: Ht,
        values: Qt,
        size: ae,
        empty: ft,
        forEach: function(t) {
          for (var r in this._) t.call(this, wt(r));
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
      function Xt(t, r) {
        if (r in t) return r;
        r = r.charAt(0).toUpperCase() + r.slice(1);
        for (var o = 0, a = we.length; o < a; ++o) {
          var l = we[o] + r;
          if (l in t) return l;
        }
      }
      var we = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function Et() {
      }
      n.dispatch = function() {
        for (var t = new ue(), r = -1, o = arguments.length; ++r < o; ) t[arguments[r]] = It(t);
        return t;
      };
      function ue() {
      }
      ue.prototype.on = function(t, r) {
        var o = t.indexOf("."), a = "";
        if (o >= 0 && (a = t.slice(o + 1), t = t.slice(0, o)), t) return arguments.length < 2 ? this[t].on(a) : this[t].on(a, r);
        if (arguments.length === 2) {
          if (r == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(a, null);
          return this;
        }
      };
      function It(t) {
        var r = [], o = new ut();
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
      function pe() {
        n.event.preventDefault();
      }
      function Me() {
        for (var t = n.event, r; r = t.sourceEvent; ) t = r;
        return t;
      }
      function Ie(t) {
        for (var r = new ue(), o = 0, a = arguments.length; ++o < a; ) r[arguments[o]] = It(r);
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
        return t.replace(Te, "\\$&");
      };
      var Te = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, ce = {}.__proto__ ? function(t, r) {
        t.__proto__ = r;
      } : function(t, r) {
        for (var o in r) t[o] = r[o];
      };
      function be(t) {
        return ce(t, K), t;
      }
      var Le = function(t, r) {
        return r.querySelector(t);
      }, _t = function(t, r) {
        return r.querySelectorAll(t);
      }, q = function(t, r) {
        var o = t.matches || t[Xt(t, "matchesSelector")];
        return q = function(a, l) {
          return o.call(a, l);
        }, q(t, r);
      };
      typeof Sizzle == "function" && (Le = function(t, r) {
        return Sizzle(t, r)[0] || null;
      }, _t = Sizzle, q = Sizzle.matchesSelector), n.selection = function() {
        return n.select(c.documentElement);
      };
      var K = n.selection.prototype = [];
      K.select = function(t) {
        var r = [], o, a, l, u;
        t = dt(t);
        for (var p = -1, d = this.length; ++p < d; ) {
          r.push(o = []), o.parentNode = (l = this[p]).parentNode;
          for (var f = -1, b = l.length; ++f < b; )
            (u = l[f]) ? (o.push(a = t.call(u, u.__data__, f, p)), a && "__data__" in u && (a.__data__ = u.__data__)) : o.push(null);
        }
        return be(r);
      };
      function dt(t) {
        return typeof t == "function" ? t : function() {
          return Le(t, this);
        };
      }
      K.selectAll = function(t) {
        var r = [], o, a;
        t = Ft(t);
        for (var l = -1, u = this.length; ++l < u; )
          for (var p = this[l], d = -1, f = p.length; ++d < f; )
            (a = p[d]) && (r.push(o = s(t.call(a, a.__data__, d, l))), o.parentNode = a);
        return be(r);
      };
      function Ft(t) {
        return typeof t == "function" ? t : function() {
          return _t(t, this);
        };
      }
      var re = "http://www.w3.org/1999/xhtml", oe = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: re,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      n.ns = {
        prefix: oe,
        qualify: function(t) {
          var r = t.indexOf(":"), o = t;
          return r >= 0 && (o = t.slice(0, r)) !== "xmlns" && (t = t.slice(r + 1)), oe.hasOwnProperty(o) ? {
            space: oe[o],
            local: t
          } : t;
        }
      }, K.attr = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var o = this.node();
            return t = n.ns.qualify(t), t.local ? o.getAttributeNS(t.space, t.local) : o.getAttribute(t);
          }
          for (r in t) this.each(Ut(r, t[r]));
          return this;
        }
        return this.each(Ut(t, r));
      };
      function Ut(t, r) {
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
      function it(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      K.classed = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var o = this.node(), a = (t = B(t)).length, l = -1;
            if (r = o.classList) {
              for (; ++l < a; ) if (!r.contains(t[l])) return !1;
            } else
              for (r = o.getAttribute("class"); ++l < a; ) if (!H(t[l]).test(r)) return !1;
            return !0;
          }
          for (r in t) this.each(pt(r, t[r]));
          return this;
        }
        return this.each(pt(t, r));
      };
      function H(t) {
        return new RegExp("(?:^|\\s+)" + n.requote(t) + "(?:\\s+|$)", "g");
      }
      function B(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function pt(t, r) {
        t = B(t).map(jt);
        var o = t.length;
        function a() {
          for (var u = -1; ++u < o; ) t[u](this, r);
        }
        function l() {
          for (var u = -1, p = r.apply(this, arguments); ++u < o; ) t[u](this, p);
        }
        return typeof r == "function" ? l : a;
      }
      function jt(t) {
        var r = H(t);
        return function(o, a) {
          if (l = o.classList) return a ? l.add(t) : l.remove(t);
          var l = o.getAttribute("class") || "";
          a ? (r.lastIndex = 0, r.test(l) || o.setAttribute("class", it(l + " " + t))) : o.setAttribute("class", it(l.replace(r, " ")));
        };
      }
      K.style = function(t, r, o) {
        var a = arguments.length;
        if (a < 3) {
          if (typeof t != "string") {
            a < 2 && (r = "");
            for (o in t) this.each(te(o, t[o], r));
            return this;
          }
          if (a < 2) {
            var l = this.node();
            return m(l).getComputedStyle(l, null).getPropertyValue(t);
          }
          o = "";
        }
        return this.each(te(t, r, o));
      };
      function te(t, r, o) {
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
      K.property = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (r in t) this.each(se(r, t[r]));
          return this;
        }
        return this.each(se(t, r));
      };
      function se(t, r) {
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
      K.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var r = t.apply(this, arguments);
          this.textContent = r ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, K.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var r = t.apply(this, arguments);
          this.innerHTML = r ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, K.append = function(t) {
        return t = Ce(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function Ce(t) {
        function r() {
          var a = this.ownerDocument, l = this.namespaceURI;
          return l === re && a.documentElement.namespaceURI === re ? a.createElement(t) : a.createElementNS(l, t);
        }
        function o() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = n.ns.qualify(t)).local ? o : r;
      }
      K.insert = function(t, r) {
        return t = Ce(t), r = dt(r), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), r.apply(this, arguments) || null);
        });
      }, K.remove = function() {
        return this.each(ve);
      };
      function ve() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      K.data = function(t, r) {
        var o = -1, a = this.length, l, u;
        if (!arguments.length) {
          for (t = new Array(a = (l = this[0]).length); ++o < a; )
            (u = l[o]) && (t[o] = u.__data__);
          return t;
        }
        function p(_, x) {
          var S, I = _.length, Y = x.length, M = Math.min(I, Y), P = new Array(Y), F = new Array(Y), G = new Array(I), z, V;
          if (r) {
            var lt = new ut(), st = new Array(I), ot;
            for (S = -1; ++S < I; )
              (z = _[S]) && (lt.has(ot = r.call(z, z.__data__, S)) ? G[S] = z : lt.set(ot, z), st[S] = ot);
            for (S = -1; ++S < Y; )
              (z = lt.get(ot = r.call(x, V = x[S], S))) ? z !== !0 && (P[S] = z, z.__data__ = V) : F[S] = bt(V), lt.set(ot, !0);
            for (S = -1; ++S < I; )
              S in st && lt.get(st[S]) !== !0 && (G[S] = _[S]);
          } else {
            for (S = -1; ++S < M; )
              z = _[S], V = x[S], z ? (z.__data__ = V, P[S] = z) : F[S] = bt(V);
            for (; S < Y; ++S)
              F[S] = bt(x[S]);
            for (; S < I; ++S)
              G[S] = _[S];
          }
          F.update = P, F.parentNode = P.parentNode = G.parentNode = _.parentNode, d.push(F), f.push(P), b.push(G);
        }
        var d = Ae([]), f = be([]), b = be([]);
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
      K.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, K.filter = function(t) {
        var r = [], o, a, l;
        typeof t != "function" && (t = Ot(t));
        for (var u = 0, p = this.length; u < p; u++) {
          r.push(o = []), o.parentNode = (a = this[u]).parentNode;
          for (var d = 0, f = a.length; d < f; d++)
            (l = a[d]) && t.call(l, l.__data__, d, u) && o.push(l);
        }
        return be(r);
      };
      function Ot(t) {
        return function() {
          return q(this, t);
        };
      }
      K.order = function() {
        for (var t = -1, r = this.length; ++t < r; )
          for (var o = this[t], a = o.length - 1, l = o[a], u; --a >= 0; )
            (u = o[a]) && (l && l !== u.nextSibling && l.parentNode.insertBefore(u, l), l = u);
        return this;
      }, K.sort = function(t) {
        t = xe.apply(this, arguments);
        for (var r = -1, o = this.length; ++r < o; ) this[r].sort(t);
        return this.order();
      };
      function xe(t) {
        return arguments.length || (t = E), function(r, o) {
          return r && o ? t(r.__data__, o.__data__) : !r - !o;
        };
      }
      K.each = function(t) {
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
      K.call = function(t) {
        var r = s(arguments);
        return t.apply(r[0] = this, r), this;
      }, K.empty = function() {
        return !this.node();
      }, K.node = function() {
        for (var t = 0, r = this.length; t < r; t++)
          for (var o = this[t], a = 0, l = o.length; a < l; a++) {
            var u = o[a];
            if (u) return u;
          }
        return null;
      }, K.size = function() {
        var t = 0;
        return ke(this, function() {
          ++t;
        }), t;
      };
      function Ae(t) {
        return ce(t, Fe), t;
      }
      var Fe = [];
      n.selection.enter = Ae, n.selection.enter.prototype = Fe, Fe.append = K.append, Fe.empty = K.empty, Fe.node = K.node, Fe.call = K.call, Fe.size = K.size, Fe.select = function(t) {
        for (var r = [], o, a, l, u, p, d = -1, f = this.length; ++d < f; ) {
          l = (u = this[d]).update, r.push(o = []), o.parentNode = u.parentNode;
          for (var b = -1, _ = u.length; ++b < _; )
            (p = u[b]) ? (o.push(l[b] = a = t.call(u.parentNode, p.__data__, b, d)), a.__data__ = p.__data__) : o.push(null);
        }
        return be(r);
      }, Fe.insert = function(t, r) {
        return arguments.length < 2 && (r = on(this)), K.insert.call(this, t, r);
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
        return typeof t == "string" ? (r = [Le(t, c)], r.parentNode = c.documentElement) : (r = [t], r.parentNode = h(t)), be([r]);
      }, n.selectAll = function(t) {
        var r;
        return typeof t == "string" ? (r = s(_t(t, c)), r.parentNode = c.documentElement) : (r = s(t), r.parentNode = null), be([r]);
      }, K.on = function(t, r, o) {
        var a = arguments.length;
        if (a < 3) {
          if (typeof t != "string") {
            a < 2 && (r = !1);
            for (o in t) this.each(Hn(o, t[o], r));
            return this;
          }
          if (a < 2) return (a = this.node()["__on" + t]) && a._;
          o = !1;
        }
        return this.each(Hn(t, r, o));
      };
      function Hn(t, r, o) {
        var a = "__on" + t, l = t.indexOf("."), u = Jn;
        l > 0 && (t = t.slice(0, l));
        var p = Wn.get(t);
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
          var _ = new RegExp("^__on([^.]+)" + n.requote(t) + "$"), x;
          for (var S in this)
            if (x = S.match(_)) {
              var I = this[S];
              this.removeEventListener(x[1], I, I.$), delete this[S];
            }
        }
        return l ? r ? f : d : r ? Et : b;
      }
      var Wn = n.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      c && Wn.forEach(function(t) {
        "on" + t in c && Wn.remove(t);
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
      var On, Pt = 0;
      function Kt(t) {
        var r = ".dragsuppress-" + ++Pt, o = "click" + r, a = n.select(m(t)).on("touchmove" + r, pe).on("dragstart" + r, pe).on("selectstart" + r, pe);
        if (On == null && (On = "onselectstart" in t ? !1 : Xt(t.style, "userSelect")), On) {
          var l = h(t).style, u = l[On];
          l[On] = "none";
        }
        return function(p) {
          if (a.on(r, null), On && (l[On] = u), p) {
            var d = function() {
              a.on(o, null);
            };
            a.on(o, function() {
              pe(), d();
            }, !0), setTimeout(d, 0);
          }
        };
      }
      n.mouse = function(t) {
        return un(t, Me());
      };
      var de = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function un(t, r) {
        r.changedTouches && (r = r.changedTouches[0]);
        var o = t.ownerSVGElement || t;
        if (o.createSVGPoint) {
          var a = o.createSVGPoint();
          if (de < 0) {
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
              de = !(u.f || u.e), o.remove();
            }
          }
          return de ? (a.x = r.pageX, a.y = r.pageY) : (a.x = r.clientX, a.y = r.clientY), a = a.matrixTransform(t.getScreenCTM().inverse()), [a.x, a.y];
        }
        var p = t.getBoundingClientRect();
        return [r.clientX - p.left - t.clientLeft, r.clientY - p.top - t.clientTop];
      }
      n.touch = function(t, r, o) {
        if (arguments.length < 3 && (o = r, r = Me().changedTouches), r) {
          for (var a = 0, l = r.length, u; a < l; ++a)
            if ((u = r[a]).identifier === o)
              return un(t, u);
        }
      }, n.behavior.drag = function() {
        var t = Ie(l, "drag", "dragstart", "dragend"), r = null, o = u(Et, n.mouse, m, "mousemove", "mouseup"), a = u(hn, n.touch, yt, "touchmove", "touchend");
        function l() {
          this.on("mousedown.drag", o).on("touchstart.drag", a);
        }
        function u(p, d, f, b, _) {
          return function() {
            var x = this, S = n.event.target.correspondingElement || n.event.target, I = x.parentNode, Y = t.of(x, arguments), M = 0, P = p(), F = ".drag" + (P == null ? "" : "-" + P), G, z = n.select(f(S)).on(b + F, st).on(_ + F, ot), V = Kt(S), lt = d(I, P);
            r ? (G = r.apply(x, arguments), G = [G.x - lt[0], G.y - lt[1]]) : G = [0, 0], Y({
              type: "dragstart"
            });
            function st() {
              var nt = d(I, P), kt, Ct;
              nt && (kt = nt[0] - lt[0], Ct = nt[1] - lt[1], M |= kt | Ct, lt = nt, Y({
                type: "drag",
                x: nt[0] + G[0],
                y: nt[1] + G[1],
                dx: kt,
                dy: Ct
              }));
            }
            function ot() {
              d(I, P) && (z.on(b + F, null).on(_ + F, null), V(M), Y({
                type: "dragend"
              }));
            }
          };
        }
        return l.origin = function(p) {
          return arguments.length ? (r = p, l) : r;
        }, n.rebind(l, t, "on");
      };
      function hn() {
        return n.event.changedTouches[0].identifier;
      }
      n.touches = function(t, r) {
        return arguments.length < 2 && (r = Me().touches), r ? s(r).map(function(o) {
          var a = un(t, o);
          return a.identifier = o.identifier, a;
        }) : [];
      };
      var Lt = 1e-6, vt = Lt * Lt, xt = Math.PI, Yt = 2 * xt, X = Yt - Lt, at = xt / 2, tt = xt / 180, et = 180 / xt;
      function Bt(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function Wt(t, r, o) {
        return (r[0] - t[0]) * (o[1] - t[1]) - (r[1] - t[1]) * (o[0] - t[0]);
      }
      function Jt(t) {
        return t > 1 ? 0 : t < -1 ? xt : Math.acos(t);
      }
      function me(t) {
        return t > 1 ? at : t < -1 ? -at : Math.asin(t);
      }
      function Pe(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function nn(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function mn(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Ue(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var cn = Math.SQRT2, Dn = 2, Gr = 4;
      n.interpolateZoom = function(t, r) {
        var o = t[0], a = t[1], l = t[2], u = r[0], p = r[1], d = r[2], f = u - o, b = p - a, _ = f * f + b * b, x, S;
        if (_ < vt)
          S = Math.log(d / l) / cn, x = function(G) {
            return [o + G * f, a + G * b, l * Math.exp(cn * G * S)];
          };
        else {
          var I = Math.sqrt(_), Y = (d * d - l * l + Gr * _) / (2 * l * Dn * I), M = (d * d - l * l - Gr * _) / (2 * d * Dn * I), P = Math.log(Math.sqrt(Y * Y + 1) - Y), F = Math.log(Math.sqrt(M * M + 1) - M);
          S = (F - P) / cn, x = function(G) {
            var z = G * S, V = nn(P), lt = l / (Dn * I) * (V * mn(cn * z + P) - Pe(P));
            return [o + lt * f, a + lt * b, l * V / nn(cn * z + P)];
          };
        }
        return x.duration = S * 1e3, x;
      }, n.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, r, o, a, l = [960, 500], u = Kr, p = 250, d = 0, f = "mousedown.zoom", b = "mousemove.zoom", _ = "mouseup.zoom", x, S = "touchstart.zoom", I, Y = Ie(z, "zoomstart", "zoom", "zoomend"), M, P, F, G;
        Nt || (Nt = "onwheel" in c ? (Xr = function() {
          return -n.event.deltaY * (n.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in c ? (Xr = function() {
          return n.event.wheelDelta;
        }, "mousewheel") : (Xr = function() {
          return -n.event.detail;
        }, "MozMousePixelScroll"));
        function z(gt) {
          gt.on(f, qt).on(Nt + ".zoom", St).on("dblclick.zoom", Tt).on(S, ht);
        }
        z.event = function(gt) {
          gt.each(function() {
            var Dt = Y.of(this, arguments), Zt = t;
            ao ? n.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, Ct(Dt);
            }).tween("zoom:zoom", function() {
              var fe = l[0], _e = l[1], Ne = o ? o[0] : fe / 2, Ve = o ? o[1] : _e / 2, Rn = n.interpolateZoom([(Ne - t.x) / t.k, (Ve - t.y) / t.k, fe / t.k], [(Ne - Zt.x) / Zt.k, (Ve - Zt.y) / Zt.k, fe / Zt.k]);
              return function(Fn) {
                var Tn = Rn(Fn), Un = fe / Tn[2];
                this.__chart__ = t = {
                  x: Ne - Tn[0] * Un,
                  y: Ve - Tn[1] * Un,
                  k: Un
                }, Gt(Dt);
              };
            }).each("interrupt.zoom", function() {
              $t(Dt);
            }).each("end.zoom", function() {
              $t(Dt);
            }) : (this.__chart__ = t, Ct(Dt), Gt(Dt), $t(Dt));
          });
        }, z.translate = function(gt) {
          return arguments.length ? (t = {
            x: +gt[0],
            y: +gt[1],
            k: t.k
          }, kt(), z) : [t.x, t.y];
        }, z.scale = function(gt) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, st(+gt), kt(), z) : t.k;
        }, z.scaleExtent = function(gt) {
          return arguments.length ? (u = gt == null ? Kr : [+gt[0], +gt[1]], z) : u;
        }, z.center = function(gt) {
          return arguments.length ? (a = gt && [+gt[0], +gt[1]], z) : a;
        }, z.size = function(gt) {
          return arguments.length ? (l = gt && [+gt[0], +gt[1]], z) : l;
        }, z.duration = function(gt) {
          return arguments.length ? (p = +gt, z) : p;
        }, z.x = function(gt) {
          return arguments.length ? (P = gt, M = gt.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, z) : P;
        }, z.y = function(gt) {
          return arguments.length ? (G = gt, F = gt.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, z) : G;
        };
        function V(gt) {
          return [(gt[0] - t.x) / t.k, (gt[1] - t.y) / t.k];
        }
        function lt(gt) {
          return [gt[0] * t.k + t.x, gt[1] * t.k + t.y];
        }
        function st(gt) {
          t.k = Math.max(u[0], Math.min(u[1], gt));
        }
        function ot(gt, Dt) {
          Dt = lt(Dt), t.x += gt[0] - Dt[0], t.y += gt[1] - Dt[1];
        }
        function nt(gt, Dt, Zt, fe) {
          gt.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, st(Math.pow(2, fe)), ot(o = Dt, Zt), gt = n.select(gt), p > 0 && (gt = gt.transition().duration(p)), gt.call(z.event);
        }
        function kt() {
          P && P.domain(M.range().map(function(gt) {
            return (gt - t.x) / t.k;
          }).map(M.invert)), G && G.domain(F.range().map(function(gt) {
            return (gt - t.y) / t.k;
          }).map(F.invert));
        }
        function Ct(gt) {
          d++ || gt({
            type: "zoomstart"
          });
        }
        function Gt(gt) {
          kt(), gt({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function $t(gt) {
          --d || (gt({
            type: "zoomend"
          }), o = null);
        }
        function qt() {
          var gt = this, Dt = Y.of(gt, arguments), Zt = 0, fe = n.select(m(gt)).on(b, Ve).on(_, Rn), _e = V(n.mouse(gt)), Ne = Kt(gt);
          gi.call(gt), Ct(Dt);
          function Ve() {
            Zt = 1, ot(n.mouse(gt), _e), Gt(Dt);
          }
          function Rn() {
            fe.on(b, null).on(_, null), Ne(Zt), $t(Dt);
          }
        }
        function ht() {
          var gt = this, Dt = Y.of(gt, arguments), Zt = {}, fe = 0, _e, Ne = ".zoom-" + n.event.changedTouches[0].identifier, Ve = "touchmove" + Ne, Rn = "touchend" + Ne, Fn = [], Tn = n.select(gt), Un = Kt(gt);
          Bn(), Ct(Dt), Tn.on(f, null).on(S, Bn);
          function En() {
            var dr = n.touches(gt);
            return _e = t.k, dr.forEach(function(bn) {
              bn.identifier in Zt && (Zt[bn.identifier] = V(bn));
            }), dr;
          }
          function Bn() {
            var dr = n.event.target;
            n.select(dr).on(Ve, so).on(Rn, b0), Fn.push(dr);
            for (var bn = n.event.changedTouches, tr = 0, gr = bn.length; tr < gr; ++tr)
              Zt[bn[tr].identifier] = null;
            var er = En(), Ao = Date.now();
            if (er.length === 1) {
              if (Ao - I < 500) {
                var lo = er[0];
                nt(gt, lo, Zt[lo.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), pe();
              }
              I = Ao;
            } else if (er.length > 1) {
              var lo = er[0], Fr = er[1], vi = lo[0] - Fr[0], xd = lo[1] - Fr[1];
              fe = vi * vi + xd * xd;
            }
          }
          function so() {
            var dr = n.touches(gt), bn, tr, gr, er;
            gi.call(gt);
            for (var Ao = 0, lo = dr.length; Ao < lo; ++Ao, er = null)
              if (gr = dr[Ao], er = Zt[gr.identifier]) {
                if (tr) break;
                bn = gr, tr = er;
              }
            if (er) {
              var Fr = (Fr = gr[0] - bn[0]) * Fr + (Fr = gr[1] - bn[1]) * Fr, vi = fe && Math.sqrt(Fr / fe);
              bn = [(bn[0] + gr[0]) / 2, (bn[1] + gr[1]) / 2], tr = [(tr[0] + er[0]) / 2, (tr[1] + er[1]) / 2], st(vi * _e);
            }
            I = null, ot(bn, tr), Gt(Dt);
          }
          function b0() {
            if (n.event.touches.length) {
              for (var dr = n.event.changedTouches, bn = 0, tr = dr.length; bn < tr; ++bn)
                delete Zt[dr[bn].identifier];
              for (var gr in Zt)
                return void En();
            }
            n.selectAll(Fn).on(Ne, null), Tn.on(f, qt).on(S, ht), Un(), $t(Dt);
          }
        }
        function St() {
          var gt = Y.of(this, arguments);
          x ? clearTimeout(x) : (gi.call(this), r = V(o = a || n.mouse(this)), Ct(gt)), x = setTimeout(function() {
            x = null, $t(gt);
          }, 50), pe(), st(Math.pow(2, Xr() * 2e-3) * t.k), ot(o, r), Gt(gt);
        }
        function Tt() {
          var gt = n.mouse(this), Dt = Math.log(t.k) / Math.LN2;
          nt(this, gt, V(gt), n.event.shiftKey ? Math.ceil(Dt) - 1 : Math.floor(Dt) + 1);
        }
        return n.rebind(z, Y, "on");
      };
      var Kr = [0, 1 / 0], Xr, Nt;
      n.color = Re;
      function Re() {
      }
      Re.prototype.toString = function() {
        return this.rgb() + "";
      }, n.hsl = Ke;
      function Ke(t, r, o) {
        return this instanceof Ke ? (this.h = +t, this.s = +r, void (this.l = +o)) : arguments.length < 2 ? t instanceof Ke ? new Ke(t.h, t.s, t.l) : bu("" + t, yu, Ke) : new Ke(t, r, o);
      }
      var sr = Ke.prototype = new Re();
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
        return this instanceof $n ? (this.h = +t, this.c = +r, void (this.l = +o)) : arguments.length < 2 ? t instanceof $n ? new $n(t.h, t.c, t.l) : t instanceof qe ? mu(t.l, t.a, t.b) : mu((t = _u((t = n.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new $n(t, r, o);
      }
      var an = $n.prototype = new Re();
      an.brighter = function(t) {
        return new $n(this.h, this.c, Math.min(100, this.l + Yn * (arguments.length ? t : 1)));
      }, an.darker = function(t) {
        return new $n(this.h, this.c, Math.max(0, this.l - Yn * (arguments.length ? t : 1)));
      }, an.rgb = function() {
        return Be(this.h, this.c, this.l).rgb();
      };
      function Be(t, r, o) {
        return isNaN(t) && (t = 0), isNaN(r) && (r = 0), new qe(o, Math.cos(t *= tt) * r, Math.sin(t) * r);
      }
      n.lab = qe;
      function qe(t, r, o) {
        return this instanceof qe ? (this.l = +t, this.a = +r, void (this.b = +o)) : arguments.length < 2 ? t instanceof qe ? new qe(t.l, t.a, t.b) : t instanceof $n ? Be(t.h, t.c, t.l) : _u((t = jn(t)).r, t.g, t.b) : new qe(t, r, o);
      }
      var Yn = 18, Go = 0.95047, fr = 1, vo = 1.08883, os = qe.prototype = new Re();
      os.brighter = function(t) {
        return new qe(Math.min(100, this.l + Yn * (arguments.length ? t : 1)), this.a, this.b);
      }, os.darker = function(t) {
        return new qe(Math.max(0, this.l - Yn * (arguments.length ? t : 1)), this.a, this.b);
      }, os.rgb = function() {
        return hu(this.l, this.a, this.b);
      };
      function hu(t, r, o) {
        var a = (t + 16) / 116, l = a + r / 500, u = a - o / 200;
        return l = as(l) * Go, a = as(a) * fr, u = as(u) * vo, new jn(ss(3.2404542 * l - 1.5371385 * a - 0.4985314 * u), ss(-0.969266 * l + 1.8760108 * a + 0.041556 * u), ss(0.0556434 * l - 0.2040259 * a + 1.0572252 * u));
      }
      function mu(t, r, o) {
        return t > 0 ? new $n(Math.atan2(o, r) * et, Math.sqrt(r * r + o * o), t) : new $n(NaN, NaN, t);
      }
      function as(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function is(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function ss(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      n.rgb = jn;
      function jn(t, r, o) {
        return this instanceof jn ? (this.r = ~~t, this.g = ~~r, void (this.b = ~~o)) : arguments.length < 2 ? t instanceof jn ? new jn(t.r, t.g, t.b) : bu("" + t, jn, Mn) : new jn(t, r, o);
      }
      function gu(t) {
        return new jn(t >> 16, t >> 8 & 255, t & 255);
      }
      function Oa(t) {
        return gu(t) + "";
      }
      var Da = jn.prototype = new Re();
      Da.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var r = this.r, o = this.g, a = this.b, l = 30;
        return !r && !o && !a ? new jn(l, l, l) : (r && r < l && (r = l), o && o < l && (o = l), a && a < l && (a = l), new jn(Math.min(255, r / t), Math.min(255, o / t), Math.min(255, a / t)));
      }, Da.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new jn(t * this.r, t * this.g, t * this.b);
      }, Da.hsl = function() {
        return yu(this.r, this.g, this.b);
      }, Da.toString = function() {
        return "#" + wo(this.r) + wo(this.g) + wo(this.b);
      };
      function wo(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function bu(t, r, o) {
        var a = 0, l = 0, u = 0, p, d, f;
        if (p = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), p)
          switch (d = p[2].split(","), p[1]) {
            case "hsl":
              return o(parseFloat(d[0]), parseFloat(d[1]) / 100, parseFloat(d[2]) / 100);
            case "rgb":
              return r(us(d[0]), us(d[1]), us(d[2]));
          }
        return (f = Ma.get(t)) ? r(f.r, f.g, f.b) : (t != null && t.charAt(0) === "#" && !isNaN(f = parseInt(t.slice(1), 16)) && (t.length === 4 ? (a = (f & 3840) >> 4, a = a >> 4 | a, l = f & 240, l = l >> 4 | l, u = f & 15, u = u << 4 | u) : t.length === 7 && (a = (f & 16711680) >> 16, l = (f & 65280) >> 8, u = f & 255)), r(a, l, u));
      }
      function yu(t, r, o) {
        var a = Math.min(t /= 255, r /= 255, o /= 255), l = Math.max(t, r, o), u = l - a, p, d, f = (l + a) / 2;
        return u ? (d = f < 0.5 ? u / (l + a) : u / (2 - l - a), t == l ? p = (r - o) / u + (r < o ? 6 : 0) : r == l ? p = (o - t) / u + 2 : p = (t - r) / u + 4, p *= 60) : (p = NaN, d = f > 0 && f < 1 ? 0 : p), new Ke(p, d, f);
      }
      function _u(t, r, o) {
        t = ls(t), r = ls(r), o = ls(o);
        var a = is((0.4124564 * t + 0.3575761 * r + 0.1804375 * o) / Go), l = is((0.2126729 * t + 0.7151522 * r + 0.072175 * o) / fr), u = is((0.0193339 * t + 0.119192 * r + 0.9503041 * o) / vo);
        return qe(116 * l - 16, 500 * (a - l), 200 * (l - u));
      }
      function ls(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function us(t) {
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
        Ma.set(t, gu(r));
      });
      function je(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      n.functor = je, n.xhr = cs(yt);
      function cs(t) {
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
          var _ = d.status, x;
          if (!_ && Th(d) || _ >= 200 && _ < 300 || _ === 304) {
            try {
              x = o.call(l, d);
            } catch (S) {
              u.error.call(l, S);
              return;
            }
            u.load.call(l, x);
          } else
            u.error.call(l, d);
        }
        return d.onprogress = function(_) {
          var x = n.event;
          n.event = _;
          try {
            u.progress.call(l, d);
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
        }), l.send = function(_, x, S) {
          if (arguments.length === 2 && typeof x == "function" && (S = x, x = null), d.open(_, t, !0), r != null && !("accept" in p) && (p.accept = r + ",*/*"), d.setRequestHeader) for (var I in p) d.setRequestHeader(I, p[I]);
          return r != null && d.overrideMimeType && d.overrideMimeType(r), f != null && (d.responseType = f), S != null && l.on("error", S).on("load", function(Y) {
            S(null, Y);
          }), u.beforesend.call(l, d), d.send(x ?? null), l;
        }, l.abort = function() {
          return d.abort(), l;
        }, n.rebind(l, u, "on"), a == null ? l : l.get(Rh(a));
      }
      function Rh(t) {
        return t.length === 1 ? function(r, o) {
          t(r == null ? o : null);
        } : t;
      }
      function Th(t) {
        var r = t.responseType;
        return r && r !== "text" ? t.response : t.responseText;
      }
      n.dsv = function(t, r) {
        var o = new RegExp('["' + t + `
]`), a = t.charCodeAt(0);
        function l(b, _, x) {
          arguments.length < 3 && (x = _, _ = null);
          var S = Ra(b, r, _ == null ? u : p(_), x);
          return S.row = function(I) {
            return arguments.length ? S.response((_ = I) == null ? u : p(I)) : _;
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
          var x;
          return l.parseRows(b, function(S, I) {
            if (x) return x(S, I - 1);
            var Y = new Function("d", "return {" + S.map(function(M, P) {
              return JSON.stringify(M) + ": d[" + P + "]";
            }).join(",") + "}");
            x = _ ? function(M, P) {
              return _(Y(M), P);
            } : Y;
          });
        }, l.parseRows = function(b, _) {
          var x = {}, S = {}, I = [], Y = b.length, M = 0, P = 0, F, G;
          function z() {
            if (M >= Y) return S;
            if (G) return G = !1, x;
            var lt = M;
            if (b.charCodeAt(lt) === 34) {
              for (var st = lt; st++ < Y; )
                if (b.charCodeAt(st) === 34) {
                  if (b.charCodeAt(st + 1) !== 34) break;
                  ++st;
                }
              M = st + 2;
              var ot = b.charCodeAt(st + 1);
              return ot === 13 ? (G = !0, b.charCodeAt(st + 2) === 10 && ++M) : ot === 10 && (G = !0), b.slice(lt + 1, st).replace(/""/g, '"');
            }
            for (; M < Y; ) {
              var ot = b.charCodeAt(M++), nt = 1;
              if (ot === 10) G = !0;
              else if (ot === 13)
                G = !0, b.charCodeAt(M) === 10 && (++M, ++nt);
              else if (ot !== a) continue;
              return b.slice(lt, M - nt);
            }
            return b.slice(lt);
          }
          for (; (F = z()) !== S; ) {
            for (var V = []; F !== x && F !== S; )
              V.push(F), F = z();
            _ && (V = _(V, P++)) == null || I.push(V);
          }
          return I;
        }, l.format = function(b) {
          if (Array.isArray(b[0])) return l.formatRows(b);
          var _ = new ge(), x = [];
          return b.forEach(function(S) {
            for (var I in S)
              _.has(I) || x.push(_.add(I));
          }), [x.map(f).join(t)].concat(b.map(function(S) {
            return x.map(function(I) {
              return f(S[I]);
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
      var Ta, Pa, La, Aa, vu = this[Xt(this, "requestAnimationFrame")] || function(t) {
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
        return Pa ? Pa.n = u : Ta = u, Pa = u, La || (Aa = clearTimeout(Aa), La = 1, vu(ds)), u;
      }
      function ds() {
        var t = wu(), r = xu() - t;
        r > 24 ? (isFinite(r) && (clearTimeout(Aa), Aa = setTimeout(ds, r)), La = 0) : (La = 1, vu(ds));
      }
      n.timer.flush = function() {
        wu(), xu();
      };
      function wu() {
        for (var t = Date.now(), r = Ta; r; )
          t >= r.t && r.c(t - r.t) && (r.c = null), r = r.n;
        return t;
      }
      function xu() {
        for (var t, r = Ta, o = 1 / 0; r; )
          r.c ? (r.t < o && (o = r.t), r = (t = r).n) : r = t ? t.n = r.n : Ta = r.n;
        return Pa = t, o;
      }
      function ps(t, r) {
        return r - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      n.round = function(t, r) {
        return r ? Math.round(t * (r = Math.pow(10, r))) / r : Math.round(t);
      };
      var Ph = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Lh);
      n.formatPrefix = function(t, r) {
        var o = 0;
        return (t = +t) && (t < 0 && (t *= -1), r && (t = n.round(t, ps(t, r))), o = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), o = Math.max(-24, Math.min(24, Math.floor((o - 1) / 3) * 3))), Ph[8 + o / 3];
      };
      function Lh(t, r) {
        var o = Math.pow(10, O(8 - r) * 3);
        return {
          scale: r > 8 ? function(a) {
            return a / o;
          } : function(a) {
            return a * o;
          },
          symbol: t
        };
      }
      function Ah(t) {
        var r = t.decimal, o = t.thousands, a = t.grouping, l = t.currency, u = a && o ? function(p, d) {
          for (var f = p.length, b = [], _ = 0, x = a[0], S = 0; f > 0 && x > 0 && (S + x + 1 > d && (x = Math.max(1, d - S)), b.push(p.substring(f -= x, f + x)), !((S += x + 1) > d)); )
            x = a[_ = (_ + 1) % a.length];
          return b.reverse().join(o);
        } : yt;
        return function(p) {
          var d = ku.exec(p), f = d[1] || " ", b = d[2] || ">", _ = d[3] || "-", x = d[4] || "", S = d[5], I = +d[6], Y = d[7], M = d[8], P = d[9], F = 1, G = "", z = "", V = !1, lt = !0;
          switch (M && (M = +M.substring(1)), (S || f === "0" && b === "=") && (S = f = "0", b = "="), P) {
            case "n":
              Y = !0, P = "g";
              break;
            case "%":
              F = 100, z = "%", P = "f";
              break;
            case "p":
              F = 100, z = "%", P = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              x === "#" && (G = "0" + P.toLowerCase());
            case "c":
              lt = !1;
            case "d":
              V = !0, M = 0;
              break;
            case "s":
              F = -1, P = "r";
              break;
          }
          x === "$" && (G = l[0], z = l[1]), P == "r" && !M && (P = "g"), M != null && (P == "g" ? M = Math.max(1, Math.min(21, M)) : (P == "e" || P == "f") && (M = Math.max(0, Math.min(20, M)))), P = Nh.get(P) || $h;
          var st = S && Y;
          return function(ot) {
            var nt = z;
            if (V && ot % 1) return "";
            var kt = ot < 0 || ot === 0 && 1 / ot < 0 ? (ot = -ot, "-") : _ === "-" ? "" : _;
            if (F < 0) {
              var Ct = n.formatPrefix(ot, M);
              ot = Ct.scale(ot), nt = Ct.symbol + z;
            } else
              ot *= F;
            ot = P(ot, M);
            var Gt = ot.lastIndexOf("."), $t, qt;
            if (Gt < 0) {
              var ht = lt ? ot.lastIndexOf("e") : -1;
              ht < 0 ? ($t = ot, qt = "") : ($t = ot.substring(0, ht), qt = ot.substring(ht));
            } else
              $t = ot.substring(0, Gt), qt = r + ot.substring(Gt + 1);
            !S && Y && ($t = u($t, 1 / 0));
            var St = G.length + $t.length + qt.length + (st ? 0 : kt.length), Tt = St < I ? new Array(St = I - St + 1).join(f) : "";
            return st && ($t = u(Tt + $t, Tt.length ? I - qt.length : 1 / 0)), kt += G, ot = $t + qt, (b === "<" ? kt + ot + Tt : b === ">" ? Tt + kt + ot : b === "^" ? Tt.substring(0, St >>= 1) + kt + ot + Tt.substring(St) : kt + (st ? ot : Tt + ot)) + nt;
          };
        };
      }
      var ku = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Nh = n.map({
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
          return (t = n.round(t, ps(t, r))).toFixed(Math.max(0, Math.min(20, ps(t * (1 + 1e-15), r))));
        }
      });
      function $h(t) {
        return t + "";
      }
      var ee = n.time = {}, kn = Date;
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
      function Qr(t, r, o) {
        function a(b) {
          var _ = t(b), x = u(_, 1);
          return b - _ < x - b ? _ : x;
        }
        function l(b) {
          return r(b = t(new kn(b - 1)), 1), b;
        }
        function u(b, _) {
          return r(b = new kn(+b), _), b;
        }
        function p(b, _, x) {
          var S = l(b), I = [];
          if (x > 1)
            for (; S < _; )
              o(S) % x || I.push(/* @__PURE__ */ new Date(+S)), r(S, 1);
          else
            for (; S < _; ) I.push(/* @__PURE__ */ new Date(+S)), r(S, 1);
          return I;
        }
        function d(b, _, x) {
          try {
            kn = xr;
            var S = new xr();
            return S._ = b, p(S, _, x);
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
      ee.year = Qr(function(t) {
        return t = ee.day(t), t.setMonth(0, 1), t;
      }, function(t, r) {
        t.setFullYear(t.getFullYear() + r);
      }, function(t) {
        return t.getFullYear();
      }), ee.years = ee.year.range, ee.years.utc = ee.year.utc.range, ee.day = Qr(function(t) {
        var r = new kn(2e3, 0);
        return r.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), r;
      }, function(t, r) {
        t.setDate(t.getDate() + r);
      }, function(t) {
        return t.getDate() - 1;
      }), ee.days = ee.day.range, ee.days.utc = ee.day.utc.range, ee.dayOfYear = function(t) {
        var r = ee.year(t);
        return Math.floor((t - r - (t.getTimezoneOffset() - r.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, r) {
        r = 7 - r;
        var o = ee[t] = Qr(function(a) {
          return (a = ee.day(a)).setDate(a.getDate() - (a.getDay() + r) % 7), a;
        }, function(a, l) {
          a.setDate(a.getDate() + Math.floor(l) * 7);
        }, function(a) {
          var l = ee.year(a).getDay();
          return Math.floor((ee.dayOfYear(a) + (l + r) % 7) / 7) - (l !== r);
        });
        ee[t + "s"] = o.range, ee[t + "s"].utc = o.utc.range, ee[t + "OfYear"] = function(a) {
          var l = ee.year(a).getDay();
          return Math.floor((ee.dayOfYear(a) + (l + r) % 7) / 7);
        };
      }), ee.week = ee.sunday, ee.weeks = ee.sunday.range, ee.weeks.utc = ee.sunday.utc.range, ee.weekOfYear = ee.sundayOfYear;
      function Ih(t) {
        var r = t.dateTime, o = t.date, a = t.time, l = t.periods, u = t.days, p = t.shortDays, d = t.months, f = t.shortMonths;
        function b(ht) {
          var St = ht.length;
          function Tt(gt) {
            for (var Dt = [], Zt = -1, fe = 0, _e, Ne, Ve; ++Zt < St; )
              ht.charCodeAt(Zt) === 37 && (Dt.push(ht.slice(fe, Zt)), (Ne = Eu[_e = ht.charAt(++Zt)]) != null && (_e = ht.charAt(++Zt)), (Ve = V[_e]) && (_e = Ve(gt, Ne ?? (_e === "e" ? " " : "0"))), Dt.push(_e), fe = Zt + 1);
            return Dt.push(ht.slice(fe, Zt)), Dt.join("");
          }
          return Tt.parse = function(gt) {
            var Dt = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, Zt = _(Dt, ht, gt, 0);
            if (Zt != gt.length) return null;
            "p" in Dt && (Dt.H = Dt.H % 12 + Dt.p * 12);
            var fe = Dt.Z != null && kn !== xr, _e = new (fe ? xr : kn)();
            return "j" in Dt ? _e.setFullYear(Dt.y, 0, Dt.j) : "W" in Dt || "U" in Dt ? ("w" in Dt || (Dt.w = "W" in Dt ? 1 : 0), _e.setFullYear(Dt.y, 0, 1), _e.setFullYear(Dt.y, 0, "W" in Dt ? (Dt.w + 6) % 7 + Dt.W * 7 - (_e.getDay() + 5) % 7 : Dt.w + Dt.U * 7 - (_e.getDay() + 6) % 7)) : _e.setFullYear(Dt.y, Dt.m, Dt.d), _e.setHours(Dt.H + (Dt.Z / 100 | 0), Dt.M + Dt.Z % 100, Dt.S, Dt.L), fe ? _e._ : _e;
          }, Tt.toString = function() {
            return ht;
          }, Tt;
        }
        function _(ht, St, Tt, gt) {
          for (var Dt, Zt, fe, _e = 0, Ne = St.length, Ve = Tt.length; _e < Ne; ) {
            if (gt >= Ve) return -1;
            if (Dt = St.charCodeAt(_e++), Dt === 37) {
              if (fe = St.charAt(_e++), Zt = lt[fe in Eu ? St.charAt(_e++) : fe], !Zt || (gt = Zt(ht, Tt, gt)) < 0) return -1;
            } else if (Dt != Tt.charCodeAt(gt++))
              return -1;
          }
          return gt;
        }
        b.utc = function(ht) {
          var St = b(ht);
          function Tt(gt) {
            try {
              kn = xr;
              var Dt = new kn();
              return Dt._ = gt, St(Dt);
            } finally {
              kn = Date;
            }
          }
          return Tt.parse = function(gt) {
            try {
              kn = xr;
              var Dt = St.parse(gt);
              return Dt && Dt._;
            } finally {
              kn = Date;
            }
          }, Tt.toString = St.toString, Tt;
        }, b.multi = b.utc.multi = Jh;
        var x = n.map(), S = Ia(u), I = Fa(u), Y = Ia(p), M = Fa(p), P = Ia(d), F = Fa(d), G = Ia(f), z = Fa(f);
        l.forEach(function(ht, St) {
          x.set(ht.toLowerCase(), St);
        });
        var V = {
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
          d: function(ht, St) {
            return In(ht.getDate(), St, 2);
          },
          e: function(ht, St) {
            return In(ht.getDate(), St, 2);
          },
          H: function(ht, St) {
            return In(ht.getHours(), St, 2);
          },
          I: function(ht, St) {
            return In(ht.getHours() % 12 || 12, St, 2);
          },
          j: function(ht, St) {
            return In(1 + ee.dayOfYear(ht), St, 3);
          },
          L: function(ht, St) {
            return In(ht.getMilliseconds(), St, 3);
          },
          m: function(ht, St) {
            return In(ht.getMonth() + 1, St, 2);
          },
          M: function(ht, St) {
            return In(ht.getMinutes(), St, 2);
          },
          p: function(ht) {
            return l[+(ht.getHours() >= 12)];
          },
          S: function(ht, St) {
            return In(ht.getSeconds(), St, 2);
          },
          U: function(ht, St) {
            return In(ee.sundayOfYear(ht), St, 2);
          },
          w: function(ht) {
            return ht.getDay();
          },
          W: function(ht, St) {
            return In(ee.mondayOfYear(ht), St, 2);
          },
          x: b(o),
          X: b(a),
          y: function(ht, St) {
            return In(ht.getFullYear() % 100, St, 2);
          },
          Y: function(ht, St) {
            return In(ht.getFullYear() % 1e4, St, 4);
          },
          Z: Xh,
          "%": function() {
            return "%";
          }
        }, lt = {
          a: st,
          A: ot,
          b: nt,
          B: kt,
          c: Ct,
          d: Cu,
          e: Cu,
          H: Ou,
          I: Ou,
          j: Wh,
          L: Kh,
          m: Hh,
          M: Yh,
          p: qt,
          S: Gh,
          U: qh,
          w: Fh,
          W: zh,
          x: Gt,
          X: $t,
          y: Uh,
          Y: jh,
          Z: Bh,
          "%": Qh
        };
        function st(ht, St, Tt) {
          Y.lastIndex = 0;
          var gt = Y.exec(St.slice(Tt));
          return gt ? (ht.w = M.get(gt[0].toLowerCase()), Tt + gt[0].length) : -1;
        }
        function ot(ht, St, Tt) {
          S.lastIndex = 0;
          var gt = S.exec(St.slice(Tt));
          return gt ? (ht.w = I.get(gt[0].toLowerCase()), Tt + gt[0].length) : -1;
        }
        function nt(ht, St, Tt) {
          G.lastIndex = 0;
          var gt = G.exec(St.slice(Tt));
          return gt ? (ht.m = z.get(gt[0].toLowerCase()), Tt + gt[0].length) : -1;
        }
        function kt(ht, St, Tt) {
          P.lastIndex = 0;
          var gt = P.exec(St.slice(Tt));
          return gt ? (ht.m = F.get(gt[0].toLowerCase()), Tt + gt[0].length) : -1;
        }
        function Ct(ht, St, Tt) {
          return _(ht, V.c.toString(), St, Tt);
        }
        function Gt(ht, St, Tt) {
          return _(ht, V.x.toString(), St, Tt);
        }
        function $t(ht, St, Tt) {
          return _(ht, V.X.toString(), St, Tt);
        }
        function qt(ht, St, Tt) {
          var gt = x.get(St.slice(Tt, Tt += 2).toLowerCase());
          return gt == null ? -1 : (ht.p = gt, Tt);
        }
        return b;
      }
      var Eu = {
        "-": "",
        _: " ",
        0: "0"
      }, Je = /^\s*\d+/, Su = /^%/;
      function In(t, r, o) {
        var a = t < 0 ? "-" : "", l = (a ? -t : t) + "", u = l.length;
        return a + (u < o ? new Array(o - u + 1).join(r) + l : l);
      }
      function Ia(t) {
        return new RegExp("^(?:" + t.map(n.requote).join("|") + ")", "i");
      }
      function Fa(t) {
        for (var r = new ut(), o = -1, a = t.length; ++o < a; ) r.set(t[o].toLowerCase(), o);
        return r;
      }
      function Fh(t, r, o) {
        Je.lastIndex = 0;
        var a = Je.exec(r.slice(o, o + 1));
        return a ? (t.w = +a[0], o + a[0].length) : -1;
      }
      function qh(t, r, o) {
        Je.lastIndex = 0;
        var a = Je.exec(r.slice(o));
        return a ? (t.U = +a[0], o + a[0].length) : -1;
      }
      function zh(t, r, o) {
        Je.lastIndex = 0;
        var a = Je.exec(r.slice(o));
        return a ? (t.W = +a[0], o + a[0].length) : -1;
      }
      function jh(t, r, o) {
        Je.lastIndex = 0;
        var a = Je.exec(r.slice(o, o + 4));
        return a ? (t.y = +a[0], o + a[0].length) : -1;
      }
      function Uh(t, r, o) {
        Je.lastIndex = 0;
        var a = Je.exec(r.slice(o, o + 2));
        return a ? (t.y = Vh(+a[0]), o + a[0].length) : -1;
      }
      function Bh(t, r, o) {
        return /^[+-]\d{4}$/.test(r = r.slice(o, o + 5)) ? (t.Z = -r, o + 5) : -1;
      }
      function Vh(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Hh(t, r, o) {
        Je.lastIndex = 0;
        var a = Je.exec(r.slice(o, o + 2));
        return a ? (t.m = a[0] - 1, o + a[0].length) : -1;
      }
      function Cu(t, r, o) {
        Je.lastIndex = 0;
        var a = Je.exec(r.slice(o, o + 2));
        return a ? (t.d = +a[0], o + a[0].length) : -1;
      }
      function Wh(t, r, o) {
        Je.lastIndex = 0;
        var a = Je.exec(r.slice(o, o + 3));
        return a ? (t.j = +a[0], o + a[0].length) : -1;
      }
      function Ou(t, r, o) {
        Je.lastIndex = 0;
        var a = Je.exec(r.slice(o, o + 2));
        return a ? (t.H = +a[0], o + a[0].length) : -1;
      }
      function Yh(t, r, o) {
        Je.lastIndex = 0;
        var a = Je.exec(r.slice(o, o + 2));
        return a ? (t.M = +a[0], o + a[0].length) : -1;
      }
      function Gh(t, r, o) {
        Je.lastIndex = 0;
        var a = Je.exec(r.slice(o, o + 2));
        return a ? (t.S = +a[0], o + a[0].length) : -1;
      }
      function Kh(t, r, o) {
        Je.lastIndex = 0;
        var a = Je.exec(r.slice(o, o + 3));
        return a ? (t.L = +a[0], o + a[0].length) : -1;
      }
      function Xh(t) {
        var r = t.getTimezoneOffset(), o = r > 0 ? "-" : "+", a = O(r) / 60 | 0, l = O(r) % 60;
        return o + In(a, "0", 2) + In(l, "0", 2);
      }
      function Qh(t, r, o) {
        Su.lastIndex = 0;
        var a = Su.exec(r.slice(o, o + 1));
        return a ? o + a[0].length : -1;
      }
      function Jh(t) {
        for (var r = t.length, o = -1; ++o < r; ) t[o][0] = this(t[o][0]);
        return function(a) {
          for (var l = 0, u = t[l]; !u[1](a); ) u = t[++l];
          return u[0](a);
        };
      }
      n.locale = function(t) {
        return {
          numberFormat: Ah(t),
          timeFormat: Ih(t)
        };
      };
      var Du = n.locale({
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
      n.format = Du.numberFormat, n.geo = {};
      function fs() {
      }
      fs.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          Mu(t, this.t, qa), Mu(qa.s, this.s, this), this.s ? this.t += qa.t : this.s = qa.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var qa = new fs();
      function Mu(t, r, o) {
        var a = o.s = t + r, l = a - t, u = a - l;
        o.t = t - u + (r - l);
      }
      n.geo.stream = function(t, r) {
        t && Ru.hasOwnProperty(t.type) ? Ru[t.type](t, r) : za(t, r);
      };
      function za(t, r) {
        t && Tu.hasOwnProperty(t.type) && Tu[t.type](t, r);
      }
      var Ru = {
        Feature: function(t, r) {
          za(t.geometry, r);
        },
        FeatureCollection: function(t, r) {
          for (var o = t.features, a = -1, l = o.length; ++a < l; ) za(o[a].geometry, r);
        }
      }, Tu = {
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
          hs(t.coordinates, r, 0);
        },
        MultiLineString: function(t, r) {
          for (var o = t.coordinates, a = -1, l = o.length; ++a < l; ) hs(o[a], r, 0);
        },
        Polygon: function(t, r) {
          Pu(t.coordinates, r);
        },
        MultiPolygon: function(t, r) {
          for (var o = t.coordinates, a = -1, l = o.length; ++a < l; ) Pu(o[a], r);
        },
        GeometryCollection: function(t, r) {
          for (var o = t.geometries, a = -1, l = o.length; ++a < l; ) za(o[a], r);
        }
      };
      function hs(t, r, o) {
        var a = -1, l = t.length - o, u;
        for (r.lineStart(); ++a < l; ) u = t[a], r.point(u[0], u[1], u[2]);
        r.lineEnd();
      }
      function Pu(t, r) {
        var o = -1, a = t.length;
        for (r.polygonStart(); ++o < a; ) hs(t[o], r, 1);
        r.polygonEnd();
      }
      n.geo.area = function(t) {
        return ja = 0, n.geo.stream(t, Gn), ja;
      };
      var ja, Jr = new fs(), Gn = {
        sphere: function() {
          ja += 4 * xt;
        },
        point: Et,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: function() {
          Jr.reset(), Gn.lineStart = Zh;
        },
        polygonEnd: function() {
          var t = 2 * Jr;
          ja += t < 0 ? 4 * xt + t : t, Gn.lineStart = Gn.lineEnd = Gn.point = Et;
        }
      };
      function Zh() {
        var t, r, o, a, l;
        Gn.point = function(p, d) {
          Gn.point = u, o = (t = p) * tt, a = Math.cos(d = (r = d) * tt / 2 + xt / 4), l = Math.sin(d);
        };
        function u(p, d) {
          p *= tt, d = d * tt / 2 + xt / 4;
          var f = p - o, b = f >= 0 ? 1 : -1, _ = b * f, x = Math.cos(d), S = Math.sin(d), I = l * S, Y = a * x + I * Math.cos(_), M = I * b * Math.sin(_);
          Jr.add(Math.atan2(M, Y)), o = p, a = x, l = S;
        }
        Gn.lineEnd = function() {
          u(t, r);
        };
      }
      function Zr(t) {
        var r = t[0], o = t[1], a = Math.cos(o);
        return [a * Math.cos(r), a * Math.sin(r), Math.sin(o)];
      }
      function Ua(t, r) {
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2];
      }
      function xo(t, r) {
        return [t[1] * r[2] - t[2] * r[1], t[2] * r[0] - t[0] * r[2], t[0] * r[1] - t[1] * r[0]];
      }
      function ms(t, r) {
        t[0] += r[0], t[1] += r[1], t[2] += r[2];
      }
      function Ba(t, r) {
        return [t[0] * r, t[1] * r, t[2] * r];
      }
      function Va(t) {
        var r = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= r, t[1] /= r, t[2] /= r;
      }
      function Ha(t) {
        return [Math.atan2(t[1], t[0]), me(t[2])];
      }
      function Wa(t, r) {
        return O(t[0] - r[0]) < Lt && O(t[1] - r[1]) < Lt;
      }
      n.geo.bounds = /* @__PURE__ */ (function() {
        var t, r, o, a, l, u, p, d, f, b, _, x = {
          point: S,
          lineStart: Y,
          lineEnd: M,
          polygonStart: function() {
            x.point = P, x.lineStart = F, x.lineEnd = G, f = 0, Gn.polygonStart();
          },
          polygonEnd: function() {
            Gn.polygonEnd(), x.point = S, x.lineStart = Y, x.lineEnd = M, Jr < 0 ? (t = -(o = 180), r = -(a = 90)) : f > Lt ? a = 90 : f < -Lt && (r = -90), _[0] = t, _[1] = o;
          }
        };
        function S(st, ot) {
          b.push(_ = [t = st, o = st]), ot < r && (r = ot), ot > a && (a = ot);
        }
        function I(st, ot) {
          var nt = Zr([st * tt, ot * tt]);
          if (d) {
            var kt = xo(d, nt), Ct = [kt[1], -kt[0], 0], Gt = xo(Ct, kt);
            Va(Gt), Gt = Ha(Gt);
            var $t = st - l, qt = $t > 0 ? 1 : -1, ht = Gt[0] * et * qt, St = O($t) > 180;
            if (St ^ (qt * l < ht && ht < qt * st)) {
              var Tt = Gt[1] * et;
              Tt > a && (a = Tt);
            } else if (ht = (ht + 360) % 360 - 180, St ^ (qt * l < ht && ht < qt * st)) {
              var Tt = -Gt[1] * et;
              Tt < r && (r = Tt);
            } else
              ot < r && (r = ot), ot > a && (a = ot);
            St ? st < l ? z(t, st) > z(t, o) && (o = st) : z(st, o) > z(t, o) && (t = st) : o >= t ? (st < t && (t = st), st > o && (o = st)) : st > l ? z(t, st) > z(t, o) && (o = st) : z(st, o) > z(t, o) && (t = st);
          } else
            S(st, ot);
          d = nt, l = st;
        }
        function Y() {
          x.point = I;
        }
        function M() {
          _[0] = t, _[1] = o, x.point = S, d = null;
        }
        function P(st, ot) {
          if (d) {
            var nt = st - l;
            f += O(nt) > 180 ? nt + (nt > 0 ? 360 : -360) : nt;
          } else u = st, p = ot;
          Gn.point(st, ot), I(st, ot);
        }
        function F() {
          Gn.lineStart();
        }
        function G() {
          P(u, p), Gn.lineEnd(), O(f) > Lt && (t = -(o = 180)), _[0] = t, _[1] = o, d = null;
        }
        function z(st, ot) {
          return (ot -= st) < 0 ? ot + 360 : ot;
        }
        function V(st, ot) {
          return st[0] - ot[0];
        }
        function lt(st, ot) {
          return ot[0] <= ot[1] ? ot[0] <= st && st <= ot[1] : st < ot[0] || ot[1] < st;
        }
        return function(st) {
          a = o = -(t = r = 1 / 0), b = [], n.geo.stream(st, x);
          var ot = b.length;
          if (ot) {
            b.sort(V);
            for (var nt = 1, kt = b[0], Ct, Gt = [kt]; nt < ot; ++nt)
              Ct = b[nt], lt(Ct[0], kt) || lt(Ct[1], kt) ? (z(kt[0], Ct[1]) > z(kt[0], kt[1]) && (kt[1] = Ct[1]), z(Ct[0], kt[1]) > z(kt[0], kt[1]) && (kt[0] = Ct[0])) : Gt.push(kt = Ct);
            for (var $t = -1 / 0, qt, ot = Gt.length - 1, nt = 0, kt = Gt[ot], Ct; nt <= ot; kt = Ct, ++nt)
              Ct = Gt[nt], (qt = z(kt[1], Ct[0])) > $t && ($t = qt, t = Ct[0], o = kt[1]);
          }
          return b = _ = null, t === 1 / 0 || r === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, r], [o, a]];
        };
      })(), n.geo.centroid = function(t) {
        Ko = Ya = to = eo = Er = Pr = Lr = hr = ko = Eo = Ar = 0, n.geo.stream(t, lr);
        var r = ko, o = Eo, a = Ar, l = r * r + o * o + a * a;
        return l < vt && (r = Pr, o = Lr, a = hr, Ya < Lt && (r = to, o = eo, a = Er), l = r * r + o * o + a * a, l < vt) ? [NaN, NaN] : [Math.atan2(o, r) * et, me(a / Math.sqrt(l)) * et];
      };
      var Ko, Ya, to, eo, Er, Pr, Lr, hr, ko, Eo, Ar, lr = {
        sphere: Et,
        point: gs,
        lineStart: Lu,
        lineEnd: Au,
        polygonStart: function() {
          lr.lineStart = tm;
        },
        polygonEnd: function() {
          lr.lineStart = Lu;
        }
      };
      function gs(t, r) {
        t *= tt;
        var o = Math.cos(r *= tt);
        Xo(o * Math.cos(t), o * Math.sin(t), Math.sin(r));
      }
      function Xo(t, r, o) {
        ++Ko, to += (t - to) / Ko, eo += (r - eo) / Ko, Er += (o - Er) / Ko;
      }
      function Lu() {
        var t, r, o;
        lr.point = function(l, u) {
          l *= tt;
          var p = Math.cos(u *= tt);
          t = p * Math.cos(l), r = p * Math.sin(l), o = Math.sin(u), lr.point = a, Xo(t, r, o);
        };
        function a(l, u) {
          l *= tt;
          var p = Math.cos(u *= tt), d = p * Math.cos(l), f = p * Math.sin(l), b = Math.sin(u), _ = Math.atan2(Math.sqrt((_ = r * b - o * f) * _ + (_ = o * d - t * b) * _ + (_ = t * f - r * d) * _), t * d + r * f + o * b);
          Ya += _, Pr += _ * (t + (t = d)), Lr += _ * (r + (r = f)), hr += _ * (o + (o = b)), Xo(t, r, o);
        }
      }
      function Au() {
        lr.point = gs;
      }
      function tm() {
        var t, r, o, a, l;
        lr.point = function(p, d) {
          t = p, r = d, lr.point = u, p *= tt;
          var f = Math.cos(d *= tt);
          o = f * Math.cos(p), a = f * Math.sin(p), l = Math.sin(d), Xo(o, a, l);
        }, lr.lineEnd = function() {
          u(t, r), lr.lineEnd = Au, lr.point = gs;
        };
        function u(p, d) {
          p *= tt;
          var f = Math.cos(d *= tt), b = f * Math.cos(p), _ = f * Math.sin(p), x = Math.sin(d), S = a * x - l * _, I = l * b - o * x, Y = o * _ - a * b, M = Math.sqrt(S * S + I * I + Y * Y), P = o * b + a * _ + l * x, F = M && -Jt(P) / M, G = Math.atan2(M, P);
          ko += F * S, Eo += F * I, Ar += F * Y, Ya += G, Pr += G * (o + (o = b)), Lr += G * (a + (a = _)), hr += G * (l + (l = x)), Xo(o, a, l);
        }
      }
      function Nu(t, r) {
        function o(a, l) {
          return a = t(a, l), r(a[0], a[1]);
        }
        return t.invert && r.invert && (o.invert = function(a, l) {
          return a = r.invert(a, l), a && t.invert(a[0], a[1]);
        }), o;
      }
      function Qo() {
        return !0;
      }
      function $u(t, r, o, a, l) {
        var u = [], p = [];
        if (t.forEach(function(M) {
          if (!((P = M.length - 1) <= 0)) {
            var P, F = M[0], G = M[P];
            if (Wa(F, G)) {
              l.lineStart();
              for (var z = 0; z < P; ++z) l.point((F = M[z])[0], F[1]);
              l.lineEnd();
              return;
            }
            var V = new Ga(F, M, null, !0), lt = new Ga(F, null, V, !1);
            V.o = lt, u.push(V), p.push(lt), V = new Ga(G, M, null, !1), lt = new Ga(G, null, V, !0), V.o = lt, u.push(V), p.push(lt);
          }
        }), p.sort(r), Iu(u), Iu(p), !!u.length) {
          for (var d = 0, f = o, b = p.length; d < b; ++d)
            p[d].e = f = !f;
          for (var _ = u[0], x, S; ; ) {
            for (var I = _, Y = !0; I.v; ) if ((I = I.n) === _) return;
            x = I.z, l.lineStart();
            do {
              if (I.v = I.o.v = !0, I.e) {
                if (Y)
                  for (var d = 0, b = x.length; d < b; ++d) l.point((S = x[d])[0], S[1]);
                else
                  a(I.x, I.n.x, 1, l);
                I = I.n;
              } else {
                if (Y) {
                  x = I.p.z;
                  for (var d = x.length - 1; d >= 0; --d) l.point((S = x[d])[0], S[1]);
                } else
                  a(I.x, I.p.x, -1, l);
                I = I.p;
              }
              I = I.o, x = I.z, Y = !Y;
            } while (!I.v);
            l.lineEnd();
          }
        }
      }
      function Iu(t) {
        if (r = t.length) {
          for (var r, o = 0, a = t[0], l; ++o < r; )
            a.n = l = t[o], l.p = a, a = l;
          a.n = l = t[0], l.p = a;
        }
      }
      function Ga(t, r, o, a) {
        this.x = t, this.z = r, this.o = o, this.e = a, this.v = !1, this.n = this.p = null;
      }
      function Fu(t, r, o, a) {
        return function(l, u) {
          var p = r(u), d = l.invert(a[0], a[1]), f = {
            point: b,
            lineStart: x,
            lineEnd: S,
            polygonStart: function() {
              f.point = z, f.lineStart = V, f.lineEnd = lt, I = [], F = [];
            },
            polygonEnd: function() {
              f.point = b, f.lineStart = x, f.lineEnd = S, I = n.merge(I);
              var st = im(d, F);
              I.length ? (P || (u.polygonStart(), P = !0), $u(I, nm, st, o, u)) : st && (P || (u.polygonStart(), P = !0), u.lineStart(), o(null, null, 1, u), u.lineEnd()), P && (u.polygonEnd(), P = !1), I = F = null;
            },
            sphere: function() {
              u.polygonStart(), u.lineStart(), o(null, null, 1, u), u.lineEnd(), u.polygonEnd();
            }
          };
          function b(st, ot) {
            var nt = l(st, ot);
            t(st = nt[0], ot = nt[1]) && u.point(st, ot);
          }
          function _(st, ot) {
            var nt = l(st, ot);
            p.point(nt[0], nt[1]);
          }
          function x() {
            f.point = _, p.lineStart();
          }
          function S() {
            f.point = b, p.lineEnd();
          }
          var I, Y = qu(), M = r(Y), P = !1, F, G;
          function z(st, ot) {
            G.push([st, ot]);
            var nt = l(st, ot);
            M.point(nt[0], nt[1]);
          }
          function V() {
            M.lineStart(), G = [];
          }
          function lt() {
            z(G[0][0], G[0][1]), M.lineEnd();
            var st = M.clean(), ot = Y.buffer(), nt, kt = ot.length;
            if (G.pop(), F.push(G), G = null, !!kt) {
              if (st & 1) {
                nt = ot[0];
                var kt = nt.length - 1, Ct = -1, Gt;
                if (kt > 0) {
                  for (P || (u.polygonStart(), P = !0), u.lineStart(); ++Ct < kt; ) u.point((Gt = nt[Ct])[0], Gt[1]);
                  u.lineEnd();
                }
                return;
              }
              kt > 1 && st & 2 && ot.push(ot.pop().concat(ot.shift())), I.push(ot.filter(em));
            }
          }
          return f;
        };
      }
      function em(t) {
        return t.length > 1;
      }
      function qu() {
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
      function nm(t, r) {
        return ((t = t.x)[0] < 0 ? t[1] - at - Lt : at - t[1]) - ((r = r.x)[0] < 0 ? r[1] - at - Lt : at - r[1]);
      }
      var zu = Fu(Qo, rm, am, [-xt, -xt / 2]);
      function rm(t) {
        var r = NaN, o = NaN, a = NaN, l;
        return {
          lineStart: function() {
            t.lineStart(), l = 1;
          },
          point: function(u, p) {
            var d = u > 0 ? xt : -xt, f = O(u - r);
            O(f - xt) < Lt ? (t.point(r, o = (o + p) / 2 > 0 ? at : -at), t.point(a, o), t.lineEnd(), t.lineStart(), t.point(d, o), t.point(u, o), l = 0) : a !== d && f >= xt && (O(r - a) < Lt && (r -= a * Lt), O(u - d) < Lt && (u -= d * Lt), o = om(r, o, u, p), t.point(a, o), t.lineEnd(), t.lineStart(), t.point(d, o), l = 0), t.point(r = u, o = p), a = d;
          },
          lineEnd: function() {
            t.lineEnd(), r = o = NaN;
          },
          clean: function() {
            return 2 - l;
          }
        };
      }
      function om(t, r, o, a) {
        var l, u, p = Math.sin(t - o);
        return O(p) > Lt ? Math.atan((Math.sin(r) * (u = Math.cos(a)) * Math.sin(o) - Math.sin(a) * (l = Math.cos(r)) * Math.sin(t)) / (l * u * p)) : (r + a) / 2;
      }
      function am(t, r, o, a) {
        var l;
        if (t == null)
          l = o * at, a.point(-xt, l), a.point(0, l), a.point(xt, l), a.point(xt, 0), a.point(xt, -l), a.point(0, -l), a.point(-xt, -l), a.point(-xt, 0), a.point(-xt, l);
        else if (O(t[0] - r[0]) > Lt) {
          var u = t[0] < r[0] ? xt : -xt;
          l = o * u / 2, a.point(-u, l), a.point(0, l), a.point(u, l);
        } else
          a.point(r[0], r[1]);
      }
      function im(t, r) {
        var o = t[0], a = t[1], l = [Math.sin(o), -Math.cos(o), 0], u = 0, p = 0;
        Jr.reset();
        for (var d = 0, f = r.length; d < f; ++d) {
          var b = r[d], _ = b.length;
          if (_)
            for (var x = b[0], S = x[0], I = x[1] / 2 + xt / 4, Y = Math.sin(I), M = Math.cos(I), P = 1; ; ) {
              P === _ && (P = 0), t = b[P];
              var F = t[0], G = t[1] / 2 + xt / 4, z = Math.sin(G), V = Math.cos(G), lt = F - S, st = lt >= 0 ? 1 : -1, ot = st * lt, nt = ot > xt, kt = Y * z;
              if (Jr.add(Math.atan2(kt * st * Math.sin(ot), M * V + kt * Math.cos(ot))), u += nt ? lt + st * Yt : lt, nt ^ S >= o ^ F >= o) {
                var Ct = xo(Zr(x), Zr(t));
                Va(Ct);
                var Gt = xo(l, Ct);
                Va(Gt);
                var $t = (nt ^ lt >= 0 ? -1 : 1) * me(Gt[2]);
                (a > $t || a === $t && (Ct[0] || Ct[1])) && (p += nt ^ lt >= 0 ? 1 : -1);
              }
              if (!P++) break;
              S = F, Y = z, M = V, x = t;
            }
        }
        return (u < -Lt || u < Lt && Jr < -Lt) ^ p & 1;
      }
      function sm(t) {
        var r = Math.cos(t), o = r > 0, a = O(r) > Lt, l = xs(t, 6 * tt);
        return Fu(u, p, l, o ? [0, -t] : [-xt, t - xt]);
        function u(b, _) {
          return Math.cos(b) * Math.cos(_) > r;
        }
        function p(b) {
          var _, x, S, I, Y;
          return {
            lineStart: function() {
              I = S = !1, Y = 1;
            },
            point: function(M, P) {
              var F = [M, P], G, z = u(M, P), V = o ? z ? 0 : f(M, P) : z ? f(M + (M < 0 ? xt : -xt), P) : 0;
              if (!_ && (I = S = z) && b.lineStart(), z !== S && (G = d(_, F), (Wa(_, G) || Wa(F, G)) && (F[0] += Lt, F[1] += Lt, z = u(F[0], F[1]))), z !== S)
                Y = 0, z ? (b.lineStart(), G = d(F, _), b.point(G[0], G[1])) : (G = d(_, F), b.point(G[0], G[1]), b.lineEnd()), _ = G;
              else if (a && _ && o ^ z) {
                var lt;
                !(V & x) && (lt = d(F, _, !0)) && (Y = 0, o ? (b.lineStart(), b.point(lt[0][0], lt[0][1]), b.point(lt[1][0], lt[1][1]), b.lineEnd()) : (b.point(lt[1][0], lt[1][1]), b.lineEnd(), b.lineStart(), b.point(lt[0][0], lt[0][1])));
              }
              z && (!_ || !Wa(_, F)) && b.point(F[0], F[1]), _ = F, S = z, x = V;
            },
            lineEnd: function() {
              S && b.lineEnd(), _ = null;
            },
            clean: function() {
              return Y | (I && S) << 1;
            }
          };
        }
        function d(b, _, x) {
          var S = Zr(b), I = Zr(_), Y = [1, 0, 0], M = xo(S, I), P = Ua(M, M), F = M[0], G = P - F * F;
          if (!G) return !x && b;
          var z = r * P / G, V = -r * F / G, lt = xo(Y, M), st = Ba(Y, z), ot = Ba(M, V);
          ms(st, ot);
          var nt = lt, kt = Ua(st, nt), Ct = Ua(nt, nt), Gt = kt * kt - Ct * (Ua(st, st) - 1);
          if (!(Gt < 0)) {
            var $t = Math.sqrt(Gt), qt = Ba(nt, (-kt - $t) / Ct);
            if (ms(qt, st), qt = Ha(qt), !x) return qt;
            var ht = b[0], St = _[0], Tt = b[1], gt = _[1], Dt;
            St < ht && (Dt = ht, ht = St, St = Dt);
            var Zt = St - ht, fe = O(Zt - xt) < Lt, _e = fe || Zt < Lt;
            if (!fe && gt < Tt && (Dt = Tt, Tt = gt, gt = Dt), _e ? fe ? Tt + gt > 0 ^ qt[1] < (O(qt[0] - ht) < Lt ? Tt : gt) : Tt <= qt[1] && qt[1] <= gt : Zt > xt ^ (ht <= qt[0] && qt[0] <= St)) {
              var Ne = Ba(nt, (-kt + $t) / Ct);
              return ms(Ne, st), [qt, Ha(Ne)];
            }
          }
        }
        function f(b, _) {
          var x = o ? t : xt - t, S = 0;
          return b < -x ? S |= 1 : b > x && (S |= 2), _ < -x ? S |= 4 : _ > x && (S |= 8), S;
        }
      }
      function ju(t, r, o, a) {
        return function(l) {
          var u = l.a, p = l.b, d = u.x, f = u.y, b = p.x, _ = p.y, x = 0, S = 1, I = b - d, Y = _ - f, M;
          if (M = t - d, !(!I && M > 0)) {
            if (M /= I, I < 0) {
              if (M < x) return;
              M < S && (S = M);
            } else if (I > 0) {
              if (M > S) return;
              M > x && (x = M);
            }
            if (M = o - d, !(!I && M < 0)) {
              if (M /= I, I < 0) {
                if (M > S) return;
                M > x && (x = M);
              } else if (I > 0) {
                if (M < x) return;
                M < S && (S = M);
              }
              if (M = r - f, !(!Y && M > 0)) {
                if (M /= Y, Y < 0) {
                  if (M < x) return;
                  M < S && (S = M);
                } else if (Y > 0) {
                  if (M > S) return;
                  M > x && (x = M);
                }
                if (M = a - f, !(!Y && M < 0)) {
                  if (M /= Y, Y < 0) {
                    if (M > S) return;
                    M > x && (x = M);
                  } else if (Y > 0) {
                    if (M < x) return;
                    M < S && (S = M);
                  }
                  return x > 0 && (l.a = {
                    x: d + x * I,
                    y: f + x * Y
                  }), S < 1 && (l.b = {
                    x: d + S * I,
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
            return arguments.length ? (u = Uu(t = +d[0][0], r = +d[0][1], o = +d[1][0], a = +d[1][1]), l && (l.valid = !1, l = null), p) : [[t, r], [o, a]];
          }
        };
        return p.extent([[0, 0], [960, 500]]);
      };
      function Uu(t, r, o, a) {
        return function(d) {
          var f = d, b = qu(), _ = ju(t, r, o, a), x, S, I, Y = {
            point: G,
            lineStart: Gt,
            lineEnd: $t,
            polygonStart: function() {
              d = b, x = [], S = [], Ct = !0;
            },
            polygonEnd: function() {
              d = f, x = n.merge(x);
              var ht = M([t, a]), St = Ct && ht, Tt = x.length;
              (St || Tt) && (d.polygonStart(), St && (d.lineStart(), P(null, null, 1, d), d.lineEnd()), Tt && $u(x, u, ht, P, d), d.polygonEnd()), x = S = I = null;
            }
          };
          function M(ht) {
            for (var St = 0, Tt = S.length, gt = ht[1], Dt = 0; Dt < Tt; ++Dt)
              for (var Zt = 1, fe = S[Dt], _e = fe.length, Ne = fe[0], Ve; Zt < _e; ++Zt)
                Ve = fe[Zt], Ne[1] <= gt ? Ve[1] > gt && Wt(Ne, Ve, ht) > 0 && ++St : Ve[1] <= gt && Wt(Ne, Ve, ht) < 0 && --St, Ne = Ve;
            return St !== 0;
          }
          function P(ht, St, Tt, gt) {
            var Dt = 0, Zt = 0;
            if (ht == null || (Dt = l(ht, Tt)) !== (Zt = l(St, Tt)) || p(ht, St) < 0 ^ Tt > 0)
              do
                gt.point(Dt === 0 || Dt === 3 ? t : o, Dt > 1 ? a : r);
              while ((Dt = (Dt + Tt + 4) % 4) !== Zt);
            else
              gt.point(St[0], St[1]);
          }
          function F(ht, St) {
            return t <= ht && ht <= o && r <= St && St <= a;
          }
          function G(ht, St) {
            F(ht, St) && d.point(ht, St);
          }
          var z, V, lt, st, ot, nt, kt, Ct;
          function Gt() {
            Y.point = qt, S && S.push(I = []), kt = !0, nt = !1, st = ot = NaN;
          }
          function $t() {
            x && (qt(z, V), lt && nt && b.rejoin(), x.push(b.buffer())), Y.point = G, nt && d.lineEnd();
          }
          function qt(ht, St) {
            ht = Math.max(-Ka, Math.min(Ka, ht)), St = Math.max(-Ka, Math.min(Ka, St));
            var Tt = F(ht, St);
            if (S && I.push([ht, St]), kt)
              z = ht, V = St, lt = Tt, kt = !1, Tt && (d.lineStart(), d.point(ht, St));
            else if (Tt && nt) d.point(ht, St);
            else {
              var gt = {
                a: {
                  x: st,
                  y: ot
                },
                b: {
                  x: ht,
                  y: St
                }
              };
              _(gt) ? (nt || (d.lineStart(), d.point(gt.a.x, gt.a.y)), d.point(gt.b.x, gt.b.y), Tt || d.lineEnd(), Ct = !1) : Tt && (d.lineStart(), d.point(ht, St), Ct = !1);
            }
            st = ht, ot = St, nt = Tt;
          }
          return Y;
        };
        function l(d, f) {
          return O(d[0] - t) < Lt ? f > 0 ? 0 : 3 : O(d[0] - o) < Lt ? f > 0 ? 2 : 1 : O(d[1] - r) < Lt ? f > 0 ? 1 : 0 : f > 0 ? 3 : 2;
        }
        function u(d, f) {
          return p(d.x, f.x);
        }
        function p(d, f) {
          var b = l(d, 1), _ = l(f, 1);
          return b !== _ ? b - _ : b === 0 ? f[1] - d[1] : b === 1 ? d[0] - f[0] : b === 2 ? d[1] - f[1] : f[0] - d[0];
        }
      }
      function bs(t) {
        var r = 0, o = xt / 3, a = vs(t), l = a(r, o);
        return l.parallels = function(u) {
          return arguments.length ? a(r = u[0] * xt / 180, o = u[1] * xt / 180) : [r / xt * 180, o / xt * 180];
        }, l;
      }
      function Bu(t, r) {
        var o = Math.sin(t), a = (o + Math.sin(r)) / 2, l = 1 + o * (2 * a - o), u = Math.sqrt(l) / a;
        function p(d, f) {
          var b = Math.sqrt(l - 2 * a * Math.sin(f)) / a;
          return [b * Math.sin(d *= a), u - b * Math.cos(d)];
        }
        return p.invert = function(d, f) {
          var b = u - f;
          return [Math.atan2(d, b) / a, me((l - (d * d + b * b) * a * a) / (2 * a))];
        }, p;
      }
      (n.geo.conicEqualArea = function() {
        return bs(Bu);
      }).raw = Bu, n.geo.albers = function() {
        return n.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, n.geo.albersUsa = function() {
        var t = n.geo.albers(), r = n.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), o = n.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), a, l = {
          point: function(b, _) {
            a = [b, _];
          }
        }, u, p, d;
        function f(b) {
          var _ = b[0], x = b[1];
          return a = null, u(_, x), a || (p(_, x), a) || d(_, x), a;
        }
        return f.invert = function(b) {
          var _ = t.scale(), x = t.translate(), S = (b[0] - x[0]) / _, I = (b[1] - x[1]) / _;
          return (I >= 0.12 && I < 0.234 && S >= -0.425 && S < -0.214 ? r : I >= 0.166 && I < 0.234 && S >= -0.214 && S < -0.115 ? o : t).invert(b);
        }, f.stream = function(b) {
          var _ = t.stream(b), x = r.stream(b), S = o.stream(b);
          return {
            point: function(I, Y) {
              _.point(I, Y), x.point(I, Y), S.point(I, Y);
            },
            sphere: function() {
              _.sphere(), x.sphere(), S.sphere();
            },
            lineStart: function() {
              _.lineStart(), x.lineStart(), S.lineStart();
            },
            lineEnd: function() {
              _.lineEnd(), x.lineEnd(), S.lineEnd();
            },
            polygonStart: function() {
              _.polygonStart(), x.polygonStart(), S.polygonStart();
            },
            polygonEnd: function() {
              _.polygonEnd(), x.polygonEnd(), S.polygonEnd();
            }
          };
        }, f.precision = function(b) {
          return arguments.length ? (t.precision(b), r.precision(b), o.precision(b), f) : t.precision();
        }, f.scale = function(b) {
          return arguments.length ? (t.scale(b), r.scale(b * 0.35), o.scale(b), f.translate(t.translate())) : t.scale();
        }, f.translate = function(b) {
          if (!arguments.length) return t.translate();
          var _ = t.scale(), x = +b[0], S = +b[1];
          return u = t.translate(b).clipExtent([[x - 0.455 * _, S - 0.238 * _], [x + 0.455 * _, S + 0.238 * _]]).stream(l).point, p = r.translate([x - 0.307 * _, S + 0.201 * _]).clipExtent([[x - 0.425 * _ + Lt, S + 0.12 * _ + Lt], [x - 0.214 * _ - Lt, S + 0.234 * _ - Lt]]).stream(l).point, d = o.translate([x - 0.205 * _, S + 0.212 * _]).clipExtent([[x - 0.214 * _ + Lt, S + 0.166 * _ + Lt], [x - 0.115 * _ - Lt, S + 0.234 * _ - Lt]]).stream(l).point, f;
        }, f.scale(1070);
      };
      var ys, _s, Nr = {
        point: Et,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: function() {
          _s = 0, Nr.lineStart = lm;
        },
        polygonEnd: function() {
          Nr.lineStart = Nr.lineEnd = Nr.point = Et, ys += O(_s / 2);
        }
      };
      function lm() {
        var t, r, o, a;
        Nr.point = function(u, p) {
          Nr.point = l, t = o = u, r = a = p;
        };
        function l(u, p) {
          _s += a * u - o * p, o = u, a = p;
        }
        Nr.lineEnd = function() {
          l(t, r);
        };
      }
      var Xa, Qa, Ja, Za, um = {
        point: cm,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: Et,
        polygonEnd: Et
      };
      function cm(t, r) {
        t < Xa && (Xa = t), t > Ja && (Ja = t), r < Qa && (Qa = r), r > Za && (Za = r);
      }
      function dm() {
        var t = Vu(4.5), r = [], o = {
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
            return t = Vu(f), o;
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
      function Vu(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var ur = {
        point: no,
        lineStart: Hu,
        lineEnd: Wu,
        polygonStart: function() {
          ur.lineStart = pm;
        },
        polygonEnd: function() {
          ur.point = no, ur.lineStart = Hu, ur.lineEnd = Wu;
        }
      };
      function no(t, r) {
        to += t, eo += r, ++Er;
      }
      function Hu() {
        var t, r;
        ur.point = function(a, l) {
          ur.point = o, no(t = a, r = l);
        };
        function o(a, l) {
          var u = a - t, p = l - r, d = Math.sqrt(u * u + p * p);
          Pr += d * (t + a) / 2, Lr += d * (r + l) / 2, hr += d, no(t = a, r = l);
        }
      }
      function Wu() {
        ur.point = no;
      }
      function pm() {
        var t, r, o, a;
        ur.point = function(u, p) {
          ur.point = l, no(t = o = u, r = a = p);
        };
        function l(u, p) {
          var d = u - o, f = p - a, b = Math.sqrt(d * d + f * f);
          Pr += b * (o + u) / 2, Lr += b * (a + p) / 2, hr += b, b = a * u - o * p, ko += b * (o + u), Eo += b * (a + p), Ar += b * 3, no(o = u, a = p);
        }
        ur.lineEnd = function() {
          l(t, r);
        };
      }
      function fm(t) {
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
          t.moveTo(f + r, b), t.arc(f, b, r, 0, Yt);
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
      function Yu(t) {
        var r = 0.5, o = Math.cos(30 * tt), a = 16;
        function l(f) {
          return (a ? p : u)(f);
        }
        function u(f) {
          return Ku(f, function(b, _) {
            b = t(b, _), f.point(b[0], b[1]);
          });
        }
        function p(f) {
          var b, _, x, S, I, Y, M, P, F, G, z, V, lt = {
            point: st,
            lineStart: ot,
            lineEnd: kt,
            polygonStart: function() {
              f.polygonStart(), lt.lineStart = Ct;
            },
            polygonEnd: function() {
              f.polygonEnd(), lt.lineStart = ot;
            }
          };
          function st(qt, ht) {
            qt = t(qt, ht), f.point(qt[0], qt[1]);
          }
          function ot() {
            P = NaN, lt.point = nt, f.lineStart();
          }
          function nt(qt, ht) {
            var St = Zr([qt, ht]), Tt = t(qt, ht);
            d(P, F, M, G, z, V, P = Tt[0], F = Tt[1], M = qt, G = St[0], z = St[1], V = St[2], a, f), f.point(P, F);
          }
          function kt() {
            lt.point = st, f.lineEnd();
          }
          function Ct() {
            ot(), lt.point = Gt, lt.lineEnd = $t;
          }
          function Gt(qt, ht) {
            nt(b = qt, ht), _ = P, x = F, S = G, I = z, Y = V, lt.point = nt;
          }
          function $t() {
            d(P, F, M, G, z, V, _, x, b, S, I, Y, a, f), lt.lineEnd = kt, kt();
          }
          return lt;
        }
        function d(f, b, _, x, S, I, Y, M, P, F, G, z, V, lt) {
          var st = Y - f, ot = M - b, nt = st * st + ot * ot;
          if (nt > 4 * r && V--) {
            var kt = x + F, Ct = S + G, Gt = I + z, $t = Math.sqrt(kt * kt + Ct * Ct + Gt * Gt), qt = Math.asin(Gt /= $t), ht = O(O(Gt) - 1) < Lt || O(_ - P) < Lt ? (_ + P) / 2 : Math.atan2(Ct, kt), St = t(ht, qt), Tt = St[0], gt = St[1], Dt = Tt - f, Zt = gt - b, fe = ot * Dt - st * Zt;
            (fe * fe / nt > r || O((st * Dt + ot * Zt) / nt - 0.5) > 0.3 || x * F + S * G + I * z < o) && (d(f, b, _, x, S, I, Tt, gt, ht, kt /= $t, Ct /= $t, Gt, V, lt), lt.point(Tt, gt), d(Tt, gt, ht, kt, Ct, Gt, Y, M, P, F, G, z, V, lt));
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
          return ys = 0, n.geo.stream(f, a(Nr)), ys;
        }, p.centroid = function(f) {
          return to = eo = Er = Pr = Lr = hr = ko = Eo = Ar = 0, n.geo.stream(f, a(ur)), Ar ? [ko / Ar, Eo / Ar] : hr ? [Pr / hr, Lr / hr] : Er ? [to / Er, eo / Er] : [NaN, NaN];
        }, p.bounds = function(f) {
          return Ja = Za = -(Xa = Qa = 1 / 0), n.geo.stream(f, a(um)), [[Xa, Qa], [Ja, Za]];
        }, p.projection = function(f) {
          return arguments.length ? (a = (r = f) ? f.stream || hm(f) : yt, d()) : r;
        }, p.context = function(f) {
          return arguments.length ? (l = (o = f) == null ? new dm() : new fm(f), typeof t != "function" && l.pointRadius(t), d()) : o;
        }, p.pointRadius = function(f) {
          return arguments.length ? (t = typeof f == "function" ? f : (l.pointRadius(+f), +f), p) : t;
        };
        function d() {
          return u = null, p;
        }
        return p.projection(n.geo.albersUsa()).context(null);
      };
      function hm(t) {
        var r = Yu(function(o, a) {
          return t([o * et, a * et]);
        });
        return function(o) {
          return Xu(r(o));
        };
      }
      n.geo.transform = function(t) {
        return {
          stream: function(r) {
            var o = new Gu(r);
            for (var a in t) o[a] = t[a];
            return o;
          }
        };
      };
      function Gu(t) {
        this.stream = t;
      }
      Gu.prototype = {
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
      function Ku(t, r) {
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
      n.geo.projection = $r, n.geo.projectionMutator = vs;
      function $r(t) {
        return vs(function() {
          return t;
        })();
      }
      function vs(t) {
        var r, o, a, l = Yu(function(nt, kt) {
          return nt = r(nt, kt), [nt[0] * u + I, Y - nt[1] * u];
        }), u = 150, p = 480, d = 250, f = 0, b = 0, _ = 0, x = 0, S = 0, I, Y, M = zu, P = yt, F = null, G = null, z;
        function V(nt) {
          return nt = a(nt[0] * tt, nt[1] * tt), [nt[0] * u + I, Y - nt[1] * u];
        }
        function lt(nt) {
          return nt = a.invert((nt[0] - I) / u, (Y - nt[1]) / u), nt && [nt[0] * et, nt[1] * et];
        }
        V.stream = function(nt) {
          return z && (z.valid = !1), z = Xu(M(o, l(P(nt)))), z.valid = !0, z;
        }, V.clipAngle = function(nt) {
          return arguments.length ? (M = nt == null ? (F = nt, zu) : sm((F = +nt) * tt), ot()) : F;
        }, V.clipExtent = function(nt) {
          return arguments.length ? (G = nt, P = nt ? Uu(nt[0][0], nt[0][1], nt[1][0], nt[1][1]) : yt, ot()) : G;
        }, V.scale = function(nt) {
          return arguments.length ? (u = +nt, st()) : u;
        }, V.translate = function(nt) {
          return arguments.length ? (p = +nt[0], d = +nt[1], st()) : [p, d];
        }, V.center = function(nt) {
          return arguments.length ? (f = nt[0] % 360 * tt, b = nt[1] % 360 * tt, st()) : [f * et, b * et];
        }, V.rotate = function(nt) {
          return arguments.length ? (_ = nt[0] % 360 * tt, x = nt[1] % 360 * tt, S = nt.length > 2 ? nt[2] % 360 * tt : 0, st()) : [_ * et, x * et, S * et];
        }, n.rebind(V, l, "precision");
        function st() {
          a = Nu(o = ws(_, x, S), r);
          var nt = r(f, b);
          return I = p - nt[0] * u, Y = d + nt[1] * u, ot();
        }
        function ot() {
          return z && (z.valid = !1, z = null), V;
        }
        return function() {
          return r = t.apply(this, arguments), V.invert = r.invert && lt, st();
        };
      }
      function Xu(t) {
        return Ku(t, function(r, o) {
          t.point(r * tt, o * tt);
        });
      }
      function Jo(t, r) {
        return [t, r];
      }
      (n.geo.equirectangular = function() {
        return $r(Jo);
      }).raw = Jo.invert = Jo, n.geo.rotation = function(t) {
        t = ws(t[0] % 360 * tt, t[1] * tt, t.length > 2 ? t[2] * tt : 0);
        function r(o) {
          return o = t(o[0] * tt, o[1] * tt), o[0] *= et, o[1] *= et, o;
        }
        return r.invert = function(o) {
          return o = t.invert(o[0] * tt, o[1] * tt), o[0] *= et, o[1] *= et, o;
        }, r;
      };
      function Qu(t, r) {
        return [t > xt ? t - Yt : t < -xt ? t + Yt : t, r];
      }
      Qu.invert = Jo;
      function ws(t, r, o) {
        return t ? r || o ? Nu(Zu(t), tc(r, o)) : Zu(t) : r || o ? tc(r, o) : Qu;
      }
      function Ju(t) {
        return function(r, o) {
          return r += t, [r > xt ? r - Yt : r < -xt ? r + Yt : r, o];
        };
      }
      function Zu(t) {
        var r = Ju(t);
        return r.invert = Ju(-t), r;
      }
      function tc(t, r) {
        var o = Math.cos(t), a = Math.sin(t), l = Math.cos(r), u = Math.sin(r);
        function p(d, f) {
          var b = Math.cos(f), _ = Math.cos(d) * b, x = Math.sin(d) * b, S = Math.sin(f), I = S * o + _ * a;
          return [Math.atan2(x * l - I * u, _ * o - S * a), me(I * l + x * u)];
        }
        return p.invert = function(d, f) {
          var b = Math.cos(f), _ = Math.cos(d) * b, x = Math.sin(d) * b, S = Math.sin(f), I = S * l - x * u;
          return [Math.atan2(x * l + S * u, _ * o + I * a), me(I * o - _ * a)];
        }, p;
      }
      n.geo.circle = function() {
        var t = [0, 0], r, o = 6, a;
        function l() {
          var u = typeof t == "function" ? t.apply(this, arguments) : t, p = ws(-u[0] * tt, -u[1] * tt, 0).invert, d = [];
          return a(null, null, 1, {
            point: function(f, b) {
              d.push(f = p(f, b)), f[0] *= et, f[1] *= et;
            }
          }), {
            type: "Polygon",
            coordinates: [d]
          };
        }
        return l.origin = function(u) {
          return arguments.length ? (t = u, l) : t;
        }, l.angle = function(u) {
          return arguments.length ? (a = xs((r = +u) * tt, o * tt), l) : r;
        }, l.precision = function(u) {
          return arguments.length ? (a = xs(r * tt, (o = +u) * tt), l) : o;
        }, l.angle(90);
      };
      function xs(t, r) {
        var o = Math.cos(t), a = Math.sin(t);
        return function(l, u, p, d) {
          var f = p * r;
          l != null ? (l = ec(o, l), u = ec(o, u), (p > 0 ? l < u : l > u) && (l += p * Yt)) : (l = t + p * Yt, u = t - 0.5 * f);
          for (var b, _ = l; p > 0 ? _ > u : _ < u; _ -= f)
            d.point((b = Ha([o, -a * Math.cos(_), -a * Math.sin(_)]))[0], b[1]);
        };
      }
      function ec(t, r) {
        var o = Zr(r);
        o[0] -= t, Va(o);
        var a = Jt(-o[1]);
        return ((-o[2] < 0 ? -a : a) + 2 * Math.PI - Lt) % (2 * Math.PI);
      }
      n.geo.distance = function(t, r) {
        var o = (r[0] - t[0]) * tt, a = t[1] * tt, l = r[1] * tt, u = Math.sin(o), p = Math.cos(o), d = Math.sin(a), f = Math.cos(a), b = Math.sin(l), _ = Math.cos(l), x;
        return Math.atan2(Math.sqrt((x = _ * u) * x + (x = f * b - d * _ * p) * x), d * b + f * _ * p);
      }, n.geo.graticule = function() {
        var t, r, o, a, l, u, p, d, f = 10, b = f, _ = 90, x = 360, S, I, Y, M, P = 2.5;
        function F() {
          return {
            type: "MultiLineString",
            coordinates: G()
          };
        }
        function G() {
          return n.range(Math.ceil(a / _) * _, o, _).map(Y).concat(n.range(Math.ceil(d / x) * x, p, x).map(M)).concat(n.range(Math.ceil(r / f) * f, t, f).filter(function(z) {
            return O(z % _) > Lt;
          }).map(S)).concat(n.range(Math.ceil(u / b) * b, l, b).filter(function(z) {
            return O(z % x) > Lt;
          }).map(I));
        }
        return F.lines = function() {
          return G().map(function(z) {
            return {
              type: "LineString",
              coordinates: z
            };
          });
        }, F.outline = function() {
          return {
            type: "Polygon",
            coordinates: [Y(a).concat(M(p).slice(1), Y(o).reverse().slice(1), M(d).reverse().slice(1))]
          };
        }, F.extent = function(z) {
          return arguments.length ? F.majorExtent(z).minorExtent(z) : F.minorExtent();
        }, F.majorExtent = function(z) {
          return arguments.length ? (a = +z[0][0], o = +z[1][0], d = +z[0][1], p = +z[1][1], a > o && (z = a, a = o, o = z), d > p && (z = d, d = p, p = z), F.precision(P)) : [[a, d], [o, p]];
        }, F.minorExtent = function(z) {
          return arguments.length ? (r = +z[0][0], t = +z[1][0], u = +z[0][1], l = +z[1][1], r > t && (z = r, r = t, t = z), u > l && (z = u, u = l, l = z), F.precision(P)) : [[r, u], [t, l]];
        }, F.step = function(z) {
          return arguments.length ? F.majorStep(z).minorStep(z) : F.minorStep();
        }, F.majorStep = function(z) {
          return arguments.length ? (_ = +z[0], x = +z[1], F) : [_, x];
        }, F.minorStep = function(z) {
          return arguments.length ? (f = +z[0], b = +z[1], F) : [f, b];
        }, F.precision = function(z) {
          return arguments.length ? (P = +z, S = nc(u, l, 90), I = rc(r, t, P), Y = nc(d, p, 90), M = rc(a, o, P), F) : P;
        }, F.majorExtent([[-180, -90 + Lt], [180, 90 - Lt]]).minorExtent([[-180, -80 - Lt], [180, 80 + Lt]]);
      };
      function nc(t, r, o) {
        var a = n.range(t, r - Lt, o).concat(r);
        return function(l) {
          return a.map(function(u) {
            return [l, u];
          });
        };
      }
      function rc(t, r, o) {
        var a = n.range(t, r - Lt, o).concat(r);
        return function(l) {
          return a.map(function(u) {
            return [u, l];
          });
        };
      }
      function ks(t) {
        return t.source;
      }
      function Es(t) {
        return t.target;
      }
      n.geo.greatArc = function() {
        var t = ks, r, o = Es, a;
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
        return mm(t[0] * tt, t[1] * tt, r[0] * tt, r[1] * tt);
      };
      function mm(t, r, o, a) {
        var l = Math.cos(r), u = Math.sin(r), p = Math.cos(a), d = Math.sin(a), f = l * Math.cos(t), b = l * Math.sin(t), _ = p * Math.cos(o), x = p * Math.sin(o), S = 2 * Math.asin(Math.sqrt(Ue(a - r) + l * p * Ue(o - t))), I = 1 / Math.sin(S), Y = S ? function(M) {
          var P = Math.sin(M *= S) * I, F = Math.sin(S - M) * I, G = F * f + P * _, z = F * b + P * x, V = F * u + P * d;
          return [Math.atan2(z, G) * et, Math.atan2(V, Math.sqrt(G * G + z * z)) * et];
        } : function() {
          return [t * et, r * et];
        };
        return Y.distance = S, Y;
      }
      n.geo.length = function(t) {
        return Ss = 0, n.geo.stream(t, So), Ss;
      };
      var Ss, So = {
        sphere: Et,
        point: Et,
        lineStart: gm,
        lineEnd: Et,
        polygonStart: Et,
        polygonEnd: Et
      };
      function gm() {
        var t, r, o;
        So.point = function(l, u) {
          t = l * tt, r = Math.sin(u *= tt), o = Math.cos(u), So.point = a;
        }, So.lineEnd = function() {
          So.point = So.lineEnd = Et;
        };
        function a(l, u) {
          var p = Math.sin(u *= tt), d = Math.cos(u), f = O((l *= tt) - t), b = Math.cos(f);
          Ss += Math.atan2(Math.sqrt((f = d * Math.sin(f)) * f + (f = o * p - r * d * b) * f), r * p + o * d * b), t = l, r = p, o = d;
        }
      }
      function Zo(t, r) {
        function o(a, l) {
          var u = Math.cos(a), p = Math.cos(l), d = t(u * p);
          return [d * p * Math.sin(a), d * Math.sin(l)];
        }
        return o.invert = function(a, l) {
          var u = Math.sqrt(a * a + l * l), p = r(u), d = Math.sin(p), f = Math.cos(p);
          return [Math.atan2(a * d, u * f), Math.asin(u && l * d / u)];
        }, o;
      }
      var oc = Zo(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (n.geo.azimuthalEqualArea = function() {
        return $r(oc);
      }).raw = oc;
      var ac = Zo(function(t) {
        var r = Math.acos(t);
        return r && r / Math.sin(r);
      }, yt);
      (n.geo.azimuthalEquidistant = function() {
        return $r(ac);
      }).raw = ac;
      function ic(t, r) {
        var o = Math.cos(t), a = function(d) {
          return Math.tan(xt / 4 + d / 2);
        }, l = t === r ? Math.sin(t) : Math.log(o / Math.cos(r)) / Math.log(a(r) / a(t)), u = o * Math.pow(a(t), l) / l;
        if (!l) return ti;
        function p(d, f) {
          u > 0 ? f < -at + Lt && (f = -at + Lt) : f > at - Lt && (f = at - Lt);
          var b = u / Math.pow(a(f), l);
          return [b * Math.sin(l * d), u - b * Math.cos(l * d)];
        }
        return p.invert = function(d, f) {
          var b = u - f, _ = Bt(l) * Math.sqrt(d * d + b * b);
          return [Math.atan2(d, b) / l, 2 * Math.atan(Math.pow(u / _, 1 / l)) - at];
        }, p;
      }
      (n.geo.conicConformal = function() {
        return bs(ic);
      }).raw = ic;
      function sc(t, r) {
        var o = Math.cos(t), a = t === r ? Math.sin(t) : (o - Math.cos(r)) / (r - t), l = o / a + t;
        if (O(a) < Lt) return Jo;
        function u(p, d) {
          var f = l - d;
          return [f * Math.sin(a * p), l - f * Math.cos(a * p)];
        }
        return u.invert = function(p, d) {
          var f = l - d;
          return [Math.atan2(p, f) / a, l - Bt(a) * Math.sqrt(p * p + f * f)];
        }, u;
      }
      (n.geo.conicEquidistant = function() {
        return bs(sc);
      }).raw = sc;
      var lc = Zo(function(t) {
        return 1 / t;
      }, Math.atan);
      (n.geo.gnomonic = function() {
        return $r(lc);
      }).raw = lc;
      function ti(t, r) {
        return [t, Math.log(Math.tan(xt / 4 + r / 2))];
      }
      ti.invert = function(t, r) {
        return [t, 2 * Math.atan(Math.exp(r)) - at];
      };
      function uc(t) {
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
              var f = xt * o(), b = a();
              l([[b[0] - f, b[1] - f], [b[0] + f, b[1] + f]]);
            }
          } else u && (d = null);
          return d;
        }, r.clipExtent(null);
      }
      (n.geo.mercator = function() {
        return uc(ti);
      }).raw = ti;
      var cc = Zo(function() {
        return 1;
      }, Math.asin);
      (n.geo.orthographic = function() {
        return $r(cc);
      }).raw = cc;
      var dc = Zo(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (n.geo.stereographic = function() {
        return $r(dc);
      }).raw = dc;
      function Cs(t, r) {
        return [Math.log(Math.tan(xt / 4 + r / 2)), -t];
      }
      Cs.invert = function(t, r) {
        return [-r, 2 * Math.atan(Math.exp(t)) - at];
      }, (n.geo.transverseMercator = function() {
        var t = uc(Cs), r = t.center, o = t.rotate;
        return t.center = function(a) {
          return a ? r([-a[1], a[0]]) : (a = r(), [a[1], -a[0]]);
        }, t.rotate = function(a) {
          return a ? o([a[0], a[1], a.length > 2 ? a[2] + 90 : 90]) : (a = o(), [a[0], a[1], a[2] - 90]);
        }, o([0, 0, 90]);
      }).raw = Cs, n.geom = {};
      function Co(t) {
        return t[0];
      }
      function ta(t) {
        return t[1];
      }
      n.geom.hull = function(t) {
        var r = Co, o = ta;
        if (arguments.length) return a(t);
        function a(l) {
          if (l.length < 3) return [];
          var u = je(r), p = je(o), d, f = l.length, b = [], _ = [];
          for (d = 0; d < f; d++)
            b.push([+u.call(this, l[d], d), +p.call(this, l[d], d), d]);
          for (b.sort(bm), d = 0; d < f; d++) _.push([b[d][0], -b[d][1]]);
          var x = pc(b), S = pc(_), I = S[0] === x[0], Y = S[S.length - 1] === x[x.length - 1], M = [];
          for (d = x.length - 1; d >= 0; --d) M.push(l[b[x[d]][2]]);
          for (d = +I; d < S.length - Y; ++d) M.push(l[b[S[d]][2]]);
          return M;
        }
        return a.x = function(l) {
          return arguments.length ? (r = l, a) : r;
        }, a.y = function(l) {
          return arguments.length ? (o = l, a) : o;
        }, a;
      };
      function pc(t) {
        for (var r = t.length, o = [0, 1], a = 2, l = 2; l < r; l++) {
          for (; a > 1 && Wt(t[o[a - 2]], t[o[a - 1]], t[l]) <= 0; ) --a;
          o[a++] = l;
        }
        return o.slice(0, a);
      }
      function bm(t, r) {
        return t[0] - r[0] || t[1] - r[1];
      }
      n.geom.polygon = function(t) {
        return ce(t, ei), t;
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
        for (var r, o = fc(t), a = -1, l = this.length - fc(this), u, p, d = this[l - 1], f, b, _; ++a < l; ) {
          for (r = t.slice(), t.length = 0, f = this[a], b = r[(p = r.length - o) - 1], u = -1; ++u < p; )
            _ = r[u], Os(_, d, f) ? (Os(b, d, f) || t.push(Ds(b, _, d, f)), t.push(_)) : Os(b, d, f) && t.push(Ds(b, _, d, f)), b = _;
          o && t.push(t[0]), d = f;
        }
        return t;
      };
      function Os(t, r, o) {
        return (o[0] - r[0]) * (t[1] - r[1]) < (o[1] - r[1]) * (t[0] - r[0]);
      }
      function Ds(t, r, o, a) {
        var l = t[0], u = o[0], p = r[0] - l, d = a[0] - u, f = t[1], b = o[1], _ = r[1] - f, x = a[1] - b, S = (d * (f - b) - x * (l - u)) / (x * p - d * _);
        return [l + S * p, f + S * _];
      }
      function fc(t) {
        var r = t[0], o = t[t.length - 1];
        return !(r[0] - o[0] || r[1] - o[1]);
      }
      var Oo, ro, Do, hc = [], Ms, ea, mc = [];
      function ym() {
        oi(this), this.edge = this.site = this.circle = null;
      }
      function gc(t) {
        var r = hc.pop() || new ym();
        return r.site = t, r;
      }
      function Rs(t) {
        Ro(t), Do.remove(t), hc.push(t), oi(t);
      }
      function _m(t) {
        var r = t.circle, o = r.x, a = r.cy, l = {
          x: o,
          y: a
        }, u = t.P, p = t.N, d = [t];
        Rs(t);
        for (var f = u; f.circle && O(o - f.circle.x) < Lt && O(a - f.circle.cy) < Lt; )
          u = f.P, d.unshift(f), Rs(f), f = u;
        d.unshift(f), Ro(f);
        for (var b = p; b.circle && O(o - b.circle.x) < Lt && O(a - b.circle.cy) < Lt; )
          p = b.N, d.push(b), Rs(b), b = p;
        d.push(b), Ro(b);
        var _ = d.length, x;
        for (x = 1; x < _; ++x)
          b = d[x], f = d[x - 1], ni(b.edge, f.site, b.site, l);
        f = d[0], b = d[_ - 1], b.edge = na(f.site, b.site, null, l), Mo(f), Mo(b);
      }
      function vm(t) {
        for (var r = t.x, o = t.y, a, l, u, p, d = Do._; d; )
          if (u = bc(d, o) - r, u > Lt) d = d.L;
          else if (p = r - wm(d, o), p > Lt) {
            if (!d.R) {
              a = d;
              break;
            }
            d = d.R;
          } else {
            u > -Lt ? (a = d.P, l = d) : p > -Lt ? (a = d, l = d.N) : a = l = d;
            break;
          }
        var f = gc(t);
        if (Do.insert(a, f), !(!a && !l)) {
          if (a === l) {
            Ro(a), l = gc(a.site), Do.insert(f, l), f.edge = l.edge = na(a.site, f.site), Mo(a), Mo(l);
            return;
          }
          if (!l) {
            f.edge = na(a.site, f.site);
            return;
          }
          Ro(a), Ro(l);
          var b = a.site, _ = b.x, x = b.y, S = t.x - _, I = t.y - x, Y = l.site, M = Y.x - _, P = Y.y - x, F = 2 * (S * P - I * M), G = S * S + I * I, z = M * M + P * P, V = {
            x: (P * G - I * z) / F + _,
            y: (S * z - M * G) / F + x
          };
          ni(l.edge, b, Y, V), f.edge = na(b, t, null, V), l.edge = na(t, Y, null, V), Mo(a), Mo(l);
        }
      }
      function bc(t, r) {
        var o = t.site, a = o.x, l = o.y, u = l - r;
        if (!u) return a;
        var p = t.P;
        if (!p) return -1 / 0;
        o = p.site;
        var d = o.x, f = o.y, b = f - r;
        if (!b) return d;
        var _ = d - a, x = 1 / u - 1 / b, S = _ / b;
        return x ? (-S + Math.sqrt(S * S - 2 * x * (_ * _ / (-2 * b) - f + b / 2 + l - u / 2))) / x + a : (a + d) / 2;
      }
      function wm(t, r) {
        var o = t.N;
        if (o) return bc(o, r);
        var a = t.site;
        return a.y === r ? a.x : 1 / 0;
      }
      function yc(t) {
        this.site = t, this.edges = [];
      }
      yc.prototype.prepare = function() {
        for (var t = this.edges, r = t.length, o; r--; )
          o = t[r].edge, (!o.b || !o.a) && t.splice(r, 1);
        return t.sort(_c), t.length;
      };
      function xm(t) {
        for (var r = t[0][0], o = t[1][0], a = t[0][1], l = t[1][1], u, p, d, f, b = ro, _ = b.length, x, S, I, Y, M, P; _--; )
          if (x = b[_], !(!x || !x.prepare()))
            for (I = x.edges, Y = I.length, S = 0; S < Y; )
              P = I[S].end(), d = P.x, f = P.y, M = I[++S % Y].start(), u = M.x, p = M.y, (O(d - u) > Lt || O(f - p) > Lt) && (I.splice(S, 0, new ri(Cm(x.site, P, O(d - r) < Lt && l - f > Lt ? {
                x: r,
                y: O(u - r) < Lt ? p : l
              } : O(f - l) < Lt && o - d > Lt ? {
                x: O(p - l) < Lt ? u : o,
                y: l
              } : O(d - o) < Lt && f - a > Lt ? {
                x: o,
                y: O(u - o) < Lt ? p : a
              } : O(f - a) < Lt && d - r > Lt ? {
                x: O(p - a) < Lt ? u : r,
                y: a
              } : null), x.site, null)), ++Y);
      }
      function _c(t, r) {
        return r.angle - t.angle;
      }
      function km() {
        oi(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function Mo(t) {
        var r = t.P, o = t.N;
        if (!(!r || !o)) {
          var a = r.site, l = t.site, u = o.site;
          if (a !== u) {
            var p = l.x, d = l.y, f = a.x - p, b = a.y - d, _ = u.x - p, P = u.y - d, x = 2 * (f * P - b * _);
            if (!(x >= -vt)) {
              var S = f * f + b * b, I = _ * _ + P * P, Y = (P * S - b * I) / x, M = (f * I - _ * S) / x, P = M + d, F = mc.pop() || new km();
              F.arc = t, F.site = l, F.x = Y + p, F.y = P + Math.sqrt(Y * Y + M * M), F.cy = P, t.circle = F;
              for (var G = null, z = ea._; z; )
                if (F.y < z.y || F.y === z.y && F.x <= z.x)
                  if (z.L) z = z.L;
                  else {
                    G = z.P;
                    break;
                  }
                else if (z.R) z = z.R;
                else {
                  G = z;
                  break;
                }
              ea.insert(G, F), G || (Ms = F);
            }
          }
        }
      }
      function Ro(t) {
        var r = t.circle;
        r && (r.P || (Ms = r.N), ea.remove(r), mc.push(r), oi(r), t.circle = null);
      }
      function Em(t) {
        for (var r = Oo, o = ju(t[0][0], t[0][1], t[1][0], t[1][1]), a = r.length, l; a--; )
          l = r[a], (!Sm(l, t) || !o(l) || O(l.a.x - l.b.x) < Lt && O(l.a.y - l.b.y) < Lt) && (l.a = l.b = null, r.splice(a, 1));
      }
      function Sm(t, r) {
        var o = t.b;
        if (o) return !0;
        var a = t.a, l = r[0][0], u = r[1][0], p = r[0][1], d = r[1][1], f = t.l, b = t.r, _ = f.x, x = f.y, S = b.x, I = b.y, Y = (_ + S) / 2, M = (x + I) / 2, P, F;
        if (I === x) {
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
        } else if (P = (_ - S) / (I - x), F = M - P * Y, P < -1 || P > 1)
          if (_ > S) {
            if (!a) a = {
              x: (p - F) / P,
              y: p
            };
            else if (a.y >= d) return;
            o = {
              x: (d - F) / P,
              y: d
            };
          } else {
            if (!a) a = {
              x: (d - F) / P,
              y: d
            };
            else if (a.y < p) return;
            o = {
              x: (p - F) / P,
              y: p
            };
          }
        else if (x < I) {
          if (!a) a = {
            x: l,
            y: P * l + F
          };
          else if (a.x >= u) return;
          o = {
            x: u,
            y: P * u + F
          };
        } else {
          if (!a) a = {
            x: u,
            y: P * u + F
          };
          else if (a.x < l) return;
          o = {
            x: l,
            y: P * l + F
          };
        }
        return t.a = a, t.b = o, !0;
      }
      function vc(t, r) {
        this.l = t, this.r = r, this.a = this.b = null;
      }
      function na(t, r, o, a) {
        var l = new vc(t, r);
        return Oo.push(l), o && ni(l, t, r, o), a && ni(l, r, t, a), ro[t.i].edges.push(new ri(l, t, r)), ro[r.i].edges.push(new ri(l, r, t)), l;
      }
      function Cm(t, r, o) {
        var a = new vc(t, null);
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
      function Ts() {
        this._ = null;
      }
      function oi(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      Ts.prototype = {
        insert: function(t, r) {
          var o, a, l;
          if (t) {
            if (r.P = t, r.N = t.N, t.N && (t.N.P = r), t.N = r, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = r;
            } else
              t.R = r;
            o = t;
          } else this._ ? (t = wc(this._), r.P = null, r.N = t, t.P = t.L = r, o = t) : (r.P = r.N = null, this._ = r, o = null);
          for (r.L = r.R = null, r.U = o, r.C = !0, t = r; o && o.C; )
            a = o.U, o === a.L ? (l = a.R, l && l.C ? (o.C = l.C = !1, a.C = !0, t = a) : (t === o.R && (ra(this, o), t = o, o = t.U), o.C = !1, a.C = !0, oa(this, a))) : (l = a.L, l && l.C ? (o.C = l.C = !1, a.C = !0, t = a) : (t === o.L && (oa(this, o), t = o, o = t.U), o.C = !1, a.C = !0, ra(this, a))), o = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var r = t.U, o, a = t.L, l = t.R, u, p;
          if (a ? l ? u = wc(l) : u = a : u = l, r ? r.L === t ? r.L = u : r.R = u : this._ = u, a && l ? (p = u.C, u.C = t.C, u.L = a, a.U = u, u !== l ? (r = u.U, u.U = t.U, t = u.R, r.L = t, u.R = l, l.U = u) : (u.U = r, r = u, t = u.R)) : (p = t.C, t = u), t && (t.U = r), !p) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === r.L) {
                if (o = r.R, o.C && (o.C = !1, r.C = !0, ra(this, r), o = r.R), o.L && o.L.C || o.R && o.R.C) {
                  (!o.R || !o.R.C) && (o.L.C = !1, o.C = !0, oa(this, o), o = r.R), o.C = r.C, r.C = o.R.C = !1, ra(this, r), t = this._;
                  break;
                }
              } else if (o = r.L, o.C && (o.C = !1, r.C = !0, oa(this, r), o = r.L), o.L && o.L.C || o.R && o.R.C) {
                (!o.L || !o.L.C) && (o.R.C = !1, o.C = !0, ra(this, o), o = r.L), o.C = r.C, r.C = o.L.C = !1, oa(this, r), t = this._;
                break;
              }
              o.C = !0, t = r, r = r.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function ra(t, r) {
        var o = r, a = r.R, l = o.U;
        l ? l.L === o ? l.L = a : l.R = a : t._ = a, a.U = l, o.U = a, o.R = a.L, o.R && (o.R.U = o), a.L = o;
      }
      function oa(t, r) {
        var o = r, a = r.L, l = o.U;
        l ? l.L === o ? l.L = a : l.R = a : t._ = a, a.U = l, o.U = a, o.L = a.R, o.L && (o.L.U = o), a.R = o;
      }
      function wc(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function Ps(t, r) {
        var o = t.sort(Om).pop(), a, l, u;
        for (Oo = [], ro = new Array(t.length), Do = new Ts(), ea = new Ts(); ; )
          if (u = Ms, o && (!u || o.y < u.y || o.y === u.y && o.x < u.x))
            (o.x !== a || o.y !== l) && (ro[o.i] = new yc(o), vm(o), a = o.x, l = o.y), o = t.pop();
          else if (u)
            _m(u.arc);
          else
            break;
        r && (Em(r), xm(r));
        var p = {
          cells: ro,
          edges: Oo
        };
        return Do = ea = Oo = ro = null, p;
      }
      function Om(t, r) {
        return r.y - t.y || r.x - t.x;
      }
      n.geom.voronoi = function(t) {
        var r = Co, o = ta, a = r, l = o, u = ai;
        if (t) return p(t);
        function p(f) {
          var b = new Array(f.length), _ = u[0][0], x = u[0][1], S = u[1][0], I = u[1][1];
          return Ps(d(f), u).cells.forEach(function(Y, M) {
            var P = Y.edges, F = Y.site, G = b[M] = P.length ? P.map(function(z) {
              var V = z.start();
              return [V.x, V.y];
            }) : F.x >= _ && F.x <= S && F.y >= x && F.y <= I ? [[_, I], [S, I], [S, x], [_, x]] : [];
            G.point = f[M];
          }), b;
        }
        function d(f) {
          return f.map(function(b, _) {
            return {
              x: Math.round(a(b, _) / Lt) * Lt,
              y: Math.round(l(b, _) / Lt) * Lt,
              i: _
            };
          });
        }
        return p.links = function(f) {
          return Ps(d(f)).edges.filter(function(b) {
            return b.l && b.r;
          }).map(function(b) {
            return {
              source: f[b.l.i],
              target: f[b.r.i]
            };
          });
        }, p.triangles = function(f) {
          var b = [];
          return Ps(d(f)).cells.forEach(function(_, x) {
            for (var S = _.site, I = _.edges.sort(_c), Y = -1, M = I.length, P, F = I[M - 1].edge, G = F.l === S ? F.r : F.l; ++Y < M; )
              P = G, F = I[Y].edge, G = F.l === S ? F.r : F.l, x < P.i && x < G.i && Dm(S, P, G) < 0 && b.push([f[x], f[P.i], f[G.i]]);
          }), b;
        }, p.x = function(f) {
          return arguments.length ? (a = je(r = f), p) : r;
        }, p.y = function(f) {
          return arguments.length ? (l = je(o = f), p) : o;
        }, p.clipExtent = function(f) {
          return arguments.length ? (u = f ?? ai, p) : u === ai ? null : u;
        }, p.size = function(f) {
          return arguments.length ? p.clipExtent(f && [[0, 0], f]) : u === ai ? null : u && u[1];
        }, p;
      };
      var ai = [[-1e6, -1e6], [1e6, 1e6]];
      function Dm(t, r, o) {
        return (t.x - o.x) * (r.y - t.y) - (t.x - r.x) * (o.y - t.y);
      }
      n.geom.delaunay = function(t) {
        return n.geom.voronoi().triangles(t);
      }, n.geom.quadtree = function(t, r, o, a, l) {
        var u = Co, p = ta, d;
        if (d = arguments.length)
          return u = Mm, p = Rm, d === 3 && (l = o, a = r, o = r = 0), f(t);
        function f(b) {
          var _, x = je(u), S = je(p), I, Y, M, P, F, G, z, V;
          if (r != null)
            F = r, G = o, z = a, V = l;
          else if (z = V = -(F = G = 1 / 0), I = [], Y = [], P = b.length, d) for (M = 0; M < P; ++M)
            _ = b[M], _.x < F && (F = _.x), _.y < G && (G = _.y), _.x > z && (z = _.x), _.y > V && (V = _.y), I.push(_.x), Y.push(_.y);
          else for (M = 0; M < P; ++M) {
            var lt = +x(_ = b[M], M), st = +S(_, M);
            lt < F && (F = lt), st < G && (G = st), lt > z && (z = lt), st > V && (V = st), I.push(lt), Y.push(st);
          }
          var ot = z - F, nt = V - G;
          ot > nt ? V = G + ot : z = F + nt;
          function kt($t, qt, ht, St, Tt, gt, Dt, Zt) {
            if (!(isNaN(ht) || isNaN(St)))
              if ($t.leaf) {
                var fe = $t.x, _e = $t.y;
                if (fe != null)
                  if (O(fe - ht) + O(_e - St) < 0.01)
                    Ct($t, qt, ht, St, Tt, gt, Dt, Zt);
                  else {
                    var Ne = $t.point;
                    $t.x = $t.y = $t.point = null, Ct($t, Ne, fe, _e, Tt, gt, Dt, Zt), Ct($t, qt, ht, St, Tt, gt, Dt, Zt);
                  }
                else
                  $t.x = ht, $t.y = St, $t.point = qt;
              } else
                Ct($t, qt, ht, St, Tt, gt, Dt, Zt);
          }
          function Ct($t, qt, ht, St, Tt, gt, Dt, Zt) {
            var fe = (Tt + Dt) * 0.5, _e = (gt + Zt) * 0.5, Ne = ht >= fe, Ve = St >= _e, Rn = Ve << 1 | Ne;
            $t.leaf = !1, $t = $t.nodes[Rn] || ($t.nodes[Rn] = xc()), Ne ? Tt = fe : Dt = fe, Ve ? gt = _e : Zt = _e, kt($t, qt, ht, St, Tt, gt, Dt, Zt);
          }
          var Gt = xc();
          if (Gt.add = function($t) {
            kt(Gt, $t, +x($t, ++M), +S($t, M), F, G, z, V);
          }, Gt.visit = function($t) {
            aa($t, Gt, F, G, z, V);
          }, Gt.find = function($t) {
            return Tm(Gt, $t[0], $t[1], F, G, z, V);
          }, M = -1, r == null) {
            for (; ++M < P; )
              kt(Gt, b[M], I[M], Y[M], F, G, z, V);
            --M;
          } else b.forEach(Gt.add);
          return I = Y = b = _ = null, Gt;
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
      function Mm(t) {
        return t.x;
      }
      function Rm(t) {
        return t.y;
      }
      function xc() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function aa(t, r, o, a, l, u) {
        if (!t(r, o, a, l, u)) {
          var p = (o + l) * 0.5, d = (a + u) * 0.5, f = r.nodes;
          f[0] && aa(t, f[0], o, a, p, d), f[1] && aa(t, f[1], p, a, l, d), f[2] && aa(t, f[2], o, d, p, u), f[3] && aa(t, f[3], p, d, l, u);
        }
      }
      function Tm(t, r, o, a, l, u, p) {
        var d = 1 / 0, f;
        return (function b(_, x, S, I, Y) {
          if (!(x > u || S > p || I < a || Y < l)) {
            if (M = _.point) {
              var M, P = r - _.x, F = o - _.y, G = P * P + F * F;
              if (G < d) {
                var z = Math.sqrt(d = G);
                a = r - z, l = o - z, u = r + z, p = o + z, f = M;
              }
            }
            for (var V = _.nodes, lt = (x + I) * 0.5, st = (S + Y) * 0.5, ot = r >= lt, nt = o >= st, kt = nt << 1 | ot, Ct = kt + 4; kt < Ct; ++kt)
              if (_ = V[kt & 3]) switch (kt & 3) {
                case 0:
                  b(_, x, S, lt, st);
                  break;
                case 1:
                  b(_, lt, S, I, st);
                  break;
                case 2:
                  b(_, x, st, lt, Y);
                  break;
                case 3:
                  b(_, lt, st, I, Y);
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
      n.interpolateObject = kc;
      function kc(t, r) {
        var o = {}, a = {}, l;
        for (l in t)
          l in r ? o[l] = oo(t[l], r[l]) : a[l] = t[l];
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
      n.interpolateString = Ec;
      function Ec(t, r) {
        var o = As.lastIndex = Ns.lastIndex = 0, a, l, u, p = -1, d = [], f = [];
        for (t = t + "", r = r + ""; (a = As.exec(t)) && (l = Ns.exec(r)); )
          (u = l.index) > o && (u = r.slice(o, u), d[p] ? d[p] += u : d[++p] = u), (a = a[0]) === (l = l[0]) ? d[p] ? d[p] += l : d[++p] = l : (d[++p] = null, f.push({
            i: p,
            x: Sr(a, l)
          })), o = Ns.lastIndex;
        return o < r.length && (u = r.slice(o), d[p] ? d[p] += u : d[++p] = u), d.length < 2 ? f[0] ? (r = f[0].x, function(b) {
          return r(b) + "";
        }) : function() {
          return r;
        } : (r = f.length, function(b) {
          for (var _ = 0, x; _ < r; ++_) d[(x = f[_]).i] = x.x(b);
          return d.join("");
        });
      }
      var As = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Ns = new RegExp(As.source, "g");
      n.interpolate = oo;
      function oo(t, r) {
        for (var o = n.interpolators.length, a; --o >= 0 && !(a = n.interpolators[o](t, r)); ) ;
        return a;
      }
      n.interpolators = [function(t, r) {
        var o = typeof r;
        return (o === "string" ? Ma.has(r.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(r) ? Ls : Ec : r instanceof Re ? Ls : Array.isArray(r) ? ii : o === "object" && isNaN(r) ? kc : Sr)(t, r);
      }], n.interpolateArray = ii;
      function ii(t, r) {
        var o = [], a = [], l = t.length, u = r.length, p = Math.min(t.length, r.length), d;
        for (d = 0; d < p; ++d) o.push(oo(t[d], r[d]));
        for (; d < l; ++d) a[d] = t[d];
        for (; d < u; ++d) a[d] = r[d];
        return function(f) {
          for (d = 0; d < p; ++d) a[d] = o[d](f);
          return a;
        };
      }
      var Sc = function() {
        return yt;
      }, Pm = n.map({
        linear: Sc,
        poly: Fm,
        quad: function() {
          return Nm;
        },
        cubic: function() {
          return $m;
        },
        sin: function() {
          return qm;
        },
        exp: function() {
          return zm;
        },
        circle: function() {
          return jm;
        },
        elastic: Um,
        back: Bm,
        bounce: function() {
          return Vm;
        }
      }), Lm = n.map({
        in: yt,
        out: Cc,
        "in-out": Oc,
        "out-in": function(t) {
          return Oc(Cc(t));
        }
      });
      n.ease = function(t) {
        var r = t.indexOf("-"), o = r >= 0 ? t.slice(0, r) : t, a = r >= 0 ? t.slice(r + 1) : "in";
        return o = Pm.get(o) || Sc, a = Lm.get(a) || yt, Am(a(o.apply(null, i.call(arguments, 1))));
      };
      function Am(t) {
        return function(r) {
          return r <= 0 ? 0 : r >= 1 ? 1 : t(r);
        };
      }
      function Cc(t) {
        return function(r) {
          return 1 - t(1 - r);
        };
      }
      function Oc(t) {
        return function(r) {
          return 0.5 * (r < 0.5 ? t(2 * r) : 2 - t(2 - 2 * r));
        };
      }
      function Nm(t) {
        return t * t;
      }
      function $m(t) {
        return t * t * t;
      }
      function Im(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var r = t * t, o = r * t;
        return 4 * (t < 0.5 ? o : 3 * (t - r) + o - 0.75);
      }
      function Fm(t) {
        return function(r) {
          return Math.pow(r, t);
        };
      }
      function qm(t) {
        return 1 - Math.cos(t * at);
      }
      function zm(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function jm(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Um(t, r) {
        var o;
        return arguments.length < 2 && (r = 0.45), arguments.length ? o = r / Yt * Math.asin(1 / t) : (t = 1, o = r / 4), function(a) {
          return 1 + t * Math.pow(2, -10 * a) * Math.sin((a - o) * Yt / r);
        };
      }
      function Bm(t) {
        return t || (t = 1.70158), function(r) {
          return r * r * ((t + 1) * r - t);
        };
      }
      function Vm(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      n.interpolateHcl = Hm;
      function Hm(t, r) {
        t = n.hcl(t), r = n.hcl(r);
        var o = t.h, a = t.c, l = t.l, u = r.h - o, p = r.c - a, d = r.l - l;
        return isNaN(p) && (p = 0, a = isNaN(a) ? r.c : a), isNaN(u) ? (u = 0, o = isNaN(o) ? r.h : o) : u > 180 ? u -= 360 : u < -180 && (u += 360), function(f) {
          return Be(o + u * f, a + p * f, l + d * f) + "";
        };
      }
      n.interpolateHsl = Wm;
      function Wm(t, r) {
        t = n.hsl(t), r = n.hsl(r);
        var o = t.h, a = t.s, l = t.l, u = r.h - o, p = r.s - a, d = r.l - l;
        return isNaN(p) && (p = 0, a = isNaN(a) ? r.s : a), isNaN(u) ? (u = 0, o = isNaN(o) ? r.h : o) : u > 180 ? u -= 360 : u < -180 && (u += 360), function(f) {
          return Mn(o + u * f, a + p * f, l + d * f) + "";
        };
      }
      n.interpolateLab = Ym;
      function Ym(t, r) {
        t = n.lab(t), r = n.lab(r);
        var o = t.l, a = t.a, l = t.b, u = r.l - o, p = r.a - a, d = r.b - l;
        return function(f) {
          return hu(o + u * f, a + p * f, l + d * f) + "";
        };
      }
      n.interpolateRound = Dc;
      function Dc(t, r) {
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
          return new Mc(a ? a.matrix : Km);
        })(t);
      };
      function Mc(t) {
        var r = [t.a, t.b], o = [t.c, t.d], a = Tc(r), l = Rc(r, o), u = Tc(Gm(o, r, -l)) || 0;
        r[0] * o[1] < o[0] * r[1] && (r[0] *= -1, r[1] *= -1, a *= -1, l *= -1), this.rotate = (a ? Math.atan2(r[1], r[0]) : Math.atan2(-o[0], o[1])) * et, this.translate = [t.e, t.f], this.scale = [a, u], this.skew = u ? Math.atan2(l, u) * et : 0;
      }
      Mc.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function Rc(t, r) {
        return t[0] * r[0] + t[1] * r[1];
      }
      function Tc(t) {
        var r = Math.sqrt(Rc(t, t));
        return r && (t[0] /= r, t[1] /= r), r;
      }
      function Gm(t, r, o) {
        return t[0] += o * r[0], t[1] += o * r[1], t;
      }
      var Km = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      n.interpolateTransform = Pc;
      function To(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Xm(t, r, o, a) {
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
      function Qm(t, r, o, a) {
        t !== r ? (t - r > 180 ? r += 360 : r - t > 180 && (t += 360), a.push({
          i: o.push(To(o) + "rotate(", null, ")") - 2,
          x: Sr(t, r)
        })) : r && o.push(To(o) + "rotate(" + r + ")");
      }
      function Jm(t, r, o, a) {
        t !== r ? a.push({
          i: o.push(To(o) + "skewX(", null, ")") - 2,
          x: Sr(t, r)
        }) : r && o.push(To(o) + "skewX(" + r + ")");
      }
      function Zm(t, r, o, a) {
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
      function Pc(t, r) {
        var o = [], a = [];
        return t = n.transform(t), r = n.transform(r), Xm(t.translate, r.translate, o, a), Qm(t.rotate, r.rotate, o, a), Jm(t.skew, r.skew, o, a), Zm(t.scale, r.scale, o, a), t = r = null, function(l) {
          for (var u = -1, p = a.length, d; ++u < p; ) o[(d = a[u]).i] = d.x(l);
          return o.join("");
        };
      }
      function tg(t, r) {
        return r = (r -= t = +t) || 1 / r, function(o) {
          return (o - t) / r;
        };
      }
      function eg(t, r) {
        return r = (r -= t = +t) || 1 / r, function(o) {
          return Math.max(0, Math.min(1, (o - t) / r));
        };
      }
      n.layout = {}, n.layout.bundle = function() {
        return function(t) {
          for (var r = [], o = -1, a = t.length; ++o < a; ) r.push(ng(t[o]));
          return r;
        };
      };
      function ng(t) {
        for (var r = t.source, o = t.target, a = rg(r, o), l = [r]; r !== a; )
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
      function rg(t, r) {
        if (t === r) return t;
        for (var o = Lc(t), a = Lc(r), l = o.pop(), u = a.pop(), p = null; l === u; )
          p = l, l = o.pop(), u = a.pop();
        return p;
      }
      n.layout.chord = function() {
        var t = {}, r, o, a, l, u = 0, p, d, f;
        function b() {
          var x = {}, S = [], I = n.range(l), Y = [], M, P, F, G, z;
          for (r = [], o = [], M = 0, G = -1; ++G < l; ) {
            for (P = 0, z = -1; ++z < l; )
              P += a[G][z];
            S.push(P), Y.push(n.range(l)), M += P;
          }
          for (p && I.sort(function(Gt, $t) {
            return p(S[Gt], S[$t]);
          }), d && Y.forEach(function(Gt, $t) {
            Gt.sort(function(qt, ht) {
              return d(a[$t][qt], a[$t][ht]);
            });
          }), M = (Yt - u * l) / M, P = 0, G = -1; ++G < l; ) {
            for (F = P, z = -1; ++z < l; ) {
              var V = I[G], lt = Y[V][z], st = a[V][lt], ot = P, nt = P += st * M;
              x[V + "-" + lt] = {
                index: V,
                subindex: lt,
                startAngle: ot,
                endAngle: nt,
                value: st
              };
            }
            o[V] = {
              index: V,
              startAngle: F,
              endAngle: P,
              value: S[V]
            }, P += u;
          }
          for (G = -1; ++G < l; )
            for (z = G - 1; ++z < l; ) {
              var kt = x[G + "-" + z], Ct = x[z + "-" + G];
              (kt.value || Ct.value) && r.push(kt.value < Ct.value ? {
                source: Ct,
                target: kt
              } : {
                source: kt,
                target: Ct
              });
            }
          f && _();
        }
        function _() {
          r.sort(function(x, S) {
            return f((x.source.value + x.target.value) / 2, (S.source.value + S.target.value) / 2);
          });
        }
        return t.matrix = function(x) {
          return arguments.length ? (l = (a = x) && a.length, r = o = null, t) : a;
        }, t.padding = function(x) {
          return arguments.length ? (u = x, r = o = null, t) : u;
        }, t.sortGroups = function(x) {
          return arguments.length ? (p = x, r = o = null, t) : p;
        }, t.sortSubgroups = function(x) {
          return arguments.length ? (d = x, r = null, t) : d;
        }, t.sortChords = function(x) {
          return arguments.length ? (f = x, r && _(), t) : f;
        }, t.chords = function() {
          return r || b(), r;
        }, t.groups = function() {
          return o || b(), o;
        }, t;
      }, n.layout.force = function() {
        var t = {}, r = n.dispatch("start", "tick", "end"), o, a = [1, 1], l, u, p = 0.9, d = lg, f = ug, b = -30, _ = cg, x = 0.1, S = 0.64, I = [], Y = [], M, P, F;
        function G(V) {
          return function(lt, st, ot, nt) {
            if (lt.point !== V) {
              var kt = lt.cx - V.x, Ct = lt.cy - V.y, Gt = nt - st, $t = kt * kt + Ct * Ct;
              if (Gt * Gt / S < $t) {
                if ($t < _) {
                  var qt = lt.charge / $t;
                  V.px -= kt * qt, V.py -= Ct * qt;
                }
                return !0;
              }
              if (lt.point && $t && $t < _) {
                var qt = lt.pointCharge / $t;
                V.px -= kt * qt, V.py -= Ct * qt;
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
          var V = I.length, lt = Y.length, st, ot, nt, kt, Ct, Gt, $t, qt, ht;
          for (ot = 0; ot < lt; ++ot)
            nt = Y[ot], kt = nt.source, Ct = nt.target, qt = Ct.x - kt.x, ht = Ct.y - kt.y, (Gt = qt * qt + ht * ht) && (Gt = u * P[ot] * ((Gt = Math.sqrt(Gt)) - M[ot]) / Gt, qt *= Gt, ht *= Gt, Ct.x -= qt * ($t = kt.weight + Ct.weight ? kt.weight / (kt.weight + Ct.weight) : 0.5), Ct.y -= ht * $t, kt.x += qt * ($t = 1 - $t), kt.y += ht * $t);
          if (($t = u * x) && (qt = a[0] / 2, ht = a[1] / 2, ot = -1, $t))
            for (; ++ot < V; )
              nt = I[ot], nt.x += (qt - nt.x) * $t, nt.y += (ht - nt.y) * $t;
          if (b)
            for (Ac(st = n.geom.quadtree(I), u, F), ot = -1; ++ot < V; )
              (nt = I[ot]).fixed || st.visit(G(nt));
          for (ot = -1; ++ot < V; )
            nt = I[ot], nt.fixed ? (nt.x = nt.px, nt.y = nt.py) : (nt.x -= (nt.px - (nt.px = nt.x)) * p, nt.y -= (nt.py - (nt.py = nt.y)) * p);
          r.tick({
            type: "tick",
            alpha: u
          });
        }, t.nodes = function(V) {
          return arguments.length ? (I = V, t) : I;
        }, t.links = function(V) {
          return arguments.length ? (Y = V, t) : Y;
        }, t.size = function(V) {
          return arguments.length ? (a = V, t) : a;
        }, t.linkDistance = function(V) {
          return arguments.length ? (d = typeof V == "function" ? V : +V, t) : d;
        }, t.distance = t.linkDistance, t.linkStrength = function(V) {
          return arguments.length ? (f = typeof V == "function" ? V : +V, t) : f;
        }, t.friction = function(V) {
          return arguments.length ? (p = +V, t) : p;
        }, t.charge = function(V) {
          return arguments.length ? (b = typeof V == "function" ? V : +V, t) : b;
        }, t.chargeDistance = function(V) {
          return arguments.length ? (_ = V * V, t) : Math.sqrt(_);
        }, t.gravity = function(V) {
          return arguments.length ? (x = +V, t) : x;
        }, t.theta = function(V) {
          return arguments.length ? (S = V * V, t) : Math.sqrt(S);
        }, t.alpha = function(V) {
          return arguments.length ? (V = +V, u ? V > 0 ? u = V : (o.c = null, o.t = NaN, o = null, r.end({
            type: "end",
            alpha: u = 0
          })) : V > 0 && (r.start({
            type: "start",
            alpha: u = V
          }), o = Na(t.tick)), t) : u;
        }, t.start = function() {
          var V, lt = I.length, st = Y.length, ot = a[0], nt = a[1], kt, Ct;
          for (V = 0; V < lt; ++V)
            (Ct = I[V]).index = V, Ct.weight = 0;
          for (V = 0; V < st; ++V)
            Ct = Y[V], typeof Ct.source == "number" && (Ct.source = I[Ct.source]), typeof Ct.target == "number" && (Ct.target = I[Ct.target]), ++Ct.source.weight, ++Ct.target.weight;
          for (V = 0; V < lt; ++V)
            Ct = I[V], isNaN(Ct.x) && (Ct.x = Gt("x", ot)), isNaN(Ct.y) && (Ct.y = Gt("y", nt)), isNaN(Ct.px) && (Ct.px = Ct.x), isNaN(Ct.py) && (Ct.py = Ct.y);
          if (M = [], typeof d == "function") for (V = 0; V < st; ++V) M[V] = +d.call(this, Y[V], V);
          else for (V = 0; V < st; ++V) M[V] = d;
          if (P = [], typeof f == "function") for (V = 0; V < st; ++V) P[V] = +f.call(this, Y[V], V);
          else for (V = 0; V < st; ++V) P[V] = f;
          if (F = [], typeof b == "function") for (V = 0; V < lt; ++V) F[V] = +b.call(this, I[V], V);
          else for (V = 0; V < lt; ++V) F[V] = b;
          function Gt($t, qt) {
            if (!kt) {
              for (kt = new Array(lt), Tt = 0; Tt < lt; ++Tt)
                kt[Tt] = [];
              for (Tt = 0; Tt < st; ++Tt) {
                var ht = Y[Tt];
                kt[ht.source.index].push(ht.target), kt[ht.target.index].push(ht.source);
              }
            }
            for (var St = kt[V], Tt = -1, gt = St.length, Dt; ++Tt < gt; ) if (!isNaN(Dt = St[Tt][$t])) return Dt;
            return Math.random() * qt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (l || (l = n.behavior.drag().origin(yt).on("dragstart.force", og).on("drag.force", z).on("dragend.force", ag)), !arguments.length) return l;
          this.on("mouseover.force", ig).on("mouseout.force", sg).call(l);
        };
        function z(V) {
          V.px = n.event.x, V.py = n.event.y, t.resume();
        }
        return n.rebind(t, r, "on");
      };
      function og(t) {
        t.fixed |= 2;
      }
      function ag(t) {
        t.fixed &= -7;
      }
      function ig(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function sg(t) {
        t.fixed &= -5;
      }
      function Ac(t, r, o) {
        var a = 0, l = 0;
        if (t.charge = 0, !t.leaf)
          for (var u = t.nodes, p = u.length, d = -1, f; ++d < p; )
            f = u[d], f != null && (Ac(f, r, o), t.charge += f.charge, a += f.charge * f.cx, l += f.charge * f.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var b = r * o[t.point.index];
          t.charge += t.pointCharge = b, a += b * t.point.x, l += b * t.point.y;
        }
        t.cx = a / t.charge, t.cy = l / t.charge;
      }
      var lg = 20, ug = 1, cg = 1 / 0;
      n.layout.hierarchy = function() {
        var t = fg, r = dg, o = pg;
        function a(l) {
          var u = [l], p = [], d;
          for (l.depth = 0; (d = u.pop()) != null; )
            if (p.push(d), (b = r.call(a, d, d.depth)) && (f = b.length)) {
              for (var f, b, _; --f >= 0; )
                u.push(_ = b[f]), _.parent = d, _.depth = d.depth + 1;
              o && (d.value = 0), d.children = b;
            } else
              o && (d.value = +o.call(a, d, d.depth) || 0), delete d.children;
          return mr(l, function(x) {
            var S, I;
            t && (S = x.children) && S.sort(t), o && (I = x.parent) && (I.value += x.value);
          }), p;
        }
        return a.sort = function(l) {
          return arguments.length ? (t = l, a) : t;
        }, a.children = function(l) {
          return arguments.length ? (r = l, a) : r;
        }, a.value = function(l) {
          return arguments.length ? (o = l, a) : o;
        }, a.revalue = function(l) {
          return o && (sa(l, function(u) {
            u.children && (u.value = 0);
          }), mr(l, function(u) {
            var p;
            u.children || (u.value = +o.call(a, u, u.depth) || 0), (p = u.parent) && (p.value += u.value);
          })), l;
        }, a;
      };
      function ia(t, r) {
        return n.rebind(t, r, "sort", "children", "value"), t.nodes = t, t.links = hg, t;
      }
      function sa(t, r) {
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
      function dg(t) {
        return t.children;
      }
      function pg(t) {
        return t.value;
      }
      function fg(t, r) {
        return r.value - t.value;
      }
      function hg(t) {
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
          if (u.x = p, u.y = u.depth * f, u.dx = d, u.dy = f, b && (x = b.length)) {
            var _ = -1, x, S, I;
            for (d = u.value ? d / u.value : 0; ++_ < x; )
              o(S = b[_], p, I = S.value * d, f), p += I;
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
        }, ia(l, t);
      }, n.layout.pie = function() {
        var t = Number, r = Nc, o = 0, a = Yt, l = 0;
        function u(p) {
          var d = p.length, f = p.map(function(G, z) {
            return +t.call(u, G, z);
          }), b = +(typeof o == "function" ? o.apply(this, arguments) : o), _ = (typeof a == "function" ? a.apply(this, arguments) : a) - b, x = Math.min(Math.abs(_) / d, +(typeof l == "function" ? l.apply(this, arguments) : l)), S = x * (_ < 0 ? -1 : 1), I = n.sum(f), Y = I ? (_ - d * S) / I : 0, M = n.range(d), P = [], F;
          return r != null && M.sort(r === Nc ? function(G, z) {
            return f[z] - f[G];
          } : function(G, z) {
            return r(p[G], p[z]);
          }), M.forEach(function(G) {
            P[G] = {
              data: p[G],
              value: F = f[G],
              startAngle: b,
              endAngle: b += F * Y + S,
              padAngle: x
            };
          }), P;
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
      var Nc = {};
      n.layout.stack = function() {
        var t = yt, r = $s, o = Is, a = bg, l = mg, u = gg;
        function p(d, f) {
          if (!(Y = d.length)) return d;
          var b = d.map(function(G, z) {
            return t.call(p, G, z);
          }), _ = b.map(function(G) {
            return G.map(function(z, V) {
              return [l.call(p, z, V), u.call(p, z, V)];
            });
          }), x = r.call(p, _, f);
          b = n.permute(b, x), _ = n.permute(_, x);
          var S = o.call(p, _, f), I = b[0].length, Y, M, P, F;
          for (P = 0; P < I; ++P)
            for (a.call(p, b[0][P], F = S[P], _[0][P][1]), M = 1; M < Y; ++M)
              a.call(p, b[M][P], F += _[M - 1][P][1], _[M][P][1]);
          return d;
        }
        return p.values = function(d) {
          return arguments.length ? (t = d, p) : t;
        }, p.order = function(d) {
          return arguments.length ? (r = typeof d == "function" ? d : yg.get(d) || $s, p) : r;
        }, p.offset = function(d) {
          return arguments.length ? (o = typeof d == "function" ? d : _g.get(d) || Is, p) : o;
        }, p.x = function(d) {
          return arguments.length ? (l = d, p) : l;
        }, p.y = function(d) {
          return arguments.length ? (u = d, p) : u;
        }, p.out = function(d) {
          return arguments.length ? (a = d, p) : a;
        }, p;
      };
      function mg(t) {
        return t.x;
      }
      function gg(t) {
        return t.y;
      }
      function bg(t, r, o) {
        t.y0 = r, t.y = o;
      }
      var yg = n.map({
        "inside-out": function(t) {
          var r = t.length, o, a, l = t.map(vg), u = t.map(wg), p = n.range(r).sort(function(x, S) {
            return l[x] - l[S];
          }), d = 0, f = 0, b = [], _ = [];
          for (o = 0; o < r; ++o)
            a = p[o], d < f ? (d += u[a], b.push(a)) : (f += u[a], _.push(a));
          return _.reverse().concat(b);
        },
        reverse: function(t) {
          return n.range(t.length).reverse();
        },
        default: $s
      }), _g = n.map({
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
          var r = t.length, o = t[0], a = o.length, l, u, p, d, f, b, _, x, S, I = [];
          for (I[0] = x = S = 0, u = 1; u < a; ++u) {
            for (l = 0, d = 0; l < r; ++l) d += t[l][u][1];
            for (l = 0, f = 0, _ = o[u][0] - o[u - 1][0]; l < r; ++l) {
              for (p = 0, b = (t[l][u][1] - t[l][u - 1][1]) / (2 * _); p < l; ++p)
                b += (t[p][u][1] - t[p][u - 1][1]) / _;
              f += b * t[l][u][1];
            }
            I[u] = x -= d ? f / d * _ : 0, x < S && (S = x);
          }
          for (u = 0; u < a; ++u) I[u] -= S;
          return I;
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
        zero: Is
      });
      function $s(t) {
        return n.range(t.length);
      }
      function Is(t) {
        for (var r = -1, o = t[0].length, a = []; ++r < o; ) a[r] = 0;
        return a;
      }
      function vg(t) {
        for (var r = 1, o = 0, a = t[0][1], l, u = t.length; r < u; ++r)
          (l = t[r][1]) > a && (o = r, a = l);
        return o;
      }
      function wg(t) {
        return t.reduce(xg, 0);
      }
      function xg(t, r) {
        return t + r[1];
      }
      n.layout.histogram = function() {
        var t = !0, r = Number, o = Eg, a = kg;
        function l(u, S) {
          for (var d = [], f = u.map(r, this), b = o.call(this, f, S), _ = a.call(this, b, f, S), x, S = -1, I = f.length, Y = _.length - 1, M = t ? 1 : 1 / I, P; ++S < Y; )
            x = d[S] = [], x.dx = _[S + 1] - (x.x = _[S]), x.y = 0;
          if (Y > 0)
            for (S = -1; ++S < I; )
              P = f[S], P >= b[0] && P <= b[1] && (x = d[n.bisect(_, P, 1, Y) - 1], x.y += M, x.push(u[S]));
          return d;
        }
        return l.value = function(u) {
          return arguments.length ? (r = u, l) : r;
        }, l.range = function(u) {
          return arguments.length ? (o = je(u), l) : o;
        }, l.bins = function(u) {
          return arguments.length ? (a = typeof u == "number" ? function(p) {
            return $c(p, u);
          } : je(u), l) : a;
        }, l.frequency = function(u) {
          return arguments.length ? (t = !!u, l) : t;
        }, l;
      };
      function kg(t, r) {
        return $c(t, Math.ceil(Math.log(r.length) / Math.LN2 + 1));
      }
      function $c(t, r) {
        for (var o = -1, a = +t[0], l = (t[1] - a) / r, u = []; ++o <= r; ) u[o] = l * o + a;
        return u;
      }
      function Eg(t) {
        return [n.min(t), n.max(t)];
      }
      n.layout.pack = function() {
        var t = n.layout.hierarchy().sort(Sg), r = 0, o = [1, 1], a;
        function l(u, p) {
          var d = t.call(this, u, p), f = d[0], b = o[0], _ = o[1], x = a == null ? Math.sqrt : typeof a == "function" ? a : function() {
            return a;
          };
          if (f.x = f.y = 0, mr(f, function(I) {
            I.r = +x(I.value);
          }), mr(f, qc), r) {
            var S = r * (a ? 1 : Math.max(2 * f.r / b, 2 * f.r / _)) / 2;
            mr(f, function(I) {
              I.r += S;
            }), mr(f, qc), mr(f, function(I) {
              I.r -= S;
            });
          }
          return zc(f, b / 2, _ / 2, a ? 1 : 1 / Math.max(2 * f.r / b, 2 * f.r / _)), d;
        }
        return l.size = function(u) {
          return arguments.length ? (o = u, l) : o;
        }, l.radius = function(u) {
          return arguments.length ? (a = u == null || typeof u == "function" ? u : +u, l) : a;
        }, l.padding = function(u) {
          return arguments.length ? (r = +u, l) : r;
        }, ia(l, t);
      };
      function Sg(t, r) {
        return t.value - r.value;
      }
      function Fs(t, r) {
        var o = t._pack_next;
        t._pack_next = r, r._pack_prev = t, r._pack_next = o, o._pack_prev = r;
      }
      function Ic(t, r) {
        t._pack_next = r, r._pack_prev = t;
      }
      function Fc(t, r) {
        var o = r.x - t.x, a = r.y - t.y, l = t.r + r.r;
        return 0.999 * l * l > o * o + a * a;
      }
      function qc(t) {
        if (!(r = t.children) || !(S = r.length)) return;
        var r, o = 1 / 0, a = -1 / 0, l = 1 / 0, u = -1 / 0, p, d, f, b, _, x, S;
        function I(V) {
          o = Math.min(V.x - V.r, o), a = Math.max(V.x + V.r, a), l = Math.min(V.y - V.r, l), u = Math.max(V.y + V.r, u);
        }
        if (r.forEach(Cg), p = r[0], p.x = -p.r, p.y = 0, I(p), S > 1 && (d = r[1], d.x = d.r, d.y = 0, I(d), S > 2))
          for (f = r[2], jc(p, d, f), I(f), Fs(p, f), p._pack_prev = f, Fs(f, d), d = p._pack_next, b = 3; b < S; b++) {
            jc(p, d, f = r[b]);
            var Y = 0, M = 1, P = 1;
            for (_ = d._pack_next; _ !== d; _ = _._pack_next, M++)
              if (Fc(_, f)) {
                Y = 1;
                break;
              }
            if (Y == 1)
              for (x = p._pack_prev; x !== _._pack_prev && !Fc(x, f); x = x._pack_prev, P++)
                ;
            Y ? (M < P || M == P && d.r < p.r ? Ic(p, d = _) : Ic(p = x, d), b--) : (Fs(p, f), d = f, I(f));
          }
        var F = (o + a) / 2, G = (l + u) / 2, z = 0;
        for (b = 0; b < S; b++)
          f = r[b], f.x -= F, f.y -= G, z = Math.max(z, f.r + Math.sqrt(f.x * f.x + f.y * f.y));
        t.r = z, r.forEach(Og);
      }
      function Cg(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Og(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function zc(t, r, o, a) {
        var l = t.children;
        if (t.x = r += a * t.x, t.y = o += a * t.y, t.r *= a, l)
          for (var u = -1, p = l.length; ++u < p; ) zc(l[u], r, o, a);
      }
      function jc(t, r, o) {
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
        var t = n.layout.hierarchy().sort(null).value(null), r = Uc, o = [1, 1], a = null;
        function l(_, x) {
          var S = t.call(this, _, x), I = S[0], Y = u(I);
          if (mr(Y, p), Y.parent.m = -Y.z, sa(Y, d), a) sa(I, b);
          else {
            var M = I, P = I, F = I;
            sa(I, function(lt) {
              lt.x < M.x && (M = lt), lt.x > P.x && (P = lt), lt.depth > F.depth && (F = lt);
            });
            var G = r(M, P) / 2 - M.x, z = o[0] / (P.x + r(P, M) / 2 + G), V = o[1] / (F.depth || 1);
            sa(I, function(lt) {
              lt.x = (lt.x + G) * z, lt.y = lt.depth * V;
            });
          }
          return S;
        }
        function u(_) {
          for (var x = {
            A: null,
            children: [_]
          }, S = [x], I; (I = S.pop()) != null; )
            for (var Y = I.children, M, P = 0, F = Y.length; P < F; ++P)
              S.push((Y[P] = M = {
                _: Y[P],
                parent: I,
                children: (M = Y[P].children) && M.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: P
              }).a = M);
          return x.children[0];
        }
        function p(_) {
          var x = _.children, S = _.parent.children, I = _.i ? S[_.i - 1] : null;
          if (x.length) {
            Mg(_);
            var Y = (x[0].z + x[x.length - 1].z) / 2;
            I ? (_.z = I.z + r(_._, I._), _.m = _.z - Y) : _.z = Y;
          } else I && (_.z = I.z + r(_._, I._));
          _.parent.A = f(_, I, _.parent.A || S[0]);
        }
        function d(_) {
          _._.x = _.z + _.parent.m, _.m += _.parent.m;
        }
        function f(_, x, S) {
          if (x) {
            for (var I = _, Y = _, M = x, P = I.parent.children[0], F = I.m, G = Y.m, z = M.m, V = P.m, lt; M = zs(M), I = qs(I), M && I; )
              P = qs(P), Y = zs(Y), Y.a = _, lt = M.z + z - I.z - F + r(M._, I._), lt > 0 && (Dg(Rg(M, _, S), _, lt), F += lt, G += lt), z += M.m, F += I.m, V += P.m, G += Y.m;
            M && !zs(Y) && (Y.t = M, Y.m += z - G), I && !qs(P) && (P.t = I, P.m += F - V, S = _);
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
        }, ia(l, t);
      };
      function Uc(t, r) {
        return t.parent == r.parent ? 1 : 2;
      }
      function qs(t) {
        var r = t.children;
        return r.length ? r[0] : t.t;
      }
      function zs(t) {
        var r = t.children, o;
        return (o = r.length) ? r[o - 1] : t.t;
      }
      function Dg(t, r, o) {
        var a = o / (r.i - t.i);
        r.c -= a, r.s += o, t.c += a, r.z += o, r.m += o;
      }
      function Mg(t) {
        for (var r = 0, o = 0, a = t.children, l = a.length, u; --l >= 0; )
          u = a[l], u.z += r, u.m += r, r += u.s + (o += u.c);
      }
      function Rg(t, r, o) {
        return t.a.parent === r.parent ? t.a : o;
      }
      n.layout.cluster = function() {
        var t = n.layout.hierarchy().sort(null).value(null), r = Uc, o = [1, 1], a = !1;
        function l(u, p) {
          var d = t.call(this, u, p), f = d[0], b, _ = 0;
          mr(f, function(M) {
            var P = M.children;
            P && P.length ? (M.x = Pg(P), M.y = Tg(P)) : (M.x = b ? _ += r(M, b) : 0, M.y = 0, b = M);
          });
          var x = Bc(f), S = Vc(f), I = x.x - r(x, S) / 2, Y = S.x + r(S, x) / 2;
          return mr(f, a ? function(M) {
            M.x = (M.x - f.x) * o[0], M.y = (f.y - M.y) * o[1];
          } : function(M) {
            M.x = (M.x - I) / (Y - I) * o[0], M.y = (1 - (f.y ? M.y / f.y : 1)) * o[1];
          }), d;
        }
        return l.separation = function(u) {
          return arguments.length ? (r = u, l) : r;
        }, l.size = function(u) {
          return arguments.length ? (a = (o = u) == null, l) : a ? null : o;
        }, l.nodeSize = function(u) {
          return arguments.length ? (a = (o = u) != null, l) : a ? o : null;
        }, ia(l, t);
      };
      function Tg(t) {
        return 1 + n.max(t, function(r) {
          return r.y;
        });
      }
      function Pg(t) {
        return t.reduce(function(r, o) {
          return r + o.x;
        }, 0) / t.length;
      }
      function Bc(t) {
        var r = t.children;
        return r && r.length ? Bc(r[0]) : t;
      }
      function Vc(t) {
        var r = t.children, o;
        return r && (o = r.length) ? Vc(r[o - 1]) : t;
      }
      n.layout.treemap = function() {
        var t = n.layout.hierarchy(), r = Math.round, o = [1, 1], a = null, l = js, u = !1, p, d = "squarify", f = 0.5 * (1 + Math.sqrt(5));
        function b(M, P) {
          for (var F = -1, G = M.length, z, V; ++F < G; )
            V = (z = M[F]).value * (P < 0 ? 0 : P), z.area = isNaN(V) || V <= 0 ? 0 : V;
        }
        function _(M) {
          var P = M.children;
          if (P && P.length) {
            var F = l(M), G = [], z = P.slice(), V, lt = 1 / 0, st, ot = d === "slice" ? F.dx : d === "dice" ? F.dy : d === "slice-dice" ? M.depth & 1 ? F.dy : F.dx : Math.min(F.dx, F.dy), nt;
            for (b(z, F.dx * F.dy / M.value), G.area = 0; (nt = z.length) > 0; )
              G.push(V = z[nt - 1]), G.area += V.area, d !== "squarify" || (st = S(G, ot)) <= lt ? (z.pop(), lt = st) : (G.area -= G.pop().area, I(G, ot, F, !1), ot = Math.min(F.dx, F.dy), G.length = G.area = 0, lt = 1 / 0);
            G.length && (I(G, ot, F, !0), G.length = G.area = 0), P.forEach(_);
          }
        }
        function x(M) {
          var P = M.children;
          if (P && P.length) {
            var F = l(M), G = P.slice(), z, V = [];
            for (b(G, F.dx * F.dy / M.value), V.area = 0; z = G.pop(); )
              V.push(z), V.area += z.area, z.z != null && (I(V, z.z ? F.dx : F.dy, F, !G.length), V.length = V.area = 0);
            P.forEach(x);
          }
        }
        function S(M, P) {
          for (var F = M.area, G, z = 0, V = 1 / 0, lt = -1, st = M.length; ++lt < st; )
            (G = M[lt].area) && (G < V && (V = G), G > z && (z = G));
          return F *= F, P *= P, F ? Math.max(P * z * f / F, F / (P * V * f)) : 1 / 0;
        }
        function I(M, P, F, G) {
          var z = -1, V = M.length, lt = F.x, st = F.y, ot = P ? r(M.area / P) : 0, nt;
          if (P == F.dx) {
            for ((G || ot > F.dy) && (ot = F.dy); ++z < V; )
              nt = M[z], nt.x = lt, nt.y = st, nt.dy = ot, lt += nt.dx = Math.min(F.x + F.dx - lt, ot ? r(nt.area / ot) : 0);
            nt.z = !0, nt.dx += F.x + F.dx - lt, F.y += ot, F.dy -= ot;
          } else {
            for ((G || ot > F.dx) && (ot = F.dx); ++z < V; )
              nt = M[z], nt.x = lt, nt.y = st, nt.dx = ot, st += nt.dy = Math.min(F.y + F.dy - st, ot ? r(nt.area / ot) : 0);
            nt.z = !1, nt.dy += F.y + F.dy - st, F.x += ot, F.dx -= ot;
          }
        }
        function Y(M) {
          var P = p || t(M), F = P[0];
          return F.x = F.y = 0, F.value ? (F.dx = o[0], F.dy = o[1]) : F.dx = F.dy = 0, p && t.revalue(F), b([F], F.dx * F.dy / F.value), (p ? x : _)(F), u && (p = P), P;
        }
        return Y.size = function(M) {
          return arguments.length ? (o = M, Y) : o;
        }, Y.padding = function(M) {
          if (!arguments.length) return a;
          function P(z) {
            var V = M.call(Y, z, z.depth);
            return V == null ? js(z) : Hc(z, typeof V == "number" ? [V, V, V, V] : V);
          }
          function F(z) {
            return Hc(z, M);
          }
          var G;
          return l = (a = M) == null ? js : (G = typeof M) == "function" ? P : (G === "number" && (M = [M, M, M, M]), F), Y;
        }, Y.round = function(M) {
          return arguments.length ? (r = M ? Math.round : Number, Y) : r != Number;
        }, Y.sticky = function(M) {
          return arguments.length ? (u = M, p = null, Y) : u;
        }, Y.ratio = function(M) {
          return arguments.length ? (f = M, Y) : f;
        }, Y.mode = function(M) {
          return arguments.length ? (d = M + "", Y) : d;
        }, ia(Y, t);
      };
      function js(t) {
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
      function Po(t) {
        var r = t[0], o = t[t.length - 1];
        return r < o ? [r, o] : [o, r];
      }
      function si(t) {
        return t.rangeExtent ? t.rangeExtent() : Po(t.range());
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
      function Wc(t) {
        return t ? {
          floor: function(r) {
            return Math.floor(r / t) * t;
          },
          ceil: function(r) {
            return Math.ceil(r / t) * t;
          }
        } : Ag;
      }
      var Ag = {
        floor: yt,
        ceil: yt
      };
      function Ng(t, r, o, a) {
        var l = [], u = [], p = 0, d = Math.min(t.length, r.length) - 1;
        for (t[d] < t[0] && (t = t.slice().reverse(), r = r.slice().reverse()); ++p <= d; )
          l.push(o(t[p - 1], t[p])), u.push(a(r[p - 1], r[p]));
        return function(f) {
          var b = n.bisect(t, f, 1, d) - 1;
          return u[b](l[b](f));
        };
      }
      n.scale.linear = function() {
        return Yc([0, 1], [0, 1], oo, !1);
      };
      function Yc(t, r, o, a) {
        var l, u;
        function p() {
          var f = Math.min(t.length, r.length) > 2 ? Ng : Lg, b = a ? eg : tg;
          return l = f(t, r, b, o), u = f(r, t, b, oo), d;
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
          return d.range(f).interpolate(Dc);
        }, d.clamp = function(f) {
          return arguments.length ? (a = f, p()) : a;
        }, d.interpolate = function(f) {
          return arguments.length ? (o = f, p()) : o;
        }, d.ticks = function(f) {
          return Bs(t, f);
        }, d.tickFormat = function(f, b) {
          return Vs(t, f, b);
        }, d.nice = function(f) {
          return Gc(t, f), p();
        }, d.copy = function() {
          return Yc(t, r, o, a);
        }, p();
      }
      function Us(t, r) {
        return n.rebind(t, r, "range", "rangeRound", "interpolate", "clamp");
      }
      function Gc(t, r) {
        return li(t, Wc(Lo(t, r)[2])), li(t, Wc(Lo(t, r)[2])), t;
      }
      function Lo(t, r) {
        r == null && (r = 10);
        var o = Po(t), a = o[1] - o[0], l = Math.pow(10, Math.floor(Math.log(a / r) / Math.LN10)), u = r / a * l;
        return u <= 0.15 ? l *= 10 : u <= 0.35 ? l *= 5 : u <= 0.75 && (l *= 2), o[0] = Math.ceil(o[0] / l) * l, o[1] = Math.floor(o[1] / l) * l + l * 0.5, o[2] = l, o;
      }
      function Bs(t, r) {
        return n.range.apply(n, Lo(t, r));
      }
      function Vs(t, r, o) {
        var a = Lo(t, r);
        if (o) {
          var l = ku.exec(o);
          if (l.shift(), l[8] === "s") {
            var u = n.formatPrefix(Math.max(O(a[0]), O(a[1])));
            return l[7] || (l[7] = "." + ui(u.scale(a[2]))), l[8] = "f", o = n.format(l.join("")), function(p) {
              return o(u.scale(p)) + u.symbol;
            };
          }
          l[7] || (l[7] = "." + Ig(l[8], a)), o = l.join("");
        } else
          o = ",." + ui(a[2]) + "f";
        return n.format(o);
      }
      var $g = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function ui(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Ig(t, r) {
        var o = ui(r[2]);
        return t in $g ? Math.abs(o - ui(Math.max(O(r[0]), O(r[1])))) + +(t !== "e") : o - (t === "%") * 2;
      }
      n.scale.log = function() {
        return Kc(n.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Kc(t, r, o, a) {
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
          var d = li(a.map(l), o ? Math : Fg);
          return t.domain(d), a = d.map(u), p;
        }, p.ticks = function() {
          var d = Po(a), f = [], b = d[0], _ = d[1], x = Math.floor(l(b)), S = Math.ceil(l(_)), I = r % 1 ? 2 : r;
          if (isFinite(S - x)) {
            if (o) {
              for (; x < S; x++) for (var Y = 1; Y < I; Y++) f.push(u(x) * Y);
              f.push(u(x));
            } else
              for (f.push(u(x)); x++ < S; ) for (var Y = I - 1; Y > 0; Y--) f.push(u(x) * Y);
            for (x = 0; f[x] < b; x++)
              ;
            for (S = f.length; f[S - 1] > _; S--)
              ;
            f = f.slice(x, S);
          }
          return f;
        }, p.tickFormat = function(d, f) {
          if (!arguments.length) return Xc;
          arguments.length < 2 ? f = Xc : typeof f != "function" && (f = n.format(f));
          var b = Math.max(1, r * d / p.ticks().length);
          return function(_) {
            var x = _ / u(Math.round(l(_)));
            return x * r < r - 0.5 && (x *= r), x <= b ? f(_) : "";
          };
        }, p.copy = function() {
          return Kc(t.copy(), r, o, a);
        }, Us(p, t);
      }
      var Xc = n.format(".0e"), Fg = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      n.scale.pow = function() {
        return Qc(n.scale.linear(), 1, [0, 1]);
      };
      function Qc(t, r, o) {
        var a = ci(r), l = ci(1 / r);
        function u(p) {
          return t(a(p));
        }
        return u.invert = function(p) {
          return l(t.invert(p));
        }, u.domain = function(p) {
          return arguments.length ? (t.domain((o = p.map(Number)).map(a)), u) : o;
        }, u.ticks = function(p) {
          return Bs(o, p);
        }, u.tickFormat = function(p, d) {
          return Vs(o, p, d);
        }, u.nice = function(p) {
          return u.domain(Gc(o, p));
        }, u.exponent = function(p) {
          return arguments.length ? (a = ci(r = p), l = ci(1 / r), t.domain(o.map(a)), u) : r;
        }, u.copy = function() {
          return Qc(t.copy(), r, o);
        }, Us(u, t);
      }
      function ci(t) {
        return function(r) {
          return r < 0 ? -Math.pow(-r, t) : Math.pow(r, t);
        };
      }
      n.scale.sqrt = function() {
        return n.scale.pow().exponent(0.5);
      }, n.scale.ordinal = function() {
        return Jc([], {
          t: "range",
          a: [[]]
        });
      };
      function Jc(t, r) {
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
          t = [], o = new ut();
          for (var f = -1, b = d.length, _; ++f < b; ) o.has(_ = d[f]) || o.set(_, t.push(_));
          return u[r.t].apply(u, r.a);
        }, u.range = function(d) {
          return arguments.length ? (a = d, l = 0, r = {
            t: "range",
            a: arguments
          }, u) : a;
        }, u.rangePoints = function(d, f) {
          arguments.length < 2 && (f = 0);
          var b = d[0], _ = d[1], x = t.length < 2 ? (b = (b + _) / 2, 0) : (_ - b) / (t.length - 1 + f);
          return a = p(b + x * f / 2, x), l = 0, r = {
            t: "rangePoints",
            a: arguments
          }, u;
        }, u.rangeRoundPoints = function(d, f) {
          arguments.length < 2 && (f = 0);
          var b = d[0], _ = d[1], x = t.length < 2 ? (b = _ = Math.round((b + _) / 2), 0) : (_ - b) / (t.length - 1 + f) | 0;
          return a = p(b + Math.round(x * f / 2 + (_ - b - (t.length - 1 + f) * x) / 2), x), l = 0, r = {
            t: "rangeRoundPoints",
            a: arguments
          }, u;
        }, u.rangeBands = function(d, f, b) {
          arguments.length < 2 && (f = 0), arguments.length < 3 && (b = f);
          var _ = d[1] < d[0], x = d[_ - 0], S = d[1 - _], I = (S - x) / (t.length - f + 2 * b);
          return a = p(x + I * b, I), _ && a.reverse(), l = I * (1 - f), r = {
            t: "rangeBands",
            a: arguments
          }, u;
        }, u.rangeRoundBands = function(d, f, b) {
          arguments.length < 2 && (f = 0), arguments.length < 3 && (b = f);
          var _ = d[1] < d[0], x = d[_ - 0], S = d[1 - _], I = Math.floor((S - x) / (t.length - f + 2 * b));
          return a = p(x + Math.round((S - x - (t.length - f) * I) / 2), I), _ && a.reverse(), l = Math.round(I * (1 - f)), r = {
            t: "rangeRoundBands",
            a: arguments
          }, u;
        }, u.rangeBand = function() {
          return l;
        }, u.rangeExtent = function() {
          return Po(r.a[0]);
        }, u.copy = function() {
          return Jc(t, r);
        }, u.domain(t);
      }
      n.scale.category10 = function() {
        return n.scale.ordinal().range(qg);
      }, n.scale.category20 = function() {
        return n.scale.ordinal().range(zg);
      }, n.scale.category20b = function() {
        return n.scale.ordinal().range(jg);
      }, n.scale.category20c = function() {
        return n.scale.ordinal().range(Ug);
      };
      var qg = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Oa), zg = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Oa), jg = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Oa), Ug = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Oa);
      n.scale.quantile = function() {
        return Zc([], []);
      };
      function Zc(t, r) {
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
          return arguments.length ? (t = u.map(L).filter(W).sort(E), a()) : t;
        }, l.range = function(u) {
          return arguments.length ? (r = u, a()) : r;
        }, l.quantiles = function() {
          return o;
        }, l.invertExtent = function(u) {
          return u = r.indexOf(u), u < 0 ? [NaN, NaN] : [u > 0 ? o[u - 1] : t[0], u < o.length ? o[u] : t[t.length - 1]];
        }, l.copy = function() {
          return Zc(t, r);
        }, a();
      }
      n.scale.quantize = function() {
        return td(0, 1, [0, 1]);
      };
      function td(t, r, o) {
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
          return td(t, r, o);
        }, p();
      }
      n.scale.threshold = function() {
        return ed([0.5], [0, 1]);
      };
      function ed(t, r) {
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
          return ed(t, r);
        }, o;
      }
      n.scale.identity = function() {
        return nd([0, 1]);
      };
      function nd(t) {
        function r(o) {
          return +o;
        }
        return r.invert = r, r.domain = r.range = function(o) {
          return arguments.length ? (t = o.map(r), r) : t;
        }, r.ticks = function(o) {
          return Bs(t, o);
        }, r.tickFormat = function(o, a) {
          return Vs(t, o, a);
        }, r.copy = function() {
          return nd(t);
        }, r;
      }
      n.svg = {};
      function Bg() {
        return 0;
      }
      n.svg.arc = function() {
        var t = Vg, r = Hg, o = Bg, a = di, l = rd, u = od, p = Wg;
        function d() {
          var b = Math.max(0, +t.apply(this, arguments)), _ = Math.max(0, +r.apply(this, arguments)), x = l.apply(this, arguments) - at, S = u.apply(this, arguments) - at, I = Math.abs(S - x), Y = x > S ? 0 : 1;
          if (_ < b && (M = _, _ = b, b = M), I >= X) return f(_, Y) + (b ? f(b, 1 - Y) : "") + "Z";
          var M, P, F, G, z = 0, V = 0, lt, st, ot, nt, kt, Ct, Gt, $t, qt = [];
          if ((G = (+p.apply(this, arguments) || 0) / 2) && (F = a === di ? Math.sqrt(b * b + _ * _) : +a.apply(this, arguments), Y || (V *= -1), _ && (V = me(F / _ * Math.sin(G))), b && (z = me(F / b * Math.sin(G)))), _) {
            lt = _ * Math.cos(x + V), st = _ * Math.sin(x + V), ot = _ * Math.cos(S - V), nt = _ * Math.sin(S - V);
            var ht = Math.abs(S - x - 2 * V) <= xt ? 0 : 1;
            if (V && pi(lt, st, ot, nt) === Y ^ ht) {
              var St = (x + S) / 2;
              lt = _ * Math.cos(St), st = _ * Math.sin(St), ot = nt = null;
            }
          } else
            lt = st = 0;
          if (b) {
            kt = b * Math.cos(S - z), Ct = b * Math.sin(S - z), Gt = b * Math.cos(x + z), $t = b * Math.sin(x + z);
            var Tt = Math.abs(x - S + 2 * z) <= xt ? 0 : 1;
            if (z && pi(kt, Ct, Gt, $t) === 1 - Y ^ Tt) {
              var gt = (x + S) / 2;
              kt = b * Math.cos(gt), Ct = b * Math.sin(gt), Gt = $t = null;
            }
          } else
            kt = Ct = 0;
          if (I > Lt && (M = Math.min(Math.abs(_ - b) / 2, +o.apply(this, arguments))) > 1e-3) {
            P = b < _ ^ Y ? 0 : 1;
            var Dt = M, Zt = M;
            if (I < xt) {
              var fe = Gt == null ? [kt, Ct] : ot == null ? [lt, st] : Ds([lt, st], [Gt, $t], [ot, nt], [kt, Ct]), _e = lt - fe[0], Ne = st - fe[1], Ve = ot - fe[0], Rn = nt - fe[1], Fn = 1 / Math.sin(Math.acos((_e * Ve + Ne * Rn) / (Math.sqrt(_e * _e + Ne * Ne) * Math.sqrt(Ve * Ve + Rn * Rn))) / 2), Tn = Math.sqrt(fe[0] * fe[0] + fe[1] * fe[1]);
              Zt = Math.min(M, (b - Tn) / (Fn - 1)), Dt = Math.min(M, (_ - Tn) / (Fn + 1));
            }
            if (ot != null) {
              var Un = fi(Gt == null ? [kt, Ct] : [Gt, $t], [lt, st], _, Dt, Y), En = fi([ot, nt], [kt, Ct], _, Dt, Y);
              M === Dt ? qt.push("M", Un[0], "A", Dt, ",", Dt, " 0 0,", P, " ", Un[1], "A", _, ",", _, " 0 ", 1 - Y ^ pi(Un[1][0], Un[1][1], En[1][0], En[1][1]), ",", Y, " ", En[1], "A", Dt, ",", Dt, " 0 0,", P, " ", En[0]) : qt.push("M", Un[0], "A", Dt, ",", Dt, " 0 1,", P, " ", En[0]);
            } else
              qt.push("M", lt, ",", st);
            if (Gt != null) {
              var Bn = fi([lt, st], [Gt, $t], b, -Zt, Y), so = fi([kt, Ct], ot == null ? [lt, st] : [ot, nt], b, -Zt, Y);
              M === Zt ? qt.push("L", so[0], "A", Zt, ",", Zt, " 0 0,", P, " ", so[1], "A", b, ",", b, " 0 ", Y ^ pi(so[1][0], so[1][1], Bn[1][0], Bn[1][1]), ",", 1 - Y, " ", Bn[1], "A", Zt, ",", Zt, " 0 0,", P, " ", Bn[0]) : qt.push("L", so[0], "A", Zt, ",", Zt, " 0 0,", P, " ", Bn[0]);
            } else
              qt.push("L", kt, ",", Ct);
          } else
            qt.push("M", lt, ",", st), ot != null && qt.push("A", _, ",", _, " 0 ", ht, ",", Y, " ", ot, ",", nt), qt.push("L", kt, ",", Ct), Gt != null && qt.push("A", b, ",", b, " 0 ", Tt, ",", 1 - Y, " ", Gt, ",", $t);
          return qt.push("Z"), qt.join("");
        }
        function f(b, _) {
          return "M0," + b + "A" + b + "," + b + " 0 1," + _ + " 0," + -b + "A" + b + "," + b + " 0 1," + _ + " 0," + b;
        }
        return d.innerRadius = function(b) {
          return arguments.length ? (t = je(b), d) : t;
        }, d.outerRadius = function(b) {
          return arguments.length ? (r = je(b), d) : r;
        }, d.cornerRadius = function(b) {
          return arguments.length ? (o = je(b), d) : o;
        }, d.padRadius = function(b) {
          return arguments.length ? (a = b == di ? di : je(b), d) : a;
        }, d.startAngle = function(b) {
          return arguments.length ? (l = je(b), d) : l;
        }, d.endAngle = function(b) {
          return arguments.length ? (u = je(b), d) : u;
        }, d.padAngle = function(b) {
          return arguments.length ? (p = je(b), d) : p;
        }, d.centroid = function() {
          var b = (+t.apply(this, arguments) + +r.apply(this, arguments)) / 2, _ = (+l.apply(this, arguments) + +u.apply(this, arguments)) / 2 - at;
          return [Math.cos(_) * b, Math.sin(_) * b];
        }, d;
      };
      var di = "auto";
      function Vg(t) {
        return t.innerRadius;
      }
      function Hg(t) {
        return t.outerRadius;
      }
      function rd(t) {
        return t.startAngle;
      }
      function od(t) {
        return t.endAngle;
      }
      function Wg(t) {
        return t && t.padAngle;
      }
      function pi(t, r, o, a) {
        return (t - o) * r - (r - a) * t > 0 ? 0 : 1;
      }
      function fi(t, r, o, a, l) {
        var u = t[0] - r[0], p = t[1] - r[1], d = (l ? a : -a) / Math.sqrt(u * u + p * p), f = d * p, b = -d * u, _ = t[0] + f, x = t[1] + b, S = r[0] + f, I = r[1] + b, Y = (_ + S) / 2, M = (x + I) / 2, P = S - _, F = I - x, G = P * P + F * F, z = o - a, V = _ * I - S * x, lt = (F < 0 ? -1 : 1) * Math.sqrt(Math.max(0, z * z * G - V * V)), st = (V * F - P * lt) / G, ot = (-V * P - F * lt) / G, nt = (V * F + P * lt) / G, kt = (-V * P + F * lt) / G, Ct = st - Y, Gt = ot - M, $t = nt - Y, qt = kt - M;
        return Ct * Ct + Gt * Gt > $t * $t + qt * qt && (st = nt, ot = kt), [[st - f, ot - b], [st * o / z, ot * o / z]];
      }
      function ad(t) {
        var r = Co, o = ta, a = Qo, l = cr, u = l.key, p = 0.7;
        function d(f) {
          var b = [], _ = [], x = -1, S = f.length, I, Y = je(r), M = je(o);
          function P() {
            b.push("M", l(t(_), p));
          }
          for (; ++x < S; )
            a.call(this, I = f[x], x) ? _.push([+Y.call(this, I, x), +M.call(this, I, x)]) : _.length && (P(), _ = []);
          return _.length && P(), b.length ? b.join("") : null;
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
        return ad(yt);
      };
      var Hs = n.map({
        linear: cr,
        "linear-closed": id,
        step: Yg,
        "step-before": Ws,
        "step-after": Ys,
        basis: sd,
        "basis-open": Qg,
        "basis-closed": Jg,
        bundle: Zg,
        cardinal: Xg,
        "cardinal-open": Gg,
        "cardinal-closed": Kg,
        monotone: n0
      });
      Hs.forEach(function(t, r) {
        r.key = t, r.closed = /-closed$/.test(t);
      });
      function cr(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function id(t) {
        return t.join("L") + "Z";
      }
      function Yg(t) {
        for (var r = 0, o = t.length, a = t[0], l = [a[0], ",", a[1]]; ++r < o; ) l.push("H", (a[0] + (a = t[r])[0]) / 2, "V", a[1]);
        return o > 1 && l.push("H", a[0]), l.join("");
      }
      function Ws(t) {
        for (var r = 0, o = t.length, a = t[0], l = [a[0], ",", a[1]]; ++r < o; ) l.push("V", (a = t[r])[1], "H", a[0]);
        return l.join("");
      }
      function Ys(t) {
        for (var r = 0, o = t.length, a = t[0], l = [a[0], ",", a[1]]; ++r < o; ) l.push("H", (a = t[r])[0], "V", a[1]);
        return l.join("");
      }
      function Gg(t, r) {
        return t.length < 4 ? cr(t) : t[1] + hi(t.slice(1, -1), Gs(t, r));
      }
      function Kg(t, r) {
        return t.length < 3 ? id(t) : t[0] + hi((t.push(t[0]), t), Gs([t[t.length - 2]].concat(t, [t[1]]), r));
      }
      function Xg(t, r) {
        return t.length < 3 ? cr(t) : t[0] + hi(t, Gs(t, r));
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
      function Gs(t, r) {
        for (var o = [], a = (1 - r) / 2, l, u = t[0], p = t[1], d = 1, f = t.length; ++d < f; )
          l = u, u = p, p = t[d], o.push([a * (p[0] - l[0]), a * (p[1] - l[1])]);
        return o;
      }
      function sd(t) {
        if (t.length < 3) return cr(t);
        var r = 1, o = t.length, a = t[0], l = a[0], u = a[1], p = [l, l, l, (a = t[1])[0]], d = [u, u, u, a[1]], f = [l, ",", u, "L", Zn(Ir, p), ",", Zn(Ir, d)];
        for (t.push(t[o - 1]); ++r <= o; )
          a = t[r], p.shift(), p.push(a[0]), d.shift(), d.push(a[1]), Ks(f, p, d);
        return t.pop(), f.push("L", a), f.join("");
      }
      function Qg(t) {
        if (t.length < 4) return cr(t);
        for (var r = [], o = -1, a = t.length, l, u = [0], p = [0]; ++o < 3; )
          l = t[o], u.push(l[0]), p.push(l[1]);
        for (r.push(Zn(Ir, u) + "," + Zn(Ir, p)), --o; ++o < a; )
          l = t[o], u.shift(), u.push(l[0]), p.shift(), p.push(l[1]), Ks(r, u, p);
        return r.join("");
      }
      function Jg(t) {
        for (var r, o = -1, a = t.length, l = a + 4, u, p = [], d = []; ++o < 4; )
          u = t[o % a], p.push(u[0]), d.push(u[1]);
        for (r = [Zn(Ir, p), ",", Zn(Ir, d)], --o; ++o < l; )
          u = t[o % a], p.shift(), p.push(u[0]), d.shift(), d.push(u[1]), Ks(r, p, d);
        return r.join("");
      }
      function Zg(t, r) {
        var o = t.length - 1;
        if (o)
          for (var a = t[0][0], l = t[0][1], u = t[o][0] - a, p = t[o][1] - l, d = -1, f, b; ++d <= o; )
            f = t[d], b = d / o, f[0] = r * f[0] + (1 - r) * (a + b * u), f[1] = r * f[1] + (1 - r) * (l + b * p);
        return sd(t);
      }
      function Zn(t, r) {
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2] + t[3] * r[3];
      }
      var ld = [0, 2 / 3, 1 / 3, 0], ud = [0, 1 / 3, 2 / 3, 0], Ir = [0, 1 / 6, 2 / 3, 1 / 6];
      function Ks(t, r, o) {
        t.push("C", Zn(ld, r), ",", Zn(ld, o), ",", Zn(ud, r), ",", Zn(ud, o), ",", Zn(Ir, r), ",", Zn(Ir, o));
      }
      function Xs(t, r) {
        return (r[1] - t[1]) / (r[0] - t[0]);
      }
      function t0(t) {
        for (var r = 0, o = t.length - 1, a = [], l = t[0], u = t[1], p = a[0] = Xs(l, u); ++r < o; )
          a[r] = (p + (p = Xs(l = u, u = t[r + 1]))) / 2;
        return a[r] = p, a;
      }
      function e0(t) {
        for (var r = [], o, a, l, u, p = t0(t), d = -1, f = t.length - 1; ++d < f; )
          o = Xs(t[d], t[d + 1]), O(o) < Lt ? p[d] = p[d + 1] = 0 : (a = p[d] / o, l = p[d + 1] / o, u = a * a + l * l, u > 9 && (u = o * 3 / Math.sqrt(u), p[d] = u * a, p[d + 1] = u * l));
        for (d = -1; ++d <= f; )
          u = (t[Math.min(f, d + 1)][0] - t[Math.max(0, d - 1)][0]) / (6 * (1 + p[d] * p[d])), r.push([u || 0, p[d] * u || 0]);
        return r;
      }
      function n0(t) {
        return t.length < 3 ? cr(t) : t[0] + hi(t, e0(t));
      }
      n.svg.line.radial = function() {
        var t = ad(cd);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function cd(t) {
        for (var r, o = -1, a = t.length, l, u; ++o < a; )
          r = t[o], l = r[0], u = r[1] - at, r[0] = l * Math.cos(u), r[1] = l * Math.sin(u);
        return t;
      }
      function dd(t) {
        var r = Co, o = Co, a = 0, l = ta, u = Qo, p = cr, d = p.key, f = p, b = "L", _ = 0.7;
        function x(S) {
          var I = [], Y = [], M = [], P = -1, F = S.length, G, z = je(r), V = je(a), lt = r === o ? function() {
            return ot;
          } : je(o), st = a === l ? function() {
            return nt;
          } : je(l), ot, nt;
          function kt() {
            I.push("M", p(t(M), _), b, f(t(Y.reverse()), _), "Z");
          }
          for (; ++P < F; )
            u.call(this, G = S[P], P) ? (Y.push([ot = +z.call(this, G, P), nt = +V.call(this, G, P)]), M.push([+lt.call(this, G, P), +st.call(this, G, P)])) : Y.length && (kt(), Y = [], M = []);
          return Y.length && kt(), I.length ? I.join("") : null;
        }
        return x.x = function(S) {
          return arguments.length ? (r = o = S, x) : o;
        }, x.x0 = function(S) {
          return arguments.length ? (r = S, x) : r;
        }, x.x1 = function(S) {
          return arguments.length ? (o = S, x) : o;
        }, x.y = function(S) {
          return arguments.length ? (a = l = S, x) : l;
        }, x.y0 = function(S) {
          return arguments.length ? (a = S, x) : a;
        }, x.y1 = function(S) {
          return arguments.length ? (l = S, x) : l;
        }, x.defined = function(S) {
          return arguments.length ? (u = S, x) : u;
        }, x.interpolate = function(S) {
          return arguments.length ? (typeof S == "function" ? d = p = S : d = (p = Hs.get(S) || cr).key, f = p.reverse || p, b = p.closed ? "M" : "L", x) : d;
        }, x.tension = function(S) {
          return arguments.length ? (_ = S, x) : _;
        }, x;
      }
      Ws.reverse = Ys, Ys.reverse = Ws, n.svg.area = function() {
        return dd(yt);
      }, n.svg.area.radial = function() {
        var t = dd(cd);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, n.svg.chord = function() {
        var t = ks, r = Es, o = r0, a = rd, l = od;
        function u(_, x) {
          var S = p(this, t, _, x), I = p(this, r, _, x);
          return "M" + S.p0 + f(S.r, S.p1, S.a1 - S.a0) + (d(S, I) ? b(S.r, S.p1, S.r, S.p0) : b(S.r, S.p1, I.r, I.p0) + f(I.r, I.p1, I.a1 - I.a0) + b(I.r, I.p1, S.r, S.p0)) + "Z";
        }
        function p(_, x, S, I) {
          var Y = x.call(_, S, I), M = o.call(_, Y, I), P = a.call(_, Y, I) - at, F = l.call(_, Y, I) - at;
          return {
            r: M,
            a0: P,
            a1: F,
            p0: [M * Math.cos(P), M * Math.sin(P)],
            p1: [M * Math.cos(F), M * Math.sin(F)]
          };
        }
        function d(_, x) {
          return _.a0 == x.a0 && _.a1 == x.a1;
        }
        function f(_, x, S) {
          return "A" + _ + "," + _ + " 0 " + +(S > xt) + ",1 " + x;
        }
        function b(_, x, S, I) {
          return "Q 0,0 " + I;
        }
        return u.radius = function(_) {
          return arguments.length ? (o = je(_), u) : o;
        }, u.source = function(_) {
          return arguments.length ? (t = je(_), u) : t;
        }, u.target = function(_) {
          return arguments.length ? (r = je(_), u) : r;
        }, u.startAngle = function(_) {
          return arguments.length ? (a = je(_), u) : a;
        }, u.endAngle = function(_) {
          return arguments.length ? (l = je(_), u) : l;
        }, u;
      };
      function r0(t) {
        return t.radius;
      }
      n.svg.diagonal = function() {
        var t = ks, r = Es, o = pd;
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
          return arguments.length ? (t = je(l), a) : t;
        }, a.target = function(l) {
          return arguments.length ? (r = je(l), a) : r;
        }, a.projection = function(l) {
          return arguments.length ? (o = l, a) : o;
        }, a;
      };
      function pd(t) {
        return [t.x, t.y];
      }
      n.svg.diagonal.radial = function() {
        var t = n.svg.diagonal(), r = pd, o = t.projection;
        return t.projection = function(a) {
          return arguments.length ? o(o0(r = a)) : r;
        }, t;
      };
      function o0(t) {
        return function() {
          var r = t.apply(this, arguments), o = r[0], a = r[1] - at;
          return [o * Math.cos(a), o * Math.sin(a)];
        };
      }
      n.svg.symbol = function() {
        var t = i0, r = a0;
        function o(a, l) {
          return (hd.get(t.call(this, a, l)) || fd)(r.call(this, a, l));
        }
        return o.type = function(a) {
          return arguments.length ? (t = je(a), o) : t;
        }, o.size = function(a) {
          return arguments.length ? (r = je(a), o) : r;
        }, o;
      };
      function a0() {
        return 64;
      }
      function i0() {
        return "circle";
      }
      function fd(t) {
        var r = Math.sqrt(t / xt);
        return "M0," + r + "A" + r + "," + r + " 0 1,1 0," + -r + "A" + r + "," + r + " 0 1,1 0," + r + "Z";
      }
      var hd = n.map({
        circle: fd,
        cross: function(t) {
          var r = Math.sqrt(t / 5) / 2;
          return "M" + -3 * r + "," + -r + "H" + -r + "V" + -3 * r + "H" + r + "V" + -r + "H" + 3 * r + "V" + r + "H" + r + "V" + 3 * r + "H" + -r + "V" + r + "H" + -3 * r + "Z";
        },
        diamond: function(t) {
          var r = Math.sqrt(t / (2 * md)), o = r * md;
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
      n.svg.symbolTypes = hd.keys();
      var mi = Math.sqrt(3), md = Math.tan(30 * tt);
      K.transition = function(t) {
        for (var r = ao || ++bd, o = Js(t), a = [], l, u, p = bi || {
          time: Date.now(),
          ease: Im,
          delay: 0,
          duration: 250
        }, d = -1, f = this.length; ++d < f; ) {
          a.push(l = []);
          for (var b = this[d], _ = -1, x = b.length; ++_ < x; )
            (u = b[_]) && yi(u, _, o, r, p), l.push(u);
        }
        return la(a, o, r);
      }, K.interrupt = function(t) {
        return this.each(t == null ? gi : gd(Js(t)));
      };
      var gi = gd(Js());
      function gd(t) {
        return function() {
          var r, o, a;
          (r = this[t]) && (a = r[o = r.active]) && (a.timer.c = null, a.timer.t = NaN, --r.count ? delete r[o] : delete this[t], r.active += 0.5, a.event && a.event.interrupt.call(this, this.__data__, a.index));
        };
      }
      function la(t, r, o) {
        return ce(t, sn), t.namespace = r, t.id = o, t;
      }
      var sn = [], bd = 0, ao, bi;
      sn.call = K.call, sn.empty = K.empty, sn.node = K.node, sn.size = K.size, n.transition = function(t, r) {
        return t && t.transition ? ao ? t.transition(r) : t : n.selection().transition(t);
      }, n.transition.prototype = sn, sn.select = function(t) {
        var r = this.id, o = this.namespace, a = [], l, u, p;
        t = dt(t);
        for (var d = -1, f = this.length; ++d < f; ) {
          a.push(l = []);
          for (var b = this[d], _ = -1, x = b.length; ++_ < x; )
            (p = b[_]) && (u = t.call(p, p.__data__, _, d)) ? ("__data__" in p && (u.__data__ = p.__data__), yi(u, _, o, r, p[o][r]), l.push(u)) : l.push(null);
        }
        return la(a, o, r);
      }, sn.selectAll = function(t) {
        var r = this.id, o = this.namespace, a = [], l, u, p, d, f;
        t = Ft(t);
        for (var b = -1, _ = this.length; ++b < _; )
          for (var x = this[b], S = -1, I = x.length; ++S < I; )
            if (p = x[S]) {
              f = p[o][r], u = t.call(p, p.__data__, S, b), a.push(l = []);
              for (var Y = -1, M = u.length; ++Y < M; )
                (d = u[Y]) && yi(d, Y, o, r, f), l.push(d);
            }
        return la(a, o, r);
      }, sn.filter = function(t) {
        var r = [], o, a, l;
        typeof t != "function" && (t = Ot(t));
        for (var u = 0, p = this.length; u < p; u++) {
          r.push(o = []);
          for (var a = this[u], d = 0, f = a.length; d < f; d++)
            (l = a[d]) && t.call(l, l.__data__, d, u) && o.push(l);
        }
        return la(r, this.namespace, this.id);
      }, sn.tween = function(t, r) {
        var o = this.id, a = this.namespace;
        return arguments.length < 2 ? this.node()[a][o].tween.get(t) : ke(this, r == null ? function(l) {
          l[a][o].tween.remove(t);
        } : function(l) {
          l[a][o].tween.set(t, r);
        });
      };
      function Qs(t, r, o, a) {
        var l = t.id, u = t.namespace;
        return ke(t, typeof o == "function" ? function(p, d, f) {
          p[u][l].tween.set(r, a(o.call(p, p.__data__, d, f)));
        } : (o = a(o), function(p) {
          p[u][l].tween.set(r, o);
        }));
      }
      sn.attr = function(t, r) {
        if (arguments.length < 2) {
          for (r in t) this.attr(r, t[r]);
          return this;
        }
        var o = t == "transform" ? Pc : oo, a = n.ns.qualify(t);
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
        function d(f) {
          return f == null ? u : (f += "", function() {
            var b = this.getAttributeNS(a.space, a.local), _;
            return b !== f && (_ = o(b, f), function(x) {
              this.setAttributeNS(a.space, a.local, _(x));
            });
          });
        }
        return Qs(this, "attr." + t, r, a.local ? d : p);
      }, sn.attrTween = function(t, r) {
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
            var d = m(this).getComputedStyle(this, null).getPropertyValue(t), f;
            return d !== p && (f = oo(d, p), function(b) {
              this.style.setProperty(t, f(b), o);
            });
          });
        }
        return Qs(this, "style." + t, r, u);
      }, sn.styleTween = function(t, r, o) {
        arguments.length < 3 && (o = "");
        function a(l, u) {
          var p = r.call(this, l, u, m(this).getComputedStyle(this, null).getPropertyValue(t));
          return p && function(d) {
            this.style.setProperty(t, p(d), o);
          };
        }
        return this.tween("style." + t, a);
      }, sn.text = function(t) {
        return Qs(this, "text", t, s0);
      };
      function s0(t) {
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
          var l = bi, u = ao;
          try {
            ao = o, ke(this, function(p, d, f) {
              bi = p[a][o], t.call(p, p.__data__, d, f);
            });
          } finally {
            bi = l, ao = u;
          }
        } else
          ke(this, function(p) {
            var d = p[a][o];
            (d.event || (d.event = n.dispatch("start", "end", "interrupt"))).on(t, r);
          });
        return this;
      }, sn.transition = function() {
        for (var t = this.id, r = ++bd, o = this.namespace, a = [], l, u, p, d, f = 0, b = this.length; f < b; f++) {
          a.push(l = []);
          for (var u = this[f], _ = 0, x = u.length; _ < x; _++)
            (p = u[_]) && (d = p[o][t], yi(p, _, o, r, {
              time: d.time,
              ease: d.ease,
              delay: d.delay + d.duration,
              duration: d.duration
            })), l.push(p);
        }
        return la(a, o, r);
      };
      function Js(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function yi(t, r, o, a, l) {
        var u = t[o] || (t[o] = {
          active: 0,
          count: 0
        }), p = u[a], d, f, b, _, x;
        function S(M) {
          var P = p.delay;
          if (f.t = P + d, P <= M) return I(M - P);
          f.c = I;
        }
        function I(M) {
          var P = u.active, F = u[P];
          F && (F.timer.c = null, F.timer.t = NaN, --u.count, delete u[P], F.event && F.event.interrupt.call(t, t.__data__, F.index));
          for (var G in u)
            if (+G < a) {
              var z = u[G];
              z.timer.c = null, z.timer.t = NaN, --u.count, delete u[G];
            }
          f.c = Y, Na(function() {
            return f.c && Y(M || 1) && (f.c = null, f.t = NaN), 1;
          }, 0, d), u.active = a, p.event && p.event.start.call(t, t.__data__, r), x = [], p.tween.forEach(function(V, lt) {
            (lt = lt.call(t, t.__data__, r)) && x.push(lt);
          }), _ = p.ease, b = p.duration;
        }
        function Y(M) {
          for (var P = M / b, F = _(P), G = x.length; G > 0; )
            x[--G].call(t, F);
          if (P >= 1)
            return p.event && p.event.end.call(t, t.__data__, r), --u.count ? delete u[a] : delete t[o], 1;
        }
        p || (d = l.time, f = Na(S, 0, d), p = u[a] = {
          tween: new ut(),
          time: d,
          timer: f,
          delay: l.delay,
          duration: l.duration,
          ease: l.ease,
          index: r
        }, l = null, ++u.count);
      }
      n.svg.axis = function() {
        var t = n.scale.linear(), r = yd, o = 6, a = 6, l = 3, u = [10], p = null, d;
        function f(b) {
          b.each(function() {
            var _ = n.select(this), x = this.__chart__ || t, S = this.__chart__ = t.copy(), I = p ?? (S.ticks ? S.ticks.apply(S, u) : S.domain()), Y = d ?? (S.tickFormat ? S.tickFormat.apply(S, u) : yt), M = _.selectAll(".tick").data(I, S), P = M.enter().insert("g", ".domain").attr("class", "tick").style("opacity", Lt), F = n.transition(M.exit()).style("opacity", Lt).remove(), G = n.transition(M.order()).style("opacity", 1), z = Math.max(o, 0) + l, V, lt = si(S), st = _.selectAll(".domain").data([0]), ot = (st.enter().append("path").attr("class", "domain"), n.transition(st));
            P.append("line"), P.append("text");
            var nt = P.select("line"), kt = G.select("line"), Ct = M.select("text").text(Y), Gt = P.select("text"), $t = G.select("text"), qt = r === "top" || r === "left" ? -1 : 1, ht, St, Tt, gt;
            if (r === "bottom" || r === "top" ? (V = u0, ht = "x", Tt = "y", St = "x2", gt = "y2", Ct.attr("dy", qt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), ot.attr("d", "M" + lt[0] + "," + qt * a + "V0H" + lt[1] + "V" + qt * a)) : (V = c0, ht = "y", Tt = "x", St = "y2", gt = "x2", Ct.attr("dy", ".32em").style("text-anchor", qt < 0 ? "end" : "start"), ot.attr("d", "M" + qt * a + "," + lt[0] + "H0V" + lt[1] + "H" + qt * a)), nt.attr(gt, qt * o), Gt.attr(Tt, qt * z), kt.attr(St, 0).attr(gt, qt * o), $t.attr(ht, 0).attr(Tt, qt * z), S.rangeBand) {
              var Dt = S, Zt = Dt.rangeBand() / 2;
              x = S = function(fe) {
                return Dt(fe) + Zt;
              };
            } else x.rangeBand ? x = S : F.call(V, S, x);
            P.call(V, x, S), G.call(V, S, S);
          });
        }
        return f.scale = function(b) {
          return arguments.length ? (t = b, f) : t;
        }, f.orient = function(b) {
          return arguments.length ? (r = b in l0 ? b + "" : yd, f) : r;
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
      var yd = "bottom", l0 = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function u0(t, r, o) {
        t.attr("transform", function(a) {
          var l = r(a);
          return "translate(" + (isFinite(l) ? l : o(a)) + ",0)";
        });
      }
      function c0(t, r, o) {
        t.attr("transform", function(a) {
          var l = r(a);
          return "translate(0," + (isFinite(l) ? l : o(a)) + ")";
        });
      }
      n.svg.brush = function() {
        var t = Ie(_, "brushstart", "brush", "brushend"), r = null, o = null, a = [0, 0], l = [0, 0], u, p, d = !0, f = !0, b = Zs[0];
        function _(M) {
          M.each(function() {
            var P = n.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", Y).on("touchstart.brush", Y), F = P.selectAll(".background").data([0]);
            F.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), P.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var G = P.selectAll(".resize").data(b, yt);
            G.exit().remove(), G.enter().append("g").attr("class", function(st) {
              return "resize " + st;
            }).style("cursor", function(st) {
              return d0[st];
            }).append("rect").attr("x", function(st) {
              return /[ew]$/.test(st) ? -3 : null;
            }).attr("y", function(st) {
              return /^[ns]/.test(st) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), G.style("display", _.empty() ? "none" : null);
            var z = n.transition(P), V = n.transition(F), lt;
            r && (lt = si(r), V.attr("x", lt[0]).attr("width", lt[1] - lt[0]), S(z)), o && (lt = si(o), V.attr("y", lt[0]).attr("height", lt[1] - lt[0]), I(z)), x(z);
          });
        }
        _.event = function(M) {
          M.each(function() {
            var P = t.of(this, arguments), F = {
              x: a,
              y: l,
              i: u,
              j: p
            }, G = this.__chart__ || F;
            this.__chart__ = F, ao ? n.select(this).transition().each("start.brush", function() {
              u = G.i, p = G.j, a = G.x, l = G.y, P({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var z = ii(a, F.x), V = ii(l, F.y);
              return u = p = null, function(lt) {
                a = F.x = z(lt), l = F.y = V(lt), P({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              u = F.i, p = F.j, P({
                type: "brush",
                mode: "resize"
              }), P({
                type: "brushend"
              });
            }) : (P({
              type: "brushstart"
            }), P({
              type: "brush",
              mode: "resize"
            }), P({
              type: "brushend"
            }));
          });
        };
        function x(M) {
          M.selectAll(".resize").attr("transform", function(P) {
            return "translate(" + a[+/e$/.test(P)] + "," + l[+/^s/.test(P)] + ")";
          });
        }
        function S(M) {
          M.select(".extent").attr("x", a[0]), M.selectAll(".extent,.n>rect,.s>rect").attr("width", a[1] - a[0]);
        }
        function I(M) {
          M.select(".extent").attr("y", l[0]), M.selectAll(".extent,.e>rect,.w>rect").attr("height", l[1] - l[0]);
        }
        function Y() {
          var M = this, P = n.select(n.event.target), F = t.of(M, arguments), G = n.select(M), z = P.datum(), V = !/^(n|s)$/.test(z) && r, lt = !/^(e|w)$/.test(z) && o, st = P.classed("extent"), ot = Kt(M), nt, kt = n.mouse(M), Ct, Gt = n.select(m(M)).on("keydown.brush", ht).on("keyup.brush", St);
          if (n.event.changedTouches ? Gt.on("touchmove.brush", Tt).on("touchend.brush", Dt) : Gt.on("mousemove.brush", Tt).on("mouseup.brush", Dt), G.interrupt().selectAll("*").interrupt(), st)
            kt[0] = a[0] - kt[0], kt[1] = l[0] - kt[1];
          else if (z) {
            var $t = +/w$/.test(z), qt = +/^n/.test(z);
            Ct = [a[1 - $t] - kt[0], l[1 - qt] - kt[1]], kt[0] = a[$t], kt[1] = l[qt];
          } else n.event.altKey && (nt = kt.slice());
          G.style("pointer-events", "none").selectAll(".resize").style("display", null), n.select("body").style("cursor", P.style("cursor")), F({
            type: "brushstart"
          }), Tt();
          function ht() {
            n.event.keyCode == 32 && (st || (nt = null, kt[0] -= a[1], kt[1] -= l[1], st = 2), pe());
          }
          function St() {
            n.event.keyCode == 32 && st == 2 && (kt[0] += a[1], kt[1] += l[1], st = 0, pe());
          }
          function Tt() {
            var Zt = n.mouse(M), fe = !1;
            Ct && (Zt[0] += Ct[0], Zt[1] += Ct[1]), st || (n.event.altKey ? (nt || (nt = [(a[0] + a[1]) / 2, (l[0] + l[1]) / 2]), kt[0] = a[+(Zt[0] < nt[0])], kt[1] = l[+(Zt[1] < nt[1])]) : nt = null), V && gt(Zt, r, 0) && (S(G), fe = !0), lt && gt(Zt, o, 1) && (I(G), fe = !0), fe && (x(G), F({
              type: "brush",
              mode: st ? "move" : "resize"
            }));
          }
          function gt(Zt, fe, _e) {
            var Ne = si(fe), Ve = Ne[0], Rn = Ne[1], Fn = kt[_e], Tn = _e ? l : a, Un = Tn[1] - Tn[0], En, Bn;
            if (st && (Ve -= Fn, Rn -= Un + Fn), En = (_e ? f : d) ? Math.max(Ve, Math.min(Rn, Zt[_e])) : Zt[_e], st ? Bn = (En += Fn) + Un : (nt && (Fn = Math.max(Ve, Math.min(Rn, 2 * nt[_e] - En))), Fn < En ? (Bn = En, En = Fn) : Bn = Fn), Tn[0] != En || Tn[1] != Bn)
              return _e ? p = null : u = null, Tn[0] = En, Tn[1] = Bn, !0;
          }
          function Dt() {
            Tt(), G.style("pointer-events", "all").selectAll(".resize").style("display", _.empty() ? "none" : null), n.select("body").style("cursor", null), Gt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), ot(), F({
              type: "brushend"
            });
          }
        }
        return _.x = function(M) {
          return arguments.length ? (r = M, b = Zs[!r << 1 | !o], _) : r;
        }, _.y = function(M) {
          return arguments.length ? (o = M, b = Zs[!r << 1 | !o], _) : o;
        }, _.clamp = function(M) {
          return arguments.length ? (r && o ? (d = !!M[0], f = !!M[1]) : r ? d = !!M : o && (f = !!M), _) : r && o ? [d, f] : r ? d : o ? f : null;
        }, _.extent = function(M) {
          var P, F, G, z, V;
          return arguments.length ? (r && (P = M[0], F = M[1], o && (P = P[0], F = F[0]), u = [P, F], r.invert && (P = r(P), F = r(F)), F < P && (V = P, P = F, F = V), (P != a[0] || F != a[1]) && (a = [P, F])), o && (G = M[0], z = M[1], r && (G = G[1], z = z[1]), p = [G, z], o.invert && (G = o(G), z = o(z)), z < G && (V = G, G = z, z = V), (G != l[0] || z != l[1]) && (l = [G, z])), _) : (r && (u ? (P = u[0], F = u[1]) : (P = a[0], F = a[1], r.invert && (P = r.invert(P), F = r.invert(F)), F < P && (V = P, P = F, F = V))), o && (p ? (G = p[0], z = p[1]) : (G = l[0], z = l[1], o.invert && (G = o.invert(G), z = o.invert(z)), z < G && (V = G, G = z, z = V))), r && o ? [[P, G], [F, z]] : r ? [P, F] : o && [G, z]);
        }, _.clear = function() {
          return _.empty() || (a = [0, 0], l = [0, 0], u = p = null), _;
        }, _.empty = function() {
          return !!r && a[0] == a[1] || !!o && l[0] == l[1];
        }, n.rebind(_, t, "on");
      };
      var d0 = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, Zs = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], tl = ee.format = Du.timeFormat, _d = tl.utc, vd = _d("%Y-%m-%dT%H:%M:%S.%LZ");
      tl.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? el : vd;
      function el(t) {
        return t.toISOString();
      }
      el.parse = function(t) {
        var r = new Date(t);
        return isNaN(r) ? null : r;
      }, el.toString = vd.toString, ee.second = Qr(function(t) {
        return new kn(Math.floor(t / 1e3) * 1e3);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), ee.seconds = ee.second.range, ee.seconds.utc = ee.second.utc.range, ee.minute = Qr(function(t) {
        return new kn(Math.floor(t / 6e4) * 6e4);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), ee.minutes = ee.minute.range, ee.minutes.utc = ee.minute.utc.range, ee.hour = Qr(function(t) {
        var r = t.getTimezoneOffset() / 60;
        return new kn((Math.floor(t / 36e5 - r) + r) * 36e5);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 36e5);
      }, function(t) {
        return t.getHours();
      }), ee.hours = ee.hour.range, ee.hours.utc = ee.hour.utc.range, ee.month = Qr(function(t) {
        return t = ee.day(t), t.setDate(1), t;
      }, function(t, r) {
        t.setMonth(t.getMonth() + r);
      }, function(t) {
        return t.getMonth();
      }), ee.months = ee.month.range, ee.months.utc = ee.month.utc.range;
      function nl(t, r, o) {
        function a(u) {
          return t(u);
        }
        a.invert = function(u) {
          return io(t.invert(u));
        }, a.domain = function(u) {
          return arguments.length ? (t.domain(u), a) : t.domain().map(io);
        };
        function l(u, p) {
          var d = u[1] - u[0], f = d / p, b = n.bisect(_i, f);
          return b == _i.length ? [r.year, Lo(u.map(function(_) {
            return _ / 31536e6;
          }), p)[2]] : b ? r[f / _i[b - 1] < _i[b] / f ? b - 1 : b] : [f0, Lo(u, p)[2]];
        }
        return a.nice = function(u, p) {
          var d = a.domain(), f = Po(d), b = u == null ? l(f, 10) : typeof u == "number" && l(f, u);
          b && (u = b[0], p = b[1]);
          function _(x) {
            return !isNaN(x) && !u.range(x, io(+x + 1), p).length;
          }
          return a.domain(li(d, p > 1 ? {
            floor: function(x) {
              for (; _(x = u.floor(x)); ) x = io(x - 1);
              return x;
            },
            ceil: function(x) {
              for (; _(x = u.ceil(x)); ) x = io(+x + 1);
              return x;
            }
          } : u));
        }, a.ticks = function(u, p) {
          var d = Po(a.domain()), f = u == null ? l(d, 10) : typeof u == "number" ? l(d, u) : !u.range && [{
            range: u
          }, p];
          return f && (u = f[0], p = f[1]), u.range(d[0], io(+d[1] + 1), p < 1 ? 1 : p);
        }, a.tickFormat = function() {
          return o;
        }, a.copy = function() {
          return nl(t.copy(), r, o);
        }, Us(a, t);
      }
      function io(t) {
        return new Date(t);
      }
      var _i = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], rl = [[ee.second, 1], [ee.second, 5], [ee.second, 15], [ee.second, 30], [ee.minute, 1], [ee.minute, 5], [ee.minute, 15], [ee.minute, 30], [ee.hour, 1], [ee.hour, 3], [ee.hour, 6], [ee.hour, 12], [ee.day, 1], [ee.day, 2], [ee.week, 1], [ee.month, 1], [ee.month, 3], [ee.year, 1]], p0 = tl.multi([[".%L", function(t) {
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
      }], ["%Y", Qo]]), f0 = {
        range: function(t, r, o) {
          return n.range(Math.ceil(t / o) * o, +r, o).map(io);
        },
        floor: yt,
        ceil: yt
      };
      rl.year = ee.year, ee.scale = function() {
        return nl(n.scale.linear(), rl, p0);
      };
      var wd = rl.map(function(t) {
        return [t[0].utc, t[1]];
      }), h0 = _d.multi([[".%L", function(t) {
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
      }], ["%Y", Qo]]);
      wd.year = ee.year.utc, ee.scale.utc = function() {
        return nl(n.scale.linear(), wd, h0);
      }, n.text = cs(function(t) {
        return t.responseText;
      }), n.json = function(t, r) {
        return Ra(t, "application/json", m0, r);
      };
      function m0(t) {
        return JSON.parse(t.responseText);
      }
      n.html = function(t, r) {
        return Ra(t, "text/html", g0, r);
      };
      function g0(t) {
        var r = c.createRange();
        return r.selectNode(c.body), r.createContextualFragment(t.responseText);
      }
      n.xml = cs(function(t) {
        return t.responseXML;
      }), e.exports ? e.exports = n : this.d3 = n;
    }).call(globalThis);
  })(_l)), _l.exports;
}
var k3 = x3();
const gn = /* @__PURE__ */ w3(k3), E3 = { id: "card_inventorygraph" }, S3 = { class: "card-title text-capitalize fs-5 me-auto" }, C3 = { class: "table table-sm table-borderless" }, O3 = {
  role: "gridcell",
  "aria-describedby": "grid_graph"
}, D3 = {
  __name: "InventoryGraphCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const n = Jy(gn), { t: i } = wn({
      useScope: "global",
      inheritLocale: !0
    }), s = Nn(), c = e, h = ye(null);
    let m = null;
    const y = zt(() => {
      var W;
      return ((W = c.widget[1]) == null ? void 0 : W.collapsed) ?? !1;
    }), v = () => {
      var W;
      (W = c.widget) != null && W[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: c.widget[0], state: !y.value }
        })
      );
    }, k = zt(() => {
      var W;
      return ((W = s.operationplan) == null ? void 0 : W.inventoryreport) || [];
    }), C = zt(() => k.value.length > 0), N = zt(() => window.url_prefix || "");
    function E() {
      var we;
      if (!h.value || (gn.select(h.value).select("svg").remove(), !C.value)) return;
      const W = k.value, R = { top: 10, right: 10, bottom: 30, left: 40 }, j = h.value.getBoundingClientRect(), D = Math.max((j.width || 600) - R.left - R.right, 0), O = (j.height || 400) - R.top - R.bottom, Z = [];
      let Q = 0;
      for (const Et of W)
        Z.push(Et[0]), Q = Math.max(Et[0].length, Q);
      const ut = gn.scale.ordinal().domain(Z).rangeRoundBands([0, D], 0), mt = ut.rangeBand();
      let J = 0, Rt = 0;
      const wt = [];
      for (const Et of W) {
        wt.push({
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
          buffer: (we = s.operationplan) == null ? void 0 : we.buffer,
          startdate: Et[1],
          enddate: Et[2]
        });
        const ue = Et.slice(4), It = Math.min(...ue), pe = Math.max(...ue);
        It < Rt && (Rt = It), pe > J && (J = pe);
      }
      const At = gn.scale.linear().domain([Rt, J]).rangeRound([O, 0]), Ht = At(0), Qt = gn.select(h.value).append("svg").attr("class", "graphcell").attr("width", D + R.left + R.right).attr("height", O + R.top + R.bottom).append("g").attr("transform", `translate(${R.left},${R.top})`);
      Qt.selectAll("g").data(wt).enter().append("g").attr("transform", (Et) => `translate(${ut(Et.bucket)},0)`).each(function(Et) {
        const ue = gn.select(this);
        if (Et.produced_total > 0) {
          const It = At(Et.produced_total), pe = At(Et.produced_confirmed);
          Et.produced_confirmed > 0 && ue.append("rect").attr("width", mt / 2).attr("height", Ht - pe).attr("x", mt / 2).attr("y", pe).style("fill", "var(--frepple-color-produced-confirmed, #113C5E)"), Et.produced_proposed > 0 && ue.append("rect").attr("width", mt / 2).attr("height", pe - It).attr("x", mt / 2).attr("y", It).style("fill", "var(--frepple-color-produced, #2B95EC)");
        }
        if (Et.consumed_total > 0) {
          const It = At(Et.consumed_total), pe = At(Et.consumed_confirmed);
          Et.consumed_confirmed > 0 && ue.append("rect").attr("width", mt / 2).attr("height", Ht - pe).attr("y", pe).style("fill", "var(--frepple-color-consumed-confirmed, #7B5E08)"), Et.consumed_proposed > 0 && ue.append("rect").attr("width", mt / 2).attr("height", pe - It).attr("y", It).style("fill", "var(--frepple-color-consumed, #F6BD0F)");
        }
        ue.append("rect").attr("height", O).attr("width", mt).attr("fill-opacity", (It) => It.startinv >= 0 && (It.startinv >= It.safetystock || It.safetystock === 0) ? 0 : 0.2).attr("fill", (It) => {
          let pe;
          if (It.startinv < 0)
            pe = 0;
          else {
            if (It.startinv >= It.safetystock || It.safetystock === 0)
              return null;
            pe = Math.round(It.startinv / It.safetystock * 165);
          }
          const Me = `gradient_${pe}`;
          if (gn.select(`#${Me}`).empty()) {
            const Te = gn.select("#gradients").append("linearGradient").attr("id", Me).attr("x1", 0).attr("x2", 0).attr("y1", 0).attr("y2", 1);
            Te.append("stop").attr("offset", "0%").attr("stop-color", `rgb(255,${pe},0)`).attr("stop-opacity", 0), Te.append("stop").attr("offset", "40%").attr("stop-color", `rgb(255,${pe},0)`).attr("stop-opacity", 1), Te.append("stop").attr("offset", "60%").attr("stop-color", `rgb(255,${pe},0)`).attr("stop-opacity", 1), Te.append("stop").attr("offset", "100%").attr("stop-color", `rgb(255,${pe},0)`).attr("stop-opacity", 0);
          }
          return `url(#${Me})`;
        }).on("click", (It) => {
          gn.event.defaultPrevented || It.produced_total === 0 && It.consumed_total === 0 || (n.hideTooltip(gn.event), window.location = `${N.value}/data/input/operationplanmaterial/buffer/${_n(It.buffer)}/?noautofilter&flowdate__gte=${It.startdate}&flowdate__lt=${It.enddate}`, gn.event.stopPropagation());
        }).on("mouseenter", (It) => {
          const pe = `
            <div style="text-align:center; font-weight:bold">${It.bucket}</div>
            <table>
              <tr><td class="text-capitalize pe-3">${i("start inventory")}</td><td class="text-end">${Xe(It.startinv)}</td></tr>
              <tr><td class="text-capitalize pe-3">${i("produced total")}</td><td class="text-end">+&nbsp;${Xe(It.produced_total)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${i("produced proposed")}</td><td class="text-end">${Xe(It.produced_proposed)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${i("produced confirmed")}</td><td class="text-end">${Xe(It.produced_confirmed)}</td></tr>
              <tr><td class="text-capitalize pe-3">${i("consumed total")}</td><td class="text-end">-&nbsp;${Xe(It.consumed_total)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${i("consumed proposed")}</td><td class="text-end">${Xe(It.consumed_proposed)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${i("consumed confirmed")}</td><td class="text-end">${Xe(It.consumed_confirmed)}</td></tr>
              <tr><td class="text-capitalize pe-3">${i("end inventory")}</td><td class="text-end">=&nbsp;${Xe(It.endinv)}</td></tr>
              <tr><td class="text-capitalize pe-3">${i("safety stock")}</td><td class="text-end">${Xe(It.safetystock)}</td></tr>
            </table>
          `;
          n.showTooltip(pe, gn.event);
        }).on("mouseleave", () => {
          n.hideTooltip(gn.event);
        }).on("mousemove", () => {
          n.moveTooltip(gn.event);
        });
      });
      const ae = gn.svg.axis().scale(At).orient("left").tickFormat(gn.format("s"));
      Qt.append("g").attr("class", "y axis").call(ae), Rt < 0 && J > 0 && Qt.append("line").attr("x1", 0).attr("x2", D).attr("y1", At(0)).attr("y2", At(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
      const ft = gn.svg.line().x((Et) => ut(Et.bucket) + mt / 2).y((Et) => At(Et.startinv));
      Qt.append("path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", ft(wt));
      const ge = gn.svg.line().x((Et) => ut(Et.bucket) + mt / 2).y((Et) => At(Et.safetystock));
      Qt.append("path").attr("class", "graphline").attr("stroke", "var(--frepple-color-safetystock, #FF0000)").attr("d", ge(wt));
      const yt = Math.ceil(W.length / D * Q * 10), Mt = [];
      for (let Et = 0; Et < W.length; Et++)
        Et % yt === 0 && Mt.push(W[Et][0]);
      const Xt = gn.svg.axis().scale(ut).tickValues(Mt).orient("bottom");
      Qt.append("g").attr("class", "x axis").attr("transform", `translate(0,${O})`).call(Xt);
    }
    const L = Ll(E, 150);
    return Xn(
      () => {
        var W;
        return [(W = s.operationplan) == null ? void 0 : W.reference, k.value.length];
      },
      async () => {
        await zr(), E();
      }
    ), _o(async () => {
      if (h.value) {
        const W = document.getElementById("widget_inventorygraph");
        W && (m = new ResizeObserver((R) => {
          const { width: j, height: D } = R[0].contentRect;
          j > 0 && D > 0 && L();
        }), m.observe(W)), await zr(), E();
      }
    }), Vp(() => {
      m && m.disconnect();
    }), (W, R) => (T(), A("div", E3, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: v,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_inventorygraph",
        "aria-expanded": "false",
        "aria-controls": "widget_inventorygraph"
      }, [
        g("h5", S3, U(w(i)("inventory")), 1),
        R[0] || (R[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_inventorygraph",
        class: Se(["card-body collapse overflow-hidden", { show: !y.value }])
      }, [
        g("table", C3, [
          g("tbody", null, [
            g("tr", null, [
              g("td", O3, [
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
}, M3 = { class: "card-title text-capitalize fs-5 me-auto" }, R3 = {
  id: "inventory_table",
  class: "table-responsive"
}, T3 = { class: "table table-sm table-hover table-borderless" }, P3 = ["id"], L3 = { class: "text-nowrap" }, A3 = { class: "text-center" }, N3 = {
  key: 0,
  class: "text-capitalize"
}, $3 = {
  key: 1,
  class: "text-capitalize"
}, I3 = { style: { position: "sticky", left: "0px", background: "var(--bs-card-bg)" } }, F3 = { class: "text-capitalize text-nowrap" }, q3 = {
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
    }), i = Nn(), s = zt(() => i.operationplan || {}), c = zt(() => s.value.inventoryreport || []), h = [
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
      var N;
      return ((N = m.widget[1]) == null ? void 0 : N.collapsed) ?? !1;
    }), v = () => {
      var N;
      (N = m.widget) != null && N[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: m.widget[0], state: !y.value }
        })
      );
    }, k = zt(() => (c.value || []).map((N) => {
      const E = Array.isArray(N) ? N.slice(4).map((Q) => Q ?? "") : [], L = E[0] ?? 0, W = E[1] ?? 0;
      let R = !1;
      (L < W || L < 0) && (R = !0);
      let j = !1, D = null;
      R ? (D = 0, j = !0) : E[0] >= E[1] || E[1] === 0 ? j = !1 : (D = Math.round(E[0] / E[1] * 165), j = !0);
      const O = j ? `background: linear-gradient(white 0%, rgba(255,${D},0,0.2) 40%, rgba(255,${D},0,0.2) 60%, white 100%);` : "background: var(--bs-card-bg);", Z = `${N[1] ? N[1] : ""} - ${N[2] ? N[2] : ""}`;
      return {
        label: N[0] || "",
        italic: !!N[3],
        title: Z,
        values: E,
        style: O,
        isRed: R
      };
    }));
    function C(N, E) {
      if (N === "" || N === null || N === void 0) return "";
      const L = Number(N);
      return E !== 0 && E !== 8 && L === 0 ? "" : Xe(L);
    }
    return (N, E) => {
      const L = xa("tooltip");
      return T(), A("div", null, [
        g("div", {
          class: "card-header d-flex align-items-center",
          onClick: v,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_inventorydata",
          "aria-expanded": "false",
          "aria-controls": "widget_inventorydata"
        }, [
          g("h5", M3, U(w(n)("inventory")), 1),
          E[0] || (E[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        g("div", {
          class: Se(["card-body collapse", y.value ? "" : "show"]),
          id: "widget_inventorydata"
        }, [
          g("div", R3, [
            g("table", T3, [
              g("colgroup", null, [
                E[1] || (E[1] = g("col", null, null, -1)),
                (T(!0), A(he, null, De(k.value, (W, R) => (T(), A("col", {
                  key: R,
                  id: `col${R}`,
                  style: _r(W.style)
                }, null, 12, P3))), 128))
              ]),
              g("thead", L3, [
                g("tr", A3, [
                  E[2] || (E[2] = g("td", { style: { position: "sticky", left: "0px", background: "var(--bs-card-bg)" } }, null, -1)),
                  (T(!0), A(he, null, De(k.value, (W, R) => Oe((T(), A("td", {
                    key: R,
                    "data-bs-placement": "top",
                    style: { background: "var(--bs-card-bg)" }
                  }, [
                    W.italic ? (T(), A("span", N3, U(W.label), 1)) : (T(), A("b", $3, U(W.label), 1))
                  ])), [
                    [L, W.title]
                  ])), 128))
                ])
              ]),
              g("tbody", null, [
                (T(), A(he, null, De(h, (W, R) => g("tr", { key: R }, [
                  g("td", I3, [
                    g("span", F3, U(W), 1)
                  ]),
                  (T(!0), A(he, null, De(k.value, (j, D) => {
                    var O;
                    return T(), A("td", {
                      key: D,
                      class: "text-center",
                      style: _r(
                        j.isRed && R === 0 ? "color: red; font-weight: bold;" : ""
                      )
                    }, U(C((O = j.values) == null ? void 0 : O[R], R)), 5);
                  }), 128))
                ])), 64))
              ])
            ])
          ])
        ], 2)
      ]);
    };
  }
}, z3 = { class: "card-title text-capitalize fs-5 me-auto" }, j3 = { class: "table table-sm table-hover table-borderless" }, U3 = { class: "text-capitalize" }, B3 = { class: "text-capitalize" }, V3 = { class: "text-capitalize" }, H3 = { key: 0 }, W3 = { colspan: "3" }, Y3 = { colspan: "3" }, G3 = {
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
    }), i = Nn(), s = e, c = zt(() => {
      var E;
      return ((E = s.widget[1]) == null ? void 0 : E.collapsed) ?? !1;
    }), h = () => {
      var E;
      (E = s.widget) != null && E[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !c.value }
        })
      );
    }, m = zt(() => {
      var E;
      return ((E = i.operationplan) == null ? void 0 : E.problems) || [];
    }), y = zt(() => m.value.length > 0), v = zt(() => {
      var E;
      return ((E = i.operationplan) == null ? void 0 : E.info) || "";
    }), k = zt(() => v.value ? v.value.split(`
`).filter((E) => E.trim() !== "") : []), C = zt(() => k.value.length > 0), N = zt(() => y.value || C.value);
    return (E, L) => (T(), A("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_problems",
        "aria-expanded": "false",
        "aria-controls": "widget_problems"
      }, [
        g("h5", z3, U(w(n)("problems")), 1),
        L[0] || (L[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_problems",
        class: Se(["card-body collapse", { show: !c.value }])
      }, [
        g("table", j3, [
          g("thead", null, [
            g("tr", null, [
              g("td", null, [
                g("b", U3, U(w(n)("name")), 1)
              ]),
              g("td", null, [
                g("b", B3, U(w(n)("start")), 1)
              ]),
              g("td", null, [
                g("b", V3, U(w(n)("end")), 1)
              ])
            ])
          ]),
          g("tbody", null, [
            N.value ? ct("", !0) : (T(), A("tr", H3, [
              g("td", W3, U(w(n)("no problems")), 1)
            ])),
            (T(!0), A(he, null, De(m.value, (W, R) => (T(), A("tr", {
              key: `problem-${R}`
            }, [
              g("td", null, U(W.description), 1),
              g("td", null, U(W.start), 1),
              g("td", null, U(W.end), 1)
            ]))), 128)),
            (T(!0), A(he, null, De(k.value, (W, R) => (T(), A("tr", {
              key: `info-${R}`
            }, [
              g("td", Y3, U(W), 1)
            ]))), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, K3 = { class: "card-title text-capitalize fs-5 me-auto" }, X3 = { class: "table table-sm table-hover table-borderless" }, Q3 = { class: "text-capitalize" }, J3 = { key: 0 }, Z3 = { class: "text-capitalize" }, t2 = { key: 0 }, e2 = ["colspan"], n2 = { key: 0 }, r2 = ["href"], o2 = {
  key: 1,
  style: { "white-space": "nowrap" }
}, a2 = { class: "dropdown d-inline-flex align-items-center" }, i2 = {
  class: "form-control w-auto dropdown-toggle",
  "data-bs-toggle": "dropdown",
  type: "button",
  style: { "min-width": "150px" }
}, s2 = { class: "dropdown-menu" }, l2 = ["onClick"], u2 = ["onClick"], c2 = ["href"], d2 = { key: 2 }, p2 = {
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
    }), i = Nn(), s = e, c = zt(() => {
      var W;
      return ((W = s.widget[1]) == null ? void 0 : W.collapsed) ?? !1;
    }), h = () => {
      var W;
      (W = s.widget) != null && W[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !c.value }
        })
      );
    }, m = zt(() => i.selectedOperationplans.length > 1), y = zt(() => i.multiSelectLoadplans), v = zt(() => {
      var W;
      if (m.value && i.selectedOperationplans.length > 0) {
        const R = /* @__PURE__ */ new Map();
        return i.selectedOperationplans.forEach((j) => {
          var Z;
          const D = typeof j == "string" ? j : j.reference || j.operationplan__reference, O = ((Z = y.value) == null ? void 0 : Z[D]) || j.loadplans;
          O && O.forEach((Q) => {
            var mt;
            const ut = (mt = Q.resource) == null ? void 0 : mt.name;
            if (ut)
              if (R.has(ut)) {
                const J = R.get(ut);
                J.quantity += Q.quantity || 0, J.references.push(Q.reference || D), (Q.alternates || []).forEach(
                  (Rt) => J.alternates.add(Rt.name)
                );
              } else
                R.set(ut, {
                  resource: Q.resource,
                  quantity: Q.quantity || 0,
                  references: [Q.reference || D],
                  alternates: new Set((Q.alternates || []).map((J) => J.name))
                });
          });
        }), Array.from(R.values()).map((j) => ({
          resource: j.resource,
          quantity: j.quantity,
          reference: j.references.join(", "),
          alternates: Array.from(j.alternates).map((D) => ({ name: D }))
        }));
      }
      return ((W = i.operationplan) == null ? void 0 : W.loadplans) || [];
    }), k = zt(() => v.value.length > 0);
    Xn(
      () => [m.value, i.selectedOperationplans],
      async ([W, R]) => {
        W && R && R.length > 0 && await i.fetchMultiSelectLoadplans(R);
      },
      { immediate: !0 }
    );
    const C = zt(() => window.url_prefix || "");
    function N(W, R) {
      var Z, Q;
      const j = W.resource.name;
      if (R === j) return;
      const D = v.value.findIndex(
        (ut) => ut.resource.name === j
      );
      if (D === -1) return;
      const O = v.value[D];
      if (O.resource.name = R, O.alternates && (O.alternates = O.alternates.map((ut) => ut.name === R ? { ...ut, name: j } : ut)), s.mode && (s.mode.startsWith("calendar") || s.mode === "kanban")) {
        const ut = ((Z = i.operationplan) == null ? void 0 : Z.reference) || ((Q = i.operationplan) == null ? void 0 : Q.operationplan__reference);
        if (ut) {
          const mt = v.value.map((J) => {
            var Rt;
            return [
              (Rt = J.resource) == null ? void 0 : Rt.name,
              J.quantity,
              ut
            ];
          });
          i.trackOperationplanChanges(ut, "resource", mt), window.isDataSaved = !1;
        }
      } else
        E(j, R);
    }
    function E(W, R) {
      if (typeof window.jQuery > "u") return;
      const j = window.jQuery("#grid");
      if (!j.length) return;
      const D = j.jqGrid("getGridParam", "selarrrow");
      if (!D || D.length === 0) return;
      const O = j.jqGrid("getGridParam", "colModel");
      let Z = O == null ? void 0 : O.find((ut) => ut.name === "resources");
      Z || (Z = O == null ? void 0 : O.find((ut) => ut.name === "resource"));
      let Q = O == null ? void 0 : O.find((ut) => ut.name === "reference");
      if (Q || (Q = O == null ? void 0 : O.find((ut) => ut.name === "operationplan__reference")), !(!Z || !Q))
        for (const ut of D) {
          const mt = j.jqGrid("getCell", ut, Z.name);
          if (Z.formatter === "detail" && mt === W)
            j.jqGrid("setCell", ut, Z.name, R, "dirty-cell"), j.jqGrid("setRowData", ut, !1, "edited"), L();
          else if (Z.formatter === "listdetail") {
            const J = j.jqGrid("getCell", ut, Q.name), Rt = mt.map((wt) => [
              wt[0] === W ? R : wt[0],
              wt[1],
              J
            ]);
            j.jqGrid("setCell", ut, Z.name, Rt, "dirty-cell"), j.jqGrid("setRowData", ut, !1, "edited"), L();
          }
        }
    }
    function L() {
      var R;
      window.jQuery("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
      const W = (R = window.upload) == null ? void 0 : R.warnUnsavedChanges;
      typeof W == "function" && (window.jQuery(window).off("beforeunload", W), window.jQuery(window).on("beforeunload", W));
    }
    return (W, R) => (T(), A("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_resources",
        "aria-expanded": "false",
        "aria-controls": "widget_resources"
      }, [
        g("h5", K3, U(w(n)("resource")), 1),
        R[2] || (R[2] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_resources",
        class: Se(["card-body collapse", { show: !c.value }])
      }, [
        g("table", X3, [
          g("thead", null, [
            g("tr", null, [
              g("td", null, [
                g("b", Q3, U(w(n)("name")), 1)
              ]),
              m.value ? ct("", !0) : (T(), A("td", J3, [
                g("b", Z3, U(w(n)("quantity")), 1)
              ]))
            ])
          ]),
          g("tbody", null, [
            k.value ? ct("", !0) : (T(), A("tr", t2, [
              g("td", {
                colspan: m.value ? 1 : 2
              }, U(w(n)("no resources")), 9, e2)
            ])),
            (T(!0), A(he, null, De(v.value, (j, D) => {
              var O, Z, Q, ut, mt;
              return T(), A("tr", { key: D }, [
                !j.alternates || j.alternates.length === 0 ? (T(), A("td", n2, [
                  Vt(U((O = j.resource) == null ? void 0 : O.name) + " ", 1),
                  g("a", {
                    href: `${C.value}/detail/input/resource/${w(_n)((Z = j.resource) == null ? void 0 : Z.name)}/`,
                    onClick: R[0] || (R[0] = Ee(() => {
                    }, ["stop"]))
                  }, [...R[3] || (R[3] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, r2)
                ])) : (T(), A("td", o2, [
                  g("div", a2, [
                    g("button", i2, U((Q = j.resource) == null ? void 0 : Q.name), 1),
                    g("ul", s2, [
                      g("li", null, [
                        g("a", {
                          role: "menuitem",
                          class: "dropdown-item text-capitalize",
                          onClick: Ee((J) => {
                            var Rt;
                            return N(
                              j,
                              (Rt = j.resource) == null ? void 0 : Rt.name
                            );
                          }, ["prevent"])
                        }, U((ut = j.resource) == null ? void 0 : ut.name), 9, l2)
                      ]),
                      (T(!0), A(he, null, De(j.alternates, (J, Rt) => (T(), A("li", { key: Rt }, [
                        g("a", {
                          role: "menuitem",
                          class: "dropdown-item text-capitalize",
                          onClick: Ee((wt) => N(j, J.name), ["prevent"])
                        }, U(J.name), 9, u2)
                      ]))), 128))
                    ]),
                    g("a", {
                      href: `${C.value}/detail/input/resource/${w(_n)((mt = j.resource) == null ? void 0 : mt.name)}/`,
                      onClick: R[1] || (R[1] = Ee(() => {
                      }, ["stop"]))
                    }, [...R[4] || (R[4] = [
                      g("span", { class: "fa fa-caret-right ps-1" }, null, -1)
                    ])], 8, c2)
                  ])
                ])),
                m.value ? ct("", !0) : (T(), A("td", d2, U(w(Xe)(j.quantity || 0)), 1))
              ]);
            }), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, f2 = { class: "card-title text-capitalize fs-5 me-auto" }, h2 = {
  class: "table table-sm table-hover table-borderless",
  style: { "table-layout": "auto", width: "100%" }
}, m2 = { key: 0 }, g2 = { style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" } }, b2 = { class: "text-capitalize" }, y2 = { class: "w-auto text-center px-3" }, _2 = { class: "text-capitalize text-center" }, v2 = { class: "w-auto text-center px-3" }, w2 = { class: "text-capitalize text-center" }, x2 = { class: "w-auto text-center px-3" }, k2 = { class: "text-capitalize text-center" }, E2 = { class: "w-auto text-center px-3" }, S2 = { class: "text-capitalize text-center" }, C2 = { key: 1 }, O2 = { style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" } }, D2 = { class: "text-capitalize" }, M2 = { class: "w-auto text-center px-3" }, R2 = { class: "text-capitalize" }, T2 = { class: "w-auto text-center px-3" }, P2 = { class: "text-capitalize" }, L2 = { class: "w-auto text-center px-3" }, A2 = { class: "text-capitalize" }, N2 = { key: 0 }, $2 = { colspan: "5" }, I2 = {
  key: 0,
  style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" }
}, F2 = { class: "d-flex align-items-center" }, q2 = {
  key: 0,
  class: "text-truncate",
  style: { "min-width": "0", "padding-right": "3px" }
}, z2 = {
  key: 1,
  class: "text-truncate",
  style: { "min-width": "0", "padding-right": "3px" }
}, j2 = ["href"], U2 = {
  key: 1,
  style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" }
}, B2 = { class: "dropdown d-flex w-100" }, V2 = {
  class: "btn btn-primary text-capitalize",
  "data-bs-toggle": "dropdown",
  type: "button",
  style: { "min-width": "150px" }
}, H2 = { class: "dropdown-menu" }, W2 = ["onClick"], Y2 = ["onClick"], G2 = {
  key: 2,
  class: "w-auto text-center px-3"
}, K2 = { class: "w-auto text-center px-3" }, X2 = { class: "w-auto text-center px-3" }, Q2 = {
  class: "w-auto text-center px-3",
  style: { "white-space": "nowrap" }
}, J2 = {
  __name: "BuffersCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const n = zt(() => window.url_prefix || ""), { t: i } = wn({
      useScope: "global",
      inheritLocale: !0
    }), s = Nn(), c = e, h = zt(() => {
      var E;
      return ((E = c.widget[1]) == null ? void 0 : E.collapsed) ?? !1;
    }), m = () => {
      var E;
      (E = c.widget) != null && E[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: c.widget[0], state: !h.value }
        })
      );
    }, y = zt(() => {
      const E = s.operationplan;
      return E && E.flowplans && Array.isArray(E.flowplans) && E.flowplans.length > 0;
    }), v = zt(() => s.operationplan.flowplans || []);
    function k(E, L) {
      var R;
      const W = (R = E.buffer) == null ? void 0 : R.item;
      if (L !== W) {
        const j = s.operationplan;
        if (j && j.flowplans) {
          const D = j.flowplans.find(
            (O) => {
              var Z;
              return ((Z = O.buffer) == null ? void 0 : Z.item) === W;
            }
          );
          D && (D.buffer.item = L, C(W, L), N());
        }
      }
    }
    function C(E, L) {
      var Z;
      const W = document.querySelector("#grid");
      if (!W) return;
      const R = window.jQuery(W), j = R.jqGrid("getGridParam", "selarrrow"), D = (Z = R.jqGrid("getGridParam", "colModel")) == null ? void 0 : Z.find((Q) => Q.name === "material");
      if (!D || !j) return;
      const O = R.jqGrid("getCell", j, "material");
      if (D.formatter === "detail" && O === E)
        R.jqGrid("setCell", j, "material", L, "dirty-cell"), R.jqGrid("setRowData", j, !1, "edited");
      else if (D.formatter === "listdetail") {
        const Q = [], ut = s.operationplan;
        ut && ut.flowplans && ut.flowplans.forEach((mt) => {
          var J;
          Q.push([(J = mt.buffer) == null ? void 0 : J.item, mt.quantity]);
        }), R.jqGrid("setCell", j, "material", Q, "dirty-cell"), R.jqGrid("setRowData", j, !1, "edited");
      }
    }
    function N() {
      const E = document.querySelector("#save"), L = document.querySelector("#undo");
      E && (E.classList.remove("btn-primary"), E.classList.add("btn-danger"), E.disabled = !1), L && (L.classList.remove("btn-primary"), L.classList.add("btn-danger"), L.disabled = !1);
    }
    return (E, L) => {
      const W = xa("tooltip");
      return T(), A("div", null, [
        g("div", {
          class: "card-header d-flex align-items-center",
          onClick: m,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_bufferspanel",
          "aria-expanded": "false",
          "aria-controls": "widget_bufferspanel"
        }, [
          g("h5", f2, U(w(i)("items")), 1),
          L[1] || (L[1] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        g("div", {
          id: "widget_bufferspanel",
          class: Se(["card-body collapse", { show: !h.value }]),
          style: { "max-height": "50vh", "overflow-y": "auto", "overflow-x": "hidden" }
        }, [
          g("table", h2, [
            g("thead", null, [
              w(s).operationplan.type === "DO" ? (T(), A("tr", m2, [
                g("th", g2, [
                  g("b", b2, U(w(i)("item")), 1)
                ]),
                g("th", y2, [
                  g("b", _2, U(w(i)("location")), 1)
                ]),
                g("th", v2, [
                  g("b", w2, U(w(i)("quantity")), 1)
                ]),
                g("th", x2, [
                  g("b", k2, U(w(i)("onhand")), 1)
                ]),
                g("th", E2, [
                  g("b", S2, U(w(i)("date")), 1)
                ])
              ])) : (T(), A("tr", C2, [
                g("th", O2, [
                  g("b", D2, U(w(i)("item")), 1)
                ]),
                g("th", M2, [
                  g("b", R2, U(w(i)("quantity")), 1)
                ]),
                g("th", T2, [
                  g("b", P2, U(w(i)("onhand")), 1)
                ]),
                g("th", L2, [
                  g("b", A2, U(w(i)("date")), 1)
                ])
              ]))
            ]),
            g("tbody", null, [
              y.value ? ct("", !0) : (T(), A("tr", N2, [
                g("td", $2, U(w(i)("no movements")), 1)
              ])),
              (T(!0), A(he, null, De(v.value, (R, j) => {
                var D, O, Z, Q, ut, mt, J, Rt;
                return T(), A("tr", {
                  key: j,
                  class: Se(j === 0 && R.quantity > 0 ? "border-top" : "")
                }, [
                  R.alternates ? (T(), A("td", U2, [
                    g("div", B2, [
                      g("button", V2, U((mt = R.buffer) == null ? void 0 : mt.item), 1),
                      g("ul", H2, [
                        g("li", null, [
                          g("a", {
                            role: "menuitem",
                            class: "dropdown-item text-capitalize",
                            onClick: Ee((wt) => {
                              var At;
                              return k(R, (At = R.buffer) == null ? void 0 : At.item);
                            }, ["prevent"])
                          }, U((J = R.buffer) == null ? void 0 : J.item), 9, W2)
                        ]),
                        (T(!0), A(he, null, De(R.alternates, (wt, At) => (T(), A("li", { key: At }, [
                          g("a", {
                            role: "menuitem",
                            class: "dropdown-item text-capitalize",
                            onClick: Ee((Ht) => k(R, wt), ["prevent"])
                          }, U(wt), 9, Y2)
                        ]))), 128))
                      ])
                    ])
                  ])) : (T(), A("td", I2, [
                    g("div", F2, [
                      (D = R.buffer) != null && D.description ? Oe((T(), A("span", q2, [
                        Vt(U((O = R.buffer) == null ? void 0 : O.item), 1)
                      ])), [
                        [W, R.buffer.description]
                      ]) : Oe((T(), A("span", z2, [
                        Vt(U((Z = R.buffer) == null ? void 0 : Z.item), 1)
                      ])), [
                        [W, (Q = R.buffer) == null ? void 0 : Q.item]
                      ]),
                      g("a", {
                        href: `${n.value}/detail/input/item/${w(_n)((ut = R.buffer) == null ? void 0 : ut.item)}/`,
                        onClick: L[0] || (L[0] = Ee(() => {
                        }, ["stop"])),
                        class: "flex-shrink-0"
                      }, [...L[2] || (L[2] = [
                        g("span", { class: "fa fa-caret-right" }, null, -1)
                      ])], 8, j2)
                    ])
                  ])),
                  w(s).operationplan.type === "DO" ? (T(), A("td", G2, U((Rt = R.buffer) == null ? void 0 : Rt.location), 1)) : ct("", !0),
                  g("td", K2, U(w(Xe)(R.quantity)), 1),
                  g("td", X2, U(w(Xe)(R.onhand)), 1),
                  g("td", Q2, U(w(jr)(R.date)), 1)
                ], 2);
              }), 128))
            ])
          ])
        ], 2)
      ]);
    };
  }
}, Z2 = { class: "card-title text-capitalize fs-5 me-auto" }, tx = { key: 0 }, ex = {
  key: 1,
  class: "table-responsive"
}, nx = { class: "table table-sm table-hover table-borderless" }, rx = { class: "text-capitalize" }, ox = { class: "text-capitalize" }, ax = { class: "text-capitalize" }, ix = { class: "text-capitalize" }, sx = ["href"], lx = { key: 0 }, ux = {
  key: 1,
  style: { "padding-right": "3px" }
}, cx = ["href"], dx = {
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
    }), i = Nn(), s = e, c = zt(() => {
      var k;
      return ((k = s.widget[1]) == null ? void 0 : k.collapsed) ?? !1;
    }), h = () => {
      var k;
      (k = s.widget) != null && k[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !c.value }
        })
      );
    }, m = zt(() => {
      var k;
      return ((k = i.operationplan) == null ? void 0 : k.pegging_demand) || [];
    }), y = zt(() => m.value.length > 0), v = zt(() => window.url_prefix || "");
    return (k, C) => {
      const N = xa("tooltip");
      return T(), A("div", null, [
        g("div", {
          class: "card-header d-flex align-items-center",
          onClick: h,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_demandpegging",
          "aria-expanded": "false",
          "aria-controls": "widget_demandpegging"
        }, [
          g("h5", Z2, U(w(n)("demand")), 1),
          C[2] || (C[2] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        g("div", {
          id: "widget_demandpegging",
          class: Se(["card-body collapse mb-1", { show: !c.value }]),
          style: { "max-height": "15em", overflow: "auto" }
        }, [
          y.value ? (T(), A("div", ex, [
            g("table", nx, [
              g("thead", null, [
                g("tr", null, [
                  g("td", null, [
                    g("b", rx, U(w(n)("name")), 1)
                  ]),
                  g("td", null, [
                    g("b", ox, U(w(n)("item")), 1)
                  ]),
                  g("td", null, [
                    g("b", ax, U(w(n)("due")), 1)
                  ]),
                  g("td", null, [
                    g("b", ix, U(w(n)("quantity")), 1)
                  ])
                ])
              ]),
              g("tbody", null, [
                (T(!0), A(he, null, De(m.value, (E, L) => {
                  var W, R, j, D, O, Z, Q, ut, mt, J;
                  return T(), A("tr", { key: L }, [
                    g("td", null, [
                      Vt(U((W = E.demand) == null ? void 0 : W.name) + " ", 1),
                      g("a", {
                        href: `${v.value}${(R = E.demand) != null && R.forecast ? "/detail/forecast/forecast/" : "/detail/input/demand/"}${w(_n)((j = E.demand) == null ? void 0 : j.name)}/`,
                        onClick: C[0] || (C[0] = Ee(() => {
                        }, ["stop"]))
                      }, [...C[3] || (C[3] = [
                        g("span", { class: "fa fa-caret-right" }, null, -1)
                      ])], 8, sx)
                    ]),
                    g("td", null, [
                      (O = (D = E.demand) == null ? void 0 : D.item) != null && O.description ? Oe((T(), A("span", lx, [
                        Vt(U(E.demand.item.name), 1)
                      ])), [
                        [N, E.demand.item.description]
                      ]) : (T(), A("span", ux, U((Q = (Z = E.demand) == null ? void 0 : Z.item) == null ? void 0 : Q.name), 1)),
                      g("a", {
                        href: `${v.value}/detail/input/item/${w(_n)((mt = (ut = E.demand) == null ? void 0 : ut.item) == null ? void 0 : mt.name)}/`,
                        onClick: C[1] || (C[1] = Ee(() => {
                        }, ["stop"]))
                      }, [...C[4] || (C[4] = [
                        g("span", { class: "fa fa-caret-right" }, null, -1)
                      ])], 8, cx)
                    ]),
                    g("td", null, U((J = E.demand) == null ? void 0 : J.due), 1),
                    g("td", null, U(w(Xe)(E.quantity)), 1)
                  ]);
                }), 128))
              ])
            ])
          ])) : (T(), A("div", tx, U(w(n)("There is no demand requiring this supply.")), 1))
        ], 2)
      ]);
    };
  }
}, px = { class: "card-title text-capitalize fs-5 me-auto" }, fx = { class: "table table-sm table-hover table-borderless" }, hx = { class: "text-capitalize" }, mx = { key: 0 }, gx = { colspan: "8" }, bx = ["href"], yx = { key: 0 }, _x = ["href"], vx = ["href"], wx = ["href"], xx = ["href"], kx = ["href"], Ex = ["href"], Sx = {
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
    }), i = Nn(), s = e, c = zt(() => {
      var j;
      return ((j = s.widget[1]) == null ? void 0 : j.collapsed) ?? !1;
    }), h = () => {
      var j;
      (j = s.widget) != null && j[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !c.value }
        })
      );
    }, m = zt(() => {
      var j;
      return ((j = i.operationplan) == null ? void 0 : j.network) || [];
    }), y = zt(() => m.value.length > 0), v = zt(() => window.url_prefix || "");
    function k(j, D) {
      return `${v.value}/data/input/operationplanmaterial/buffer/${_n(j + " @ " + D)}/`;
    }
    function C(j, D) {
      return `${k(j, D)}?noautofilter&operationplan__status__in=approved,confirmed&operationplan__type=PO&quantity__gt=0`;
    }
    function N(j, D) {
      return `${k(j, D)}?noautofilter&operationplan__status__in=approved,confirmed&operationplan__type=DO`;
    }
    function E(j, D) {
      return `${k(j, D)}?noautofilter&operationplan__status__in=approved,confirmed&operationplan__type__in=WO,MO&quantity__gt=0`;
    }
    function L(j, D, O) {
      return `${v.value}/data/input/demand/?noautofilter&status__in=open,quote&item=${_n(j)}&location=${_n(D)}&due__lt=${_n(O)}`;
    }
    function W(j, D, O) {
      return `${v.value}/data/input/demand/?noautofilter&status__in=open,quote&item=${_n(j)}&location=${_n(D)}&due__gte=${_n(O)}`;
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
    return (j, D) => (T(), A("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_networkstatus",
        "aria-expanded": "false",
        "aria-controls": "widget_networkstatus"
      }, [
        g("h5", px, U(w(n)("network status")), 1),
        D[7] || (D[7] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_networkstatus",
        class: Se(["card-body collapse", { show: !c.value }])
      }, [
        g("table", fx, [
          g("thead", null, [
            g("tr", null, [
              (T(), A(he, null, De(R, (O) => g("td", { key: O }, [
                g("b", hx, U(w(n)(O)), 1)
              ])), 64))
            ])
          ]),
          g("tbody", null, [
            y.value ? ct("", !0) : (T(), A("tr", mx, [
              g("td", gx, U(w(n)("no network information")), 1)
            ])),
            (T(!0), A(he, null, De(m.value, (O, Z) => (T(), A("tr", { key: Z }, [
              g("td", null, [
                Vt(U(O[0]) + " ", 1),
                g("a", {
                  href: `${v.value}/detail/input/item/${w(_n)(O[0])}/`,
                  onClick: D[0] || (D[0] = Ee(() => {
                  }, ["stop"]))
                }, [...D[8] || (D[8] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, bx),
                O[1] === !0 ? (T(), A("small", yx, U(w(n)("superseded")), 1)) : ct("", !0)
              ]),
              g("td", null, [
                Vt(U(O[2]) + " ", 1),
                g("a", {
                  href: `${v.value}/detail/input/location/${w(_n)(O[2])}/`,
                  onClick: D[1] || (D[1] = Ee(() => {
                  }, ["stop"]))
                }, [...D[9] || (D[9] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, _x)
              ]),
              g("td", null, U(w(Xe)(O[3])), 1),
              g("td", null, [
                Vt(U(w(Xe)(O[4])) + " ", 1),
                O[4] > 0 ? (T(), A("a", {
                  key: 0,
                  href: C(O[0], O[2]),
                  onClick: D[2] || (D[2] = Ee(() => {
                  }, ["stop"]))
                }, [...D[10] || (D[10] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, vx)) : ct("", !0)
              ]),
              g("td", null, [
                Vt(U(w(Xe)(O[5])) + " ", 1),
                O[5] != 0 ? (T(), A("a", {
                  key: 0,
                  href: N(O[0], O[2]),
                  onClick: D[3] || (D[3] = Ee(() => {
                  }, ["stop"]))
                }, [...D[11] || (D[11] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, wx)) : ct("", !0)
              ]),
              g("td", null, [
                Vt(U(w(Xe)(O[6])) + " ", 1),
                O[6] > 0 ? (T(), A("a", {
                  key: 0,
                  href: E(O[0], O[2]),
                  onClick: D[4] || (D[4] = Ee(() => {
                  }, ["stop"]))
                }, [...D[12] || (D[12] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, xx)) : ct("", !0)
              ]),
              g("td", null, [
                Vt(U(w(Xe)(O[7])) + " ", 1),
                O[7] > 0 ? (T(), A("a", {
                  key: 0,
                  href: L(O[0], O[2], O[9]),
                  onClick: D[5] || (D[5] = Ee(() => {
                  }, ["stop"]))
                }, [...D[13] || (D[13] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, kx)) : ct("", !0)
              ]),
              g("td", null, [
                Vt(U(w(Xe)(O[8])) + " ", 1),
                O[8] > 0 ? (T(), A("a", {
                  key: 0,
                  href: W(O[0], O[2], O[9]),
                  onClick: D[6] || (D[6] = Ee(() => {
                  }, ["stop"]))
                }, [...D[14] || (D[14] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Ex)) : ct("", !0)
              ])
            ]))), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, Cx = { class: "card-title text-capitalize fs-5 me-auto" }, Ox = { class: "table table-sm table-hover table-borderless" }, Dx = { class: "text-capitalize" }, Mx = { class: "text-capitalize" }, Rx = { class: "text-capitalize" }, Tx = { class: "text-capitalize" }, Px = { class: "text-capitalize" }, Lx = { class: "text-capitalize" }, Ax = { class: "text-capitalize" }, Nx = { class: "text-capitalize" }, $x = { class: "text-capitalize" }, Ix = { class: "text-capitalize" }, Fx = { key: 0 }, qx = { colspan: "8" }, zx = ["onClick"], jx = ["onClick"], Ux = {
  key: 2,
  class: "fa fa-fw fa-circle-thin"
}, Bx = { key: 0 }, Vx = ["href"], Hx = { key: 1 }, Wx = ["href"], Yx = { key: 2 }, Gx = ["href"], Kx = { key: 3 }, Xx = ["href"], Qx = { key: 4 }, Jx = ["href"], Zx = { key: 5 }, tk = { key: 6 }, ek = ["href"], nk = { key: 7 }, rk = ["href"], ok = ["href"], ak = {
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
    }), i = Nn(), s = i.operationplan, c = e, h = zt(() => {
      var C;
      return ((C = c.widget[1]) == null ? void 0 : C.collapsed) ?? !1;
    }), m = () => {
      var C;
      (C = c.widget) != null && C[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: c.widget[0], state: !h.value }
        })
      );
    }, y = zt(() => i.operationplan.downstreamoperationplans ? i.operationplan.downstreamoperationplans.filter(
      (C) => C[11] != 2
    ) : []), v = zt(() => window.url_prefix || "");
    function k(C, N = null) {
      if (N == null || N === "")
        return `${v.value}${C}`;
      const E = encodeURIComponent(N), L = C.endsWith("/") && !C.includes("?") ? "/" : "";
      return `${v.value}${C}${E}${L}`;
    }
    return (C, N) => (T(), A("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_downstream",
        "aria-expanded": "false",
        "aria-controls": "widget_downstream",
        onClick: m
      }, [
        g("h5", Cx, U(w(n)("downstream operations")), 1),
        N[0] || (N[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_downstream",
        class: Se(["card-body collapse", { show: !h.value }]),
        style: { "max-height": "15em", "overflow-y": "auto", "overflow-x": "hidden" }
      }, [
        g("table", Ox, [
          g("thead", null, [
            g("tr", null, [
              g("td", null, [
                g("b", Dx, U(w(n)("level")), 1)
              ]),
              g("td", null, [
                g("b", Mx, U(w(n)("reference")), 1)
              ]),
              g("td", null, [
                g("b", Rx, U(w(n)("type")), 1)
              ]),
              g("td", null, [
                g("b", Tx, U(w(n)("operation")), 1)
              ]),
              g("td", null, [
                g("b", Px, U(w(n)("status")), 1)
              ]),
              g("td", null, [
                g("b", Lx, U(w(n)("item")), 1)
              ]),
              g("td", null, [
                g("b", Ax, U(w(n)("location")), 1)
              ]),
              g("td", null, [
                g("b", Nx, U(w(n)("start date")), 1)
              ]),
              g("td", null, [
                g("b", $x, U(w(n)("end date")), 1)
              ]),
              g("td", null, [
                g("b", Ix, U(w(n)("quantity")), 1)
              ])
            ])
          ]),
          g("tbody", null, [
            w(s).downstreamoperationplans ? (T(!0), A(he, { key: 1 }, De(y.value, (E, L) => (T(), A("tr", { key: L }, [
              g("td", null, [
                E[11] == 0 ? (T(), A("span", {
                  key: 0,
                  class: "fa fa-fw fa-caret-right",
                  onClick: (W) => w(i).expandOrCollapse(L, "downstream")
                }, null, 8, zx)) : ct("", !0),
                E[11] == 1 ? (T(), A("span", {
                  key: 1,
                  class: "fa fa-fw fa-caret-down",
                  onClick: (W) => w(i).expandOrCollapse(L, "downstream")
                }, null, 8, jx)) : ct("", !0),
                E[11] == 3 ? (T(), A("span", Ux)) : ct("", !0),
                Vt("  " + U(E[0]), 1)
              ]),
              E[2] === "MO" ? (T(), A("td", Bx, [
                Vt(U(E[1]) + " ", 1),
                g("a", {
                  href: k(
                    "/data/input/manufacturingorder/?noautofilter&parentreference=",
                    E[1]
                  )
                }, [...N[1] || (N[1] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Vx)
              ])) : ct("", !0),
              E[2] === "WO" ? (T(), A("td", Hx, [
                Vt(U(E[1]) + " ", 1),
                g("a", {
                  href: k(
                    "/data/input/workorder/?noautofilter&parentreference=",
                    E[1]
                  )
                }, [...N[2] || (N[2] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Wx)
              ])) : ct("", !0),
              E[2] === "DO" ? (T(), A("td", Yx, [
                Vt(U(E[1]) + " ", 1),
                g("a", {
                  href: k(
                    "/data/input/distributionorder/?noautofilter&parentreference=",
                    E[1]
                  )
                }, [...N[3] || (N[3] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Gx)
              ])) : ct("", !0),
              E[2] === "PO" ? (T(), A("td", Kx, [
                Vt(U(E[1]) + " ", 1),
                g("a", {
                  href: k(
                    "/data/input/purchaseorder/?noautofilter&parentreference=",
                    E[1]
                  )
                }, [...N[4] || (N[4] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Xx)
              ])) : ct("", !0),
              E[2] === "DLVR" ? (T(), A("td", Qx, [
                Vt(U(E[1]) + " ", 1),
                g("a", {
                  href: k(
                    "/data/input/deliveryorder/?noautofilter&parentreference=",
                    E[1]
                  )
                }, [...N[5] || (N[5] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Jx)
              ])) : ct("", !0),
              E[2] === "STCK" ? (T(), A("td", Zx, U(E[1]), 1)) : ct("", !0),
              g("td", null, U(E[2]), 1),
              ["MO", "WO"].includes(E[2]) ? (T(), A("td", tk, [
                Vt(U(E[3]) + " ", 1),
                g("a", {
                  href: k("/detail/input/operation/", E[3]),
                  role: "input/operation"
                }, [...N[6] || (N[6] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, ek)
              ])) : ct("", !0),
              ["MO", "WO"].includes(E[2]) ? ct("", !0) : (T(), A("td", nk, U(E[3]), 1)),
              g("td", null, U(E[4]), 1),
              g("td", null, [
                Vt(U(E[5]) + " ", 1),
                E[5] ? (T(), A("a", {
                  key: 0,
                  href: k("/detail/input/item/", E[5]),
                  role: "input/item"
                }, [...N[7] || (N[7] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, rk)) : ct("", !0)
              ]),
              g("td", null, [
                Vt(U(E[6]) + " ", 1),
                E[6] ? (T(), A("a", {
                  key: 0,
                  href: k("/detail/input/location/", E[6]),
                  role: "input/location"
                }, [...N[8] || (N[8] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, ok)) : ct("", !0)
              ]),
              g("td", null, U(E[7]), 1),
              g("td", null, U(E[8]), 1),
              g("td", null, U(w(Xe)(E[9])) + " / " + U(w(Xe)(E[10])), 1)
            ]))), 128)) : (T(), A("tr", Fx, [
              g("td", qx, U(w(n)("no downstream information")), 1)
            ]))
          ])
        ])
      ], 2)
    ]));
  }
}, ik = { class: "card-title fs-5 me-auto text-capitalize" }, sk = { class: "table table-sm table-hover table-borderless" }, lk = { class: "text-capitalize" }, uk = { class: "text-capitalize" }, ck = { class: "text-capitalize" }, dk = { class: "text-capitalize" }, pk = { class: "text-capitalize" }, fk = { class: "text-capitalize" }, hk = { class: "text-capitalize" }, mk = { class: "text-capitalize" }, gk = { class: "text-capitalize" }, bk = { class: "text-capitalize" }, yk = { key: 0 }, _k = { colspan: "8" }, vk = ["onClick"], wk = ["onClick"], xk = {
  key: 2,
  class: "fa fa-fw fa-circle-thin"
}, kk = { key: 0 }, Ek = ["href"], Sk = { key: 1 }, Ck = ["href"], Ok = { key: 2 }, Dk = ["href"], Mk = { key: 3 }, Rk = ["href"], Tk = { key: 4 }, Pk = { key: 5 }, Lk = ["href"], Ak = { key: 6 }, Nk = ["href"], $k = ["href"], Ik = {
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
    }), i = Nn(), s = i.operationplan, c = e, h = zt(() => {
      var C;
      return ((C = c.widget[1]) == null ? void 0 : C.collapsed) ?? !1;
    }), m = () => {
      var C;
      (C = c.widget) != null && C[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: c.widget[0], state: !h.value }
        })
      );
    }, y = zt(() => i.operationplan.upstreamoperationplans ? i.operationplan.upstreamoperationplans.filter(
      (C) => C[11] !== 2
    ) : []), v = zt(() => window.url_prefix || "");
    function k(C, N = null) {
      if (N == null || N === "")
        return `${v.value}${C}`;
      const E = encodeURIComponent(N), L = C.endsWith("/") && !C.includes("?") ? "/" : "";
      return `${v.value}${C}${E}${L}`;
    }
    return (C, N) => (T(), A("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        "data-bs-toggle": "collapse",
        onClick: m,
        "data-bs-target": "#widget_upstream",
        "aria-expanded": "false",
        "aria-controls": "widget_upstream"
      }, [
        g("h5", ik, U(w(n)("upstream operations")), 1),
        N[2] || (N[2] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_upstream",
        class: Se(["card-body collapse", { show: !h.value }]),
        style: { "max-height": "15em", "overflow-y": "auto", "overflow-x": "hidden" }
      }, [
        g("table", sk, [
          g("thead", null, [
            g("tr", null, [
              g("td", null, [
                g("b", lk, U(w(n)("level")), 1)
              ]),
              g("td", null, [
                g("b", uk, U(w(n)("reference")), 1)
              ]),
              g("td", null, [
                g("b", ck, U(w(n)("type")), 1)
              ]),
              g("td", null, [
                g("b", dk, U(w(n)("operation")), 1)
              ]),
              g("td", null, [
                g("b", pk, U(w(n)("status")), 1)
              ]),
              g("td", null, [
                g("b", fk, U(w(n)("item")), 1)
              ]),
              g("td", null, [
                g("b", hk, U(w(n)("location")), 1)
              ]),
              g("td", null, [
                g("b", mk, U(w(n)("start date")), 1)
              ]),
              g("td", null, [
                g("b", gk, U(w(n)("end date")), 1)
              ]),
              g("td", null, [
                g("b", bk, U(w(n)("quantity")), 1)
              ])
            ])
          ]),
          g("tbody", null, [
            w(s).upstreamoperationplans ? ct("", !0) : (T(), A("tr", yk, [
              g("td", _k, U(w(n)("no upstream information")), 1)
            ])),
            (T(!0), A(he, null, De(y.value, (E, L) => (T(), A("tr", { key: L }, [
              g("td", null, [
                E[11] == 0 ? (T(), A("span", {
                  key: 0,
                  class: "fa fa-fw fa-caret-right",
                  onClick: (W) => w(i).expandOrCollapse(L, "upstream")
                }, null, 8, vk)) : ct("", !0),
                E[11] == 1 ? (T(), A("span", {
                  key: 1,
                  class: "fa fa-fw fa-caret-down",
                  onClick: (W) => w(i).expandOrCollapse(L, "upstream")
                }, null, 8, wk)) : ct("", !0),
                E[11] == 3 ? (T(), A("span", xk)) : ct("", !0),
                Vt("  " + U(E[0]), 1)
              ]),
              E[2] === "MO" ? (T(), A("td", kk, [
                Vt(U(E[1]) + " ", 1),
                g("a", {
                  href: k(
                    "/data/input/manufacturingorder/?noautofilter&parentreference=",
                    E[1]
                  )
                }, [...N[3] || (N[3] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Ek)
              ])) : ct("", !0),
              E[2] === "WO" ? (T(), A("td", Sk, [
                Vt(U(E[1]) + " ", 1),
                g("a", {
                  href: k(
                    "/data/input/workorder/?noautofilter&parentreference=",
                    E[1]
                  )
                }, [...N[4] || (N[4] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Ck)
              ])) : ct("", !0),
              E[2] === "DO" ? (T(), A("td", Ok, [
                Vt(U(E[1]) + " ", 1),
                g("a", {
                  href: k(
                    "/data/input/distributionorder/?noautofilter&parentreference=",
                    E[1]
                  )
                }, [...N[5] || (N[5] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Dk)
              ])) : ct("", !0),
              E[2] === "PO" ? (T(), A("td", Mk, [
                Vt(U(E[1]) + " ", 1),
                g("a", {
                  href: k(
                    "/data/input/purchaseorder/?noautofilter&parentreference=",
                    E[1]
                  )
                }, [...N[6] || (N[6] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Rk)
              ])) : ct("", !0),
              E[2] === "STCK" ? (T(), A("td", Tk, U(E[1]), 1)) : ct("", !0),
              g("td", null, U(E[2]), 1),
              ["MO", "WO"].includes(E[2]) ? (T(), A("td", Pk, [
                Vt(U(E[3]) + " ", 1),
                g("a", {
                  href: k("/detail/input/operation/", E[3]),
                  role: "input/operation"
                }, [...N[7] || (N[7] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Lk)
              ])) : ct("", !0),
              ["MO", "WO"].includes(E[2]) ? ct("", !0) : (T(), A("td", Ak, U(E[3]), 1)),
              g("td", null, U(E[4]), 1),
              g("td", null, [
                Vt(U(E[5]) + " ", 1),
                E[5] ? (T(), A("a", {
                  key: 0,
                  href: k("/detail/input/item/", E[5]),
                  role: "input/item",
                  onClick: N[0] || (N[0] = (W) => w(i).opendetail(C.event))
                }, [...N[8] || (N[8] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Nk)) : ct("", !0)
              ]),
              g("td", null, [
                Vt(U(E[6]) + " ", 1),
                E[6] ? (T(), A("a", {
                  key: 0,
                  href: k("/detail/input/location/", E[6]),
                  role: "input/location",
                  onClick: N[1] || (N[1] = (W) => w(i).opendetail(C.event))
                }, [...N[9] || (N[9] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, $k)) : ct("", !0)
              ]),
              g("td", null, U(E[7]), 1),
              g("td", null, U(E[8]), 1),
              g("td", null, U(w(Xe)(E[9])) + " / " + U(w(Xe)(E[10])), 1)
            ]))), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, Fk = { class: "card-title text-capitalize fs-5 me-auto" }, qk = { class: "table-responsive" }, zk = { class: "table table-hover table-sm" }, jk = { class: "text-capitalize" }, Uk = { key: 0 }, Bk = { colspan: "9" }, Vk = {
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
    }), i = Nn(), s = e, c = zt(() => {
      var k;
      return ((k = s.widget[1]) == null ? void 0 : k.collapsed) ?? !1;
    }), h = () => {
      var k;
      (k = s.widget) != null && k[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !c.value }
        })
      );
    }, m = zt(() => {
      var k, C;
      return ((C = (k = i.operationplan) == null ? void 0 : k.attributes) == null ? void 0 : C.supply) || [];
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
    return (k, C) => (T(), A("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_supply",
        "aria-expanded": "false",
        "aria-controls": "widget_supply"
      }, [
        g("h5", Fk, U(w(n)("supply information")), 1),
        C[0] || (C[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_supply",
        class: Se(["card-body collapse", { show: !c.value }])
      }, [
        g("div", qk, [
          g("table", zk, [
            g("thead", null, [
              g("tr", null, [
                (T(), A(he, null, De(v, (N) => g("td", { key: N }, [
                  g("b", jk, U(w(n)(N)), 1)
                ])), 64))
              ])
            ]),
            g("tbody", null, [
              y.value ? ct("", !0) : (T(), A("tr", Uk, [
                g("td", Bk, U(w(n)("no supply information")), 1)
              ])),
              (T(!0), A(he, null, De(m.value, (N, E) => (T(), A("tr", { key: E }, [
                (T(!0), A(he, null, De(N, (L, W) => (T(), A("td", { key: W }, U(L), 1))), 128))
              ]))), 128))
            ])
          ])
        ])
      ], 2)
    ]));
  }
}, Hk = { key: 0 }, Wk = { class: "card-title text-capitalize fs-5 me-auto" }, Yk = { class: "table-responsive" }, Gk = { class: "table table-hover table-sm table-borderless" }, Kk = { class: "text-capitalize" }, Xk = { class: "text-capitalize" }, Qk = { class: "text-capitalize" }, Jk = { key: 0 }, Zk = { class: "text-capitalize" }, tE = { key: 1 }, eE = { class: "text-capitalize" }, nE = { key: 2 }, rE = { class: "text-capitalize" }, oE = { key: 3 }, aE = { class: "text-capitalize" }, iE = { key: 0 }, sE = ["colspan"], lE = ["href"], uE = ["href"], cE = { key: 0 }, dE = { key: 1 }, pE = { key: 2 }, fE = { key: 3 }, hE = {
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
    }), i = Nn(), s = e, c = zt(() => {
      var J;
      return ((J = s.widget[1]) == null ? void 0 : J.collapsed) ?? !1;
    }), h = () => {
      var J;
      (J = s.widget) != null && J[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !c.value }
        })
      );
    }, m = zt(() => i.multipleGanttSelectData), y = zt(() => {
      var J;
      return ((J = m.value) == null ? void 0 : J.entityType) || null;
    }), v = zt(() => y.value === "resource"), k = zt(() => y.value === "buffer"), C = zt(() => y.value === "demand"), N = zt(() => m.value ? v.value ? m.value.operationplans || [] : k.value ? m.value.flowplans || [] : C.value ? m.value.pegging || [] : [] : []), E = zt(() => N.value.length > 0);
    function L(J) {
      var Rt, wt;
      return v.value ? J.reference : k.value ? (Rt = J.operationplan) == null ? void 0 : Rt.reference : C.value ? (wt = J.operationplan) == null ? void 0 : wt.reference : "";
    }
    function W(J) {
      var Rt, wt, At, Ht, Qt;
      return v.value ? (Rt = J.operation) == null ? void 0 : Rt.name : k.value ? (At = (wt = J.operationplan) == null ? void 0 : wt.operation) == null ? void 0 : At.name : C.value ? (Qt = (Ht = J.operationplan) == null ? void 0 : Ht.operation) == null ? void 0 : Qt.name : "";
    }
    function R(J) {
      return J.quantity;
    }
    function j(J) {
      return k.value ? J.onhand : "";
    }
    function D(J) {
      var Rt;
      return v.value ? jr(J.start) : C.value ? jr((Rt = J.operationplan) == null ? void 0 : Rt.start) : "";
    }
    function O(J) {
      var Rt;
      return v.value ? jr(J.end) : C.value ? jr((Rt = J.operationplan) == null ? void 0 : Rt.end) : "";
    }
    function Z(J) {
      return k.value ? J.date : "";
    }
    const Q = window.url_prefix || "";
    function ut(J) {
      var Ht, Qt;
      const Rt = L(J);
      if (!Rt) return "";
      let wt;
      if (v.value ? wt = J.ordertype : k.value ? wt = (Ht = J.operationplan) == null ? void 0 : Ht.ordertype : C.value && (wt = (Qt = J.operationplan) == null ? void 0 : Qt.ordertype), wt === "STCK") return "";
      const At = {
        PO: "purchaseorder",
        DO: "distributionorder",
        WO: "workorder"
      }[wt] || "manufacturingorder";
      return `${Q}/detail/input/${At}/${_n(Rt)}/`;
    }
    function mt(J) {
      const Rt = W(J);
      return Rt ? `${Q}/detail/input/operation/${_n(Rt)}/` : "";
    }
    return (J, Rt) => m.value ? (T(), A("div", Hk, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_multiple_gantt",
        "aria-expanded": "false",
        "aria-controls": "widget_multiple_gantt"
      }, [
        g("h5", Wk, U(w(n)("operationplans")), 1),
        Rt[0] || (Rt[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_multiple_gantt",
        class: Se(["card-body collapse", { show: !c.value }])
      }, [
        g("div", Yk, [
          g("table", Gk, [
            g("thead", null, [
              g("tr", null, [
                g("th", null, [
                  g("b", Kk, U(w(n)("reference")), 1)
                ]),
                g("th", null, [
                  g("b", Xk, U(w(n)("operation")), 1)
                ]),
                g("th", null, [
                  g("b", Qk, U(w(n)("quantity")), 1)
                ]),
                k.value ? (T(), A("th", Jk, [
                  g("b", Zk, U(w(n)("onhand")), 1)
                ])) : ct("", !0),
                k.value ? (T(), A("th", tE, [
                  g("b", eE, U(w(n)("date")), 1)
                ])) : ct("", !0),
                k.value ? ct("", !0) : (T(), A("th", nE, [
                  g("b", rE, U(w(n)("start")), 1)
                ])),
                k.value ? ct("", !0) : (T(), A("th", oE, [
                  g("b", aE, U(w(n)("end")), 1)
                ]))
              ])
            ]),
            g("tbody", null, [
              E.value ? ct("", !0) : (T(), A("tr", iE, [
                g("td", {
                  colspan: (k.value, 5)
                }, U(w(n)("no operations planned")), 9, sE)
              ])),
              (T(!0), A(he, null, De(N.value, (wt, At) => (T(), A("tr", { key: At }, [
                g("td", null, [
                  Vt(U(L(wt)) + " ", 1),
                  ut(wt) ? (T(), A("a", {
                    key: 0,
                    href: ut(wt)
                  }, [...Rt[1] || (Rt[1] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, lE)) : ct("", !0)
                ]),
                g("td", null, [
                  Vt(U(W(wt)) + " ", 1),
                  mt(wt) ? (T(), A("a", {
                    key: 0,
                    href: mt(wt)
                  }, [...Rt[2] || (Rt[2] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, uE)) : ct("", !0)
                ]),
                g("td", null, U(R(wt)), 1),
                k.value ? (T(), A("td", cE, U(j(wt)), 1)) : ct("", !0),
                k.value ? (T(), A("td", dE, U(Z(wt)), 1)) : ct("", !0),
                k.value ? ct("", !0) : (T(), A("td", pE, U(D(wt)), 1)),
                k.value ? ct("", !0) : (T(), A("td", fE, U(O(wt)), 1))
              ]))), 128))
            ])
          ])
        ])
      ], 2)
    ])) : ct("", !0);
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
const mE = ma({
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
    const n = zt(() => window.url_prefix || ""), { t: i } = wn({
      useScope: "global",
      inheritLocale: !0
    }), s = Nn(), c = ye(0);
    Xn(
      () => {
        var O, Z;
        return [(O = e.opplan) == null ? void 0 : O.quantity, (Z = e.opplan) == null ? void 0 : Z.operationplan__quantity];
      },
      () => {
        c.value++;
      },
      { deep: !0 }
    );
    const h = window.mode, m = Br.reportKey.split(".").pop(), y = !0, v = window.actions, k = "duration";
    function C(O, Z) {
      const Q = O.startdate || O.operationplan__startdate;
      return Q ? Z instanceof Date ? Q.getFullYear() === Z.getFullYear() && Q.getMonth() === Z.getMonth() && Q.getDate() === Z.getDate() : window.moment(Q).isSame(Z.date, "day") : !1;
    }
    function N(O, Z) {
      let Q = O.enddate || O.operationplan__enddate;
      return Q ? (Q > (O.startdate || O.operationplan__startdate) && (Q = new Date(Q - 1)), Z instanceof Date ? Q.getFullYear() === Z.getFullYear() && Q.getMonth() === Z.getMonth() && Q.getDate() === Z.getDate() : window.moment(Q).isSame(Z.date, "day")) : !1;
    }
    function E(O) {
      return O === void 0 ? !1 : O === s.operationplan.reference;
    }
    function L(O) {
      return O && Object.prototype.hasOwnProperty.call(O, "operationplan__status") ? O.operationplan__status : O == null ? void 0 : O.status;
    }
    function W(O, Z) {
      if (!O) return;
      const Q = Object.hasOwn(O, "operationplan__status") ? "operationplan__status" : "status", ut = O[Q], mt = O.reference || O.operationplan__reference;
      s.setEditFormValues(Q, Z), s.trackOperationplanChanges(mt, Q, Z), O[Q] = Z, s.moveKanbanCard(mt, ut, Z);
    }
    function R(O, Z, Q, ut) {
      if (!O) return;
      const mt = O.reference || O.operationplan__reference;
      O.type === "WO" && O.operationplan__status && (Z = Z === "operationplan__status" ? "status" : Z);
      const J = O.status || O.operationplan__status;
      s.setKanbanCardValue(mt, Z, J, ut), s.setEditFormValues(Z, ut), s.trackOperationplanChanges(mt, Z, ut), Z === "status" && J !== ut && s.moveKanbanCard(mt, J, ut);
    }
    function j(O) {
      switch (O) {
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
    function D(O) {
      return j(L(O));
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
      calendarmode: k,
      isStart: C,
      isEnd: N,
      isSelected: E,
      getStatus: L,
      setStatus: W,
      changeCard: R,
      getStatusIcon: j,
      displayStatusIcon: D,
      numberFormat: Xe,
      dateTimeFormat: jr,
      adminEscape: _n,
      dateFormat: Xy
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
      return window.kanban_card_template || (window.kanban_card_template = Bi), ma({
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
}), gE = { class: "row kanban-columns" }, bE = ["data-column"], yE = {
  draggable: "true",
  class: "card-header"
}, _E = { class: "dropdown float-end" }, vE = {
  class: "dropdown-menu dropdown-menu-right",
  style: { "min-width": "0" }
}, wE = ["onClick"], xE = { class: "card-title text-capitalize" }, kE = { class: "badge" }, EE = {
  key: 0,
  style: { "font-size": "65%" }
}, SE = ["data-column"], CE = ["data-index", "onClick"], Ip = !0, OE = {
  __name: "KanbanBoard",
  setup(e) {
    const n = /* @__PURE__ */ new WeakMap(), { t: i } = wn({
      useScope: "global",
      inheritLocale: !0
    }), s = Nn(), c = window.actions;
    function h(L) {
      const W = L == null ? void 0 : L.detail;
      if (!W || W.preferenceKey !== window.reportkey) return;
      const R = W.patch || {};
      if (Object.prototype.hasOwnProperty.call(R, "columns")) {
        const j = W.document || {};
        Array.isArray(j.columns) && (s.kanbancolumns = [...j.columns]);
      }
    }
    _o(async () => {
      document.addEventListener("preferences:synced", h), window.setHeights();
      try {
        if (await s.loadKanbanData(), await zr(), window.setHeights(), typeof window.Sortable < "u") {
          document.querySelectorAll(".column-body").forEach((R) => {
            const j = n.get(R);
            if (j && typeof j.destroy == "function")
              try {
                j.destroy();
              } catch {
              }
            const D = window.Sortable.create(R, {
              group: "kanban",
              draggable: ".card-kanban",
              ghostClass: "sortable-ghost",
              dragClass: "sortable-drag",
              animation: 150,
              onMove: () => !(Object.hasOwn(c, "erp_incr_export") || !Ip),
              onEnd: (O) => {
                var wt, At, Ht;
                const Z = (At = (wt = O.item) == null ? void 0 : wt.querySelector("[data-reference]")) == null ? void 0 : At.getAttribute("data-reference"), Q = O.from.getAttribute("data-column"), ut = O.item.parentElement.getAttribute("data-column");
                if (!Z || !ut || !Q || Object.hasOwn(c, "erp_incr_export") || !Ip) return;
                window.isDataSaved = !1;
                const mt = (Ht = s.kanbanoperationplans[Q]) == null ? void 0 : Ht.rows;
                if (!mt) return;
                const J = mt.findIndex(
                  (Qt) => Qt.reference == Z || Qt.operationplan__reference == Z || Qt.id == Z
                );
                if (J === -1) {
                  console.error("Card not found in source column:", Z);
                  return;
                }
                const Rt = mt[J].reference || mt[J].operationplan__reference || Z;
                if (ut !== Q) {
                  const Qt = Object.prototype.hasOwnProperty.call(
                    mt[J],
                    "operationplan__status"
                  ) ? "operationplan__status" : "status";
                  s.trackOperationplanChanges(
                    Rt,
                    Qt,
                    ut
                  ), s.setKanbanStatus(
                    Q,
                    O.oldIndex,
                    ut,
                    O.newIndex,
                    Rt
                  ), s.moveKanbanCard(
                    Rt,
                    Q,
                    ut,
                    O.newIndex
                  );
                } else {
                  const [Qt] = mt.splice(O.oldIndex, 1);
                  mt.splice(O.newIndex, 0, Qt);
                }
              }
            });
            n.set(R, D);
          });
          const W = document.querySelector(
            "#kanban .kanban-columns"
          );
          if (W) {
            const R = n.get(W);
            if (R && typeof R.destroy == "function")
              try {
                R.destroy();
              } catch {
              }
            const j = window.Sortable.create(W, {
              animation: 150,
              draggable: ".kanban-col",
              // direct children of the row
              handle: ".card-header",
              // drag columns by their header
              ghostClass: "sortable-ghost",
              dragClass: "sortable-drag",
              onEnd: (D) => {
                if (D.oldIndex === D.newIndex) return;
                const O = [...y.value], [Z] = O.splice(D.oldIndex, 1);
                O.splice(D.newIndex, 0, Z);
                const Q = s.kanbancolumns.filter(
                  (ut) => v.value.includes(ut) && !O.includes(ut)
                );
                s.kanbancolumns = [...O, ...Q], Cn({ columns: [...O] });
              }
            });
            n.set(W, j);
          }
        }
      } catch (L) {
        console.error("Failed to load kanban data:", L);
      }
    });
    const m = zt(() => s.kanbancolumns), y = zt(() => m.value.filter(
      (L) => !v.value.includes(L)
    )), v = ye([]), k = zt(() => {
      const L = {};
      return m.value.forEach((W) => {
        const R = s.kanbanoperationplans[W];
        if (R && R.rows)
          for (const j of R.rows)
            j.type = j.operationplan__type || j.type || window.default_operationplan_type, j.reference = j.operationplan__reference || j.reference, Object.prototype.hasOwnProperty.call(j, "quantity") && (j.quantity = parseFloat(j.quantity)), Object.prototype.hasOwnProperty.call(j, "operationplan__quantity") && (j.operationplan__quantity = parseFloat(j.operationplan__quantity)), Object.prototype.hasOwnProperty.call(j, "quantity_completed") && (j.quantity_completed = parseFloat(j.quantity_completed)), Object.prototype.hasOwnProperty.call(
              j,
              "operationplan__quantity_completed"
            ) && (j.operationplan__quantity_completed = parseFloat(
              j.operationplan__quantity_completed
            )), Object.prototype.hasOwnProperty.call(j, "operationplan__status") && (j.status = j.operationplan__status), Object.prototype.hasOwnProperty.call(j, "operationplan__origin") && (j.origin = j.operationplan__origin), [j.color, j.inventory_status] = N(j);
        L[W] = R;
      }), L;
    });
    function C(L) {
      v.value.push(L), Cn({ columns: [...y.value] });
    }
    function N(L) {
      if (L.color === void 0 || L.color === "") return [void 0, ""];
      const W = parseInt(L.color);
      if (L.inventory_item || L.leadtime) {
        if (!isNaN(W))
          return W >= 100 && W < 999999 ? ["rgba(0,128,0,0.5)", Math.round(L.computed_color) + "%"] : W === 0 ? ["rgba(255,0,0,0.5)", Math.round(L.computed_color) + "%"] : W === 999999 ? [void 0, ""] : [
            "rgba(255," + Math.round(W / 100 * 255) + ",0,0.5)",
            Math.round(L.computed_color) + "%"
          ];
      } else {
        let R = Math.round(parseInt(L.delay) / 8640) / 10;
        if (isNaN(R) && (R = Math.round(parseInt(L.operationplan__delay) / 8640) / 10), parseInt(L.criticality) === 999 || parseInt(L.operationplan__criticality) === 999)
          return [void 0, ""];
        if (R < 0)
          return ["rgba(0,128,0,0.5)", -R + " " + i("days early")];
        if (R === 0) return ["rgba(0,128,0,0.5)", i("on time")];
        if (R > 0)
          return W > 100 || W < 0 ? ["rgba(255,0,0,0.5)", R + " " + i("days late")] : [
            "rgba(255," + Math.round(W / 100 * 255) + ",0,0.5)",
            R + " " + i("days late")
          ];
      }
      return [void 0, ""];
    }
    function E(L) {
      s.operationplan.reference && s.operationplan.reference == L.reference && L.selected || s.operationplan.operationplan__reference && s.operationplan.operationplan__reference == L.reference && L.selected || (L.selected = !0, s.loadOperationplans([L.reference], !0, [L.reference], !0));
    }
    return Wi(() => {
      document.removeEventListener("preferences:synced", h);
    }), (L, W) => w(s).mode === "kanban" ? (T(), zn(S0, {
      key: 0,
      to: "#kanban"
    }, [
      g("div", gE, [
        (T(!0), A(he, null, De(y.value, (R) => {
          var j, D, O, Z;
          return T(), A("div", {
            key: R,
            "data-column": R,
            class: "col gy-3 kanban-col"
          }, [
            g("div", {
              class: Se(["card kanbancolumn", { hidden: v.value.includes(R) }])
            }, [
              g("div", yE, [
                g("div", _E, [
                  W[0] || (W[0] = g("a", {
                    class: "dropdown-toggle",
                    style: { cursor: "pointer" },
                    "data-bs-toggle": "dropdown",
                    "aria-haspopup": "true",
                    "aria-expanded": "true"
                  }, [
                    g("i", { class: "fa fa-ellipsis-h" })
                  ], -1)),
                  g("ul", vE, [
                    g("li", null, [
                      g("a", {
                        class: "dropdown-item text-capitalize",
                        onClick: (Q) => C(R)
                      }, U(w(i)("hide")), 9, wE)
                    ])
                  ])
                ]),
                g("h3", xE, [
                  Vt(U(R) + "   ", 1),
                  g("span", kE, [
                    Vt(U((j = k.value[R]) == null ? void 0 : j.records) + " ", 1),
                    ((D = k.value[R]) == null ? void 0 : D.records) > ((O = k.value[R]) == null ? void 0 : O.rows.length) ? (T(), A("span", EE, U((Z = k.value[R]) == null ? void 0 : Z.rows.length) + " " + U(w(i)("shown")), 1)) : ct("", !0)
                  ])
                ])
              ]),
              g("div", {
                class: "card-body column-body",
                style: { "overflow-y": "auto" },
                "data-column": R
              }, [
                k.value[R] ? (T(!0), A(he, { key: 0 }, De(k.value[R].rows, (Q, ut) => (T(), A("div", {
                  class: "card-kanban",
                  key: Q.id || Q.reference,
                  "data-index": ut,
                  onClick: (mt) => E(Q)
                }, [
                  Ge(mE, {
                    opplan: Q,
                    opplan_index: ut
                  }, null, 8, ["opplan", "opplan_index"])
                ], 8, CE))), 128)) : ct("", !0)
              ], 8, SE)
            ], 2)
          ], 8, bE);
        }), 128))
      ])
    ])) : ct("", !0);
  }
}, DE = { class: "modal-content" }, ME = { class: "modal-header" }, RE = { class: "modal-title" }, TE = {
  key: 0,
  class: "mb-3"
}, PE = { class: "mb-0" }, LE = {
  key: 1,
  class: "mt-3"
}, AE = { class: "modal-footer justify-content-between" }, NE = {
  key: 0,
  class: "modal-backdrop fade show"
}, pa = {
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
    const i = e, s = n, c = zt({
      get: () => i.modelValue,
      set: (y) => s("update:modelValue", y)
    }), h = () => {
      c.value = !1, s("close");
    }, m = (y) => {
      y.target === y.currentTarget && h();
    };
    return (y, v) => (T(), A("div", null, [
      Ge(kd, { name: "modal-fade" }, {
        default: rn(() => [
          c.value ? (T(), A("div", {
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
              g("div", DE, [
                g("div", ME, [
                  g("h5", RE, U(e.title), 1),
                  e.closable ? (T(), A("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: h
                  })) : ct("", !0)
                ]),
                g("div", {
                  class: "modal-body",
                  style: _r(
                    e.scrollable ? { maxHeight: "350px", overflow: "auto" } : null
                  )
                }, [
                  e.message ? (T(), A("div", TE, [
                    g("p", PE, U(e.message), 1)
                  ])) : ct("", !0),
                  e.details ? (T(), A("div", LE, U(e.details), 1)) : ct("", !0),
                  Ln(y.$slots, "content")
                ], 4),
                g("div", AE, [
                  Ln(y.$slots, "actions", {}, () => [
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
          ])) : ct("", !0)
        ]),
        _: 3
      }),
      Ge(kd, { name: "modal-backdrop-fade" }, {
        default: rn(() => [
          c.value ? (T(), A("div", NE)) : ct("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, $E = { class: "modal-dialog modal-dialog-centered" }, IE = { class: "modal-content" }, FE = { class: "modal-header bg-danger" }, qE = { class: "modal-title" }, zE = {
  class: "modal-body",
  style: { "max-height": "350px", overflow: "auto" }
}, jE = {
  key: 0,
  class: "mb-3"
}, UE = { class: "mb-0" }, BE = {
  key: 1,
  class: "mt-3"
}, VE = { class: "modal-footer" }, HE = {
  key: 1,
  class: "modal-backdrop fade show"
}, gh = {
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
    const i = e, s = n, c = zt({
      get: () => i.modelValue,
      set: (y) => s("update:modelValue", y)
    }), h = () => {
      c.value = !1, s("close");
    }, m = (y) => {
      y.target === y.currentTarget && h();
    };
    return (y, v) => (T(), A("div", null, [
      c.value ? (T(), A("div", {
        key: 0,
        class: "modal fade show",
        style: { display: "block", "z-index": "10000" },
        tabindex: "-1",
        role: "dialog",
        onClick: m
      }, [
        g("div", $E, [
          g("div", IE, [
            g("div", FE, [
              g("h5", qE, U(e.title), 1),
              g("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                onClick: h
              })
            ]),
            g("div", zE, [
              e.message ? (T(), A("div", jE, [
                g("p", UE, U(e.message), 1)
              ])) : ct("", !0),
              e.details ? (T(), A("div", BE, U(e.details), 1)) : ct("", !0),
              Ln(y.$slots, "content")
            ]),
            g("div", VE, [
              Ln(y.$slots, "actions", {}, () => [
                g("button", {
                  type: "button",
                  class: "btn btn-primary",
                  onClick: h
                }, " Close ")
              ])
            ])
          ])
        ])
      ])) : ct("", !0),
      c.value ? (T(), A("div", HE)) : ct("", !0)
    ]));
  }
}, WE = { class: "row" }, YE = ["data-widget", "data-widget-width"], GE = ["data-widget"], KE = {
  __name: "OperationplanDetails",
  emits: ["opplan-form-changed", "resource-changed"],
  setup(e, { emit: n }) {
    function i(q, K = {}) {
      let dt = [];
      function Ft(Ut, it, H) {
        Ut.addEventListener(it, H), dt.push({ el: Ut, event: it, handler: H });
      }
      function re(Ut) {
        const it = (Pt) => {
          try {
            return window.jQuery("#grid").getRowData(Pt);
          } catch (Kt) {
            console.log("Cannot get row data for id", Pt, ":", Kt);
          }
          return null;
        }, H = (Pt) => {
          const Kt = (Pt == null ? void 0 : Pt.detail) || {};
          if (q.setMultipleGanttSelectData(null), Kt.execute === "displayInfo") {
            if (Kt.selectedRows.length === 0)
              q.undo(!0);
            else if (Kt.selectedRows.length > 1)
              B(Pt, !0);
            else if (Kt.selectedRows.length < 2) {
              if (Kt.status !== !1 && !Kt.forceRefresh && Kt.reference == q.operationplan.reference)
                return;
              if (q._postSaveReference && q._postSaveReference === Kt.reference && !Kt.forceRefresh) {
                q._postSaveReference = null;
                return;
              }
              q._postSaveReference = null;
              const de = Kt.selectedReferences || Kt.selectedRows;
              q.loadOperationplans(
                [Kt.reference],
                Kt.status,
                de,
                window.savedData,
                Kt.forceRefresh || !1
              );
            }
          } else
            q.undo(!0);
        }, B = (Pt, Kt) => {
          const de = (Pt == null ? void 0 : Pt.detail) || {};
          if (de.status === !1 && !Kt) {
            if (q._postSaveReference) {
              q._postSaveReference = null;
              return;
            }
            q.undo(!0);
            return;
          }
          if (de.operationplanData && de.colModel) {
            q.processAggregatedInfo(de.operationplanData, de.colModel);
            return;
          }
          const un = de.selectedRows || [], hn = [];
          try {
            for (const vt of un) {
              const xt = it(vt);
              xt && hn.push(xt);
            }
            const Lt = window.jQuery("#grid").jqGrid ? window.jQuery("#grid").jqGrid("getGridParam", "colModel") : void 0;
            q.processAggregatedInfo(hn, Lt);
          } catch (Lt) {
            console.error("Error in All Select Event Handler", Lt);
          }
        }, pt = (Pt) => {
          const Kt = (Pt == null ? void 0 : Pt.detail) || {};
          Kt.selectiondata && q.processAggregatedInfo(Kt.selectiondata, Kt.colModel);
        }, jt = Ll(
          ({ reference: Pt, field: Kt, value: de }) => {
            q.applyGridCellEdit({ reference: Pt, field: Kt, value: de }), window.isDataSaved = !1;
          },
          10
        ), te = (Pt) => {
          const Kt = Pt == null ? void 0 : Pt.detail;
          if (Kt && Kt.field && typeof Kt.value < "u")
            try {
              jt({
                reference: Kt.reference,
                field: Kt.field,
                value: Kt.value
              });
            } catch (de) {
              console.warn(
                "Failed to apply grid cell edit from displayonpanel event",
                de
              );
            }
        }, se = (Pt) => {
          const Kt = (Pt == null ? void 0 : Pt.detail) || {};
          Kt.field && (window.isDataSaved = !1, q.applyGridCellEdit({
            reference: Kt.reference,
            field: Kt.field,
            value: Kt.value
          }));
        }, Ce = () => {
          var Pt;
          return (Pt = K.onTriggerSave) == null ? void 0 : Pt.call(K);
        }, ve = () => {
          var Pt;
          return (Pt = K.onTriggerCopy) == null ? void 0 : Pt.call(K);
        }, bt = (Pt) => {
          var Kt;
          return (Kt = K.onTriggerDelete) == null ? void 0 : Kt.call(K, Pt);
        }, Ot = () => q.undo(), xe = (Pt) => {
          const Kt = (Pt == null ? void 0 : Pt.detail) || {};
          Kt.mode && q.setMode(Kt.mode);
        }, ke = (Pt) => {
          const Kt = (Pt == null ? void 0 : Pt.detail) || {};
          Kt.status && q.setStatus(Kt.status);
        }, Ae = Ll(() => {
          try {
            q.dataRowHeight != null && Cn({ height: q.dataRowHeight });
          } catch (Pt) {
            console.warn("Failed to save row height preference", Pt);
          }
        }, 400), Fe = (Pt) => {
          ((Pt == null ? void 0 : Pt.detail) || {}).source === "dragend" && Ae();
        }, on = (Pt) => {
          var de;
          const Kt = (Pt == null ? void 0 : Pt.detail) || {};
          !Kt.mode || !Kt.modeChangeFunction || (q.hasChanges ? (de = K.onAttemptModeChange) == null || de.call(K, Kt) : Kt.modeChangeFunction());
        }, Hn = (Pt) => {
          const Kt = Pt == null ? void 0 : Pt.detail;
          Kt ? q.setMultipleGanttSelectData(Kt) : q.undo(!0);
        }, Wn = (Pt) => {
          var de, un;
          const Kt = ((de = Pt == null ? void 0 : Pt.detail) == null ? void 0 : de.reference) || ((un = q.operationplan) == null ? void 0 : un.reference);
          if (Kt)
            if (q._postSaveReference = Kt, q.selectedOperationplans.length > 1) {
              const hn = q.selectedOperationplans.map(
                (Lt) => typeof Lt == "string" ? Lt : Lt.id || Lt.reference || Lt.operationplan__reference
              ).filter(Boolean);
              window.__pendingReselectionRefs = hn;
            } else
              q.loadOperationplans([Kt], !0, [Kt], !1, !0);
        }, Jn = (Pt) => {
          var Kt;
          return (Kt = K.onTriggerERPExport) == null ? void 0 : Kt.call(K, Pt);
        }, xn = (Pt) => {
          var hn;
          const de = ((Pt == null ? void 0 : Pt.detail) || {}).fav || {}, un = () => {
            var vt;
            const Lt = {};
            if (de.columns && Array.isArray(de.columns) && (q.kanbancolumns = de.columns, window.columns = de.columns, Lt.columns = de.columns), typeof de.grouping < "u" && (q.setGrouping(de.grouping), window.grouping = de.grouping, typeof de.groupingdir < "u" && (q.groupingdir = de.groupingdir, window.groupingdir = de.groupingdir, Lt.groupingdir = de.groupingdir)), de.widgets) {
              Lt.widgets = de.widgets;
              try {
                (vt = K.onApplyFavoriteWidgets) == null || vt.call(K, de.widgets);
              } catch (xt) {
                console.warn("Failed to apply favorite widgets", xt);
              }
            }
            Object.keys(Lt).length && Cn(Lt), typeof de.filter < "u" && On(de.filter);
          };
          try {
            q.hasChanges ? (hn = K.onAttemptModeChange) == null || hn.call(K, {
              mode: q.mode,
              modeChangeFunction: un
            }) : un();
          } catch (Lt) {
            console.warn("Failed to apply favorite detail prefs", Lt);
          }
        }, On = (Pt) => {
          try {
            const Kt = typeof Pt == "string" ? Pt : JSON.stringify(Pt);
            let de = null;
            try {
              de = Kt ? JSON.parse(Kt) : null;
            } catch (un) {
              console.warn(
                "Failed to parse favorite filter, keeping current filter",
                un
              );
              return;
            }
            window.initialfilter = de, window.thefilter = de, typeof q.setCurrentFilter == "function" ? q.setCurrentFilter(de || "") : q.currentFilter = de || "", q.mode === "kanban" ? q.loadKanbanData(de) : q.mode && q.mode.startsWith("calendar") && q.loadCalendarData(de);
          } catch (Kt) {
            console.warn("Failed to apply favorite filter", Kt);
          }
        };
        Ft(Ut, "singleSelect", H), Ft(Ut, "allSelect", B), Ft(Ut, "processAggregatedInfo", pt), Ft(Ut, "displayonpanel", te), Ft(Ut, "gridCellEdited", se), Ft(Ut, "triggerSave", Ce), Ft(Ut, "triggerCopy", ve), Ft(Ut, "triggerDelete", bt), Ft(Ut, "triggerUndo", Ot), Ft(Ut, "setMode", xe), Ft(Ut, "refreshStatus", ke), Ft(Ut, "setRowHeight", Fe), Ft(Ut, "attemptModeChange", on), Ft(Ut, "multipleGanttSelect", Hn), Ft(Ut, "saved", Wn), Ft(Ut, "triggerERPExport", Jn), Ft(Ut, "favorite-apply", xn);
      }
      function oe() {
        for (const { el: Ut, event: it, handler: H } of dt)
          Ut.removeEventListener(it, H);
        dt = [];
      }
      return { attach: re, detach: oe };
    }
    const { t: s } = wn({
      useScope: "global",
      inheritLocale: !0
    }), c = n, h = ye(null), m = Nn(), y = ye(!1), v = ye([]), k = ye(""), C = ye(!1), N = ye([]), E = ye(""), L = ye(""), W = async () => {
      const q = v.value;
      try {
        await $.ajax({
          url: location.pathname,
          data: JSON.stringify([{ copy: q }]),
          type: "POST",
          contentType: "application/json",
          success: function() {
            $("#delete_selected, #copy_selected, #edit_selected").prop(
              "disabled",
              !0
            ), $(".cbox, #cb_grid.cbox").prop("checked", !1), y.value = !1, v.value = [], m.loadKanbanData();
          },
          error: function(K) {
            if (K.status == 401) {
              location.reload();
              return;
            }
            k.value = K.responseText;
          }
        });
      } catch (K) {
        k.value = K.message || "Copy failed";
      }
    }, R = async () => {
      const q = N.value, K = L.value;
      try {
        await $.ajax({
          url: K,
          data: JSON.stringify([{ delete: q }]),
          type: "POST",
          contentType: "application/json",
          success: function() {
            $("#delete_selected, #copy_selected, #edit_selected").prop(
              "disabled",
              !0
            ), $(".cbox, #cb_grid.cbox").prop("checked", !1), C.value = !1, N.value = [], m.loadKanbanData();
          },
          error: function(dt) {
            if (dt.status == 401) {
              location.reload();
              return;
            }
            E.value = dt.responseText;
          }
        });
      } catch (dt) {
        console.error("Delete failed:", dt), E.value = dt.message || "Delete failed";
      }
    }, j = ye(0), D = ye({}), O = () => [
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
    ], Z = (q, K) => (q && q.length > 0 ? q : O()).map((re) => ({
      ...re,
      cols: re.cols.map((oe) => ({
        ...oe,
        widgets: oe.widgets.map(([Ut, it]) => [
          Ut,
          { ...it, collapsed: K[Ut] ?? it.collapsed ?? !1 }
        ])
      }))
    })), Q = zt(() => (j.value, Z(Sn("widgets"), D.value))), ut = zt(() => m.isKanbanMode), mt = ye(!1), J = ye(!1), Rt = ye(!1), wt = ye(""), At = zt(() => m.exporting);
    let Ht = null;
    const Qt = () => {
      mt.value = !1, Ht && m.saveOperationplanChanges().then(() => {
        m.hasChanges || Ht(), Ht = null;
      }).catch((q) => {
        console.error("Failed to save operation plan before mode change:", q), Ht = null;
      });
    }, ae = () => {
      mt.value = !1, Ht = null;
    };
    Xn(
      () => m.hasChanges,
      (q) => {
        typeof jQuery < "u" && (q ? jQuery("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1) : jQuery("#save, #undo").removeClass("btn-danger").addClass("btn-primary").prop("disabled", !0));
      }
    ), Xn(
      () => m.selectedOperationplans,
      (q) => {
        if (typeof jQuery < "u" && m.mode === "kanban") {
          const K = q && q.length > 0;
          ["#actions1", "#actions2", "#copy_selected", "#delete_selected"].forEach(
            (dt) => {
              const Ft = jQuery(dt);
              Ft.length && Ft.prop("disabled", !K);
            }
          );
        }
      },
      { deep: !0 }
    ), Xn(
      () => m.selectedOperationplans,
      (q) => {
        (q == null ? void 0 : q.length) > 1 && m.fetchMultiSelectLoadplans(q);
      },
      { immediate: !0 }
    );
    function ft(q) {
      return {
        operationplan: v3,
        inventorygraph: D3,
        inventorydata: q3,
        operationproblems: G3,
        operationresources: p2,
        operationflowplans: J2,
        operationdemandpegging: dx,
        networkstatus: Sx,
        downstreamoperationplans: ak,
        upstreamoperationplans: Ik,
        supplyinformation: Vk,
        multipleGanttOperationplans: hE
      }[q] || null;
    }
    function ge(q) {
      c("opplan-form-changed", q);
    }
    function yt(q) {
      c("resource-changed", q);
    }
    function Mt(q) {
      var dt, Ft, re, oe;
      if (q === "multipleGanttOperationplans")
        return m.multipleGanttSelectData !== null;
      if (q === "operationresources") {
        if (((Ft = (dt = m.operationplan) == null ? void 0 : dt.loadplans) == null ? void 0 : Ft.length) > 0) return !0;
        if (((re = m.selectedOperationplans) == null ? void 0 : re.length) > 1) {
          for (const Ut of m.selectedOperationplans) {
            const it = typeof Ut == "string" ? Ut : (Ut == null ? void 0 : Ut.reference) || (Ut == null ? void 0 : Ut.opplanerationplan__reference), H = it && ((oe = m.multiSelectLoadplans) == null ? void 0 : oe[it]) || (Ut == null ? void 0 : Ut.loadplans);
            if ((H == null ? void 0 : H.length) > 0) return !0;
            const B = (Ut == null ? void 0 : Ut.resource) || (Ut == null ? void 0 : Ut.resources);
            if (Array.isArray(B) && B.some(
              (pt) => Array.isArray(pt) && pt.length >= 2 && String(pt[0])
            ))
              return !0;
          }
          return !1;
        }
        return !1;
      }
      if (!m.operationplan || m.operationplan.id === "-1") return !1;
      const K = {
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
      return q === "operationplan" || K[q] && K[q]();
    }
    const Xt = async () => {
      wt.value = "", await m.erpExport(), m.exportError ? (m.exportError === "No response from server" ? wt.value = s("No response from server") : m.exportError === "No records with status proposed, approved or confirmed" ? wt.value = s(
        "No records with status proposed, approved or confirmed"
      ) : m.exportError.startsWith("Server error: ") ? wt.value = s("Server error: ") + m.exportError.split(": ")[1] : m.exportError === "Export failed: Unexpected response format from server" ? wt.value = s(
        "Export failed: Unexpected response format from server"
      ) : m.exportError === "Export failed: Unknown error" ? wt.value = s("Export failed: Unknown error") : wt.value = m.exportError, m.exportError = null, J.value = !1, Rt.value = !0) : J.value = !1;
    };
    function we(q) {
      const K = D.value || {};
      return (q || []).map((dt) => ({
        ...dt,
        cols: (dt.cols || []).map((Ft) => ({
          ...Ft,
          widgets: (Ft.widgets || []).map(([re, oe]) => [
            re,
            {
              ...oe || {},
              collapsed: K[re] ?? (oe || {}).collapsed ?? !1
            }
          ])
        }))
      }));
    }
    function Et() {
      return we(Sn("widgets") || O());
    }
    function ue() {
      var re, oe, Ut, it;
      const q = Sn("widgets") || [];
      if (typeof window.widget > "u" || typeof window.widget.getConfig != "function")
        return Et();
      const K = window.widget.getConfig();
      if (!K || !K.length) return Et();
      const dt = {};
      for (const H of q)
        for (const [B, pt] of ((oe = (re = H.cols) == null ? void 0 : re[0]) == null ? void 0 : oe.widgets) || []) dt[B] = pt;
      const Ft = /* @__PURE__ */ new Set();
      for (const H of K)
        for (const [B] of ((it = (Ut = H.cols) == null ? void 0 : Ut[0]) == null ? void 0 : it.widgets) || []) Ft.add(B);
      return we(
        K.map((H) => {
          var jt, te, se, Ce, ve;
          const B = (((te = (jt = H.cols) == null ? void 0 : jt[0]) == null ? void 0 : te.widgets) || []).filter(([bt]) => dt[bt]).map(([bt]) => [bt, dt[bt]]), pt = q.find((bt) => bt.name === H.name);
          for (const [bt, Ot] of ((Ce = (se = pt == null ? void 0 : pt.cols) == null ? void 0 : se[0]) == null ? void 0 : Ce.widgets) || [])
            Ft.has(bt) || B.push([bt, Ot]);
          return { ...H, cols: [{ ...((ve = H.cols) == null ? void 0 : ve[0]) || {}, widgets: B }] };
        })
      );
    }
    const It = /* @__PURE__ */ new WeakMap();
    function pe(q) {
      try {
        const K = q && ue();
        if (!K) return;
        Cn({ widgets: K }), j.value++, zr(() => {
          try {
            Me();
          } catch (dt) {
            console.warn("Failed to re-init widgets after reorder", dt);
          }
        });
      } catch (K) {
        console.warn("Failed to persist widget reorder", K);
      }
    }
    function Me() {
      typeof window.Sortable > "u" || document.querySelectorAll(".widget-list").forEach((q) => {
        const K = It.get(q);
        if (K && typeof K.destroy == "function")
          try {
            K.destroy();
          } catch {
          }
        try {
          It.set(
            q,
            window.Sortable.create(q, {
              group: "widgets",
              draggable: ".widget",
              handle: ".widget-handle",
              animation: 100,
              onEnd: pe
            })
          );
        } catch (dt) {
          console.warn("Failed to make widget column sortable", dt);
        }
      });
    }
    function Ie() {
      typeof document > "u" || document.querySelectorAll(".widget-list").forEach((q) => {
        const K = It.get(q);
        if (K && typeof K.destroy == "function")
          try {
            K.destroy();
          } catch {
          }
        It.delete(q);
      });
    }
    function Te(q) {
      if (!q || !q.length) return;
      const K = { ...D.value };
      for (const dt of q)
        for (const Ft of dt.cols || [])
          for (const [re, oe] of Ft.widgets || [])
            oe && typeof oe.collapsed < "u" && (K[re] = oe.collapsed);
      D.value = K, Cn({ widgets: q }), j.value++, zr(() => {
        try {
          Me();
        } catch (dt) {
          console.warn("Failed to re-init widgets after favorite restore", dt);
        }
      });
    }
    const ce = i(m, {
      onTriggerSave: () => {
        m.hasChanges && m.saveOperationplanChanges().catch((q) => {
          console.error("Failed to save operation plan:", q), m.error = {
            title: "Save Failed",
            showError: !0,
            message: "There was an error saving your changes.",
            details: q.message || "Unknown error",
            type: "error"
          };
        });
      },
      onTriggerCopy: () => {
        const q = m.selectedOperationplans || [];
        q.length > 0 && (v.value = q, k.value = "", y.value = !0);
      },
      onTriggerDelete: (q) => {
        var Ft;
        const K = m.selectedOperationplans || [], dt = ((Ft = q == null ? void 0 : q.detail) == null ? void 0 : Ft.url) || window.url_prefix + "/data/operationplan/operationplan/";
        L.value = dt, K.length === 1 ? location.href = dt + encodeURIComponent(K[0]) + "/delete/" : K.length > 0 && (N.value = K, E.value = "", C.value = !0);
      },
      onAttemptModeChange: (q) => {
        Ht = q.modeChangeFunction, mt.value = !0;
      },
      onTriggerERPExport: (q) => {
        var dt;
        const K = ((dt = q == null ? void 0 : q.detail) == null ? void 0 : dt.mode) === "kanban";
        if (J.value = !0, wt.value = "", K) {
          const Ft = m.operationplan;
          if (!Ft || !Ft.reference) return;
          const re = (Ft == null ? void 0 : Ft.status) || (Ft == null ? void 0 : Ft.operationplan__status);
          ["proposed", "approved", "confirmed"].includes(re) || (wt.value = s(
            "No records with status proposed, approved or confirmed"
          ), m.setExporting(!1));
        }
      },
      onApplyFavoriteWidgets: (q) => Te(q)
    }), be = (q) => {
      const K = (q == null ? void 0 : q.detail) || {};
      K.widget && (D.value = {
        ...D.value,
        [K.widget]: K.state
      }, zr(() => {
        Cn({ widgets: Et() });
      }));
    }, Le = (q) => {
      const K = q == null ? void 0 : q.detail;
      if (K) {
        try {
          m.kanbancolumns && (K.columns = [...m.kanbancolumns]);
        } catch (dt) {
          console.warn("Failed to collect kanban columns for preferences", dt);
        }
        try {
          K.widgets = Et();
        } catch (dt) {
          console.warn("Failed to collect widgets for preferences", dt);
        }
        try {
          if (m.mode && m.mode !== "table") {
            const dt = m.currentFilter || window.thefilter || window.initialfilter;
            dt && (K.filter = typeof dt == "string" ? dt : JSON.stringify(dt));
          }
        } catch (dt) {
          console.warn("Failed to collect filter for preferences", dt);
        }
      }
    }, _t = (q) => {
      const K = q == null ? void 0 : q.detail;
      if (!K || K.preferenceKey !== window.reportkey) return;
      const dt = K.patch || {};
      Object.prototype.hasOwnProperty.call(dt, "widgets") && (j.value++, zr(() => {
        try {
          Me();
        } catch {
        }
      }));
    };
    return _o(() => {
      var K;
      const q = document.getElementById("app") || document;
      ce.attach(q), h.value = q, q.addEventListener("widget-toggle", be), q.addEventListener("collect-preferences", Le), document.addEventListener("preferences:synced", _t), (K = Sn("widgets")) != null && K.length || Cn({ widgets: O() }), Me();
    }), Vp(() => {
      ce.detach(), Ie(), document.removeEventListener("preferences:synced", _t), h.value && (h.value.removeEventListener("widget-toggle", be), h.value.removeEventListener(
        "collect-preferences",
        Le
      ));
    }), (q, K) => (T(), A("div", WE, [
      Ge(pa, {
        modelValue: mt.value,
        "onUpdate:modelValue": K[0] || (K[0] = (dt) => mt.value = dt),
        title: w(s)("Save or cancel your changes first"),
        message: w(s)("There are unsaved changes on this page."),
        type: "warning"
      }, {
        actions: rn(() => [
          g("button", {
            type: "button",
            class: "btn btn-primary",
            onClick: ae
          }, U(w(s)("Return to page")), 1),
          g("button", {
            type: "button",
            class: "btn btn-danger",
            onClick: Qt
          }, U(w(s)("Save")), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message"]),
      Ge(pa, {
        modelValue: y.value,
        "onUpdate:modelValue": K[2] || (K[2] = (dt) => y.value = dt),
        title: w(s)("Copy data"),
        message: w(s)("You are about to duplicate %s objects").replace(
          "%s",
          v.value.length
        ),
        details: k.value,
        type: k.value ? "error" : "info"
      }, {
        actions: rn(() => [
          g("button", {
            type: "button",
            class: "btn btn-gray",
            onClick: K[1] || (K[1] = (dt) => y.value = !1)
          }, U(w(s)("Cancel")), 1),
          g("button", {
            type: "button",
            class: "btn btn-primary",
            onClick: W
          }, U(w(s)("Confirm")), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message", "details", "type"]),
      Ge(pa, {
        modelValue: C.value,
        "onUpdate:modelValue": K[4] || (K[4] = (dt) => C.value = dt),
        title: w(s)("Delete data"),
        message: w(s)(
          "You are about to delete %s objects AND ALL RELATED RECORDS!"
        ).replace("%s", N.value.length),
        details: E.value,
        type: E.value ? "error" : "warning"
      }, {
        actions: rn(() => [
          g("button", {
            type: "button",
            class: "btn btn-gray",
            onClick: K[3] || (K[3] = (dt) => C.value = !1)
          }, U(w(s)("Cancel")), 1),
          g("button", {
            type: "button",
            class: "btn btn-primary",
            onClick: R
          }, U(w(s)("Confirm")), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message", "details", "type"]),
      Ge(pa, {
        modelValue: J.value,
        "onUpdate:modelValue": K[6] || (K[6] = (dt) => J.value = dt),
        title: w(s)("Export"),
        message: w(s)("Export selected records?")
      }, {
        actions: rn(() => [
          g("button", {
            type: "button",
            class: "btn btn-gray",
            onClick: K[5] || (K[5] = (dt) => J.value = !1)
          }, U(At.value ? w(s)("Close") : w(s)("Cancel")), 1),
          At.value ? ct("", !0) : (T(), A("button", {
            key: 0,
            type: "button",
            class: "btn btn-primary",
            onClick: Xt
          }, U(w(s)("Confirm")), 1))
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message"]),
      Ge(pa, {
        modelValue: w(m).exportSuccess,
        "onUpdate:modelValue": K[7] || (K[7] = (dt) => w(m).exportSuccess = dt),
        title: w(s)("Export successful"),
        message: w(s)("Export successful"),
        type: "info"
      }, null, 8, ["modelValue", "title", "message"]),
      Ge(gh, {
        modelValue: Rt.value,
        "onUpdate:modelValue": K[8] || (K[8] = (dt) => Rt.value = dt),
        title: w(s)("Export message"),
        details: wt.value
      }, null, 8, ["modelValue", "title", "details"]),
      ut.value ? (T(), zn(OE, { key: 0 })) : ct("", !0),
      (T(!0), A(he, null, De(Q.value, (dt) => {
        var Ft, re, oe;
        return T(), A("div", {
          key: j.value + ":" + dt.name,
          class: Se(["widget-list col-12", "col-lg-" + (((Ft = dt.cols) == null ? void 0 : Ft[0].width) || "6")]),
          "data-widget": dt.name,
          "data-widget-width": ((re = dt.cols) == null ? void 0 : re[0].width) || "6"
        }, [
          (oe = dt.cols) != null && oe[0] ? (T(!0), A(he, { key: 0 }, De(dt.cols[0].widgets || [], (Ut, it) => (T(), A(he, {
            key: Ut[0] || it
          }, [
            Mt(Ut[0]) ? (T(), A("div", {
              key: 0,
              class: "card widget mb-3",
              "data-widget": Ut[0]
            }, [
              (T(), zn(C0(ft(Ut[0])), {
                widget: Ut,
                onOpplanFormChanged: ge,
                onResourceChanged: yt
              }, null, 40, ["widget"]))
            ], 8, GE)) : ct("", !0)
          ], 64))), 128)) : ct("", !0)
        ], 10, YE);
      }), 128))
    ]));
  }
}, XE = { class: "mb-3" }, QE = {
  __name: "App",
  setup(e) {
    const n = Nn(), i = zt({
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
      var h, m, y, v, k;
      return T(), A("main", null, [
        g("div", null, [
          g("div", XE, [
            Ge(KE)
          ]),
          Ge(gh, {
            modelValue: i.value,
            "onUpdate:modelValue": c[0] || (c[0] = (C) => i.value = C),
            title: ((h = w(n).error) == null ? void 0 : h.title) || "Error",
            message: ((m = w(n).error) == null ? void 0 : m.message) || "",
            details: ((y = w(n).error) == null ? void 0 : y.details) || "",
            type: ((v = w(n).error) == null ? void 0 : v.type) || "error",
            "show-details": !!((k = w(n).error) != null && k.details)
          }, null, 8, ["modelValue", "title", "message", "details", "type", "show-details"])
        ])
      ]);
    };
  }
}, vl = (e) => e && typeof e == "object" && !Array.isArray(e), Wl = (e, ...n) => {
  if (!n.length) return e;
  const i = n.shift();
  if (vl(e) && vl(i))
    for (const s in i)
      vl(i[s]) ? (e[s] || Object.assign(e, { [s]: {} }), Wl(e[s], i[s])) : Object.assign(e, { [s]: i[s] });
  return Wl(e, ...n);
}, JE = Wl(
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
function ZE(e) {
  return kw({
    globalInjection: !0,
    locale: document.documentElement.lang,
    fallbackLocale: "en",
    messages: e,
    missingWarn: !1,
    fallbackWarn: !1
  });
}
const tS = ZE(JE), eS = { show: 500, hide: 100 };
function bh(e) {
  return typeof e == "string" ? { title: e } : { ...e || {} };
}
function yh(e, n) {
  return n.title ?? e.getAttribute("data-bs-title") ?? e.getAttribute("title") ?? "";
}
function _h(e, n) {
  if (e.hasAttribute("data-bs-delay"))
    try {
      return JSON.parse(e.getAttribute("data-bs-delay"));
    } catch {
    }
  return n.delay !== void 0 ? n.delay : { ...eS };
}
function vh(e, n) {
  const i = bh(n);
  return JSON.stringify([
    yh(e, i),
    i.placement ?? e.getAttribute("data-bs-placement") ?? "top",
    i.trigger ?? "hover",
    _h(e, i),
    i.html ?? e.getAttribute("data-bs-html") ?? "false"
  ]);
}
function nS(e, n) {
  const i = bh(n), s = yh(e, i);
  s && e.setAttribute("data-bs-title", s);
  const c = e.getAttribute("data-bs-html");
  return window.bootstrap.Tooltip.getOrCreateInstance(e, {
    container: "body",
    trigger: i.trigger ?? "hover",
    placement: i.placement ?? e.getAttribute("data-bs-placement") ?? "top",
    delay: _h(e, i),
    html: i.html ?? c === "true"
  });
}
function rS(e) {
  return e == null || e === !1 ? !1 : typeof e == "string" ? e !== "" : e.title !== null && e.title !== void 0 && e.title !== "";
}
function oS(e) {
  return wh(e).some(
    (n) => n.classList.contains("show") || n.getAttribute("aria-expanded") === "true"
  );
}
function Fp(e, n) {
  var s;
  const i = window.bootstrap.Tooltip.getInstance(e);
  if (i && i.dispose(), e.removeAttribute("data-bs-original-title"), !rS(n)) {
    e._vTooltipSig = null;
    return;
  }
  nS(e, n), oS(e) && ((s = window.bootstrap.Tooltip.getInstance(e)) == null || s.disable()), e._vTooltipSig = vh(e, n);
}
function wh(e) {
  var n;
  return (n = e.matches) != null && n.call(e, '[data-bs-toggle="dropdown"]') ? [e] : [...e.querySelectorAll('[data-bs-toggle="dropdown"]')];
}
function qp(e) {
  const n = wh(e);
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
function wl(e) {
  typeof e._vTooltipDropdownCleanup == "function" && (e._vTooltipDropdownCleanup(), e._vTooltipDropdownCleanup = null);
}
const aS = {
  mounted(e, n) {
    window.bootstrap && (Fp(e, n.value), wl(e), e._vTooltipDropdownCleanup = qp(e));
  },
  updated(e, n) {
    window.bootstrap && (vh(e, n.value) !== e._vTooltipSig && Fp(e, n.value), wl(e), e._vTooltipDropdownCleanup = qp(e));
  },
  unmounted(e) {
    if (wl(e), !window.bootstrap) return;
    const n = window.bootstrap.Tooltip.getInstance(e);
    n && n.dispose(), e._vTooltipSig = null;
  }
}, xh = "operationplan:mount-request", kh = "operationplan:mounted", Eh = "operationplan:unmount-request", Sh = "operationplan:unmounted", Vo = O0({
  dirty: {}
});
function fa(e) {
  return String(e).padStart(2, "0");
}
function iS(e) {
  const n = e instanceof Date ? e : new Date(e);
  return `${n.getFullYear()}-${fa(n.getMonth() + 1)}-${fa(n.getDate())} ${fa(n.getHours())}:${fa(n.getMinutes())}:${fa(n.getSeconds())}`;
}
function sS(e, n, i, s = {}) {
  if (!e || !n) return;
  const c = i instanceof Date ? iS(i) : i, h = Vo.dirty[e] || { id: e };
  s.hasOperationplanReference && (h.operationplan__reference = e), h[n] = c, Vo.dirty[e] = h;
}
function zp() {
  Vo.dirty = {};
}
function lS() {
  return Object.values(Vo.dirty);
}
function xl() {
  return Object.keys(Vo.dirty).length > 0;
}
const uS = 864e5;
function ns() {
  return typeof window < "u" ? window.moment : void 0;
}
function Yo(e) {
  const n = ns();
  if (!n) return null;
  const i = n(e);
  return typeof i.locale == "function" ? i.locale("en") : i;
}
function Vi(e) {
  return String(e).padStart(2, "0");
}
function jp(e) {
  const n = ns();
  return n ? n(e).format("YYYY-MM-DD HH:MM:SS") : `${e.getFullYear()}-${Vi(e.getMonth() + 1)}-${Vi(e.getDate())} 00:00:00`;
}
function zo(e) {
  const n = new Date(e);
  return n.setHours(0, 0, 0, 0), n;
}
function Ur(e, n) {
  return e.getFullYear() === n.getFullYear() && e.getMonth() === n.getMonth() && e.getDate() === n.getDate();
}
function kl(e) {
  return `${e.getFullYear()}-${Vi(e.getMonth() + 1)}-${Vi(e.getDate())}`;
}
const cS = {
  calendarmonth: { months: 1 },
  calendarweek: { days: 7 },
  calendarday: { days: 1 }
};
function dS(e, n, i) {
  const s = cS[e] || { days: 1 }, c = new Date(n), h = c.getFullYear() + i * (s.years || 0), m = c.getMonth() + i * (s.months || 0), y = c.getDate() + i * (s.days || 0);
  if (c.setFullYear(h, m, y), e === "calendarmonth") {
    const v = new Date(h, m + 1, 1);
    if (v.getTime() <= c.getTime())
      return new Date(v - uS);
  }
  return c;
}
function pS(e) {
  const n = e.getFullYear(), i = e.getMonth(), s = new Date(n, i, 1), c = 1 - s.getDay(), h = c > 0 ? 7 - c : -c, m = new Date(s);
  h > 0 && m.setDate(-h + 1);
  const y = new Date(m);
  return y.setDate(y.getDate() + 42), { start: m, end: y };
}
function fS(e) {
  const n = e.getFullYear(), i = e.getMonth(), s = e.getDate(), c = e.getDay(), h = new Date(n, i, s - c), m = new Date(n, i, s - c + 7);
  return { start: h, end: m };
}
function hS(e) {
  const n = e.getFullYear(), i = e.getMonth(), s = e.getDate();
  return {
    start: new Date(n, i, s),
    end: new Date(n, i, s + 1)
  };
}
function mS(e, n) {
  return e === "calendarmonth" ? pS(n) : e === "calendarweek" ? fS(n) : hS(n);
}
function El(e, n) {
  const i = new Array(n), s = new Date(e);
  s.setHours(12);
  let c = 0;
  for (; c < n; )
    i[c++] = new Date(s), s.setDate(s.getDate() + 1);
  return i;
}
function Ch(e) {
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
function gS(e) {
  const n = e.start, i = n.getDate(), s = (n.getMonth() + (i !== 1 ? 1 : 0)) % 12, c = n.getFullYear() + (i !== 1 && s === 0 ? 1 : 0), h = new Date(c, s, 1), m = Yo(h);
  return m ? m.format("MMMM YYYY") : h.toDateString();
}
function bS(e) {
  const n = Yo(e.start);
  return `${n ? n.format("MMMM YYYY") : e.start.toDateString()}, Week ${Ch(e.start)}`;
}
function yS(e) {
  const n = Yo(e.start);
  return n ? n.format("MMMM DD, YYYY") : e.start.toDateString();
}
function _S(e, n) {
  return e === "calendarmonth" ? gS(n) : e === "calendarweek" ? bS(n) : yS(n);
}
function vS(e) {
  const n = Yo(e);
  return n ? n.format("ddd") : e.toDateString().slice(0, 3);
}
function wS(e) {
  const n = Yo(e);
  return n ? n.format("D") : String(e.getDate());
}
function xS(e) {
  const n = Yo(e);
  return n ? n.format("ddd D") : e.toDateString();
}
function Oh(e) {
  if (!e) return "";
  const n = ns();
  return n ? n(e).format(window.dateformat || "YYYY-MM-DD") : new Date(e).toLocaleDateString();
}
function kS(e) {
  if (!e) return "";
  const n = ns();
  if (!n) return new Date(e).toLocaleString();
  const i = n(e);
  return i.year() > 1971 ? i.format(window.datetimeformat || "YYYY-MM-DD HH:mm:ss") : "";
}
function Yl(e, n = 6) {
  if (e == null || e === "") return "";
  const i = typeof window < "u" ? window.grid : void 0;
  if (i && typeof i.formatNumber == "function")
    return i.formatNumber(e, n);
  const s = Number(e);
  return Number.isNaN(s) ? String(e) : String(s);
}
function ES(e) {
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
function Hi(e) {
  return e.enddate || e.operationplan__enddate || null;
}
function SS(e, n) {
  const i = yo(e);
  if (!i) return !1;
  const s = new Date(i);
  return n instanceof Date ? Ur(s, n) : Ur(s, n.date);
}
function CS(e, n) {
  let i = Hi(e);
  if (!i) return !1;
  i = new Date(i);
  const s = yo(e);
  return s && i > new Date(s) && (i = new Date(i - 1)), n instanceof Date ? Ur(i, n) : Ur(i, n.date);
}
function OS(e, n, i, s = null) {
  const c = n instanceof Date ? n : n.date, h = yo(e), m = Hi(e), y = () => {
    if (!m) return null;
    const v = new Date(m);
    return h && v > new Date(h) ? new Date(v - 1) : v;
  };
  switch (i) {
    case "start":
      return h ? Ur(new Date(h), c) : !1;
    case "end": {
      const v = y();
      return v ? Ur(v, c) : !1;
    }
    case "start_end": {
      const v = y();
      return (h ? Ur(new Date(h), c) : !1) || (v ? Ur(v, c) : !1);
    }
    case "duration": {
      const v = s && s.start ? new Date(s.start) : null, k = h ? new Date(h) : v ? new Date(v) : null;
      if (!k) return !1;
      const C = v && k < v ? new Date(v) : k, N = m ? new Date(m) : new Date(k);
      let E = N;
      N > k && (E = new Date(N.getTime() - 1));
      const L = zo(C), W = zo(E), R = zo(new Date(c));
      return R.getTime() >= L.getTime() && R.getTime() <= W.getTime();
    }
    default:
      return !0;
  }
}
function DS(e, n) {
  const i = yo(e) ? new Date(yo(e)) : null, s = Hi(e) ? new Date(Hi(e)) : null, c = n.start, h = n.end;
  return !((s || i) <= c || (i || s) >= h);
}
function MS(e, n) {
  const i = yo(e), s = yo(n);
  return (i ? new Date(i).getTime() : 0) - (s ? new Date(s).getTime() : 0);
}
const RS = ["value"], TS = ["value"], PS = ["value"], LS = ["value"], AS = { key: 1 }, Kn = {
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
    ), c = zt(() => !!n.opplan.selected), h = zt(
      () => !!(n.opplan.__dirty && n.opplan.__dirty[s.value])
    ), m = zt(() => n.opplan[s.value]), y = zt(() => n.kind !== "remark" ? !0 : !!(m.value || n.editable && c.value)), v = zt(() => n.kind === "quantity" ? Yl(m.value !== void 0 ? m.value : 0) : n.kind === "datetime" ? kS(m.value) : Oh(m.value));
    function k(E) {
      return String(E).padStart(2, "0");
    }
    function C(E) {
      if (!E) return "";
      const L = new Date(E);
      if (Number.isNaN(L.getTime())) return "";
      const W = `${L.getFullYear()}-${k(L.getMonth() + 1)}-${k(L.getDate())}`;
      return n.kind === "date" ? W : `${W}T${k(L.getHours())}:${k(L.getMinutes())}`;
    }
    function N(E) {
      n.changeCard(n.opplan, s.value, i.value, E);
    }
    return (E, L) => y.value ? (T(), A("p", {
      key: 0,
      class: Se({ dirty: h.value })
    }, [
      e.editable && c.value ? (T(), A(he, { key: 0 }, [
        e.kind === "quantity" ? (T(), A("input", {
          key: 0,
          class: "form-control",
          type: "number",
          step: "0",
          min: "0",
          value: m.value,
          onFocus: L[0] || (L[0] = (W) => i.value = m.value),
          onChange: L[1] || (L[1] = (W) => N(W.target.value))
        }, null, 40, RS)) : e.kind === "date" ? (T(), A("input", {
          key: 1,
          class: "form-control",
          type: "date",
          value: C(m.value),
          onFocus: L[2] || (L[2] = (W) => i.value = m.value),
          onChange: L[3] || (L[3] = (W) => N(W.target.value))
        }, null, 40, TS)) : e.kind === "datetime" ? (T(), A("input", {
          key: 2,
          class: "form-control",
          type: "datetime-local",
          value: C(m.value),
          onFocus: L[4] || (L[4] = (W) => i.value = m.value),
          onChange: L[5] || (L[5] = (W) => N(W.target.value))
        }, null, 40, PS)) : (T(), A("input", {
          key: 3,
          class: "form-control",
          value: m.value,
          onFocus: L[6] || (L[6] = (W) => i.value = m.value),
          onChange: L[7] || (L[7] = (W) => N(W.target.value))
        }, null, 40, LS))
      ], 64)) : (T(), A("span", AS, U(v.value), 1))
    ], 2)) : ct("", !0);
  }
}, NS = ["data-reference", "draggable"], $S = { key: 0 }, IS = {
  key: 0,
  class: "badge bg-danger float-end"
}, FS = {
  key: 1,
  class: "fa fa-step-backward"
}, qS = ["title"], zS = {
  key: 2,
  class: "fa fa-step-forward"
}, jS = {
  key: 4,
  class: "btn-group",
  role: "group"
}, US = ["title", "onClick"], BS = ["title", "onClick"], VS = ["href"], HS = { key: 0 }, WS = ["href"], YS = ["href"], GS = { key: 1 }, KS = {
  key: 0,
  class: "badge bg-danger float-end"
}, XS = {
  key: 1,
  class: "fa fa-step-backward"
}, QS = ["title"], JS = {
  key: 2,
  class: "fa fa-step-forward"
}, ZS = {
  key: 4,
  class: "btn-group",
  role: "group"
}, tC = ["title", "onClick"], eC = ["title", "onClick"], nC = ["href"], rC = { key: 0 }, oC = ["href"], aC = ["href"], iC = { key: 2 }, sC = {
  key: 0,
  class: "badge bg-danger float-end"
}, lC = {
  key: 1,
  class: "fa fa-step-backward"
}, uC = ["title"], cC = {
  key: 2,
  class: "fa fa-step-forward"
}, dC = {
  key: 4,
  class: "btn-group",
  role: "group"
}, pC = ["title", "onClick"], fC = ["title", "onClick"], hC = { key: 0 }, mC = ["href"], gC = { key: 1 }, bC = ["href"], yC = { key: 2 }, _C = {
  key: 3,
  "data-no-drag": ""
}, vC = ["title"], wC = ["href"], xC = { key: 0 }, kC = {
  key: 4,
  "data-no-drag": ""
}, EC = ["title"], SC = { key: 0 }, CC = ["href"], OC = { key: 1 }, DC = ["href"], Sl = {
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
    ), c = zt(
      () => Object.prototype.hasOwnProperty.call(n.opplan, "operationplan__status")
    ), h = zt(
      () => n.editable && !!n.opplan.selected
    );
    function m(W) {
      return ie(W);
    }
    function y(W, R) {
      return SS(W, R);
    }
    function v(W, R) {
      return CS(W, R);
    }
    function k(W) {
      switch (W) {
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
      () => k(n.opplan.status || n.opplan.operationplan__status)
    );
    function N(W) {
      return typeof window < "u" && typeof window.admin_escape == "function" ? window.admin_escape(W) : encodeURIComponent(W ?? "");
    }
    function E(W, R) {
      return `${typeof window < "u" && window.url_prefix || ""}/detail/input/${W}/${N(R)}/`;
    }
    function L(W, R, j) {
      n.changeCard(n.opplan, W, R, j);
    }
    return (W, R) => (T(), A("div", {
      class: Se(["card", {
        "calendar-event-inner": (e.mode === "calendarweek" || e.mode === "calendarday") && e.calendarmode === "duration",
        active: !!e.opplan.selected,
        dirty: !!e.opplan.dirty
      }]),
      style: _r({ "overflow-y": "hidden", "background-color": e.opplan.color }),
      "data-reference": e.opplan.id || e.opplan.reference,
      draggable: e.editable
    }, [
      s.value === "PO" ? (T(), A("div", $S, [
        g("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (T(), A("span", IS, U(m("unsaved")), 1)) : ct("", !0),
          y(e.opplan, e.dt) ? (T(), A("i", FS)) : ct("", !0),
          R[11] || (R[11] = Vt("  ", -1)),
          g("i", {
            class: "fa fa-shopping-cart",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Purchase Order")
          }, null, 8, qS),
          R[12] || (R[12] = Vt("  ", -1)),
          g("strong", null, U(e.opplan.operationplan__reference || e.opplan.reference), 1),
          R[13] || (R[13] = Vt("  ", -1)),
          v(e.opplan, e.dt) ? (T(), A("i", zS)) : ct("", !0),
          R[14] || (R[14] = Vt("  ", -1)),
          h.value ? ct("", !0) : (T(), A("i", {
            key: 3,
            class: Se(C.value),
            "aria-hidden": "true"
          }, null, 2)),
          h.value ? (T(), A("span", jS, [
            (T(), A(he, null, De(i, (j) => (T(), A(he, { key: j }, [
              c.value ? (T(), A("button", {
                key: 1,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === j }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: m(j),
                onClick: Ee((D) => L(
                  "operationplan__status",
                  e.opplan.operationplan__status,
                  j
                ), ["stop"])
              }, [
                g("i", {
                  class: Se(k(j))
                }, null, 2)
              ], 10, BS)) : (T(), A("button", {
                key: 0,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.status === j }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: m(j),
                onClick: Ee((D) => L("status", e.opplan.status, j), ["stop"])
              }, [
                g("i", {
                  class: Se(k(j))
                }, null, 2)
              ], 10, US))
            ], 64))), 64))
          ])) : ct("", !0)
        ]),
        g("p", null, [
          Vt(U(e.opplan.item__name || e.opplan.item) + "  ", 1),
          g("a", {
            href: E("item", e.opplan.item__name || e.opplan.item),
            onClick: R[0] || (R[0] = Ee(() => {
            }, ["stop"]))
          }, [...R[15] || (R[15] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, VS)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), A("p", HS, U(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ct("", !0),
        g("p", null, [
          Vt(U(e.opplan.location) + "  ", 1),
          g("a", {
            href: E("location", e.opplan.location),
            onClick: R[1] || (R[1] = Ee(() => {
            }, ["stop"]))
          }, [...R[16] || (R[16] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, WS)
        ]),
        g("p", null, [
          Vt(U(e.opplan.operationplan__supplier || e.opplan.supplier) + "  ", 1),
          g("a", {
            href: E("supplier", e.opplan.supplier),
            onClick: R[2] || (R[2] = Ee(() => {
            }, ["stop"]))
          }, [...R[17] || (R[17] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, YS)
        ]),
        Ge(Kn, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ge(Kn, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ge(Kn, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ge(Kn, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : s.value === "DO" ? (T(), A("div", GS, [
        g("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (T(), A("span", KS, U(m("unsaved")), 1)) : ct("", !0),
          y(e.opplan, e.dt) ? (T(), A("i", XS)) : ct("", !0),
          R[18] || (R[18] = Vt("  ", -1)),
          g("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Distribution Order")
          }, null, 8, QS),
          R[19] || (R[19] = Vt("  ", -1)),
          g("strong", null, U(e.opplan.operationplan__reference || e.opplan.reference), 1),
          R[20] || (R[20] = Vt("  ", -1)),
          v(e.opplan, e.dt) ? (T(), A("i", JS)) : ct("", !0),
          R[21] || (R[21] = Vt("  ", -1)),
          h.value ? ct("", !0) : (T(), A("i", {
            key: 3,
            class: Se(C.value),
            "aria-hidden": "true"
          }, null, 2)),
          h.value ? (T(), A("span", ZS, [
            (T(), A(he, null, De(i, (j) => (T(), A(he, { key: j }, [
              c.value ? (T(), A("button", {
                key: 1,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === j }]),
                title: m(j),
                onClick: Ee((D) => L(
                  "operationplan__status",
                  e.opplan.operationplan__status,
                  j
                ), ["stop"])
              }, [
                g("i", {
                  class: Se(k(j))
                }, null, 2)
              ], 10, eC)) : (T(), A("button", {
                key: 0,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.status === j }]),
                title: m(j),
                onClick: Ee((D) => L("status", e.opplan.status, j), ["stop"])
              }, [
                g("i", {
                  class: Se(k(j))
                }, null, 2)
              ], 10, tC))
            ], 64))), 64))
          ])) : ct("", !0)
        ]),
        g("p", null, [
          Vt(U(e.opplan.item__name || e.opplan.item) + "  ", 1),
          g("a", {
            href: E("item", e.opplan.item__name || e.opplan.item),
            onClick: R[3] || (R[3] = Ee(() => {
            }, ["stop"]))
          }, [...R[22] || (R[22] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, nC)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), A("p", rC, U(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ct("", !0),
        g("p", null, [
          Vt(U(e.opplan.operationplan__origin || e.opplan.origin) + "  ", 1),
          g("a", {
            href: E("location", e.opplan.operationplan__origin || e.opplan.origin),
            onClick: R[4] || (R[4] = Ee(() => {
            }, ["stop"]))
          }, [...R[23] || (R[23] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, oC)
        ]),
        g("p", null, [
          Vt(U(e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location) + "  ", 1),
          g("a", {
            href: E(
              "location",
              e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location
            ),
            onClick: R[5] || (R[5] = Ee(() => {
            }, ["stop"]))
          }, [...R[24] || (R[24] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, aC)
        ]),
        Ge(Kn, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ge(Kn, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ge(Kn, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ge(Kn, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : s.value === "MO" || s.value === "WO" ? (T(), A("div", iC, [
        g("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (T(), A("span", sC, U(m("unsaved")), 1)) : ct("", !0),
          y(e.opplan, e.dt) ? (T(), A("i", lC)) : ct("", !0),
          R[25] || (R[25] = Vt("  ", -1)),
          g("i", {
            class: "fa fa-wrench",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Manufacturing Order")
          }, null, 8, uC),
          R[26] || (R[26] = Vt("  ", -1)),
          g("strong", null, U(e.opplan.operationplan__reference || e.opplan.reference), 1),
          R[27] || (R[27] = Vt("  ", -1)),
          v(e.opplan, e.dt) ? (T(), A("i", cC)) : ct("", !0),
          R[28] || (R[28] = Vt("  ", -1)),
          h.value ? ct("", !0) : (T(), A("i", {
            key: 3,
            class: Se(C.value),
            "aria-hidden": "true"
          }, null, 2)),
          h.value ? (T(), A("span", dC, [
            (T(), A(he, null, De(i, (j) => (T(), A(he, { key: j }, [
              c.value ? (T(), A("button", {
                key: 1,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === j }]),
                title: m(j),
                onClick: Ee((D) => L(
                  "operationplan__status",
                  e.opplan.operationplan__status,
                  j
                ), ["stop"])
              }, [
                g("i", {
                  class: Se(k(j))
                }, null, 2)
              ], 10, fC)) : (T(), A("button", {
                key: 0,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.status === j }]),
                title: m(j),
                onClick: Ee((D) => L("status", e.opplan.status, j), ["stop"])
              }, [
                g("i", {
                  class: Se(k(j))
                }, null, 2)
              ], 10, pC))
            ], 64))), 64))
          ])) : ct("", !0)
        ]),
        e.opplan.item__name || e.opplan.operationplan__item__name ? (T(), A("p", hC, [
          Vt(U(e.opplan.item__name || e.opplan.operationplan__item__name) + "  ", 1),
          g("a", {
            href: E("item", e.opplan.item__name || e.opplan.operationplan__item__name),
            onClick: R[6] || (R[6] = Ee(() => {
            }, ["stop"]))
          }, [...R[29] || (R[29] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, mC)
        ])) : ct("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), A("p", gC, U(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ct("", !0),
        g("p", null, [
          Vt(U(e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation) + "  ", 1),
          g("a", {
            href: E(
              "operation",
              e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation
            ),
            onClick: R[7] || (R[7] = Ee(() => {
            }, ["stop"]))
          }, [...R[30] || (R[30] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, bC)
        ]),
        e.opplan.operation__description || e.opplan.operationplan__operation__description ? (T(), A("p", yC, U(e.opplan.operation__description || e.opplan.operationplan__operation__description) + "  ", 1)) : ct("", !0),
        Ge(Kn, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ge(Kn, {
          field: "quantity_completed",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ge(Kn, {
          field: "startdate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ge(Kn, {
          field: "enddate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ge(Kn, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : s.value === "STCK" ? (T(), A("div", _C, [
        g("p", null, [
          g("i", {
            class: "fa fa-box",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Stock")
          }, null, 8, vC),
          R[32] || (R[32] = Vt("  ", -1)),
          g("strong", null, U(e.opplan.item__name) + " @ " + U(e.opplan.location), 1),
          R[33] || (R[33] = Vt("  ", -1)),
          g("a", {
            href: E(
              "buffer",
              (e.opplan.item__name || e.opplan.item) + " @ " + e.opplan.location
            ),
            onClick: R[8] || (R[8] = Ee(() => {
            }, ["stop"]))
          }, [...R[31] || (R[31] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, wC)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), A("p", xC, U(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ct("", !0),
        g("p", null, U(w(Yl)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : s.value === "DLVR" ? (T(), A("div", kC, [
        g("p", null, [
          g("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Delivery")
          }, null, 8, EC),
          R[34] || (R[34] = Vt("  ", -1)),
          g("strong", null, U(e.opplan.demands && e.opplan.demands[0] ? e.opplan.demands[0][1] : ""), 1)
        ]),
        e.opplan.item__name ? (T(), A("p", SC, [
          Vt(U(e.opplan.item) + "  ", 1),
          g("a", {
            href: E("item", e.opplan.item__name),
            onClick: R[9] || (R[9] = Ee(() => {
            }, ["stop"]))
          }, [...R[35] || (R[35] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, CC)
        ])) : ct("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), A("p", OC, U(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ct("", !0),
        g("p", null, [
          Vt(U(e.opplan.location) + "  ", 1),
          g("a", {
            href: E("location", e.opplan.location),
            onClick: R[10] || (R[10] = Ee(() => {
            }, ["stop"]))
          }, [...R[36] || (R[36] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, DC)
        ]),
        g("p", null, U(w(Oh)(e.opplan.operationplan__enddate || e.opplan.enddate)), 1),
        g("p", null, U(w(Yl)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : ct("", !0)
    ], 14, NS));
  }
}, MC = {
  key: 0,
  class: "text-center mt-3"
}, RC = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, TC = { key: 2 }, PC = { class: "row calendar-navbar" }, LC = { class: "col-auto me-auto ver-align-middle" }, AC = { key: 0 }, NC = {
  class: "dropdown-toggle form-control",
  style: { width: "auto" },
  type: "button",
  name: "grouping",
  "data-bs-toggle": "dropdown"
}, $C = {
  class: "dropdown-menu",
  "aria-labelledby": "grouping"
}, IC = ["onClick"], FC = { class: "col-1 hor-align-right ver-align-middle" }, qC = { class: "calendar-header col-2" }, zC = { class: "badge bg-primary" }, jC = {
  key: 0,
  style: { "font-size": "65%" }
}, UC = { class: "col-1 alignleft ver-align-middle" }, BC = { class: "col-auto ms-auto ver-align-middle" }, VC = { class: "dropdown" }, HC = {
  class: "form-control dropdown-toggle w-auto",
  type: "button",
  "aria-expanded": "false",
  name: "calmode",
  "data-bs-toggle": "dropdown"
}, WC = {
  class: "dropdown-menu",
  "aria-labelledby": "calmode"
}, YC = { key: 0 }, GC = { class: "table table-bordered table-fixed monthview-datetable" }, KC = {
  class: "calendar-week-column text-center",
  title: "week number"
}, XC = { class: "table table-bordered table-fixed monthview-datetable" }, QC = ["data-row"], JC = ["rowspan"], ZC = { class: "calendar-week-column text-center" }, tO = ["data-date", "onDrop"], eO = ["onClick", "onDragstart"], nO = { key: 1 }, rO = { class: "table table-bordered table-fixed weekview-header" }, oO = { class: "table table-bordered table-fixed" }, aO = ["data-row"], iO = { key: 0 }, sO = ["data-date", "onDrop"], lO = ["onClick", "onDragstart"], uO = { key: 2 }, cO = { class: "table table-bordered table-fixed" }, dO = ["data-row"], pO = { key: 0 }, fO = ["data-date"], hO = ["onClick"], mO = {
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
    const n = e, i = zt(() => "calendar" + n.calendarMode), s = ye(!0), c = ye(null), h = ye([]), m = ye(0), y = ye(null), v = ye(Qt()), k = ye(!0), C = ye({}), N = zt(() => Object.keys(C.value).length > 0), E = typeof window < "u" && window.preferences || {}, L = ye(
      E.grouping ?? Sn("grouping", null) ?? null
    ), W = ye(
      E.groupingdir || Sn("groupingdir", "asc") || "asc"
    ), R = ye(
      E.calendarmode || Sn("calendarmode", null) || n.defaultCalendarmode || "duration"
    ), j = zt(() => ({
      start: ie("View start events"),
      end: ie("View end events"),
      start_end: ie("View start and end events"),
      duration: ie("View full duration")
    }));
    function D() {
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
    const O = ye(D()), Z = zt(
      () => mS(i.value, O.value)
    ), Q = zt(() => _S(i.value, Z.value)), ut = zt(() => Z.value.start), mt = zt(
      () => El(Z.value.start, 7).map((_t) => vS(_t))
    ), J = zt(
      () => El(Z.value.start, 7).map((_t) => ({
        date: _t,
        key: kl(_t),
        label: xS(_t)
      }))
    ), Rt = zt(() => {
      const _t = El(Z.value.start, 42), q = Z.value.start, K = q.getDate(), dt = (q.getMonth() + (K !== 1 ? 1 : 0)) % 12, Ft = _t.map((oe) => ({
        date: oe,
        key: kl(oe),
        label: wS(oe),
        secondary: oe.getMonth() !== dt
      })), re = [];
      for (let oe = 0; oe < 6; oe++) {
        const Ut = Ft.slice(oe * 7, oe * 7 + 7);
        re.push({ days: Ut, week: Ch(Ut[3].date) });
      }
      return re;
    }), wt = zt(
      () => h.value.filter((_t) => DS(_t, Z.value))
    ), At = zt(() => {
      if (!L.value) return ["dummy"];
      const _t = [];
      for (const q of wt.value) {
        const K = q[L.value];
        K !== void 0 && !_t.includes(K) && _t.push(K);
      }
      return W.value === "desc" ? _t.sort().reverse() : _t.sort();
    });
    function Ht(_t, q) {
      return _t instanceof Date ? wt.value.filter(
        (K) => (!L.value || (K[L.value] || "") === (q || "")) && OS(K, _t, R.value, Z.value)
      ).sort(MS) : [];
    }
    function Qt() {
      try {
        const _t = document.createElement("div");
        _t.style.visibility = "hidden", _t.style.width = "100px", _t.style.msOverflowStyle = "scrollbar", document.body.appendChild(_t);
        const q = _t.offsetWidth;
        _t.style.overflow = "scroll";
        const K = document.createElement("div");
        K.style.width = "100%", _t.appendChild(K);
        const dt = K.offsetWidth;
        return _t.parentNode.removeChild(_t), q - dt;
      } catch {
        return 0;
      }
    }
    function ae(_t) {
      if (n.height)
        return Math.max(150, n.height - _t);
      const q = typeof window < "u" && window.preferences || {}, K = typeof window < "u" ? window.jQuery : void 0;
      if (q.details && q.details !== "bottom" && K) {
        const dt = K("#content-main");
        return Math.max(
          150,
          K(window).height() - dt.offset().top - _t - 40
        );
      } else if (q && q.height)
        return q.height - _t;
      return 220 - _t;
    }
    function ft() {
      const _t = n.store && n.store.base || "/spa", q = n.store && n.store.prefix || "";
      return n.reportPath === _t || n.reportPath.startsWith(_t + "/") ? q + n.reportPath.slice(_t.length) : q + n.reportPath;
    }
    function ge(_t) {
      const q = { ..._t };
      return q.type = q.operationplan__type || q.type || (typeof window < "u" ? window.default_operationplan_type : void 0), Object.prototype.hasOwnProperty.call(q, "enddate") && (q.enddate = new Date(q.enddate)), Object.prototype.hasOwnProperty.call(q, "operationplan__enddate") && (q.operationplan__enddate = new Date(q.operationplan__enddate), q.enddate = q.operationplan__enddate), Object.prototype.hasOwnProperty.call(q, "startdate") && (q.startdate = new Date(q.startdate)), Object.prototype.hasOwnProperty.call(q, "operationplan__startdate") && (q.operationplan__startdate = new Date(q.operationplan__startdate), q.startdate = q.operationplan__startdate), Object.prototype.hasOwnProperty.call(q, "quantity") && (q.quantity = parseFloat(q.quantity)), Object.prototype.hasOwnProperty.call(q, "operationplan__quantity") && (q.operationplan__quantity = parseFloat(q.operationplan__quantity)), Object.prototype.hasOwnProperty.call(q, "quantity_completed") && (q.quantity_completed = parseFloat(q.quantity_completed)), Object.prototype.hasOwnProperty.call(
        q,
        "operationplan__quantity_completed"
      ) && (q.operationplan__quantity_completed = parseFloat(
        q.operationplan__quantity_completed
      )), Object.prototype.hasOwnProperty.call(q, "operationplan__status") && (q.status = q.operationplan__status), Object.prototype.hasOwnProperty.call(q, "operationplan__origin") && (q.origin = q.operationplan__origin), [q.color, q.inventory_status] = ES(q), q.id === void 0 && q.operationplan__reference !== void 0 && (q.id = q.operationplan__reference), q.reference === void 0 && q.operationplan__reference !== void 0 && (q.reference = q.operationplan__reference), q;
    }
    async function yt() {
      s.value = !0, c.value = null;
      try {
        const _t = n.search || "", q = new URLSearchParams(
          _t.startsWith("?") ? _t.slice(1) : _t
        );
        q.set("format", "calendar"), q.set("calendarstart", jp(Z.value.start)), q.set("calendarend", jp(Z.value.end));
        const K = typeof window < "u" && window.preferences || {};
        if (!q.has("sidx") && K.sidx && q.set("sidx", K.sidx), !q.has("sord") && K.sord && q.set("sord", K.sord), !q.has("filters")) {
          const it = typeof window < "u" && (window.thefilter || window.initialfilter) || null;
          it && q.set("filters", typeof it == "string" ? it : JSON.stringify(it));
        }
        const dt = `${ft()}?${q.toString()}`.replace(/^\//, ""), Ft = await vr.getCalendarData(dt), re = Ft && Ft.responseData ? Ft.responseData : Ft, oe = re && re.value !== void 0 ? re.value : re, Ut = oe && oe.rows || [];
        m.value = oe && oe.records || Ut.length, Cf(oe, window.reportkey), h.value = Ut.map(ge).filter((it) => it.reference || it.id), y.value && !h.value.some((it) => it === y.value) && (y.value = null);
      } catch (_t) {
        c.value = _t;
      } finally {
        s.value = !1;
      }
    }
    function Mt(_t) {
      O.value = dS(
        i.value,
        O.value,
        _t
      ), yt();
    }
    function Xt(_t) {
      L.value = _t, Cn({ grouping: _t }), yt();
    }
    function we(_t) {
      W.value = _t, Cn({ groupingdir: _t });
    }
    function Et(_t) {
      R.value = _t, Cn({ calendarmode: _t });
    }
    function ue() {
      if (typeof document > "u") return;
      const _t = document.getElementById("save"), q = document.getElementById("undo");
      _t && (_t.classList.remove("btn-primary", "btn-danger"), _t.classList.add("btn-danger"), _t.disabled = !1), q && (q.classList.remove("btn-primary", "btn-danger"), q.classList.add("btn-danger"), q.disabled = !1);
    }
    function It(_t, q, K, dt) {
      Object.prototype.hasOwnProperty.call(_t, q + "Original") || (_t[q + "Original"] = K), _t.dirty = !0, _t.__dirty || (_t.__dirty = {}), _t.__dirty[q] = !0, dt !== void 0 && (_t[q] = dt);
      const Ft = _t.id || _t.reference;
      sS(Ft, q, dt, {
        hasOperationplanReference: Object.prototype.hasOwnProperty.call(
          _t,
          "operationplan__reference"
        )
      }), ue();
    }
    function pe(_t) {
      if (y.value) {
        if (y.value.reference && y.value.reference === _t.reference && _t.selected || y.value.operationplan__reference && y.value.operationplan__reference === _t.reference && _t.selected)
          return;
        delete y.value.selected;
      }
      _t.selected = !0, y.value = _t;
      const q = _t.reference || _t.id, K = typeof document < "u" ? document.getElementById("app") : null;
      K && K.dispatchEvent(
        new CustomEvent("singleSelect", {
          detail: {
            execute: "displayInfo",
            reference: q,
            selectedRows: [q],
            selectedReferences: [q],
            status: !0
          }
        })
      );
      for (const dt of ["delete_selected", "copy_selected", "edit_selected"]) {
        const Ft = document.getElementById(dt);
        Ft && (Ft.disabled = !1);
      }
    }
    function Me(_t, q, K) {
      if (!n.editable || n.calendarMode === "day") {
        _t.preventDefault();
        return;
      }
      _t.dataTransfer.effectAllowed = "move", _t.dataTransfer.setData("dragstart", K), _t.dataTransfer.setData(
        "dragreference",
        String(q.id || q.reference)
      );
      const dt = _t.target && _t.target.closest ? _t.target.closest("[data-row]") : null;
      _t.dataTransfer.setData(
        "dragrow",
        dt ? dt.getAttribute("data-row") : ""
      ), _t.stopPropagation();
    }
    function Ie(_t, q) {
      if (!n.editable || n.calendarMode === "day") return;
      const K = new Date(_t.dataTransfer.getData("dragstart")), dt = new Date(q), Ft = _t.dataTransfer.getData("dragreference"), re = _t.dataTransfer.getData("dragrow"), oe = _t.target && _t.target.closest ? _t.target.closest("[data-row]") : null;
      let Ut = oe ? oe.getAttribute("data-row") : re;
      if (L.value === "resource" && re === Ut && K.getTime() === dt.getTime()) {
        _t.preventDefault();
        return;
      } else if (L.value !== "resource" && K.getTime() === dt.getTime()) {
        _t.preventDefault(), Ut = re;
        return;
      }
      for (const it of h.value) {
        if ((it.id || it.reference) != Ft) continue;
        const H = (jt) => Object.prototype.hasOwnProperty.call(it, jt), B = Te(it, K), pt = ce(it, K);
        if (B)
          H("operationplan__startdate") ? (It(
            it,
            "operationplan__startdate",
            it.operationplan__startdate,
            dt
          ), it.operationplan__startdate = dt, it.startdate = dt, it.operationplan__enddate < dt && (it.operationplan__enddate = dt)) : H("startdate") && (It(it, "startdate", it.startdate, dt), it.startdate = dt, it.enddate < dt && (it.enddate = dt));
        else if (pt)
          H("operationplan__enddate") ? (It(
            it,
            "operationplan__enddate",
            it.operationplan__enddate,
            dt
          ), it.operationplan__enddate = dt, it.enddate = dt, it.operationplan__startdate > dt && (it.operationplan__startdate = dt)) : H("enddate") && (It(it, "enddate", it.enddate, dt), it.enddate = dt, it.startdate > dt && (it.startdate = dt));
        else {
          const jt = (dt - K) / 864e5;
          if (H("operationplan__startdate")) {
            const te = new Date(it.operationplan__startdate);
            te.setDate(it.operationplan__startdate.getDate() + jt), It(
              it,
              "operationplan__startdate",
              it.operationplan__startdate,
              te
            ), it.operationplan__startdate = te, it.startdate = te, it.operationplan__enddate < te && (it.operationplan__enddate = dt);
          } else if (H("startdate")) {
            const te = new Date(it.startdate);
            te.setDate(it.startdate.getDate() + jt), It(it, "startdate", it.startdate, te), it.startdate = te, it.enddate < te && (it.enddate = te);
          }
        }
        re !== Ut && it.resource == re && (It(it, "resource", it.resource, Ut), it.resource = Ut);
        break;
      }
      _t.preventDefault();
    }
    function Te(_t, q) {
      const K = _t.startdate || _t.operationplan__startdate;
      if (!K) return !1;
      const dt = new Date(K);
      return dt.getFullYear() === q.getFullYear() && dt.getMonth() === q.getMonth() && dt.getDate() === q.getDate();
    }
    function ce(_t, q) {
      let K = _t.enddate || _t.operationplan__enddate;
      if (!K) return !1;
      K = new Date(K);
      const dt = _t.startdate || _t.operationplan__startdate;
      return dt && K > new Date(dt) && (K = new Date(K - 1)), K.getFullYear() === q.getFullYear() && K.getMonth() === q.getMonth() && K.getDate() === q.getDate();
    }
    function be() {
      yt();
    }
    Xn(
      () => n.calendarMode,
      () => {
        O.value = D(), yt();
      }
    ), Xn(
      () => n.search,
      () => yt()
    );
    function Le(_t) {
      const q = _t == null ? void 0 : _t.detail;
      if (!q || q.preferenceKey !== window.reportkey) return;
      const K = q.patch || {}, dt = q.document || {};
      Object.prototype.hasOwnProperty.call(K, "grouping") && (L.value = dt.grouping ?? null), Object.prototype.hasOwnProperty.call(K, "groupingdir") && (W.value = dt.groupingdir || "asc"), Object.prototype.hasOwnProperty.call(K, "calendarmode") && (R.value = dt.calendarmode || n.defaultCalendarmode || "duration");
    }
    return _o(() => {
      C.value = typeof window < "u" && window.groupingcfg || {}, v.value = Qt(), window.addEventListener("spa-board-reload", be), document.addEventListener("preferences:synced", Le), yt();
    }), Wi(() => {
      window.removeEventListener("spa-board-reload", be), document.removeEventListener("preferences:synced", Le);
    }), (_t, q) => (T(), A("div", null, [
      s.value ? (T(), A("div", MC, [...q[13] || (q[13] = [
        g("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : c.value ? (T(), A("div", RC, [
        Vt(U(w(ie)("Failed to load calendar data.")) + " ", 1),
        g("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: Ee(yt, ["prevent"])
        }, U(w(ie)("Retry")), 1)
      ])) : (T(), A("div", TC, [
        g("div", PC, [
          g("div", LC, [
            N.value ? (T(), A("span", AC, [
              g("button", NC, [
                Vt(U(L.value ? w(ie)("Group by") + " " + C.value[L.value] : w(ie)("No grouping")) + "  ", 1),
                q[14] || (q[14] = g("i", { class: "caret" }, null, -1))
              ]),
              g("ul", $C, [
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: q[0] || (q[0] = (K) => Xt(null))
                  }, U(w(ie)("No grouping")), 1)
                ]),
                (T(!0), A(he, null, De(C.value, (K, dt) => (T(), A("li", { key: dt }, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: (Ft) => Xt(dt)
                  }, U(w(ie)("Group by")) + " " + U(K), 9, IC)
                ]))), 128))
              ])
            ])) : ct("", !0)
          ]),
          g("div", FC, [
            g("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: q[1] || (q[1] = (K) => Mt(-1))
            }, [...q[15] || (q[15] = [
              g("i", { class: "fa fa-chevron-left" }, null, -1)
            ])])
          ]),
          g("div", qC, [
            Vt(U(Q.value) + " ", 1),
            g("span", zC, [
              Vt(U(m.value) + " ", 1),
              m.value > h.value.length ? (T(), A("span", jC, U(h.value.length) + " " + U(w(ie)("shown")), 1)) : ct("", !0)
            ])
          ]),
          g("div", UC, [
            g("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: q[2] || (q[2] = (K) => Mt(1))
            }, [...q[16] || (q[16] = [
              g("i", { class: "fa fa-chevron-right" }, null, -1)
            ])])
          ]),
          g("div", BC, [
            g("div", VC, [
              g("button", HC, [
                Vt(U(j.value[R.value]) + "  ", 1),
                q[17] || (q[17] = g("i", { class: "caret" }, null, -1))
              ]),
              g("ul", WC, [
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: q[3] || (q[3] = (K) => Et("start"))
                  }, U(j.value.start), 1)
                ]),
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: q[4] || (q[4] = (K) => Et("end"))
                  }, U(j.value.end), 1)
                ]),
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: q[5] || (q[5] = (K) => Et("start_end"))
                  }, U(j.value.start_end), 1)
                ]),
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: q[6] || (q[6] = (K) => Et("duration"))
                  }, U(j.value.duration), 1)
                ])
              ])
            ])
          ])
        ]),
        e.calendarMode === "month" ? (T(), A("div", YC, [
          g("div", null, [
            g("table", GC, [
              g("thead", null, [
                g("tr", null, [
                  L.value && W.value !== "desc" ? (T(), A("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: q[7] || (q[7] = (K) => we("desc"))
                  }, [
                    Vt(U(C.value[L.value]) + " ", 1),
                    q[18] || (q[18] = g("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : ct("", !0),
                  L.value && W.value === "desc" ? (T(), A("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: q[8] || (q[8] = (K) => we("asc"))
                  }, [
                    Vt(U(C.value[L.value]) + " ", 1),
                    q[19] || (q[19] = g("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : ct("", !0),
                  Oe(g("th", KC, " # ", 512), [
                    [Ed, k.value]
                  ]),
                  (T(!0), A(he, null, De(mt.value, (K, dt) => (T(), A("th", {
                    key: dt,
                    class: "text-center"
                  }, [
                    g("small", null, U(K), 1)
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
            style: _r({ height: ae(45) + "px" })
          }, [
            g("table", XC, [
              (T(!0), A(he, null, De(At.value, (K) => (T(), A("tbody", { key: K }, [
                (T(!0), A(he, null, De(Rt.value, (dt, Ft) => (T(), A("tr", {
                  key: Ft,
                  "data-row": K
                }, [
                  L.value && Ft === 0 ? (T(), A("td", {
                    key: 0,
                    rowspan: Rt.value.length
                  }, U(K), 9, JC)) : ct("", !0),
                  Oe(g("td", ZC, [
                    g("small", null, U(dt.week), 1)
                  ], 512), [
                    [Ed, k.value]
                  ]),
                  (T(!0), A(he, null, De(dt.days, (re) => (T(), A("td", {
                    key: re.key,
                    class: Se(["text-center datecell", { "calendar-outside": re.secondary }]),
                    "data-date": re.key,
                    onDragover: q[9] || (q[9] = Ee(() => {
                    }, ["prevent"])),
                    onDrop: (oe) => Ie(oe, re.key)
                  }, [
                    g("div", null, [
                      g("p", null, [
                        g("strong", null, U(re.label), 1)
                      ]),
                      (T(!0), A(he, null, De(Ht(re.date, K), (oe) => (T(), A("div", {
                        key: oe.id || oe.reference,
                        class: "card-month",
                        onClick: (Ut) => pe(oe),
                        onDragstart: (Ut) => Me(Ut, oe, re.key)
                      }, [
                        Ge(Sl, {
                          opplan: oe,
                          mode: i.value,
                          calendarmode: R.value,
                          editable: e.editable,
                          dt: re,
                          "change-card": It
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 40, eO))), 128))
                    ])
                  ], 42, tO))), 128))
                ], 8, QC))), 128))
              ]))), 128))
            ])
          ], 4)
        ])) : e.calendarMode === "week" ? (T(), A("div", nO, [
          g("div", null, [
            g("table", rO, [
              g("thead", null, [
                g("tr", null, [
                  L.value && W.value !== "desc" ? (T(), A("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: q[10] || (q[10] = (K) => we("desc"))
                  }, [
                    Vt(U(C.value[L.value]) + " ", 1),
                    q[20] || (q[20] = g("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : ct("", !0),
                  L.value && W.value === "desc" ? (T(), A("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: q[11] || (q[11] = (K) => we("asc"))
                  }, [
                    Vt(U(C.value[L.value]) + " ", 1),
                    q[21] || (q[21] = g("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : ct("", !0),
                  (T(!0), A(he, null, De(J.value, (K) => (T(), A("th", {
                    key: K.key,
                    class: "text-center weekview-header-label"
                  }, U(K.label), 1))), 128)),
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
            style: _r({ height: ae(60) + "px" })
          }, [
            g("table", oO, [
              g("tbody", null, [
                (T(!0), A(he, null, De(At.value, (K) => (T(), A("tr", {
                  key: K,
                  "data-row": K
                }, [
                  L.value ? (T(), A("td", iO, U(K), 1)) : ct("", !0),
                  (T(!0), A(he, null, De(J.value, (dt) => (T(), A("td", {
                    key: dt.key,
                    class: "datecell",
                    "data-date": dt.key,
                    onDragover: q[12] || (q[12] = Ee(() => {
                    }, ["prevent"])),
                    onDrop: (Ft) => Ie(Ft, dt.key)
                  }, [
                    (T(!0), A(he, null, De(Ht(dt.date, K), (Ft) => (T(), A("div", {
                      key: Ft.id || Ft.reference,
                      class: "card-month",
                      onClick: (re) => pe(Ft),
                      onDragstart: (re) => Me(re, Ft, dt.key)
                    }, [
                      Ge(Sl, {
                        opplan: Ft,
                        mode: i.value,
                        calendarmode: R.value,
                        editable: e.editable,
                        dt,
                        "change-card": It
                      }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                    ], 40, lO))), 128))
                  ], 40, sO))), 128))
                ], 8, aO))), 128))
              ])
            ])
          ], 4)
        ])) : (T(), A("div", uO, [
          g("div", {
            id: "scrolldayview",
            class: "scrollable",
            style: _r({ height: ae(25) + "px" })
          }, [
            g("table", cO, [
              g("tbody", null, [
                (T(!0), A(he, null, De(At.value, (K) => (T(), A("tr", {
                  key: K,
                  "data-row": K
                }, [
                  L.value ? (T(), A("td", pO, U(K), 1)) : ct("", !0),
                  g("td", {
                    class: "datecell",
                    "data-date": w(kl)(ut.value)
                  }, [
                    g("div", null, [
                      (T(!0), A(he, null, De(Ht(ut.value, K), (dt) => (T(), A("div", {
                        key: dt.id || dt.reference,
                        class: "card-month",
                        onClick: (Ft) => pe(dt)
                      }, [
                        Ge(Sl, {
                          opplan: dt,
                          mode: i.value,
                          calendarmode: R.value,
                          editable: e.editable,
                          dt: { date: ut.value },
                          "change-card": It
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 8, hO))), 128))
                    ])
                  ], 8, fO)
                ], 8, dO))), 128))
              ])
            ])
          ], 4)
        ]))
      ]))
    ]));
  }
}, gO = {
  key: 0,
  id: "filterform"
}, bO = { class: "input-group d-inline-flex w-auto" }, yO = ["placeholder"], _O = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, vO = { class: "row" }, wO = {
  id: "save_undo",
  class: "col-auto"
}, xO = { class: "d-inline-block me-1" }, kO = {
  class: "btn btn-primary",
  disabled: "",
  id: "save"
}, EO = { class: "d-inline-block me-1" }, SO = {
  class: "btn btn-primary",
  disabled: "",
  id: "undo"
}, CO = ["value"], OO = ["name"], DO = { class: "dropdown d-inline" }, MO = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, RO = {
  class: "dropdown-menu",
  id: "actionsul"
}, TO = ["name"], PO = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, LO = {
  class: "btn-group me-1",
  role: "group"
}, AO = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "gridmode",
  name: "mode"
}, NO = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "kanbanmode",
  name: "mode"
}, $O = {
  class: "btn-group dropdown",
  "data-bs-placement": "top"
}, IO = { class: "dropdown-menu" }, FO = {
  class: "dropdown-item",
  id: "calendarmonth"
}, qO = { href: "#" }, zO = {
  class: "dropdown-item",
  id: "calendarweek"
}, jO = { href: "#" }, UO = {
  class: "dropdown-item",
  id: "calendarday"
}, BO = { href: "#" }, VO = { class: "d-inline-block" }, HO = { class: "d-inline-block" }, WO = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomin",
  "data-bs-placement": "top"
}, YO = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomout",
  "data-bs-placement": "top"
}, GO = { class: "row text-center" }, KO = {
  id: "content-main",
  class: "col-md-12",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, XO = { style: { "min-height": "120px" } }, QO = {
  key: 0,
  class: "text-center py-4"
}, JO = {
  key: 1,
  class: "alert alert-warning py-2 mt-2"
}, ZO = {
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
      return new Promise((Xt, we) => {
        if (document.querySelector(`script[data-spa-op="${yt}"]`)) {
          Xt();
          return;
        }
        const ue = document.createElement("script");
        Mt && (ue.type = "module"), ue.src = yt, ue.dataset.spaOp = yt, ue.onload = () => Xt(), ue.onerror = () => we(new Error(`failed to load ${yt}`)), document.head.appendChild(ue);
      });
    }
    function s({ meta: yt, origin: Mt, store: Xt, t: we }) {
      let Et = "table";
      const ue = ye("table");
      let It = "duration", pe = "asc", Me = null, Ie = null, Te = !1;
      const ce = ye("idle"), be = ye(null), Le = ye(null);
      let _t = 0;
      const q = yt.extra && yt.extra.proxied ? `/svc/${Xt.database}/` : `${location.protocol}//${yt.extra && yt.extra.port}/`, K = yt.extra && yt.extra.token || "";
      let dt = yt.filters || void 0, Ft = dt;
      const re = yt.report || {}, oe = yt.permissions || {}, Ut = !!(re.editable && oe.haschangeperm);
      function it() {
        window.reportkey = yt.reportkey, A0(yt), window.initialfilter = dt, window.default_sort = yt.default_sort || "", window.currency = "", window.editable = Ut, window.service_url = q, window.svc_url = q, window.operationplanChanges = {}, window.isDataSaved = !1, window.mode = Et, window.service_token = K, window.groupingcfg = yt.extra && yt.extra.groupingcfg || null, window.groupBy = yt.extra && yt.extra.groupBy || null, window.default_operationplan_type = yt.extra && yt.extra.default_operationplan_type || null, window.language = Xt.language, window.currentdate = yt.extra && yt.extra.currentdate, window.actions = {};
        for (const xt of yt.actions || [])
          try {
            window.actions[xt.name] = new Function(xt.function);
          } catch {
          }
        let vt = null;
        try {
          vt = new URLSearchParams(Mt.search || "").get("mode");
        } catch {
        }
        vt && [
          "table",
          "kanban",
          "calendarmonth",
          "calendarweek",
          "calendarday"
        ].includes(vt) ? Et = vt : (Et = yt.preferences && yt.preferences.mode || "table", Et === "gantt" && (Et = "table")), It = yt.preferences && yt.preferences.calendarmode || re.calendarmode || "duration", Me = yt.preferences && yt.preferences.grouping || null, pe = yt.preferences && yt.preferences.groupingdir || "asc", window.mode = Et, ue.value = Et;
      }
      function H(vt, xt) {
        return !vt || !vt.trim() ? xt : new Function("return [" + vt + "];")();
      }
      function B() {
        const vt = Mt.search && Mt.search.length > 0;
        return Mt.path + Mt.prefix + (Mt.search || "") + (vt ? "&format=json" : "?format=json");
      }
      function pt(vt) {
        for (const xt of ["#gridmode", "#kanbanmode", "#calendarmode"])
          window.jQuery(xt).removeClass("active");
        window.jQuery(`#${vt}`).addClass("active");
      }
      function jt(vt) {
        window.__spaOpMode = vt;
      }
      let te = [];
      function se(vt, xt) {
        const Yt = document.getElementById("app"), X = { detail: xt };
        if (ce.value === "ready" && Yt) {
          Yt.dispatchEvent(new CustomEvent(vt, X));
          return;
        }
        te.push({ name: vt, payload: X });
      }
      function Ce() {
        const vt = document.getElementById("app");
        if (vt)
          for (; te.length; ) {
            const xt = te.shift();
            vt.dispatchEvent(new CustomEvent(xt.name, xt.payload));
          }
      }
      function ve(vt, xt) {
        se("attemptModeChange", {
          mode: vt,
          modeChangeFunction: xt
        });
      }
      function bt(vt) {
        const xt = vt == null ? void 0 : vt.detail;
        if (!xt || xt.preferenceKey !== yt.reportkey) return;
        const Yt = xt.patch || {}, X = xt.document || {};
        if (Object.prototype.hasOwnProperty.call(Yt, "grouping") && (Me = X.grouping ?? null), Object.prototype.hasOwnProperty.call(Yt, "groupingdir") && (pe = X.groupingdir || "asc"), Object.prototype.hasOwnProperty.call(Yt, "calendarmode") && (It = X.calendarmode || It), Object.prototype.hasOwnProperty.call(Yt, "mode")) {
          const at = X.mode;
          [
            "table",
            "kanban",
            "calendarmonth",
            "calendarweek",
            "calendarday"
          ].includes(at) && at !== Et && !(typeof xl == "function" && xl()) && (Et = at, window.mode = at, window.preferences && (window.preferences.mode = at), ue.value = at, se("setMode", { mode: at }), jt(at), pt(
            at === "table" ? "gridmode" : at === "kanban" ? "kanbanmode" : "calendarmode"
          ));
        }
      }
      function Ot(vt, xt) {
        window.preferences.height = Math.floor(
          window.jQuery("#content-main").height()
        ), Et = vt, window.mode = vt, window.preferences.mode = vt, ue.value = vt, se("setMode", { mode: vt }), jt(vt), pt(xt), window.grid.saveColumnConfiguration();
      }
      function xe() {
        const vt = window.jQuery, xt = vt("#grid").jqGrid && vt("#grid").jqGrid("getDataIDs") || [], Yt = window.upload.selectedReferences || [];
        return Yt.length === 0 ? window.upload.selectedRows = [] : window.upload.selectedRows = xt.filter((X) => {
          const at = vt("#grid").getRowData(X);
          return Yt.includes(at.operationplan__reference);
        }), window.upload.selectedRows;
      }
      window.getVisibleSelectedIds = xe;
      function ke(vt, xt, Yt) {
        const X = window.jQuery;
        X("#" + vt).removeClass("edited").addClass("edited");
        const at = xt.includes("__") ? xt.substring(xt.lastIndexOf("__") + 2) : xt;
        if (at === "startdate" || at === "enddate" || at === "quantity" || at === "quantity_completed" || at === "remark" || at === "status" && ["proposed", "approved", "confirmed", "completed", "closed"].indexOf(
          Yt
        ) > -1) {
          let tt = at;
          const et = X("#grid").jqGrid("getGridParam", "colModel") || [];
          let Bt = null;
          const Wt = "operationplan__" + at;
          for (const Jt of et)
            if (Jt.name === xt) {
              tt = xt, Bt = xt;
              break;
            }
          if (!Bt)
            for (const Jt of et) {
              if (Jt.name === Wt) {
                Bt = Wt;
                break;
              }
              Jt.name === at && (Bt = at);
            }
          Bt && (tt = Bt), X("#grid").jqGrid("setCell", vt, tt, Yt, "dirty-cell"), X("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
        }
      }
      window.displayongrid = ke;
      function Ae(vt, xt) {
        const Yt = window.jQuery, X = xt && xt.height ? xt.height() : Yt("#content-main").height();
        Yt("#grid").setGridWidth(Yt("#content-main").width()), Yt("#grid").setGridHeight(X - 60), Yt(".column-body").removeClass("d-none").css("height", X - 60);
      }
      window.setHeights = Ae;
      function Fe() {
        const vt = window.jQuery, xt = {
          height: Math.floor(vt("#content-main").height()),
          width: Math.floor(vt("#fields").width() || 0),
          mode: Et,
          calendarmode: It,
          columns: window.preferences && window.preferences.columns || void 0,
          grouping: Me,
          groupingdir: pe,
          detailwidth: Math.floor(vt("#detailspanel").width() || 0),
          widgets: window.preferences && window.preferences.widgets !== void 0 ? window.preferences.widgets : void 0
        }, Yt = document.getElementById("app");
        if (Yt)
          try {
            const X = new CustomEvent("collect-preferences", { detail: xt });
            Yt.dispatchEvent(X);
            const at = X.detail;
            at && typeof at == "object" && Object.assign(xt, at);
          } catch (X) {
            console.warn("Failed to collect preferences from Vue", X);
          }
        return xt;
      }
      window.extraPreference = Fe;
      function on(vt) {
        return Ft = vt, dt = vt, !!(window.preferences && window.preferences.mode === "kanban" || window.preferences && window.preferences.mode && window.preferences.mode.startsWith("calendar"));
      }
      window.extraSearchUpdate = on;
      function Hn() {
        const vt = window.jQuery;
        if (Et === "kanban" || String(Et).startsWith("calendar")) {
          dt = Ft;
          return;
        }
        const xt = vt("#grid").getChangedCells("dirty");
        for (const Yt of xt) {
          const X = vt("#grid").jqGrid(
            "getCell",
            Yt.id,
            "operationplan__reference"
          );
          X && (Yt.operationplan__reference = X);
        }
        return xt;
      }
      window.getDirtyData = Hn;
      function Wn(vt, xt) {
        const Yt = window.jQuery;
        Yt.ajax({
          url: q + "operationplan/",
          data: JSON.stringify(vt),
          type: "POST",
          headers: { Authorization: "Bearer " + K },
          contentType: "application/json",
          success: function() {
            se("triggerUndo", { execute: "undo" }), window.upload.undo(), Yt("#save i").addClass("hidden"), Yt(".ng-dirty").removeClass("ng-dirty"), typeof xt < "u" && xt(), window.isDataSaved = !0, Et === "table" && Yt("#grid").jqGrid("setGridParam", { datatype: "json" }).trigger("reloadGrid");
          },
          error: window.ajaxerror
        }), window.operationplanChanges = {};
      }
      window.saveData = Wn;
      function Jn() {
        const vt = window.jQuery, xt = re.editable && re.multiselect && !yt.is_popup && oe.hasaddperm, Yt = {
          url: B(),
          datatype: Et === "table" ? "json" : "local",
          jsonReader: { repeatitems: !1 },
          loadBeforeSend: function(X) {
            try {
              X && Xt.menuVersion != null && X.setRequestHeader("X-Menu-Version", String(Xt.menuVersion));
              const at = Xt.getPreferenceVersion && Xt.getPreferenceVersion(yt.reportkey);
              X && at && X.setRequestHeader("X-Preferences-Version", String(at));
            } catch {
            }
          },
          colModel: H(yt.colmodel, []),
          rowNum: yt.pagesize,
          rowList: [
            `${yt.pagesize}:${yt.pagesize}`,
            `${5 * yt.pagesize}:${5 * yt.pagesize}`,
            `${10 * yt.pagesize}:${10 * yt.pagesize}`,
            `9999999:${we("All")}`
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
          onPaging: (X) => window.grid.saveColumnConfiguration(X),
          resizeStop: () => window.grid.saveColumnConfiguration(),
          autowidth: !0,
          shrinkToFit: !1,
          height: re.height ? re.height : Math.max(
            150,
            vt(window).height() - vt("#grid").offset().top - (re.heightmargin || 85)
          ),
          onSelectRow: function(X, at) {
            const tt = vt("#grid").getRowData(X), et = tt.operationplan__reference ? tt.operationplan__reference : X, Wt = (vt("#grid").jqGrid("getGridParam", "selarrrow") || []).filter((me) => String(me) !== "cb"), Jt = Wt.map((me) => {
              const Pe = vt("#grid").getRowData(me);
              return Pe && Pe.operationplan__reference ? Pe.operationplan__reference : me;
            });
            se("singleSelect", {
              execute: "displayInfo",
              reference: et,
              status: at,
              selectedRows: Wt,
              selectedReferences: Jt
            }), window.upload.selectedRows = Wt, window.upload.selectedReferences = Jt;
          },
          onSelectAll: function(X, at) {
            se("allSelect", {
              execute: "displayInfo",
              status: at,
              selectedRows: X
            }), vt("#actions1").prop("disabled", !at);
            const tt = vt("#grid").jqGrid("getGridParam", "selarrrow") || [];
            window.upload.selectedRows = tt.filter((et) => et.id !== "cb"), window.upload.selectedReferences = window.upload.selectedRows.map(
              (et) => vt("#grid").getRowData(et).operationplan__reference || et
            );
          },
          afterSaveCell: function(X, at, tt) {
            const et = vt("#grid").getRowData(X), Bt = et.operationplan__reference ? et.operationplan__reference : X;
            se("displayonpanel", {
              rowid: X,
              reference: Bt,
              field: at,
              value: tt
            }), window.isDataSaved = !1;
          },
          multiboxonly: !1,
          loadComplete: function(X) {
            xn(X);
          }
        };
        return Ut && (Yt.cellEdit = !0, Yt.cellsubmit = "clientArray", Yt.editurl = Mt.path + Mt.prefix, Yt.afterEditCell = window.grid.afterEditCell, Yt.beforeSaveCell = window.upload.select), xt && (Yt.multiselect = !0, Yt.noCellSelection = !0, Yt.formatCell = function(X, at, tt, et, Bt) {
          return window.editrow = et, window.editcol = Bt, tt;
        }), yt.filters && (Yt.postData = { filters: JSON.stringify(yt.filters) }), Yt;
      }
      function xn(vt) {
        const xt = window.jQuery;
        let Yt = null, X = null;
        try {
          vt && (vt.preferences || vt.preferences_version) && (X = Hp(
            Xt,
            yt.reportkey,
            vt.preferences,
            vt.preferences_version
          ), vt.preferences && typeof vt.preferences == "object" && (Yt = vt.preferences));
        } catch {
        }
        if (Yt)
          try {
            const Wt = Xt.preferences && Xt.preferences[yt.reportkey] || X || {}, Jt = N0(
              xt,
              xt("#grid"),
              Wt,
              Yt
            );
            if (Object.prototype.hasOwnProperty.call(Yt, "height")) {
              const me = Math.max(150, Math.floor(Number(Wt.height) || 0));
              me && (Le.value = me, xt("#content-main").css("height", me + "px"), typeof window.setHeights == "function" && window.setHeights());
            }
            Jt.reload && setTimeout(() => {
              try {
                xt("#grid").trigger("reloadGrid");
              } catch {
              }
            }, 0);
          } catch {
          }
        try {
          Xt.syncMenu && Xt.syncMenu(vt);
        } catch {
        }
        const at = xe(), tt = Object.keys(window.operationplanChanges || {});
        if (tt.length > 0) {
          for (const Wt of tt)
            if (at.includes(Wt))
              for (const Jt of Object.keys(
                window.operationplanChanges[Wt]
              ))
                try {
                  const me = xt("#grid").jqGrid("getGridParam", "selarrrow") || [];
                  let Pe = Wt;
                  const nn = me.find(
                    (mn) => String(mn) === String(Wt) || xt("#grid").jqGrid(
                      "getCell",
                      mn,
                      "operationplan__reference"
                    ) === Wt
                  );
                  nn && (Pe = nn), ke(
                    Pe,
                    Jt,
                    window.operationplanChanges[Wt][Jt]
                  );
                } catch {
                }
        }
        xt("#curerror").html(""), xe().forEach(
          (Wt) => xt("#grid").jqGrid("setSelection", Wt, !1)
        );
        const et = xe()[0];
        et && xt("#" + et).length && xt("#grid").closest(".ui-jqgrid-bdiv").scrollTop(xt("#" + et).position().top);
        const Bt = xe()[0];
        if (xe().length === 1) {
          const Wt = xt("#grid").getRowData(Bt), Jt = Wt.operationplan__reference ? Wt.operationplan__reference : Bt;
          se("displayonpanel", Wt), se("singleSelect", {
            execute: "displayInfo",
            reference: Jt,
            selectedRows: [Bt],
            selectedReferences: [Jt]
          });
        } else if (xe().length > 1) {
          const Wt = [];
          for (const Jt of xe())
            Wt.push(xt("#grid").getRowData(Jt));
          se("processAggregatedInfo", {
            selectiondata: Wt,
            colModel: xt("#grid").jqGrid("getGridParam", "colModel")
          });
        } else
          se("allSelect", {
            execute: "displayInfo",
            status: !1,
            selectedRows: []
          });
      }
      function On() {
        const vt = window.jQuery;
        vt("#grid").jqGrid(Jn()), re.frozenColumns > 0 && vt("#grid").jqGrid("setFrozenColumns"), Ut && vt("th").bindFirst("click", window.upload.validateSort), yt.filters && window.grid.getFilterGroup(
          vt("#grid"),
          yt.filters,
          !0,
          vt("#curfilter")
        ), vt("#grid").jqGrid("setGridParam", { singleSelectClickMode: "selectonly" });
      }
      function Pt() {
        return window.kanban_card_template ? (window.kanban_card_template_promise = Promise.resolve(
          window.kanban_card_template
        ), window.kanban_card_template_promise) : (window.kanban_card_template_promise = fetch(
          `${Xt.prefix}/input/kanbancard.html/`,
          {
            credentials: "same-origin"
          }
        ).then((vt) => vt.ok ? vt.text() : "").then((vt) => {
          const xt = vt.replace(/\{%\s*verbatim\s*%\}/g, "").replace(/\{%\s*endverbatim\s*%\}/g, "");
          return window.kanban_card_template = xt, xt;
        }).catch(() => ""), window.kanban_card_template_promise);
      }
      async function Kt() {
        const vt = window.jQuery;
        if (Te || !vt) return;
        Te = !0;
        const xt = ++_t;
        document.addEventListener("preferences:synced", bt), it(), await Pt(), ce.value = "loading", be.value = null;
        try {
          await Promise.all(
            n(Xt).map((Yt) => i(Yt.src, Yt.module))
          );
        } catch (Yt) {
          if (xt !== _t) return;
          ce.value = "error", be.value = Yt && Yt.message || String(Yt), Te = !1;
          return;
        }
        if (xt === _t) {
          try {
            await Sd(xh, kh, {
              target: document.getElementById("app")
            });
          } catch (Yt) {
            if (xt !== _t) return;
            ce.value = "error", be.value = Yt && Yt.message || "Detail panel failed to load", Te = !1;
            return;
          }
          if (xt === _t) {
            if (ce.value = "ready", be.value = null, Ce(), On(), window.preferences && window.preferences.height) {
              const Yt = Math.max(150, Math.floor(window.preferences.height));
              vt("#content-main").css("height", Yt + "px"), Le.value = Yt, setTimeout(Ae, 100);
            } else
              Le.value = Math.max(150, vt("#content-main").height() || 220);
            un(), pt(
              Et === "table" ? "gridmode" : Et === "kanban" ? "kanbanmode" : "calendarmode"
            ), jt(Et);
            try {
              const Yt = document.getElementById("resize-handle"), X = document.getElementById("content-main");
              if (Yt && X) {
                let at = !1, tt = 0, et = 0;
                const Bt = (me) => {
                  if (!at) return;
                  const Pe = Math.max(150, et + (me.clientY - tt));
                  X.style.height = Pe + "px", Le.value = Pe, Ae();
                }, Wt = () => {
                  at && (at = !1, typeof window.preferences < "u" && (window.preferences.height = Math.floor(
                    X.getBoundingClientRect().height
                  )), Le.value = Math.floor(
                    X.getBoundingClientRect().height
                  ), window.grid && typeof window.grid.saveColumnConfiguration == "function" && window.grid.saveColumnConfiguration(), window.removeEventListener("pointermove", Bt), window.removeEventListener("pointerup", Wt));
                }, Jt = (me) => {
                  at = !0, tt = me.clientY, et = X.getBoundingClientRect().height;
                  try {
                    me.target.setPointerCapture(me.pointerId);
                  } catch {
                  }
                  window.addEventListener("pointermove", Bt), window.addEventListener("pointerup", Wt);
                };
                Yt.addEventListener("pointerdown", Jt), window.__opPlanResizeCleanup = () => {
                  Yt.removeEventListener("pointerdown", Jt), window.removeEventListener("pointermove", Bt), window.removeEventListener("pointerup", Wt);
                };
              }
            } catch (Yt) {
              console.warn("Failed to bind resizable", Yt);
            }
            window.addEventListener("resize", hn);
          }
        }
      }
      function de(vt) {
        return String(vt).startsWith("calendar");
      }
      function un() {
        const vt = window.jQuery;
        vt("#gridmode").off("click").on(
          "click",
          () => ve("table", () => Ot("table", "gridmode"))
        ), vt("#kanbanmode").off("click").on(
          "click",
          () => ve("kanban", () => Ot("kanban", "kanbanmode"))
        ), vt("#calendarmonth").off("click").on(
          "click",
          () => ve(
            "calendarmonth",
            () => Ot("calendarmonth", "calendarmode")
          )
        ), vt("#calendarweek").off("click").on(
          "click",
          () => ve(
            "calendarweek",
            () => Ot("calendarweek", "calendarmode")
          )
        ), vt("#calendarday").off("click").on(
          "click",
          () => ve(
            "calendarday",
            () => Ot("calendarday", "calendarmode")
          )
        ), vt("#save").off("click").on("click", (xt) => {
          xt.stopImmediatePropagation(), Et === "kanban" ? se("triggerSave", { execute: "triggerSave" }) : de(Et) ? xl() && (vt("#save i").removeClass("d-none").addClass("d-inline"), window.saveData(lS(), () => {
            zp(), vt("#save i").addClass("d-none"), vt("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload"));
          })) : window.upload.save();
        }), vt("#undo").off("click").on("click", () => {
          if (de(Et)) {
            zp(), vt("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload")), se("triggerUndo", { execute: "undo" });
            return;
          }
          se("triggerUndo", { execute: "undo" }), window.upload.undo();
        }), vt("#actionsul li a, button#actions1").off("click").on("click", function(xt) {
          let Yt = vt(this).attr("name") || vt(this).prop("name");
          Yt || (Yt = vt(this).parent().attr("name") || vt(this).parent().prop("name")), !Yt && vt("#actions").length && (Yt = vt("#actions").val()), (Et === "kanban" || String(Et).startsWith("calendar")) && Yt === "erp_incr_export" ? se("triggerERPExport", { mode: Et }) : Yt && (se("refreshStatus", {
            execute: "refreshStatus",
            status: Yt
          }), Et === "table" && (vt("#actions1 span").text(vt(this).text()), vt("#actions").val(Yt), window.grid.runAction(Yt))), xt.stopImmediatePropagation(), xt.preventDefault();
        }), vt("#zoomin").on("click", () => window.zoom && window.zoom(0.5)), vt("#zoomout").on("click", () => window.zoom && window.zoom(2));
      }
      function hn() {
        const vt = window.jQuery;
        if (Et === "kanban" || String(Et).startsWith("calendar")) {
          const xt = vt("#workarea").width() - vt("#detailspanel").width() - vt("#resize-handle").parent().width();
          vt("#grid").setGridWidth(xt), vt("#kanban").css("width", xt - 25);
        } else Et === "table" && vt("#grid").setGridWidth(vt("#content-main").width());
      }
      async function Lt() {
        const vt = window.jQuery;
        if (++_t, document.removeEventListener("preferences:synced", bt), ce.value = "idle", te = [], !!vt) {
          window.removeEventListener("resize", hn), clearTimeout(Ie);
          try {
            await Sd(Eh, Sh, {}, 2e3);
          } catch {
          }
          try {
            typeof window.__opPlanResizeCleanup == "function" && window.__opPlanResizeCleanup(), delete window.__opPlanResizeCleanup;
          } catch {
          }
          try {
            vt("#content-main").off(".rsz");
          } catch {
          }
          try {
            vt("#grid").data("jqGrid") && vt("#grid").jqGrid("GridDestroy");
          } catch {
          }
          window.extraPreference && delete window.extraPreference, window.extraSearchUpdate && delete window.extraSearchUpdate, window.setHeights && delete window.setHeights, window.reportkey = void 0, Te = !1;
        }
      }
      return {
        init: Kt,
        destroy: Lt,
        mode: ue,
        editable: Ut,
        getDirtyData: Hn,
        widgetStatus: ce,
        widgetError: be,
        contentHeight: Le
      };
    }
    const c = e, h = F0(), m = Uo(), y = ye(0), v = zt(() => c.meta.report || {}), k = zt(() => c.meta.permissions || {}), C = zt(() => c.meta.actions || []), N = zt(
      () => !!(v.value.editable && k.value.haschangeperm)
    ), E = zt(() => h.path), L = s({
      meta: c.meta,
      origin: { path: c.origin, prefix: "", search: c.search },
      store: m,
      t: ie
    }), W = L.contentHeight, R = L.mode, j = L.widgetStatus, D = zt(
      () => String(R.value).startsWith("calendar")
    ), O = zt(() => R.value === "calendarweek" ? "week" : R.value === "calendarday" ? "day" : "month");
    Xn(
      () => Object.keys(Vo.dirty).length,
      (yt) => {
        const Mt = document.getElementById("save"), Xt = document.getElementById("undo");
        Mt && (yt > 0 ? (Mt.classList.remove("btn-primary"), Mt.classList.add("btn-danger"), Mt.disabled = !1, Xt && (Xt.classList.remove("btn-primary"), Xt.classList.add("btn-danger"), Xt.disabled = !1)) : (Mt.classList.add("btn-primary"), Mt.classList.remove("btn-danger"), Mt.disabled = !0, Xt && (Xt.classList.add("btn-primary"), Xt.classList.remove("btn-danger"), Xt.disabled = !0)));
      }
    );
    function Z() {
      y.value += 1;
    }
    function Q(yt) {
      window.grid.showFieldList(yt.target);
    }
    function ut(yt) {
      window.grid.keyDownSearch(yt);
    }
    function mt() {
      window.grid.showFilter();
    }
    function J() {
      window.grid.resetFilter();
    }
    function Rt() {
      window.grid.showBucket();
    }
    function wt() {
      window.grid.showExport(!0, c.meta.scenario_permissions);
    }
    function At() {
      window.grid.showCustomize(!1);
    }
    function Ht() {
      L.init().catch(() => {
      });
    }
    function Qt() {
      window.import_show("", void 0, !0);
    }
    function ae() {
      const yt = c.meta.model;
      yt && (window.location.href = `${m.prefix}/data/${yt.app_label}/${yt.model_name}/add/`);
    }
    function ft() {
      const yt = document.getElementById("app");
      yt ? yt.dispatchEvent(new CustomEvent("triggerCopy")) : window.grid.showCopy();
    }
    function ge() {
      const yt = c.meta.model, Mt = yt ? `${m.prefix}/data/${yt.app_label}/${yt.model_name}/` : "", Xt = document.getElementById("app");
      Xt ? Xt.dispatchEvent(new CustomEvent("triggerDelete", { detail: { url: Mt } })) : window.grid.showDelete(Mt);
    }
    return _o(async () => {
      await zr(), await L.init(), window.addEventListener("spa-board-reload", Z);
    }), Wi(() => {
      window.removeEventListener("spa-board-reload", Z), L.destroy();
    }), (yt, Mt) => {
      const Xt = xa("tooltip");
      return T(), A("div", null, [
        Ge(w(L0), { meta: e.meta }, {
          filter: rn(() => [
            Mt[3] || (Mt[3] = Vt(" ", -1)),
            v.value.filterable ? (T(), A("span", gO, [
              Mt[1] || (Mt[1] = g("span", { id: "curfilter" }, null, -1)),
              Mt[2] || (Mt[2] = Vt("   ", -1)),
              g("div", bO, [
                g("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: w(ie)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: Q,
                  onKeydown: ut
                }, null, 40, yO),
                Oe((T(), A("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: mt
                }, [...Mt[0] || (Mt[0] = [
                  g("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [Xt, w(ie)("Filter editor")]
                ])
              ]),
              Oe((T(), A("div", _O, [
                g("div", { class: "ms-1" }, [
                  g("i", {
                    id: "resetfilter",
                    onClick: J,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [Xt, w(Ye)(w(ie)("clear filters"))]
              ])
            ])) : ct("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        g("div", vO, [
          g("div", wO, [
            !e.meta.is_popup && v.value.editable && k.value.haschangeperm ? (T(), A(he, { key: 0 }, [
              Oe((T(), A("span", xO, [
                g("button", kO, [
                  Mt[4] || (Mt[4] = g("i", { class: "fa fa-spinner fa-spin d-none" }, null, -1)),
                  Vt(" " + U(w(Ye)(w(ie)("Save"))), 1)
                ])
              ])), [
                [Xt, w(Ye)(w(ie)("save changes"))]
              ]),
              Oe((T(), A("span", EO, [
                g("button", SO, U(w(Ye)(w(ie)("Undo"))), 1)
              ])), [
                [Xt, w(Ye)(w(ie)("undo changes"))]
              ]),
              C.value.length ? (T(), A(he, { key: 0 }, [
                C.value.length === 1 ? (T(), A(he, { key: 0 }, [
                  g("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: C.value[0].name
                  }, null, 8, CO),
                  g("button", {
                    class: "btn btn-primary me-1",
                    disabled: "",
                    id: "actions1",
                    name: C.value[0].name
                  }, U(w(Ye)(C.value[0].label)), 9, OO)
                ], 64)) : (T(), A(he, { key: 1 }, [
                  Mt[5] || (Mt[5] = g("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  g("div", DO, [
                    g("button", MO, [
                      g("span", null, U(w(Ye)(w(ie)("select action"))), 1)
                    ]),
                    g("ul", RO, [
                      (T(!0), A(he, null, De(C.value, (we) => (T(), A("li", {
                        key: we.name
                      }, [
                        g("a", {
                          class: "dropdown-item",
                          name: we.name
                        }, U(w(Ye)(we.label)), 9, TO)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : ct("", !0)
            ], 64)) : ct("", !0)
          ]),
          g("div", PO, [
            g("div", LO, [
              Oe((T(), A("button", AO, [...Mt[6] || (Mt[6] = [
                g("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [Xt, w(Ye)(w(ie)("display table"))]
              ]),
              Oe((T(), A("button", NO, [...Mt[7] || (Mt[7] = [
                g("span", {
                  class: "fa fa-columns fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [Xt, w(Ye)(w(ie)("display kanban cards"))]
              ]),
              Oe((T(), A("div", $O, [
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
                g("ul", IO, [
                  g("li", FO, [
                    g("a", qO, U(w(Ye)(w(ie)("month"))), 1)
                  ]),
                  g("li", zO, [
                    g("a", jO, U(w(Ye)(w(ie)("week"))), 1)
                  ]),
                  g("li", UO, [
                    g("a", BO, U(w(Ye)(w(ie)("day"))), 1)
                  ])
                ])
              ])), [
                [Xt, w(Ye)(w(ie)("display calendar"))]
              ])
            ]),
            k.value.hasaddperm ? Oe((T(), A("button", {
              key: 0,
              class: "btn btn-sm btn-primary me-1",
              onClick: ae,
              "data-bs-placement": "top"
            }, [...Mt[9] || (Mt[9] = [
              g("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [Xt, w(ie)("Create new object")]
            ]) : ct("", !0),
            Oe((T(), A("span", VO, [
              k.value.hasaddperm && !e.meta.is_popup && v.value.canDuplicate ? (T(), A("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "copy_selected",
                onClick: ft,
                "data-bs-placement": "top"
              }, [...Mt[10] || (Mt[10] = [
                g("span", { class: "fa fa-copy" }, null, -1)
              ])])) : ct("", !0)
            ])), [
              [Xt, w(Ye)(w(ie)("Copy selected objects"))]
            ]),
            Oe((T(), A("span", HO, [
              k.value.hasdeleteperm && !e.meta.is_popup ? (T(), A("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "delete_selected",
                onClick: ge,
                "data-bs-placement": "top"
              }, [...Mt[11] || (Mt[11] = [
                g("span", { class: "fa fa-minus" }, null, -1)
              ])])) : ct("", !0)
            ])), [
              [Xt, w(Ye)(w(ie)("Delete selected objects"))]
            ]),
            v.value.hasTimeBuckets ? Oe((T(), A("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: Rt,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...Mt[12] || (Mt[12] = [
              g("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [Xt, w(Ye)(w(ie)("set time horizon"))]
            ]) : ct("", !0),
            Oe((T(), A("button", WO, [...Mt[13] || (Mt[13] = [
              g("span", { class: "fa fa-search-plus" }, null, -1)
            ])])), [
              [Xt, w(Ye)(w(ie)("Zoom in"))]
            ]),
            Oe((T(), A("button", YO, [...Mt[14] || (Mt[14] = [
              g("span", { class: "fa fa-search-minus" }, null, -1)
            ])])), [
              [Xt, w(Ye)(w(ie)("Zoom out"))]
            ]),
            k.value.hasaddperm ? Oe((T(), A("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: Qt
            }, [...Mt[15] || (Mt[15] = [
              g("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [Xt, w(Ye)(w(ie)("Import CSV or Excel file"))]
            ]) : ct("", !0),
            Oe((T(), A("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: wt,
              "data-bs-placement": "top"
            }, [...Mt[16] || (Mt[16] = [
              g("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [Xt, w(Ye)(w(ie)("export as CSV or Excel file"))]
            ]),
            Oe((T(), A("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: At,
              "data-bs-placement": "top"
            }, [...Mt[17] || (Mt[17] = [
              g("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [Xt, w(Ye)(w(ie)("customize"))]
            ])
          ])
        ]),
        g("div", null, [
          g("div", GO, [
            g("div", KO, [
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
                class: Se(["col-md-12", { "d-none": !D.value }])
              }, [
                D.value ? (T(), zn(mO, {
                  key: "cal-" + y.value,
                  height: w(W),
                  "report-path": E.value,
                  search: e.search,
                  "calendar-mode": O.value,
                  "anchor-date": e.meta.current_date,
                  "default-calendarmode": v.value.calendarmode,
                  "horizon-start": e.meta.report_startdate,
                  "horizon-end": e.meta.report_enddate,
                  editable: N.value,
                  store: w(m)
                }, null, 8, ["height", "report-path", "search", "calendar-mode", "anchor-date", "default-calendarmode", "horizon-start", "horizon-end", "editable", "store"])) : ct("", !0)
              ], 2),
              g("div", {
                id: "kanban",
                class: Se(["row", { "d-none": w(R) !== "kanban" }])
              }, null, 2)
            ])
          ]),
          Mt[19] || (Mt[19] = D0('<div class="row" style="text-align:center;"><div class="col"><span id="resize-handle" class="fa fa-bars handle" style="display:inline-block;touch-action:none;cursor:ns-resize;"></span></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
        ]),
        g("div", XO, [
          w(j) === "loading" ? (T(), A("div", QO, [...Mt[20] || (Mt[20] = [
            g("div", {
              class: "spinner-border",
              role: "status",
              "aria-hidden": "true"
            }, null, -1)
          ])])) : w(j) === "error" ? (T(), A("div", JO, [
            Mt[21] || (Mt[21] = Vt(" Detail panel failed to load ", -1)),
            g("button", {
              class: "btn btn-sm btn-outline-secondary ms-2",
              type: "button",
              onClick: Ht
            }, " Retry ")
          ])) : ct("", !0),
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
}, tD = {
  key: 0,
  class: "text-center mt-5"
}, eD = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, nD = {
  __name: "OperationPlanReportView",
  setup(e) {
    const { meta: n, loading: i, error: s, isNotFound: c, reload: h, origin: m, search: y } = Xl(["operationplan"]);
    return (v, k) => (T(), A("div", null, [
      w(i) ? (T(), A("div", tD, [...k[1] || (k[1] = [
        g("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : w(c) ? (T(), zn(w(Ql), { key: 1 })) : w(s) ? (T(), A("div", eD, [
        Vt(U(w(ie)("Failed to load this report.")) + " ", 1),
        g("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: k[0] || (k[0] = Ee((...C) => w(h) && w(h)(...C), ["prevent"]))
        }, U(w(ie)("Retry")), 1)
      ])) : w(n) ? (T(), zn(ZO, {
        key: 3,
        meta: w(n),
        origin: w(m),
        search: w(y)
      }, null, 8, ["meta", "origin", "search"])) : ct("", !0)
    ]));
  }
}, rD = { class: "row" }, oD = { class: "row" }, aD = { key: 0 }, iD = {
  class: "row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly",
  style: { "max-width": "1400px" }
}, sD = { class: "col-auto d-flex align-items-center" }, lD = { class: "d-inline-block me-3" }, uD = ["disabled"], cD = { class: "d-inline-block me-2" }, dD = { class: "mt-1 help-block" }, pD = { class: "d-inline-block me-2" }, fD = { class: "mt-1 help-block" }, hD = { class: "d-inline-block me-2" }, mD = { class: "mt-1 help-block" }, gD = { class: "col-auto d-flex align-items-center" }, bD = ["id", "onUpdate:modelValue"], yD = { class: "mt-1 help-block" }, _D = { class: "col-auto d-flex align-items-center" }, vD = { class: "d-inline-block ms-2 me-2" }, wD = { class: "mt-1 help-block" }, xD = { class: "d-inline-block" }, kD = { class: "mt-1 help-block" }, ED = {
  __name: "CalendarDetailView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    function n({
      t: wt = (ae) => ae,
      onViewChange: At = null,
      d3: Ht = null,
      graph: Qt = null
    } = {}) {
      let ae = [], ft = /* @__PURE__ */ new Date(), ge = /* @__PURE__ */ new Date(), yt = /* @__PURE__ */ new Date(), Mt = /* @__PURE__ */ new Date(), Xt = 0, we = 0, Et = null, ue = null, It = null, pe = null, Me = null, Ie = null, Te = null, ce = null, be = null;
      function Le(B) {
        var jt, te, se;
        const pt = B === "focus" ? ce : be;
        if (pt) {
          if (pt.nodeType === 1) {
            if ((jt = pt.matches) != null && jt.call(
              pt,
              "#focusgraph,#contextgraph,[data-d3-focus],[data-d3-context]"
            ))
              return pt;
            const Ce = B === "focus" ? "#focusgraph,[data-d3-focus]" : "#contextgraph,[data-d3-context]", ve = (te = pt.querySelector) == null ? void 0 : te.call(pt, Ce);
            return ve || pt;
          }
          if (typeof pt == "object" && ((se = pt.el) == null ? void 0 : se.nodeType) === 1) return pt.el;
        }
        return typeof document < "u" ? document.getElementById(
          B === "focus" ? "focusgraph" : "contextgraph"
        ) : null;
      }
      const _t = () => Le("context"), q = () => Le("focus"), K = (B) => B ? B.clientWidth : 0, dt = (B) => B ? B.clientHeight : 0, Ft = (B) => {
        B && (B.innerHTML = "");
      };
      function re() {
        for (const B of ae)
          B[0] = new Date(B[0]), B[1] = new Date(B[1]), Et || (Et = B[0]), ue = B[1], B[3] < Xt && (Xt = B[3]), B[3] > we && (we = B[3]), B[5] < Xt && (Xt = B[5]), B[5] > we && (we = B[5]);
      }
      function oe() {
        At && At(yt, Mt);
      }
      function Ut() {
        const B = Ht;
        if (!B || !B.scale || typeof B.scale.linear != "function") return;
        const pt = _t(), jt = K(pt), te = dt(pt);
        Ft(pt);
        const se = B.select(pt).append("svg").attr("width", jt).attr("height", te), Ce = B.scale.linear().rangeRound([50, jt]).domain([Et, ue]), ve = B.scale.linear().rangeRound([0, te]).domain([we, Xt]), bt = [];
        let Ot = null, xe = 0;
        for (const Fe of ae) {
          Ot === null && (bt.push([Ce(yt), ve(0)]), Ot = ve(Fe[5]), bt.push([Ce(yt), Ot]));
          const on = Ce(Fe[1]);
          bt.push([on, Ot !== null ? Ot : ve(Xt)]), Ot = ve(Fe[3]), bt.push([on, Ot]), xe = on;
        }
        bt.push([xe, ve(0)]), bt.push([Ce(ft), ve(0)]);
        const ke = B.svg.line().x((Fe) => Fe[0]).y((Fe) => Fe[1]);
        se.append("svg:path").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("stroke-width", 0).attr("d", ke(bt)), It = B.svg.brush().x(Ce).extent([yt, Mt]).on("brush", function() {
          if (It.empty())
            yt = new Date(ft.getTime()), Mt = new Date(ge.getTime());
          else {
            const Fe = It.extent();
            yt = new Date(Fe[0]), Mt = new Date(Fe[1]);
          }
          oe(), it();
        });
        const Ae = se.append("g").call(It);
        Ae.selectAll(".extent").attr("x", Ce(yt)).attr("width", Ce(Mt) - Ce(yt)).attr("y", te / 4).attr("fill", "gray").attr("opacity", 0.4).attr("height", te / 2), Ae.selectAll(".resize").append("rect").attr("width", 4).attr("fill", "gray").attr("transform", "translate(-2," + te / 4 + ")").attr("rx", 2).attr("ry", 2).attr("height", te / 2);
      }
      function it(B = null) {
        const pt = Ht;
        if (!pt || !pt.scale || typeof pt.scale.linear != "function") return;
        const jt = q(), te = K(jt), se = dt(jt), Ce = Qt;
        let ve = B;
        if (!ve && typeof window < "u" && window.jQuery)
          try {
            ve = window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || [];
          } catch {
            ve = [];
          }
        ve = ve || [], Ft(jt);
        const bt = pt.select(jt).append("svg").attr("width", te).attr("height", se).append("g").attr("transform", "translate(50,10)");
        bt.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", te - 50).attr("height", se);
        const Ot = pt.scale.linear().rangeRound([0, te - 50]).domain([yt, Mt]), xe = pt.scale.linear().rangeRound([0, se - 30]).domain([we, Xt]), ke = [];
        let Ae = null, Fe = 0;
        for (const Pt of ae) {
          const Kt = Ot(Pt[1]);
          Ae === null && (ke.push([Ot(yt), xe(0)]), Ae = xe(Pt[5]), ke.push([Ot(yt), Ae])), ke.push([Kt, Ae !== null ? Ae : xe(Xt)]), Ae = xe(Pt[3]), ke.push([Kt, Ae]), Fe = Kt;
        }
        ke.push([Fe, xe(0)]), ke.push([Ot(yt), xe(0)]);
        const on = pt.svg.line().x((Pt) => Pt[0]).y((Pt) => Pt[1]);
        bt.append("svg:path").attr("stroke", "#E68BBA00").attr("stroke-width", 0).attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("clip-path", "url(#clip)").attr("d", on(ke)), bt.selectAll("g").data(ae).enter().append("rect").filter((Pt) => Pt[1] >= yt && Pt[0] <= Mt).attr("x", (Pt) => Ot(Pt[0])).attr("width", (Pt) => Ot(Pt[1]) - Ot(Pt[0])).attr("y", 0).attr("fill", "black").attr("height", se - 20).attr("opacity", (Pt) => ve.includes("" + Pt[4]) ? 0.2 : 0).attr("clip-path", "url(#clip)").on("mouseenter", function(Pt) {
          if (typeof window < "u" && window.jQuery)
            try {
              window.jQuery("#grid").jqGrid("resetSelection"), Pt[4] && window.jQuery("#grid").jqGrid("setSelection", Pt[4], !1);
            } catch {
            }
          const Kt = typeof window < "u" && window.gettext || ((vt) => vt), de = typeof window < "u" ? window.datetimeformat : void 0, un = typeof window < "u" ? window.moment : null, hn = (vt) => un ? un(vt).format(de) : String(vt), Lt = typeof window < "u" && window.interpolate || ((vt, xt) => xt.reduce((Yt, X) => Yt.replace("%s", X), vt));
          Pt[4] ? Ce && Ce.showTooltip(
            Lt(
              Kt(
                "Between %s<br>and %s<br>the entry %s<br>sets value %s"
              ),
              [hn(Pt[0]), hn(Pt[1]), Pt[4], Pt[5]]
            ),
            pt.event
          ) : Ce && Ce.showTooltip(
            Lt(
              Kt("Between %s<br>and %s<br>the default value %s is set"),
              [hn(Pt[0]), hn(Pt[1]), Pt[5]]
            ),
            pt.event
          );
        }).on("mouseleave", () => Ce && Ce.hideTooltip(pt.event)).on("mousemove", () => Ce && Ce.moveTooltip(pt.event));
        const Hn = pt.svg.axis().scale(xe).orient("left").ticks(4).tickFormat(pt.format("s"));
        bt.append("g").attr("class", "y axis").call(Hn);
        const Wn = [], Jn = Math.max((Mt - yt) / 10, 864e5);
        let xn = new Date(yt.getTime() + 864e5);
        for (; xn < Mt; )
          xn = new Date(xn.getFullYear(), xn.getMonth(), xn.getDate()), Wn.push(xn), xn = new Date(xn.getTime() + Jn);
        const On = pt.svg.axis().scale(Ot).orient("bottom").tickValues(Wn).tickFormat((Pt) => {
          const Kt = typeof window < "u" ? window.moment : null;
          return Kt ? Kt(new Date(Pt)).format(
            typeof window < "u" ? window.dateformat : void 0
          ) : new Date(Pt).toLocaleDateString();
        });
        bt.append("g").attr("class", "x axis").attr("transform", "translate(0," + (se - 30) + ")").call(On), pe = pt.behavior.zoom().x(Ot).on("zoom", function() {
          const Pt = Ie.getTime() - Me.getTime(), Kt = Pt / pt.event.scale - Pt, de = 0;
          yt = new Date(
            Me.getTime() - Kt / 2 + de
          ), Mt = new Date(
            Ie.getTime() + Kt / 2 + de
          ), yt < ft && (yt = new Date(ft.getTime())), Mt > ge && (Mt = new Date(ge.getTime())), It.extent([yt, Mt]), oe(), Ut(), it();
        }).on("zoomstart", function() {
          Me = new Date(yt.getTime()), Ie = new Date(Mt.getTime());
        }), bt.call(pe);
      }
      function H() {
        Ut(), it();
      }
      return {
        // Vue-idiomatic mount: D3Chart passes the container element (or an object
        // { focus, context }). Classic pages keep calling init() with globals.
        mount(B, pt = null, jt = null) {
          var se, Ce;
          const te = jt || pt;
          if (B && (B.nodeType === 1 ? (ce = ((se = B.querySelector) == null ? void 0 : se.call(B, "[data-d3-focus],#focusgraph")) || B, be = ((Ce = B.querySelector) == null ? void 0 : Ce.call(B, "[data-d3-context],#contextgraph")) || B, ce === be && B.childElementCount > 1 && (ce = B.children[0], be = B.children[1] || B)) : typeof B == "object" && (B.focus && (ce = B.focus), B.context && (be = B.context), B.focusEl && (ce = B.focusEl), B.contextEl && (be = B.contextEl))), te && typeof te == "object" && (te.focus && (ce = te.focus), te.context && (be = te.context), te.events)) {
            this.setEvents(te.events);
            return;
          }
          if (pt && pt.events) {
            this.setEvents(pt.events);
            return;
          }
          H();
        },
        update(B) {
          B && B.events ? this.setEvents(B.events) : H();
        },
        init(B, pt, jt) {
          ae = B || [], ft = pt, ge = jt, yt = new Date(ft.getTime()), Mt = new Date((ft.getTime() + ge.getTime()) / 2), Xt = 0, we = 0, Et = null, ue = null, re(), H(), oe(), Te = () => H();
          try {
            typeof window < "u" && window.jQuery ? window.jQuery(window).resize(Te) : typeof window < "u" && window.addEventListener("resize", Te);
          } catch {
          }
        },
        drawFocus: it,
        /** Replace the timeline after the data changed, keeping the view range. */
        setEvents(B) {
          ae = B || [], Xt = 0, we = 0, Et = null, ue = null, re(), H();
        },
        destroy(B = null) {
          if (Te) {
            try {
              typeof window < "u" && window.jQuery ? window.jQuery(window).off("resize", Te) : window.removeEventListener("resize", Te);
            } catch {
            }
            Te = null;
          }
          try {
            wi(B || ce), wi(B || be), B || (wi(
              typeof document < "u" ? document.getElementById("focusgraph") : null
            ), wi(
              typeof document < "u" ? document.getElementById("contextgraph") : null
            ));
          } catch {
          }
          ce = null, be = null;
        }
      };
    }
    const i = e, s = Uo(), c = ye(null), h = ye(null), m = ye(null), y = zt(
      () => !!(i.meta.permissions && i.meta.permissions.hasaddperm)
    ), v = [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday"
    ], k = ye(v.map(() => !0)), C = ye(""), N = ye(""), E = ye(""), L = ye("00:00:00"), W = ye("23:59:59");
    function R(wt, At) {
      if (!wt) return At;
      const Ht = new Date(typeof wt == "string" ? wt.replace(" ", "T") : wt);
      return isNaN(Ht.getTime()) ? At : Ht;
    }
    function j(wt) {
      const At = (Ht) => ("0" + Ht).slice(-2);
      return `${wt.getFullYear()}-${At(wt.getMonth() + 1)}-${At(wt.getDate())}T00:00`;
    }
    function D(wt, At) {
      C.value = j(wt), N.value = j(At);
    }
    function O() {
      return {
        events: (i.meta.extra || {}).events || [],
        horizonStart: R(i.meta.report_startdate, /* @__PURE__ */ new Date()),
        horizonEnd: R(i.meta.report_enddate, /* @__PURE__ */ new Date())
      };
    }
    const { renderer: Z, mount: Q } = $0({
      el: c,
      autoResize: !1,
      enabled: !1,
      factory: ({ d3: wt, graph: At }) => n({
        t: ie,
        onViewChange: D,
        d3: wt,
        graph: At
      }),
      mountArgs: () => ({
        focus: h.value,
        context: m.value
      }),
      prepare: (wt) => {
        const At = O();
        wt.init(At.events, At.horizonStart, At.horizonEnd);
      }
    });
    function ut() {
      Q();
    }
    function mt() {
      var wt;
      (wt = Z.value) == null || wt.drawFocus();
    }
    async function J() {
      try {
        const wt = s.prefix || "", At = wt && i.origin.startsWith(wt) ? i.origin.slice(wt.length) : i.origin, Ht = await Cd(`${At}?format=events`, {}, s);
        Z.value && Ht && Ht.events && Z.value.setEvents(Ht.events);
      } catch (wt) {
        console.error("Failed to refresh calendar events", wt);
      }
      window.jQuery && window.jQuery("#grid").trigger("reloadGrid");
    }
    async function Rt() {
      if (!Z.value) return;
      const wt = i.meta.extra || {}, At = [
        {
          calendar: wt.calendar,
          startdate: C.value,
          enddate: N.value,
          value: E.value,
          priority: wt.minpriority,
          monday: k.value[0],
          tuesday: k.value[1],
          wednesday: k.value[2],
          thursday: k.value[3],
          friday: k.value[4],
          saturday: k.value[5],
          sunday: k.value[6],
          starttime: L.value,
          endtime: W.value
        }
      ];
      try {
        await Cd(
          "/api/input/calendarbucket/",
          {
            method: "POST",
            body: JSON.stringify(At),
            headers: { "Content-Type": "application/json" }
          },
          s
        ), await J();
      } catch (Ht) {
        console.error("Failed to add calendar bucket", Ht);
      }
    }
    return (wt, At) => (T(), zn(w(Wp), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "post-title": w(ie)("detail"),
      "help-url": "user-interface/plan-analysis/calendar-detail.html",
      "save-callback": J,
      onGridReady: ut,
      onRowSelected: mt
    }, {
      "before-table": rn(() => [
        g("div", {
          ref_key: "chartHostEl",
          ref: c
        }, [
          g("div", rD, [
            g("div", {
              ref_key: "focusGraphEl",
              ref: h,
              "data-d3-focus": "",
              id: "focusgraph",
              style: { clear: "both", height: "210px", padding: "10px" }
            }, null, 512)
          ]),
          g("div", oD, [
            g("div", {
              ref_key: "contextGraphEl",
              ref: m,
              "data-d3-context": "",
              id: "contextgraph",
              style: { clear: "both", height: "50px", padding: "10px" }
            }, null, 512)
          ])
        ], 512),
        y.value ? (T(), A("form", aD, [
          g("div", iD, [
            g("div", sD, [
              g("div", lD, [
                g("button", {
                  type: "button",
                  class: "btn btn-primary d-block",
                  id: "add_button",
                  disabled: !E.value,
                  onClick: Rt
                }, U(w(Ye)(w(ie)("Add"))), 9, uD)
              ]),
              g("div", cD, [
                Oe(g("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_start_date",
                  "onUpdate:modelValue": At[0] || (At[0] = (Ht) => C.value = Ht)
                }, null, 512), [
                  [nr, C.value]
                ]),
                g("div", dD, U(w(Ye)(w(ie)("start date"))), 1)
              ]),
              g("div", pD, [
                Oe(g("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_end_date",
                  "onUpdate:modelValue": At[1] || (At[1] = (Ht) => N.value = Ht)
                }, null, 512), [
                  [nr, N.value]
                ]),
                g("div", fD, U(w(Ye)(w(ie)("end date"))), 1)
              ]),
              g("div", hD, [
                Oe(g("input", {
                  type: "number",
                  style: { width: "6em" },
                  class: "form-control d-inline",
                  id: "add_value",
                  "onUpdate:modelValue": At[2] || (At[2] = (Ht) => E.value = Ht)
                }, null, 512), [
                  [nr, E.value]
                ]),
                g("div", mD, U(w(Ye)(w(ie)("value"))), 1)
              ])
            ]),
            g("div", gD, [
              (T(), A(he, null, De(v, (Ht, Qt) => g("div", {
                key: Ht,
                class: "d-inline-block",
                style: { "text-align": "center" }
              }, [
                Oe(g("input", {
                  class: "form-check-input",
                  type: "checkbox",
                  id: "add_" + Ht,
                  "onUpdate:modelValue": (ae) => k.value[Qt] = ae
                }, null, 8, bD), [
                  [M0, k.value[Qt]]
                ]),
                g("div", yD, "  " + U(w(Ye)(w(ie)(Ht))) + "  ", 1)
              ])), 64))
            ]),
            g("div", _D, [
              g("div", vD, [
                Oe(g("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_start_time",
                  "onUpdate:modelValue": At[3] || (At[3] = (Ht) => L.value = Ht)
                }, null, 512), [
                  [nr, L.value]
                ]),
                g("div", wD, U(w(Ye)(w(ie)("start time"))), 1)
              ]),
              g("div", xD, [
                Oe(g("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_end_time",
                  "onUpdate:modelValue": At[4] || (At[4] = (Ht) => W.value = Ht)
                }, null, 512), [
                  [nr, W.value]
                ]),
                g("div", kD, U(w(Ye)(w(ie)("end time"))), 1)
              ])
            ])
          ])
        ])) : ct("", !0)
      ]),
      _: 1
    }, 8, ["meta", "origin", "search", "post-title"]));
  }
}, SD = {
  key: 0,
  class: "text-center mt-5"
}, CD = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, OD = {
  __name: "CalendarDetailReportView",
  setup(e) {
    const { meta: n, loading: i, error: s, isNotFound: c, reload: h, origin: m, search: y } = Xl(["calendardetail"]);
    return (v, k) => (T(), A("div", null, [
      w(i) ? (T(), A("div", SD, [...k[1] || (k[1] = [
        g("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : w(c) ? (T(), zn(w(Ql), { key: 1 })) : w(s) ? (T(), A("div", CD, [
        Vt(U(w(ie)("Failed to load this report.")) + " ", 1),
        g("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: k[0] || (k[0] = Ee((...C) => w(h) && w(h)(...C), ["prevent"]))
        }, U(w(ie)("Retry")), 1)
      ])) : w(n) ? (T(), zn(ED, {
        key: 3,
        meta: w(n),
        origin: w(m),
        search: w(y)
      }, null, 8, ["meta", "origin", "search"])) : ct("", !0)
    ]));
  }
}, DD = { style: { "text-align": "center" } }, Cl = 150, MD = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const n = ye(null);
    function i() {
      return typeof window > "u" ? 345 : Math.max(Cl, Math.min(345, window.innerHeight - 340));
    }
    function s() {
      return typeof window > "u" ? 1 / 0 : Math.max(Cl, window.innerHeight - 150);
    }
    const c = ye(i());
    let h = !1, m = 0, y = 0;
    function v(E) {
      h = !0, m = E.clientY, y = c.value;
      try {
        E.target.setPointerCapture(E.pointerId);
      } catch {
      }
      E.preventDefault();
    }
    function k(E) {
      if (!h) return;
      const L = y + (E.clientY - m);
      c.value = Math.max(Cl, Math.min(s(), L));
    }
    function C() {
      h = !1;
    }
    function N() {
      c.value > s() && (c.value = s());
    }
    return _o(() => {
      window.addEventListener("pointermove", k), window.addEventListener("pointerup", C), window.addEventListener("resize", N);
    }), Wi(() => {
      window.removeEventListener("pointermove", k), window.removeEventListener("pointerup", C), window.removeEventListener("resize", N);
    }), (E, L) => (T(), zn(w(Wp), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "help-url": "user-interface/plan-analysis/supply-path-where-used.html"
    }, {
      "before-table": rn(() => [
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
        g("div", DD, [
          g("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: v
          }, null, 32)
        ]),
        L[0] || (L[0] = g("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
};
function RD(e) {
  const n = e || (typeof document < "u" ? document : null);
  if (!(!n || typeof n.querySelectorAll != "function"))
    try {
      n.querySelectorAll("svg").forEach((i) => i.remove());
    } catch {
    }
}
const TD = {
  key: 0,
  class: "text-center mt-5"
}, PD = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, LD = {
  __name: "PathReportView",
  setup(e) {
    function n({
      prefix: k = "",
      t: C = (E) => E,
      d3: N = null
    } = {}) {
      let E = [], L = [], W = {}, R = {}, j = {}, D = {}, O = 0, Z = 0, Q = 150, ut = null, mt = null, J = null, Rt = null, wt = null, At = null, Ht = null, Qt = null, ae = { translate: [0, 0], scale: 1 }, ft = null, ge = null, yt = null, Mt = null, Xt = !1;
      const we = {}, Et = {}, ue = {};
      let It = null;
      function pe() {
        if (typeof document > "u" || document.getElementById("frepple-path-styles")) return;
        const X = document.createElement("style");
        X.id = "frepple-path-styles", X.textContent = `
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
`, document.head.appendChild(X);
      }
      const Me = () => {
        var X, at;
        if (It) {
          if ((X = It.matches) != null && X.call(It, "#svggraph,[data-d3-single]")) return It;
          const tt = (at = It.querySelector) == null ? void 0 : at.call(It, "#svggraph,[data-d3-path]");
          return tt || It;
        }
        return typeof document < "u" ? document.getElementById("svggraph") : null;
      };
      function Ie(X) {
        return X && [
          "operation",
          "operation_alternate",
          "routing",
          "split",
          "alternate",
          "itemsupplier",
          "itemdistribution",
          "itemdistribution_alternate"
        ].includes(X.type);
      }
      function Te(X) {
        switch (X) {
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
      function ce(X) {
        if (X === void 0 || X === "") return "";
        let at = "";
        for (const tt in X) {
          const et = Array.isArray(X[tt]) ? X[tt][0] : X[tt];
          at += et + `<a href="${k}/detail/input/resource/` + window.admin_escape(String(et)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
        }
        return at;
      }
      function be(X) {
        return X.type === "resource" ? "resource" : X.type === "buffer" ? "buffer" : "operation";
      }
      function Le() {
        return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
      }
      function _t(X) {
        if (!X || !X.operation || typeof document > "u")
          return "";
        const at = document.createElement("div");
        return at.innerHTML = X.operation, (at.textContent || "").trim();
      }
      function q() {
        const X = typeof window < "u" ? window.jQuery : null;
        if (!X) return { jq: null, grid: null, ids: [] };
        const at = X("#grid");
        if (!at.length) return { jq: X, grid: null, ids: [] };
        try {
          return { jq: X, grid: at, ids: at.jqGrid("getDataIDs") || [] };
        } catch {
          return { jq: X, grid: null, ids: [] };
        }
      }
      function K() {
        const X = typeof window < "u" ? window.jQuery : null;
        X && X("#grid").find(".table-success").removeClass("table-success");
      }
      function dt(X) {
        const { jq: at, grid: tt, ids: et } = q();
        if (!at || !tt) return;
        let Bt = null;
        for (const mn of et) {
          const Ue = _t(tt.jqGrid("getRowData", mn));
          if (Ue && X.indexOf(Ue) >= 0) {
            const cn = tt.find("#" + at.escapeSelector(String(mn)));
            cn.addClass("table-success"), Bt || (Bt = cn);
          }
        }
        if (!Bt) return;
        const Wt = Bt.closest(".ui-jqgrid-bdiv");
        if (!Wt.length) return;
        const Jt = Bt[0].offsetTop, me = Wt.scrollTop(), Pe = Wt.height(), nn = Bt.outerHeight();
        (Jt < me || Jt + nn > me + Pe) && Wt.stop().animate({ scrollTop: Jt - Pe / 2 + nn / 2 }, 200);
      }
      function Ft(X) {
        const at = Le();
        at && (at.textContent = X.tooltip ? X.tooltip.join(`
`) : X.name, at.style.display = "block"), dt(X.operationNames || [X.name]);
      }
      function re() {
        const X = Le(), at = typeof window < "u" ? window.jQuery : null, tt = N.event;
        if (!X || !at || !tt) return;
        const et = at(X).outerWidth(), Bt = at(X).outerHeight();
        let Wt = tt.clientX + 10, Jt = tt.clientY - 32;
        Wt + et > window.innerWidth && (Wt = tt.clientX - et - 10), Jt + Bt > window.innerHeight && (Jt = tt.clientY - Bt - 8), Jt < 0 && (Jt = tt.clientY + 16), X.style.left = Wt + "px", X.style.top = Jt + "px";
      }
      function oe() {
        const X = Le();
        X && (X.style.display = "none"), K();
      }
      function Ut(X) {
        if (!ut || !Ht) return;
        const at = ut.attr("viewBox");
        if (!at) return;
        const [tt, et, Bt, Wt] = at.split(/[\s,]+/).map(Number), Jt = ae.scale || 1, [me, Pe] = ae.translate || [0, 0], nn = X.x * Jt + me, mn = X.y * Jt + Pe, Ue = 60;
        if (nn > tt + Ue && nn < tt + Bt - Ue && mn > et + Ue && mn < et + Wt - Ue)
          return;
        const cn = tt + Bt / 2 - X.x * Jt, Dn = et + Wt / 2 - X.y * Jt;
        Ht.translate([cn, Dn]), ae = { translate: [cn, Dn], scale: Jt };
        const Gr = "translate(" + cn + "," + Dn + ") scale(" + Jt + ")";
        for (const Kr of [mt, Qt])
          Kr && Kr.transition().duration(300).attr("transform", Gr);
      }
      function it(X, at) {
        J && J.each(function(tt) {
          if (!tt || !(tt.id === X.id || tt.operationNames && tt.operationNames.indexOf(at) >= 0)) return;
          const Bt = N.select(this);
          this.style.setProperty(
            "--node-translate",
            Bt.attr("transform") || "translate(0,0)"
          ), Bt.classed("path-node-highlight", !0);
        });
      }
      function H() {
        J && N.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
      }
      function B(X) {
        const at = typeof window < "u" ? window.jQuery : null;
        if (!at) return;
        const tt = at("#grid").jqGrid("getRowData", at(X).attr("id")), et = _t(tt);
        if (!et || !(et in W)) return;
        const Bt = E[W[et]];
        Bt && (Ut(Bt), it(Bt, et));
      }
      function pt(X) {
        const at = X.currentTarget;
        yt && clearTimeout(yt), Mt = at, yt = setTimeout(() => {
          yt = null, Mt === at && B(at);
        }, 1e3);
      }
      function jt() {
        yt && (clearTimeout(yt), yt = null), Mt = null, H();
      }
      function te() {
        const X = typeof window < "u" ? window.jQuery : null;
        !X || Xt || (X(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", pt), X(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", jt), Xt = !0);
      }
      function se() {
        const X = typeof window < "u" ? window.jQuery : null;
        !X || !Xt || (X(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), X(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), Xt = !1);
      }
      function Ce() {
        const X = Me();
        if (!X) return null;
        const at = typeof getComputedStyle == "function" ? getComputedStyle(X) : null, tt = at ? (parseFloat(at.paddingLeft) || 0) + (parseFloat(at.paddingRight) || 0) : 0, et = at ? (parseFloat(at.paddingTop) || 0) + (parseFloat(at.paddingBottom) || 0) : 0;
        return {
          el: X,
          width: Math.max(200, (X.clientWidth || 800) - tt),
          height: Math.max(150, (X.clientHeight || 400) - et)
        };
      }
      function ve(X) {
        let at = X.halfW || 52, tt = X.halfH || 14;
        return (X.type === "routing" || X.type === "alternate" || X.type === "split") && X.numsuboperations > 0 && (X.type === "alternate" || X.type === "split" ? tt = 13 * (2 + X.numsuboperations) : tt = 13 * 1.4), [at, tt];
      }
      function bt() {
        if (!ut) return;
        const X = Ce();
        if (!X) return;
        let at = 1 / 0, tt = -1 / 0, et = 1 / 0, Bt = -1 / 0;
        for (const Ue of E) {
          if (!ue[Ue.id]) continue;
          const [cn, Dn] = ve(Ue);
          Ue.x - cn < at && (at = Ue.x - cn), Ue.x + cn > tt && (tt = Ue.x + cn), Ue.y - Dn < et && (et = Ue.y - Dn), Ue.y + Dn > Bt && (Bt = Ue.y + Dn);
        }
        if (!isFinite(at) || !isFinite(et)) return;
        et -= 50;
        const Wt = 40;
        let Jt = at - Wt, me = et - Wt, Pe = tt - at + 2 * Wt, nn = Bt - et + 2 * Wt;
        const mn = X.width / X.height;
        if (Pe / nn < mn) {
          const Ue = nn * mn;
          Jt -= (Ue - Pe) / 2, Pe = Ue;
        } else {
          const Ue = Pe / mn;
          me -= (Ue - nn) / 2, nn = Ue;
        }
        ut.attr("width", X.width).attr("height", X.height).attr("viewBox", Jt + " " + me + " " + Pe + " " + nn), X.el.scrollTop = 0, X.el.scrollLeft = 0;
      }
      function Ot() {
        if (!ut) return;
        const X = Ce();
        X && (ut.attr("width", X.width), bt());
      }
      function xe() {
        if (ge && (clearTimeout(ge), ge = null), !!ft) {
          try {
            ft.disconnect();
          } catch {
          }
          ft = null;
        }
      }
      function ke() {
        xe();
        const X = Me();
        !X || typeof ResizeObserver > "u" || (ft = new ResizeObserver(() => {
          ge && clearTimeout(ge), ge = setTimeout(() => {
            ge = null, Ot();
          }, 120);
        }), ft.observe(X));
      }
      function Ae(X, at) {
        const tt = {}, et = [X];
        for (tt[X] = !0; et.length; ) {
          const Bt = et.pop();
          for (const Wt of L) {
            const Jt = Wt.source.id, me = Wt.target.id;
            let Pe = -1;
            at ? me === Bt && (Pe = Jt) : Jt === Bt && (Pe = me), Pe >= 0 && !tt[Pe] && (tt[Pe] = !0, et.push(Pe));
          }
        }
        return tt;
      }
      function Fe(X) {
        const at = {};
        for (const tt of E) tt.level === X && (at[tt.id] = !0);
        return at;
      }
      function on(X, at) {
        let tt = !0;
        for (; tt; ) {
          tt = !1;
          for (const et of E) {
            if (!X[et.id] || et.parent < 0) continue;
            const Bt = E[et.parent];
            if (!(!Bt || Bt.type !== "routing")) {
              X[Bt.id] || (X[Bt.id] = !0, tt = !0);
              for (const Wt of E)
                if (Wt.parent === Bt.id) {
                  X[Wt.id] || (X[Wt.id] = !0, tt = !0);
                  const Jt = Ae(Wt.id, at);
                  for (const me in Jt)
                    X[me] || (X[me] = !0, tt = !0);
                }
            }
          }
        }
        return X;
      }
      function Hn(X, at) {
        let tt = !0;
        for (; tt; ) {
          tt = !1;
          for (const et of E) {
            if (!X[et.id] || et.parent < 0) continue;
            const Bt = E[et.parent];
            if (!Bt || Bt.type !== "routing") continue;
            const Wt = Ae(et.id, !0);
            for (const Jt in Wt) {
              const me = E[parseInt(Jt)];
              me && me.type === "buffer" && !at[Jt] && !X[Jt] && (X[Jt] = !0, tt = !0);
            }
          }
        }
        return X;
      }
      function Wn(X, at) {
        let tt = !0;
        for (; tt; ) {
          tt = !1;
          for (const et of E) {
            if (!X[et.id] || !Ie(et)) continue;
            const Bt = Ae(et.id, !0);
            for (const Wt in Bt)
              !at[Wt] && !X[Wt] && (X[Wt] = !0, tt = !0);
          }
        }
        return X;
      }
      function Jn(X, at) {
        for (const tt of E) {
          if (tt.type !== "resource" || at && at[tt.id]) continue;
          let et = !0, Bt = !1;
          for (const Wt of L)
            if (Wt.type === "load" && Wt.target.id === tt.id && (Bt = !0, !X[Wt.source.id])) {
              et = !1;
              break;
            }
          Bt && et && (X[tt.id] = !0);
        }
        return X;
      }
      function xn(X, at) {
        let tt = !0;
        for (; tt; ) {
          tt = !1;
          for (const et of E) {
            if (X[et.id] || at && at[et.id] || !Ie(et)) continue;
            let Bt = !1, Wt = !0;
            for (const Jt of L) {
              if (Jt.type !== "flow") continue;
              let me = null;
              if (Jt.source.id === et.id && Jt.target.type === "buffer" ? me = Jt.target : Jt.target.id === et.id && Jt.source.type === "buffer" && (me = Jt.source), !!me && (Bt = !0, !X[me.id])) {
                Wt = !1;
                break;
              }
            }
            Bt && Wt && (X[et.id] = !0, tt = !0);
          }
        }
        return X;
      }
      function On(X, at) {
        for (const tt of E) {
          if (tt.type !== "buffer" || at[tt.id]) continue;
          let et = !1, Bt = !0;
          for (const Wt of L)
            if (Wt.type === "flow" && Wt.target.id === tt.id && Ie(Wt.source) && (et = !0, !X[Wt.source.id])) {
              Bt = !1;
              break;
            }
          et && Bt && (X[tt.id] = !0);
        }
        return X;
      }
      function Pt() {
        for (const et of E) ue[et.id] = !0;
        const X = {};
        let at = null, tt = null;
        for (const et in we)
          we[et] && (at === null || parseFloat(et) < at) && (at = parseFloat(et));
        for (const et in Et)
          Et[et] && (tt === null || parseFloat(et) > tt) && (tt = parseFloat(et));
        if (at !== null) {
          let et = {};
          const Bt = Fe(at);
          for (const Wt in Bt) X[Wt] = !0;
          for (const Wt in Bt) {
            const Jt = Ae(parseInt(Wt), !0);
            for (const me in Jt)
              Bt[me] || (et[me] = !0);
          }
          et = on(et, !0), et = On(
            et,
            X
          ), et = xn(
            et,
            X
          ), et = Jn(
            et,
            X
          );
          for (const Wt in et)
            X[Wt] || (ue[Wt] = !1);
        }
        if (tt !== null) {
          let et = {};
          const Bt = Fe(tt), Wt = {};
          for (const Jt in Bt) {
            X[Jt] = !0;
            const me = Ae(parseInt(Jt), !0);
            for (const Pe in me) Wt[Pe] = !0;
          }
          for (const Jt in Bt) {
            const me = Ae(parseInt(Jt), !1);
            for (const Pe in me)
              Bt[Pe] || (et[Pe] = !0);
          }
          et = on(
            et,
            !1
          ), et = Wn(
            et,
            Wt
          ), et = Hn(
            et,
            Wt
          ), et = On(
            et,
            X
          ), et = xn(
            et,
            X
          ), et = Jn(
            et,
            X
          );
          for (const Jt in et)
            X[Jt] || (ue[Jt] = !1);
        }
        J && J.style("display", (et) => ue[et.id] ? null : "none"), Rt && Rt.style(
          "display",
          (et) => ue[et.source.id] && ue[et.target.id] ? null : "none"
        ), wt && (wt.style("display", (et) => {
          for (const Bt in we)
            if (we[Bt] && et.level > parseFloat(Bt))
              return "none";
          for (const Bt in Et)
            if (Et[Bt] && et.level < parseFloat(Bt))
              return "none";
          return null;
        }), wt.selectAll("line.level-upstream-vertical").style(
          "display",
          (et) => et.show_upstream && !we[et.level] ? null : "none"
        ), wt.selectAll("line.level-downstream-vertical").style(
          "display",
          (et) => et.show_downstream && !Et[et.level] ? null : "none"
        )), vt();
      }
      function Kt(X, at) {
        const tt = at === "upstream" ? we : Et;
        if (tt[X]) delete tt[X];
        else {
          for (const et in tt) tt[et] && delete tt[et];
          tt[X] = !0;
        }
        Pt();
      }
      function de(X, at) {
        N.event.stopPropagation(), Kt(X.level, at);
      }
      function un(X) {
        if (X.parent >= 0 && X.suboperindex >= 0) {
          const at = E[X.parent], tt = at && at.halfW ? 2 * at.halfW : 105, et = at && at.numsuboperations > 0 ? at.numsuboperations : 1, Bt = 8, Wt = 4, Jt = (tt - 2 * Bt) / et;
          X._subopW = Jt - 2 * Wt;
        }
        return "translate(" + X.x + " " + X.y + ")";
      }
      function hn(X) {
        const at = 2 * X.alpha / 10;
        J.attr("transform", (tt) => {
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
          ].includes(tt.type))
            if (tt.parent >= 0)
              if (tt.suboperindex < 0)
                tt.x = E[tt.parent].x, tt.y = E[tt.parent].y + (tt.suboperindex + E[tt.parent].numsuboperations + 1) * 30 - 5;
              else {
                const et = E[tt.parent], Bt = et && et.halfW ? 2 * et.halfW : 105, Wt = Bt / 2, Jt = 8;
                tt.y = E[tt.parent].y, tt.x = E[tt.parent].x - Wt + Jt + (tt.suboperindex - 0.5) * (Bt - 2 * Jt) / E[tt.parent].numsuboperations;
              }
            else
              tt.x = Q * (0.5 + Z - tt.level), tt.type !== "buffer" && (tt.y += (1e3 - tt.y) * at);
          else tt.parent < 0 && (tt.type !== "resource" && (tt.x = Q * (0.5 + Z - tt.level)), tt.y += (1e3 - tt.y) * at);
          return un(tt);
        }), Lt();
      }
      function Lt() {
        Rt && Rt.attr("d", function(X) {
          const at = X.source, tt = X.target, et = (at.x + tt.x) / 2;
          return `M${at.x},${at.y} C${et},${at.y} ${et},${tt.y} ${tt.x},${tt.y}`;
        });
      }
      function vt() {
        if (!wt) return;
        let X = 1 / 0;
        for (const tt of E) {
          let et = tt.y;
          tt.type === "resource" ? et = tt.y - (tt.halfH || 14) : (tt.type === "routing" || tt.type === "alternate" || tt.type === "split") && tt.numsuboperations && (et = tt.type === "routing" ? tt.y - 40 : tt.y - 13), et < X && (X = et);
        }
        isFinite(X) || (X = 60);
        const at = X - 40;
        wt.attr(
          "transform",
          (tt) => "translate(" + tt.x + " " + at + ")"
        );
      }
      function xt(X) {
        const at = N, tt = Me();
        if (!at || !tt) return;
        E = [], L = [], W = {}, R = {}, j = {}, D = {}, O = 0, Z = 0;
        for (const Nt in we) delete we[Nt];
        for (const Nt in Et) delete Et[Nt];
        const et = X && X.rows || [];
        let Bt = -1;
        const Wt = {};
        for (const Nt of et) {
          const Re = Nt.operation || Nt.item || Nt.id;
          if (!Re || Re in W && Nt.type !== "purchase") continue;
          const Ke = parseInt(Nt.realdepth) || 0;
          D[Ke] = !0, Ke < O && (O = Ke), Ke > Z && (Z = Ke);
          let sr = -1;
          Nt.parentoper != null && Nt.parentoper in W && (sr = W[Nt.parentoper]);
          let Mn = "operation";
          (Nt.alternate === "true" || Nt.alternate === !0) && (Mn = "operation_alternate"), ["alternate", "routing", "split"].includes(Nt.type) ? Mn = Nt.type : Nt.type === "purchase" ? Mn = "itemsupplier" : Nt.type === "distribution" && (Mn = Nt.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
          const $n = Nt.numsuboperations != null ? Math.abs(parseInt(Nt.numsuboperations)) : 0;
          let an = -1;
          if (Mn === "itemsupplier" && Array.isArray(Nt.buffers)) {
            const Be = Nt.buffers.map((qe) => qe[0]).sort().join("|");
            Be && Be in Wt && (an = Wt[Be]);
          }
          if (an < 0)
            Bt += 1, an = E.push({
              id: Bt,
              level: Ke,
              name: Re,
              operationNames: [Re],
              item: Nt.item || Re,
              tooltip: Nt.type === "purchase" ? [
                Re.replace(" from ", ` from:
`) + " (" + (Nt.priority || 1) + ")"
              ] : [Re],
              weight: 1,
              type: Mn,
              parent: sr,
              suboperindex: Nt.suboperation != null ? parseInt(Nt.suboperation) : 0,
              numsuboperations: $n,
              halfW: 52,
              halfH: 13,
              y: 1e3 + Bt,
              charge: sr > -1 ? 0 : -200
            }) - 1;
          else if (Mn === "itemsupplier") {
            const Be = Re.split(" from "), qe = (Be.length > 1 ? Be[1] : Re) + " (" + (Nt.priority || 1) + ")", Yn = E[an];
            Yn.tooltip.indexOf(qe) < 0 && Yn.tooltip.push(qe), Yn.operationNames.indexOf(Re) < 0 && Yn.operationNames.push(Re);
          }
          if (W[Re] = E[an].id, Array.isArray(Nt.blockedby))
            for (const Be of Nt.blockedby)
              Be && Be[0] in W && L.push({
                source: E[W[Be[0]]],
                target: E[an],
                type: "depends"
              });
          if (Array.isArray(Nt.blocking))
            for (const Be of Nt.blocking)
              Be && Be[0] in W && L.push({
                source: E[an],
                target: E[W[Be[0]]],
                type: "depends"
              });
          if (Array.isArray(Nt.resources))
            for (const Be of Nt.resources) {
              const qe = Be && Be[0];
              qe && (qe in R || (Bt += 1, R[qe] = E.push({
                id: Bt,
                level: Ke,
                name: qe,
                weight: 1,
                type: "resource",
                parent: -1,
                suboperindex: 0,
                numsuboperations: 0,
                halfW: 34,
                halfH: 14,
                y: 900 + Bt,
                charge: -200
              }) - 1), L.push({
                source: E[an],
                target: E[R[qe]],
                type: "load"
              }));
            }
          if (Array.isArray(Nt.buffers))
            for (const Be of Nt.buffers) {
              const qe = Be && Be[0];
              if (!qe) continue;
              const Yn = Be[1] > 0, Go = Be[2] === "infinite", fr = Yn ? Ke - 0.5 : Ke + 0.5;
              if (fr < O && (O = fr), fr > Z && (Z = fr), qe in j) {
                const vo = E[j[qe]];
                vo.level < fr && (vo.level = fr), Go && (vo.infinite = !0), Yn ? L.push({
                  source: E[an],
                  target: E[j[qe]],
                  type: "flow"
                }) : L.push({
                  source: E[j[qe]],
                  target: E[an],
                  type: "flow"
                });
              } else
                Bt += 1, j[qe] = E.push({
                  id: Bt,
                  level: fr,
                  name: qe,
                  weight: 1,
                  type: "buffer",
                  infinite: Go,
                  parent: -1,
                  suboperindex: 0,
                  numsuboperations: 0,
                  halfW: 30,
                  halfH: 10,
                  y: 1050,
                  charge: -200
                }) - 1, Yn ? L.push({
                  source: E[an],
                  target: E[j[qe]],
                  type: "flow"
                }) : L.push({
                  source: E[j[qe]],
                  target: E[an],
                  type: "flow"
                });
            }
        }
        if (!E.length) return;
        let Jt = !0, me = 50;
        for (; Jt && me-- > 0; ) {
          Jt = !1;
          for (const Nt of L) {
            if (Nt.type !== "flow" && Nt.type !== "depends") continue;
            const Re = Nt.source, Ke = Nt.target;
            if (Nt.type === "depends" && Re.parent >= 0 && Re.parent === Ke.parent)
              continue;
            let sr = Re.level;
            Re.parent >= 0 && E[Re.parent] && (sr = Math.max(sr, E[Re.parent].level));
            let Mn = Ke.level;
            if (Ke.parent >= 0 && E[Ke.parent] && (Mn = Math.max(Mn, E[Ke.parent].level)), sr > Mn) continue;
            const $n = Re.type === "buffer" || Ke.type === "buffer" ? 0.5 : 1, an = Mn + $n;
            let Be = Re;
            Re.parent >= 0 && E[Re.parent] && (Be = E[Re.parent]), Be.level < an && (Be.level = an, an > Z && (Z = an), Jt = !0);
          }
        }
        const Pe = {};
        for (const Nt of E) Pe[Nt.level] = !0;
        const nn = Object.keys(Pe).map(parseFloat).sort((Nt, Re) => Nt - Re), mn = {};
        for (let Nt = 0; Nt < nn.length; Nt++)
          mn[nn[Nt]] = Nt * 0.5;
        for (const Nt of E) Nt.level = mn[Nt.level];
        const Ue = {};
        for (const Nt in D) {
          const Re = parseFloat(Nt);
          mn[Re] !== void 0 && (Ue[mn[Re]] = !0);
        }
        D = Ue, O = nn.length > 0 ? 0 : O, Z = nn.length > 0 ? (nn.length - 1) * 0.5 : Z, tt.innerHTML = "", pe();
        const cn = Ce(), Dn = cn ? cn.width : tt.clientWidth || 800, Gr = 2e3;
        Q = Dn / (Z - O + 1), Q < 500 && (Q = 500);
        for (const Nt of E) Nt.x = Q * (0.5 + Z - Nt.level);
        At = at.layout.force().charge((Nt) => Nt.charge || -200).linkDistance(70).size([Dn, Gr]).nodes(E).links(L).start(), ut = at.select(tt).append("svg").attr("width", Dn).attr("height", Gr).attr("preserveAspectRatio", "xMinYMin meet"), mt = ut.append("g");
        const Kr = ut.append("defs"), Xr = (Nt, Re) => {
          Kr.append("marker").attr("id", Nt).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", Re);
        };
        Xr("path-arrow", "#475569"), Xr("path-arrow-load", "#94a3b8"), Rt = mt.selectAll("path.graphlink").data(L).enter().append("path").attr("class", (Nt) => "graphlink " + Nt.type).attr("fill", "none").attr(
          "stroke",
          (Nt) => Nt.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
        ).attr("stroke-width", (Nt) => Nt.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (Nt) => Nt.type === "load" ? "5,4" : null).attr(
          "marker-end",
          (Nt) => Nt.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
        ), J = mt.selectAll("g.path-node").data(E).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(Nt) {
          at.event && at.event.defaultPrevented || (window.location.href = `${k}/detail/input/${be(Nt)}/${window.admin_escape(Nt.name)}/`);
        }).on("mouseover", function(Nt) {
          Ft(Nt);
        }).on("mousemove", function() {
          re();
        }).on("mouseout", function() {
          const Nt = N.event;
          Nt && Nt.relatedTarget && this.contains(Nt.relatedTarget) || oe();
        }).call(At.drag), J.filter((Nt) => Nt.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (Nt) => Te(Nt.type)), J.filter((Nt) => Nt.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (Nt) => Te(Nt.type)), J.filter((Nt) => Nt.type !== "resource" && Nt.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (Nt) => Te(Nt.type)), J.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text(
          (Nt) => Nt.name && Nt.name.length > 16 ? Nt.name.slice(0, 15) + "…" : Nt.name
        ), At.on("tick", hn), Yt(), Ht = at.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
          ae = {
            translate: [at.event.translate[0], at.event.translate[1]],
            scale: at.event.scale
          };
          const Nt = "translate(" + ae.translate + ") scale(" + ae.scale + ")";
          mt.attr("transform", Nt), Qt && Qt.attr("transform", Nt);
        }), ut.call(Ht).on("dblclick.zoom", null), Pt(), te(), ke(), bt();
      }
      function Yt(X) {
        const at = [];
        for (const et in D) at.push(parseFloat(et));
        at.sort((et, Bt) => et - Bt);
        const tt = [];
        for (let et = 0; et < at.length; et++)
          tt.push({
            level: at[et],
            x: Q * (0.5 + Z - at[et]),
            y: 900,
            show_upstream: et < at.length - 1,
            show_downstream: et > 0
          });
        Qt = ut.append("svg:g"), wt = Qt.selectAll("g.level-control").data(tt).enter().append("svg:g").attr("class", "level-control").attr("transform", (et) => "translate(" + et.x + " " + et.y + ")"), wt.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (et) => et.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (et) => de(et, "upstream")).append("svg:title").text(C("Collapse/expand upstream")), wt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-horizontal"
        ).attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (et) => et.show_upstream ? null : "none").on("click", (et) => de(et, "upstream")), wt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-vertical"
        ).attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (et) => et.show_upstream ? null : "none").on("click", (et) => de(et, "upstream")), wt.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (et) => et.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (et) => de(et, "downstream")).append("svg:title").text(C("Collapse/expand downstream")), wt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-horizontal"
        ).attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (et) => et.show_downstream ? null : "none").on("click", (et) => de(et, "downstream")), wt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-vertical"
        ).attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (et) => et.show_downstream ? null : "none").on("click", (et) => de(et, "downstream")), vt();
      }
      return {
        id: "path",
        globals: { reslistfmt: ce },
        mount(X, at) {
          if (X && (It = X), at)
            try {
              xt(at);
            } catch (tt) {
              console.error("Failed to draw the supply path graph", tt);
            }
        },
        update(X) {
          if (X)
            try {
              xt(X);
            } catch (at) {
              console.error("Failed to draw the supply path graph", at);
            }
        },
        resize: Ot,
        destroy(X = null) {
          if (se(), xe(), yt && (clearTimeout(yt), yt = null), Mt = null, oe(), H(), At && At.stop(), ut)
            try {
              ut.remove();
            } catch {
            }
          try {
            RD(X || It);
          } catch {
          }
          J = null, Rt = null, wt = null, Qt = null, ut = null, mt = null, ae = { translate: [0, 0], scale: 1 }, (!X || X === It) && (It = null);
        }
      };
    }
    Kl(I0, n);
    const { meta: i, loading: s, error: c, isNotFound: h, reload: m, origin: y, search: v } = Xl(["path"]);
    return (k, C) => (T(), A("div", null, [
      w(s) ? (T(), A("div", TD, [...C[1] || (C[1] = [
        g("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : w(h) ? (T(), zn(w(Ql), { key: 1 })) : w(c) ? (T(), A("div", PD, [
        Vt(U(w(ie)("Failed to load this report.")) + " ", 1),
        g("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: C[0] || (C[0] = Ee((...N) => w(m) && w(m)(...N), ["prevent"]))
        }, U(w(ie)("Retry")), 1)
      ])) : w(i) ? (T(), zn(MD, {
        key: 3,
        meta: w(i),
        origin: w(y),
        search: w(v)
      }, null, 8, ["meta", "origin", "search"])) : ct("", !0)
    ]));
  }
};
function AD(e) {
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
function ND(e, n, i) {
  const s = parseFloat(i.plannedquantity);
  return (isNaN(s) || parseFloat(i.quantity) - s > 0) && i.status !== "closed" && i.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(e) + "</div>" : window.grid.formatNumber(e);
}
function $D(e, n, i) {
  const s = parseFloat(i.delay);
  return isNaN(s) || i.status === "closed" || i.status === "canceled" ? "" : s <= 0 ? 'style="background-color: #008000"' : s > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - s / 7) * 255) + ',0)"';
}
function ID() {
  return { globals: { delayfmt: AD, plannedquantitycellattr: ND } };
}
function FD() {
  return { globals: { enddatecellattr: $D } };
}
const qD = {
  role: "group",
  class: "btn-group btn-group-justified"
}, zD = ["href"], jD = ["href"], UD = {
  __name: "DemandListView",
  setup(e) {
    const i = Uo().prefix || "";
    return Kl(Yp, ID), (s, c) => (T(), zn(w(Jl), {
      title: w(ie)("sales orders"),
      "help-url": "modeling-wizard/master-data/sales-orders.html"
    }, {
      save_undo_buttons: rn((h) => [
        Ln(s.$slots, "save_undo_buttons", rr(or(h)))
      ]),
      toolicons: rn((h) => [
        Ln(s.$slots, "toolicons", rr(or(h)))
      ]),
      "toolicons-extra": rn((h) => [
        Ln(s.$slots, "toolicons-extra", rr(or(h)))
      ]),
      after_table: rn((h) => [
        Ln(s.$slots, "after_table", rr(or(h)))
      ]),
      "empty-message": rn(() => [
        g("h3", null, U(w(ie)("Define sales orders")), 1),
        c[2] || (c[2] = g("br", null, null, -1)),
        Vt(" " + U(w(ie)(
          "The sales orders table contains all the orders placed by your customers."
        )), 1),
        c[3] || (c[3] = g("br", null, null, -1)),
        c[4] || (c[4] = g("br", null, null, -1)),
        Vt(" " + U(w(ie)(
          'Orders in the status "open" are still be delivered and will be planned.'
        )), 1),
        c[5] || (c[5] = g("br", null, null, -1)),
        c[6] || (c[6] = g("br", null, null, -1)),
        Vt(" " + U(w(ie)(
          'Orders in the status "closed" represent the sales history, and are used to compute a statistical sales forecast for the future.'
        )), 1),
        c[7] || (c[7] = g("br", null, null, -1)),
        c[8] || (c[8] = g("br", null, null, -1)),
        c[9] || (c[9] = g("br", null, null, -1)),
        c[10] || (c[10] = g("br", null, null, -1)),
        g("div", qD, [
          g("a", {
            href: w(i) + "/data/input/demand/add/",
            class: "btn btn-primary"
          }, [
            Vt(U(w(ie)("Create a single sales order")), 1),
            c[0] || (c[0] = g("br", null, null, -1)),
            Vt(U(w(ie)("in a form")), 1)
          ], 8, zD),
          g("a", {
            href: w(i) + "/wizard/load/production/?currentstep=2",
            class: "btn btn-primary"
          }, [
            Vt(U(w(ie)("Wizard to upload sale orders")), 1),
            c[1] || (c[1] = g("br", null, null, -1)),
            Vt(U(w(ie)("from a spreadsheet")), 1)
          ], 8, jD)
        ]),
        c[11] || (c[11] = g("br", null, null, -1))
      ]),
      _: 3
    }, 8, ["title"]));
  }
}, BD = {
  __name: "DeliveryOrderListView",
  setup(e) {
    return Kl(Yp, FD), (n, i) => (T(), zn(w(Jl), { "help-url": "model-reference/delivery-orders.html" }, {
      save_undo_buttons: rn((s) => [
        Ln(n.$slots, "save_undo_buttons", rr(or(s)))
      ]),
      toolicons: rn((s) => [
        Ln(n.$slots, "toolicons", rr(or(s)))
      ]),
      "toolicons-extra": rn((s) => [
        Ln(n.$slots, "toolicons-extra", rr(or(s)))
      ]),
      after_table: rn((s) => [
        Ln(n.$slots, "after_table", rr(or(s)))
      ]),
      _: 3
    }));
  }
}, VD = {
  __name: "InputGridReportView",
  setup(e) {
    return (n, i) => (T(), zn(w(Jl), null, {
      save_undo_buttons: rn((s) => [
        Ln(n.$slots, "save_undo_buttons", rr(or(s)))
      ]),
      toolicons: rn((s) => [
        Ln(n.$slots, "toolicons", rr(or(s)))
      ]),
      "toolicons-extra": rn((s) => [
        Ln(n.$slots, "toolicons-extra", rr(or(s)))
      ]),
      after_table: rn((s) => [
        Ln(n.$slots, "after_table", rr(or(s)))
      ]),
      _: 3
    }));
  }
};
let jo = null, Gl = null;
function Dh(e) {
  const n = e instanceof HTMLElement ? e : document.getElementById("app");
  if (!n) throw new Error('operationplan widget host "#app" not found');
  if (jo && Gl === n) return jo;
  Mh();
  const i = R0(QE);
  return i.use(tS), i.use(P0()), i.directive("tooltip", aS), i.mount(n), jo = i, Gl = n, i;
}
function Mh() {
  if (jo) {
    try {
      jo.unmount();
    } catch {
    }
    jo = null, Gl = null;
  }
}
function HD(e) {
  const n = e && e.detail ? e.detail : {}, i = n.requestId, s = n.target;
  let c = !0, h = "";
  try {
    Dh(s);
  } catch (m) {
    c = !1, h = m && m.message || String(m);
  }
  document.dispatchEvent(
    new CustomEvent(kh, { detail: { requestId: i, ok: c, error: h } })
  );
}
function WD(e) {
  const i = (e && e.detail ? e.detail : {}).requestId;
  let s = !0;
  try {
    Mh();
  } catch {
    s = !1;
  }
  document.dispatchEvent(
    new CustomEvent(Sh, { detail: { requestId: i, ok: s } })
  );
}
document.addEventListener(xh, HD);
document.addEventListener(Eh, WD);
const Up = () => {
  try {
    Dh();
  } catch {
  }
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Up) : Up();
const rs = (e) => (n, i, s, c) => ({
  path: n,
  name: i,
  component: e,
  meta: { app: "input", reportKey: s, ...c || {} }
}), yn = rs(VD), YD = rs(UD), Ol = rs(BD), ze = (e, n, i) => ({
  path: e,
  name: n,
  component: nD,
  meta: { app: "input", reportKey: i }
}), Dr = rs(LD), GD = [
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
  Ol(
    "/data/input/deliveryorder/",
    "input-deliveryorder-list",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  YD(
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
  Ol(
    "/data/input/deliveryorder/item/:name(.+)/",
    "input-deliveryorder-item",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  Ol(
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
  ze(
    "/data/input/workorder/",
    "input-workorder-list",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  ze(
    "/data/input/workorder/item/:name(.+)/",
    "input-workorder-item",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  ze(
    "/data/input/workorder/location/:name(.+)/",
    "input-workorder-location",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  ze(
    "/data/input/workorder/operation/:name(.+)/",
    "input-workorder-operation",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  ze(
    "/data/input/workorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-workorder-consumed",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  ze(
    "/data/input/workorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-workorder-produced",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  ze(
    "/data/input/workorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/",
    "input-workorder-operationplanmaterial",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  // Purchase orders.
  ze(
    "/data/input/purchaseorder/",
    "input-purchaseorder-list",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  ze(
    "/data/input/purchaseorder/item/:name(.+)/",
    "input-purchaseorder-item",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  ze(
    "/data/input/purchaseorder/location/:name(.+)/",
    "input-purchaseorder-location",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  ze(
    "/data/input/purchaseorder/supplier/:name(.+)/",
    "input-purchaseorder-supplier",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  ze(
    "/data/input/purchaseorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-purchaseorder-produced",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  ze(
    "/data/input/purchaseorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/",
    "input-purchaseorder-operationplanmaterial",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  // Manufacturing orders.
  ze(
    "/data/input/manufacturingorder/",
    "input-manufacturingorder-list",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  ze(
    "/data/input/manufacturingorder/item/:name(.+)/",
    "input-manufacturingorder-item",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  ze(
    "/data/input/manufacturingorder/location/:name(.+)/",
    "input-manufacturingorder-location",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  ze(
    "/data/input/manufacturingorder/operation/:name(.+)/",
    "input-manufacturingorder-operation",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  ze(
    "/data/input/manufacturingorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-manufacturingorder-consumed",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  ze(
    "/data/input/manufacturingorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-manufacturingorder-produced",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  ze(
    "/data/input/manufacturingorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/",
    "input-manufacturingorder-operationplanmaterial",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  // Distribution orders.
  ze(
    "/data/input/distributionorder/",
    "input-distributionorder-list",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  ze(
    "/data/input/distributionorder/item/:name(.+)/",
    "input-distributionorder-item",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  ze(
    "/data/input/distributionorder/location/:name(.+)/in/",
    "input-distributionorder-location-in",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  ze(
    "/data/input/distributionorder/location/:name(.+)/out/",
    "input-distributionorder-location-out",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  ze(
    "/data/input/distributionorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-distributionorder-consumed",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  ze(
    "/data/input/distributionorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-distributionorder-produced",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  ze(
    "/data/input/distributionorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/",
    "input-distributionorder-operationplanmaterial",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  // Operationplan detail screens.
  ze(
    "/data/input/operationplanmaterial/",
    "input-operationplanmaterial-list",
    "freppledb.input.views.inventory.InventoryDetail"
  ),
  ze(
    "/data/input/operationplanmaterial/buffer/:name(.+)/",
    "input-operationplanmaterial-buffer",
    "freppledb.input.views.inventory.InventoryDetail"
  ),
  ze(
    "/data/input/operationplanmaterial/item/:name(.+)/",
    "input-operationplanmaterial-item",
    "freppledb.input.views.inventory.InventoryDetail"
  ),
  ze(
    "/data/input/operationplanresource/",
    "input-operationplanresource-list",
    "freppledb.input.views.capacity.ResourceDetail"
  ),
  ze(
    "/data/input/operationplanresource/resource/:name(.+)/",
    "input-operationplanresource-resource",
    "freppledb.input.views.capacity.ResourceDetail"
  ),
  // The calendar detail screen.
  {
    path: "/data/input/calendardetail/:name(.+)/",
    name: "input-calendardetail",
    component: OD,
    meta: {
      app: "input",
      reportKey: "freppledb.input.views.manufacturing.CalendarDetail",
      // Legacy generic: "<title> for <entity>".
      title: No("calendar", (e, { params: n }) => {
        const i = n && n.name ? String(n.name) : "";
        return i ? `${ie(e)} for ${i}` : ie(e);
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
        return i ? `${ie(e)} ${i}` : ie(e);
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
        return i ? `${ie(e)} ${i}` : ie(e);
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
        return i ? `${ie(e)} ${i}` : ie(e);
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
        return i ? `${ie(e)} ${i}` : ie(e);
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
        return i ? `${ie(e)} ${i}` : ie(e);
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
], KD = "input", XD = 100, wM = { app: KD, order: XD, routes: GD };
export {
  KD as app,
  wM as default,
  Dh as mountWidget,
  XD as order,
  GD as routes,
  Mh as unmountWidget
};
