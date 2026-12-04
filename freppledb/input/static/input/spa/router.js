import { reactive as ko, toValue as Hn, ref as me, computed as Oe, openBlock as b, createElementBlock as _, normalizeClass as He, Fragment as Le, toDisplayString as q, createCommentVNode as ne, normalizeStyle as $t, createElementVNode as d, createTextVNode as ue, renderList as ot, withModifiers as Be, createVNode as rt, unref as O, watch as zn, onMounted as Jn, onBeforeUnmount as Kn, withDirectives as Fe, vShow as cr, nextTick as _o, resolveDirective as xo, withCtx as dt, createBlock as kt, createStaticVNode as So, vModelText as Jt, vModelCheckbox as Eo, provide as Xn, renderSlot as yt, normalizeProps as bt, guardReactiveProps as vt } from "vue";
import { useRoute as Oo } from "vue-router";
import { t as te, useSpaStore as Mr, DetailHeader as Ro, capfirst as Ee, callWidget as pr, publishPreferences as Do, useReportScreen as Zn, NotFound as er, useD3Chart as Co, FreppleGrid as Br, clearScopedSvgs as un, apiFetch as fr, TreeCreatorKey as To, FormatterCreatorKey as Ur, GridReportView as tr } from "@spa";
const Po = "operationplan:mount-request", $o = "operationplan:mounted", Ao = "operationplan:unmount-request", Lo = "operationplan:unmounted", Wt = ko({
  dirty: {}
});
function Kt(e) {
  return String(e).padStart(2, "0");
}
function No(e) {
  const t = e instanceof Date ? e : new Date(e);
  return `${t.getFullYear()}-${Kt(t.getMonth() + 1)}-${Kt(t.getDate())} ${Kt(t.getHours())}:${Kt(t.getMinutes())}:${Kt(t.getSeconds())}`;
}
function jo(e, t, n, r = {}) {
  if (!e || !t) return;
  const o = n instanceof Date ? No(n) : n, a = Wt.dirty[e] || { id: e };
  r.hasOperationplanReference && (a.operationplan__reference = e), a[t] = o, Wt.dirty[e] = a;
}
function mr() {
  Wt.dirty = {};
}
function Fo() {
  return Object.values(Wt.dirty);
}
function Mo() {
  return Object.keys(Wt.dirty).length > 0;
}
function qr(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Bo } = Object.prototype, { getPrototypeOf: Dt } = Object, { iterator: rn, toStringTag: Ir } = Symbol, tn = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), Hr = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), zr = (e, t, n) => e === Object.prototype || !n && t === null, Uo = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const t = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every((n) => {
    if (Hr(n))
      return !1;
    const r = Object.getOwnPropertyDescriptor(e, n);
    return !!r && r.configurable && r.writable === !0;
  });
}, nn = (e, t) => {
  let n = e;
  const r = [];
  for (; n != null; ) {
    if (r.indexOf(n) !== -1)
      return !1;
    r.push(n);
    const o = Dt(n);
    if (zr(n, o, n === e))
      return !1;
    if (tn(n, t))
      return !0;
    n = o;
  }
  return !1;
}, qo = (e, t) => e != null && nn(e, t) ? e[t] : void 0, Io = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const t = Dt(e);
  if (t === null && Uo(e))
    return e;
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), o = [];
  let a = e;
  for (; a != null && o.indexOf(a) === -1; ) {
    o.push(a);
    const i = a === e ? t : Dt(a);
    if (zr(a, i, a === e))
      break;
    const s = Object.getOwnPropertyNames(a);
    Object.getOwnPropertySymbols && s.push(...Object.getOwnPropertySymbols(a));
    for (const f of s)
      Hr(f) || tn(r, f) || (n[f] = e[f], r[f] = !0);
    a = i;
  }
  return n;
}, nr = /* @__PURE__ */ ((e) => (t) => {
  const n = Bo.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), _t = (e) => (e = e.toLowerCase(), (t) => nr(t) === e), kn = (e) => (t) => typeof t === e, { isArray: Nt } = Array, jt = kn("undefined");
function Vt(e) {
  return e !== null && !jt(e) && e.constructor !== null && !jt(e.constructor) && pt(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Wr = _t("ArrayBuffer");
function Ho(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Wr(e.buffer), t;
}
const zo = kn("string"), pt = kn("function"), Vr = kn("number"), Gt = (e) => e !== null && typeof e == "object", Wo = (e) => e === !0 || e === !1, fn = (e) => {
  if (!Gt(e))
    return !1;
  const t = Dt(e);
  return (t === null || t === Object.prototype || Dt(t) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !nn(e, Ir) && !nn(e, rn);
}, Vo = (e) => {
  if (!Gt(e) || Vt(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Go = _t("Date"), Yo = _t("File"), Qo = (e) => !!(e && typeof e.uri < "u"), Jo = (e) => e && typeof e.getParts < "u", Ko = _t("Blob"), Xo = _t("FileList"), Zo = _t("Set"), ea = (e) => Gt(e) && pt(e.pipe);
function ta() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const hr = ta(), gr = typeof hr.FormData < "u" ? hr.FormData : void 0, na = (e) => {
  if (!e) return !1;
  if (gr && e instanceof gr) return !0;
  const t = Dt(e);
  if (!t || t === Object.prototype || !pt(e.append)) return !1;
  const n = nr(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && pt(e.toString) && e.toString() === "[object FormData]";
}, ra = _t("URLSearchParams"), [oa, aa, ia, sa] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(_t), la = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function on(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, o;
  if (typeof e != "object" && (e = [e]), Nt(e))
    for (r = 0, o = e.length; r < o; r++)
      t.call(null, e[r], r, e);
  else {
    if (Vt(e))
      return;
    const a = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = a.length;
    let s;
    for (r = 0; r < i; r++)
      s = a[r], t.call(null, e[s], s, e);
  }
}
function Gr(e, t) {
  if (Vt(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, o;
  for (; r-- > 0; )
    if (o = n[r], t === o.toLowerCase())
      return o;
  return null;
}
const At = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Yr = (e) => !jt(e) && e !== At;
function Wn(...e) {
  const { caseless: t, skipUndefined: n } = Yr(this) && this || {}, r = {}, o = (a, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype")
      return;
    const s = t && typeof i == "string" && Gr(r, i) || i, f = tn(r, s) ? r[s] : void 0;
    fn(f) && fn(a) ? r[s] = Wn(f, a) : fn(a) ? r[s] = Wn({}, a) : Nt(a) ? r[s] = a.slice() : (!n || !jt(a)) && (r[s] = a);
  };
  for (let a = 0, i = e.length; a < i; a++) {
    const s = e[a];
    if (!s || Vt(s) || (on(s, o), typeof s != "object" || Nt(s)))
      continue;
    const f = Object.getOwnPropertySymbols(s);
    for (let g = 0; g < f.length; g++) {
      const w = f[g];
      va.call(s, w) && o(s[w], w);
    }
  }
  return r;
}
const da = (e, t, n, { allOwnKeys: r } = {}) => (on(
  t,
  (o, a) => {
    n && pt(o) ? Object.defineProperty(e, a, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: qr(o, n),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, a, {
      __proto__: null,
      value: o,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: r }
), e), ua = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), ca = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    __proto__: null,
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    __proto__: null,
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, pa = (e, t, n, r) => {
  let o, a, i;
  const s = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), a = o.length; a-- > 0; )
      i = o[a], (!r || r(i, e, t)) && !s[i] && (t[i] = e[i], s[i] = !0);
    e = n !== !1 && Dt(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, fa = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, ma = (e) => {
  if (!e) return null;
  if (Nt(e)) return e;
  let t = e.length;
  if (!Vr(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, ha = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Dt(Uint8Array)), ga = (e, t) => {
  const r = (e && e[rn]).call(e);
  let o;
  for (; (o = r.next()) && !o.done; ) {
    const a = o.value;
    t.call(e, a[0], a[1]);
  }
}, wa = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, ya = _t("HTMLFormElement"), ba = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, o) {
  return r.toUpperCase() + o;
}), { propertyIsEnumerable: va } = Object.prototype, ka = _t("RegExp"), Qr = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  on(n, (o, a) => {
    let i;
    (i = t(o, a, e)) !== !1 && (r[a] = i || o);
  }), Object.defineProperties(e, r);
}, _a = (e) => {
  Qr(e, (t, n) => {
    if (pt(e) && ["arguments", "caller", "callee"].includes(n))
      return !1;
    const r = e[n];
    if (pt(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, xa = (e, t) => {
  const n = {}, r = (o) => {
    o.forEach((a) => {
      n[a] = !0;
    });
  };
  return Nt(e) ? r(e) : r(String(e).split(t)), n;
}, Sa = () => {
}, Ea = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Oa(e) {
  return !!(e && pt(e.append) && e[Ir] === "FormData" && e[rn]);
}
const Ra = (e) => {
  const t = /* @__PURE__ */ new WeakSet(), n = (r) => {
    if (Gt(r)) {
      if (t.has(r))
        return;
      if (Vt(r))
        return r;
      if (!("toJSON" in r)) {
        t.add(r);
        let o;
        if (Zo(r)) {
          o = [];
          for (const a of r) {
            const i = n(a);
            !jt(i) && o.push(i);
          }
        } else
          o = Nt(r) ? [] : {}, on(r, (a, i) => {
            const s = n(a);
            !jt(s) && (o[i] = s);
          });
        return t.delete(r), o;
      }
    }
    return r;
  };
  return n(e);
}, Da = _t("AsyncFunction"), Ca = (e) => e && (Gt(e) || pt(e)) && pt(e.then) && pt(e.catch), Jr = ((e, t) => e ? setImmediate : t ? ((n, r) => (At.addEventListener(
  "message",
  ({ source: o, data: a }) => {
    o === At && a === n && r.length && r.shift()();
  },
  !1
), (o) => {
  r.push(o), At.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", pt(At.postMessage)), Ta = typeof queueMicrotask < "u" ? queueMicrotask.bind(At) : typeof process < "u" && process.nextTick || Jr, Kr = (e) => e != null && pt(e[rn]), Pa = (e) => e != null && nn(e, rn) && Kr(e), u = {
  isArray: Nt,
  isArrayBuffer: Wr,
  isBuffer: Vt,
  isFormData: na,
  isArrayBufferView: Ho,
  isString: zo,
  isNumber: Vr,
  isBoolean: Wo,
  isObject: Gt,
  isPlainObject: fn,
  isEmptyObject: Vo,
  isReadableStream: oa,
  isRequest: aa,
  isResponse: ia,
  isHeaders: sa,
  isUndefined: jt,
  isDate: Go,
  isFile: Yo,
  isReactNativeBlob: Qo,
  isReactNative: Jo,
  isBlob: Ko,
  isRegExp: ka,
  isFunction: pt,
  isStream: ea,
  isURLSearchParams: ra,
  isTypedArray: ha,
  isFileList: Xo,
  forEach: on,
  merge: Wn,
  extend: da,
  trim: la,
  stripBOM: ua,
  inherits: ca,
  toFlatObject: pa,
  kindOf: nr,
  kindOfTest: _t,
  endsWith: fa,
  toArray: ma,
  forEachEntry: ga,
  matchAll: wa,
  isHTMLForm: ya,
  hasOwnProperty: tn,
  hasOwnProp: tn,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: nn,
  getSafeProp: qo,
  toSafeFlatObject: Io,
  reduceDescriptors: Qr,
  freezeMethods: _a,
  toObjectSet: xa,
  toCamelCase: ba,
  noop: Sa,
  toFiniteNumber: Ea,
  findKey: Gr,
  global: At,
  isContextDefined: Yr,
  isSpecCompliantForm: Oa,
  toJSONObject: Ra,
  isAsyncFn: Da,
  isThenable: Ca,
  setImmediate: Jr,
  asap: Ta,
  isIterable: Kr,
  isSafeIterable: Pa
}, $a = u.toObjectSet([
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
]), Aa = (e) => {
  const t = {};
  let n, r, o;
  return e && e.split(`
`).forEach(function(i) {
    o = i.indexOf(":"), n = i.substring(0, o).trim().toLowerCase(), r = i.substring(o + 1).trim();
    const s = u.hasOwnProp(t, n);
    !n || s && u.hasOwnProp($a, n) || (n === "set-cookie" ? s ? t[n].push(r) : t[n] = [r] : t[n] = s ? t[n] + ", " + r : r);
  }), t;
};
function La(e) {
  let t = 0, n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32)
      break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32)
      break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
const Na = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), ja = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function rr(e, t) {
  return u.isArray(e) ? e.map((n) => rr(n, t)) : La(String(e).replace(t, ""));
}
const Fa = (e) => rr(e, Na), Ma = (e) => rr(e, ja);
function Xr(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return u.forEach(e.toJSON(), (n, r) => {
    t[r] = Ma(n);
  }), t;
}
const wr = Symbol("internals");
function Xt(e) {
  return e && String(e).trim().toLowerCase();
}
function mn(e) {
  return e === !1 || e == null ? e : u.isArray(e) ? e.map(mn) : Fa(String(e));
}
function Ba(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Ua = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function Cn(e) {
  let t = 0, n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32)
      break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32)
      break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
function qa(e) {
  const t = e.length - 1;
  if (t < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(t) !== 34)
    return e;
  let n = "";
  for (let r = 1; r < t; r++) {
    const o = e.charCodeAt(r);
    if (o === 34 || o === 92 && (r += 1, r >= t))
      return e;
    n += e[r];
  }
  return n;
}
function Ia(e) {
  const t = /* @__PURE__ */ Object.create(null), n = String(e);
  let r = 0, o = !1, a = !1;
  function i(s) {
    const f = Cn(n.slice(r, s)), g = f.indexOf("=");
    if (g < 1)
      return;
    const w = Cn(f.slice(0, g));
    if (!Ua.test(w))
      return;
    const R = w.toLowerCase();
    if (R === "__proto__" || R === "constructor" || R === "prototype")
      return;
    const h = Cn(f.slice(g + 1));
    t[R] = qa(h);
  }
  for (let s = 0; s < n.length; s++) {
    const f = n.charCodeAt(s);
    o ? a ? a = !1 : f === 92 ? a = !0 : f === 34 && (o = !1) : f === 34 ? o = !0 : (f === 44 || f === 59) && (i(s), r = s + 1);
  }
  return i(n.length), t;
}
const Ha = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Tn(e, t, n, r, o) {
  if (u.isFunction(r))
    return r.call(this, t, n);
  if (o && (t = n), !!u.isString(t)) {
    if (u.isString(r))
      return t.indexOf(r) !== -1;
    if (u.isRegExp(r))
      return r.test(t);
  }
}
function za(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function Wa(e, t) {
  const n = u.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(o, a, i) {
        return this[r].call(this, t, o, a, i);
      },
      configurable: !0
    });
  });
}
let st = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const o = this;
    function a(s, f, g) {
      const w = Xt(f);
      if (!w)
        return;
      const R = u.findKey(o, w);
      (!R || o[R] === void 0 || g === !0 || g === void 0 && o[R] !== !1) && (o[R || f] = mn(s));
    }
    const i = (s, f) => u.forEach(s, (g, w) => a(g, w, f));
    if (u.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (u.isString(t) && (t = t.trim()) && !Ha(t))
      i(Aa(t), n);
    else if (u.isObject(t) && u.isSafeIterable(t)) {
      let s = /* @__PURE__ */ Object.create(null), f, g;
      for (const w of t) {
        if (!u.isArray(w))
          throw new TypeError("Object iterator must return a key-value pair");
        g = w[0], u.hasOwnProp(s, g) ? (f = s[g], s[g] = u.isArray(f) ? [...f, w[1]] : [f, w[1]]) : s[g] = w[1];
      }
      i(s, n);
    } else
      t != null && a(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = Xt(t), t) {
      const r = u.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n)
          return o;
        if (n === !0)
          return Ba(o);
        if (u.isFunction(n))
          return n.call(this, o, r);
        if (u.isRegExp(n))
          return n.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = Xt(t), t) {
      const r = u.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || Tn(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function a(i) {
      if (i = Xt(i), i) {
        const s = u.findKey(r, i);
        s && (!n || Tn(r, r[s], s, n)) && (delete r[s], o = !0);
      }
    }
    return u.isArray(t) ? t.forEach(a) : a(t), o;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, o = !1;
    for (; r--; ) {
      const a = n[r];
      (!t || Tn(this, this[a], a, t, !0)) && (delete this[a], o = !0);
    }
    return o;
  }
  normalize(t) {
    const n = this, r = {};
    return u.forEach(this, (o, a) => {
      const i = u.findKey(r, a);
      if (i) {
        n[i] = mn(o), delete n[a];
        return;
      }
      const s = t ? za(a) : String(a).trim();
      s !== a && delete n[a], n[s] = mn(o), r[s] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return u.forEach(this, (r, o) => {
      r != null && r !== !1 && (n[o] = t && u.isArray(r) ? r.join(", ") : r);
    }), n;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, n]) => t + ": " + n).join(`
`);
  }
  getSetCookie() {
    const t = this.get("set-cookie");
    return u.isArray(t) ? t : t == null || t === !1 ? [] : [t];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static parseParameters(t) {
    return Ia(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((o) => r.set(o)), r;
  }
  static accessor(t) {
    const r = (this[wr] = this[wr] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function a(i) {
      const s = Xt(i);
      r[s] || (Wa(o, i), r[s] = !0);
    }
    return u.isArray(t) ? t.forEach(a) : a(t), this;
  }
};
st.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
u.reduceDescriptors(st.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
u.freezeMethods(st);
const wn = "[REDACTED ****]";
function Va(e) {
  if (u.hasOwnProp(e, "toJSON"))
    return !0;
  let t = Object.getPrototypeOf(e);
  for (; t && t !== Object.prototype; ) {
    if (u.hasOwnProp(t, "toJSON"))
      return !0;
    t = Object.getPrototypeOf(t);
  }
  return !1;
}
function Ga(e, t) {
  const n = new Set(t.map((a) => String(a).toLowerCase())), r = [], o = (a) => {
    if (a === null || typeof a != "object" || u.isBuffer(a)) return a;
    if (r.indexOf(a) !== -1) return;
    a instanceof st && (a = a.toJSON()), r.push(a);
    let i;
    if (u.isArray(a))
      i = [], a.forEach((s, f) => {
        const g = o(s);
        u.isUndefined(g) || (i[f] = g);
      });
    else {
      if (!u.isPlainObject(a) && Va(a))
        return r.pop(), a;
      i = /* @__PURE__ */ Object.create(null);
      for (const [s, f] of Object.entries(a)) {
        const g = n.has(s.toLowerCase()) ? wn : o(f);
        u.isUndefined(g) || (i[s] = g);
      }
    }
    return r.pop(), i;
  };
  return o(e);
}
function yr(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function Ya(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? yr(n.message) : yr(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let M = class Zr extends Error {
  static from(t, n, r, o, a, i) {
    let s = t.message;
    !s && u.isArray(t.errors) && t.errors.length && (s = Ya(t));
    const f = new Zr(s, n || t.code, r, o, a);
    return Object.defineProperty(f, "cause", {
      __proto__: null,
      value: t,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), f.name = t.name, t.status != null && f.status == null && (f.status = t.status), i && Object.assign(f, i), f;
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
  constructor(t, n, r, o, a) {
    super(t), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: t,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, n && (this.code = n), r && (this.config = r), o && (this.request = o), a && (this.response = a, this.status = a.status);
  }
  toJSON() {
    const t = this.config, n = t && u.hasOwnProp(t, "redact") ? t.redact : void 0, r = u.isArray(n) && n.length > 0 ? Ga(t, n) : u.toJSONObject(t);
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
      config: r,
      code: this.code,
      status: this.status
    };
  }
};
M.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
M.ERR_BAD_OPTION = "ERR_BAD_OPTION";
M.ECONNABORTED = "ECONNABORTED";
M.ETIMEDOUT = "ETIMEDOUT";
M.ECONNREFUSED = "ECONNREFUSED";
M.ERR_NETWORK = "ERR_NETWORK";
M.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
M.ERR_DEPRECATED = "ERR_DEPRECATED";
M.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
M.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
M.ERR_CANCELED = "ERR_CANCELED";
M.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
M.ERR_INVALID_URL = "ERR_INVALID_URL";
M.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const Qa = null, eo = 100;
function Vn(e) {
  return u.isPlainObject(e) || u.isArray(e);
}
function to(e) {
  return u.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Pn(e, t, n) {
  return e ? e.concat(t).map(function(o, a) {
    return o = to(o), !n && a ? "[" + o + "]" : o;
  }).join(n ? "." : "") : t;
}
function Ja(e) {
  return u.isArray(e) && !e.some(Vn);
}
const Ka = u.toFlatObject(u, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function _n(e, t, n) {
  if (!u.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = (j, B) => {
    const Y = u.getSafeProp(n, j);
    return u.isUndefined(Y) ? B : Y;
  }, o = r("metaTokens", !0), a = r("visitor") || v, i = r("dots", !1), s = r("indexes", !1), f = r("Blob") || typeof Blob < "u" && Blob, g = r("maxDepth", eo), w = f && u.isSpecCompliantForm(t), R = [];
  if (!u.isFunction(a))
    throw new TypeError("visitor must be a function");
  function h(j) {
    if (j === null) return "";
    if (u.isDate(j))
      return j.toISOString();
    if (u.isBoolean(j))
      return j.toString();
    if (!w && u.isBlob(j))
      throw new M("Blob is not supported. Use a Buffer instead.");
    if (u.isArrayBuffer(j) || u.isTypedArray(j)) {
      if (w && typeof f == "function")
        return new f([j]);
      throw new M(
        "Blob is not supported. Use a Buffer instead.",
        M.ERR_NOT_SUPPORT
      );
    }
    return j;
  }
  function S(j) {
    if (j > g)
      throw new M(
        "Object is too deeply nested (" + j + " levels). Max depth: " + g,
        M.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function P(j, B) {
    if (g === 1 / 0)
      return JSON.stringify(j);
    const Y = [];
    return JSON.stringify(j, function(_e, se) {
      if (!u.isObject(se))
        return se;
      for (; Y.length && Y[Y.length - 1] !== this; )
        Y.pop();
      return Y.push(se), S(B + Y.length - 1), se;
    });
  }
  function v(j, B, Y) {
    let de = j;
    if (u.isReactNative(t) && u.isReactNativeBlob(j))
      return t.append(Pn(Y, B, i), h(j)), !1;
    if (j && !Y && typeof j == "object") {
      if (u.endsWith(B, "{}"))
        B = o ? B : B.slice(0, -2), j = P(j, 1);
      else if (u.isArray(j) && Ja(j) || (u.isFileList(j) || u.endsWith(B, "[]")) && (de = u.toArray(j)))
        return B = to(B), de.forEach(function(se, Ne) {
          !(u.isUndefined(se) || se === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            s === !0 ? Pn([B], Ne, i) : s === null ? B : B + "[]",
            h(se)
          );
        }), !1;
    }
    return Vn(j) ? !0 : (t.append(Pn(Y, B, i), h(j)), !1);
  }
  const H = Object.assign(Ka, {
    defaultVisitor: v,
    convertValue: h,
    isVisitable: Vn
  });
  function x(j, B, Y = 0) {
    if (!u.isUndefined(j)) {
      if (S(Y), R.indexOf(j) !== -1)
        throw new Error("Circular reference detected in " + B.join("."));
      R.push(j), u.forEach(j, function(_e, se) {
        (!(u.isUndefined(_e) || _e === null) && a.call(t, _e, u.isString(se) ? se.trim() : se, B, H)) === !0 && x(_e, B ? B.concat(se) : [se], Y + 1);
      }), R.pop();
    }
  }
  if (!u.isObject(e))
    throw new TypeError("data must be an object");
  return x(e), t;
}
function br(e) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(r) {
    return t[r];
  });
}
function or(e, t) {
  this._pairs = [], e && _n(e, this, t);
}
const no = or.prototype;
no.append = function(t, n) {
  this._pairs.push([t, n]);
};
no.toString = function(t) {
  const n = t ? (r) => t.call(this, r, br) : br;
  return this._pairs.map(function(o) {
    return n(o[0]) + "=" + n(o[1]);
  }, "").join("&");
};
function Xa(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function ro(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = u.isFunction(n) ? {
    serialize: n
  } : n, o = u.getSafeProp(r, "encode") || Xa, a = u.getSafeProp(r, "serialize");
  let i;
  if (a ? i = a(t, r) : i = u.isURLSearchParams(t) ? t.toString() : new or(t, r).toString(o), i) {
    const s = e.indexOf("#");
    s !== -1 && (e = e.slice(0, s)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
const Zt = Symbol("internals");
function oo(e) {
  return e ? e.length : 0;
}
function vr(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function en(e, t) {
  const n = e.handlers, r = oo(n);
  n !== t.handlersRef ? (t.handlersRef = n, t.handlerEntries.clear()) : r !== t.handlersLength && (r ? t.handlerEntries.forEach(function(a, i) {
    n[a.index] !== a.handler && t.handlerEntries.delete(i);
  }) : t.handlerEntries.clear()), t.handlersLength = r;
}
class kr {
  constructor() {
    this.handlers = [], this[Zt] = {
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
  use(t, n, r) {
    const o = {
      fulfilled: t,
      rejected: n,
      synchronous: r ? r.synchronous : !1,
      runWhen: r ? r.runWhen : null
    }, a = this[Zt];
    this.handlers == null && (this.handlers = []), en(this, a);
    const i = a.nextId++;
    return this.handlers.push(o), a.handlerEntries.set(i, {
      handler: o,
      index: this.handlers.length - 1
    }), a.handlersLength = this.handlers.length, i;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(t) {
    const n = this[Zt];
    en(this, n);
    const r = n.handlerEntries.get(t);
    if (r) {
      if (n.handlerEntries.delete(t), this.handlers[r.index] !== r.handler)
        return;
      this.handlers[r.index] = null, n.iterationDepth || (vr(this.handlers), n.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], en(this, this[Zt]));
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
  forEach(t) {
    const n = this[Zt];
    en(this, n), n.iterationDepth++;
    try {
      u.forEach(this.handlers, function(o) {
        o !== null && t(o);
      });
    } finally {
      --n.iterationDepth || (en(this, n), vr(this.handlers), n.handlersLength = oo(this.handlers));
    }
  }
}
const ar = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, Za = typeof URLSearchParams < "u" ? URLSearchParams : or, ei = typeof FormData < "u" ? FormData : null, ti = typeof Blob < "u" ? Blob : null, ni = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Za,
    FormData: ei,
    Blob: ti
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, ir = typeof window < "u" && typeof document < "u", Gn = typeof navigator == "object" && navigator || void 0, ri = ir && (!Gn || ["ReactNative", "NativeScript", "NS"].indexOf(Gn.product) < 0), oi = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", ai = ir && window.location.href || "http://localhost", ii = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ir,
  hasStandardBrowserEnv: ri,
  hasStandardBrowserWebWorkerEnv: oi,
  navigator: Gn,
  origin: ai
}, Symbol.toStringTag, { value: "Module" })), Xe = {
  ...ii,
  ...ni
};
function si(e, t) {
  return _n(e, new Xe.classes.URLSearchParams(), {
    visitor: function(n, r, o, a) {
      return Xe.isNode && u.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : a.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const _r = eo;
function ao(e) {
  if (e > _r)
    throw new M(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + _r,
      M.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function li(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    ao(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function di(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const o = n.length;
  let a;
  for (r = 0; r < o; r++)
    a = n[r], t[a] = e[a];
  return t;
}
function io(e) {
  function t(n, r, o, a) {
    ao(a);
    let i = n[a++];
    if (i === "__proto__") return !0;
    const s = Number.isFinite(+i), f = a >= n.length;
    return i = !i && u.isArray(o) ? o.length : i, f ? (u.hasOwnProp(o, i) ? o[i] = u.isArray(o[i]) ? o[i].concat(r) : [o[i], r] : o[i] = r, !s) : ((!u.hasOwnProp(o, i) || !u.isObject(o[i])) && (o[i] = []), t(n, r, o[i], a) && u.isArray(o[i]) && (o[i] = di(o[i])), !s);
  }
  if (u.isFormData(e) && u.isFunction(e.entries)) {
    const n = {};
    return u.forEachEntry(e, (r, o) => {
      t(li(r), o, n, 0);
    }), n;
  }
  return null;
}
const so = Object.freeze([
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
]), It = (e, t) => e != null && u.hasOwnProp(e, t) ? e[t] : void 0;
function ui(e, t, n) {
  if (u.isString(e))
    try {
      return (t || JSON.parse)(e), u.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const an = {
  transitional: ar,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", o = r.indexOf("application/json") > -1, a = u.isObject(t);
      if (a && u.isHTMLForm(t) && (t = new FormData(t)), u.isFormData(t))
        return o ? JSON.stringify(io(t)) : t;
      if (u.isArrayBuffer(t) || u.isBuffer(t) || u.isStream(t) || u.isFile(t) || u.isBlob(t) || u.isReadableStream(t))
        return t;
      if (u.isArrayBufferView(t))
        return t.buffer;
      if (u.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let s;
      if (a) {
        const f = It(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return si(t, f).toString();
        if ((s = u.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const g = It(this, "env"), w = g && g.FormData;
          return _n(
            s ? { "files[]": t } : t,
            w && new w(),
            f
          );
        }
      }
      return a || o ? (n.setContentType("application/json", !1), ui(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = It(this, "transitional") || an.transitional, r = n && n.forcedJSONParsing, o = It(this, "responseType"), a = o === "json";
      if (u.isResponse(t) || u.isReadableStream(t))
        return t;
      if (t && u.isString(t) && (r && !o || a)) {
        const s = !(n && n.silentJSONParsing) && a;
        try {
          return JSON.parse(t, It(this, "parseReviver"));
        } catch (f) {
          if (s)
            throw f.name === "SyntaxError" ? M.from(f, M.ERR_BAD_RESPONSE, this, null, It(this, "response")) : f;
        }
      }
      return t;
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
    FormData: Xe.classes.FormData,
    Blob: Xe.classes.Blob
  },
  validateStatus: function(t) {
    return t >= 200 && t < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
u.forEach(so, (e) => {
  an.headers[e] = {};
});
function $n(e, t) {
  const n = this || an, r = t || n, o = st.from(r.headers);
  let a = r.data;
  return u.forEach(e, function(s) {
    a = s.call(n, a, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), a;
}
function lo(e) {
  return !!(e && e.__CANCEL__);
}
let sn = class extends M {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(t, n, r) {
    super(t ?? "canceled", M.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function uo(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new M(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? M.ERR_BAD_REQUEST : M.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
const ci = /[\t\n\r]/g;
function co(e) {
  if (typeof e != "string")
    return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t).replace(ci, "");
}
function An(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1] || "";
}
function pi(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let o = 0, a = 0, i;
  return t = t !== void 0 ? t : 1e3, function(f) {
    const g = Date.now(), w = r[a];
    i || (i = g), n[o] = f, r[o] = g;
    let R = a, h = 0;
    for (; R !== o; )
      h += n[R++], R = R % e;
    if (o = (o + 1) % e, o === a && (a = (a + 1) % e), g - i < t)
      return;
    const S = w && g - w;
    return S ? Math.round(h * 1e3 / S) : void 0;
  };
}
function fi(e, t) {
  let n = 0, r = 1e3 / t, o, a;
  const i = (w, R = Date.now()) => {
    n = R, o = null, a && (clearTimeout(a), a = null), e(...w);
  };
  return [(...w) => {
    const R = Date.now(), h = R - n;
    h >= r ? i(w, R) : (o = w, a || (a = setTimeout(() => {
      a = null, i(o);
    }, r - h)));
  }, () => o && i(o), (...w) => i(w)];
}
const yn = (e, t, n = 3) => {
  let r = 0;
  const o = pi(50, 250);
  return fi((a) => {
    if (!a || !u.isNumber(a.loaded))
      return;
    const i = a.loaded, s = a.lengthComputable ? a.total : void 0, f = Math.max(0, s != null ? Math.min(i, s) : i), g = Math.max(0, f - r), w = o(g);
    r = Math.max(r, f);
    const R = {
      loaded: f,
      total: s,
      progress: s ? f / s : void 0,
      bytes: g,
      rate: w || void 0,
      estimated: w && s ? (s - f) / w : void 0,
      event: a,
      lengthComputable: s != null,
      [t ? "download" : "upload"]: !0
    };
    e(R);
  }, n);
}, xr = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, Sr = (e, t = u.asap) => (...n) => t(() => e(...n)), mi = Xe.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, Xe.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(Xe.origin),
  Xe.navigator && /(msie|trident)/i.test(Xe.navigator.userAgent)
) : () => !0, hi = Xe.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, o, a, i) {
      if (typeof document > "u") return;
      const s = [`${e}=${encodeURIComponent(t)}`];
      u.isNumber(n) && s.push(`expires=${new Date(n).toUTCString()}`), u.isString(r) && s.push(`path=${r}`), u.isString(o) && s.push(`domain=${o}`), a === !0 && s.push("secure"), u.isString(i) && s.push(`SameSite=${i}`), document.cookie = s.join("; ");
    },
    read(e) {
      if (typeof document > "u") return null;
      const t = document.cookie.split(";");
      for (let n = 0; n < t.length; n++) {
        const r = t[n].replace(/^\s+/, ""), o = r.indexOf("=");
        if (o !== -1 && r.slice(0, o) === e)
          try {
            return decodeURIComponent(r.slice(o + 1));
          } catch {
            return r.slice(o + 1);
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
function gi(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function wi(e, t) {
  if (!t)
    return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; )
    n--;
  return e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const yi = /^https?:(?!\/\/)/i;
function bi(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${wn}`);
}
function vi(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${wn}@`), n = t.indexOf("#"), o = (n === -1 ? t : t.slice(0, n)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${wn}`
  );
  return n === -1 ? o : `${o}#${bi(t.slice(n + 1))}`;
}
function Er(e, t) {
  if (typeof e == "string") {
    const n = co(e);
    if (yi.test(n))
      throw new M(
        `Invalid URL ${JSON.stringify(vi(n))}: missing "//" after protocol`,
        M.ERR_INVALID_URL,
        t
      );
  }
}
function po(e, t, n, r) {
  Er(t, r);
  let o = !gi(t);
  return e && (o || n === !1) ? (Er(e, r), wi(e, t)) : t;
}
const Or = (e) => e instanceof st ? { ...e } : e, ki = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter(
    (t) => Object.getOwnPropertyDescriptor(e, t).enumerable
  )
) : Object.keys(e);
function Ft(e, t) {
  e = e || {}, t = t || {};
  const n = /* @__PURE__ */ Object.create(null);
  Object.defineProperty(n, "hasOwnProperty", {
    // Null-proto descriptor so a polluted Object.prototype.get cannot turn
    // this data descriptor into an accessor descriptor on the way in.
    __proto__: null,
    value: Object.prototype.hasOwnProperty,
    enumerable: !1,
    writable: !0,
    configurable: !0
  });
  function r(w, R, h, S) {
    return u.isPlainObject(w) && u.isPlainObject(R) ? u.merge.call({ caseless: S }, w, R) : u.isPlainObject(R) ? u.merge({}, R) : u.isArray(R) ? R.slice() : R;
  }
  function o(w, R, h, S) {
    if (u.isUndefined(R)) {
      if (!u.isUndefined(w))
        return r(void 0, w, h, S);
    } else return r(w, R, h, S);
  }
  function a(w, R) {
    if (!u.isUndefined(R))
      return r(void 0, R);
  }
  function i(w, R) {
    if (u.isUndefined(R)) {
      if (!u.isUndefined(w))
        return r(void 0, w);
    } else return r(void 0, R);
  }
  function s(w) {
    const R = u.hasOwnProp(t, "transitional") ? t.transitional : void 0;
    if (!u.isUndefined(R))
      if (u.isPlainObject(R)) {
        if (u.hasOwnProp(R, w))
          return R[w];
      } else
        return;
    const h = u.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (u.isPlainObject(h) && u.hasOwnProp(h, w))
      return h[w];
  }
  function f(w, R, h) {
    if (u.hasOwnProp(t, h))
      return r(w, R);
    if (u.hasOwnProp(e, h))
      return r(void 0, w);
  }
  const g = {
    url: a,
    method: a,
    data: a,
    baseURL: i,
    transformRequest: i,
    transformResponse: i,
    paramsSerializer: i,
    timeout: i,
    timeoutErrorMessage: i,
    withCredentials: i,
    withXSRFToken: i,
    adapter: i,
    responseType: i,
    xsrfCookieName: i,
    xsrfHeaderName: i,
    onUploadProgress: i,
    onDownloadProgress: i,
    decompress: i,
    maxContentLength: i,
    maxBodyLength: i,
    beforeRedirect: i,
    transport: i,
    httpAgent: i,
    httpsAgent: i,
    cancelToken: i,
    socketPath: i,
    allowedSocketPaths: i,
    responseEncoding: i,
    validateStatus: f,
    headers: (w, R, h) => o(Or(w), Or(R), h, !0)
  };
  return u.forEach(ki({ ...e, ...t }), function(R) {
    if (R === "__proto__" || R === "constructor" || R === "prototype") return;
    const h = u.hasOwnProp(g, R) ? g[R] : o, S = u.hasOwnProp(e, R) ? e[R] : void 0, P = u.hasOwnProp(t, R) ? t[R] : void 0, v = h(S, P, R);
    u.isUndefined(v) && h !== f || (n[R] = v);
  }), u.hasOwnProp(t, "validateStatus") && u.isUndefined(t.validateStatus) && s("validateStatusUndefinedResolves") === !1 && (u.hasOwnProp(e, "validateStatus") ? n.validateStatus = r(void 0, e.validateStatus) : delete n.validateStatus), n;
}
const _i = ["content-type", "content-length"];
function xi(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, o]) => {
    _i.includes(r.toLowerCase()) && e.set(r, o);
  });
}
const Si = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
);
function fo(e) {
  const t = Ft({}, e), n = (h) => u.hasOwnProp(t, h) ? t[h] : void 0, r = n("data");
  let o = n("withXSRFToken");
  const a = n("xsrfHeaderName"), i = n("xsrfCookieName");
  let s = n("headers");
  const f = n("auth"), g = n("baseURL"), w = n("allowAbsoluteUrls"), R = n("url");
  if (t.headers = s = st.from(s), t.url = ro(
    po(g, R, w, t),
    n("params"),
    n("paramsSerializer")
  ), f) {
    const h = u.getSafeProp(f, "username") || "", S = u.getSafeProp(f, "password") || "";
    try {
      s.set(
        "Authorization",
        "Basic " + btoa(h + ":" + (S ? Si(S) : ""))
      );
    } catch (P) {
      throw M.from(P, M.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (u.isFormData(r)) {
    const h = u.getSafeProp(r, "getHeaders");
    Xe.hasStandardBrowserEnv || Xe.hasStandardBrowserWebWorkerEnv || u.isReactNative(r) ? s.setContentType(void 0) : u.isFunction(h) && xi(s, h.call(r), n("formDataHeaderPolicy"));
  }
  if (Xe.hasStandardBrowserEnv && (u.isFunction(o) && (o = o(t)), o === !0 || o == null && mi(t.url))) {
    const S = a && i && hi.read(i);
    S && s.set(a, S);
  }
  return t;
}
const Ei = typeof XMLHttpRequest < "u", Oi = Ei && function(e) {
  return new Promise(function(n, r) {
    const o = fo(e);
    let a = o.data;
    const i = st.from(o.headers).normalize();
    let { responseType: s, onUploadProgress: f, onDownloadProgress: g } = o, w, R, h, S, P, v;
    function H() {
      S && S(), P && P(), o.cancelToken && o.cancelToken.unsubscribe(w), o.signal && o.signal.removeEventListener("abort", w);
    }
    let x = new XMLHttpRequest();
    x.open(o.method.toUpperCase(), o.url, !0), x.timeout = o.timeout;
    function j(Y) {
      if (!x)
        return;
      if (x.status === 0 && (An(co(o.url)) || An(Xe.origin)) !== "file" && !(x.responseURL && x.responseURL.startsWith("file:"))) {
        r(new M("Request aborted", M.ECONNABORTED, e, x)), H(), x = null;
        return;
      }
      try {
        Y ? v && v(Y) : P && P();
      } catch (Ne) {
        setTimeout(() => {
          throw Ne;
        });
      }
      if (!x)
        return;
      const de = st.from(
        "getAllResponseHeaders" in x && x.getAllResponseHeaders()
      ), se = {
        data: !s || s === "text" || s === "json" ? x.responseText : x.response,
        status: x.status,
        statusText: x.statusText,
        headers: de,
        config: e,
        request: x
      };
      uo(
        function(Q) {
          n(Q), H();
        },
        function(Q) {
          r(Q), H();
        },
        se
      ), x = null;
    }
    "onloadend" in x ? x.onloadend = j : x.onreadystatechange = function() {
      !x || x.readyState !== 4 || x.status === 0 && !(x.responseURL && x.responseURL.startsWith("file:")) || setTimeout(j);
    }, x.onabort = function() {
      x && (r(new M("Request aborted", M.ECONNABORTED, e, x)), H(), x = null);
    }, x.onerror = function(de) {
      const _e = de && de.message ? de.message : "Network Error", se = new M(_e, M.ERR_NETWORK, e, x);
      se.event = de || null, r(se), H(), x = null;
    }, x.ontimeout = function() {
      let de = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const _e = o.transitional || ar;
      o.timeoutErrorMessage && (de = o.timeoutErrorMessage), r(
        new M(
          de,
          _e.clarifyTimeoutError ? M.ETIMEDOUT : M.ECONNABORTED,
          e,
          x
        )
      ), H(), x = null;
    }, a === void 0 && i.setContentType(null), "setRequestHeader" in x && u.forEach(Xr(i), function(de, _e) {
      x.setRequestHeader(_e, de);
    }), u.isUndefined(o.withCredentials) || (x.withCredentials = !!o.withCredentials), s && s !== "json" && (x.responseType = o.responseType), g && ([h, P, v] = yn(
      g,
      !0
    ), x.addEventListener("progress", h)), f && x.upload && ([R, S] = yn(f), x.upload.addEventListener("progress", R), x.upload.addEventListener("loadend", S)), (o.cancelToken || o.signal) && (w = (Y) => {
      x && (r(!Y || Y.type ? new sn(null, e, x) : Y), x.abort(), H(), x = null);
    }, o.cancelToken && o.cancelToken.subscribe(w), o.signal && (o.signal.aborted ? w() : o.signal.addEventListener("abort", w)));
    const B = An(o.url);
    if (B && !Xe.protocols.includes(B)) {
      r(
        new M(
          "Unsupported protocol " + B + ":",
          M.ERR_BAD_REQUEST,
          e
        )
      ), H();
      return;
    }
    x.send(a || null);
  });
}, Ri = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const o = function(f) {
    if (!r) {
      r = !0, i();
      const g = f instanceof Error ? f : this.reason;
      n.abort(
        g instanceof M ? g : new sn(g instanceof Error ? g.message : g)
      );
    }
  };
  let a = t && setTimeout(() => {
    a = null, o(new M(`timeout of ${t}ms exceeded`, M.ETIMEDOUT));
  }, t);
  const i = () => {
    e && (a && clearTimeout(a), a = null, e.forEach((f) => {
      f.unsubscribe ? f.unsubscribe(o) : f.removeEventListener("abort", o);
    }), e = null);
  };
  e.forEach((f) => {
    if (!r) {
      if (f.aborted) {
        o.call(f);
        return;
      }
      f.addEventListener("abort", o, { once: !0 });
    }
  });
  const { signal: s } = n;
  return s.unsubscribe = () => u.asap(i), s;
}, Di = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, o;
  for (; r < n; )
    o = r + t, yield e.slice(r, o), r = o;
}, Ci = async function* (e, t) {
  for await (const n of Ti(e))
    yield* Di(n, t);
}, Ti = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const t = e.getReader();
  try {
    for (; ; ) {
      const { done: n, value: r } = await t.read();
      if (n)
        break;
      yield r;
    }
  } finally {
    await t.cancel();
  }
}, Rr = (e, t, n, r) => {
  const o = Ci(e, t);
  let a = 0, i, s = (f) => {
    i || (i = !0, r && r(f));
  };
  return new ReadableStream(
    {
      async pull(f) {
        try {
          const { done: g, value: w } = await o.next();
          if (g) {
            s(), f.close();
            return;
          }
          let R = w.byteLength;
          if (n) {
            let h = a += R;
            n(h);
          }
          f.enqueue(new Uint8Array(w));
        } catch (g) {
          throw s(g), g;
        }
      },
      cancel(f) {
        return s(f), o.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, Dr = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, mo = (e, t, n) => t + 2 < n && Dr(e.charCodeAt(t + 1)) && Dr(e.charCodeAt(t + 2)), Cr = (e) => e <= 57 ? e - 48 : (e & 223) - 55, Pi = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, $i = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, Ai = (e) => {
  const t = Math.floor(e / 4), n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, Li = (e) => {
  const t = e.length;
  let n = 0;
  return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, Ni = (e) => {
  const t = e.length;
  let n = 0, r = 0, o = !1;
  for (let a = 0; a < t; a++) {
    let i = e.charCodeAt(a);
    if (i === 37 && mo(e, a, t) && (i = Cr(e.charCodeAt(a + 1)) * 16 + Cr(e.charCodeAt(a + 2)), a += 2), !$i(i)) {
      if (i === 61) {
        r++;
        continue;
      }
      if (!Pi(i) || r > 0) {
        o = !0;
        continue;
      }
      n++;
    }
  }
  return o || r > 2 || r > 0 && (n + r) % 4 !== 0 || n % 4 === 1 ? Li(e) : Ai(n);
}, ji = (e, t) => {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const n = e.indexOf(",");
  if (n < 0) return 0;
  const r = e.slice(5, n), o = e.slice(n + 1);
  if (/;base64/i.test(r))
    return t(o);
  let i = 0;
  for (let s = 0, f = o.length; s < f; s++) {
    const g = o.charCodeAt(s);
    if (g === 37 && mo(o, s, f))
      i += 1, s += 2;
    else if (g < 128)
      i += 1;
    else if (g < 2048)
      i += 2;
    else if (g >= 55296 && g <= 56319 && s + 1 < f) {
      const w = o.charCodeAt(s + 1);
      w >= 56320 && w <= 57343 ? (i += 4, s++) : i += 3;
    } else
      i += 3;
  }
  return i;
};
function Fi(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return ji(
    t === -1 ? e : e.slice(0, t),
    Ni
  );
}
const sr = "1.20.0", Tr = 64 * 1024, Mi = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: cn } = u, Bi = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), Pr = (e) => {
  if (!u.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, $r = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Ui = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, qi = (e) => {
  const t = u.global !== void 0 && u.global !== null ? u.global : globalThis, { ReadableStream: n, TextEncoder: r } = t;
  e = u.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: t.Request,
      Response: t.Response
    },
    e
  );
  const { fetch: o, Request: a, Response: i } = e, s = o ? cn(o) : typeof fetch == "function", f = cn(a), g = cn(i);
  if (!s)
    return !1;
  const w = s && cn(n), R = s && (typeof r == "function" ? /* @__PURE__ */ ((x) => (j) => x.encode(j))(new r()) : async (x) => new Uint8Array(await new a(x).arrayBuffer())), h = f && w && $r(() => {
    let x = !1;
    const j = new a(Xe.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return x = !0, "half";
      }
    }), B = j.headers.has("Content-Type");
    return j.body != null && j.body.cancel(), x && !B;
  }), S = g && w && $r(() => u.isReadableStream(new i("").body)), P = {
    stream: S && ((x) => x.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((x) => {
    !P[x] && (P[x] = (j, B) => {
      let Y = j && j[x];
      if (Y)
        return Y.call(j);
      throw new M(
        `Response type '${x}' is not supported`,
        M.ERR_NOT_SUPPORT,
        B
      );
    });
  });
  const v = async (x) => {
    if (x == null)
      return 0;
    if (u.isBlob(x))
      return x.size;
    if (u.isSpecCompliantForm(x))
      return (await new a(Xe.origin, {
        method: "POST",
        body: x
      }).arrayBuffer()).byteLength;
    if (u.isArrayBufferView(x) || u.isArrayBuffer(x))
      return x.byteLength;
    if (u.isURLSearchParams(x) && (x = x + ""), u.isString(x))
      return (await R(x)).byteLength;
  }, H = async (x, j) => {
    const B = u.toFiniteNumber(x.getContentLength());
    return B ?? v(j);
  };
  return async (x) => {
    let {
      url: j,
      method: B,
      data: Y,
      signal: de,
      cancelToken: _e,
      timeout: se,
      onDownloadProgress: Ne,
      onUploadProgress: Q,
      responseType: K,
      headers: re,
      withCredentials: Ie = "same-origin",
      fetchOptions: Re,
      maxContentLength: De,
      maxBodyLength: Ue,
      maxRedirects: D
    } = fo(x);
    const T = u.isNumber(De) && De > -1, G = u.isNumber(Ue) && Ue > -1, ye = (ee) => u.hasOwnProp(x, ee) ? x[ee] : void 0;
    let Z = o || fetch;
    K = K ? (K + "").toLowerCase() : "text";
    let he = Ri(
      [de, _e && _e.toAbortSignal()],
      se
    ), X = null;
    const Ge = he && he.unsubscribe && (() => {
      he.unsubscribe();
    });
    let We, Qe = null;
    const qe = () => new M(
      "Request body larger than maxBodyLength limit",
      M.ERR_BAD_REQUEST,
      x,
      X
    );
    try {
      let ee;
      const we = ye("auth");
      if (we) {
        const V = u.getSafeProp(we, "username") || "", xe = u.getSafeProp(we, "password") || "";
        ee = {
          username: V,
          password: xe
        };
      }
      if (Ui(j)) {
        const V = new URL(j, Xe.origin);
        if (!ee && (V.username || V.password)) {
          const xe = Pr(V.username), A = Pr(V.password);
          ee = {
            username: xe,
            password: A
          };
        }
        (V.username || V.password) && (V.username = "", V.password = "", j = V.href);
      }
      if (ee && (re.delete("authorization"), re.set(
        "Authorization",
        "Basic " + btoa(Bi((ee.username || "") + ":" + (ee.password || "")))
      )), T && typeof j == "string" && j.startsWith("data:") && Fi(j) > De)
        throw new M(
          "maxContentLength size of " + De + " exceeded",
          M.ERR_BAD_RESPONSE,
          x,
          X
        );
      if (G && B !== "get" && B !== "head") {
        const V = await v(Y);
        if (typeof V == "number" && isFinite(V) && (We = V, V > Ue))
          throw qe();
      }
      const k = G && (u.isReadableStream(Y) || u.isStream(Y)), m = (V, xe, A) => Rr(
        V,
        Tr,
        (J) => {
          if (G && J > Ue)
            throw Qe = qe();
          xe && xe(J);
        },
        A
      );
      if (h && B !== "get" && B !== "head" && (Q || k)) {
        if (We = We ?? await H(re, Y), We !== 0 || k) {
          let V = new a(j, {
            method: "POST",
            body: Y,
            duplex: "half"
          }), xe;
          if (u.isFormData(Y) && (xe = V.headers.get("content-type")) && re.setContentType(xe), V.body) {
            const [A, J] = Q && xr(
              We,
              yn(Sr(Q))
            ) || [];
            Y = m(V.body, A, J);
          }
        }
      } else if (k && !f && w && B !== "get" && B !== "head")
        Y = m(Y);
      else if (k && f && !h && B !== "get" && B !== "head")
        throw new M(
          "Stream request bodies are not supported by the current fetch implementation",
          M.ERR_NOT_SUPPORT,
          x,
          X
        );
      u.isString(Ie) || (Ie = Ie ? "include" : "omit");
      const $ = f && "credentials" in a.prototype;
      if (u.isFormData(Y)) {
        const V = re.getContentType();
        V && /^multipart\/form-data/i.test(V) && !/boundary=/i.test(V) && re.delete("content-type");
      }
      re.set("User-Agent", "axios/" + sr, !1);
      const N = Re == null ? Re : Object.assign(/* @__PURE__ */ Object.create(null), Re);
      N && (delete N.body, delete N.headers, delete N.method, delete N.signal, delete N.duplex, delete N.credentials);
      const oe = Object.assign(/* @__PURE__ */ Object.create(null), N, {
        signal: he,
        method: B.toUpperCase(),
        headers: Xr(re.normalize()),
        body: Y,
        duplex: "half",
        credentials: $ ? Ie : void 0
      });
      f && (u.forEach(Mi, (V, xe) => {
        oe[xe] === void 0 && (oe[xe] = V);
      }), oe.signal === void 0 && (oe.signal = null), oe.body === void 0 && (oe.body = null)), D === 0 && (oe.redirect = "manual", N && (N.redirect = "manual")), X = f && new a(j, oe);
      let ie = await (f ? Z(X, N) : Z(j, oe));
      const le = st.from(ie.headers);
      if (T) {
        const V = u.toFiniteNumber(le.getContentLength());
        if (V != null && V > De)
          throw new M(
            "maxContentLength size of " + De + " exceeded",
            M.ERR_BAD_RESPONSE,
            x,
            X
          );
      }
      const Ce = S && (K === "stream" || K === "response");
      if (S && ie.body && (Ne || T || Ce && Ge)) {
        const V = {};
        ["status", "statusText", "headers"].forEach((fe) => {
          V[fe] = ie[fe];
        });
        const xe = u.toFiniteNumber(le.getContentLength()), [A, J] = Ne && xr(
          xe,
          yn(Sr(Ne), !0)
        ) || [];
        let ge = 0;
        const ve = (fe) => {
          if (T && (ge = fe, ge > De))
            throw new M(
              "maxContentLength size of " + De + " exceeded",
              M.ERR_BAD_RESPONSE,
              x,
              X
            );
          A && A(fe);
        };
        ie = new i(
          Rr(ie.body, Tr, ve, () => {
            J && J(), Ge && Ge();
          }),
          V
        );
      }
      K = K || "text";
      let U = await P[u.findKey(P, K) || "text"](
        ie,
        x
      );
      if (T && !S && !Ce) {
        let V;
        if (U != null && (typeof U.byteLength == "number" ? V = U.byteLength : typeof U.size == "number" ? V = U.size : typeof U == "string" && (V = typeof r == "function" ? new r().encode(U).byteLength : U.length)), typeof V == "number" && V > De)
          throw new M(
            "maxContentLength size of " + De + " exceeded",
            M.ERR_BAD_RESPONSE,
            x,
            X
          );
      }
      return !Ce && Ge && Ge(), await new Promise((V, xe) => {
        uo(V, xe, {
          data: U,
          headers: st.from(ie.headers),
          status: ie.status,
          statusText: ie.statusText,
          config: x,
          request: X
        });
      });
    } catch (ee) {
      if (Ge && Ge(), he && he.aborted && he.reason instanceof M) {
        const we = he.reason;
        throw we.config = x, X && (we.request = X), ee !== we && Object.defineProperty(we, "cause", {
          __proto__: null,
          value: ee,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), we;
      }
      if (Qe)
        throw X && !Qe.request && (Qe.request = X), Qe;
      if (ee instanceof M)
        throw X && !ee.request && (ee.request = X), ee;
      if (ee && ee.name === "TypeError" && /Load failed|fetch/i.test(ee.message)) {
        const we = new M(
          "Network Error",
          M.ERR_NETWORK,
          x,
          X,
          ee && ee.response
        );
        throw Object.defineProperty(we, "cause", {
          __proto__: null,
          value: ee.cause || ee,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), we;
      }
      throw M.from(ee, ee && ee.code, x, X, ee && ee.response);
    }
  };
}, Ii = /* @__PURE__ */ new Map(), ho = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: o } = t, a = [r, o, n];
  let i = a.length, s = i, f, g, w = Ii;
  for (; s--; )
    f = a[s], g = w.get(f), g === void 0 && w.set(f, g = s ? /* @__PURE__ */ new Map() : qi(t)), w = g;
  return g;
};
ho();
const lr = {
  http: Qa,
  xhr: Oi,
  fetch: {
    get: ho
  }
};
u.forEach(lr, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const Ar = (e) => `- ${e}`, Hi = (e) => u.isFunction(e) || e === null || e === !1;
function zi(e, t) {
  e = u.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const a = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let s;
    if (o = r, !Hi(r) && (o = lr[(s = String(r)).toLowerCase()], o === void 0))
      throw new M(`Unknown adapter '${s}'`);
    if (o && (u.isFunction(o) || (o = o.get(t))))
      break;
    a[s || "#" + i] = o;
  }
  if (!o) {
    const i = Object.entries(a).map(
      ([f, g]) => `adapter ${f} ` + (g === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let s = n ? i.length > 1 ? `since :
` + i.map(Ar).join(`
`) : " " + Ar(i[0]) : "as no adapter specified";
    throw new M(
      "There is no suitable adapter to dispatch the request " + s,
      M.ERR_NOT_SUPPORT
    );
  }
  return o;
}
const go = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: zi,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: lr
};
function Ln(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new sn(null, e);
}
function Nn(e) {
  const t = u.toSafeFlatObject(e);
  return Ln(t), t.headers = st.from(u.getSafeProp(t, "headers")), t.data = $n.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", !1), go.getAdapter(t.adapter || an.adapter, t)(t).then(
    function(o) {
      Ln(t), t.response = o;
      try {
        o.data = $n.call(t, t.transformResponse, o);
      } finally {
        delete t.response;
      }
      return o.headers = st.from(o.headers), o;
    },
    function(o) {
      if (!lo(o) && (Ln(t), o && o.response)) {
        t.response = o.response;
        try {
          o.response.data = $n.call(
            t,
            t.transformResponse,
            o.response
          );
        } finally {
          delete t.response;
        }
        o.response.headers = st.from(o.response.headers);
      }
      return Promise.reject(o);
    }
  );
}
const xn = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  xn[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Lr = {};
xn.transitional = function(t, n, r) {
  function o(a, i) {
    return "[Axios v" + sr + "] Transitional option '" + a + "'" + i + (r ? ". " + r : "");
  }
  return (a, i, s) => {
    if (t === !1)
      throw new M(
        o(i, " has been removed" + (n ? " in " + n : "")),
        M.ERR_DEPRECATED
      );
    return n && !Lr[i] && (Lr[i] = !0, console.warn(
      o(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(a, i, s) : !0;
  };
};
xn.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function Wi(e, t, n) {
  if (typeof e != "object" || e === null)
    throw new M("options must be an object", M.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let o = r.length;
  for (; o-- > 0; ) {
    const a = r[o], i = Object.prototype.hasOwnProperty.call(t, a) ? t[a] : void 0;
    if (i) {
      const s = e[a], f = s === void 0 || i(s, a, e);
      if (f !== !0)
        throw new M(
          "option " + a + " must be " + f,
          M.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new M("Unknown option " + a, M.ERR_BAD_OPTION);
  }
}
const hn = {
  assertOptions: Wi,
  validators: xn
}, it = hn.validators;
let Lt = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new kr(),
      response: new kr()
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
  async request(t, n) {
    try {
      return await this._request(t, n);
    } catch (r) {
      if (r instanceof Error)
        try {
          let o = {};
          Error.captureStackTrace ? Error.captureStackTrace(o) : o = new Error();
          const a = o.stack;
          let i = "";
          if (typeof a == "string") {
            const s = a.indexOf(`
`);
            i = s === -1 ? "" : a.slice(s + 1);
          }
          if (!r.stack)
            r.stack = i;
          else if (i) {
            const s = i.indexOf(`
`), f = s === -1 ? -1 : i.indexOf(`
`, s + 1), g = f === -1 ? "" : i.slice(f + 1);
            String(r.stack).endsWith(g) || (r.stack += `
` + i);
          }
        } catch {
        }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = Ft(this.defaults, n);
    const { transitional: r, paramsSerializer: o, headers: a } = n;
    r !== void 0 && hn.assertOptions(
      r,
      {
        silentJSONParsing: it.transitional(it.boolean),
        forcedJSONParsing: it.transitional(it.boolean),
        clarifyTimeoutError: it.transitional(it.boolean),
        legacyInterceptorReqResOrdering: it.transitional(it.boolean),
        advertiseZstdAcceptEncoding: it.transitional(it.boolean),
        validateStatusUndefinedResolves: it.transitional(it.boolean)
      },
      !1
    ), o != null && (u.isFunction(o) ? n.paramsSerializer = {
      serialize: o
    } : hn.assertOptions(
      o,
      {
        encode: it.function,
        serialize: it.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), hn.assertOptions(
      n,
      {
        baseUrl: it.spelling("baseURL"),
        withXsrfToken: it.spelling("withXSRFToken")
      },
      !0
    ), n.method = (u.getSafeProp(n, "method") || u.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let i = a && u.merge(a.common, a[n.method]);
    a && u.forEach(so.concat("common"), (P) => {
      delete a[P];
    }), n.headers = st.concat(i, a);
    const s = [];
    let f = !0;
    this.interceptors.request.forEach(function(v) {
      if (typeof v.runWhen == "function" && v.runWhen(n) === !1)
        return;
      f = f && v.synchronous;
      const H = n.transitional || ar;
      H && H.legacyInterceptorReqResOrdering ? s.unshift(v.fulfilled, v.rejected) : s.push(v.fulfilled, v.rejected);
    });
    const g = [];
    this.interceptors.response.forEach(function(v) {
      g.push(v.fulfilled, v.rejected);
    });
    let w, R = 0, h;
    if (!f) {
      const P = [Nn.bind(this), void 0];
      for (P.unshift(...s), P.push(...g), h = P.length, w = Promise.resolve(n); R < h; )
        w = w.then(P[R++], P[R++]);
      return w;
    }
    h = s.length;
    let S = n;
    for (; R < h; ) {
      const P = s[R++], v = s[R++];
      try {
        S = P ? P(S) : S;
      } catch (H) {
        if (!v) {
          w = Promise.reject(H);
          break;
        }
        try {
          const x = v.call(this, H);
          u.isThenable(x) && (w = Promise.resolve(x).then(
            () => Nn.call(this, S)
          ));
        } catch (x) {
          w = Promise.reject(x);
        }
        break;
      }
    }
    if (!w)
      try {
        w = Nn.call(this, S);
      } catch (P) {
        w = Promise.reject(P);
      }
    for (R = 0, h = g.length; R < h; )
      w = w.then(g[R++], g[R++]);
    return w;
  }
  getUri(t) {
    t = Ft(this.defaults, t);
    const n = po(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return ro(n, t.params, t.paramsSerializer);
  }
};
u.forEach(["delete", "get", "head", "options"], function(t) {
  Lt.prototype[t] = function(n, r) {
    return this.request(
      Ft(r || {}, {
        method: t,
        url: n,
        data: r && u.hasOwnProp(r, "data") ? r.data : void 0
      })
    );
  };
});
u.forEach(["post", "put", "patch", "query"], function(t) {
  function n(r) {
    return function(a, i, s) {
      return this.request(
        Ft(s || {}, {
          method: t,
          headers: r ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: a,
          data: i
        })
      );
    };
  }
  Lt.prototype[t] = n(), t !== "query" && (Lt.prototype[t + "Form"] = n(!0));
});
let Vi = class wo {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(a) {
      n = a;
    });
    const r = this;
    this.promise.then((o) => {
      if (!r._listeners) return;
      let a = r._listeners.length;
      for (; a-- > 0; )
        r._listeners[a](o);
      r._listeners = null;
    }), this.promise.then = (o) => {
      let a;
      const i = new Promise((s) => {
        r.subscribe(s), a = s;
      }).then(o);
      return i.cancel = function() {
        r.unsubscribe(a);
      }, i;
    }, t(function(a, i, s) {
      r.reason || (r.reason = new sn(a, i, s), n(r.reason));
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
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : this._listeners = [t];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(t) {
    if (!this._listeners)
      return;
    const n = this._listeners.indexOf(t);
    n !== -1 && this._listeners.splice(n, 1);
  }
  toAbortSignal() {
    const t = new AbortController(), n = (r) => {
      t.abort(r);
    };
    return this.subscribe(n), t.signal.unsubscribe = () => this.unsubscribe(n), t.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let t;
    return {
      token: new wo(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function Gi(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function Yi(e) {
  return u.isObject(e) && e.isAxiosError === !0;
}
const gn = {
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
Object.entries(gn).forEach(([e, t]) => {
  gn[t] === void 0 && (gn[t] = e);
});
function yo(e) {
  const t = new Lt(e), n = qr(Lt.prototype.request, t);
  return u.extend(n, Lt.prototype, t, { allOwnKeys: !0 }), u.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(o) {
    return yo(Ft(e, o));
  }, n;
}
const ze = yo(an);
ze.Axios = Lt;
ze.CanceledError = sn;
ze.CancelToken = Vi;
ze.isCancel = lo;
ze.VERSION = sr;
ze.toFormData = _n;
ze.AxiosError = M;
ze.Cancel = ze.CanceledError;
ze.all = function(t) {
  return Promise.all(t);
};
ze.spread = Gi;
ze.isAxiosError = Yi;
ze.mergeConfig = Ft;
ze.AxiosHeaders = st;
ze.formToJSON = (e) => io(u.isHTMLForm(e) ? new FormData(e) : e);
ze.getAdapter = go.getAdapter;
ze.HttpStatusCode = gn;
ze.default = ze;
const {
  Axios: Mu,
  AxiosError: Bu,
  CanceledError: Uu,
  isCancel: qu,
  CancelToken: Iu,
  VERSION: Hu,
  all: zu,
  Cancel: Wu,
  isAxiosError: Vu,
  spread: Gu,
  toFormData: Yu,
  AxiosHeaders: Qu,
  HttpStatusCode: Ju,
  formToJSON: Ku,
  getAdapter: Xu,
  mergeConfig: Zu,
  create: ec
} = ze, Sn = ze.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function Nr() {
  const e = "csrftoken=", n = decodeURIComponent(document.cookie).split(";");
  for (let r of n)
    if (r = r.trim(), r.indexOf(e) === 0)
      return r.substring(e.length);
  return "";
}
Sn.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
Sn.interceptors.response.use(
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
function jr(e, t = {}) {
  const n = Hn(e), r = me(null), o = me(null), a = me(!0), i = Sn.get(n, {
    headers: t
  }).then((s) => (o.value = s.data, a.value = !1, { loading: a, backendError: r, responseData: o })).catch((s) => (r.value = s, a.value = !1, { loading: a, backendError: r, responseData: o }));
  return {
    loading: a,
    backendError: r,
    responseData: o,
    then: (s, f) => i.then(s, f)
  };
}
function Yn(e, t, n = {}) {
  const r = Hn(e), o = me(null), a = me(null), i = me(!0), s = Sn.post(r, Hn(t), {
    headers: n
  }).then((f) => (a.value = f.data, i.value = !1, { loading: i, backendError: o, responseData: a })).catch((f) => (o.value = f, i.value = !1, { loading: i, backendError: o, responseData: a }));
  return {
    loading: i,
    backendError: o,
    responseData: a,
    then: (f, g) => s.then(f, g)
  };
}
const Ht = {
  async wspost(e, t, n = {}) {
    const r = {
      Authorization: "Bearer " + window.service_token
    }, { loading: o, backendError: a, responseData: i } = await Yn(
      window.service_url + e,
      t,
      { ...r, ...n }
    );
    if (a.value)
      throw new Error(a.value);
    return { loading: o, responseData: i };
  },
  async wsget(e, t = {}) {
    const n = {
      Authorization: "Bearer " + window.service_token
    }, { loading: r, backendError: o, responseData: a } = await jr(
      window.service_url + e,
      { ...n, ...t }
    );
    if (o.value)
      throw new Error(o.value);
    return { loading: r, responseData: a };
  },
  async post(e, t, n = {}) {
    const r = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": Nr(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: o, backendError: a, responseData: i } = await Yn(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      t,
      { ...r, ...n }
    );
    if (a.value)
      throw new Error(a.value);
    return { loading: o, responseData: i };
  },
  async get(e, t = {}) {
    const n = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": Nr(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: r, backendError: o, responseData: a } = await jr(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      { ...n, ...t }
    );
    if (o.value)
      throw new Error(o.value);
    return { loading: r, responseData: a };
  }
}, Qi = {
  async getOperationplanDetails(e) {
    return Ht.get("operationplan/?reference=" + encodeURIComponent(e.reference), {});
  },
  async getOperationplanDetailsBatch(e) {
    const t = e.map((n) => "reference=" + encodeURIComponent(n)).join("&");
    return Ht.get("operationplan/?" + t, {});
  },
  async postToEngine(e) {
    const t = {
      Authorization: "Bearer " + window.service_token
    }, { backendError: n } = await Yn(
      (window.svc_url || window.service_url) + "operationplan/",
      e,
      t
    );
    if (n.value)
      throw new Error(n.value);
  },
  async postOperationplanDetails(e) {
    return Ht.wspost("operationplan/", e);
  },
  async exportToERP(e) {
    return Ht.post("erp/upload/", JSON.stringify(e));
  },
  async getKanbanData(e) {
    const t = new URLSearchParams(e).toString(), n = (location.pathname.startsWith(window.url_prefix) ? location.pathname.substring(window.url_prefix.length) : location.pathname) + "?" + t;
    return Ht.get(n.startsWith("/") ? n.substring(1) : n, {});
  },
  async getCalendarData(e) {
    return Ht.get(e, {});
  }
};
function jn(e, t) {
  const n = { key: e, fallback: t };
  return document.dispatchEvent(new CustomEvent("preferences:get", { detail: n })), n.value;
}
function Fn(e) {
  document.dispatchEvent(new CustomEvent("preferences:set", { detail: { patch: e } }));
}
const Ji = 864e5;
function En() {
  return typeof window < "u" ? window.moment : void 0;
}
function Yt(e) {
  const t = En();
  if (!t) return null;
  const n = t(e);
  return typeof n.locale == "function" ? n.locale("en") : n;
}
function bn(e) {
  return String(e).padStart(2, "0");
}
function Fr(e) {
  const t = En();
  return t ? t(e).format("YYYY-MM-DD HH:MM:SS") : `${e.getFullYear()}-${bn(e.getMonth() + 1)}-${bn(e.getDate())} 00:00:00`;
}
function zt(e) {
  const t = new Date(e);
  return t.setHours(0, 0, 0, 0), t;
}
function Rt(e, t) {
  return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function Mn(e) {
  return `${e.getFullYear()}-${bn(e.getMonth() + 1)}-${bn(e.getDate())}`;
}
const Ki = {
  calendarmonth: { months: 1 },
  calendarweek: { days: 7 },
  calendarday: { days: 1 }
};
function Xi(e, t, n) {
  const r = Ki[e] || { days: 1 }, o = new Date(t), a = o.getFullYear() + n * (r.years || 0), i = o.getMonth() + n * (r.months || 0), s = o.getDate() + n * (r.days || 0);
  if (o.setFullYear(a, i, s), e === "calendarmonth") {
    const f = new Date(a, i + 1, 1);
    if (f.getTime() <= o.getTime())
      return new Date(f - Ji);
  }
  return o;
}
function Zi(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = new Date(t, n, 1), o = 1 - r.getDay(), a = o > 0 ? 7 - o : -o, i = new Date(r);
  a > 0 && i.setDate(-a + 1);
  const s = new Date(i);
  return s.setDate(s.getDate() + 42), { start: i, end: s };
}
function es(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate(), o = e.getDay(), a = new Date(t, n, r - o), i = new Date(t, n, r - o + 7);
  return { start: a, end: i };
}
function ts(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate();
  return { start: new Date(t, n, r), end: new Date(t, n, r + 1) };
}
function ns(e, t) {
  return e === "calendarmonth" ? Zi(t) : e === "calendarweek" ? es(t) : ts(t);
}
function Bn(e, t) {
  const n = new Array(t), r = new Date(e);
  r.setHours(12);
  let o = 0;
  for (; o < t; )
    n[o++] = new Date(r), r.setDate(r.getDate() + 1);
  return n;
}
function bo(e) {
  const t = new Date(e.getFullYear(), 0, 1).getDay(), n = new Date(
    e.getFullYear(),
    0,
    (t <= 4 ? 5 : 12) - t
  ), o = new Date(
    e.getFullYear(),
    e.getMonth(),
    e.getDate() + (4 - e.getDay())
  ) - n;
  return 1 + Math.round(o / 6048e5);
}
function rs(e) {
  const t = e.start, n = t.getDate(), r = (t.getMonth() + (n !== 1 ? 1 : 0)) % 12, o = t.getFullYear() + (n !== 1 && r === 0 ? 1 : 0), a = new Date(o, r, 1), i = Yt(a);
  return i ? i.format("MMMM YYYY") : a.toDateString();
}
function os(e) {
  const t = Yt(e.start);
  return `${t ? t.format("MMMM YYYY") : e.start.toDateString()}, Week ${bo(e.start)}`;
}
function as(e) {
  const t = Yt(e.start);
  return t ? t.format("MMMM DD, YYYY") : e.start.toDateString();
}
function is(e, t) {
  return e === "calendarmonth" ? rs(t) : e === "calendarweek" ? os(t) : as(t);
}
function ss(e) {
  const t = Yt(e);
  return t ? t.format("ddd") : e.toDateString().slice(0, 3);
}
function ls(e) {
  const t = Yt(e);
  return t ? t.format("D") : String(e.getDate());
}
function ds(e) {
  const t = Yt(e);
  return t ? t.format("ddd D") : e.toDateString();
}
function vo(e) {
  if (!e) return "";
  const t = En();
  return t ? t(e).format(window.dateformat || "YYYY-MM-DD") : new Date(e).toLocaleDateString();
}
function us(e) {
  if (!e) return "";
  const t = En();
  if (!t) return new Date(e).toLocaleString();
  const n = t(e);
  return n.year() > 1971 ? n.format(window.datetimeformat || "YYYY-MM-DD HH:mm:ss") : "";
}
function Qn(e, t = 6) {
  if (e == null || e === "") return "";
  const n = typeof window < "u" ? window.grid : void 0;
  if (n && typeof n.formatNumber == "function") return n.formatNumber(e, t);
  const r = Number(e);
  return Number.isNaN(r) ? String(e) : String(r);
}
function cs(e) {
  if (e.color === void 0 || e.color === "") return [void 0, ""];
  const t = parseInt(e.color);
  if (e.inventory_item || e.leadtime) {
    if (!Number.isNaN(t))
      return t >= 100 && t < 999999 ? ["rgba(0,128,0,0.5)", Math.round(e.computed_color) + "%"] : t === 0 ? ["rgba(255,0,0,0.5)", Math.round(e.computed_color) + "%"] : t === 999999 ? [void 0, ""] : [
        "rgba(255," + Math.round(t / 100 * 255) + ",0,0.5)",
        Math.round(e.computed_color) + "%"
      ];
  } else {
    let n = Math.round(parseInt(e.delay) / 8640) / 10;
    if (Number.isNaN(n) && (n = Math.round(parseInt(e.operationplan__delay) / 8640) / 10), parseInt(e.criticality) === 999 || parseInt(e.operationplan__criticality) === 999)
      return [void 0, ""];
    if (n < 0)
      return ["rgba(0,128,0,0.5)", -n + " " + pn("days early")];
    if (n === 0)
      return ["rgba(0,128,0,0.5)", pn("on time")];
    if (n > 0)
      return t > 100 || t < 0 ? ["rgba(255,0,0,0.5)", n + " " + pn("days late")] : [
        "rgba(255," + Math.round(t / 100 * 255) + ",0,0.5)",
        n + " " + pn("days late")
      ];
  }
  return [void 0, ""];
}
function pn(e) {
  try {
    if (typeof window < "u" && typeof window.gettext == "function")
      return window.gettext(e);
  } catch {
  }
  return e;
}
function Mt(e) {
  return e.startdate || e.operationplan__startdate || null;
}
function vn(e) {
  return e.enddate || e.operationplan__enddate || null;
}
function ps(e, t) {
  const n = Mt(e);
  if (!n) return !1;
  const r = new Date(n);
  return t instanceof Date ? Rt(r, t) : Rt(r, t.date);
}
function fs(e, t) {
  let n = vn(e);
  if (!n) return !1;
  n = new Date(n);
  const r = Mt(e);
  return r && n > new Date(r) && (n = new Date(n - 1)), t instanceof Date ? Rt(n, t) : Rt(n, t.date);
}
function ms(e, t, n, r = null) {
  const o = t instanceof Date ? t : t.date, a = Mt(e), i = vn(e), s = () => {
    if (!i) return null;
    const f = new Date(i);
    return a && f > new Date(a) ? new Date(f - 1) : f;
  };
  switch (n) {
    case "start":
      return a ? Rt(new Date(a), o) : !1;
    case "end": {
      const f = s();
      return f ? Rt(f, o) : !1;
    }
    case "start_end": {
      const f = s();
      return (a ? Rt(new Date(a), o) : !1) || (f ? Rt(f, o) : !1);
    }
    case "duration": {
      const f = r && r.start ? new Date(r.start) : null, g = a ? new Date(a) : f ? new Date(f) : null;
      if (!g) return !1;
      const w = f && g < f ? new Date(f) : g, R = i ? new Date(i) : new Date(g);
      let h = R;
      R > g && (h = new Date(R.getTime() - 1));
      const S = zt(w), P = zt(h), v = zt(new Date(o));
      return v.getTime() >= S.getTime() && v.getTime() <= P.getTime();
    }
    default:
      return !0;
  }
}
function hs(e, t) {
  const n = Mt(e) ? new Date(Mt(e)) : null, r = vn(e) ? new Date(vn(e)) : null, o = t.start, a = t.end;
  return !((r || n) <= o || (n || r) >= a);
}
function gs(e, t) {
  const n = Mt(e), r = Mt(t);
  return (n ? new Date(n).getTime() : 0) - (r ? new Date(r).getTime() : 0);
}
const ws = ["value"], ys = ["value"], bs = ["value"], vs = ["value"], ks = { key: 1 }, ht = {
  __name: "CardField",
  props: {
    opplan: { type: Object, required: !0 },
    field: { type: String, required: !0 },
    kind: { type: String, default: "quantity" },
    editable: { type: Boolean, default: !1 },
    changeCard: { type: Function, required: !0 }
  },
  setup(e) {
    const t = e, n = me(void 0), r = Oe(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__" + t.field) ? "operationplan__" + t.field : t.field
    ), o = Oe(() => !!t.opplan.selected), a = Oe(() => !!(t.opplan.__dirty && t.opplan.__dirty[r.value])), i = Oe(() => t.opplan[r.value]), s = Oe(() => t.kind !== "remark" ? !0 : !!(i.value || t.editable && o.value)), f = Oe(() => t.kind === "quantity" ? Qn(i.value !== void 0 ? i.value : 0) : t.kind === "datetime" ? us(i.value) : vo(i.value));
    function g(h) {
      return String(h).padStart(2, "0");
    }
    function w(h) {
      if (!h) return "";
      const S = new Date(h);
      if (Number.isNaN(S.getTime())) return "";
      const P = `${S.getFullYear()}-${g(S.getMonth() + 1)}-${g(S.getDate())}`;
      return t.kind === "date" ? P : `${P}T${g(S.getHours())}:${g(S.getMinutes())}`;
    }
    function R(h) {
      t.changeCard(t.opplan, r.value, n.value, h);
    }
    return (h, S) => s.value ? (b(), _("p", {
      key: 0,
      class: He({ dirty: a.value })
    }, [
      e.editable && o.value ? (b(), _(Le, { key: 0 }, [
        e.kind === "quantity" ? (b(), _("input", {
          key: 0,
          class: "form-control",
          type: "number",
          step: "0",
          min: "0",
          value: i.value,
          onFocus: S[0] || (S[0] = (P) => n.value = i.value),
          onChange: S[1] || (S[1] = (P) => R(P.target.value))
        }, null, 40, ws)) : e.kind === "date" ? (b(), _("input", {
          key: 1,
          class: "form-control",
          type: "date",
          value: w(i.value),
          onFocus: S[2] || (S[2] = (P) => n.value = i.value),
          onChange: S[3] || (S[3] = (P) => R(P.target.value))
        }, null, 40, ys)) : e.kind === "datetime" ? (b(), _("input", {
          key: 2,
          class: "form-control",
          type: "datetime-local",
          value: w(i.value),
          onFocus: S[4] || (S[4] = (P) => n.value = i.value),
          onChange: S[5] || (S[5] = (P) => R(P.target.value))
        }, null, 40, bs)) : (b(), _("input", {
          key: 3,
          class: "form-control",
          value: i.value,
          onFocus: S[6] || (S[6] = (P) => n.value = i.value),
          onChange: S[7] || (S[7] = (P) => R(P.target.value))
        }, null, 40, vs))
      ], 64)) : (b(), _("span", ks, q(f.value), 1))
    ], 2)) : ne("", !0);
  }
}, _s = ["data-reference", "draggable"], xs = { key: 0 }, Ss = {
  key: 0,
  class: "badge bg-danger float-end"
}, Es = {
  key: 1,
  class: "fa fa-step-backward"
}, Os = ["title"], Rs = {
  key: 2,
  class: "fa fa-step-forward"
}, Ds = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Cs = ["title", "onClick"], Ts = ["title", "onClick"], Ps = ["href"], $s = { key: 0 }, As = ["href"], Ls = ["href"], Ns = { key: 1 }, js = {
  key: 0,
  class: "badge bg-danger float-end"
}, Fs = {
  key: 1,
  class: "fa fa-step-backward"
}, Ms = ["title"], Bs = {
  key: 2,
  class: "fa fa-step-forward"
}, Us = {
  key: 4,
  class: "btn-group",
  role: "group"
}, qs = ["title", "onClick"], Is = ["title", "onClick"], Hs = ["href"], zs = { key: 0 }, Ws = ["href"], Vs = ["href"], Gs = { key: 2 }, Ys = {
  key: 0,
  class: "badge bg-danger float-end"
}, Qs = {
  key: 1,
  class: "fa fa-step-backward"
}, Js = ["title"], Ks = {
  key: 2,
  class: "fa fa-step-forward"
}, Xs = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Zs = ["title", "onClick"], el = ["title", "onClick"], tl = { key: 0 }, nl = ["href"], rl = { key: 1 }, ol = ["href"], al = { key: 2 }, il = {
  key: 3,
  "data-no-drag": ""
}, sl = ["title"], ll = ["href"], dl = { key: 0 }, ul = {
  key: 4,
  "data-no-drag": ""
}, cl = ["title"], pl = { key: 0 }, fl = ["href"], ml = { key: 1 }, hl = ["href"], Un = {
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
    const t = e, n = ["proposed", "approved", "confirmed", "completed", "closed"], r = Oe(() => t.opplan.type || t.opplan.operationplan__type), o = Oe(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__status")
    ), a = Oe(() => t.editable && !!t.opplan.selected);
    function i(P) {
      return te(P);
    }
    function s(P, v) {
      return ps(P, v);
    }
    function f(P, v) {
      return fs(P, v);
    }
    function g(P) {
      switch (P) {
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
    const w = Oe(
      () => g(t.opplan.status || t.opplan.operationplan__status)
    );
    function R(P) {
      return typeof window < "u" && typeof window.admin_escape == "function" ? window.admin_escape(P) : encodeURIComponent(P ?? "");
    }
    function h(P, v) {
      return `${typeof window < "u" && window.url_prefix || ""}/detail/input/${P}/${R(v)}/`;
    }
    function S(P, v, H) {
      t.changeCard(t.opplan, P, v, H);
    }
    return (P, v) => (b(), _("div", {
      class: He(["card", {
        "calendar-event-inner": (e.mode === "calendarweek" || e.mode === "calendarday") && e.calendarmode === "duration",
        active: !!e.opplan.selected,
        dirty: !!e.opplan.dirty
      }]),
      style: $t({ "overflow-y": "hidden", "background-color": e.opplan.color }),
      "data-reference": e.opplan.id || e.opplan.reference,
      draggable: e.editable
    }, [
      r.value === "PO" ? (b(), _("div", xs, [
        d("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (b(), _("span", Ss, q(i("unsaved")), 1)) : ne("", !0),
          s(e.opplan, e.dt) ? (b(), _("i", Es)) : ne("", !0),
          v[11] || (v[11] = ue("  ", -1)),
          d("i", {
            class: "fa fa-shopping-cart",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Purchase Order")
          }, null, 8, Os),
          v[12] || (v[12] = ue("  ", -1)),
          d("strong", null, q(e.opplan.operationplan__reference || e.opplan.reference), 1),
          v[13] || (v[13] = ue("  ", -1)),
          f(e.opplan, e.dt) ? (b(), _("i", Rs)) : ne("", !0),
          v[14] || (v[14] = ue("  ", -1)),
          a.value ? ne("", !0) : (b(), _("i", {
            key: 3,
            class: He(w.value),
            "aria-hidden": "true"
          }, null, 2)),
          a.value ? (b(), _("span", Ds, [
            (b(), _(Le, null, ot(n, (H) => (b(), _(Le, { key: H }, [
              o.value ? (b(), _("button", {
                key: 1,
                type: "button",
                class: He(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === H }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(H),
                onClick: Be((x) => S("operationplan__status", e.opplan.operationplan__status, H), ["stop"])
              }, [
                d("i", {
                  class: He(g(H))
                }, null, 2)
              ], 10, Ts)) : (b(), _("button", {
                key: 0,
                type: "button",
                class: He(["btn btn-sm btn-primary", { active: e.opplan.status === H }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(H),
                onClick: Be((x) => S("status", e.opplan.status, H), ["stop"])
              }, [
                d("i", {
                  class: He(g(H))
                }, null, 2)
              ], 10, Cs))
            ], 64))), 64))
          ])) : ne("", !0)
        ]),
        d("p", null, [
          ue(q(e.opplan.item__name || e.opplan.item) + "  ", 1),
          d("a", {
            href: h("item", e.opplan.item__name || e.opplan.item),
            onClick: v[0] || (v[0] = Be(() => {
            }, ["stop"]))
          }, [...v[15] || (v[15] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ps)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (b(), _("p", $s, q(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ne("", !0),
        d("p", null, [
          ue(q(e.opplan.location) + "  ", 1),
          d("a", {
            href: h("location", e.opplan.location),
            onClick: v[1] || (v[1] = Be(() => {
            }, ["stop"]))
          }, [...v[16] || (v[16] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, As)
        ]),
        d("p", null, [
          ue(q(e.opplan.operationplan__supplier || e.opplan.supplier) + "  ", 1),
          d("a", {
            href: h("supplier", e.opplan.supplier),
            onClick: v[2] || (v[2] = Be(() => {
            }, ["stop"]))
          }, [...v[17] || (v[17] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ls)
        ]),
        rt(ht, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        rt(ht, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        rt(ht, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        rt(ht, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "DO" ? (b(), _("div", Ns, [
        d("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (b(), _("span", js, q(i("unsaved")), 1)) : ne("", !0),
          s(e.opplan, e.dt) ? (b(), _("i", Fs)) : ne("", !0),
          v[18] || (v[18] = ue("  ", -1)),
          d("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Distribution Order")
          }, null, 8, Ms),
          v[19] || (v[19] = ue("  ", -1)),
          d("strong", null, q(e.opplan.operationplan__reference || e.opplan.reference), 1),
          v[20] || (v[20] = ue("  ", -1)),
          f(e.opplan, e.dt) ? (b(), _("i", Bs)) : ne("", !0),
          v[21] || (v[21] = ue("  ", -1)),
          a.value ? ne("", !0) : (b(), _("i", {
            key: 3,
            class: He(w.value),
            "aria-hidden": "true"
          }, null, 2)),
          a.value ? (b(), _("span", Us, [
            (b(), _(Le, null, ot(n, (H) => (b(), _(Le, { key: H }, [
              o.value ? (b(), _("button", {
                key: 1,
                type: "button",
                class: He(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === H }]),
                title: i(H),
                onClick: Be((x) => S("operationplan__status", e.opplan.operationplan__status, H), ["stop"])
              }, [
                d("i", {
                  class: He(g(H))
                }, null, 2)
              ], 10, Is)) : (b(), _("button", {
                key: 0,
                type: "button",
                class: He(["btn btn-sm btn-primary", { active: e.opplan.status === H }]),
                title: i(H),
                onClick: Be((x) => S("status", e.opplan.status, H), ["stop"])
              }, [
                d("i", {
                  class: He(g(H))
                }, null, 2)
              ], 10, qs))
            ], 64))), 64))
          ])) : ne("", !0)
        ]),
        d("p", null, [
          ue(q(e.opplan.item__name || e.opplan.item) + "  ", 1),
          d("a", {
            href: h("item", e.opplan.item__name || e.opplan.item),
            onClick: v[3] || (v[3] = Be(() => {
            }, ["stop"]))
          }, [...v[22] || (v[22] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Hs)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (b(), _("p", zs, q(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ne("", !0),
        d("p", null, [
          ue(q(e.opplan.operationplan__origin || e.opplan.origin) + "  ", 1),
          d("a", {
            href: h("location", e.opplan.operationplan__origin || e.opplan.origin),
            onClick: v[4] || (v[4] = Be(() => {
            }, ["stop"]))
          }, [...v[23] || (v[23] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ws)
        ]),
        d("p", null, [
          ue(q(e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location) + "  ", 1),
          d("a", {
            href: h(
              "location",
              e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location
            ),
            onClick: v[5] || (v[5] = Be(() => {
            }, ["stop"]))
          }, [...v[24] || (v[24] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Vs)
        ]),
        rt(ht, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        rt(ht, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        rt(ht, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        rt(ht, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "MO" || r.value === "WO" ? (b(), _("div", Gs, [
        d("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (b(), _("span", Ys, q(i("unsaved")), 1)) : ne("", !0),
          s(e.opplan, e.dt) ? (b(), _("i", Qs)) : ne("", !0),
          v[25] || (v[25] = ue("  ", -1)),
          d("i", {
            class: "fa fa-wrench",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Manufacturing Order")
          }, null, 8, Js),
          v[26] || (v[26] = ue("  ", -1)),
          d("strong", null, q(e.opplan.operationplan__reference || e.opplan.reference), 1),
          v[27] || (v[27] = ue("  ", -1)),
          f(e.opplan, e.dt) ? (b(), _("i", Ks)) : ne("", !0),
          v[28] || (v[28] = ue("  ", -1)),
          a.value ? ne("", !0) : (b(), _("i", {
            key: 3,
            class: He(w.value),
            "aria-hidden": "true"
          }, null, 2)),
          a.value ? (b(), _("span", Xs, [
            (b(), _(Le, null, ot(n, (H) => (b(), _(Le, { key: H }, [
              o.value ? (b(), _("button", {
                key: 1,
                type: "button",
                class: He(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === H }]),
                title: i(H),
                onClick: Be((x) => S("operationplan__status", e.opplan.operationplan__status, H), ["stop"])
              }, [
                d("i", {
                  class: He(g(H))
                }, null, 2)
              ], 10, el)) : (b(), _("button", {
                key: 0,
                type: "button",
                class: He(["btn btn-sm btn-primary", { active: e.opplan.status === H }]),
                title: i(H),
                onClick: Be((x) => S("status", e.opplan.status, H), ["stop"])
              }, [
                d("i", {
                  class: He(g(H))
                }, null, 2)
              ], 10, Zs))
            ], 64))), 64))
          ])) : ne("", !0)
        ]),
        e.opplan.item__name || e.opplan.operationplan__item__name ? (b(), _("p", tl, [
          ue(q(e.opplan.item__name || e.opplan.operationplan__item__name) + "  ", 1),
          d("a", {
            href: h("item", e.opplan.item__name || e.opplan.operationplan__item__name),
            onClick: v[6] || (v[6] = Be(() => {
            }, ["stop"]))
          }, [...v[29] || (v[29] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, nl)
        ])) : ne("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (b(), _("p", rl, q(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ne("", !0),
        d("p", null, [
          ue(q(e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation) + "  ", 1),
          d("a", {
            href: h(
              "operation",
              e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation
            ),
            onClick: v[7] || (v[7] = Be(() => {
            }, ["stop"]))
          }, [...v[30] || (v[30] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, ol)
        ]),
        e.opplan.operation__description || e.opplan.operationplan__operation__description ? (b(), _("p", al, q(e.opplan.operation__description || e.opplan.operationplan__operation__description) + "  ", 1)) : ne("", !0),
        rt(ht, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        rt(ht, {
          field: "quantity_completed",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        rt(ht, {
          field: "startdate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        rt(ht, {
          field: "enddate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        rt(ht, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "STCK" ? (b(), _("div", il, [
        d("p", null, [
          d("i", {
            class: "fa fa-box",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Stock")
          }, null, 8, sl),
          v[32] || (v[32] = ue("  ", -1)),
          d("strong", null, q(e.opplan.item__name) + " @ " + q(e.opplan.location), 1),
          v[33] || (v[33] = ue("  ", -1)),
          d("a", {
            href: h("buffer", (e.opplan.item__name || e.opplan.item) + " @ " + e.opplan.location),
            onClick: v[8] || (v[8] = Be(() => {
            }, ["stop"]))
          }, [...v[31] || (v[31] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, ll)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (b(), _("p", dl, q(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ne("", !0),
        d("p", null, q(O(Qn)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : r.value === "DLVR" ? (b(), _("div", ul, [
        d("p", null, [
          d("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Delivery")
          }, null, 8, cl),
          v[34] || (v[34] = ue("  ", -1)),
          d("strong", null, q(e.opplan.demands && e.opplan.demands[0] ? e.opplan.demands[0][1] : ""), 1)
        ]),
        e.opplan.item__name ? (b(), _("p", pl, [
          ue(q(e.opplan.item) + "  ", 1),
          d("a", {
            href: h("item", e.opplan.item__name),
            onClick: v[9] || (v[9] = Be(() => {
            }, ["stop"]))
          }, [...v[35] || (v[35] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, fl)
        ])) : ne("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (b(), _("p", ml, q(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ne("", !0),
        d("p", null, [
          ue(q(e.opplan.location) + "  ", 1),
          d("a", {
            href: h("location", e.opplan.location),
            onClick: v[10] || (v[10] = Be(() => {
            }, ["stop"]))
          }, [...v[36] || (v[36] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, hl)
        ]),
        d("p", null, q(O(vo)(e.opplan.operationplan__enddate || e.opplan.enddate)), 1),
        d("p", null, q(O(Qn)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : ne("", !0)
    ], 14, _s));
  }
}, gl = {
  key: 0,
  class: "text-center mt-3"
}, wl = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, yl = { key: 2 }, bl = { class: "row calendar-navbar" }, vl = { class: "col-auto me-auto ver-align-middle" }, kl = { key: 0 }, _l = {
  class: "dropdown-toggle form-control",
  style: { width: "auto" },
  type: "button",
  name: "grouping",
  "data-bs-toggle": "dropdown"
}, xl = {
  class: "dropdown-menu",
  "aria-labelledby": "grouping"
}, Sl = ["onClick"], El = { class: "col-1 hor-align-right ver-align-middle" }, Ol = { class: "calendar-header col-2" }, Rl = { class: "badge bg-primary" }, Dl = {
  key: 0,
  style: { "font-size": "65%" }
}, Cl = { class: "col-1 alignleft ver-align-middle" }, Tl = { class: "col-auto ms-auto ver-align-middle" }, Pl = { class: "dropdown" }, $l = {
  class: "form-control dropdown-toggle w-auto",
  type: "button",
  "aria-expanded": "false",
  name: "calmode",
  "data-bs-toggle": "dropdown"
}, Al = {
  class: "dropdown-menu",
  "aria-labelledby": "calmode"
}, Ll = { key: 0 }, Nl = { class: "table table-bordered table-fixed monthview-datetable" }, jl = {
  class: "calendar-week-column text-center",
  title: "week number"
}, Fl = { class: "table table-bordered table-fixed monthview-datetable" }, Ml = ["data-row"], Bl = ["rowspan"], Ul = { class: "calendar-week-column text-center" }, ql = ["data-date", "onDrop"], Il = ["onClick", "onDragstart"], Hl = { key: 1 }, zl = { class: "table table-bordered table-fixed weekview-header" }, Wl = { class: "table table-bordered table-fixed" }, Vl = ["data-row"], Gl = { key: 0 }, Yl = ["data-date", "onDrop"], Ql = ["onClick", "onDragstart"], Jl = { key: 2 }, Kl = { class: "table table-bordered table-fixed" }, Xl = ["data-row"], Zl = { key: 0 }, ed = ["data-date"], td = ["onClick"], nd = {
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
    const t = e, n = Oe(() => "calendar" + t.calendarMode), r = me(!0), o = me(null), a = me([]), i = me(0), s = me(null), f = me(Ie()), g = me(!0), w = me({}), R = Oe(() => Object.keys(w.value).length > 0), h = typeof window < "u" && window.preferences || {}, S = me(h.grouping ?? jn("grouping", null) ?? null), P = me(h.groupingdir || jn("groupingdir", "asc") || "asc"), v = me(
      h.calendarmode || jn("calendarmode", null) || t.defaultCalendarmode || "duration"
    ), H = Oe(() => ({
      start: te("View start events"),
      end: te("View end events"),
      start_end: te("View start and end events"),
      duration: te("View full duration")
    }));
    function x() {
      if (t.anchorDate) {
        const k = new Date(t.anchorDate);
        if (!Number.isNaN(k.getTime())) return zt(k);
      }
      if (typeof window < "u" && window.currentdate) {
        const k = new Date(window.currentdate);
        if (!Number.isNaN(k.getTime())) return zt(k);
      }
      return zt(/* @__PURE__ */ new Date());
    }
    const j = me(x()), B = Oe(() => ns(n.value, j.value)), Y = Oe(() => is(n.value, B.value)), de = Oe(() => B.value.start), _e = Oe(() => Bn(B.value.start, 7).map((k) => ss(k))), se = Oe(
      () => Bn(B.value.start, 7).map((k) => ({
        date: k,
        key: Mn(k),
        label: ds(k)
      }))
    ), Ne = Oe(() => {
      const k = Bn(B.value.start, 42), m = B.value.start, $ = m.getDate(), N = (m.getMonth() + ($ !== 1 ? 1 : 0)) % 12, oe = k.map((le) => ({
        date: le,
        key: Mn(le),
        label: ls(le),
        secondary: le.getMonth() !== N
      })), ie = [];
      for (let le = 0; le < 6; le++) {
        const Ce = oe.slice(le * 7, le * 7 + 7);
        ie.push({ days: Ce, week: bo(Ce[3].date) });
      }
      return ie;
    }), Q = Oe(() => a.value.filter((k) => hs(k, B.value))), K = Oe(() => {
      if (!S.value) return ["dummy"];
      const k = [];
      for (const m of Q.value) {
        const $ = m[S.value];
        $ !== void 0 && !k.includes($) && k.push($);
      }
      return P.value === "desc" ? k.sort().reverse() : k.sort();
    });
    function re(k, m) {
      return k instanceof Date ? Q.value.filter(
        ($) => (!S.value || ($[S.value] || "") === (m || "")) && ms($, k, v.value, B.value)
      ).sort(gs) : [];
    }
    function Ie() {
      try {
        const k = document.createElement("div");
        k.style.visibility = "hidden", k.style.width = "100px", k.style.msOverflowStyle = "scrollbar", document.body.appendChild(k);
        const m = k.offsetWidth;
        k.style.overflow = "scroll";
        const $ = document.createElement("div");
        $.style.width = "100%", k.appendChild($);
        const N = $.offsetWidth;
        return k.parentNode.removeChild(k), m - N;
      } catch {
        return 0;
      }
    }
    function Re(k) {
      if (t.height)
        return Math.max(150, t.height - k);
      const m = typeof window < "u" && window.preferences || {}, $ = typeof window < "u" ? window.jQuery : void 0;
      if (m.details && m.details !== "bottom" && $) {
        const N = $("#content-main");
        return Math.max(150, $(window).height() - N.offset().top - k - 40);
      } else if (m && m.height)
        return m.height - k;
      return 220 - k;
    }
    function De() {
      const k = t.store && t.store.base || "/spa", m = t.store && t.store.prefix || "";
      return t.reportPath === k || t.reportPath.startsWith(k + "/") ? m + t.reportPath.slice(k.length) : m + t.reportPath;
    }
    function Ue(k) {
      const m = { ...k };
      return m.type = m.operationplan__type || m.type || (typeof window < "u" ? window.default_operationplan_type : void 0), Object.prototype.hasOwnProperty.call(m, "enddate") && (m.enddate = new Date(m.enddate)), Object.prototype.hasOwnProperty.call(m, "operationplan__enddate") && (m.operationplan__enddate = new Date(m.operationplan__enddate), m.enddate = m.operationplan__enddate), Object.prototype.hasOwnProperty.call(m, "startdate") && (m.startdate = new Date(m.startdate)), Object.prototype.hasOwnProperty.call(m, "operationplan__startdate") && (m.operationplan__startdate = new Date(m.operationplan__startdate), m.startdate = m.operationplan__startdate), Object.prototype.hasOwnProperty.call(m, "quantity") && (m.quantity = parseFloat(m.quantity)), Object.prototype.hasOwnProperty.call(m, "operationplan__quantity") && (m.operationplan__quantity = parseFloat(m.operationplan__quantity)), Object.prototype.hasOwnProperty.call(m, "quantity_completed") && (m.quantity_completed = parseFloat(m.quantity_completed)), Object.prototype.hasOwnProperty.call(m, "operationplan__quantity_completed") && (m.operationplan__quantity_completed = parseFloat(m.operationplan__quantity_completed)), Object.prototype.hasOwnProperty.call(m, "operationplan__status") && (m.status = m.operationplan__status), Object.prototype.hasOwnProperty.call(m, "operationplan__origin") && (m.origin = m.operationplan__origin), [m.color, m.inventory_status] = cs(m), m.id === void 0 && m.operationplan__reference !== void 0 && (m.id = m.operationplan__reference), m.reference === void 0 && m.operationplan__reference !== void 0 && (m.reference = m.operationplan__reference), m;
    }
    async function D() {
      r.value = !0, o.value = null;
      try {
        const k = t.search || "", m = new URLSearchParams(k.startsWith("?") ? k.slice(1) : k);
        m.set("format", "calendar"), m.set("calendarstart", Fr(B.value.start)), m.set("calendarend", Fr(B.value.end));
        const $ = typeof window < "u" && window.preferences || {};
        if (!m.has("sidx") && $.sidx && m.set("sidx", $.sidx), !m.has("sord") && $.sord && m.set("sord", $.sord), !m.has("filters")) {
          const U = typeof window < "u" && (window.thefilter || window.initialfilter) || null;
          U && m.set("filters", typeof U == "string" ? U : JSON.stringify(U));
        }
        const N = `${De()}?${m.toString()}`.replace(/^\//, ""), oe = await Qi.getCalendarData(N), ie = oe && oe.responseData ? oe.responseData : oe, le = ie && ie.value !== void 0 ? ie.value : ie, Ce = le && le.rows || [];
        i.value = le && le.records || Ce.length, a.value = Ce.map(Ue).filter((U) => U.reference || U.id), s.value && !a.value.some((U) => U === s.value) && (s.value = null);
      } catch (k) {
        o.value = k;
      } finally {
        r.value = !1;
      }
    }
    function T(k) {
      j.value = Xi(n.value, j.value, k), D();
    }
    function G(k) {
      S.value = k, Fn({ grouping: k }), D();
    }
    function ye(k) {
      P.value = k, Fn({ groupingdir: k });
    }
    function Z(k) {
      v.value = k, Fn({ calendarmode: k });
    }
    function he() {
      if (typeof document > "u") return;
      const k = document.getElementById("save"), m = document.getElementById("undo");
      k && (k.classList.remove("btn-primary", "btn-danger"), k.classList.add("btn-danger"), k.disabled = !1), m && (m.classList.remove("btn-primary", "btn-danger"), m.classList.add("btn-danger"), m.disabled = !1);
    }
    function X(k, m, $, N) {
      Object.prototype.hasOwnProperty.call(k, m + "Original") || (k[m + "Original"] = $), k.dirty = !0, k.__dirty || (k.__dirty = {}), k.__dirty[m] = !0, N !== void 0 && (k[m] = N);
      const oe = k.id || k.reference;
      jo(oe, m, N, {
        hasOperationplanReference: Object.prototype.hasOwnProperty.call(
          k,
          "operationplan__reference"
        )
      }), he();
    }
    function Ge(k) {
      if (s.value) {
        if (s.value.reference && s.value.reference === k.reference && k.selected || s.value.operationplan__reference && s.value.operationplan__reference === k.reference && k.selected)
          return;
        delete s.value.selected;
      }
      k.selected = !0, s.value = k;
      const m = k.reference || k.id, $ = typeof document < "u" ? document.getElementById("app") : null;
      $ && $.dispatchEvent(
        new CustomEvent("singleSelect", {
          detail: {
            execute: "displayInfo",
            reference: m,
            selectedRows: [m],
            selectedReferences: [m],
            status: !0
          }
        })
      );
      for (const N of ["delete_selected", "copy_selected", "edit_selected"]) {
        const oe = document.getElementById(N);
        oe && (oe.disabled = !1);
      }
    }
    function We(k, m, $) {
      if (!t.editable || t.calendarMode === "day") {
        k.preventDefault();
        return;
      }
      k.dataTransfer.effectAllowed = "move", k.dataTransfer.setData("dragstart", $), k.dataTransfer.setData("dragreference", String(m.id || m.reference));
      const N = k.target && k.target.closest ? k.target.closest("[data-row]") : null;
      k.dataTransfer.setData("dragrow", N ? N.getAttribute("data-row") : ""), k.stopPropagation();
    }
    function Qe(k, m) {
      if (!t.editable || t.calendarMode === "day") return;
      const $ = new Date(k.dataTransfer.getData("dragstart")), N = new Date(m), oe = k.dataTransfer.getData("dragreference"), ie = k.dataTransfer.getData("dragrow"), le = k.target && k.target.closest ? k.target.closest("[data-row]") : null;
      let Ce = le ? le.getAttribute("data-row") : ie;
      if (S.value === "resource" && ie === Ce && $.getTime() === N.getTime()) {
        k.preventDefault();
        return;
      } else if (S.value !== "resource" && $.getTime() === N.getTime()) {
        k.preventDefault(), Ce = ie;
        return;
      }
      for (const U of a.value) {
        if ((U.id || U.reference) != oe) continue;
        const V = (J) => Object.prototype.hasOwnProperty.call(U, J), xe = qe(U, $), A = ee(U, $);
        if (xe)
          V("operationplan__startdate") ? (X(U, "operationplan__startdate", U.operationplan__startdate, N), U.operationplan__startdate = N, U.startdate = N, U.operationplan__enddate < N && (U.operationplan__enddate = N)) : V("startdate") && (X(U, "startdate", U.startdate, N), U.startdate = N, U.enddate < N && (U.enddate = N));
        else if (A)
          V("operationplan__enddate") ? (X(U, "operationplan__enddate", U.operationplan__enddate, N), U.operationplan__enddate = N, U.enddate = N, U.operationplan__startdate > N && (U.operationplan__startdate = N)) : V("enddate") && (X(U, "enddate", U.enddate, N), U.enddate = N, U.startdate > N && (U.startdate = N));
        else {
          const J = (N - $) / 864e5;
          if (V("operationplan__startdate")) {
            const ge = new Date(U.operationplan__startdate);
            ge.setDate(U.operationplan__startdate.getDate() + J), X(U, "operationplan__startdate", U.operationplan__startdate, ge), U.operationplan__startdate = ge, U.startdate = ge, U.operationplan__enddate < ge && (U.operationplan__enddate = N);
          } else if (V("startdate")) {
            const ge = new Date(U.startdate);
            ge.setDate(U.startdate.getDate() + J), X(U, "startdate", U.startdate, ge), U.startdate = ge, U.enddate < ge && (U.enddate = ge);
          }
        }
        ie !== Ce && U.resource == ie && (X(U, "resource", U.resource, Ce), U.resource = Ce);
        break;
      }
      k.preventDefault();
    }
    function qe(k, m) {
      const $ = k.startdate || k.operationplan__startdate;
      if (!$) return !1;
      const N = new Date($);
      return N.getFullYear() === m.getFullYear() && N.getMonth() === m.getMonth() && N.getDate() === m.getDate();
    }
    function ee(k, m) {
      let $ = k.enddate || k.operationplan__enddate;
      if (!$) return !1;
      $ = new Date($);
      const N = k.startdate || k.operationplan__startdate;
      return N && $ > new Date(N) && ($ = new Date($ - 1)), $.getFullYear() === m.getFullYear() && $.getMonth() === m.getMonth() && $.getDate() === m.getDate();
    }
    function we() {
      D();
    }
    return zn(
      () => t.calendarMode,
      () => {
        j.value = x(), D();
      }
    ), zn(
      () => t.search,
      () => D()
    ), Jn(() => {
      w.value = typeof window < "u" && window.groupingcfg || {}, f.value = Ie(), window.addEventListener("spa-board-reload", we), D();
    }), Kn(() => {
      window.removeEventListener("spa-board-reload", we);
    }), (k, m) => (b(), _("div", null, [
      r.value ? (b(), _("div", gl, [...m[13] || (m[13] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : o.value ? (b(), _("div", wl, [
        ue(q(O(te)("Failed to load calendar data.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: Be(D, ["prevent"])
        }, q(O(te)("Retry")), 1)
      ])) : (b(), _("div", yl, [
        d("div", bl, [
          d("div", vl, [
            R.value ? (b(), _("span", kl, [
              d("button", _l, [
                ue(q(S.value ? O(te)("Group by") + " " + w.value[S.value] : O(te)("No grouping")) + "  ", 1),
                m[14] || (m[14] = d("i", { class: "caret" }, null, -1))
              ]),
              d("ul", xl, [
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[0] || (m[0] = ($) => G(null))
                  }, q(O(te)("No grouping")), 1)
                ]),
                (b(!0), _(Le, null, ot(w.value, ($, N) => (b(), _("li", { key: N }, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: (oe) => G(N)
                  }, q(O(te)("Group by")) + " " + q($), 9, Sl)
                ]))), 128))
              ])
            ])) : ne("", !0)
          ]),
          d("div", El, [
            d("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: m[1] || (m[1] = ($) => T(-1))
            }, [...m[15] || (m[15] = [
              d("i", { class: "fa fa-chevron-left" }, null, -1)
            ])])
          ]),
          d("div", Ol, [
            ue(q(Y.value) + " ", 1),
            d("span", Rl, [
              ue(q(i.value) + " ", 1),
              i.value > a.value.length ? (b(), _("span", Dl, q(a.value.length) + " " + q(O(te)("shown")), 1)) : ne("", !0)
            ])
          ]),
          d("div", Cl, [
            d("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: m[2] || (m[2] = ($) => T(1))
            }, [...m[16] || (m[16] = [
              d("i", { class: "fa fa-chevron-right" }, null, -1)
            ])])
          ]),
          d("div", Tl, [
            d("div", Pl, [
              d("button", $l, [
                ue(q(H.value[v.value]) + "  ", 1),
                m[17] || (m[17] = d("i", { class: "caret" }, null, -1))
              ]),
              d("ul", Al, [
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[3] || (m[3] = ($) => Z("start"))
                  }, q(H.value.start), 1)
                ]),
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[4] || (m[4] = ($) => Z("end"))
                  }, q(H.value.end), 1)
                ]),
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[5] || (m[5] = ($) => Z("start_end"))
                  }, q(H.value.start_end), 1)
                ]),
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[6] || (m[6] = ($) => Z("duration"))
                  }, q(H.value.duration), 1)
                ])
              ])
            ])
          ])
        ]),
        e.calendarMode === "month" ? (b(), _("div", Ll, [
          d("div", null, [
            d("table", Nl, [
              d("thead", null, [
                d("tr", null, [
                  S.value && P.value !== "desc" ? (b(), _("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: m[7] || (m[7] = ($) => ye("desc"))
                  }, [
                    ue(q(w.value[S.value]) + " ", 1),
                    m[18] || (m[18] = d("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : ne("", !0),
                  S.value && P.value === "desc" ? (b(), _("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: m[8] || (m[8] = ($) => ye("asc"))
                  }, [
                    ue(q(w.value[S.value]) + " ", 1),
                    m[19] || (m[19] = d("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : ne("", !0),
                  Fe(d("th", jl, " # ", 512), [
                    [cr, g.value]
                  ]),
                  (b(!0), _(Le, null, ot(_e.value, ($, N) => (b(), _("th", {
                    key: N,
                    class: "text-center"
                  }, [
                    d("small", null, q($), 1)
                  ]))), 128)),
                  d("th", {
                    class: "gutter-column",
                    style: $t({ width: f.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          d("div", {
            id: "scrollmonthview",
            class: "scrollable",
            style: $t({ height: Re(45) + "px" })
          }, [
            d("table", Fl, [
              (b(!0), _(Le, null, ot(K.value, ($) => (b(), _("tbody", { key: $ }, [
                (b(!0), _(Le, null, ot(Ne.value, (N, oe) => (b(), _("tr", {
                  key: oe,
                  "data-row": $
                }, [
                  S.value && oe === 0 ? (b(), _("td", {
                    key: 0,
                    rowspan: Ne.value.length
                  }, q($), 9, Bl)) : ne("", !0),
                  Fe(d("td", Ul, [
                    d("small", null, q(N.week), 1)
                  ], 512), [
                    [cr, g.value]
                  ]),
                  (b(!0), _(Le, null, ot(N.days, (ie) => (b(), _("td", {
                    key: ie.key,
                    class: He(["text-center datecell", { "calendar-outside": ie.secondary }]),
                    "data-date": ie.key,
                    onDragover: m[9] || (m[9] = Be(() => {
                    }, ["prevent"])),
                    onDrop: (le) => Qe(le, ie.key)
                  }, [
                    d("div", null, [
                      d("p", null, [
                        d("strong", null, q(ie.label), 1)
                      ]),
                      (b(!0), _(Le, null, ot(re(ie.date, $), (le) => (b(), _("div", {
                        key: le.id || le.reference,
                        class: "card-month",
                        onClick: (Ce) => Ge(le),
                        onDragstart: (Ce) => We(Ce, le, ie.key)
                      }, [
                        rt(Un, {
                          opplan: le,
                          mode: n.value,
                          calendarmode: v.value,
                          editable: e.editable,
                          dt: ie,
                          "change-card": X
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 40, Il))), 128))
                    ])
                  ], 42, ql))), 128))
                ], 8, Ml))), 128))
              ]))), 128))
            ])
          ], 4)
        ])) : e.calendarMode === "week" ? (b(), _("div", Hl, [
          d("div", null, [
            d("table", zl, [
              d("thead", null, [
                d("tr", null, [
                  S.value && P.value !== "desc" ? (b(), _("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: m[10] || (m[10] = ($) => ye("desc"))
                  }, [
                    ue(q(w.value[S.value]) + " ", 1),
                    m[20] || (m[20] = d("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : ne("", !0),
                  S.value && P.value === "desc" ? (b(), _("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: m[11] || (m[11] = ($) => ye("asc"))
                  }, [
                    ue(q(w.value[S.value]) + " ", 1),
                    m[21] || (m[21] = d("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : ne("", !0),
                  (b(!0), _(Le, null, ot(se.value, ($) => (b(), _("th", {
                    key: $.key,
                    class: "text-center weekview-header-label"
                  }, q($.label), 1))), 128)),
                  d("th", {
                    class: "gutter-column",
                    style: $t({ width: f.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          d("div", {
            id: "scrollweekview",
            class: "scrollable",
            style: $t({ height: Re(60) + "px" })
          }, [
            d("table", Wl, [
              d("tbody", null, [
                (b(!0), _(Le, null, ot(K.value, ($) => (b(), _("tr", {
                  key: $,
                  "data-row": $
                }, [
                  S.value ? (b(), _("td", Gl, q($), 1)) : ne("", !0),
                  (b(!0), _(Le, null, ot(se.value, (N) => (b(), _("td", {
                    key: N.key,
                    class: "datecell",
                    "data-date": N.key,
                    onDragover: m[12] || (m[12] = Be(() => {
                    }, ["prevent"])),
                    onDrop: (oe) => Qe(oe, N.key)
                  }, [
                    (b(!0), _(Le, null, ot(re(N.date, $), (oe) => (b(), _("div", {
                      key: oe.id || oe.reference,
                      class: "card-month",
                      onClick: (ie) => Ge(oe),
                      onDragstart: (ie) => We(ie, oe, N.key)
                    }, [
                      rt(Un, {
                        opplan: oe,
                        mode: n.value,
                        calendarmode: v.value,
                        editable: e.editable,
                        dt: N,
                        "change-card": X
                      }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                    ], 40, Ql))), 128))
                  ], 40, Yl))), 128))
                ], 8, Vl))), 128))
              ])
            ])
          ], 4)
        ])) : (b(), _("div", Jl, [
          d("div", {
            id: "scrolldayview",
            class: "scrollable",
            style: $t({ height: Re(25) + "px" })
          }, [
            d("table", Kl, [
              d("tbody", null, [
                (b(!0), _(Le, null, ot(K.value, ($) => (b(), _("tr", {
                  key: $,
                  "data-row": $
                }, [
                  S.value ? (b(), _("td", Zl, q($), 1)) : ne("", !0),
                  d("td", {
                    class: "datecell",
                    "data-date": O(Mn)(de.value)
                  }, [
                    d("div", null, [
                      (b(!0), _(Le, null, ot(re(de.value, $), (N) => (b(), _("div", {
                        key: N.id || N.reference,
                        class: "card-month",
                        onClick: (oe) => Ge(N)
                      }, [
                        rt(Un, {
                          opplan: N,
                          mode: n.value,
                          calendarmode: v.value,
                          editable: e.editable,
                          dt: { date: de.value },
                          "change-card": X
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 8, td))), 128))
                    ])
                  ], 8, ed)
                ], 8, Xl))), 128))
              ])
            ])
          ], 4)
        ]))
      ]))
    ]));
  }
}, rd = {
  key: 0,
  id: "filterform"
}, od = { class: "input-group d-inline-flex w-auto" }, ad = ["placeholder"], id = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, sd = { class: "row" }, ld = {
  id: "save_undo",
  class: "col-auto"
}, dd = { class: "d-inline-block me-1" }, ud = {
  class: "btn btn-primary",
  disabled: "",
  id: "save"
}, cd = { class: "d-inline-block me-1" }, pd = {
  class: "btn btn-primary",
  disabled: "",
  id: "undo"
}, fd = ["value"], md = ["name"], hd = { class: "dropdown d-inline" }, gd = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, wd = {
  class: "dropdown-menu",
  id: "actionsul"
}, yd = ["name"], bd = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, vd = {
  class: "btn-group me-1",
  role: "group"
}, kd = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "gridmode",
  name: "mode"
}, _d = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "kanbanmode",
  name: "mode"
}, xd = {
  class: "btn-group dropdown",
  "data-bs-placement": "top"
}, Sd = { class: "dropdown-menu" }, Ed = {
  class: "dropdown-item",
  id: "calendarmonth"
}, Od = { href: "#" }, Rd = {
  class: "dropdown-item",
  id: "calendarweek"
}, Dd = { href: "#" }, Cd = {
  class: "dropdown-item",
  id: "calendarday"
}, Td = { href: "#" }, Pd = { class: "d-inline-block" }, $d = { class: "d-inline-block" }, Ad = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomin",
  "data-bs-placement": "top"
}, Ld = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomout",
  "data-bs-placement": "top"
}, Nd = { class: "row text-center" }, jd = {
  id: "content-main",
  class: "col-md-12",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, Fd = { style: { "min-height": "120px" } }, Md = {
  key: 0,
  class: "text-center py-4"
}, Bd = {
  key: 1,
  class: "alert alert-warning py-2 mt-2"
}, Ud = {
  __name: "OperationPlanView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = [
      { src: "/static/common/src/preferencesService.js" },
      { src: "/static/common/src/favoritesService.js" },
      // The widget is an ES module build: as a module it keeps its top-level
      // bindings private (a classic script leaks them as globals).
      { src: "/static/input/main.js", module: !0 },
      { src: "/static/js/frepple-favoritedetails.min.js" }
    ];
    function n(D, T = !1) {
      return new Promise((G, ye) => {
        if (document.querySelector(`script[data-spa-op="${D}"]`)) {
          G();
          return;
        }
        const he = document.createElement("script");
        T && (he.type = "module"), he.src = D, he.dataset.spaOp = D, he.onload = () => G(), he.onerror = () => ye(new Error(`failed to load ${D}`)), document.head.appendChild(he);
      });
    }
    function r({ meta: D, origin: T, store: G, t: ye }) {
      let Z = "table";
      const he = me("table");
      let X = "duration", Ge = "asc", We = null, Qe = null, qe = !1;
      const ee = me("idle"), we = me(null), k = me(null);
      let m = 0;
      const $ = D.extra && D.extra.proxied ? `/svc/${G.database}/` : `${location.protocol}//${D.extra && D.extra.port}/`, N = D.extra && D.extra.token || "";
      let oe = D.filters || void 0, ie = oe;
      const le = D.report || {}, Ce = D.permissions || {}, U = !!(le.editable && Ce.haschangeperm);
      function V() {
        window.reportkey = D.reportkey, Do(D), window.initialfilter = oe, window.default_sort = D.default_sort || "", window.currency = "", window.editable = U, window.service_url = $, window.svc_url = $, window.operationplanChanges = {}, window.isDataSaved = !1, window.mode = Z, window.service_token = N, window.groupingcfg = D.extra && D.extra.groupingcfg || null, window.groupBy = D.extra && D.extra.groupBy || null, window.default_operationplan_type = D.extra && D.extra.default_operationplan_type || null, window.language = G.language, window.currentdate = D.extra && D.extra.currentdate, window.actions = {};
        for (const F of D.actions || [])
          try {
            window.actions[F.name] = new Function(F.function);
          } catch {
          }
        let E = null;
        try {
          E = new URLSearchParams(T.search || "").get("mode");
        } catch {
        }
        E && ["table", "kanban", "calendarmonth", "calendarweek", "calendarday"].includes(E) ? Z = E : (Z = D.preferences && D.preferences.mode || "table", Z === "gantt" && (Z = "table")), X = D.preferences && D.preferences.calendarmode || le.calendarmode || "duration", We = D.preferences && D.preferences.grouping || null, Ge = D.preferences && D.preferences.groupingdir || "asc", window.mode = Z, he.value = Z;
      }
      function xe(E, F) {
        return !E || !E.trim() ? F : new Function("return [" + E + "];")();
      }
      function A() {
        const E = T.search && T.search.length > 0;
        return T.path + T.prefix + (T.search || "") + (E ? "&format=json" : "?format=json");
      }
      function J(E) {
        for (const F of ["#gridmode", "#kanbanmode", "#calendarmode"])
          window.jQuery(F).removeClass("active");
        window.jQuery(`#${E}`).addClass("active");
      }
      function ge(E) {
        window.__spaOpMode = E;
      }
      let ve = [];
      function fe(E, F) {
        const z = document.getElementById("app"), ae = { detail: F };
        if (ee.value === "ready" && z) {
          z.dispatchEvent(new CustomEvent(E, ae));
          return;
        }
        ve.push({ name: E, payload: ae });
      }
      function Te() {
        const E = document.getElementById("app");
        if (E)
          for (; ve.length; ) {
            const F = ve.shift();
            E.dispatchEvent(new CustomEvent(F.name, F.payload));
          }
      }
      function je(E, F) {
        fe("attemptModeChange", { mode: E, modeChangeFunction: F });
      }
      function Me(E, F) {
        window.preferences.height = Math.floor(window.jQuery("#content-main").height()), Z = E, window.mode = E, window.preferences.mode = E, he.value = E, fe("setMode", { mode: E }), ge(E), J(F), window.grid.saveColumnConfiguration();
      }
      function Se() {
        const E = window.jQuery, F = E("#grid").jqGrid && E("#grid").jqGrid("getDataIDs") || [], z = window.upload.selectedReferences || [];
        return z.length === 0 ? window.upload.selectedRows = [] : window.upload.selectedRows = F.filter((ae) => {
          const l = E("#grid").getRowData(ae);
          return z.includes(l.operationplan__reference);
        }), window.upload.selectedRows;
      }
      window.getVisibleSelectedIds = Se;
      function at(E, F, z) {
        const ae = window.jQuery;
        ae("#" + E).removeClass("edited").addClass("edited");
        const l = F.includes("__") ? F.substring(F.lastIndexOf("__") + 2) : F;
        if (l === "startdate" || l === "enddate" || l === "quantity" || l === "quantity_completed" || l === "remark" || l === "status" && ["proposed", "approved", "confirmed", "completed", "closed"].indexOf(z) > -1) {
          let y = l;
          const p = ae("#grid").jqGrid("getGridParam", "colModel") || [];
          let c = null;
          const L = "operationplan__" + l;
          for (const I of p)
            if (I.name === F) {
              y = F, c = F;
              break;
            }
          if (!c)
            for (const I of p) {
              if (I.name === L) {
                c = L;
                break;
              }
              I.name === l && (c = l);
            }
          c && (y = c), ae("#grid").jqGrid("setCell", E, y, z, "dirty-cell"), ae("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
        }
      }
      window.displayongrid = at;
      function lt(E, F) {
        const z = window.jQuery, ae = F && F.height ? F.height() : z("#content-main").height();
        z("#grid").setGridWidth(z("#content-main").width()), z("#grid").setGridHeight(ae - 60), z(".column-body").removeClass("d-none").css("height", ae - 60);
      }
      window.setHeights = lt;
      function Ye() {
        const E = window.jQuery, F = {
          height: Math.floor(E("#content-main").height()),
          width: Math.floor(E("#fields").width() || 0),
          mode: Z,
          calendarmode: X,
          columns: window.preferences && window.preferences.columns || void 0,
          grouping: We,
          groupingdir: Ge,
          detailwidth: Math.floor(E("#detailspanel").width() || 0),
          widgets: window.preferences && window.preferences.widgets !== void 0 ? window.preferences.widgets : void 0
        }, z = document.getElementById("app");
        if (z)
          try {
            const ae = new CustomEvent("collect-preferences", { detail: F });
            z.dispatchEvent(ae);
            const l = ae.detail;
            l && typeof l == "object" && Object.assign(F, l);
          } catch (ae) {
            console.warn("Failed to collect preferences from Vue", ae);
          }
        return F;
      }
      window.extraPreference = Ye;
      function Je(E) {
        return ie = E, oe = E, !!(window.preferences && window.preferences.mode === "kanban" || window.preferences && window.preferences.mode && window.preferences.mode.startsWith("calendar"));
      }
      window.extraSearchUpdate = Je;
      function xt() {
        const E = window.jQuery;
        if (Z === "kanban" || String(Z).startsWith("calendar")) {
          oe = ie;
          return;
        }
        const F = E("#grid").getChangedCells("dirty");
        for (const z of F) {
          const ae = E("#grid").jqGrid("getCell", z.id, "operationplan__reference");
          ae && (z.operationplan__reference = ae);
        }
        return F;
      }
      window.getDirtyData = xt;
      function Qt(E, F) {
        const z = window.jQuery;
        z.ajax({
          url: $ + "operationplan/",
          data: JSON.stringify(E),
          type: "POST",
          headers: { Authorization: "Bearer " + N },
          contentType: "application/json",
          success: function() {
            fe("triggerUndo", { execute: "undo" }), window.upload.undo(), z("#save i").addClass("hidden"), z(".ng-dirty").removeClass("ng-dirty"), typeof F < "u" && F(), window.isDataSaved = !0, Z === "table" && z("#grid").jqGrid("setGridParam", { datatype: "json" }).trigger("reloadGrid");
          },
          error: window.ajaxerror
        }), window.operationplanChanges = {};
      }
      window.saveData = Qt;
      function Bt() {
        const E = window.jQuery, F = le.editable && le.multiselect && !D.is_popup && Ce.hasaddperm, z = {
          url: A(),
          datatype: Z === "table" ? "json" : "local",
          jsonReader: { repeatitems: !1 },
          colModel: xe(D.colmodel, []),
          rowNum: D.pagesize,
          rowList: [
            `${D.pagesize}:${D.pagesize}`,
            `${5 * D.pagesize}:${5 * D.pagesize}`,
            `${10 * D.pagesize}:${10 * D.pagesize}`,
            `9999999:${ye("All")}`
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
          sortorder: D.sord,
          sortname: D.sidx,
          page: D.page,
          hidegrid: !1,
          scrollRows: !0,
          onSortCol: () => window.grid.saveColumnConfiguration(),
          onPaging: (ae) => window.grid.saveColumnConfiguration(ae),
          resizeStop: () => window.grid.saveColumnConfiguration(),
          autowidth: !0,
          shrinkToFit: !1,
          height: le.height ? le.height : Math.max(150, E(window).height() - E("#grid").offset().top - (le.heightmargin || 85)),
          onSelectRow: function(ae, l) {
            const y = E("#grid").getRowData(ae), p = y.operationplan__reference ? y.operationplan__reference : ae, L = (E("#grid").jqGrid("getGridParam", "selarrrow") || []).filter((W) => String(W) !== "cb"), I = L.map((W) => {
              const ce = E("#grid").getRowData(W);
              return ce && ce.operationplan__reference ? ce.operationplan__reference : W;
            });
            fe("singleSelect", {
              execute: "displayInfo",
              reference: p,
              status: l,
              selectedRows: L,
              selectedReferences: I
            }), window.upload.selectedRows = L, window.upload.selectedReferences = I;
          },
          onSelectAll: function(ae, l) {
            fe("allSelect", { execute: "displayInfo", status: l, selectedRows: ae }), E("#actions1").prop("disabled", !l);
            const y = E("#grid").jqGrid("getGridParam", "selarrrow") || [];
            window.upload.selectedRows = y.filter((p) => p.id !== "cb"), window.upload.selectedReferences = window.upload.selectedRows.map((p) => E("#grid").getRowData(p).operationplan__reference || p);
          },
          afterSaveCell: function(ae, l, y) {
            const p = E("#grid").getRowData(ae), c = p.operationplan__reference ? p.operationplan__reference : ae;
            fe("displayonpanel", { rowid: ae, reference: c, field: l, value: y }), window.isDataSaved = !1;
          },
          multiboxonly: !1,
          loadComplete: function(ae) {
            Ut();
          }
        };
        return U && (z.cellEdit = !0, z.cellsubmit = "clientArray", z.editurl = T.path + T.prefix, z.afterEditCell = window.grid.afterEditCell, z.beforeSaveCell = window.upload.select), F && (z.multiselect = !0, z.noCellSelection = !0, z.formatCell = function(ae, l, y, p, c) {
          return window.editrow = p, window.editcol = c, y;
        }), D.filters && (z.postData = { filters: JSON.stringify(D.filters) }), z;
      }
      function Ut(E) {
        const F = window.jQuery, z = Se(), ae = Object.keys(window.operationplanChanges || {});
        if (ae.length > 0) {
          for (const p of ae)
            if (z.includes(p))
              for (const c of Object.keys(window.operationplanChanges[p]))
                try {
                  const L = F("#grid").jqGrid("getGridParam", "selarrrow") || [];
                  let I = p;
                  const W = L.find(
                    (ce) => String(ce) === String(p) || F("#grid").jqGrid("getCell", ce, "operationplan__reference") === p
                  );
                  W && (I = W), at(I, c, window.operationplanChanges[p][c]);
                } catch {
                }
        }
        F("#curerror").html(""), Se().forEach((p) => F("#grid").jqGrid("setSelection", p, !1));
        const l = Se()[0];
        l && F("#" + l).length && F("#grid").closest(".ui-jqgrid-bdiv").scrollTop(F("#" + l).position().top);
        const y = Se()[0];
        if (Se().length === 1) {
          const p = F("#grid").getRowData(y), c = p.operationplan__reference ? p.operationplan__reference : y;
          fe("displayonpanel", p), fe("singleSelect", {
            execute: "displayInfo",
            reference: c,
            selectedRows: [y],
            selectedReferences: [c]
          });
        } else if (Se().length > 1) {
          const p = [];
          for (const c of Se()) p.push(F("#grid").getRowData(c));
          fe("processAggregatedInfo", {
            selectiondata: p,
            colModel: F("#grid").jqGrid("getGridParam", "colModel")
          });
        } else
          fe("allSelect", { execute: "displayInfo", status: !1, selectedRows: [] });
      }
      function ft() {
        const E = window.jQuery;
        E("#grid").jqGrid(Bt()), le.frozenColumns > 0 && E("#grid").jqGrid("setFrozenColumns"), U && E("th").bindFirst("click", window.upload.validateSort), D.filters && window.grid.getFilterGroup(E("#grid"), D.filters, !0, E("#curfilter")), E("#grid").jqGrid("setGridParam", { singleSelectClickMode: "selectonly" });
      }
      function qt() {
        return window.kanban_card_template ? (window.kanban_card_template_promise = Promise.resolve(window.kanban_card_template), window.kanban_card_template_promise) : (window.kanban_card_template_promise = fetch(`${G.prefix}/input/kanbancard.html/`, {
          credentials: "same-origin"
        }).then((E) => E.ok ? E.text() : "").then((E) => {
          const F = E.replace(/\{%\s*verbatim\s*%\}/g, "").replace(/\{%\s*endverbatim\s*%\}/g, "");
          return window.kanban_card_template = F, F;
        }).catch(() => ""), window.kanban_card_template_promise);
      }
      async function pe() {
        const E = window.jQuery;
        if (qe || !E) return;
        qe = !0;
        const F = ++m;
        V(), await qt(), ee.value = "loading", we.value = null;
        try {
          await Promise.all(t.map((z) => n(z.src, z.module)));
        } catch (z) {
          if (F !== m) return;
          ee.value = "error", we.value = z && z.message || String(z), qe = !1;
          return;
        }
        if (F === m) {
          try {
            await pr(Po, $o, { target: document.getElementById("app") });
          } catch (z) {
            if (F !== m) return;
            ee.value = "error", we.value = z && z.message || "Detail panel failed to load", qe = !1;
            return;
          }
          if (F === m) {
            if (ee.value = "ready", we.value = null, Te(), ft(), window.preferences && window.preferences.height) {
              const z = Math.max(150, Math.floor(window.preferences.height));
              E("#content-main").css("height", z + "px"), k.value = z, setTimeout(lt, 100);
            } else
              k.value = Math.max(150, E("#content-main").height() || 220);
            mt(), J(
              Z === "table" ? "gridmode" : Z === "kanban" ? "kanbanmode" : "calendarmode"
            ), ge(Z);
            try {
              const z = document.getElementById("resize-handle"), ae = document.getElementById("content-main");
              if (z && ae) {
                let l = !1, y = 0, p = 0;
                const c = (W) => {
                  if (!l) return;
                  const ce = Math.max(150, p + (W.clientY - y));
                  ae.style.height = ce + "px", k.value = ce, lt();
                }, L = () => {
                  l && (l = !1, typeof window.preferences < "u" && (window.preferences.height = Math.floor(ae.getBoundingClientRect().height)), k.value = Math.floor(ae.getBoundingClientRect().height), window.grid && typeof window.grid.saveColumnConfiguration == "function" && window.grid.saveColumnConfiguration(), window.removeEventListener("pointermove", c), window.removeEventListener("pointerup", L));
                }, I = (W) => {
                  l = !0, y = W.clientY, p = ae.getBoundingClientRect().height;
                  try {
                    W.target.setPointerCapture(W.pointerId);
                  } catch {
                  }
                  window.addEventListener("pointermove", c), window.addEventListener("pointerup", L);
                };
                z.addEventListener("pointerdown", I), window.__opPlanResizeCleanup = () => {
                  z.removeEventListener("pointerdown", I), window.removeEventListener("pointermove", c), window.removeEventListener("pointerup", L);
                };
              }
            } catch (z) {
              console.warn("Failed to bind resizable", z);
            }
            window.addEventListener("resize", Ct);
          }
        }
      }
      function Ze(E) {
        return String(E).startsWith("calendar");
      }
      function mt() {
        const E = window.jQuery;
        E("#gridmode").off("click").on("click", () => je("table", () => Me("table", "gridmode"))), E("#kanbanmode").off("click").on("click", () => je("kanban", () => Me("kanban", "kanbanmode"))), E("#calendarmonth").off("click").on(
          "click",
          () => je("calendarmonth", () => Me("calendarmonth", "calendarmode"))
        ), E("#calendarweek").off("click").on(
          "click",
          () => je("calendarweek", () => Me("calendarweek", "calendarmode"))
        ), E("#calendarday").off("click").on(
          "click",
          () => je("calendarday", () => Me("calendarday", "calendarmode"))
        ), E("#save").off("click").on("click", (F) => {
          F.stopImmediatePropagation(), Z === "kanban" ? fe("triggerSave", { execute: "triggerSave" }) : Ze(Z) ? Mo() && (E("#save i").removeClass("d-none").addClass("d-inline"), window.saveData(Fo(), () => {
            mr(), E("#save i").addClass("d-none"), E("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload"));
          })) : window.upload.save();
        }), E("#undo").off("click").on("click", () => {
          if (Ze(Z)) {
            mr(), E("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload")), fe("triggerUndo", { execute: "undo" });
            return;
          }
          fe("triggerUndo", { execute: "undo" }), window.upload.undo();
        }), E("#actionsul li a, button#actions1").off("click").on("click", function(F) {
          let z = E(this).attr("name") || E(this).prop("name");
          z || (z = E(this).parent().attr("name") || E(this).parent().prop("name")), !z && E("#actions").length && (z = E("#actions").val()), (Z === "kanban" || String(Z).startsWith("calendar")) && z === "erp_incr_export" ? fe("triggerERPExport", { mode: Z }) : z && (fe("refreshStatus", { execute: "refreshStatus", status: z }), Z === "table" && (E("#actions1 span").text(E(this).text()), E("#actions").val(z), window.grid.runAction(z))), F.stopImmediatePropagation(), F.preventDefault();
        }), E("#zoomin").on("click", () => window.zoom && window.zoom(0.5)), E("#zoomout").on("click", () => window.zoom && window.zoom(2));
      }
      function Ct() {
        const E = window.jQuery;
        if (Z === "kanban" || String(Z).startsWith("calendar")) {
          const F = E("#workarea").width() - E("#detailspanel").width() - E("#resize-handle").parent().width();
          E("#grid").setGridWidth(F), E("#kanban").css("width", F - 25);
        } else Z === "table" && E("#grid").setGridWidth(E("#content-main").width());
      }
      async function Et() {
        const E = window.jQuery;
        if (++m, ee.value = "idle", ve = [], !!E) {
          window.removeEventListener("resize", Ct), clearTimeout(Qe);
          try {
            await pr(Ao, Lo, {}, 2e3);
          } catch {
          }
          try {
            typeof window.__opPlanResizeCleanup == "function" && window.__opPlanResizeCleanup(), delete window.__opPlanResizeCleanup;
          } catch {
          }
          try {
            E("#content-main").off(".rsz");
          } catch {
          }
          try {
            E("#grid").data("jqGrid") && E("#grid").jqGrid("GridDestroy");
          } catch {
          }
          window.extraPreference && delete window.extraPreference, window.extraSearchUpdate && delete window.extraSearchUpdate, window.setHeights && delete window.setHeights, window.reportkey = void 0, qe = !1;
        }
      }
      return {
        init: pe,
        destroy: Et,
        mode: he,
        editable: U,
        getDirtyData: xt,
        widgetStatus: ee,
        widgetError: we,
        contentHeight: k
      };
    }
    const o = e, a = Oo(), i = Mr(), s = me(0), f = Oe(() => o.meta.report || {}), g = Oe(() => o.meta.permissions || {}), w = Oe(() => o.meta.actions || []), R = Oe(() => !!(f.value.editable && g.value.haschangeperm)), h = Oe(() => a.path), S = r({
      meta: o.meta,
      origin: { path: o.origin, prefix: "", search: o.search },
      store: i,
      t: te
    }), P = S.contentHeight, v = S.mode, H = S.widgetStatus, x = Oe(() => String(v.value).startsWith("calendar")), j = Oe(() => v.value === "calendarweek" ? "week" : v.value === "calendarday" ? "day" : "month");
    zn(
      () => Object.keys(Wt.dirty).length,
      (D) => {
        const T = document.getElementById("save"), G = document.getElementById("undo");
        T && (D > 0 ? (T.classList.remove("btn-primary"), T.classList.add("btn-danger"), T.disabled = !1, G && (G.classList.remove("btn-primary"), G.classList.add("btn-danger"), G.disabled = !1)) : (T.classList.add("btn-primary"), T.classList.remove("btn-danger"), T.disabled = !0, G && (G.classList.add("btn-primary"), G.classList.remove("btn-danger"), G.disabled = !0)));
      }
    );
    function B() {
      s.value += 1;
    }
    function Y(D) {
      window.grid.showFieldList(D.target);
    }
    function de(D) {
      window.grid.keyDownSearch(D);
    }
    function _e() {
      window.grid.showFilter();
    }
    function se() {
      window.grid.resetFilter();
    }
    function Ne() {
      window.grid.showBucket();
    }
    function Q() {
      window.grid.showExport(!0, o.meta.scenario_permissions);
    }
    function K() {
      window.grid.showCustomize(!1);
    }
    function re() {
      S.init().catch(() => {
      });
    }
    function Ie() {
      window.import_show("", void 0, !0);
    }
    function Re() {
      const D = o.meta.model;
      D && (window.location.href = `${i.prefix}/data/${D.app_label}/${D.model_name}/add/`);
    }
    function De() {
      const D = document.getElementById("app");
      D ? D.dispatchEvent(new CustomEvent("triggerCopy")) : window.grid.showCopy();
    }
    function Ue() {
      const D = o.meta.model, T = D ? `${i.prefix}/data/${D.app_label}/${D.model_name}/` : "", G = document.getElementById("app");
      G ? G.dispatchEvent(new CustomEvent("triggerDelete", { detail: { url: T } })) : window.grid.showDelete(T);
    }
    return Jn(async () => {
      await _o(), await S.init(), window.addEventListener("spa-board-reload", B);
    }), Kn(() => {
      window.removeEventListener("spa-board-reload", B), S.destroy();
    }), (D, T) => {
      const G = xo("tooltip");
      return b(), _("div", null, [
        rt(O(Ro), { meta: e.meta }, {
          filter: dt(() => [
            T[3] || (T[3] = ue(" ", -1)),
            f.value.filterable ? (b(), _("span", rd, [
              T[1] || (T[1] = d("span", { id: "curfilter" }, null, -1)),
              T[2] || (T[2] = ue("   ", -1)),
              d("div", od, [
                d("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: O(te)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: Y,
                  onKeydown: de
                }, null, 40, ad),
                Fe((b(), _("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: _e
                }, [...T[0] || (T[0] = [
                  d("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [G, O(te)("Filter editor")]
                ])
              ]),
              Fe((b(), _("div", id, [
                d("div", null, [
                  d("i", {
                    id: "resetfilter",
                    onClick: se,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [G, O(Ee)(O(te)("clear filters"))]
              ])
            ])) : ne("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        d("div", sd, [
          d("div", ld, [
            !e.meta.is_popup && f.value.editable && g.value.haschangeperm ? (b(), _(Le, { key: 0 }, [
              Fe((b(), _("span", dd, [
                d("button", ud, [
                  T[4] || (T[4] = d("i", { class: "fa fa-spinner fa-spin d-none" }, null, -1)),
                  ue(" " + q(O(Ee)(O(te)("Save"))), 1)
                ])
              ])), [
                [G, O(Ee)(O(te)("save changes"))]
              ]),
              Fe((b(), _("span", cd, [
                d("button", pd, q(O(Ee)(O(te)("Undo"))), 1)
              ])), [
                [G, O(Ee)(O(te)("undo changes"))]
              ]),
              w.value.length ? (b(), _(Le, { key: 0 }, [
                w.value.length === 1 ? (b(), _(Le, { key: 0 }, [
                  d("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: w.value[0].name
                  }, null, 8, fd),
                  d("button", {
                    class: "btn btn-primary me-1",
                    disabled: "",
                    id: "actions1",
                    name: w.value[0].name
                  }, q(O(Ee)(w.value[0].label)), 9, md)
                ], 64)) : (b(), _(Le, { key: 1 }, [
                  T[5] || (T[5] = d("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  d("div", hd, [
                    d("button", gd, [
                      d("span", null, q(O(Ee)(O(te)("select action"))), 1)
                    ]),
                    d("ul", wd, [
                      (b(!0), _(Le, null, ot(w.value, (ye) => (b(), _("li", {
                        key: ye.name
                      }, [
                        d("a", {
                          class: "dropdown-item",
                          name: ye.name
                        }, q(O(Ee)(ye.label)), 9, yd)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : ne("", !0)
            ], 64)) : ne("", !0)
          ]),
          d("div", bd, [
            d("div", vd, [
              Fe((b(), _("button", kd, [...T[6] || (T[6] = [
                d("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [G, O(Ee)(O(te)("display table"))]
              ]),
              Fe((b(), _("button", _d, [...T[7] || (T[7] = [
                d("span", {
                  class: "fa fa-columns fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [G, O(Ee)(O(te)("display kanban cards"))]
              ]),
              Fe((b(), _("div", xd, [
                T[8] || (T[8] = d("button", {
                  type: "button",
                  id: "calendarmode",
                  name: "mode",
                  class: "btn btn-sm btn-primary dropdown-toggle",
                  "data-bs-toggle": "dropdown",
                  "aria-haspopup": "true",
                  "aria-expanded": "false"
                }, [
                  d("span", { class: "fa fa-calendar-o" }),
                  d("span", { class: "caret" })
                ], -1)),
                d("ul", Sd, [
                  d("li", Ed, [
                    d("a", Od, q(O(Ee)(O(te)("month"))), 1)
                  ]),
                  d("li", Rd, [
                    d("a", Dd, q(O(Ee)(O(te)("week"))), 1)
                  ]),
                  d("li", Cd, [
                    d("a", Td, q(O(Ee)(O(te)("day"))), 1)
                  ])
                ])
              ])), [
                [G, O(Ee)(O(te)("display calendar"))]
              ])
            ]),
            g.value.hasaddperm ? Fe((b(), _("button", {
              key: 0,
              class: "btn btn-sm btn-primary me-1",
              onClick: Re,
              "data-bs-placement": "top"
            }, [...T[9] || (T[9] = [
              d("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [G, O(te)("Create new object")]
            ]) : ne("", !0),
            Fe((b(), _("span", Pd, [
              g.value.hasaddperm && !e.meta.is_popup && f.value.canDuplicate ? (b(), _("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "copy_selected",
                onClick: De,
                "data-bs-placement": "top"
              }, [...T[10] || (T[10] = [
                d("span", { class: "fa fa-copy" }, null, -1)
              ])])) : ne("", !0)
            ])), [
              [G, O(Ee)(O(te)("Copy selected objects"))]
            ]),
            Fe((b(), _("span", $d, [
              g.value.hasdeleteperm && !e.meta.is_popup ? (b(), _("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "delete_selected",
                onClick: Ue,
                "data-bs-placement": "top"
              }, [...T[11] || (T[11] = [
                d("span", { class: "fa fa-minus" }, null, -1)
              ])])) : ne("", !0)
            ])), [
              [G, O(Ee)(O(te)("Delete selected objects"))]
            ]),
            f.value.hasTimeBuckets ? Fe((b(), _("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: Ne,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...T[12] || (T[12] = [
              d("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [G, O(Ee)(O(te)("set time horizon"))]
            ]) : ne("", !0),
            Fe((b(), _("button", Ad, [...T[13] || (T[13] = [
              d("span", { class: "fa fa-search-plus" }, null, -1)
            ])])), [
              [G, O(Ee)(O(te)("Zoom in"))]
            ]),
            Fe((b(), _("button", Ld, [...T[14] || (T[14] = [
              d("span", { class: "fa fa-search-minus" }, null, -1)
            ])])), [
              [G, O(Ee)(O(te)("Zoom out"))]
            ]),
            g.value.hasaddperm ? Fe((b(), _("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: Ie
            }, [...T[15] || (T[15] = [
              d("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [G, O(Ee)(O(te)("Import CSV or Excel file"))]
            ]) : ne("", !0),
            Fe((b(), _("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: Q,
              "data-bs-placement": "top"
            }, [...T[16] || (T[16] = [
              d("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [G, O(Ee)(O(te)("export as CSV or Excel file"))]
            ]),
            Fe((b(), _("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: K,
              "data-bs-placement": "top"
            }, [...T[17] || (T[17] = [
              d("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [G, O(Ee)(O(te)("customize"))]
            ])
          ])
        ]),
        d("div", null, [
          d("div", Nd, [
            d("div", jd, [
              d("div", {
                id: "tablemode",
                class: He({ "d-none": O(v) !== "table" })
              }, [...T[18] || (T[18] = [
                d("table", {
                  id: "grid",
                  class: "table table-striped",
                  style: { "background-color": "white" }
                }, null, -1),
                d("div", { id: "gridpager" }, null, -1)
              ])], 2),
              d("div", {
                id: "calendar",
                class: He(["col-md-12", { "d-none": !x.value }])
              }, [
                x.value ? (b(), kt(nd, {
                  key: "cal-" + s.value,
                  height: O(P),
                  "report-path": h.value,
                  search: e.search,
                  "calendar-mode": j.value,
                  "anchor-date": e.meta.current_date,
                  "default-calendarmode": f.value.calendarmode,
                  "horizon-start": e.meta.report_startdate,
                  "horizon-end": e.meta.report_enddate,
                  editable: R.value,
                  store: O(i)
                }, null, 8, ["height", "report-path", "search", "calendar-mode", "anchor-date", "default-calendarmode", "horizon-start", "horizon-end", "editable", "store"])) : ne("", !0)
              ], 2),
              d("div", {
                id: "kanban",
                class: He(["row", { "d-none": O(v) !== "kanban" }])
              }, null, 2)
            ])
          ]),
          T[19] || (T[19] = So('<div class="row" style="text-align:center;"><div class="col"><span id="resize-handle" class="fa fa-bars handle" style="display:inline-block;touch-action:none;cursor:ns-resize;"></span></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
        ]),
        d("div", Fd, [
          O(H) === "loading" ? (b(), _("div", Md, [...T[20] || (T[20] = [
            d("div", {
              class: "spinner-border",
              role: "status",
              "aria-hidden": "true"
            }, null, -1)
          ])])) : O(H) === "error" ? (b(), _("div", Bd, [
            T[21] || (T[21] = ue(" Detail panel failed to load ", -1)),
            d("button", {
              class: "btn btn-sm btn-outline-secondary ms-2",
              type: "button",
              onClick: re
            }, " Retry ")
          ])) : ne("", !0),
          T[22] || (T[22] = d("div", { id: "app" }, null, -1))
        ]),
        T[23] || (T[23] = d("div", {
          id: "popup",
          class: "modal fade in",
          role: "dialog",
          style: { "z-index": "10000" }
        }, null, -1))
      ]);
    };
  }
}, qd = {
  key: 0,
  class: "text-center mt-5"
}, Id = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Hd = {
  __name: "OperationPlanReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: o, reload: a, origin: i, search: s } = Zn([
      "operationplan"
    ]);
    return (f, g) => (b(), _("div", null, [
      O(n) ? (b(), _("div", qd, [...g[1] || (g[1] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : O(o) ? (b(), kt(O(er), { key: 1 })) : O(r) ? (b(), _("div", Id, [
        ue(q(O(te)("Failed to load this report.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: g[0] || (g[0] = Be((...w) => O(a) && O(a)(...w), ["prevent"]))
        }, q(O(te)("Retry")), 1)
      ])) : O(t) ? (b(), kt(Ud, {
        key: 3,
        meta: O(t),
        origin: O(i),
        search: O(s)
      }, null, 8, ["meta", "origin", "search"])) : ne("", !0)
    ]));
  }
}, zd = { class: "row" }, Wd = { class: "row" }, Vd = { key: 0 }, Gd = {
  class: "row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly",
  style: { "max-width": "1400px" }
}, Yd = { class: "col-auto d-flex align-items-center" }, Qd = { class: "d-inline-block me-3" }, Jd = ["disabled"], Kd = { class: "d-inline-block me-2" }, Xd = { class: "mt-1 help-block" }, Zd = { class: "d-inline-block me-2" }, eu = { class: "mt-1 help-block" }, tu = { class: "d-inline-block me-2" }, nu = { class: "mt-1 help-block" }, ru = { class: "col-auto d-flex align-items-center" }, ou = ["id", "onUpdate:modelValue"], au = { class: "mt-1 help-block" }, iu = { class: "col-auto d-flex align-items-center" }, su = { class: "d-inline-block ms-2 me-2" }, lu = { class: "mt-1 help-block" }, du = { class: "d-inline-block" }, uu = { class: "mt-1 help-block" }, cu = {
  __name: "CalendarDetailView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    function t({
      t: Q = (Re) => Re,
      onViewChange: K = null,
      d3: re = null,
      graph: Ie = null
    } = {}) {
      let Re = [], De = /* @__PURE__ */ new Date(), Ue = /* @__PURE__ */ new Date(), D = /* @__PURE__ */ new Date(), T = /* @__PURE__ */ new Date(), G = 0, ye = 0, Z = null, he = null, X = null, Ge = null, We = null, Qe = null, qe = null, ee = null, we = null;
      function k(A) {
        var ge, ve, fe;
        const J = A === "focus" ? ee : we;
        if (J) {
          if (J.nodeType === 1) {
            if ((ge = J.matches) != null && ge.call(J, "#focusgraph,#contextgraph,[data-d3-focus],[data-d3-context]"))
              return J;
            const Te = A === "focus" ? "#focusgraph,[data-d3-focus]" : "#contextgraph,[data-d3-context]", je = (ve = J.querySelector) == null ? void 0 : ve.call(J, Te);
            return je || J;
          }
          if (typeof J == "object" && ((fe = J.el) == null ? void 0 : fe.nodeType) === 1) return J.el;
        }
        return typeof document < "u" ? document.getElementById(A === "focus" ? "focusgraph" : "contextgraph") : null;
      }
      const m = () => k("context"), $ = () => k("focus"), N = (A) => A ? A.clientWidth : 0, oe = (A) => A ? A.clientHeight : 0, ie = (A) => {
        A && (A.innerHTML = "");
      };
      function le() {
        for (const A of Re)
          A[0] = new Date(A[0]), A[1] = new Date(A[1]), Z || (Z = A[0]), he = A[1], A[3] < G && (G = A[3]), A[3] > ye && (ye = A[3]), A[5] < G && (G = A[5]), A[5] > ye && (ye = A[5]);
      }
      function Ce() {
        K && K(D, T);
      }
      function U() {
        const A = re;
        if (!A || !A.scale || typeof A.scale.linear != "function") return;
        const J = m(), ge = N(J), ve = oe(J);
        ie(J);
        const fe = A.select(J).append("svg").attr("width", ge).attr("height", ve), Te = A.scale.linear().rangeRound([50, ge]).domain([Z, he]), je = A.scale.linear().rangeRound([0, ve]).domain([ye, G]), Me = [];
        let Se = null, at = 0;
        for (const Je of Re) {
          Se === null && (Me.push([Te(D), je(0)]), Se = je(Je[5]), Me.push([Te(D), Se]));
          const xt = Te(Je[1]);
          Me.push([xt, Se !== null ? Se : je(G)]), Se = je(Je[3]), Me.push([xt, Se]), at = xt;
        }
        Me.push([at, je(0)]), Me.push([Te(De), je(0)]);
        const lt = A.svg.line().x((Je) => Je[0]).y((Je) => Je[1]);
        fe.append("svg:path").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("stroke-width", 0).attr("d", lt(Me)), X = A.svg.brush().x(Te).extent([D, T]).on("brush", function() {
          if (X.empty())
            D = new Date(De.getTime()), T = new Date(Ue.getTime());
          else {
            const Je = X.extent();
            D = new Date(Je[0]), T = new Date(Je[1]);
          }
          Ce(), V();
        });
        const Ye = fe.append("g").call(X);
        Ye.selectAll(".extent").attr("x", Te(D)).attr("width", Te(T) - Te(D)).attr("y", ve / 4).attr("fill", "gray").attr("opacity", 0.4).attr("height", ve / 2), Ye.selectAll(".resize").append("rect").attr("width", 4).attr("fill", "gray").attr("transform", "translate(-2," + ve / 4 + ")").attr("rx", 2).attr("ry", 2).attr("height", ve / 2);
      }
      function V(A = null) {
        const J = re;
        if (!J || !J.scale || typeof J.scale.linear != "function") return;
        const ge = $(), ve = N(ge), fe = oe(ge), Te = Ie;
        let je = A;
        if (!je && typeof window < "u" && window.jQuery)
          try {
            je = window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || [];
          } catch {
            je = [];
          }
        je = je || [], ie(ge);
        const Me = J.select(ge).append("svg").attr("width", ve).attr("height", fe).append("g").attr("transform", "translate(50,10)");
        Me.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", ve - 50).attr("height", fe);
        const Se = J.scale.linear().rangeRound([0, ve - 50]).domain([D, T]), at = J.scale.linear().rangeRound([0, fe - 30]).domain([ye, G]), lt = [];
        let Ye = null, Je = 0;
        for (const pe of Re) {
          const Ze = Se(pe[1]);
          Ye === null && (lt.push([Se(D), at(0)]), Ye = at(pe[5]), lt.push([Se(D), Ye])), lt.push([Ze, Ye !== null ? Ye : at(G)]), Ye = at(pe[3]), lt.push([Ze, Ye]), Je = Ze;
        }
        lt.push([Je, at(0)]), lt.push([Se(D), at(0)]);
        const xt = J.svg.line().x((pe) => pe[0]).y((pe) => pe[1]);
        Me.append("svg:path").attr("stroke", "#E68BBA00").attr("stroke-width", 0).attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("clip-path", "url(#clip)").attr("d", xt(lt)), Me.selectAll("g").data(Re).enter().append("rect").filter((pe) => pe[1] >= D && pe[0] <= T).attr("x", (pe) => Se(pe[0])).attr("width", (pe) => Se(pe[1]) - Se(pe[0])).attr("y", 0).attr("fill", "black").attr("height", fe - 20).attr("opacity", (pe) => je.includes("" + pe[4]) ? 0.2 : 0).attr("clip-path", "url(#clip)").on("mouseenter", function(pe) {
          if (typeof window < "u" && window.jQuery)
            try {
              window.jQuery("#grid").jqGrid("resetSelection"), pe[4] && window.jQuery("#grid").jqGrid("setSelection", pe[4], !1);
            } catch {
            }
          const Ze = typeof window < "u" && window.gettext || ((F) => F), mt = typeof window < "u" ? window.datetimeformat : void 0, Ct = typeof window < "u" ? window.moment : null, Et = (F) => Ct ? Ct(F).format(mt) : String(F), E = typeof window < "u" && window.interpolate || ((F, z) => z.reduce((ae, l) => ae.replace("%s", l), F));
          pe[4] ? Te && Te.showTooltip(
            E(Ze("Between %s<br>and %s<br>the entry %s<br>sets value %s"), [
              Et(pe[0]),
              Et(pe[1]),
              pe[4],
              pe[5]
            ])
          ) : Te && Te.showTooltip(
            E(Ze("Between %s<br>and %s<br>the default value %s is set"), [
              Et(pe[0]),
              Et(pe[1]),
              pe[5]
            ])
          );
        }).on("mouseleave", () => Te && Te.hideTooltip()).on("mousemove", () => Te && Te.moveTooltip());
        const Qt = J.svg.axis().scale(at).orient("left").ticks(4).tickFormat(J.format("s"));
        Me.append("g").attr("class", "y axis").call(Qt);
        const Bt = [], Ut = Math.max((T - D) / 10, 864e5);
        let ft = new Date(D.getTime() + 864e5);
        for (; ft < T; )
          ft = new Date(ft.getFullYear(), ft.getMonth(), ft.getDate()), Bt.push(ft), ft = new Date(ft.getTime() + Ut);
        const qt = J.svg.axis().scale(Se).orient("bottom").tickValues(Bt).tickFormat((pe) => {
          const Ze = typeof window < "u" ? window.moment : null;
          return Ze ? Ze(new Date(pe)).format(
            typeof window < "u" ? window.dateformat : void 0
          ) : new Date(pe).toLocaleDateString();
        });
        Me.append("g").attr("class", "x axis").attr("transform", "translate(0," + (fe - 30) + ")").call(qt), Ge = J.behavior.zoom().x(Se).on("zoom", function() {
          const pe = Qe.getTime() - We.getTime(), Ze = pe / J.event.scale - pe, mt = 0;
          D = new Date(We.getTime() - Ze / 2 + mt), T = new Date(Qe.getTime() + Ze / 2 + mt), D < De && (D = new Date(De.getTime())), T > Ue && (T = new Date(Ue.getTime())), X.extent([D, T]), Ce(), U(), V();
        }).on("zoomstart", function() {
          We = new Date(D.getTime()), Qe = new Date(T.getTime());
        }), Me.call(Ge);
      }
      function xe() {
        U(), V();
      }
      return {
        // Vue-idiomatic mount: D3Chart passes the container element (or an object
        // { focus, context }). Classic pages keep calling init() with globals.
        mount(A, J = null, ge = null) {
          var fe, Te;
          const ve = ge || J;
          if (A && (A.nodeType === 1 ? (ee = ((fe = A.querySelector) == null ? void 0 : fe.call(A, "[data-d3-focus],#focusgraph")) || A, we = ((Te = A.querySelector) == null ? void 0 : Te.call(A, "[data-d3-context],#contextgraph")) || A, ee === we && A.childElementCount > 1 && (ee = A.children[0], we = A.children[1] || A)) : typeof A == "object" && (A.focus && (ee = A.focus), A.context && (we = A.context), A.focusEl && (ee = A.focusEl), A.contextEl && (we = A.contextEl))), ve && typeof ve == "object" && (ve.focus && (ee = ve.focus), ve.context && (we = ve.context), ve.events)) {
            this.setEvents(ve.events);
            return;
          }
          if (J && J.events) {
            this.setEvents(J.events);
            return;
          }
          xe();
        },
        update(A) {
          A && A.events ? this.setEvents(A.events) : xe();
        },
        init(A, J, ge) {
          Re = A || [], De = J, Ue = ge, D = new Date(De.getTime()), T = new Date((De.getTime() + Ue.getTime()) / 2), G = 0, ye = 0, Z = null, he = null, le(), xe(), Ce(), qe = () => xe();
          try {
            typeof window < "u" && window.jQuery ? window.jQuery(window).resize(qe) : typeof window < "u" && window.addEventListener("resize", qe);
          } catch {
          }
        },
        drawFocus: V,
        /** Replace the timeline after the data changed, keeping the view range. */
        setEvents(A) {
          Re = A || [], G = 0, ye = 0, Z = null, he = null, le(), xe();
        },
        destroy(A = null) {
          if (qe) {
            try {
              typeof window < "u" && window.jQuery ? window.jQuery(window).off("resize", qe) : window.removeEventListener("resize", qe);
            } catch {
            }
            qe = null;
          }
          try {
            un(A || ee), un(A || we), A || (un(
              typeof document < "u" ? document.getElementById("focusgraph") : null
            ), un(
              typeof document < "u" ? document.getElementById("contextgraph") : null
            ));
          } catch {
          }
          ee = null, we = null;
        }
      };
    }
    const n = e, r = Mr(), o = me(null), a = me(null), i = me(null), s = Oe(() => !!(n.meta.permissions && n.meta.permissions.hasaddperm)), f = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], g = me(f.map(() => !0)), w = me(""), R = me(""), h = me(""), S = me("00:00:00"), P = me("23:59:59");
    function v(Q, K) {
      if (!Q) return K;
      const re = new Date(typeof Q == "string" ? Q.replace(" ", "T") : Q);
      return isNaN(re.getTime()) ? K : re;
    }
    function H(Q) {
      const K = (re) => ("0" + re).slice(-2);
      return `${Q.getFullYear()}-${K(Q.getMonth() + 1)}-${K(Q.getDate())}T00:00`;
    }
    function x(Q, K) {
      w.value = H(Q), R.value = H(K);
    }
    function j() {
      return {
        events: (n.meta.extra || {}).events || [],
        horizonStart: v(n.meta.report_startdate, /* @__PURE__ */ new Date()),
        horizonEnd: v(n.meta.report_enddate, /* @__PURE__ */ new Date())
      };
    }
    const { renderer: B, mount: Y } = Co({
      el: o,
      autoResize: !1,
      enabled: !1,
      factory: ({ d3: Q, graph: K }) => t({
        t: te,
        onViewChange: x,
        d3: Q,
        graph: K
      }),
      mountArgs: () => ({ focus: a.value, context: i.value }),
      prepare: (Q) => {
        const K = j();
        Q.init(K.events, K.horizonStart, K.horizonEnd);
      }
    });
    function de() {
      Y();
    }
    function _e() {
      var Q;
      (Q = B.value) == null || Q.drawFocus();
    }
    async function se() {
      try {
        const Q = r.prefix || "", K = Q && n.origin.startsWith(Q) ? n.origin.slice(Q.length) : n.origin, re = await fr(`${K}?format=events`, {}, r);
        B.value && re && re.events && B.value.setEvents(re.events);
      } catch (Q) {
        console.error("Failed to refresh calendar events", Q);
      }
      window.jQuery && window.jQuery("#grid").trigger("reloadGrid");
    }
    async function Ne() {
      if (!B.value) return;
      const Q = n.meta.extra || {}, K = [
        {
          calendar: Q.calendar,
          startdate: w.value,
          enddate: R.value,
          value: h.value,
          priority: Q.minpriority,
          monday: g.value[0],
          tuesday: g.value[1],
          wednesday: g.value[2],
          thursday: g.value[3],
          friday: g.value[4],
          saturday: g.value[5],
          sunday: g.value[6],
          starttime: S.value,
          endtime: P.value
        }
      ];
      try {
        await fr(
          "/api/input/calendarbucket/",
          {
            method: "POST",
            body: JSON.stringify(K),
            headers: { "Content-Type": "application/json" }
          },
          r
        ), await se();
      } catch (re) {
        console.error("Failed to add calendar bucket", re);
      }
    }
    return (Q, K) => (b(), kt(O(Br), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "save-callback": se,
      onGridReady: de,
      onRowSelected: _e
    }, {
      "before-table": dt(() => [
        d("div", {
          ref_key: "chartHostEl",
          ref: o
        }, [
          d("div", zd, [
            d("div", {
              ref_key: "focusGraphEl",
              ref: a,
              "data-d3-focus": "",
              id: "focusgraph",
              style: { clear: "both", height: "210px", padding: "10px" }
            }, null, 512)
          ]),
          d("div", Wd, [
            d("div", {
              ref_key: "contextGraphEl",
              ref: i,
              "data-d3-context": "",
              id: "contextgraph",
              style: { clear: "both", height: "50px", padding: "10px" }
            }, null, 512)
          ])
        ], 512),
        s.value ? (b(), _("form", Vd, [
          d("div", Gd, [
            d("div", Yd, [
              d("div", Qd, [
                d("button", {
                  type: "button",
                  class: "btn btn-primary d-block",
                  id: "add_button",
                  disabled: !h.value,
                  onClick: Ne
                }, q(O(Ee)(O(te)("Add"))), 9, Jd)
              ]),
              d("div", Kd, [
                Fe(d("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_start_date",
                  "onUpdate:modelValue": K[0] || (K[0] = (re) => w.value = re)
                }, null, 512), [
                  [Jt, w.value]
                ]),
                d("div", Xd, q(O(Ee)(O(te)("start date"))), 1)
              ]),
              d("div", Zd, [
                Fe(d("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_end_date",
                  "onUpdate:modelValue": K[1] || (K[1] = (re) => R.value = re)
                }, null, 512), [
                  [Jt, R.value]
                ]),
                d("div", eu, q(O(Ee)(O(te)("end date"))), 1)
              ]),
              d("div", tu, [
                Fe(d("input", {
                  type: "number",
                  style: { width: "6em" },
                  class: "form-control d-inline",
                  id: "add_value",
                  "onUpdate:modelValue": K[2] || (K[2] = (re) => h.value = re)
                }, null, 512), [
                  [Jt, h.value]
                ]),
                d("div", nu, q(O(Ee)(O(te)("value"))), 1)
              ])
            ]),
            d("div", ru, [
              (b(), _(Le, null, ot(f, (re, Ie) => d("div", {
                key: re,
                class: "d-inline-block",
                style: { "text-align": "center" }
              }, [
                Fe(d("input", {
                  class: "form-check-input",
                  type: "checkbox",
                  id: "add_" + re,
                  "onUpdate:modelValue": (Re) => g.value[Ie] = Re
                }, null, 8, ou), [
                  [Eo, g.value[Ie]]
                ]),
                d("div", au, " " + q(O(Ee)(O(te)(re))) + " ", 1)
              ])), 64))
            ]),
            d("div", iu, [
              d("div", su, [
                Fe(d("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_start_time",
                  "onUpdate:modelValue": K[3] || (K[3] = (re) => S.value = re)
                }, null, 512), [
                  [Jt, S.value]
                ]),
                d("div", lu, q(O(Ee)(O(te)("start time"))), 1)
              ]),
              d("div", du, [
                Fe(d("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_end_time",
                  "onUpdate:modelValue": K[4] || (K[4] = (re) => P.value = re)
                }, null, 512), [
                  [Jt, P.value]
                ]),
                d("div", uu, q(O(Ee)(O(te)("end time"))), 1)
              ])
            ])
          ])
        ])) : ne("", !0)
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, pu = {
  key: 0,
  class: "text-center mt-5"
}, fu = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, mu = {
  __name: "CalendarDetailReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: o, reload: a, origin: i, search: s } = Zn([
      "calendardetail"
    ]);
    return (f, g) => (b(), _("div", null, [
      O(n) ? (b(), _("div", pu, [...g[1] || (g[1] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : O(o) ? (b(), kt(O(er), { key: 1 })) : O(r) ? (b(), _("div", fu, [
        ue(q(O(te)("Failed to load this report.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: g[0] || (g[0] = Be((...w) => O(a) && O(a)(...w), ["prevent"]))
        }, q(O(te)("Retry")), 1)
      ])) : O(t) ? (b(), kt(cu, {
        key: 3,
        meta: O(t),
        origin: O(i),
        search: O(s)
      }, null, 8, ["meta", "origin", "search"])) : ne("", !0)
    ]));
  }
}, hu = { style: { "text-align": "center" } }, qn = 150, gu = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = me(null);
    function n() {
      return typeof window > "u" ? 345 : Math.max(qn, Math.min(345, window.innerHeight - 340));
    }
    function r() {
      return typeof window > "u" ? 1 / 0 : Math.max(qn, window.innerHeight - 150);
    }
    const o = me(n());
    let a = !1, i = 0, s = 0;
    function f(h) {
      a = !0, i = h.clientY, s = o.value;
      try {
        h.target.setPointerCapture(h.pointerId);
      } catch {
      }
      h.preventDefault();
    }
    function g(h) {
      if (!a) return;
      const S = s + (h.clientY - i);
      o.value = Math.max(qn, Math.min(r(), S));
    }
    function w() {
      a = !1;
    }
    function R() {
      o.value > r() && (o.value = r());
    }
    return Jn(() => {
      window.addEventListener("pointermove", g), window.addEventListener("pointerup", w), window.addEventListener("resize", R);
    }), Kn(() => {
      window.removeEventListener("pointermove", g), window.removeEventListener("pointerup", w), window.removeEventListener("resize", R);
    }), (h, S) => (b(), kt(O(Br), {
      meta: e.meta,
      origin: e.origin,
      search: e.search
    }, {
      "before-table": dt(() => [
        d("div", {
          ref_key: "graphHost",
          ref: t,
          "data-d3-path": "",
          id: "svggraph",
          style: $t({ clear: "both", height: o.value + "px", overflow: "hidden" })
        }, null, 4),
        d("div", hu, [
          d("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: f
          }, null, 32)
        ]),
        S[0] || (S[0] = d("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
};
function wu(e) {
  const t = e || (typeof document < "u" ? document : null);
  if (!(!t || typeof t.querySelectorAll != "function"))
    try {
      t.querySelectorAll("svg").forEach((n) => n.remove());
    } catch {
    }
}
const yu = {
  key: 0,
  class: "text-center mt-5"
}, bu = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, vu = {
  __name: "PathReportView",
  setup(e) {
    function t({ prefix: g = "", t: w = (h) => h, d3: R = null } = {}) {
      let h = [], S = [], P = {}, v = {}, H = {}, x = {}, j = 0, B = 0, Y = 150, de = null, _e = null, se = null, Ne = null, Q = null, K = null, re = null, Ie = null, Re = { translate: [0, 0], scale: 1 }, De = null, Ue = null, D = null, T = null, G = !1;
      const ye = {}, Z = {}, he = {};
      let X = null;
      function Ge() {
        if (typeof document > "u" || document.getElementById("frepple-path-styles")) return;
        const l = document.createElement("style");
        l.id = "frepple-path-styles", l.textContent = `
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
`, document.head.appendChild(l);
      }
      const We = () => {
        var l, y;
        if (X) {
          if ((l = X.matches) != null && l.call(X, "#svggraph,[data-d3-single]")) return X;
          const p = (y = X.querySelector) == null ? void 0 : y.call(X, "#svggraph,[data-d3-path]");
          return p || X;
        }
        return typeof document < "u" ? document.getElementById("svggraph") : null;
      };
      function Qe(l) {
        return l && [
          "operation",
          "operation_alternate",
          "routing",
          "split",
          "alternate",
          "itemsupplier",
          "itemdistribution",
          "itemdistribution_alternate"
        ].includes(l.type);
      }
      function qe(l) {
        switch (l) {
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
      function ee(l) {
        if (l === void 0 || l === "") return "";
        let y = "";
        for (const p in l) {
          const c = Array.isArray(l[p]) ? l[p][0] : l[p];
          y += c + `<a href="${g}/detail/input/resource/` + window.admin_escape(String(c)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
        }
        return y;
      }
      function we(l) {
        return l.type === "resource" ? "resource" : l.type === "buffer" ? "buffer" : "operation";
      }
      function k() {
        return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
      }
      function m(l) {
        if (!l || !l.operation || typeof document > "u") return "";
        const y = document.createElement("div");
        return y.innerHTML = l.operation, (y.textContent || "").trim();
      }
      function $() {
        const l = typeof window < "u" ? window.jQuery : null;
        if (!l) return { jq: null, grid: null, ids: [] };
        const y = l("#grid");
        if (!y.length) return { jq: l, grid: null, ids: [] };
        try {
          return { jq: l, grid: y, ids: y.jqGrid("getDataIDs") || [] };
        } catch {
          return { jq: l, grid: null, ids: [] };
        }
      }
      function N() {
        const l = typeof window < "u" ? window.jQuery : null;
        l && l("#grid").find(".table-success").removeClass("table-success");
      }
      function oe(l) {
        const { jq: y, grid: p, ids: c } = $();
        if (!y || !p) return;
        let L = null;
        for (const ut of c) {
          const Pe = m(p.jqGrid("getRowData", ut));
          if (Pe && l.indexOf(Pe) >= 0) {
            const ct = p.find("#" + y.escapeSelector(String(ut)));
            ct.addClass("table-success"), L || (L = ct);
          }
        }
        if (!L) return;
        const I = L.closest(".ui-jqgrid-bdiv");
        if (!I.length) return;
        const W = L[0].offsetTop, ce = I.scrollTop(), Ae = I.height(), et = L.outerHeight();
        (W < ce || W + et > ce + Ae) && I.stop().animate({ scrollTop: W - Ae / 2 + et / 2 }, 200);
      }
      function ie(l) {
        const y = k();
        y && (y.textContent = l.tooltip ? l.tooltip.join(`
`) : l.name, y.style.display = "block"), oe(l.operationNames || [l.name]);
      }
      function le() {
        const l = k(), y = typeof window < "u" ? window.jQuery : null, p = R.event;
        if (!l || !y || !p) return;
        const c = y(l).outerWidth(), L = y(l).outerHeight();
        let I = p.clientX + 10, W = p.clientY - 32;
        I + c > window.innerWidth && (I = p.clientX - c - 10), W + L > window.innerHeight && (W = p.clientY - L - 8), W < 0 && (W = p.clientY + 16), l.style.left = I + "px", l.style.top = W + "px";
      }
      function Ce() {
        const l = k();
        l && (l.style.display = "none"), N();
      }
      function U(l) {
        if (!de || !re) return;
        const y = de.attr("viewBox");
        if (!y) return;
        const [p, c, L, I] = y.split(/[\s,]+/).map(Number), W = Re.scale || 1, [ce, Ae] = Re.translate || [0, 0], et = l.x * W + ce, ut = l.y * W + Ae, Pe = 60;
        if (et > p + Pe && et < p + L - Pe && ut > c + Pe && ut < c + I - Pe)
          return;
        const ct = p + L / 2 - l.x * W, gt = c + I / 2 - l.y * W;
        re.translate([ct, gt]), Re = { translate: [ct, gt], scale: W };
        const ln = "translate(" + ct + "," + gt + ") scale(" + W + ")";
        for (const dn of [_e, Ie])
          dn && dn.transition().duration(300).attr("transform", ln);
      }
      function V(l, y) {
        se && se.each(function(p) {
          if (!p || !(p.id === l.id || p.operationNames && p.operationNames.indexOf(y) >= 0)) return;
          const L = R.select(this);
          this.style.setProperty("--node-translate", L.attr("transform") || "translate(0,0)"), L.classed("path-node-highlight", !0);
        });
      }
      function xe() {
        se && R.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
      }
      function A(l) {
        const y = typeof window < "u" ? window.jQuery : null;
        if (!y) return;
        const p = y("#grid").jqGrid("getRowData", y(l).attr("id")), c = m(p);
        if (!c || !(c in P)) return;
        const L = h[P[c]];
        L && (U(L), V(L, c));
      }
      function J(l) {
        const y = l.currentTarget;
        D && clearTimeout(D), T = y, D = setTimeout(() => {
          D = null, T === y && A(y);
        }, 1e3);
      }
      function ge() {
        D && (clearTimeout(D), D = null), T = null, xe();
      }
      function ve() {
        const l = typeof window < "u" ? window.jQuery : null;
        !l || G || (l(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", J), l(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", ge), G = !0);
      }
      function fe() {
        const l = typeof window < "u" ? window.jQuery : null;
        !l || !G || (l(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), l(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), G = !1);
      }
      function Te() {
        const l = We();
        if (!l) return null;
        const y = typeof getComputedStyle == "function" ? getComputedStyle(l) : null, p = y ? (parseFloat(y.paddingLeft) || 0) + (parseFloat(y.paddingRight) || 0) : 0, c = y ? (parseFloat(y.paddingTop) || 0) + (parseFloat(y.paddingBottom) || 0) : 0;
        return {
          el: l,
          width: Math.max(200, (l.clientWidth || 800) - p),
          height: Math.max(150, (l.clientHeight || 400) - c)
        };
      }
      function je(l) {
        let y = l.halfW || 52, p = l.halfH || 14;
        return (l.type === "routing" || l.type === "alternate" || l.type === "split") && l.numsuboperations > 0 && (l.type === "alternate" || l.type === "split" ? p = 13 * (2 + l.numsuboperations) : p = 13 * 1.4), [y, p];
      }
      function Me() {
        if (!de) return;
        const l = Te();
        if (!l) return;
        let y = 1 / 0, p = -1 / 0, c = 1 / 0, L = -1 / 0;
        for (const Pe of h) {
          if (!he[Pe.id]) continue;
          const [ct, gt] = je(Pe);
          Pe.x - ct < y && (y = Pe.x - ct), Pe.x + ct > p && (p = Pe.x + ct), Pe.y - gt < c && (c = Pe.y - gt), Pe.y + gt > L && (L = Pe.y + gt);
        }
        if (!isFinite(y) || !isFinite(c)) return;
        c -= 50;
        const I = 40;
        let W = y - I, ce = c - I, Ae = p - y + 2 * I, et = L - c + 2 * I;
        const ut = l.width / l.height;
        if (Ae / et < ut) {
          const Pe = et * ut;
          W -= (Pe - Ae) / 2, Ae = Pe;
        } else {
          const Pe = Ae / ut;
          ce -= (Pe - et) / 2, et = Pe;
        }
        de.attr("width", l.width).attr("height", l.height).attr("viewBox", W + " " + ce + " " + Ae + " " + et), l.el.scrollTop = 0, l.el.scrollLeft = 0;
      }
      function Se() {
        if (!de) return;
        const l = Te();
        l && (de.attr("width", l.width), Me());
      }
      function at() {
        if (Ue && (clearTimeout(Ue), Ue = null), !!De) {
          try {
            De.disconnect();
          } catch {
          }
          De = null;
        }
      }
      function lt() {
        at();
        const l = We();
        !l || typeof ResizeObserver > "u" || (De = new ResizeObserver(() => {
          Ue && clearTimeout(Ue), Ue = setTimeout(() => {
            Ue = null, Se();
          }, 120);
        }), De.observe(l));
      }
      function Ye(l, y) {
        const p = {}, c = [l];
        for (p[l] = !0; c.length; ) {
          const L = c.pop();
          for (const I of S) {
            const W = I.source.id, ce = I.target.id;
            let Ae = -1;
            y ? ce === L && (Ae = W) : W === L && (Ae = ce), Ae >= 0 && !p[Ae] && (p[Ae] = !0, c.push(Ae));
          }
        }
        return p;
      }
      function Je(l) {
        const y = {};
        for (const p of h) p.level === l && (y[p.id] = !0);
        return y;
      }
      function xt(l, y) {
        let p = !0;
        for (; p; ) {
          p = !1;
          for (const c of h) {
            if (!l[c.id] || c.parent < 0) continue;
            const L = h[c.parent];
            if (!(!L || L.type !== "routing")) {
              l[L.id] || (l[L.id] = !0, p = !0);
              for (const I of h)
                if (I.parent === L.id) {
                  l[I.id] || (l[I.id] = !0, p = !0);
                  const W = Ye(I.id, y);
                  for (const ce in W)
                    l[ce] || (l[ce] = !0, p = !0);
                }
            }
          }
        }
        return l;
      }
      function Qt(l, y) {
        let p = !0;
        for (; p; ) {
          p = !1;
          for (const c of h) {
            if (!l[c.id] || c.parent < 0) continue;
            const L = h[c.parent];
            if (!L || L.type !== "routing") continue;
            const I = Ye(c.id, !0);
            for (const W in I) {
              const ce = h[parseInt(W)];
              ce && ce.type === "buffer" && !y[W] && !l[W] && (l[W] = !0, p = !0);
            }
          }
        }
        return l;
      }
      function Bt(l, y) {
        let p = !0;
        for (; p; ) {
          p = !1;
          for (const c of h) {
            if (!l[c.id] || !Qe(c)) continue;
            const L = Ye(c.id, !0);
            for (const I in L)
              !y[I] && !l[I] && (l[I] = !0, p = !0);
          }
        }
        return l;
      }
      function Ut(l, y) {
        for (const p of h) {
          if (p.type !== "resource" || y && y[p.id]) continue;
          let c = !0, L = !1;
          for (const I of S)
            if (I.type === "load" && I.target.id === p.id && (L = !0, !l[I.source.id])) {
              c = !1;
              break;
            }
          L && c && (l[p.id] = !0);
        }
        return l;
      }
      function ft(l, y) {
        let p = !0;
        for (; p; ) {
          p = !1;
          for (const c of h) {
            if (l[c.id] || y && y[c.id] || !Qe(c)) continue;
            let L = !1, I = !0;
            for (const W of S) {
              if (W.type !== "flow") continue;
              let ce = null;
              if (W.source.id === c.id && W.target.type === "buffer" ? ce = W.target : W.target.id === c.id && W.source.type === "buffer" && (ce = W.source), !!ce && (L = !0, !l[ce.id])) {
                I = !1;
                break;
              }
            }
            L && I && (l[c.id] = !0, p = !0);
          }
        }
        return l;
      }
      function qt(l, y) {
        for (const p of h) {
          if (p.type !== "buffer" || y[p.id]) continue;
          let c = !1, L = !0;
          for (const I of S)
            if (I.type === "flow" && I.target.id === p.id && Qe(I.source) && (c = !0, !l[I.source.id])) {
              L = !1;
              break;
            }
          c && L && (l[p.id] = !0);
        }
        return l;
      }
      function pe() {
        for (const c of h) he[c.id] = !0;
        const l = {};
        let y = null, p = null;
        for (const c in ye)
          ye[c] && (y === null || parseFloat(c) < y) && (y = parseFloat(c));
        for (const c in Z)
          Z[c] && (p === null || parseFloat(c) > p) && (p = parseFloat(c));
        if (y !== null) {
          let c = {};
          const L = Je(y);
          for (const I in L) l[I] = !0;
          for (const I in L) {
            const W = Ye(parseInt(I), !0);
            for (const ce in W) L[ce] || (c[ce] = !0);
          }
          c = xt(c, !0), c = qt(c, l), c = ft(c, l), c = Ut(c, l);
          for (const I in c) l[I] || (he[I] = !1);
        }
        if (p !== null) {
          let c = {};
          const L = Je(p), I = {};
          for (const W in L) {
            l[W] = !0;
            const ce = Ye(parseInt(W), !0);
            for (const Ae in ce) I[Ae] = !0;
          }
          for (const W in L) {
            const ce = Ye(parseInt(W), !1);
            for (const Ae in ce) L[Ae] || (c[Ae] = !0);
          }
          c = xt(c, !1), c = Bt(c, I), c = Qt(
            c,
            I
          ), c = qt(c, l), c = ft(c, l), c = Ut(c, l);
          for (const W in c) l[W] || (he[W] = !1);
        }
        se && se.style("display", (c) => he[c.id] ? null : "none"), Ne && Ne.style(
          "display",
          (c) => he[c.source.id] && he[c.target.id] ? null : "none"
        ), Q && (Q.style("display", (c) => {
          for (const L in ye)
            if (ye[L] && c.level > parseFloat(L)) return "none";
          for (const L in Z)
            if (Z[L] && c.level < parseFloat(L)) return "none";
          return null;
        }), Q.selectAll("line.level-upstream-vertical").style("display", (c) => c.show_upstream && !ye[c.level] ? null : "none"), Q.selectAll("line.level-downstream-vertical").style(
          "display",
          (c) => c.show_downstream && !Z[c.level] ? null : "none"
        )), F();
      }
      function Ze(l, y) {
        const p = y === "upstream" ? ye : Z;
        if (p[l]) delete p[l];
        else {
          for (const c in p) p[c] && delete p[c];
          p[l] = !0;
        }
        pe();
      }
      function mt(l, y) {
        R.event.stopPropagation(), Ze(l.level, y);
      }
      function Ct(l) {
        if (l.parent >= 0 && l.suboperindex >= 0) {
          const y = h[l.parent], p = y && y.halfW ? 2 * y.halfW : 105, c = y && y.numsuboperations > 0 ? y.numsuboperations : 1, L = 8, I = 4, W = (p - 2 * L) / c;
          l._subopW = W - 2 * I;
        }
        return "translate(" + l.x + " " + l.y + ")";
      }
      function Et(l) {
        const y = 2 * l.alpha / 10;
        se.attr("transform", (p) => {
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
          ].includes(p.type))
            if (p.parent >= 0)
              if (p.suboperindex < 0)
                p.x = h[p.parent].x, p.y = h[p.parent].y + (p.suboperindex + h[p.parent].numsuboperations + 1) * 30 - 5;
              else {
                const c = h[p.parent], L = c && c.halfW ? 2 * c.halfW : 105, I = L / 2, W = 8;
                p.y = h[p.parent].y, p.x = h[p.parent].x - I + W + (p.suboperindex - 0.5) * (L - 2 * W) / h[p.parent].numsuboperations;
              }
            else
              p.x = Y * (0.5 + B - p.level), p.type !== "buffer" && (p.y += (1e3 - p.y) * y);
          else p.parent < 0 && (p.type !== "resource" && (p.x = Y * (0.5 + B - p.level)), p.y += (1e3 - p.y) * y);
          return Ct(p);
        }), E();
      }
      function E() {
        Ne && Ne.attr("d", function(l) {
          const y = l.source, p = l.target, c = (y.x + p.x) / 2;
          return `M${y.x},${y.y} C${c},${y.y} ${c},${p.y} ${p.x},${p.y}`;
        });
      }
      function F() {
        if (!Q) return;
        let l = 1 / 0;
        for (const p of h) {
          let c = p.y;
          p.type === "resource" ? c = p.y - (p.halfH || 14) : (p.type === "routing" || p.type === "alternate" || p.type === "split") && p.numsuboperations && (c = p.type === "routing" ? p.y - 40 : p.y - 13), c < l && (l = c);
        }
        isFinite(l) || (l = 60);
        const y = l - 40;
        Q.attr("transform", (p) => "translate(" + p.x + " " + y + ")");
      }
      function z(l) {
        const y = R, p = We();
        if (!y || !p) return;
        h = [], S = [], P = {}, v = {}, H = {}, x = {}, j = 0, B = 0;
        for (const C in ye) delete ye[C];
        for (const C in Z) delete Z[C];
        const c = l && l.rows || [];
        let L = -1;
        const I = {};
        for (const C of c) {
          const ke = C.operation || C.item || C.id;
          if (!ke || ke in P && C.type !== "purchase") continue;
          const tt = parseInt(C.realdepth) || 0;
          x[tt] = !0, tt < j && (j = tt), tt > B && (B = tt);
          let Tt = -1;
          C.parentoper != null && C.parentoper in P && (Tt = P[C.parentoper]);
          let wt = "operation";
          (C.alternate === "true" || C.alternate === !0) && (wt = "operation_alternate"), ["alternate", "routing", "split"].includes(C.type) ? wt = C.type : C.type === "purchase" ? wt = "itemsupplier" : C.type === "distribution" && (wt = C.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
          const Rn = C.numsuboperations != null ? Math.abs(parseInt(C.numsuboperations)) : 0;
          let nt = -1;
          if (wt === "itemsupplier" && Array.isArray(C.buffers)) {
            const $e = C.buffers.map((Ve) => Ve[0]).sort().join("|");
            $e && $e in I && (nt = I[$e]);
          }
          if (nt < 0)
            L += 1, nt = h.push({
              id: L,
              level: tt,
              name: ke,
              operationNames: [ke],
              item: C.item || ke,
              tooltip: C.type === "purchase" ? [ke.replace(" from ", ` from:
`) + " (" + (C.priority || 1) + ")"] : [ke],
              weight: 1,
              type: wt,
              parent: Tt,
              suboperindex: C.suboperation != null ? parseInt(C.suboperation) : 0,
              numsuboperations: Rn,
              halfW: 52,
              halfH: 13,
              y: 1e3 + L,
              charge: Tt > -1 ? 0 : -200
            }) - 1;
          else if (wt === "itemsupplier") {
            const $e = ke.split(" from "), Ve = ($e.length > 1 ? $e[1] : ke) + " (" + (C.priority || 1) + ")", Ot = h[nt];
            Ot.tooltip.indexOf(Ve) < 0 && Ot.tooltip.push(Ve), Ot.operationNames.indexOf(ke) < 0 && Ot.operationNames.push(ke);
          }
          if (P[ke] = h[nt].id, Array.isArray(C.blockedby))
            for (const $e of C.blockedby)
              $e && $e[0] in P && S.push({
                source: h[P[$e[0]]],
                target: h[nt],
                type: "depends"
              });
          if (Array.isArray(C.blocking))
            for (const $e of C.blocking)
              $e && $e[0] in P && S.push({
                source: h[nt],
                target: h[P[$e[0]]],
                type: "depends"
              });
          if (Array.isArray(C.resources))
            for (const $e of C.resources) {
              const Ve = $e && $e[0];
              Ve && (Ve in v || (L += 1, v[Ve] = h.push({
                id: L,
                level: tt,
                name: Ve,
                weight: 1,
                type: "resource",
                parent: -1,
                suboperindex: 0,
                numsuboperations: 0,
                halfW: 34,
                halfH: 14,
                y: 900 + L,
                charge: -200
              }) - 1), S.push({ source: h[nt], target: h[v[Ve]], type: "load" }));
            }
          if (Array.isArray(C.buffers))
            for (const $e of C.buffers) {
              const Ve = $e && $e[0];
              if (!Ve) continue;
              const Ot = $e[1] > 0, ur = $e[2] === "infinite", Pt = Ot ? tt - 0.5 : tt + 0.5;
              if (Pt < j && (j = Pt), Pt > B && (B = Pt), Ve in H) {
                const Dn = h[H[Ve]];
                Dn.level < Pt && (Dn.level = Pt), ur && (Dn.infinite = !0), Ot ? S.push({ source: h[nt], target: h[H[Ve]], type: "flow" }) : S.push({ source: h[H[Ve]], target: h[nt], type: "flow" });
              } else
                L += 1, H[Ve] = h.push({
                  id: L,
                  level: Pt,
                  name: Ve,
                  weight: 1,
                  type: "buffer",
                  infinite: ur,
                  parent: -1,
                  suboperindex: 0,
                  numsuboperations: 0,
                  halfW: 30,
                  halfH: 10,
                  y: 1050,
                  charge: -200
                }) - 1, Ot ? S.push({ source: h[nt], target: h[H[Ve]], type: "flow" }) : S.push({ source: h[H[Ve]], target: h[nt], type: "flow" });
            }
        }
        if (!h.length) return;
        let W = !0, ce = 50;
        for (; W && ce-- > 0; ) {
          W = !1;
          for (const C of S) {
            if (C.type !== "flow" && C.type !== "depends") continue;
            const ke = C.source, tt = C.target;
            if (C.type === "depends" && ke.parent >= 0 && ke.parent === tt.parent) continue;
            let Tt = ke.level;
            ke.parent >= 0 && h[ke.parent] && (Tt = Math.max(Tt, h[ke.parent].level));
            let wt = tt.level;
            if (tt.parent >= 0 && h[tt.parent] && (wt = Math.max(wt, h[tt.parent].level)), Tt > wt) continue;
            const Rn = ke.type === "buffer" || tt.type === "buffer" ? 0.5 : 1, nt = wt + Rn;
            let $e = ke;
            ke.parent >= 0 && h[ke.parent] && ($e = h[ke.parent]), $e.level < nt && ($e.level = nt, nt > B && (B = nt), W = !0);
          }
        }
        const Ae = {};
        for (const C of h) Ae[C.level] = !0;
        const et = Object.keys(Ae).map(parseFloat).sort((C, ke) => C - ke), ut = {};
        for (let C = 0; C < et.length; C++) ut[et[C]] = C * 0.5;
        for (const C of h) C.level = ut[C.level];
        const Pe = {};
        for (const C in x) {
          const ke = parseFloat(C);
          ut[ke] !== void 0 && (Pe[ut[ke]] = !0);
        }
        x = Pe, j = et.length > 0 ? 0 : j, B = et.length > 0 ? (et.length - 1) * 0.5 : B, p.innerHTML = "", Ge();
        const ct = Te(), gt = ct ? ct.width : p.clientWidth || 800, ln = 2e3;
        Y = gt / (B - j + 1), Y < 500 && (Y = 500);
        for (const C of h) C.x = Y * (0.5 + B - C.level);
        K = y.layout.force().charge((C) => C.charge || -200).linkDistance(70).size([gt, ln]).nodes(h).links(S).start(), de = y.select(p).append("svg").attr("width", gt).attr("height", ln).attr("preserveAspectRatio", "xMinYMin meet"), _e = de.append("g");
        const dn = de.append("defs"), dr = (C, ke) => {
          dn.append("marker").attr("id", C).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", ke);
        };
        dr("path-arrow", "#475569"), dr("path-arrow-load", "#94a3b8"), Ne = _e.selectAll("path.graphlink").data(S).enter().append("path").attr("class", (C) => "graphlink " + C.type).attr("fill", "none").attr(
          "stroke",
          (C) => C.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
        ).attr("stroke-width", (C) => C.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (C) => C.type === "load" ? "5,4" : null).attr(
          "marker-end",
          (C) => C.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
        ), se = _e.selectAll("g.path-node").data(h).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(C) {
          y.event && y.event.defaultPrevented || (window.location.href = `${g}/detail/input/${we(C)}/${window.admin_escape(C.name)}/`);
        }).on("mouseover", function(C) {
          ie(C);
        }).on("mousemove", function() {
          le();
        }).on("mouseout", function() {
          const C = R.event;
          C && C.relatedTarget && this.contains(C.relatedTarget) || Ce();
        }).call(K.drag), se.filter((C) => C.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (C) => qe(C.type)), se.filter((C) => C.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (C) => qe(C.type)), se.filter((C) => C.type !== "resource" && C.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (C) => qe(C.type)), se.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((C) => C.name && C.name.length > 16 ? C.name.slice(0, 15) + "…" : C.name), K.on("tick", Et), ae(), re = y.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
          Re = {
            translate: [y.event.translate[0], y.event.translate[1]],
            scale: y.event.scale
          };
          const C = "translate(" + Re.translate + ") scale(" + Re.scale + ")";
          _e.attr("transform", C), Ie && Ie.attr("transform", C);
        }), de.call(re).on("dblclick.zoom", null), pe(), ve(), lt(), Me();
      }
      function ae(l) {
        const y = [];
        for (const c in x) y.push(parseFloat(c));
        y.sort((c, L) => c - L);
        const p = [];
        for (let c = 0; c < y.length; c++)
          p.push({
            level: y[c],
            x: Y * (0.5 + B - y[c]),
            y: 900,
            show_upstream: c < y.length - 1,
            show_downstream: c > 0
          });
        Ie = de.append("svg:g"), Q = Ie.selectAll("g.level-control").data(p).enter().append("svg:g").attr("class", "level-control").attr("transform", (c) => "translate(" + c.x + " " + c.y + ")"), Q.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (c) => c.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (c) => mt(c, "upstream")).append("svg:title").text(w("Collapse/expand upstream")), Q.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (c) => c.show_upstream ? null : "none").on("click", (c) => mt(c, "upstream")), Q.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (c) => c.show_upstream ? null : "none").on("click", (c) => mt(c, "upstream")), Q.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (c) => c.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (c) => mt(c, "downstream")).append("svg:title").text(w("Collapse/expand downstream")), Q.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (c) => c.show_downstream ? null : "none").on("click", (c) => mt(c, "downstream")), Q.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (c) => c.show_downstream ? null : "none").on("click", (c) => mt(c, "downstream")), F();
      }
      return {
        id: "path",
        globals: { reslistfmt: ee },
        mount(l, y) {
          if (l && (X = l), y)
            try {
              z(y);
            } catch (p) {
              console.error("Failed to draw the supply path graph", p);
            }
        },
        update(l) {
          if (l)
            try {
              z(l);
            } catch (y) {
              console.error("Failed to draw the supply path graph", y);
            }
        },
        resize: Se,
        destroy(l = null) {
          if (fe(), at(), D && (clearTimeout(D), D = null), T = null, Ce(), xe(), K && K.stop(), de)
            try {
              de.remove();
            } catch {
            }
          try {
            wu(l || X);
          } catch {
          }
          se = null, Ne = null, Q = null, Ie = null, de = null, _e = null, Re = { translate: [0, 0], scale: 1 }, (!l || l === X) && (X = null);
        }
      };
    }
    Xn(To, t);
    const { meta: n, loading: r, error: o, isNotFound: a, reload: i, origin: s, search: f } = Zn(["path"]);
    return (g, w) => (b(), _("div", null, [
      O(r) ? (b(), _("div", yu, [...w[1] || (w[1] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : O(a) ? (b(), kt(O(er), { key: 1 })) : O(o) ? (b(), _("div", bu, [
        ue(q(O(te)("Failed to load this report.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: w[0] || (w[0] = Be((...R) => O(i) && O(i)(...R), ["prevent"]))
        }, q(O(te)("Retry")), 1)
      ])) : O(n) ? (b(), kt(gu, {
        key: 3,
        meta: O(n),
        origin: O(s),
        search: O(f)
      }, null, 8, ["meta", "origin", "search"])) : ne("", !0)
    ]));
  }
};
function ku(e) {
  const t = window.gettext ? window.gettext("days") : "days";
  let n = 0, r = 0, o, a = [], i = [];
  if (e === void 0 || e === "" || e === null) return "";
  if (typeof e == "number")
    r = e, o = Math.sign(r);
  else
    switch (o = e.indexOf("-") > -1 ? -1 : 1, a = e.replace(/ +/g, " ").split(" "), a.length === 1 ? (i = e.split(":"), n = 0) : (i = a[1].split(":"), n = a[0] !== "" ? parseFloat(a[0]) : 0), i.length) {
      case 0:
        r = Math.abs(n) * 86400;
        break;
      case 1:
        r = Math.abs(n) * 86400 + (i[0] !== "" ? Math.abs(parseFloat(i[0])) : 0);
        break;
      case 2:
        r = Math.abs(n) * 86400 + (i[0] !== "" ? Math.abs(parseFloat(i[0])) : 0) * 60 + (i[1] !== "" ? parseFloat(i[1]) : 0);
        break;
      default:
        r = Math.abs(n) * 86400 + (i[0] !== "" ? Math.abs(parseFloat(i[0])) : 0) * 3600 + (i[1] !== "" ? parseFloat(i[1]) : 0) * 60 + (i[2] !== "" ? parseFloat(i[2]) : 0);
    }
  r = Math.abs(r), n = o < 0 ? Math.floor(r / 86400) : Math.ceil(r / 86400);
  let s = "";
  const f = o * n;
  return f <= 0 ? s = '<div class="invStatus" style="background-color: #008000">' : f > 7 ? s = '<div class="invStatus" style="background-color: #f00">' : s = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - f / 7) * 255) + ',0)">', s + (o * n).toString() + " " + t + "</div>";
}
function _u(e, t, n) {
  const r = parseFloat(n.plannedquantity);
  return (isNaN(r) || parseFloat(n.quantity) - r > 0) && n.status !== "closed" && n.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(e) + "</div>" : window.grid.formatNumber(e);
}
function xu(e, t, n) {
  const r = parseFloat(n.delay);
  return isNaN(r) || n.status === "closed" || n.status === "canceled" ? "" : r <= 0 ? 'style="background-color: #008000"' : r > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - r / 7) * 255) + ',0)"';
}
function Su() {
  return { globals: { delayfmt: ku, plannedquantitycellattr: _u } };
}
function Eu() {
  return { globals: { enddatecellattr: xu } };
}
const Ou = {
  __name: "DemandListView",
  setup(e) {
    return Xn(Ur, Su), (t, n) => (b(), kt(O(tr), null, {
      save_undo_buttons: dt((r) => [
        yt(t.$slots, "save_undo_buttons", bt(vt(r)))
      ]),
      toolicons: dt((r) => [
        yt(t.$slots, "toolicons", bt(vt(r)))
      ]),
      "toolicons-extra": dt((r) => [
        yt(t.$slots, "toolicons-extra", bt(vt(r)))
      ]),
      after_table: dt((r) => [
        yt(t.$slots, "after_table", bt(vt(r)))
      ]),
      _: 3
    }));
  }
}, Ru = {
  __name: "DeliveryOrderListView",
  setup(e) {
    return Xn(Ur, Eu), (t, n) => (b(), kt(O(tr), null, {
      save_undo_buttons: dt((r) => [
        yt(t.$slots, "save_undo_buttons", bt(vt(r)))
      ]),
      toolicons: dt((r) => [
        yt(t.$slots, "toolicons", bt(vt(r)))
      ]),
      "toolicons-extra": dt((r) => [
        yt(t.$slots, "toolicons-extra", bt(vt(r)))
      ]),
      after_table: dt((r) => [
        yt(t.$slots, "after_table", bt(vt(r)))
      ]),
      _: 3
    }));
  }
}, Du = {
  __name: "InputGridReportView",
  setup(e) {
    return (t, n) => (b(), kt(O(tr), null, {
      save_undo_buttons: dt((r) => [
        yt(t.$slots, "save_undo_buttons", bt(vt(r)))
      ]),
      toolicons: dt((r) => [
        yt(t.$slots, "toolicons", bt(vt(r)))
      ]),
      "toolicons-extra": dt((r) => [
        yt(t.$slots, "toolicons-extra", bt(vt(r)))
      ]),
      after_table: dt((r) => [
        yt(t.$slots, "after_table", bt(vt(r)))
      ]),
      _: 3
    }));
  }
}, On = (e) => (t, n, r) => ({
  path: t,
  name: n,
  component: e,
  meta: { app: "input", reportKey: r }
}), Ke = On(Du), Cu = On(Ou), In = On(Ru), be = (e, t, n) => ({
  path: e,
  name: t,
  component: Hd,
  meta: { app: "input", reportKey: n }
}), St = On(vu), Tu = [
  // Master data grids.
  Ke("/data/input/buffer/", "input-buffer-list", "freppledb.input.views.inventory.BufferList"),
  Ke(
    "/data/input/calendar/",
    "input-calendar-list",
    "freppledb.input.views.manufacturing.CalendarList"
  ),
  Ke(
    "/data/input/calendarbucket/",
    "input-calendarbucket-list",
    "freppledb.input.views.manufacturing.CalendarBucketList"
  ),
  Ke("/data/input/customer/", "input-customer-list", "freppledb.input.views.sales.CustomerList"),
  In(
    "/data/input/deliveryorder/",
    "input-deliveryorder-list",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  Cu("/data/input/demand/", "input-demand-list", "freppledb.input.views.sales.DemandList"),
  Ke("/data/input/item/", "input-item-list", "freppledb.input.views.sales.ItemList"),
  Ke(
    "/data/input/itemdistribution/",
    "input-itemdistribution-list",
    "freppledb.input.views.inventory.ItemDistributionList"
  ),
  Ke(
    "/data/input/itemsupplier/",
    "input-itemsupplier-list",
    "freppledb.input.views.purchasing.ItemSupplierList"
  ),
  Ke("/data/input/location/", "input-location-list", "freppledb.input.views.sales.LocationList"),
  Ke(
    "/data/input/operation/",
    "input-operation-list",
    "freppledb.input.views.manufacturing.OperationList"
  ),
  Ke(
    "/data/input/operationdependency/",
    "input-operationdependency-list",
    "freppledb.input.views.manufacturing.OperationDependencyList"
  ),
  Ke(
    "/data/input/operationmaterial/",
    "input-operationmaterial-list",
    "freppledb.input.views.manufacturing.OperationMaterialList"
  ),
  Ke(
    "/data/input/operationresource/",
    "input-operationresource-list",
    "freppledb.input.views.manufacturing.OperationResourceList"
  ),
  Ke(
    "/data/input/resourceskill/",
    "input-resourceskill-list",
    "freppledb.input.views.capacity.ResourceSkillList"
  ),
  Ke(
    "/data/input/setupmatrix/",
    "input-setupmatrix-list",
    "freppledb.input.views.capacity.SetupMatrixList"
  ),
  Ke(
    "/data/input/setuprule/",
    "input-setuprule-list",
    "freppledb.input.views.capacity.SetupRuleList"
  ),
  Ke("/data/input/skill/", "input-skill-list", "freppledb.input.views.capacity.SkillList"),
  Ke(
    "/data/input/supplier/",
    "input-supplier-list",
    "freppledb.input.views.purchasing.SupplierList"
  ),
  In(
    "/data/input/deliveryorder/item/:name(.+)/",
    "input-deliveryorder-item",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  In(
    "/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-deliveryorder-consumed",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  Ke(
    "/data/input/resource/",
    "input-resource-list",
    "freppledb.input.views.capacity.ResourceList"
  ),
  // Work orders.
  be(
    "/data/input/workorder/",
    "input-workorder-list",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  be(
    "/data/input/workorder/item/:name(.+)/",
    "input-workorder-item",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  be(
    "/data/input/workorder/location/:name(.+)/",
    "input-workorder-location",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  be(
    "/data/input/workorder/operation/:name(.+)/",
    "input-workorder-operation",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  be(
    "/data/input/workorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-workorder-consumed",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  be(
    "/data/input/workorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-workorder-produced",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  be(
    "/data/input/workorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/",
    "input-workorder-operationplanmaterial",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  // Purchase orders.
  be(
    "/data/input/purchaseorder/",
    "input-purchaseorder-list",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  be(
    "/data/input/purchaseorder/item/:name(.+)/",
    "input-purchaseorder-item",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  be(
    "/data/input/purchaseorder/location/:name(.+)/",
    "input-purchaseorder-location",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  be(
    "/data/input/purchaseorder/supplier/:name(.+)/",
    "input-purchaseorder-supplier",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  be(
    "/data/input/purchaseorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-purchaseorder-produced",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  be(
    "/data/input/purchaseorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/",
    "input-purchaseorder-operationplanmaterial",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  // Manufacturing orders.
  be(
    "/data/input/manufacturingorder/",
    "input-manufacturingorder-list",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  be(
    "/data/input/manufacturingorder/item/:name(.+)/",
    "input-manufacturingorder-item",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  be(
    "/data/input/manufacturingorder/location/:name(.+)/",
    "input-manufacturingorder-location",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  be(
    "/data/input/manufacturingorder/operation/:name(.+)/",
    "input-manufacturingorder-operation",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  be(
    "/data/input/manufacturingorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-manufacturingorder-consumed",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  be(
    "/data/input/manufacturingorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-manufacturingorder-produced",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  be(
    "/data/input/manufacturingorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/",
    "input-manufacturingorder-operationplanmaterial",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  // Distribution orders.
  be(
    "/data/input/distributionorder/",
    "input-distributionorder-list",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  be(
    "/data/input/distributionorder/item/:name(.+)/",
    "input-distributionorder-item",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  be(
    "/data/input/distributionorder/location/:name(.+)/in/",
    "input-distributionorder-location-in",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  be(
    "/data/input/distributionorder/location/:name(.+)/out/",
    "input-distributionorder-location-out",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  be(
    "/data/input/distributionorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-distributionorder-consumed",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  be(
    "/data/input/distributionorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-distributionorder-produced",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  be(
    "/data/input/distributionorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/",
    "input-distributionorder-operationplanmaterial",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  // Operationplan detail screens.
  be(
    "/data/input/operationplanmaterial/",
    "input-operationplanmaterial-list",
    "freppledb.input.views.inventory.InventoryDetail"
  ),
  be(
    "/data/input/operationplanmaterial/buffer/:name(.+)/",
    "input-operationplanmaterial-buffer",
    "freppledb.input.views.inventory.InventoryDetail"
  ),
  be(
    "/data/input/operationplanmaterial/item/:name(.+)/",
    "input-operationplanmaterial-item",
    "freppledb.input.views.inventory.InventoryDetail"
  ),
  be(
    "/data/input/operationplanresource/",
    "input-operationplanresource-list",
    "freppledb.input.views.capacity.ResourceDetail"
  ),
  be(
    "/data/input/operationplanresource/resource/:name(.+)/",
    "input-operationplanresource-resource",
    "freppledb.input.views.capacity.ResourceDetail"
  ),
  // The calendar detail screen.
  {
    path: "/data/input/calendardetail/:name(.+)/",
    name: "input-calendardetail",
    component: mu,
    meta: { app: "input", reportKey: "freppledb.input.views.manufacturing.CalendarDetail" }
  },
  // Supply path (upstream) and where-used (downstream) trees.
  // PathReportView imports the D3 path renderer.
  St(
    "/supplypath/buffer/:name(.+)/",
    "input-supplypath-buffer",
    "freppledb.input.views.utils.UpstreamBufferPath"
  ),
  St(
    "/supplypath/demand/:name(.+)/",
    "input-supplypath-demand",
    "freppledb.input.views.utils.UpstreamDemandPath"
  ),
  St(
    "/supplypath/item/:name(.+)/",
    "input-supplypath-item",
    "freppledb.input.views.utils.UpstreamItemPath"
  ),
  St(
    "/supplypath/operation/:name(.+)/",
    "input-supplypath-operation",
    "freppledb.input.views.utils.UpstreamOperationPath"
  ),
  St(
    "/supplypath/resource/:name(.+)/",
    "input-supplypath-resource",
    "freppledb.input.views.utils.UpstreamResourcePath"
  ),
  St(
    "/whereused/buffer/:name(.+)/",
    "input-whereused-buffer",
    "freppledb.input.views.utils.DownstreamBufferPath"
  ),
  St(
    "/whereused/item/:name(.+)/",
    "input-whereused-item",
    "freppledb.input.views.utils.DownstreamItemPath"
  ),
  St(
    "/whereused/operation/:name(.+)/",
    "input-whereused-operation",
    "freppledb.input.views.utils.DownstreamOperationPath"
  ),
  St(
    "/whereused/resource/:name(.+)/",
    "input-whereused-resource",
    "freppledb.input.views.utils.DownstreamResourcePath"
  )
], Pu = "/spa/api/input/context/", tc = { app: "input", routes: Tu, contextPath: Pu };
export {
  Pu as contextPath,
  tc as default,
  Tu as routes
};
