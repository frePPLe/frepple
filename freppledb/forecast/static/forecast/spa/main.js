import { toValue as pl, ref as He, effectScope as p0, computed as Ie, watch as Yr, isRef as h0, shallowRef as m0, defineComponent as Pl, h as bs, getCurrentInstance as g0, getCurrentScope as b0, onScopeDispose as Bd, Fragment as De, inject as y0, onMounted as ni, createVNode as Zn, Text as _0, toRaw as nn, resolveDirective as ri, openBlock as bt, createElementBlock as Et, unref as q, normalizeStyle as Xo, createElementVNode as B, toDisplayString as wt, renderList as vn, normalizeClass as an, withDirectives as An, createTextVNode as Oe, createCommentVNode as Xt, onBeforeUnmount as Nl, nextTick as ys, onUnmounted as jd, createBlock as Dn, withModifiers as Il, vShow as qd, vModelText as v0, renderSlot as ln, withCtx as hn, provide as Ts, normalizeProps as yn, guardReactiveProps as _n, createApp as w0 } from "vue";
import { defineStore as E0, createPinia as S0 } from "pinia";
import { FreppleGrid as k0, TreeCreatorKey as Hd, useReportScreen as x0, NotFound as C0, FormatterCreatorKey as A0, GridReportView as Ll, useSpaStore as M0, TitleRow as T0, apiGet as R0, preferenceVersionHeaders as O0, applyPreferenceEnvelope as P0, fetchReportPreferences as N0, callWidget as uf, publishPreferences as I0, PivotRendererKey as L0, PivotReportView as D0 } from "@spa";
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
const $0 = (e) => e == null, U0 = (e) => e && typeof e == "object", z0 = (e) => $0(e) || Array.isArray(e) && e.length === 0 || U0(e) && Object.keys(e).length === 0 || typeof e == "string" && e.trim().length === 0, ns = (e) => e === "" || e === null || e === void 0 ? !1 : !isNaN(parseFloat(e)) && isFinite(e), B0 = (e, n) => {
  if (!e) return "";
  const i = new Date(e);
  return moment(i).format(n || window.dateformat);
}, j0 = (e) => {
  if (!e) return "";
  const n = new Date(e);
  return moment(n).format("HH:mm:ss");
};
function Dl(e, n = 300) {
  let i;
  return function(...u) {
    const h = () => {
      i = null, e.apply(this, u);
    };
    clearTimeout(i), i = setTimeout(h, n), i || e.apply(this, u);
  };
}
function ff(e) {
  return e ? String(e).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function _s(e) {
  return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function q0(e) {
  return e ? {
    showTooltip: function(n, i) {
      let l = e.select("#tooltip");
      l.empty() && (l = e.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), l.html("" + n).style("display", "block"), this.moveTooltip(i);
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
      const l = i.pageX != null ? i.pageX : 0, u = i.pageY != null ? i.pageY : 0, h = l + 5;
      let m = u - 28;
      const b = e.select("#tooltip");
      if (b.empty() || !b.node()) return;
      const _ = window.innerWidth - b.node().offsetWidth - 20, E = window.innerHeight - b.node().offsetHeight - 20;
      if (h > _ && (m = u + 5), m > E && (m = u - b.node().offsetHeight - 25), b.style("left", h + "px"), b.style("top", m + "px"), typeof i.stopPropagation == "function")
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
function Vd(e, n) {
  return function() {
    return e.apply(n, arguments);
  };
}
const { toString: H0 } = Object.prototype, { getPrototypeOf: fr } = Object, { iterator: oi, toStringTag: Wd } = Symbol, dr = (({ hasOwnProperty: e }) => (n, i) => e.call(n, i))(Object.prototype), Yd = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), Rs = (e, n, i) => e === Object.prototype || !i && n === null, V0 = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const n = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && n.push(...Object.getOwnPropertySymbols(e)), n.every((i) => {
    if (Yd(i))
      return !1;
    const l = Object.getOwnPropertyDescriptor(e, i);
    return !!l && l.configurable && l.writable === !0;
  });
}, Fl = (e, n) => {
  let i = e;
  const l = [];
  for (; i != null; ) {
    if (l.indexOf(i) !== -1)
      return !1;
    l.push(i);
    const u = fr(i);
    if (Rs(i, u, i === e))
      return !1;
    if (dr(i, n))
      return !0;
    i = u;
  }
  return !1;
}, W0 = (e, n) => e != null && Fl(e, n) ? e[n] : void 0, Y0 = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const n = fr(e);
  if (n === null && V0(e))
    return e;
  const i = /* @__PURE__ */ Object.create(null), l = /* @__PURE__ */ Object.create(null), u = [];
  let h = e;
  for (; h != null && u.indexOf(h) === -1; ) {
    u.push(h);
    const m = h === e ? n : fr(h);
    if (Rs(h, m, h === e))
      break;
    const b = Object.getOwnPropertyNames(h);
    Object.getOwnPropertySymbols && b.push(...Object.getOwnPropertySymbols(h));
    for (const _ of b)
      Yd(_) || dr(l, _) || (i[_] = e[_], l[_] = !0);
    h = m;
  }
  return i;
}, $l = /* @__PURE__ */ ((e) => (n) => {
  const i = H0.call(n);
  return e[i] || (e[i] = i.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), $n = (e) => (e = e.toLowerCase(), (n) => $l(n) === e), Os = (e) => (n) => typeof n === e, { isArray: Gr } = Array, Jr = Os("undefined");
function xo(e) {
  return e !== null && !Jr(e) && e.constructor !== null && !Jr(e.constructor) && wn(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Kd = $n("ArrayBuffer");
function K0(e) {
  let n;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? n = ArrayBuffer.isView(e) : n = e && e.buffer && Kd(e.buffer), n;
}
const X0 = Os("string"), wn = Os("function"), G0 = Os("number"), Co = (e) => e !== null && typeof e == "object", J0 = (e) => e === !0 || e === !1, fs = (e) => {
  if (!Co(e))
    return !1;
  const n = fr(e);
  return (n === null || n === Object.prototype || fr(n) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
  // value is tagged/iterable, ignoring members reachable only through shared
  // or terminal prototype boundaries. This is exactly what
  // hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
  // above (null, Object.prototype, or a terminal null-prototype template) is
  // a boundary, so the walk never inspects anything but `val`'s own members,
  // and stops before even those when `val` is itself the boundary
  // Object.prototype. Checking that inline avoids allocating the walker's
  // `seen` list twice per call on the mergeConfig / merge hot path.
  (Rs(e, n, !0) || !dr(e, Wd) && !dr(e, oi));
}, Q0 = (e) => {
  if (!Co(e) || xo(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Z0 = $n("Date"), tb = $n("File"), eb = (e) => !!(e && typeof e.uri < "u"), nb = (e) => e && typeof e.getParts < "u", rb = $n("Blob"), ob = $n("FileList"), ib = $n("Set"), sb = (e) => Co(e) && wn(e.pipe);
function ab() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const df = ab(), pf = typeof df.FormData < "u" ? df.FormData : void 0, lb = (e) => {
  if (!e) return !1;
  if (pf && e instanceof pf) return !0;
  const n = fr(e);
  if (!n || n === Object.prototype || !wn(e.append)) return !1;
  const i = $l(e);
  return i === "formdata" || // detect form-data instance
  i === "object" && wn(e.toString) && e.toString() === "[object FormData]";
}, cb = $n("URLSearchParams"), [ub, fb, db, pb] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map($n), hb = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function ii(e, n, { allOwnKeys: i = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let l, u;
  if (typeof e != "object" && (e = [e]), Gr(e))
    for (l = 0, u = e.length; l < u; l++)
      n.call(null, e[l], l, e);
  else {
    if (xo(e))
      return;
    const h = i ? Object.getOwnPropertyNames(e) : Object.keys(e), m = h.length;
    let b;
    for (l = 0; l < m; l++)
      b = h[l], n.call(null, e[b], b, e);
  }
}
function mb(e, n) {
  if (xo(e))
    return null;
  n = n.toLowerCase();
  const i = Object.keys(e);
  let l = i.length, u;
  for (; l-- > 0; )
    if (u = i[l], n === u.toLowerCase())
      return u;
  return null;
}
const Wr = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Xd = (e) => !Jr(e) && e !== Wr;
function hl(...e) {
  const { caseless: n, skipUndefined: i } = Xd(this) && this || {}, l = {}, u = n ? /* @__PURE__ */ Object.create(null) : null, h = (m, b) => {
    if (b === "__proto__" || b === "constructor" || b === "prototype")
      return;
    let _ = b;
    if (u && typeof b == "string") {
      const M = b.toLowerCase(), k = u[M];
      k !== void 0 && dr(l, k) ? _ = k : u[M] = b;
    }
    const E = dr(l, _) ? l[_] : void 0;
    fs(E) && fs(m) ? l[_] = hl(E, m) : fs(m) ? l[_] = hl({}, m) : Gr(m) ? l[_] = m.slice() : (!i || !Jr(m)) && (l[_] = m);
  };
  for (let m = 0, b = e.length; m < b; m++) {
    const _ = e[m];
    if (!_ || xo(_))
      continue;
    if (typeof _ != "object" || Gr(_)) {
      ii(_, h);
      continue;
    }
    const E = Object.keys(_);
    for (let k = 0, I = E.length; k < I; k++)
      h(_[E[k]], E[k]);
    if (!Object.getOwnPropertySymbols)
      continue;
    const M = Object.getOwnPropertySymbols(_);
    for (let k = 0; k < M.length; k++) {
      const I = M[k];
      Ab.call(_, I) && h(_[I], I);
    }
  }
  return l;
}
const gb = (e, n, i, { allOwnKeys: l } = {}) => (ii(
  n,
  (u, h) => {
    i && wn(u) ? Object.defineProperty(e, h, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: Vd(u, i),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, h, {
      __proto__: null,
      value: u,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: l }
), e), bb = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), yb = (e, n, i, l) => {
  e.prototype = Object.create(n.prototype, l), Object.defineProperty(e.prototype, "constructor", {
    __proto__: null,
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    __proto__: null,
    value: n.prototype
  }), i && Object.assign(e.prototype, i);
}, _b = (e, n, i, l) => {
  let u, h, m;
  const b = {};
  if (n = n || {}, e == null) return n;
  do {
    for (u = Object.getOwnPropertyNames(e), h = u.length; h-- > 0; )
      m = u[h], (!l || l(m, e, n)) && !b[m] && (n[m] = e[m], b[m] = !0);
    e = i !== !1 && fr(e);
  } while (e && (!i || i(e, n)) && e !== Object.prototype);
  return n;
}, vb = (e, n, i) => {
  e = String(e), (i === void 0 || i > e.length) && (i = e.length), i -= n.length;
  const l = e.indexOf(n, i);
  return l !== -1 && l === i;
}, wb = (e) => {
  if (!e) return null;
  if (Gr(e)) return e;
  let n = e.length;
  if (!Number.isSafeInteger(n) || n < 0 || n > 4294967295) return null;
  const i = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
  let u = e;
  for (; u != null && i.size < n; ) {
    if (l.has(u)) return null;
    l.add(u);
    const m = fr(u);
    if (Rs(u, m, u === e)) break;
    Object.getOwnPropertyNames(u).forEach((b) => {
      const _ = +b;
      Number.isInteger(_) && _ >= 0 && _ < n && String(_) === b && dr(u, b) && i.add(_);
    }), u = m;
  }
  if (i.size !== n) return null;
  const h = new Array(n);
  for (; n-- > 0; )
    h[n] = e[n];
  return h;
}, Eb = /* @__PURE__ */ ((e) => (n) => e && n instanceof e)(typeof Uint8Array < "u" && fr(Uint8Array)), Sb = (e, n) => {
  const l = (e && e[oi]).call(e);
  let u;
  for (; (u = l.next()) && !u.done; ) {
    const h = u.value;
    n.call(e, h[0], h[1]);
  }
}, kb = (e, n) => {
  let i;
  const l = [];
  for (; (i = e.exec(n)) !== null; )
    l.push(i);
  return l;
}, xb = $n("HTMLFormElement"), Cb = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(i, l, u) {
  return l.toUpperCase() + u;
}), { propertyIsEnumerable: Ab } = Object.prototype, Mb = $n("RegExp"), Gd = (e, n) => {
  const i = Object.getOwnPropertyDescriptors(e), l = {};
  ii(i, (u, h) => {
    let m;
    (m = n(u, h, e)) !== !1 && (l[h] = m || u);
  }), Object.defineProperties(e, l);
}, Tb = (e) => {
  Gd(e, (n, i) => {
    if (wn(e) && ["arguments", "caller", "callee"].includes(i))
      return !1;
    const l = e[i];
    if (wn(l)) {
      if (n.enumerable = !1, "writable" in n) {
        n.writable = !1;
        return;
      }
      n.set || (n.set = () => {
        throw Error("Can not rewrite read-only method '" + i + "'");
      });
    }
  });
}, Rb = (e, n) => {
  const i = {}, l = (u) => {
    u.forEach((h) => {
      i[h] = !0;
    });
  };
  return Gr(e) ? l(e) : l(String(e).split(n)), i;
}, Ob = () => {
}, Pb = (e, n) => e != null && Number.isFinite(e = +e) ? e : n;
function Nb(e) {
  return !!(e && wn(e.append) && e[Wd] === "FormData" && e[oi]);
}
const Ib = (e, n) => {
  const i = /* @__PURE__ */ new WeakSet(), l = wn(n) ? n : null, u = (h) => {
    if (Co(h)) {
      if (i.has(h))
        return;
      if (xo(h))
        return h;
      if (!("toJSON" in h)) {
        i.add(h);
        let m;
        if (ib(h)) {
          m = [];
          for (const b of h) {
            const _ = u(l ? l(b, void 0) : b);
            !Jr(_) && m.push(_);
          }
        } else
          m = Gr(h) ? [] : {}, ii(h, (b, _) => {
            const E = u(l ? l(b, _) : b);
            !Jr(E) && (m[_] = E);
          });
        return i.delete(h), m;
      }
    }
    return h;
  };
  return u(e);
}, Lb = $n("AsyncFunction"), Db = (e) => e && (Co(e) || wn(e)) && wn(e.then) && wn(e.catch), Jd = ((e, n) => e ? setImmediate : n ? ((i, l) => (Wr.addEventListener(
  "message",
  ({ source: u, data: h }) => {
    u === Wr && h === i && l.length && l.shift()();
  },
  !1
), (u) => {
  l.push(u), Wr.postMessage(i, "*");
}))(`axios@${Math.random()}`, []) : (i) => setTimeout(i))(typeof setImmediate == "function", wn(Wr.postMessage)), Fb = typeof queueMicrotask < "u" ? queueMicrotask.bind(Wr) : typeof process < "u" && process.nextTick || Jd, Qd = (e) => e != null && wn(e[oi]), $b = (e) => e != null && Fl(e, oi) && Qd(e), R = {
  isArray: Gr,
  isArrayBuffer: Kd,
  isBuffer: xo,
  isFormData: lb,
  isArrayBufferView: K0,
  isString: X0,
  isNumber: G0,
  isBoolean: J0,
  isObject: Co,
  isPlainObject: fs,
  isEmptyObject: Q0,
  isReadableStream: ub,
  isRequest: fb,
  isResponse: db,
  isHeaders: pb,
  isUndefined: Jr,
  isDate: Z0,
  isFile: tb,
  isReactNativeBlob: eb,
  isReactNative: nb,
  isBlob: rb,
  isRegExp: Mb,
  isFunction: wn,
  isStream: sb,
  isURLSearchParams: cb,
  isTypedArray: Eb,
  isFileList: ob,
  forEach: ii,
  merge: hl,
  extend: gb,
  trim: hb,
  stripBOM: bb,
  inherits: yb,
  toFlatObject: _b,
  kindOf: $l,
  kindOfTest: $n,
  endsWith: vb,
  toArray: wb,
  forEachEntry: Sb,
  matchAll: kb,
  isHTMLForm: xb,
  hasOwnProperty: dr,
  hasOwnProp: dr,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: Fl,
  getSafeProp: W0,
  toSafeFlatObject: Y0,
  reduceDescriptors: Gd,
  freezeMethods: Tb,
  toObjectSet: Rb,
  toCamelCase: Cb,
  noop: Ob,
  toFiniteNumber: Pb,
  findKey: mb,
  global: Wr,
  isContextDefined: Xd,
  isSpecCompliantForm: Nb,
  toJSONObject: Ib,
  isAsyncFn: Lb,
  isThenable: Db,
  setImmediate: Jd,
  asap: Fb,
  isIterable: Qd,
  isSafeIterable: $b
}, Ub = R.toObjectSet([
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
  let i, l, u;
  return e && e.split(`
`).forEach(function(m) {
    u = m.indexOf(":"), i = m.substring(0, u).trim().toLowerCase(), l = m.substring(u + 1).trim();
    const b = R.hasOwnProp(n, i);
    !i || b && R.hasOwnProp(Ub, i) || (i === "set-cookie" ? b ? n[i].push(l) : n[i] = [l] : n[i] = b ? n[i] + ", " + l : l);
  }), n;
};
function Bb(e) {
  let n = 0, i = e.length;
  for (; n < i; ) {
    const l = e.charCodeAt(n);
    if (l !== 9 && l !== 32)
      break;
    n += 1;
  }
  for (; i > n; ) {
    const l = e.charCodeAt(i - 1);
    if (l !== 9 && l !== 32)
      break;
    i -= 1;
  }
  return n === 0 && i === e.length ? e : e.slice(n, i);
}
const jb = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), qb = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function Ul(e, n) {
  return R.isArray(e) ? e.map((i) => Ul(i, n)) : Bb(String(e).replace(n, ""));
}
const Hb = (e) => Ul(e, jb), Vb = (e) => Ul(e, qb);
function Zd(e) {
  const n = /* @__PURE__ */ Object.create(null);
  return R.forEach(e.toJSON(), (i, l) => {
    n[l] = Vb(i);
  }), n;
}
const hf = Symbol("internals");
function Vo(e) {
  return e && String(e).trim().toLowerCase();
}
function ds(e) {
  return e === !1 || e == null ? e : R.isArray(e) ? e.map(ds) : Hb(String(e));
}
function Wb(e) {
  const n = /* @__PURE__ */ Object.create(null), i = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let l;
  for (; l = i.exec(e); )
    n[l[1]] = l[2];
  return n;
}
const Yb = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function qa(e) {
  let n = 0, i = e.length;
  for (; n < i; ) {
    const l = e.charCodeAt(n);
    if (l !== 9 && l !== 32)
      break;
    n += 1;
  }
  for (; i > n; ) {
    const l = e.charCodeAt(i - 1);
    if (l !== 9 && l !== 32)
      break;
    i -= 1;
  }
  return n === 0 && i === e.length ? e : e.slice(n, i);
}
function Kb(e) {
  const n = e.length - 1;
  if (n < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(n) !== 34)
    return e;
  let i = "";
  for (let l = 1; l < n; l++) {
    const u = e.charCodeAt(l);
    if (u === 34 || u === 92 && (l += 1, l >= n))
      return e;
    i += e[l];
  }
  return i;
}
function Xb(e) {
  const n = /* @__PURE__ */ Object.create(null), i = String(e);
  let l = 0, u = !1, h = !1;
  function m(b) {
    const _ = qa(i.slice(l, b)), E = _.indexOf("=");
    if (E < 1)
      return;
    const M = qa(_.slice(0, E));
    if (!Yb.test(M))
      return;
    const k = M.toLowerCase();
    if (k === "__proto__" || k === "constructor" || k === "prototype")
      return;
    const I = qa(_.slice(E + 1));
    n[k] = Kb(I);
  }
  for (let b = 0; b < i.length; b++) {
    const _ = i.charCodeAt(b);
    u ? h ? h = !1 : _ === 92 ? h = !0 : _ === 34 && (u = !1) : _ === 34 ? u = !0 : (_ === 44 || _ === 59) && (m(b), l = b + 1);
  }
  return m(i.length), n;
}
const Gb = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim()), Jb = "__Proto__", mf = (e) => e === "__proto__" ? Jb : e;
function Ha(e, n, i, l, u) {
  if (R.isFunction(l))
    return l.call(e, n, i);
  if (u && (n = i), !!R.isString(n)) {
    if (R.isString(l))
      return n.indexOf(l) !== -1;
    if (R.isRegExp(l))
      return l.test(n);
  }
}
function Qb(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (n, i, l) => i.toUpperCase() + l);
}
function Zb(e, n) {
  const i = R.toCamelCase(" " + n);
  ["get", "set", "has"].forEach((l) => {
    Object.defineProperty(e, l + i, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(u, h, m) {
        return this[l].call(this, n, u, h, m);
      },
      configurable: !0
    });
  });
}
let Xe = class {
  constructor(n) {
    n && this.set(n);
  }
  set(n, i, l) {
    const u = this;
    function h(b, _, E) {
      const M = Vo(_);
      if (!M)
        return;
      const k = R.findKey(u, M);
      (!k || u[k] === void 0 || E === !0 || E === void 0 && u[k] !== !1) && (u[mf(k || _)] = ds(b));
    }
    const m = (b, _) => R.forEach(b, (E, M) => h(E, M, _));
    if (R.isPlainObject(n) || n instanceof this.constructor)
      m(n, i);
    else if (R.isString(n) && (n = n.trim()) && !Gb(n))
      m(zb(n), i);
    else if (R.isObject(n) && R.isSafeIterable(n)) {
      let b = /* @__PURE__ */ Object.create(null), _, E;
      for (const M of n) {
        if (!R.isArray(M))
          throw new TypeError("Object iterator must return a key-value pair");
        E = M[0], R.hasOwnProp(b, E) ? (_ = b[E], b[E] = R.isArray(_) ? [..._, M[1]] : [_, M[1]]) : b[E] = M[1];
      }
      m(b, i);
    } else
      n != null && h(i, n, l);
    return this;
  }
  get(n, i) {
    if (n = Vo(n), n) {
      const l = R.findKey(this, n);
      if (l) {
        const u = this[l];
        if (!i)
          return u;
        if (i === !0)
          return Wb(u);
        if (R.isFunction(i))
          return i.call(this, u, l);
        if (R.isRegExp(i))
          return i.exec(u);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(n, i) {
    if (n = Vo(n), n) {
      const l = R.findKey(this, n);
      return !!(l && this[l] !== void 0 && (!i || Ha(this, this[l], l, i)));
    }
    return !1;
  }
  delete(n, i) {
    const l = this;
    let u = !1;
    function h(m) {
      if (m = Vo(m), m) {
        const b = R.findKey(l, m);
        b && (!i || Ha(l, l[b], b, i)) && (delete l[b], u = !0);
      }
    }
    return R.isArray(n) ? n.forEach(h) : h(n), u;
  }
  clear(n) {
    const i = Object.keys(this);
    let l = i.length, u = !1;
    for (; l--; ) {
      const h = i[l];
      (!n || Ha(this, this[h], h, n, !0)) && (delete this[h], u = !0);
    }
    return u;
  }
  normalize(n) {
    const i = this, l = /* @__PURE__ */ Object.create(null);
    return R.forEach(this, (u, h) => {
      const m = R.findKey(l, h);
      if (m) {
        i[m] = ds(u), delete i[h];
        return;
      }
      const b = mf(n ? Qb(h) : String(h).trim());
      b !== h && delete i[h], i[b] = ds(u), l[b] = !0;
    }), this;
  }
  concat(...n) {
    return this.constructor.concat(this, ...n);
  }
  toJSON(n) {
    const i = /* @__PURE__ */ Object.create(null);
    return R.forEach(this, (l, u) => {
      l != null && l !== !1 && (i[u] = n && R.isArray(l) ? l.join(", ") : l);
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
    return R.isArray(n) ? n : n == null || n === !1 ? [] : [n];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(n) {
    return n instanceof this ? n : new this(n);
  }
  static parseParameters(n) {
    return Xb(n);
  }
  static concat(n, ...i) {
    const l = new this(n);
    return i.forEach((u) => l.set(u)), l;
  }
  static accessor(n) {
    const l = (this[hf] = this[hf] = {
      accessors: {}
    }).accessors, u = this.prototype;
    function h(m) {
      const b = Vo(m);
      l[b] || (Zb(u, m), l[b] = !0);
    }
    return R.isArray(n) ? n.forEach(h) : h(n), this;
  }
};
Xe.accessor([
  "Content-Type",
  "Content-Length",
  "Content-Encoding",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
R.reduceDescriptors(Xe.prototype, ({ value: e }, n) => {
  let i = n[0].toUpperCase() + n.slice(1);
  return {
    get: () => e,
    set(l) {
      this[i] = l;
    }
  };
});
R.freezeMethods(Xe);
const ur = "[REDACTED ****]", gf = ["httpAgent", "httpsAgent"], ty = 100;
function Ps(e) {
  if (R.hasOwnProp(e, "toJSON"))
    return !0;
  const n = /* @__PURE__ */ new Set([e]);
  let i = Object.getPrototypeOf(e);
  for (; i && i !== Object.prototype && i !== Array.prototype && !n.has(i); ) {
    if (R.hasOwnProp(i, "toJSON"))
      return !0;
    n.add(i), i = Object.getPrototypeOf(i);
  }
  return !1;
}
function bf(e) {
  if (!R.isObject(e))
    return !1;
  try {
    return !(R.isPlainObject(e) || R.isArray(e) || Ps(e) || R.isDate(e) || R.isRegExp(e) || R.isURLSearchParams(e));
  } catch {
    return !0;
  }
}
function rs(e, n, i) {
  const l = /* @__PURE__ */ new Set();
  let u = e;
  for (; u && !l.has(u); ) {
    l.add(u);
    const h = Object.getOwnPropertyDescriptor(u, n);
    if (h)
      return "value" in h ? h.value : void 0;
    if (!i)
      return;
    u = Object.getPrototypeOf(u);
  }
}
function ey(e) {
  try {
    return R.isObject(rs(e, "sockets")) && R.isObject(rs(e, "freeSockets")) && R.isObject(rs(e, "requests")) && R.isFunction(rs(e, "addRequest", !0)) && !R.isPlainObject(e) && !Ps(e);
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
  if (R.isObject(e))
    for (const i of gf) {
      let l;
      try {
        l = Object.getOwnPropertyDescriptor(e, i);
      } catch {
        continue;
      }
      l && "value" in l && bf(l.value) && n.add(l.value);
    }
  return (i, l) => R.isObject(i) && (n.has(i) || gf.includes(l) && bf(i) || ey(i)) ? ny(i) : i;
}
function oy(e, n, i) {
  const l = new Set(n.map((m) => String(m).toLowerCase())), u = [], h = (m) => {
    if (m === null || typeof m != "object" || R.isBuffer(m)) return m;
    if (u.indexOf(m) !== -1) return;
    m instanceof Xe && (m = m.toJSON()), u.push(m);
    let b;
    if (R.isArray(m))
      b = [], m.forEach((_, E) => {
        const M = h(i(_, E));
        R.isUndefined(M) || (b[E] = M);
      });
    else {
      if (!R.isPlainObject(m) && Ps(m))
        return u.pop(), m;
      b = /* @__PURE__ */ Object.create(null);
      for (const _ of Object.keys(m)) {
        const E = l.has(_.toLowerCase()) ? ur : h(i(m[_], _));
        R.isUndefined(E) || (b[_] = E);
      }
    }
    return u.pop(), b;
  };
  return h(e);
}
function iy(e) {
  return e instanceof Tt ? !0 : !(e instanceof Error) && Object.prototype.toString.call(e) !== "[object Error]" ? !1 : R.hasOwnProp(e, "isAxiosError") && e.isAxiosError === !0;
}
function sy(e) {
  return e === "__proto__" || e === "constructor" || e === "prototype";
}
const ay = 100;
function ly(e) {
  return R.isArrayBuffer(e) || R.isArrayBufferView(e) || R.isBlob(e) || R.isFile(e);
}
function yf(e) {
  const n = new Array(e);
  return Object.defineProperty(n, "toJSON", { __proto__: null, value: void 0 }), n;
}
function _f(e, n, i) {
  Object.defineProperty(e, n, {
    __proto__: null,
    value: i,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
const vf = typeof Set < "u" ? Set.prototype.values : null, tp = {
  "[object Number]": Number.prototype.valueOf,
  "[object String]": String.prototype.valueOf,
  "[object Boolean]": Boolean.prototype.valueOf
};
R.isFunction(R.global.BigInt) && (tp["[object BigInt]"] = R.global.BigInt.prototype.valueOf);
function cy(e) {
  const n = tp[Object.prototype.toString.call(e)];
  if (n)
    try {
      return { value: n.call(e) };
    } catch {
      return;
    }
}
function wf(e, n, i) {
  const l = new Set((i || []).map((m) => String(m).toLowerCase())), u = /* @__PURE__ */ new Set(), h = (m, b, _, E) => {
    if (typeof m == "bigint")
      return m.toString();
    if (typeof m == "function" || typeof m == "symbol")
      return;
    if (m === null || typeof m != "object")
      return m;
    if (_ > ay || ly(m) || R.isStream(m) || R.isReadableStream(m) || iy(m) || u.has(m))
      return;
    let M;
    if (!E && Ps(m))
      try {
        M = m.toJSON;
      } catch {
        return;
      }
    if (R.isFunction(M)) {
      let U;
      try {
        U = M.call(m, b);
      } catch {
        return;
      }
      if (U !== m) {
        u.add(m);
        const Z = h(U, b, _, !0);
        return u.delete(m), Z;
      }
    }
    const k = cy(m);
    if (k)
      return h(k.value, b, _, !0);
    let I;
    if (vf && (m instanceof Set || Object.prototype.toString.call(m) === "[object Set]"))
      try {
        I = vf.call(m);
      } catch {
      }
    u.add(m);
    const G = (U, Z) => {
      const $ = String(Z);
      if (l.has($))
        return ur;
      const D = h(U, $, _ + 1, !1);
      return R.isUndefined(D) ? null : D;
    };
    let nt;
    if (I) {
      nt = yf(0);
      for (const U of I)
        _f(nt, nt.length, G(U, nt.length));
    } else if (R.isArray(m)) {
      nt = yf(m.length);
      for (let U = 0; U < nt.length; U++)
        _f(nt, U, R.hasOwnProp(m, U) ? G(m[U], U) : null);
    } else {
      nt = /* @__PURE__ */ Object.create(null);
      for (const [U, Z] of Object.entries(m)) {
        if (sy(U))
          continue;
        const $ = l.has(U.toLowerCase()) ? ur : h(Z, U, _ + 1, !1);
        R.isUndefined($) || (nt[U] = $);
      }
    }
    return u.delete(m), nt;
  };
  try {
    return h(e, n, 0, !1);
  } catch {
    return;
  }
}
function uy(e, n) {
  if (!e || typeof e != "object")
    return;
  const i = R.isArray(n) ? n : [], l = new Set(i.map((h) => String(h).toLowerCase())), u = /* @__PURE__ */ Object.create(null);
  if (R.hasOwnProp(e, "status") && (u.status = e.status), R.hasOwnProp(e, "statusText") && (u.statusText = l.has("statustext") ? ur : e.statusText), R.hasOwnProp(e, "headers") && e.headers != null)
    if (l.has("headers"))
      u.headers = ur;
    else {
      const h = wf(e.headers, "headers", i);
      R.isUndefined(h) || (u.headers = h);
    }
  if (R.hasOwnProp(e, "data"))
    if (l.has("data"))
      u.data = ur;
    else {
      const h = wf(e.data, "data", i);
      R.isUndefined(h) || (u.data = h);
    }
  return u;
}
function Ef(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function fy(e) {
  return e.errors.map((i) => {
    try {
      return i && i.message ? Ef(i.message) : Ef(i);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
const dy = `
Caused by: `, ml = Symbol("causeStack");
function py(e, n) {
  const i = R.hasOwnProp(e, ml) && e[ml];
  return i && n.endsWith(i) ? n.length - i.length : -1;
}
function hy(e, n) {
  try {
    const i = n && n.stack;
    if (typeof i != "string" || !i)
      return;
    const l = e.stack;
    if (typeof l != "string" || !l)
      return;
    const u = dy + i;
    e.stack = l + u, Object.defineProperty(e, ml, { __proto__: null, value: u });
  } catch {
  }
}
let Tt = class ep extends Error {
  static from(n, i, l, u, h, m) {
    let b = n.message;
    !b && R.isArray(n.errors) && n.errors.length && (b = fy(n));
    const _ = new ep(b, i || n.code, l, u, h);
    return Object.defineProperty(_, "cause", {
      __proto__: null,
      value: n,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), _.name = n.name, hy(_, n), n.status != null && _.status == null && (_.status = n.status), m && Object.assign(_, m), _;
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
  constructor(n, i, l, u, h) {
    super(n), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: n,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, i && (this.code = i), l && (this.config = l), u && (this.request = u), h && (this.response = h, this.status = h.status);
  }
  toJSON() {
    const n = this.config, i = n && R.hasOwnProp(n, "redact") ? n.redact : void 0, l = ry(n), u = R.isArray(i) && i.length > 0 ? oy(n, i, l) : R.toJSONObject(n, l), h = n && R.hasOwnProp(n, "serializeErrorResponse") && n.serializeErrorResponse === !0, m = {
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
    if (h) {
      let b;
      try {
        const _ = this.response;
        b = _ ? uy(_, i) : void 0;
      } catch {
        b = void 0;
      }
      b !== void 0 && (m.response = b);
    }
    return m;
  }
};
Tt.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
Tt.ERR_BAD_OPTION = "ERR_BAD_OPTION";
Tt.ECONNABORTED = "ECONNABORTED";
Tt.ETIMEDOUT = "ETIMEDOUT";
Tt.ECONNREFUSED = "ECONNREFUSED";
Tt.ERR_NETWORK = "ERR_NETWORK";
Tt.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
Tt.ERR_DEPRECATED = "ERR_DEPRECATED";
Tt.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
Tt.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
Tt.ERR_CANCELED = "ERR_CANCELED";
Tt.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
Tt.ERR_INVALID_URL = "ERR_INVALID_URL";
Tt.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const my = null, np = 100;
function gl(e) {
  return R.isPlainObject(e) || R.isArray(e);
}
function rp(e) {
  return R.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Va(e, n, i) {
  return e ? e.concat(n).map(function(u, h) {
    return u = rp(u), !i && h ? "[" + u + "]" : u;
  }).join(i ? "." : "") : n;
}
function gy(e) {
  return R.isArray(e) && !e.some(gl);
}
const by = R.toFlatObject(R, {}, null, function(n) {
  return /^is[A-Z]/.test(n);
});
function Ns(e, n, i) {
  if (!R.isObject(e))
    throw new TypeError("target must be an object");
  n = n || new FormData();
  const l = (D, J) => {
    const F = R.getSafeProp(i, D);
    return R.isUndefined(F) ? J : F;
  }, u = l("metaTokens", !0), h = l("visitor") || U, m = l("dots", !1), b = l("indexes", !1), _ = l("Blob") || typeof Blob < "u" && Blob, E = l("maxDepth", np), M = _ && R.isSpecCompliantForm(n), k = [];
  if (!R.isFunction(h))
    throw new TypeError("visitor must be a function");
  function I(D) {
    if (D === null) return "";
    if (R.isDate(D))
      return D.toISOString();
    if (R.isBoolean(D))
      return D.toString();
    if (!M && R.isBlob(D))
      throw new Tt("Blob is not supported. Use a Buffer instead.");
    if (R.isArrayBuffer(D) || R.isTypedArray(D)) {
      if (M && typeof _ == "function")
        return new _([D]);
      throw new Tt(
        "Blob is not supported. Use a Buffer instead.",
        Tt.ERR_NOT_SUPPORT
      );
    }
    return D;
  }
  function G(D) {
    if (D > E)
      throw new Tt(
        "Object is too deeply nested (" + D + " levels). Max depth: " + E,
        Tt.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function nt(D, J) {
    if (E === 1 / 0)
      return JSON.stringify(D);
    const F = [];
    return JSON.stringify(D, function(et, H) {
      if (!R.isObject(H))
        return H;
      for (; F.length && F[F.length - 1] !== this; )
        F.pop();
      return F.push(H), G(J + F.length - 1), H;
    });
  }
  function U(D, J, F) {
    let it = D;
    if (R.isReactNative(n) && R.isReactNativeBlob(D))
      return n.append(Va(F, J, m), I(D)), !1;
    if (D && !F && typeof D == "object") {
      if (R.endsWith(J, "{}"))
        J = u ? J : J.slice(0, -2), D = nt(D, 1);
      else if (R.isArray(D) && gy(D) || (R.isFileList(D) || R.endsWith(J, "[]")) && (it = R.toArray(D)))
        return J = rp(J), it.forEach(function(H, V) {
          !(R.isUndefined(H) || H === null) && n.append(
            // eslint-disable-next-line no-nested-ternary
            b === !0 ? Va([J], V, m) : b === null ? J : J + "[]",
            I(H)
          );
        }), !1;
    }
    return gl(D) ? !0 : (n.append(Va(F, J, m), I(D)), !1);
  }
  const Z = Object.assign(by, {
    defaultVisitor: U,
    convertValue: I,
    isVisitable: gl
  });
  function $(D, J, F = 0) {
    if (!R.isUndefined(D)) {
      if (G(F), k.indexOf(D) !== -1)
        throw new Error("Circular reference detected in " + J.join("."));
      k.push(D), R.forEach(D, function(et, H) {
        (!(R.isUndefined(et) || et === null) && h.call(n, et, R.isString(H) ? H.trim() : H, J, Z)) === !0 && $(et, J ? J.concat(H) : [H], F + 1);
      }), k.pop();
    }
  }
  if (!R.isObject(e))
    throw new TypeError("data must be an object");
  return $(e), n;
}
function Sf(e) {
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
function zl(e, n) {
  this._pairs = [], e && Ns(e, this, n);
}
const op = zl.prototype;
op.append = function(n, i) {
  this._pairs.push([n, i]);
};
op.toString = function(n) {
  const i = n ? (l) => n.call(this, l, Sf) : Sf;
  return this._pairs.map(function(u) {
    return i(u[0]) + "=" + i(u[1]);
  }, "").join("&");
};
function yy(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function ip(e, n, i) {
  if (!n)
    return e;
  e = e || "";
  const l = R.isFunction(i) ? {
    serialize: i
  } : i, u = R.getSafeProp(l, "encode") || yy, h = R.getSafeProp(l, "serialize");
  let m;
  if (h ? m = h(n, l) : m = R.isURLSearchParams(n) ? n.toString() : new zl(n, l).toString(u), m) {
    const b = e.indexOf("#");
    b !== -1 && (e = e.slice(0, b)), e += (e.indexOf("?") === -1 ? "?" : "&") + m;
  }
  return e;
}
const Wo = Symbol("internals");
function sp(e) {
  return e ? e.length : 0;
}
function kf(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function _y(e) {
  return typeof e == "string" && e !== "" && String(Number(e)) === e ? Number(e) : e;
}
function Yo(e, n) {
  const i = e.handlers, l = sp(i);
  i !== n.handlersRef ? (n.handlersRef = i, n.handlerEntries.clear()) : l !== n.handlersLength && (l ? n.handlerEntries.forEach(function(h, m) {
    i[h.index] !== h.handler && n.handlerEntries.delete(m);
  }) : n.handlerEntries.clear()), n.handlersLength = l;
}
class xf {
  constructor() {
    this.handlers = [], this[Wo] = {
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
  use(n, i, l) {
    const u = {
      fulfilled: n,
      rejected: i,
      // Options from a class or template object are read as usual; a value
      // only inherited from Object.prototype is ignored.
      synchronous: l && R.hasOwnInPrototypeChain(l, "synchronous") ? l.synchronous : !1,
      runWhen: l && R.hasOwnInPrototypeChain(l, "runWhen") ? l.runWhen : null
    }, h = this[Wo];
    this.handlers == null && (this.handlers = []), Yo(this, h);
    const m = h.nextId++;
    return this.handlers.push(u), h.handlerEntries.set(m, {
      handler: u,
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
    const i = this[Wo];
    Yo(this, i);
    const l = _y(n), u = i.handlerEntries.get(l);
    if (u) {
      if (i.handlerEntries.delete(l), this.handlers[u.index] !== u.handler)
        return;
      this.handlers[u.index] = null, i.iterationDepth || (kf(this.handlers), i.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], Yo(this, this[Wo]));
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
    const i = this[Wo];
    Yo(this, i), i.iterationDepth++;
    try {
      R.forEach(this.handlers, function(u) {
        u !== null && n(u);
      });
    } finally {
      --i.iterationDepth || (Yo(this, i), kf(this.handlers), i.handlersLength = sp(this.handlers));
    }
  }
}
const Bl = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0,
  encodeBasicAuthUsername: !1
}, vy = typeof URLSearchParams < "u" ? URLSearchParams : zl, wy = typeof FormData < "u" ? FormData : null, Ey = typeof Blob < "u" ? Blob : null, Sy = {
  isBrowser: !0,
  classes: {
    URLSearchParams: vy,
    FormData: wy,
    Blob: Ey
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, jl = typeof window < "u" && typeof document < "u", bl = typeof navigator == "object" && navigator || void 0, ky = jl && (!bl || ["ReactNative", "NativeScript", "NS"].indexOf(bl.product) < 0), xy = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Cy = jl && window.location.href || "http://localhost", Ay = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: jl,
  hasStandardBrowserEnv: ky,
  hasStandardBrowserWebWorkerEnv: xy,
  navigator: bl,
  origin: Cy
}, Symbol.toStringTag, { value: "Module" })), Fe = {
  ...Ay,
  ...Sy
};
function My(e, n) {
  return Ns(e, new Fe.classes.URLSearchParams(), {
    visitor: function(i, l, u, h) {
      return Fe.isNode && R.isBuffer(i) ? (this.append(l, i.toString("base64")), !1) : h.defaultVisitor.apply(this, arguments);
    },
    ...n
  });
}
const Cf = np;
function ap(e) {
  if (e > Cf)
    throw new Tt(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + Cf,
      Tt.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function Ty(e) {
  const n = [], i = /[^.[\]]+|\[([^.[\]]*)]/g;
  let l;
  for (; (l = i.exec(e)) !== null; )
    ap(n.length), n.push(l[0] === "[]" ? "" : l[1] || l[0]);
  return n;
}
function lp(e) {
  const n = {}, i = Object.keys(e);
  let l;
  const u = i.length;
  let h;
  for (l = 0; l < u; l++)
    h = i[l], n[h] = e[h];
  return n;
}
function cp(e) {
  if (!R.isArray(e)) return e;
  const n = Object.keys(e);
  return n.length !== e.length || n.some((i, l) => i !== String(l)) ? lp(e) : e;
}
function Ry(e) {
  const n = [e];
  for (; n.length; ) {
    const i = n.pop();
    Object.keys(i).forEach((l) => {
      const u = i[l] = cp(i[l]);
      (R.isArray(u) || R.isPlainObject(u)) && n.push(u);
    });
  }
  return e;
}
function up(e) {
  function n(i, l, u, h) {
    ap(h);
    let m = i[h++];
    if (m === "__proto__") return !0;
    const b = Number.isFinite(+m), _ = h >= i.length;
    return m = !m && R.isArray(u) ? u.length : m, _ ? (R.hasOwnProp(u, m) ? (u[m] = cp(u[m]), u[m] = R.isArray(u[m]) ? u[m].concat(l) : [u[m], l]) : u[m] = l, !b) : ((!R.hasOwnProp(u, m) || !R.isObject(u[m])) && (u[m] = []), n(i, l, u[m], h) && R.isArray(u[m]) && (u[m] = lp(u[m])), !b);
  }
  if (R.isFormData(e) && R.isFunction(e.entries)) {
    const i = {};
    return R.forEachEntry(e, (l, u) => {
      n(Ty(l), u, i, 0);
    }), Ry(i);
  }
  return null;
}
const fp = Object.freeze([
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
]), yo = (e, n) => e != null && R.hasOwnProp(e, n) ? e[n] : void 0;
function Oy(e, n, i) {
  if (R.isString(e))
    try {
      return (n || JSON.parse)(e), R.trim(e);
    } catch (l) {
      if (l.name !== "SyntaxError")
        throw l;
    }
  return (i || JSON.stringify)(e);
}
const Ao = {
  transitional: Bl,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(n, i) {
      const l = i.getContentType() || "", u = l.indexOf("application/json") > -1, h = R.isObject(n);
      if (h && R.isHTMLForm(n) && (n = new FormData(n)), R.isFormData(n))
        return u ? JSON.stringify(up(n)) : n;
      if (R.isArrayBuffer(n) || R.isBuffer(n) || R.isStream(n) || R.isFile(n) || R.isBlob(n) || R.isReadableStream(n))
        return n;
      if (R.isArrayBufferView(n))
        return n.buffer;
      if (R.isURLSearchParams(n))
        return i.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), n.toString();
      let b;
      if (h) {
        const _ = yo(this, "formSerializer");
        if (l.indexOf("application/x-www-form-urlencoded") > -1)
          return My(n, _).toString();
        if ((b = R.isFileList(n)) || l.indexOf("multipart/form-data") > -1) {
          const E = yo(this, "env"), M = E && E.FormData;
          return Ns(
            b ? { "files[]": n } : n,
            M && new M(),
            _
          );
        }
      }
      return h || u ? (i.setContentType("application/json", !1), Oy(n)) : n;
    }
  ],
  transformResponse: [
    function(n) {
      const i = yo(this, "transitional") || Ao.transitional, l = i && i.forcedJSONParsing, u = yo(this, "responseType"), h = u === "json";
      if (R.isResponse(n) || R.isReadableStream(n))
        return n;
      if (n && R.isString(n) && (l && !u || h)) {
        const b = !(i && i.silentJSONParsing) && h;
        try {
          return JSON.parse(n, yo(this, "parseReviver"));
        } catch (_) {
          if (b)
            throw _.name === "SyntaxError" ? Tt.from(_, Tt.ERR_BAD_RESPONSE, this, null, yo(this, "response")) : _;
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
    FormData: Fe.classes.FormData,
    Blob: Fe.classes.Blob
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
R.forEach(fp, (e) => {
  Ao.headers[e] = {};
});
function Wa(e, n) {
  const i = this || Ao, l = n || i, u = Xe.from(l.headers);
  let h = l.data;
  return R.forEach(e, function(b) {
    h = b.call(i, h, u.normalize(), n ? n.status : void 0);
  }), u.normalize(), h;
}
function dp(e) {
  return !!(e && e.__CANCEL__);
}
let si = class extends Tt {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(n, i, l) {
    super(n ?? "canceled", Tt.ERR_CANCELED, i, l), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function pp(e, n, i) {
  const l = i.config.validateStatus;
  !i.status || !l || l(i.status) ? e(i) : n(new Tt(
    "Request failed with status code " + i.status,
    i.status >= 400 && i.status < 500 ? Tt.ERR_BAD_REQUEST : Tt.ERR_BAD_RESPONSE,
    i.config,
    i.request,
    i
  ));
}
const Py = /[\t\n\r]/g;
function hp(e) {
  if (typeof e != "string")
    return e;
  let n = 0;
  for (; n < e.length && e.charCodeAt(n) <= 32; )
    n++;
  return e.slice(n).replace(Py, "");
}
function Ya(e) {
  const n = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return n && n[1].toLowerCase() || "";
}
const Af = (e) => {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, mp = Fe.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, n, i, l, u, h, m) {
      if (typeof document > "u") return;
      const b = [`${e}=${encodeURIComponent(n)}`];
      R.isNumber(i) && b.push(`expires=${new Date(i).toUTCString()}`), R.isString(l) && b.push(`path=${l}`), R.isString(u) && b.push(`domain=${u}`), h === !0 && b.push("secure"), R.isString(m) && b.push(`SameSite=${m}`), document.cookie = b.join("; ");
    },
    read(e) {
      if (typeof document > "u") return null;
      const n = document.cookie;
      if (!n) return null;
      const i = n.split(";");
      for (let l = 0; l < i.length; l++) {
        const u = i[l].replace(/^\s+/, ""), h = u.indexOf("=");
        if (h !== -1 && u.slice(0, h) === e)
          return Af(u.slice(h + 1));
      }
      return null;
    },
    async readAsync(e) {
      try {
        const n = typeof window < "u" && window.cookieStore;
        if (n && R.isFunction(n.get)) {
          const i = await n.get(e);
          return i ? Af(i.value) : null;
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
  const i = new Array(e), l = new Array(e);
  let u = 0, h = 0, m;
  return n = n !== void 0 ? n : 1e3, function(_) {
    const E = Date.now(), M = l[h];
    m || (m = E), i[u] = _, l[u] = E;
    let k = h, I = 0;
    for (; k !== u; )
      I += i[k++], k = k % e;
    if (u = (u + 1) % e, u === h && (h = (h + 1) % e), E - m < n)
      return;
    const G = M && E - M;
    return G ? Math.round(I * 1e3 / G) : void 0;
  };
}
function Iy(e, n) {
  let i = 0, l = 1e3 / n, u, h;
  const m = (M, k = Date.now()) => {
    i = k, u = null, h && (clearTimeout(h), h = null), e(...M);
  };
  return [(...M) => {
    const k = Date.now(), I = k - i;
    I >= l ? m(M, k) : (u = M, h || (h = setTimeout(() => {
      h = null, m(u);
    }, l - I)));
  }, () => u && m(u), (...M) => m(M)];
}
const vs = (e, n, i = 3) => {
  let l = 0;
  const u = Ny(50, 250);
  return Iy((h) => {
    if (!h || !R.isNumber(h.loaded))
      return;
    const m = h.loaded, b = h.lengthComputable ? h.total : void 0, _ = Math.max(0, b != null ? Math.min(m, b) : m), E = Math.max(0, _ - l), M = u(E);
    l = Math.max(l, _);
    const k = {
      loaded: _,
      total: b,
      progress: b ? _ / b : void 0,
      bytes: E,
      rate: M || void 0,
      estimated: M && b ? (b - _) / M : void 0,
      event: h,
      lengthComputable: b != null,
      [n ? "download" : "upload"]: !0
    };
    e(k);
  }, i);
}, Mf = (e, n) => {
  const i = e != null;
  return [
    (l) => n[0]({
      lengthComputable: i,
      total: e,
      loaded: l
    }),
    n[1]
  ];
}, Tf = (e, n = R.asap) => (...i) => n(() => e(...i)), Ly = Fe.hasStandardBrowserEnv ? /* @__PURE__ */ ((e) => (n) => (n = new URL(n, document.baseURI || Fe.origin), e.protocol === n.protocol && e.host === n.host && e.port === n.port))(new URL(Fe.origin)) : () => !0;
function Dy(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Fy(e, n) {
  if (!n)
    return e;
  let i = e.length;
  for (; i > 0 && e.charCodeAt(i - 1) === 47; )
    i--;
  return i === 0 ? "/" + n.replace(/^[/\\\t\n\r]+/, "") : e.slice(0, i) + "/" + n.replace(/^\/+/, "");
}
const $y = /^https?:(?!\/\/)/i;
function Uy(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (n, i, l = "") => `${i}${l}${ur}`);
}
function zy(e) {
  const n = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${ur}@`), i = n.indexOf("#"), u = (i === -1 ? n : n.slice(0, i)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${ur}`
  );
  return i === -1 ? u : `${u}#${Uy(n.slice(i + 1))}`;
}
function Rf(e, n) {
  if (typeof e == "string") {
    const i = hp(e);
    if ($y.test(i))
      throw new Tt(
        `Invalid URL ${JSON.stringify(zy(i))}: missing "//" after protocol`,
        Tt.ERR_INVALID_URL,
        n
      );
  }
}
function gp(e, n, i, l) {
  Rf(n, l);
  let u = !Dy(n);
  return e && (u || i === !1) ? (Rf(e, l), Fy(e, n)) : n;
}
function By(e) {
  const n = [{ value: e }], i = /* @__PURE__ */ new WeakSet(), l = /* @__PURE__ */ new WeakSet();
  for (; n.length; ) {
    const { value: u, done: h } = n.pop();
    if (!R.isPlainObject(u) && !R.isArray(u)) continue;
    if (h) {
      i.delete(u);
      continue;
    }
    if (i.has(u))
      throw new Tt(
        "Circular reference detected in params",
        Tt.ERR_BAD_OPTION_VALUE
      );
    if (l.has(u)) continue;
    l.add(u), i.add(u), n.push({ value: u, done: !0 });
    const m = Object.keys(u);
    Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor && Object.getOwnPropertySymbols(u).forEach((b) => {
      const _ = Object.getOwnPropertyDescriptor(u, b);
      _ && _.enumerable && m.push(b);
    }), m.forEach((b) => {
      if (b === "__proto__" || b === "constructor" || b === "prototype") {
        const _ = Object.getOwnPropertyDescriptor(u, b);
        _ && R.hasOwnProp(_, "value") && n.push({ value: _.value });
      } else
        n.push({ value: u[b] });
    });
  }
}
const { propertyIsEnumerable: jy } = Object.prototype, Of = (e) => e instanceof Xe ? { ...e } : e, ws = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter((n) => {
    const i = Object.getOwnPropertyDescriptor(e, n);
    return i && i.enumerable;
  })
) : Object.keys(e), qy = (e, n) => {
  const i = ws(e), l = ws(n);
  if (i.length === 0) return l;
  for (let u = 0, h = l.length; u < h; u++)
    jy.call(e, l[u]) || i.push(l[u]);
  return i;
};
function Hy(e, n) {
  const i = [], l = /* @__PURE__ */ new WeakMap(), u = {};
  function h(b, _) {
    if (!R.isPlainObject(_))
      return R.isArray(_) ? _.slice() : _;
    const E = R.isPlainObject(b) ? b : u;
    let M = l.get(_);
    if (M || (M = /* @__PURE__ */ new WeakMap(), l.set(_, M)), M.has(E)) return M.get(E);
    const k = {};
    return M.set(E, k), i.push({ base: E, source: _, result: k }), k;
  }
  const m = R.isUndefined(n) ? h(void 0, e) : h(e, n);
  for (; i.length; ) {
    const { base: b, source: _, result: E } = i.pop(), M = new Set(ws(b)), k = new Set(ws(_));
    (/* @__PURE__ */ new Set([...M, ...k])).forEach((G) => {
      if (G === "__proto__" || G === "constructor" || G === "prototype") return;
      const nt = k.has(G), U = nt ? _[G] : void 0, Z = (!nt || R.isPlainObject(U)) && M.has(G) ? b[G] : void 0;
      E[G] = nt ? h(Z, U) : h(void 0, Z);
    });
  }
  return By(m), m;
}
function Er(e, n, i, l) {
  return R.isPlainObject(e) && R.isPlainObject(n) ? R.merge.call({ caseless: l }, e, n) : R.isPlainObject(n) ? R.merge({}, n) : R.isArray(n) ? n.slice() : n;
}
function bp(e, n, i, l) {
  if (R.isUndefined(n)) {
    if (!R.isUndefined(e))
      return Er(void 0, e, i, l);
  } else return Er(e, n, i, l);
}
function Ka(e, n) {
  if (!R.isUndefined(n))
    return Er(void 0, n);
}
function Ae(e, n) {
  if (R.isUndefined(n)) {
    if (!R.isUndefined(e))
      return Er(void 0, e);
  } else return Er(void 0, n);
}
function Vy(e, n, i) {
  const l = R.hasOwnProp(n, "transitional") ? n.transitional : void 0;
  if (!R.isUndefined(l))
    if (R.isPlainObject(l)) {
      if (R.hasOwnProp(l, i))
        return l[i];
    } else
      return;
  const u = R.hasOwnProp(e, "transitional") ? e.transitional : void 0;
  if (R.isPlainObject(u) && R.hasOwnProp(u, i))
    return u[i];
}
function yl(e, n, i, l, u) {
  if (R.hasOwnProp(u, i))
    return Er(e, n);
  if (R.hasOwnProp(l, i))
    return Er(void 0, e);
}
function Wy(e, n, i) {
  return bp(Of(e), Of(n), i, !0);
}
const Yy = Object.freeze({
  __proto__: null,
  value: Object.prototype.hasOwnProperty,
  enumerable: !1,
  writable: !0,
  configurable: !0
}), Pf = {
  url: Ka,
  method: Ka,
  data: Ka,
  baseURL: Ae,
  transformRequest: Ae,
  transformResponse: Ae,
  params: Hy,
  paramsSerializer: Ae,
  timeout: Ae,
  timeoutErrorMessage: Ae,
  withCredentials: Ae,
  withXSRFToken: Ae,
  adapter: Ae,
  responseType: Ae,
  xsrfCookieName: Ae,
  xsrfHeaderName: Ae,
  onUploadProgress: Ae,
  onDownloadProgress: Ae,
  decompress: Ae,
  maxContentLength: Ae,
  maxBodyLength: Ae,
  beforeRedirect: Ae,
  transport: Ae,
  httpAgent: Ae,
  httpsAgent: Ae,
  cancelToken: Ae,
  socketPath: Ae,
  allowedSocketPaths: Ae,
  responseEncoding: Ae,
  validateStatus: yl,
  headers: Wy
};
function Qr(e, n) {
  return yp(e, n, !1);
}
function Ky(e, n, i) {
  const l = yp(e, n, !0);
  return l.url = i, l;
}
function yp(e, n, i) {
  e = e || {}, n = n || {};
  const l = /* @__PURE__ */ Object.create(null);
  Object.defineProperty(l, "hasOwnProperty", Yy);
  const u = qy(e, n);
  for (let h = 0, m = u.length; h < m; h++) {
    const b = u[h];
    if (b === "__proto__" || b === "constructor" || b === "prototype" || i && b === "url") continue;
    const _ = R.hasOwnProp(Pf, b) ? Pf[b] : bp, E = R.hasOwnProp(e, b) ? e[b] : void 0, M = R.hasOwnProp(n, b) ? n[b] : void 0, k = _ === yl ? _(E, M, b, e, n) : _(E, M, b);
    R.isUndefined(k) && _ !== yl || (l[b] = k);
  }
  return R.hasOwnProp(n, "validateStatus") && R.isUndefined(n.validateStatus) && Vy(e, n, "validateStatusUndefinedResolves") === !1 && (R.hasOwnProp(e, "validateStatus") ? l.validateStatus = Er(void 0, e.validateStatus) : delete l.validateStatus), l;
}
const Xy = ["content-type", "content-length"];
function Gy(e, n, i) {
  if (i !== "content-only") {
    e.set(n);
    return;
  }
  Object.entries(n || {}).forEach(([l, u]) => {
    Xy.includes(l.toLowerCase()) && e.set(l, u);
  });
}
const Nf = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (n, i) => String.fromCharCode(parseInt(i, 16))
), Jy = (e) => mp.read(e);
function _p(e, n = Jy) {
  const i = Qr({}, e), l = (G) => R.hasOwnProp(i, G) ? i[G] : void 0, u = l("data");
  let h = l("withXSRFToken");
  const m = l("xsrfHeaderName"), b = l("xsrfCookieName");
  let _ = l("headers");
  const E = l("auth"), M = l("baseURL"), k = l("allowAbsoluteUrls"), I = l("url");
  if (i.headers = _ = Xe.from(_), i.url = ip(
    gp(M, I, k, i),
    l("params"),
    l("paramsSerializer")
  ), E) {
    const G = R.getSafeProp(E, "username") || "", nt = R.getSafeProp(E, "password") || "", U = l("transitional"), Z = U && R.hasOwnProp(U, "encodeBasicAuthUsername") && U.encodeBasicAuthUsername === !0;
    try {
      _.set(
        "Authorization",
        // Preserve legacy username bytes unless the caller opts in to UTF-8.
        "Basic " + btoa(
          (Z ? Nf(G) : G) + ":" + (nt ? Nf(nt) : "")
        )
      );
    } catch ($) {
      throw Tt.from($, Tt.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (R.isFormData(u)) {
    const G = R.getSafeProp(u, "getHeaders");
    Fe.hasStandardBrowserEnv || Fe.hasStandardBrowserWebWorkerEnv || R.isReactNative(u) ? _.setContentType(void 0) : R.isFunction(G) && Gy(_, G.call(u), l("formDataHeaderPolicy"));
  }
  if (Fe.hasStandardBrowserEnv && (R.isFunction(h) && (h = h(i)), h === !0 || h == null && Ly(i.url))) {
    const nt = m && b && n(b);
    nt && _.set(m, nt);
  }
  return i;
}
const Qy = typeof XMLHttpRequest < "u", Zy = Qy && function(e) {
  return new Promise(function(i, l) {
    let u;
    try {
      const V = Fe.hasStandardBrowserEnv && typeof window < "u" && window.cookieStore;
      u = V && R.isFunction(V.get);
    } catch {
    }
    let h;
    const m = _p(
      e,
      u ? (V) => (h = V, null) : void 0
    );
    let b = m.data;
    const _ = Xe.from(m.headers).normalize();
    let { responseType: E, onUploadProgress: M, onDownloadProgress: k } = m, I, G, nt, U, Z, $, D;
    function J() {
      clearTimeout(G);
      try {
        Z && Z();
      } catch (V) {
        setTimeout(() => {
          throw V;
        });
      }
      try {
        $ && $();
      } catch (V) {
        setTimeout(() => {
          throw V;
        });
      }
      F && (U && F.removeEventListener("progress", U), F.upload && (nt && F.upload.removeEventListener("progress", nt), Z && F.upload.removeEventListener("loadend", Z))), m.cancelToken && m.cancelToken.unsubscribe(I), m.signal && m.signal.removeEventListener("abort", I);
    }
    let F = new XMLHttpRequest();
    F.open(m.method.toUpperCase(), m.url, !0), F.timeout = m.timeout;
    function it(V) {
      if (!F)
        return;
      if (F.status === 0 && (Ya(hp(m.url)) || Ya(Fe.origin)) !== "file" && !(F.responseURL && F.responseURL.startsWith("file:"))) {
        l(new Tt("Request aborted", Tt.ECONNABORTED, e, F)), J(), F = null;
        return;
      }
      try {
        V ? D && D(V) : $ && $();
      } catch (ht) {
        setTimeout(() => {
          throw ht;
        });
      }
      if (!F)
        return;
      const dt = Xe.from(
        "getAllResponseHeaders" in F && F.getAllResponseHeaders()
      ), st = {
        data: !E || E === "text" || E === "json" ? F.responseText : F.response,
        status: F.status,
        statusText: F.statusText,
        headers: dt,
        config: e,
        request: F
      };
      pp(
        function(Mt) {
          i(Mt), J();
        },
        function(Mt) {
          l(Mt), J();
        },
        st
      ), F = null;
    }
    if ("onloadend" in F ? F.onloadend = it : F.onreadystatechange = function() {
      !F || F.readyState !== 4 || F.status === 0 && !(F.responseURL && F.responseURL.startsWith("file:")) || setTimeout(it);
    }, F.onabort = function() {
      F && (l(new Tt("Request aborted", Tt.ECONNABORTED, e, F)), J(), F = null);
    }, F.onerror = function(dt) {
      const lt = dt && dt.message ? dt.message : "Network Error", st = new Tt(lt, Tt.ERR_NETWORK, e, F);
      st.event = dt || null, l(st), J(), F = null;
    }, F.ontimeout = function() {
      if (!F) return;
      let dt = m.timeout ? "timeout of " + m.timeout + "ms exceeded" : "timeout exceeded";
      const lt = m.transitional || Bl;
      m.timeoutErrorMessage && (dt = m.timeoutErrorMessage), l(
        new Tt(
          dt,
          lt.clarifyTimeoutError ? Tt.ETIMEDOUT : Tt.ECONNABORTED,
          e,
          F
        )
      ), J(), F = null;
    }, b === void 0 && _.setContentType(null), R.isUndefined(m.withCredentials) || (F.withCredentials = !!m.withCredentials), E && E !== "json" && (F.responseType = m.responseType), k && ([U, $, D] = vs(
      k,
      !0
    ), F.addEventListener("progress", U)), M && F.upload && ([nt, Z] = vs(M), F.upload.addEventListener("progress", nt), F.upload.addEventListener("loadend", Z)), m.cancelToken || m.signal) {
      if (I = (V) => {
        if (!F)
          return;
        l(!V || V.type ? new si(null, e, F) : V);
        const dt = F;
        J(), F = null, dt.abort();
      }, m.cancelToken && m.cancelToken.subscribe(I), !F) return;
      m.signal && (m.signal.aborted ? I() : m.signal.addEventListener("abort", I));
    }
    if (!F) return;
    const et = Ya(m.url);
    if (et && !Fe.protocols.includes(et)) {
      l(
        new Tt(
          "Unsupported protocol " + et + ":",
          Tt.ERR_BAD_REQUEST,
          e
        )
      ), J();
      return;
    }
    const H = () => {
      F && ("setRequestHeader" in F && R.forEach(
        Zd(_),
        function(dt, lt) {
          F.setRequestHeader(lt, dt);
        }
      ), F.send(b || null));
    };
    if (h) {
      const V = typeof performance < "u" && R.isFunction(performance.now) ? () => performance.now() : Date.now, dt = F.timeout > 0 ? V() + Number(F.timeout) : void 0, lt = () => {
        if (!F) return;
        const st = F;
        st.ontimeout(), st.abort();
      };
      if (dt !== void 0) {
        const st = () => {
          const ht = dt - V();
          ht > 0 ? G = setTimeout(st, Math.min(ht, 2147483647)) : lt();
        };
        st();
      }
      mp.readAsync(h).then((st) => {
        if (F) {
          if (dt !== void 0 && V() >= dt) {
            lt();
            return;
          }
          if (st) {
            const ht = R.hasOwnProp(m, "xsrfHeaderName") && m.xsrfHeaderName;
            _.set(ht, st);
          }
          H();
        }
      }).catch((st) => {
        F && (l(Tt.from(st, null, e, F)), J(), F = null);
      });
    } else
      H();
  });
}, t_ = (e, n) => {
  if (e = e ? e.filter(Boolean) : [], !n && !e.length)
    return;
  const i = new AbortController();
  let l = !1;
  const u = function(_) {
    if (!l) {
      l = !0, m();
      const E = _ instanceof Error ? _ : this.reason;
      i.abort(
        E instanceof Tt ? E : new si(E instanceof Error ? E.message : E)
      );
    }
  };
  let h = n && setTimeout(() => {
    h = null, u(new Tt(`timeout of ${n}ms exceeded`, Tt.ETIMEDOUT));
  }, n);
  const m = () => {
    e && (h && clearTimeout(h), h = null, e.forEach((_) => {
      const E = R.getSafeProp(_, "unsubscribe");
      R.isFunction(E) ? E.call(_, u) : _.removeEventListener("abort", u);
    }), e = null);
  };
  e.forEach((_) => {
    if (!l) {
      if (_.aborted) {
        u.call(_);
        return;
      }
      _.addEventListener("abort", u, { once: !0 });
    }
  });
  const { signal: b } = i;
  return b.unsubscribe = () => R.asap(m), b;
}, e_ = function* (e, n) {
  let i = e.byteLength;
  if (i < n) {
    yield e;
    return;
  }
  let l = 0, u;
  for (; l < i; )
    u = l + n, yield e.slice(l, u), l = u;
}, n_ = async function* (e, n) {
  for await (const i of r_(e))
    yield* e_(i, n);
}, r_ = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const n = e.getReader();
  try {
    for (; ; ) {
      const { done: i, value: l } = await n.read();
      if (i)
        break;
      yield l;
    }
  } finally {
    await n.cancel();
  }
}, If = (e, n, i, l) => {
  const u = n_(e, n);
  let h = 0, m, b = (_) => {
    m || (m = !0, l && l(_));
  };
  return new ReadableStream(
    {
      async pull(_) {
        try {
          const { done: E, value: M } = await u.next();
          if (E) {
            b(), _.close();
            return;
          }
          let k = M.byteLength;
          if (i) {
            let I = h += k;
            i(I);
          }
          _.enqueue(new Uint8Array(M));
        } catch (E) {
          throw u.return().catch(() => {
          }), b(E), E;
        }
      },
      cancel(_) {
        return b(_), u.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, wr = `\r
`, Lf = (e) => String(e).replace(/\r\n|\r|\n/g, wr), Df = (e) => String(e).replace(
  /[\r\n"]/g,
  (n) => n === "\r" ? "%0D" : n === `
` ? "%0A" : "%22"
), Ko = (e, n) => {
  let i = 0;
  for (let l = 0; l < e.length; l++) {
    const u = e.charCodeAt(l);
    n && (u === 13 || u === 10) ? (u === 13 && e.charCodeAt(l + 1) === 10 && l++, i += 2) : u < 128 ? i++ : u < 2048 ? i += 2 : u >= 55296 && u <= 56319 && e.charCodeAt(l + 1) >= 56320 && e.charCodeAt(l + 1) <= 57343 ? (i += 4, l++) : i += 3;
  }
  return i;
};
class ps extends TypeError {
  constructor(n, i) {
    super(n), this.name = "FormDataError", this.reason = i;
  }
}
function o_(e, n, i, l, u) {
  if (!R.isFunction(n))
    throw new ps("Blob is not supported", "blob");
  if (!R.isString(u) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(u) || / $/.test(u))
    throw new ps("Invalid multipart boundary", "boundary");
  const h = "--" + u + "--" + wr;
  let m = h.length;
  const b = [], _ = (M) => {
    if (m + M > i) throw l();
  };
  _(0);
  for (const [M, k] of e) {
    const I = R.isString(k), G = I ? Ko(k, !0) : k.size;
    if (!Number.isFinite(G) || G < 0)
      throw new ps("Unsupported FormData part size", "part");
    _(
      G + Ko(M, !0) + (!I && k.name ? Ko(k.name, !1) : 0) + (!I && k.type ? Ko(k.type, !1) : 0)
    );
    let nt = "--" + u + wr + 'Content-Disposition: form-data; name="' + Df(Lf(M)) + '"';
    I || (nt += '; filename="' + Df(R.isString(k.name) ? k.name : "blob") + '"' + wr + "Content-Type: " + String(k.type || "application/octet-stream").replace(/[\r\n]/g, "")), nt += wr + wr;
    const U = Ko(nt, !1) + G + wr.length;
    _(U), m += U, b.push({ header: nt, value: k, isString: I });
  }
  const E = [];
  for (const M of b)
    E.push(M.header, M.isString ? Lf(M.value) : M.value, wr);
  return E.push(h), new n(E, { type: "multipart/form-data; boundary=" + u });
}
function i_(e, n, i, l, u) {
  if (!R.isFunction(n))
    throw new Tt("Blob is not supported", Tt.ERR_NOT_SUPPORT);
  if (u === void 0)
    if (R.isFunction(Fe.generateString))
      u = "axios-" + Fe.generateString(36, "0123456789abcdef");
    else {
      const h = R.global.crypto;
      if (!h || !R.isFunction(h.getRandomValues))
        throw new Tt("Random byte generation is not supported", Tt.ERR_NOT_SUPPORT);
      const m = new Uint8Array(18);
      h.getRandomValues(m), u = "axios-" + Array.from(m, (b) => ("0" + b.toString(16)).slice(-2)).join("");
    }
  try {
    return o_(e, n, i, l, u);
  } catch (h) {
    if (h instanceof ps) {
      const m = h.reason === "boundary" ? Tt.ERR_BAD_OPTION_VALUE : Tt.ERR_BAD_REQUEST;
      throw new Tt(h.message, m);
    }
    throw h;
  }
}
const Ff = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, vp = (e, n, i) => n + 2 < i && Ff(e.charCodeAt(n + 1)) && Ff(e.charCodeAt(n + 2)), $f = (e) => e <= 57 ? e - 48 : (e & 223) - 55, s_ = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, a_ = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, l_ = (e) => {
  const n = Math.floor(e / 4), i = e % 4;
  return n * 3 + (i === 2 ? 1 : i === 3 ? 2 : 0);
}, c_ = (e) => {
  const n = e.length;
  let i = 0;
  return n > 0 && e.charCodeAt(n - 1) === 61 && (i++, n > 1 && e.charCodeAt(n - 2) === 61 && i++), Math.floor((n - i) * 3 / 4);
}, u_ = (e) => {
  const n = e.length;
  let i = 0, l = 0, u = !1;
  for (let h = 0; h < n; h++) {
    let m = e.charCodeAt(h);
    if (m === 37 && vp(e, h, n) && (m = $f(e.charCodeAt(h + 1)) * 16 + $f(e.charCodeAt(h + 2)), h += 2), !a_(m)) {
      if (m === 61) {
        l++;
        continue;
      }
      if (!s_(m) || l > 0) {
        u = !0;
        continue;
      }
      i++;
    }
  }
  return u || l > 2 || l > 0 && (i + l) % 4 !== 0 || i % 4 === 1 ? c_(e) : l_(i);
}, f_ = (e, n, i) => {
  if (!e || typeof e != "string" || !/^data:/i.test(e)) return 0;
  const l = e.indexOf(",");
  if (l < 0) return 0;
  const u = e.slice(5, l), h = e.slice(l + 1);
  if (i.test(u))
    return n(h);
  let b = 0;
  for (let _ = 0, E = h.length; _ < E; _++) {
    const M = h.charCodeAt(_);
    if (M === 37 && vp(h, _, E))
      b += 1, _ += 2;
    else if (M < 128)
      b += 1;
    else if (M < 2048)
      b += 2;
    else if (M >= 55296 && M <= 56319 && _ + 1 < E) {
      const k = h.charCodeAt(_ + 1);
      k >= 56320 && k <= 57343 ? (b += 4, _++) : b += 3;
    } else
      b += 3;
  }
  return b;
};
function d_(e) {
  const n = typeof e == "string" ? e.indexOf("#") : -1;
  return f_(
    n === -1 ? e : e.slice(0, n),
    u_,
    /; *base64[\t\n\f\r ]*$/i
  );
}
const ql = "1.23.0", Uf = 64 * 1024, zf = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: wo } = R, p_ = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (n, i) => String.fromCharCode(parseInt(i, 16))
), Bf = (e) => {
  if (!R.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, os = (e, ...n) => {
  try {
    return !!e(...n);
  } catch {
    return !1;
  }
}, jf = (e) => {
  if (!R.isString(e) || !/^multipart\/form-data(?:\s*;|$)/i.test(e.trim()))
    return;
  const n = Xe.parseParameters(e);
  return R.hasOwnProp(n, "boundary") && n.boundary !== "" ? n.boundary : void 0;
}, wp = (e) => {
  try {
    if (e !== null && (typeof e == "object" || typeof e == "function")) {
      const n = e.then;
      wo(n) && n.call(e, void 0, R.noop);
    }
  } catch {
  }
}, h_ = (e) => {
  if (e != null)
    try {
      const n = e.cancel;
      wo(n) && wp(n.call(e));
    } catch {
    }
}, m_ = (e) => {
  const n = e.indexOf("://");
  let i = e;
  return n !== -1 && (i = i.slice(n + 3)), i.includes("@") || i.includes(":");
}, g_ = (e) => {
  const n = R.global !== void 0 && R.global !== null ? R.global : globalThis, { ReadableStream: i, TextEncoder: l } = n;
  e = R.merge.call(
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
  const u = R.hasOwnProp(e, "fetch") ? e.fetch : void 0, { Request: h, Response: m, Blob: b } = e, _ = u ? wo(u) : typeof fetch == "function", E = wo(h), M = wo(m);
  if (!_)
    return !1;
  const k = _ && wo(i), I = _ && (typeof l == "function" ? /* @__PURE__ */ ((J) => (F) => J.encode(F))(new l()) : async (J) => new Uint8Array(await new h(J).arrayBuffer())), G = E && k && os(() => {
    let J = !1;
    const F = new h(Fe.origin, {
      body: new i(),
      method: "POST",
      get duplex() {
        return J = !0, "half";
      }
    }), it = F.headers.has("Content-Type");
    return F.body != null && wp(F.body.cancel()), J && !it;
  }), nt = M && k && os(() => {
    const J = new m("").body;
    try {
      return R.isReadableStream(J);
    } finally {
      h_(J);
    }
  }), U = Object.assign(/* @__PURE__ */ Object.create(null), zf);
  E && !os(() => new h(Fe.origin, U)) && (delete U.cache, os(() => new h(Fe.origin, U)) || (U.cache = zf.cache));
  const Z = {
    stream: nt && ((J) => J.body)
  };
  _ && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((J) => {
    !Z[J] && (Z[J] = (F, it) => {
      let et = F && F[J];
      if (et)
        return et.call(F);
      throw new Tt(
        `Response type '${J}' is not supported`,
        Tt.ERR_NOT_SUPPORT,
        it
      );
    });
  });
  const $ = async (J) => {
    if (J == null)
      return 0;
    if (R.isBlob(J))
      return J.size;
    if (R.isArrayBufferView(J) || R.isArrayBuffer(J))
      return J.byteLength;
    if (R.isURLSearchParams(J) && (J = J + ""), R.isString(J))
      return (await I(J)).byteLength;
  }, D = async (J, F) => {
    const it = R.toFiniteNumber(J.getContentLength());
    return it ?? $(F);
  };
  return async (J) => {
    let {
      url: F,
      method: it,
      data: et,
      signal: H,
      cancelToken: V,
      timeout: dt,
      onDownloadProgress: lt,
      onUploadProgress: st,
      responseType: ht,
      headers: Mt,
      withCredentials: Ct = "same-origin",
      fetchOptions: It,
      maxContentLength: Dt,
      maxBodyLength: ue,
      maxRedirects: Se
    } = _p(J);
    const oe = R.isNumber(Dt) && Dt > -1, Kt = R.isNumber(ue) && ue > -1, te = (Yt) => R.hasOwnProp(J, Yt) ? J[Yt] : void 0;
    let Be = u || fetch;
    ht = ht ? (ht + "").toLowerCase() : "text";
    let Ut = t_(
      [H, V && V.toAbortSignal()],
      dt
    ), ne = null;
    const qt = Ut && Ut.unsubscribe && (() => {
      Ut.unsubscribe();
    });
    let ee, Ee = null, Qt = null;
    const Zt = () => new Tt(
      "Request body larger than maxBodyLength limit",
      Tt.ERR_BAD_REQUEST,
      J,
      ne
    );
    try {
      let Yt;
      const ye = te("auth");
      if (ye) {
        const zt = R.getSafeProp(ye, "username") || "", re = R.getSafeProp(ye, "password") || "";
        Yt = {
          username: zt,
          password: re
        };
      }
      let $t;
      if (m_(F)) {
        if ($t = new URL(F, Fe.origin), !Yt && ($t.username || $t.password)) {
          const zt = Bf($t.username), re = Bf($t.password);
          Yt = {
            username: zt,
            password: re
          };
        }
        ($t.username || $t.password) && ($t.username = "", $t.password = "", F = $t.href);
      }
      if (Yt && (Mt.delete("authorization"), Mt.set(
        "Authorization",
        "Basic " + btoa(p_((Yt.username || "") + ":" + (Yt.password || "")))
      )), oe && $t && $t.protocol === "data:" && d_($t.href) > Dt)
        throw new Tt(
          "maxContentLength size of " + Dt + " exceeded",
          Tt.ERR_BAD_RESPONSE,
          J,
          ne
        );
      const _e = R.isSpecCompliantForm(et) && Xe.from(te("headers")).getContentType(), cn = jf(_e);
      if (R.isSpecCompliantForm(et) && it !== "get" && it !== "head" && (Kt || st && G || cn !== void 0) && (et = i_(
        et,
        b,
        Kt ? ue : 1 / 0,
        Zt,
        cn
      ), Mt.setContentType(cn === void 0 ? et.type : _e), ee = et.size), Kt && it !== "get" && it !== "head") {
        const zt = await $(et);
        if (typeof zt == "number" && isFinite(zt) && (ee = zt, zt > ue))
          throw Zt();
      }
      const $e = Kt && (R.isReadableStream(et) || R.isStream(et)), Ge = (zt, re, de) => If(
        zt,
        Uf,
        (ut) => {
          if (Kt && ut > ue)
            throw Ee = Zt();
          re && re(ut);
        },
        de
      );
      if (G && it !== "get" && it !== "head" && (st || $e)) {
        if (ee = ee ?? await D(Mt, et), ee !== 0 || $e) {
          let zt = new h(F, {
            method: "POST",
            body: et,
            duplex: "half"
          }), re;
          if (R.isFormData(et) && (re = zt.headers.get("content-type")) && Mt.setContentType(re), zt.body) {
            const [de, ut] = st && Mf(
              ee,
              vs(Tf(st))
            ) || [];
            et = Ge(zt.body, de, ut);
          }
        }
      } else if ($e && !E && k && it !== "get" && it !== "head")
        et = Ge(et);
      else if ($e && E && !G && it !== "get" && it !== "head")
        throw new Tt(
          "Stream request bodies are not supported by the current fetch implementation",
          Tt.ERR_NOT_SUPPORT,
          J,
          ne
        );
      R.isString(Ct) || (Ct = Ct ? "include" : "omit");
      const Je = E && "credentials" in h.prototype;
      R.isFormData(et) && jf(Mt.getContentType()) === void 0 && Mt.delete("content-type"), !Fe.hasStandardBrowserEnv && !Fe.hasStandardBrowserWebWorkerEnv && Mt.set("User-Agent", "axios/" + ql, !1);
      const Me = It == null ? It : Object.assign(/* @__PURE__ */ Object.create(null), It);
      Me && (delete Me.body, delete Me.headers, delete Me.method, delete Me.signal, delete Me.duplex, delete Me.credentials);
      const P = Object.assign(/* @__PURE__ */ Object.create(null), Me, {
        signal: Ut,
        method: it.toUpperCase(),
        headers: Zd(Mt.normalize()),
        body: et,
        duplex: "half",
        credentials: Je ? Ct : void 0
      });
      E && (R.forEach(U, (zt, re) => {
        P[re] === void 0 && (P[re] = zt);
      }), P.signal === void 0 && (P.signal = null), P.body === void 0 && (P.body = null)), Se === 0 && (P.redirect = "manual", Me && (Me.redirect = "manual")), ne = E && new h(F, P);
      let z = await (E ? Be(ne, Me) : Be(F, P));
      const ct = Xe.from(z.headers);
      if (oe) {
        const zt = R.toFiniteNumber(ct.getContentLength());
        if (zt != null && zt > Dt)
          throw new Tt(
            "maxContentLength size of " + Dt + " exceeded",
            Tt.ERR_BAD_RESPONSE,
            J,
            ne
          );
      }
      const Ot = nt && (ht === "stream" || ht === "response");
      if (nt && z.body && (lt || oe || Ot && qt)) {
        const zt = {};
        ["status", "statusText", "headers"].forEach((Gt) => {
          zt[Gt] = z[Gt];
        });
        const re = R.toFiniteNumber(ct.getContentLength()), [de, ut] = lt && Mf(
          re,
          vs(Tf(lt), !0)
        ) || [];
        let kt = 0;
        const ke = (Gt) => {
          if (oe && (kt = Gt, kt > Dt))
            throw Qt = new Tt(
              "maxContentLength size of " + Dt + " exceeded",
              Tt.ERR_BAD_RESPONSE,
              J,
              ne
            );
          de && de(Gt);
        };
        z = new m(
          If(z.body, Uf, ke, () => {
            ut && ut(), qt && qt();
          }),
          zt
        );
      }
      ht = ht || "text";
      let Ht = await Z[R.findKey(Z, ht) || "text"](
        z,
        J
      );
      if (oe && !nt && !Ot) {
        let zt;
        if (Ht != null && (typeof Ht.byteLength == "number" ? zt = Ht.byteLength : typeof Ht.size == "number" ? zt = Ht.size : typeof Ht == "string" && (zt = typeof l == "function" ? new l().encode(Ht).byteLength : Ht.length)), typeof zt == "number" && zt > Dt)
          throw new Tt(
            "maxContentLength size of " + Dt + " exceeded",
            Tt.ERR_BAD_RESPONSE,
            J,
            ne
          );
      }
      return !Ot && qt && qt(), await new Promise((zt, re) => {
        pp(zt, re, {
          data: Ht,
          headers: Xe.from(z.headers),
          status: z.status,
          statusText: z.statusText,
          config: J,
          request: ne
        });
      });
    } catch (Yt) {
      if (qt && qt(), Ut && Ut.aborted && Ut.reason instanceof Tt) {
        const ye = Ut.reason;
        throw ye.config = J, ne && (ye.request = ne), Yt !== ye && Object.defineProperty(ye, "cause", {
          __proto__: null,
          value: Yt,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), ye;
      }
      if (Ee)
        throw ne && !Ee.request && (Ee.request = ne), Ee;
      if (Qt)
        throw Qt;
      if (Yt instanceof Tt)
        throw ne && !Yt.request && (Yt.request = ne), Yt;
      if (Yt && Yt.name === "TypeError" && /Load failed|fetch/i.test(Yt.message)) {
        const ye = new Tt(
          "Network Error",
          Tt.ERR_NETWORK,
          J,
          ne,
          Yt && Yt.response
        );
        throw Object.defineProperty(ye, "cause", {
          __proto__: null,
          value: Yt.cause || Yt,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), ye;
      }
      throw Tt.from(Yt, Yt && Yt.code, J, ne, Yt && Yt.response);
    }
  };
}, b_ = /* @__PURE__ */ new Map(), Ep = /* @__PURE__ */ new WeakSet(), y_ = (e) => {
  const n = g_(e);
  return n && Ep.add(n), n;
}, __ = (e) => Ep.has(e), Sp = (e) => {
  const n = /* @__PURE__ */ Object.create(null), i = e && R.hasOwnProp(e, "env") && e.env;
  ["fetch", "Request", "Response", "Blob"].forEach((G) => {
    i && R.hasOwnProp(i, G) && (n[G] = i[G]);
  });
  const { fetch: l, Request: u, Response: h, Blob: m } = n, b = [u, h, l, m];
  let _ = b.length, E = _, M, k, I = b_;
  for (; E--; )
    M = b[E], k = I.get(M), k === void 0 && I.set(M, k = E ? /* @__PURE__ */ new Map() : y_(n)), I = k;
  return k;
};
Sp();
const Go = {
  http: my,
  xhr: Zy,
  fetch: {
    get: Sp
  }
};
R.forEach(Go, (e, n) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: n });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: n });
  }
});
const qf = (e) => `- ${e}`, v_ = (e) => R.isFunction(e) || e === null || e === !1;
function w_(e, n) {
  e = R.isArray(e) ? e : [e];
  const { length: i } = e;
  let l, u;
  const h = {};
  for (let m = 0; m < i; m++) {
    l = e[m];
    let b;
    if (u = l, !v_(l) && (u = Go[(b = String(l)).toLowerCase()], u === void 0))
      throw new Tt(`Unknown adapter '${b}'`);
    if (u && (R.isFunction(u) || (u = u.get(n))))
      break;
    h[b || "#" + m] = u;
  }
  if (!u) {
    const m = Object.entries(h).map(
      ([_, E]) => `adapter ${_} ` + (E === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let b = i ? m.length > 1 ? `since :
` + m.map(qf).join(`
`) : " " + qf(m[0]) : "as no adapter specified";
    throw new Tt(
      "There is no suitable adapter to dispatch the request " + b,
      Tt.ERR_NOT_SUPPORT
    );
  }
  return u;
}
function E_(e) {
  return !!e && (e === Go.xhr || e === Go.http || __(e));
}
const Jo = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: w_,
  /**
   * Check whether a resolved adapter is a built-in one.
   * @type {Function}
   */
  isBuiltinAdapter: E_,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Go
};
function kp(e, n) {
  const i = R.getSafeProp(e, "url");
  if (i != null || R.getSafeProp(e, "baseURL"))
    return;
  const l = n(), u = Jo.adapters.http;
  if (!(u && l === u && R.getSafeProp(e, "socketPath")) && Jo.isBuiltinAdapter(l))
    throw new Tt(
      `Invalid URL: url cannot be ${i === null ? "null" : "undefined"} when baseURL is not set`,
      Tt.ERR_INVALID_URL,
      e
    );
}
function Xa(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new si(null, e);
}
function S_() {
  return typeof performance < "u" && R.isFunction(performance.now) ? () => performance.now() : Date.now;
}
function Hf(e, n) {
  return Math.max(0, Math.round(e() - n));
}
function Ga(e) {
  const n = R.toSafeFlatObject(e);
  if (Xa(n), n.headers = Xe.from(R.getSafeProp(n, "headers")), n.data = Wa.call(n, n.transformRequest), ["post", "put", "patch"].indexOf(n.method) !== -1) {
    const h = n.data;
    n.headers.setContentType(
      R.isBlob(h) || R.isFile(h) ? h.type || "application/octet-stream" : "application/x-www-form-urlencoded",
      !1
    );
  }
  const i = Jo.getAdapter(n.adapter || Ao.adapter, n);
  kp(n, () => i);
  const l = S_(), u = l();
  return i(n).then(
    function(m) {
      Xa(n), m.duration = Hf(l, u), n.response = m;
      try {
        m.data = Wa.call(n, n.transformResponse, m);
      } finally {
        delete n.response;
      }
      return m.headers = Xe.from(m.headers), m;
    },
    function(m) {
      if (!dp(m) && (Xa(n), m && m.response)) {
        m.response.duration = Hf(l, u), n.response = m.response;
        try {
          m.response.data = Wa.call(
            n,
            n.transformResponse,
            m.response
          );
        } finally {
          delete n.response;
        }
        m.response.headers = Xe.from(m.response.headers);
      }
      return Promise.reject(m);
    }
  );
}
const Is = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, n) => {
  Is[e] = function(l) {
    return typeof l === e || "a" + (n < 1 ? "n " : " ") + e;
  };
});
const Vf = {};
Is.transitional = function(n, i, l) {
  function u(h, m) {
    return "[Axios v" + ql + "] Transitional option '" + h + "'" + m + (l ? ". " + l : "");
  }
  return (h, m, b) => {
    if (n === !1)
      throw new Tt(
        u(m, " has been removed" + (i ? " in " + i : "")),
        Tt.ERR_DEPRECATED
      );
    return i && !Vf[m] && (Vf[m] = !0, console.warn(
      u(
        m,
        " has been deprecated since v" + i + " and will be removed in the near future"
      )
    )), n ? n(h, m, b) : !0;
  };
};
Is.spelling = function(n) {
  return (i, l) => (console.warn(`${l} is likely a misspelling of ${n}`), !0);
};
function k_(e, n, i) {
  if (typeof e != "object" || e === null)
    throw new Tt("options must be an object", Tt.ERR_BAD_OPTION_VALUE);
  const l = Object.keys(e);
  let u = l.length;
  for (; u-- > 0; ) {
    const h = l[u], m = Object.prototype.hasOwnProperty.call(n, h) ? n[h] : void 0;
    if (m) {
      const b = e[h], _ = b === void 0 || m(b, h, e);
      if (_ !== !0)
        throw new Tt(
          "option " + h + " must be " + _,
          Tt.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (i !== !0)
      throw new Tt("Unknown option " + h, Tt.ERR_BAD_OPTION);
  }
}
const hs = {
  assertOptions: k_,
  validators: Is
}, Ke = hs.validators, Ja = (e) => {
  if (e == null || R.isPlainObject(e) || e instanceof Xe)
    return !0;
  try {
    return R.isObject(e) && R.getSafeProp(e, Symbol.toStringTag) === "AxiosHeaders" && [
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
    ].every((n) => R.isFunction(R.getSafeProp(e, n)));
  } catch {
    return !1;
  }
};
let Kr = class {
  constructor(n) {
    this.defaults = n || {}, this.interceptors = {
      request: new xf(),
      response: new xf()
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
    } catch (l) {
      if (l instanceof Error)
        try {
          let u = {};
          Error.captureStackTrace ? Error.captureStackTrace(u) : u = new Error();
          const h = u.stack;
          let m = "";
          if (typeof h == "string") {
            const b = h.indexOf(`
`);
            m = b === -1 ? "" : h.slice(b + 1);
          }
          if (!l.stack)
            l.stack = m;
          else if (m) {
            const b = m.indexOf(`
`), _ = b === -1 ? -1 : m.indexOf(`
`, b + 1), E = _ === -1 ? m : m.slice(_ + 1), M = String(l.stack), k = py(l, M), I = k === -1 ? M : M.slice(0, k), G = k === -1 ? "" : M.slice(k);
            I.endsWith(E) || (l.stack = I + `
` + m + G);
          }
        } catch {
        }
      throw l;
    }
  }
  _request(n, i) {
    typeof n == "string" ? i = Ky(
      this.defaults,
      R.isObject(i) || R.isFunction(i) ? i : {},
      n
    ) : i = Qr(this.defaults, n || {});
    const { transitional: l, paramsSerializer: u, headers: h } = i;
    l !== void 0 && hs.assertOptions(
      l,
      {
        silentJSONParsing: Ke.transitional(Ke.boolean),
        forcedJSONParsing: Ke.transitional(Ke.boolean),
        clarifyTimeoutError: Ke.transitional(Ke.boolean),
        legacyInterceptorReqResOrdering: Ke.transitional(Ke.boolean),
        advertiseZstdAcceptEncoding: Ke.transitional(Ke.boolean),
        validateStatusUndefinedResolves: Ke.transitional(Ke.boolean),
        encodeBasicAuthUsername: Ke.transitional(Ke.boolean)
      },
      !1
    ), u != null && (R.isFunction(u) ? i.paramsSerializer = {
      serialize: u
    } : hs.assertOptions(
      u,
      {
        encode: Ke.function,
        serialize: Ke.function
      },
      !0
    )), i.allowAbsoluteUrls !== void 0 || (R.hasOwnProp(this.defaults, "allowAbsoluteUrls") && this.defaults.allowAbsoluteUrls !== void 0 ? i.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : i.allowAbsoluteUrls = !0), hs.assertOptions(
      i,
      {
        baseUrl: Ke.spelling("baseURL"),
        withXsrfToken: Ke.spelling("withXSRFToken"),
        serializeErrorResponse: Ke.boolean
      },
      !0
    ), i.method = (R.getSafeProp(i, "method") || R.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    const m = R.getSafeProp(h, "common"), b = R.getSafeProp(h, i.method), _ = h && R.merge(
      Ja(m) ? m : void 0,
      Ja(b) ? b : void 0
    );
    h && R.forEach(fp.concat("common"), (Z) => {
      Ja(R.getSafeProp(h, Z)) && delete h[Z];
    }), i.headers = Xe.concat(_, h);
    const E = [];
    let M = !0;
    this.interceptors.request.forEach(function($) {
      if (typeof $.runWhen == "function" && $.runWhen(i) === !1)
        return;
      M = M && $.synchronous;
      const D = i.transitional || Bl;
      D && D.legacyInterceptorReqResOrdering ? E.unshift($.fulfilled, $.rejected) : E.push($.fulfilled, $.rejected);
    });
    const k = [];
    this.interceptors.response.forEach(function($) {
      k.push($.fulfilled, $.rejected);
    });
    let I, G = 0, nt;
    if (!M) {
      const Z = [Ga.bind(this), void 0];
      for (Z.unshift(...E), Z.push(...k), nt = Z.length, I = Promise.resolve(i); G < nt; )
        I = I.then(Z[G++], Z[G++]);
      return I;
    }
    nt = E.length;
    let U = i;
    for (; G < nt; ) {
      const Z = E[G++], $ = E[G++];
      try {
        U = Z ? Z(U) : U;
      } catch (D) {
        if (!$) {
          I = Promise.reject(D);
          break;
        }
        try {
          const J = $.call(this, D);
          R.isThenable(J) && (I = Promise.resolve(J).then(
            () => Ga.call(this, U)
          ));
        } catch (J) {
          I = Promise.reject(J);
        }
        break;
      }
    }
    if (!I)
      try {
        I = Ga.call(this, U);
      } catch (Z) {
        I = Promise.reject(Z);
      }
    for (G = 0, nt = k.length; G < nt; )
      I = I.then(k[G++], k[G++]);
    return I;
  }
  getUri(n) {
    n = Qr(this.defaults, n), kp(
      n,
      () => Jo.getAdapter(n.adapter || Ao.adapter, n)
    );
    const i = gp(n.baseURL, n.url, n.allowAbsoluteUrls, n);
    return ip(i, n.params, n.paramsSerializer);
  }
};
R.forEach(["delete", "get", "head", "options"], function(n) {
  Kr.prototype[n] = async function(i, l) {
    return this.request(
      Qr(l || {}, {
        method: n,
        url: i,
        data: l && R.hasOwnProp(l, "data") ? l.data : void 0
      })
    );
  };
});
R.forEach(["post", "put", "patch", "query"], function(n) {
  function i(l) {
    return async function(h, m, b) {
      return this.request(
        Qr(b || {}, {
          method: n,
          headers: l ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: h,
          data: m
        })
      );
    };
  }
  Kr.prototype[n] = i(), n !== "query" && (Kr.prototype[n + "Form"] = i(!0));
});
let x_ = class xp {
  constructor(n) {
    if (typeof n != "function")
      throw new TypeError("executor must be a function.");
    let i;
    this.promise = new Promise(function(h) {
      i = h;
    });
    const l = this;
    this.promise.then((u) => {
      if (!l._listeners) return;
      let h = l._listeners.length;
      for (; h-- > 0; )
        l._listeners[h](u);
      l._listeners = null;
    }), this.promise.then = (u) => {
      let h;
      const m = new Promise((b) => {
        l.subscribe(b), h = b;
      }).then(u);
      return m.cancel = function() {
        l.unsubscribe(h);
      }, m;
    }, n(function(h, m, b) {
      l.reason || (l.reason = new si(h, m, b), i(l.reason));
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
    const n = new AbortController(), i = (l) => {
      n.abort(l);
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
      token: new xp(function(u) {
        n = u;
      }),
      cancel: n
    };
  }
};
function C_(e) {
  return function(i) {
    return e.apply(null, i);
  };
}
function A_(e) {
  return R.isObject(e) && e.isAxiosError === !0;
}
const ms = {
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
Object.entries(ms).forEach(([e, n]) => {
  ms[n] === void 0 && (ms[n] = e);
});
function Cp(e) {
  const n = new Kr(e), i = Vd(Kr.prototype.request, n);
  return R.extend(i, Kr.prototype, n, { allOwnKeys: !0 }), R.extend(i, n, null, { allOwnKeys: !0 }), i.create = function(u) {
    return Cp(Qr(e, u));
  }, i;
}
const ze = Cp(Ao);
ze.Axios = Kr;
ze.CanceledError = si;
ze.CancelToken = x_;
ze.isCancel = dp;
ze.VERSION = ql;
ze.toFormData = Ns;
ze.AxiosError = Tt;
ze.Cancel = ze.CanceledError;
ze.all = function(n) {
  return Promise.all(n);
};
ze.spread = C_;
ze.isAxiosError = A_;
ze.mergeConfig = Qr;
ze.AxiosHeaders = Xe;
ze.formToJSON = (e) => up(R.isHTMLForm(e) ? new FormData(e) : e);
ze.getAdapter = Jo.getAdapter;
ze.HttpStatusCode = ms;
ze.default = ze;
const {
  Axios: gS,
  AxiosError: bS,
  CanceledError: yS,
  isCancel: _S,
  CancelToken: vS,
  VERSION: wS,
  all: ES,
  Cancel: SS,
  isAxiosError: kS,
  spread: xS,
  toFormData: CS,
  AxiosHeaders: AS,
  HttpStatusCode: MS,
  formToJSON: TS,
  getAdapter: RS,
  mergeConfig: OS,
  create: PS
} = ze, Ls = ze.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function Wf() {
  const e = "csrftoken=", i = decodeURIComponent(document.cookie).split(";");
  for (let l of i)
    if (l = l.trim(), l.indexOf(e) === 0)
      return l.substring(e.length);
  return "";
}
Ls.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
Ls.interceptors.response.use(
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
function Yf(e, n = {}) {
  const i = pl(e), l = He(null), u = He(null), h = He(!0), m = Ls.get(i, {
    headers: n
  }).then((b) => (u.value = b.data, h.value = !1, { loading: h, backendError: l, responseData: u })).catch((b) => (l.value = b, h.value = !1, { loading: h, backendError: l, responseData: u }));
  return {
    loading: h,
    backendError: l,
    responseData: u,
    then: (b, _) => m.then(b, _)
  };
}
function Kf(e, n, i = {}) {
  const l = pl(e), u = He(null), h = He(null), m = He(!0), b = Ls.post(l, pl(n), {
    headers: i
  }).then((_) => (h.value = _.data, m.value = !1, { loading: m, backendError: u, responseData: h })).catch((_) => (u.value = _, m.value = !1, { loading: m, backendError: u, responseData: h }));
  return {
    loading: m,
    backendError: u,
    responseData: h,
    then: (_, E) => b.then(_, E)
  };
}
const _o = {
  async wspost(e, n, i = {}) {
    const l = {
      Authorization: "Bearer " + window.service_token
    }, { loading: u, backendError: h, responseData: m } = await Kf(
      window.service_url + e,
      n,
      { ...l, ...i }
    );
    if (h.value)
      throw new Error(h.value);
    return { loading: u, responseData: m };
  },
  async wsget(e, n = {}) {
    const i = {
      Authorization: "Bearer " + window.service_token
    }, { loading: l, backendError: u, responseData: h } = await Yf(
      window.service_url + e,
      { ...i, ...n }
    );
    if (u.value)
      throw new Error(u.value);
    return { loading: l, responseData: h };
  },
  async post(e, n, i = {}) {
    const l = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": Wf(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: u, backendError: h, responseData: m } = await Kf(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      n,
      { ...l, ...i }
    );
    if (h.value)
      throw new Error(h.value);
    return { loading: u, responseData: m };
  },
  async get(e, n = {}) {
    const i = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": Wf(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: l, backendError: u, responseData: h } = await Yf(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      { ...i, ...n }
    );
    if (u.value)
      throw new Error(u.value);
    return { loading: l, responseData: h };
  }
}, Qa = (e) => e && typeof e == "object" && !Array.isArray(e), _l = (e, ...n) => {
  if (!n.length) return e;
  const i = n.shift();
  if (Qa(e) && Qa(i))
    for (const l in i)
      Qa(i[l]) ? (e[l] || Object.assign(e, { [l]: {} }), _l(e[l], i[l])) : Object.assign(e, { [l]: i[l] });
  return _l(e, ...n);
}, M_ = _l(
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
const Es = typeof window < "u", Sr = (e, n = !1) => n ? Symbol.for(e) : Symbol(e), T_ = (e, n, i) => R_({ l: e, k: n, s: i }), R_ = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), Ve = (e) => typeof e == "number" && isFinite(e), Ap = (e) => Vl(e) === "[object Date]", Ss = (e) => Vl(e) === "[object RegExp]", Hl = (e) => Le(e) && Object.keys(e).length === 0, We = Object.assign, O_ = Object.create, be = (e = null) => O_(e);
let Xf;
const Ds = () => Xf || (Xf = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : be()), P_ = Object.prototype.hasOwnProperty;
function Vn(e, n) {
  return P_.call(e, n);
}
function qe(e, n) {
  const i = e[n];
  return Vn(e, n) ? i : void 0;
}
function Mp(e) {
  return Vn(Object.prototype, e);
}
const Ne = Array.isArray, xe = (e) => typeof e == "function", Lt = (e) => typeof e == "string", Pe = (e) => typeof e == "boolean", ce = (e) => e !== null && typeof e == "object", N_ = (e) => ce(e) && xe(e.then) && xe(e.catch), Tp = Object.prototype.toString, Vl = (e) => Tp.call(e), Le = (e) => Vl(e) === "[object Object]", Rp = (e) => e == null ? "" : Ne(e) || Le(e) && e.toString === Tp ? JSON.stringify(e, null, 2) : String(e);
function Wl(e, n = "") {
  return e.reduce((i, l, u) => u === 0 ? i + l : i + n + l, "");
}
function I_(e, n) {
  typeof console < "u" && (console.warn("[intlify] " + e), n && console.warn(n.stack));
}
function Fs(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function L_(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Op = /^javascript:/i, D_ = /^data:/i, F_ = /^(?:href|xlink:href|src|data|action|formaction)$/i, $_ = /^use$/i, U_ = /^(?:href|xlink:href)$/i, Pp = /&#(?:x([0-9a-f]+)|(\d+));?/gi, z_ = /&(?:Tab|NewLine);/g, B_ = /&colon;?/gi, j_ = /[\u0000-\u0020\u007f-\u009f]/g, q_ = /^on\w/i, H_ = /^srcdoc$/i, V_ = /^(?:base|animate|set|script|plaintext)$/i, W_ = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, Za = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, tl = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, is = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function Np(e, n, i) {
  const l = n || i;
  if (!l)
    return e;
  const u = Number.parseInt(l, n ? 16 : 10);
  return u <= 127 ? String.fromCharCode(u) : e;
}
function Ip(e) {
  return e.replace(Pp, Np).replace(z_, "").replace(B_, ":").replace(j_, "");
}
function Y_(e) {
  return Op.test(Ip(e));
}
function K_(e) {
  const n = /url\s*\(/gi;
  let i = "", l = 0, u;
  for (; (u = n.exec(e)) !== null; ) {
    const h = u.index, m = n.lastIndex - 1;
    let b = m + 1, _ = 1, E = null;
    for (; b < e.length; b++) {
      const I = e[b];
      if (E) {
        I === E && (E = null);
        continue;
      }
      if (I === '"' || I === "'")
        E = I;
      else if (I === "(")
        _++;
      else if (I === ")" && (_--, _ === 0))
        break;
    }
    if (_ !== 0)
      break;
    const M = e.slice(m + 1, b).trim(), k = M.startsWith('"') && M.endsWith('"') || M.startsWith("'") && M.endsWith("'") ? M.slice(1, -1).trim() : M;
    i += e.slice(l, h), i += Y_(k) ? "url(about:blank)" : e.slice(h, b + 1), l = b + 1;
  }
  return i + e.slice(l);
}
function Lp(e, n, i = "") {
  if (F_.test(e)) {
    const u = Ip(n);
    if (Op.test(u) || D_.test(u) && U_.test(e) && $_.test(i))
      return "about:blank";
  }
  const l = e.toLowerCase() === "style" ? K_(n) : n;
  return L_(l);
}
function Hr(e) {
  return e.replace(/</g, "&lt;");
}
function X_(e, n, i, l, u) {
  let h = n;
  if (q_.test(n) ? (u.eventHandler = !0, h = `&#111;n${n.slice(2)}`) : H_.test(n) && (u.srcdoc = !0, h = `&#115;${n.slice(1)}`), i === void 0)
    return h;
  const m = l || "";
  return `${h}=${m}${Lp(n, i, e)}${m}`;
}
const tr = 0, Gf = 1, Jf = 2, G_ = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, J_ = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, Q_ = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, Z_ = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, tv = /^(?:foreignobject|desc|title)$/, ev = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, Dp = /^(?:mi|mo|mn|ms|mtext)$/, nv = /^(?:text\/html|application\/xhtml\+xml)$/i;
function vl(e) {
  return e.replace(/[A-Z]+/g, (n) => n.toLowerCase());
}
function rv(e, n) {
  return !!e && e.namespace !== tr && (!e.integration || Dp.test(e.name) && (n === "mglyph" || n === "malignmark")) && !(e.name === "annotation-xml" && n === "svg");
}
function ov(e, n) {
  return J_.test(e) || e === "font" && (n.has("color") || n.has("face") || n.has("size"));
}
function Yl(e, n, i) {
  let l = "";
  for (let u = e.length - 1; u >= n; u--) {
    const h = e[u];
    h.namespace === tr && h.name === "form" ? i[h.part] = Hr(i[h.part]) : l += `</${h.name}>`;
  }
  return e.length = n, l;
}
function Fp(e, n) {
  let i = e.length;
  for (; i > 0 && e[i - 1].namespace !== tr && !e[i - 1].integration; )
    i--;
  return Yl(e, i, n);
}
function iv(e, n, i, l, u, h) {
  const m = n.length + 1;
  let b = "";
  const _ = e[e.length - 1];
  if (rv(_, i)) {
    if (!ov(i, l)) {
      const E = _.namespace === Jf && i === "annotation-xml" ? Lp("encoding", l.get("encoding") || "").replace(Pp, Np) : "";
      if (E.includes("&")) {
        h.encoding = !0;
        return;
      }
      return u || e.push({
        name: i,
        namespace: _.namespace,
        integration: _.namespace === Gf ? tv.test(i) : Dp.test(i) || nv.test(E),
        part: m
      }), b;
    }
    b = Fp(e, n);
  }
  if (Q_.test(i))
    for (let E = e.length - 1; E >= 0; E--) {
      const M = e[E];
      if (M.namespace === tr ? Z_.test(M.name) : M.integration)
        break;
      if (M.namespace === tr && M.name === "p") {
        b += Yl(e, E, n);
        break;
      }
    }
  if (!ev.test(i))
    return i === "svg" || i === "math" ? u || e.push({
      name: i,
      namespace: i === "svg" ? Gf : Jf,
      integration: !1,
      part: m
    }) : G_.test(i) || e.push({ name: i, namespace: tr, integration: !1, part: m }), b;
}
function sv(e, n, i) {
  let l = "";
  (i === "p" || i === "br") && (l = Fp(e, n));
  let u = e.length - 1;
  for (; u >= 0 && e[u].namespace !== tr && e[u].name !== i; )
    u--;
  if (!(u >= 0 && e[u].namespace !== tr)) for (; u >= 0 && !(e[u].namespace === tr && e[u].name === i); )
    u--;
  return u < 0 ? i === "br" || i === "p" ? l : void 0 : (l += Yl(e, u + 1, n), e.length = u, l);
}
function $p(e, n, i) {
  Za.lastIndex = n;
  const l = Za.exec(e);
  if (!l)
    return;
  const [, u, h] = l;
  let m = l[0];
  const b = /* @__PURE__ */ new Map();
  let _;
  for (tl.lastIndex = Za.lastIndex; _ = tl.exec(e); ) {
    const [E, M, k, I, G, nt, U, Z] = _;
    if (k) {
      const $ = tl.lastIndex;
      return [
        u ? e.slice(n, $) : m + E,
        h,
        $,
        !u && M.endsWith("/"),
        b
      ];
    }
    if (G && !U)
      break;
    if (!u) {
      const $ = G ? nt : Z, D = vl(I);
      b.has(D) || b.set(D, $ || ""), m += M + X_(h, I, $, G, i);
    }
  }
  return [m, h, -1, !1, b];
}
function av(e, n, i) {
  for (let l = e.indexOf("</", n); l !== -1; l = e.indexOf("</", l + 2)) {
    const u = $p(e, l, {});
    if (u && u[1].toLowerCase() === i.toLowerCase())
      return u[2] === -1 ? -1 : l;
  }
  return -1;
}
function lv(e) {
  const n = {}, i = [], l = [];
  let u = 0, h;
  for (; (h = e.indexOf("<", u)) !== -1; ) {
    i.push(e.slice(u, h)), u = h + 1;
    const m = $p(e, h, n);
    if (m) {
      const [b, _, E, M, k] = m;
      if (E === -1) {
        n.unclosed = !0, i.push(Hr(e.slice(h))), u = e.length;
        break;
      }
      if (u = E, b[1] === "/") {
        const I = sv(l, i, vl(_));
        I === void 0 ? n.closed = !0 : (I && (n.closed = !0), i.push(I + b));
      } else if (V_.test(_))
        n.element = !0, i.push(Hr(b));
      else {
        let I = "", G = b, nt = M;
        if (W_.test(_)) {
          const Z = av(e, E, _);
          if (Z === -1) {
            n.unclosed = !0, i.push(Hr(b));
            continue;
          }
          I = Hr(e.slice(E, Z)), u = Z, M && (n.selfClosing = !0, G = b.replace(/\/+>$/, ">"), nt = !1);
        }
        const U = iv(l, i, vl(_), k, nt, n);
        U === void 0 ? (n.closed = !0, i.push(Hr(b) + I)) : i.push(U, G + I);
      }
      continue;
    }
    if (is.lastIndex = h, is.test(e)) {
      i.push(e.slice(h, is.lastIndex)), u = is.lastIndex;
      continue;
    }
    e.startsWith("<!--", h) && (n.unclosed = !0), i.push("&lt;");
  }
  i.push(e.slice(u));
  for (let m = l.length - 1; m >= 0; m--) {
    const b = l[m];
    n.closed = !0, b.namespace === tr && b.name === "form" ? i[b.part] = Hr(i[b.part]) : i.push(`</${b.name}>`);
  }
  return i.join("");
}
const Qf = (e) => !ce(e) || Ne(e);
function gs(e, n) {
  if (Qf(e) || Qf(n) || n === Object.prototype)
    throw new Error("Invalid value");
  const i = [{ src: e, des: n }];
  for (; i.length; ) {
    const { src: l, des: u } = i.pop();
    Object.keys(l).forEach((h) => {
      if (h === "__proto__")
        return;
      const m = l[h];
      if (Ne(m)) {
        const b = [];
        b.length = m.length, u[h] = b, i.push({ src: m, des: b });
      } else ce(m) ? ((!ce(u[h]) || Ne(u[h])) && (u[h] = be()), i.push({ src: m, des: u[h] })) : u[h] = m;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function cv(e, n, i) {
  return { line: e, column: n, offset: i };
}
function wl(e, n, i) {
  return { start: e, end: n };
}
const ge = {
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
}, uv = 17;
function $s(e, n, i = {}) {
  const { domain: l, messages: u, args: h } = i, m = e, b = new SyntaxError(String(m));
  return b.code = e, n && (b.location = n), b.domain = l, b;
}
function fv(e) {
  throw e;
}
const ir = " ", dv = "\r", bn = `
`, pv = "\u2028", hv = "\u2029";
function mv(e) {
  const n = e;
  let i = 0, l = 1, u = 1, h = 0;
  const m = (H) => n[H] === dv && n[H + 1] === bn, b = (H) => n[H] === bn, _ = (H) => n[H] === hv, E = (H) => n[H] === pv, M = (H) => m(H) || b(H) || _(H) || E(H), k = () => i, I = () => l, G = () => u, nt = () => h, U = (H) => m(H) || _(H) || E(H) ? bn : n[H], Z = () => U(i), $ = () => U(i + h);
  function D() {
    return h = 0, M(i) && (l++, u = 0), m(i) && i++, i++, u++, n[i];
  }
  function J() {
    return m(i + h) && h++, h++, n[i + h];
  }
  function F() {
    i = 0, l = 1, u = 1, h = 0;
  }
  function it(H = 0) {
    h = H;
  }
  function et() {
    const H = i + h;
    for (; H !== i; )
      D();
    h = 0;
  }
  return {
    index: k,
    line: I,
    column: G,
    peekOffset: nt,
    charAt: U,
    currentChar: Z,
    currentPeek: $,
    next: D,
    peek: J,
    reset: F,
    resetPeek: it,
    skipToPeek: et
  };
}
const sr = void 0, Zf = "	", td = "'", gv = "tokenizer";
function bv(e, n = {}) {
  const i = n.location !== !1, l = mv(e), u = () => l.index(), h = () => cv(l.line(), l.column(), l.index()), m = h(), b = u(), _ = {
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
  }, E = () => _, { onError: M } = n;
  function k(P, z, ct, ...Ot) {
    const Ht = E();
    if (z.column += ct, z.offset += ct, M) {
      const zt = i ? wl(Ht.startLoc, z) : null, re = $s(P, zt, {
        domain: gv,
        args: Ot
      });
      M(re);
    }
  }
  function I(P, z, ct) {
    P.endLoc = h(), P.currentType = z;
    const Ot = { type: z };
    return i && (Ot.loc = wl(P.startLoc, P.endLoc)), ct != null && (Ot.value = ct), Ot;
  }
  const G = (P) => I(
    P,
    13
    /* TokenTypes.EOF */
  );
  function nt(P, z) {
    return P.currentChar() === z ? (P.next(), z) : (k(ge.EXPECTED_TOKEN, h(), 0, z), "");
  }
  function U(P) {
    let z = "";
    for (; P.currentPeek() === ir || P.currentPeek() === bn; )
      z += P.currentPeek(), P.peek();
    return z;
  }
  function Z(P) {
    const z = U(P);
    return P.skipToPeek(), z;
  }
  function $(P) {
    if (P === sr)
      return !1;
    const z = P.charCodeAt(0);
    return z >= 97 && z <= 122 || // a-z
    z >= 65 && z <= 90 || // A-Z
    z === 95;
  }
  function D(P) {
    if (P === sr)
      return !1;
    const z = P.charCodeAt(0);
    return z >= 48 && z <= 57;
  }
  function J(P, z) {
    const { currentType: ct } = z;
    if (ct !== 2)
      return !1;
    U(P);
    const Ot = $(P.currentPeek());
    return P.resetPeek(), Ot;
  }
  function F(P, z) {
    const { currentType: ct } = z;
    if (ct !== 2)
      return !1;
    U(P);
    const Ot = P.currentPeek() === "-" ? P.peek() : P.currentPeek(), Ht = D(Ot);
    return P.resetPeek(), Ht;
  }
  function it(P, z) {
    const { currentType: ct } = z;
    if (ct !== 2)
      return !1;
    U(P);
    const Ot = P.currentPeek() === td;
    return P.resetPeek(), Ot;
  }
  function et(P, z) {
    const { currentType: ct } = z;
    if (ct !== 7)
      return !1;
    U(P);
    const Ot = P.currentPeek() === ".";
    return P.resetPeek(), Ot;
  }
  function H(P, z) {
    const { currentType: ct } = z;
    if (ct !== 8)
      return !1;
    U(P);
    const Ot = $(P.currentPeek());
    return P.resetPeek(), Ot;
  }
  function V(P, z) {
    const { currentType: ct } = z;
    if (!(ct === 7 || ct === 11))
      return !1;
    U(P);
    const Ot = P.currentPeek() === ":";
    return P.resetPeek(), Ot;
  }
  function dt(P, z) {
    const { currentType: ct } = z;
    if (ct !== 9)
      return !1;
    const Ht = (() => {
      for (; P.currentPeek() === bn; )
        P.peek();
      const zt = P.currentPeek();
      return zt === "{" ? $(P.peek()) : zt === "@" || zt === "|" || zt === ":" || zt === "." || zt === ir || !zt ? !1 : st(P, !1);
    })();
    return P.resetPeek(), Ht;
  }
  function lt(P) {
    U(P);
    const z = P.currentPeek() === "|";
    return P.resetPeek(), z;
  }
  function st(P, z = !0) {
    let ct = !1, Ot = P.currentPeek();
    for (; Ot === ir || Ot === bn; )
      ct = !0, P.peek(), Ot = P.currentPeek();
    let Ht = !0;
    return Ot === "{" || Ot === "@" || !Ot ? Ht = ct : Ot === "|" && (Ht = !ct), z && P.resetPeek(), Ht;
  }
  function ht(P, z) {
    const ct = P.currentChar();
    return ct === sr ? sr : z(ct) ? (P.next(), ct) : null;
  }
  function Mt(P) {
    const z = P.charCodeAt(0);
    return z >= 97 && z <= 122 || // a-z
    z >= 65 && z <= 90 || // A-Z
    z >= 48 && z <= 57 || // 0-9
    z === 95 || // _
    z === 36;
  }
  function Ct(P) {
    return ht(P, Mt);
  }
  function It(P) {
    const z = P.charCodeAt(0);
    return z >= 97 && z <= 122 || // a-z
    z >= 65 && z <= 90 || // A-Z
    z >= 48 && z <= 57 || // 0-9
    z === 95 || // _
    z === 36 || // $
    z === 45;
  }
  function Dt(P) {
    return ht(P, It);
  }
  function ue(P) {
    const z = P.charCodeAt(0);
    return z >= 48 && z <= 57;
  }
  function Se(P) {
    return ht(P, ue);
  }
  function oe(P) {
    const z = P.charCodeAt(0);
    return z >= 48 && z <= 57 || // 0-9
    z >= 65 && z <= 70 || // A-F
    z >= 97 && z <= 102;
  }
  function Kt(P) {
    return ht(P, oe);
  }
  function te(P) {
    let z = "", ct = "";
    for (; z = Se(P); )
      ct += z;
    return ct;
  }
  function Be(P) {
    let z = "";
    for (; ; ) {
      const ct = P.currentChar();
      if (ct === "\\") {
        const Ot = P.peek();
        Ot === "{" || Ot === "}" || Ot === "@" || Ot === "|" || Ot === "\\" ? (z += ct + Ot, P.next(), P.next()) : (P.resetPeek(), z += ct, P.next());
      } else {
        if (ct === "{" || ct === "}" || ct === "@" || ct === "|" || !ct)
          break;
        if (ct === ir || ct === bn)
          if (st(P)) {
            let Ot = ct;
            do
              z += Ot, P.next(), Ot = P.currentChar();
            while (Ot === ir || Ot === bn);
          } else {
            if (lt(P))
              break;
            z += ct, P.next();
          }
        else
          z += ct, P.next();
      }
    }
    return z;
  }
  function Ut(P) {
    Z(P);
    let z = "", ct = "";
    for (; z = Dt(P); )
      ct += z;
    const Ot = P.currentChar();
    if (Ot && Ot !== "}" && Ot !== sr && Ot !== ir && Ot !== bn && Ot !== "　") {
      const Ht = Yt(P);
      return k(ge.INVALID_TOKEN_IN_PLACEHOLDER, h(), 0, ct + Ht), ct + Ht;
    }
    return P.currentChar() === sr && k(ge.UNTERMINATED_CLOSING_BRACE, h(), 0), ct;
  }
  function ne(P) {
    Z(P);
    let z = "";
    return P.currentChar() === "-" ? (P.next(), z += `-${te(P)}`) : z += te(P), P.currentChar() === sr && k(ge.UNTERMINATED_CLOSING_BRACE, h(), 0), z;
  }
  function qt(P) {
    return P !== td && P !== bn;
  }
  function ee(P) {
    Z(P), nt(P, "'");
    let z = "", ct = "";
    for (; z = ht(P, qt); )
      z === "\\" ? ct += Ee(P) : ct += z;
    const Ot = P.currentChar();
    return Ot === bn || Ot === sr ? (k(ge.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, h(), 0), Ot === bn && (P.next(), nt(P, "'")), ct) : (nt(P, "'"), ct);
  }
  function Ee(P) {
    const z = P.currentChar();
    switch (z) {
      case "\\":
      case "'":
        return P.next(), `\\${z}`;
      case "u":
        return Qt(P, z, 4);
      case "U":
        return Qt(P, z, 6);
      default:
        return k(ge.UNKNOWN_ESCAPE_SEQUENCE, h(), 0, z), "";
    }
  }
  function Qt(P, z, ct) {
    nt(P, z);
    let Ot = "";
    for (let Ht = 0; Ht < ct; Ht++) {
      const zt = Kt(P);
      if (!zt) {
        k(ge.INVALID_UNICODE_ESCAPE_SEQUENCE, h(), 0, `\\${z}${Ot}${P.currentChar()}`);
        break;
      }
      Ot += zt;
    }
    return `\\${z}${Ot}`;
  }
  function Zt(P) {
    return P !== "{" && P !== "}" && P !== ir && P !== bn;
  }
  function Yt(P) {
    Z(P);
    let z = "", ct = "";
    for (; z = ht(P, Zt); )
      ct += z;
    return ct;
  }
  function ye(P) {
    let z = "", ct = "";
    for (; z = Ct(P); )
      ct += z;
    return ct;
  }
  function $t(P) {
    return !(P === "{" || P === "@" || P === "|" || P === "(" || P === ")" || P === ir || P === Zf || P === bn);
  }
  function _e(P) {
    for (; P.currentChar() === Zf; )
      P.next();
    let z = "", ct;
    for (; (ct = P.currentChar()) && $t(ct); )
      z += ct, P.next();
    return z;
  }
  function cn(P) {
    Z(P);
    const z = nt(
      P,
      "|"
      /* TokenChars.Pipe */
    );
    return Z(P), z;
  }
  function $e(P, z) {
    let ct = null;
    switch (P.currentChar()) {
      case "{":
        return z.braceNest >= 1 && k(ge.NOT_ALLOW_NEST_PLACEHOLDER, h(), 0), P.next(), ct = I(
          z,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), Z(P), z.braceNest++, ct;
      case "}":
        return z.braceNest > 0 && z.currentType === 2 && k(ge.EMPTY_PLACEHOLDER, h(), 0), P.next(), ct = I(
          z,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), z.braceNest--, z.braceNest > 0 && Z(P), z.inLinked && z.braceNest === 0 && (z.inLinked = !1), ct;
      case "@":
        return z.braceNest > 0 && k(ge.UNTERMINATED_CLOSING_BRACE, h(), 0), ct = Ge(P, z) || G(z), z.braceNest = 0, ct;
      default: {
        let Ht = !0, zt = !0, re = !0;
        if (lt(P))
          return z.braceNest > 0 && k(ge.UNTERMINATED_CLOSING_BRACE, h(), 0), ct = I(z, 1, cn(P)), z.braceNest = 0, z.inLinked = !1, ct;
        if (z.braceNest > 0 && (z.currentType === 4 || z.currentType === 5 || z.currentType === 6))
          return k(ge.UNTERMINATED_CLOSING_BRACE, h(), 0), z.braceNest = 0, Je(P, z);
        if (Ht = J(P, z))
          return ct = I(z, 4, Ut(P)), Z(P), ct;
        if (zt = F(P, z))
          return ct = I(z, 5, ne(P)), Z(P), ct;
        if (re = it(P, z))
          return ct = I(z, 6, ee(P)), Z(P), ct;
        if (!Ht && !zt && !re)
          return ct = I(z, 12, Yt(P)), k(ge.INVALID_TOKEN_IN_PLACEHOLDER, h(), 0, ct.value), Z(P), ct;
        break;
      }
    }
    return ct;
  }
  function Ge(P, z) {
    const { currentType: ct } = z;
    let Ot = null;
    const Ht = P.currentChar();
    switch ((ct === 7 || ct === 8 || ct === 11 || ct === 9) && (Ht === bn || Ht === ir) && k(ge.INVALID_LINKED_FORMAT, h(), 0), Ht) {
      case "@":
        return P.next(), Ot = I(
          z,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), z.inLinked = !0, Ot;
      case ".":
        return Z(P), P.next(), I(
          z,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return Z(P), P.next(), I(
          z,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return lt(P) ? (Ot = I(z, 1, cn(P)), z.braceNest = 0, z.inLinked = !1, Ot) : et(P, z) || V(P, z) ? (Z(P), Ge(P, z)) : H(P, z) ? (Z(P), I(z, 11, ye(P))) : dt(P, z) ? (Z(P), Ht === "{" ? $e(P, z) || Ot : I(z, 10, _e(P))) : (ct === 7 && k(ge.INVALID_LINKED_FORMAT, h(), 0), z.braceNest = 0, z.inLinked = !1, Je(P, z));
    }
  }
  function Je(P, z) {
    let ct = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (z.braceNest > 0)
      return $e(P, z) || G(z);
    if (z.inLinked)
      return Ge(P, z) || G(z);
    switch (P.currentChar()) {
      case "{":
        return $e(P, z) || G(z);
      case "}":
        return k(ge.UNBALANCED_CLOSING_BRACE, h(), 0), P.next(), I(
          z,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Ge(P, z) || G(z);
      default: {
        if (lt(P))
          return ct = I(z, 1, cn(P)), z.braceNest = 0, z.inLinked = !1, ct;
        if (st(P))
          return I(z, 0, Be(P));
        break;
      }
    }
    return ct;
  }
  function Me() {
    const { currentType: P, offset: z, startLoc: ct, endLoc: Ot } = _;
    return _.lastType = P, _.lastOffset = z, _.lastStartLoc = ct, _.lastEndLoc = Ot, _.offset = u(), _.startLoc = h(), l.currentChar() === sr ? I(
      _,
      13
      /* TokenTypes.EOF */
    ) : Je(l, _);
  }
  return {
    nextToken: Me,
    currentOffset: u,
    currentPosition: h,
    context: E
  };
}
const yv = "parser", _v = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, vv = /\\([\\@{}|])/g;
function wv(e, n) {
  return n;
}
function Ev(e, n, i) {
  switch (e) {
    case "\\\\":
      return "\\";
    // eslint-disable-next-line no-useless-escape
    case "\\'":
      return "'";
    default: {
      const l = parseInt(n || i, 16);
      return l <= 55295 || l >= 57344 ? String.fromCodePoint(l) : "�";
    }
  }
}
function Sv(e = {}) {
  const n = e.location !== !1, { onError: i } = e;
  function l($, D, J, F, ...it) {
    const et = $.currentPosition();
    if (et.offset += F, et.column += F, i) {
      const H = n ? wl(J, et) : null, V = $s(D, H, {
        domain: yv,
        args: it
      });
      i(V);
    }
  }
  function u($, D, J) {
    const F = { type: $ };
    return n && (F.start = D, F.end = D, F.loc = { start: J, end: J }), F;
  }
  function h($, D, J, F) {
    n && ($.end = D, $.loc && ($.loc.end = J));
  }
  function m($, D) {
    const J = $.context(), F = u(3, J.offset, J.startLoc);
    return F.value = D.replace(vv, wv), h(F, $.currentOffset(), $.currentPosition()), F;
  }
  function b($, D) {
    const J = $.context(), { lastOffset: F, lastStartLoc: it } = J, et = u(5, F, it);
    return et.index = parseInt(D, 10), $.nextToken(), h(et, $.currentOffset(), $.currentPosition()), et;
  }
  function _($, D) {
    const J = $.context(), { lastOffset: F, lastStartLoc: it } = J, et = u(4, F, it);
    return et.key = D, $.nextToken(), h(et, $.currentOffset(), $.currentPosition()), et;
  }
  function E($, D) {
    const J = $.context(), { lastOffset: F, lastStartLoc: it } = J, et = u(9, F, it);
    return et.value = D.replace(_v, Ev), $.nextToken(), h(et, $.currentOffset(), $.currentPosition()), et;
  }
  function M($) {
    const D = $.nextToken(), J = $.context(), { lastOffset: F, lastStartLoc: it } = J, et = u(8, F, it);
    return D.type !== 11 ? (l($, ge.UNEXPECTED_EMPTY_LINKED_MODIFIER, J.lastStartLoc, 0), et.value = "", h(et, F, it), {
      nextConsumeToken: D,
      node: et
    }) : (D.value == null && l($, ge.UNEXPECTED_LEXICAL_ANALYSIS, J.lastStartLoc, 0, Qn(D)), et.value = D.value || "", h(et, $.currentOffset(), $.currentPosition()), {
      node: et
    });
  }
  function k($, D) {
    const J = $.context(), F = u(7, J.offset, J.startLoc);
    return F.value = D, h(F, $.currentOffset(), $.currentPosition()), F;
  }
  function I($) {
    const D = $.context(), J = u(6, D.offset, D.startLoc);
    let F = $.nextToken();
    if (F.type === 8) {
      const it = M($);
      J.modifier = it.node, F = it.nextConsumeToken || $.nextToken();
    }
    switch (F.type !== 9 && l($, ge.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Qn(F)), F = $.nextToken(), F.type === 2 && (F = $.nextToken()), F.type) {
      case 10:
        F.value == null && l($, ge.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Qn(F)), J.key = k($, F.value || "");
        break;
      case 4:
        F.value == null && l($, ge.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Qn(F)), J.key = _($, F.value || "");
        break;
      case 5:
        F.value == null && l($, ge.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Qn(F)), J.key = b($, F.value || "");
        break;
      case 6:
        F.value == null && l($, ge.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Qn(F)), J.key = E($, F.value || "");
        break;
      default: {
        l($, ge.UNEXPECTED_EMPTY_LINKED_KEY, D.lastStartLoc, 0);
        const it = $.context(), et = u(7, it.offset, it.startLoc);
        return et.value = "", h(et, it.offset, it.startLoc), J.key = et, h(J, it.offset, it.startLoc), {
          nextConsumeToken: F,
          node: J
        };
      }
    }
    return h(J, $.currentOffset(), $.currentPosition()), {
      node: J
    };
  }
  function G($) {
    const D = $.context(), J = D.currentType === 1 ? $.currentOffset() : D.offset, F = D.currentType === 1 ? D.endLoc : D.startLoc, it = u(2, J, F);
    it.items = [];
    let et = null;
    do {
      const dt = et || $.nextToken();
      switch (et = null, dt.type) {
        case 0:
          dt.value == null && l($, ge.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Qn(dt)), it.items.push(m($, dt.value || ""));
          break;
        case 5:
          dt.value == null && l($, ge.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Qn(dt)), it.items.push(b($, dt.value || ""));
          break;
        case 4:
          dt.value == null && l($, ge.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Qn(dt)), it.items.push(_($, dt.value || ""));
          break;
        case 6:
          dt.value == null && l($, ge.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Qn(dt)), it.items.push(E($, dt.value || ""));
          break;
        case 7: {
          const lt = I($);
          it.items.push(lt.node), et = lt.nextConsumeToken || null;
          break;
        }
      }
    } while (D.currentType !== 13 && D.currentType !== 1);
    const H = D.currentType === 1 ? D.lastOffset : $.currentOffset(), V = D.currentType === 1 ? D.lastEndLoc : $.currentPosition();
    return h(it, H, V), it;
  }
  function nt($, D, J, F) {
    const it = $.context();
    let et = F.items.length === 0;
    const H = u(1, D, J);
    H.cases = [], H.cases.push(F);
    do {
      const V = G($);
      et || (et = V.items.length === 0), H.cases.push(V);
    } while (it.currentType !== 13);
    return et && l($, ge.MUST_HAVE_MESSAGES_IN_PLURAL, J, 0), h(H, $.currentOffset(), $.currentPosition()), H;
  }
  function U($) {
    const D = $.context(), { offset: J, startLoc: F } = D, it = G($);
    return D.currentType === 13 ? it : nt($, J, F, it);
  }
  function Z($) {
    const D = bv($, We({}, e)), J = D.context(), F = u(0, J.offset, J.startLoc);
    return n && F.loc && (F.loc.source = $), F.body = U(D), e.onCacheKey && (F.cacheKey = e.onCacheKey($)), J.currentType !== 13 && l(D, ge.UNEXPECTED_LEXICAL_ANALYSIS, J.lastStartLoc, 0, $[J.offset] || ""), h(F, D.currentOffset(), D.currentPosition()), F;
  }
  return { parse: Z };
}
function Qn(e) {
  if (e.type === 13)
    return "EOF";
  const n = (e.value || "").replace(/\r?\n/gu, "\\n");
  return n.length > 10 ? n.slice(0, 9) + "…" : n;
}
function kv(e, n = {}) {
  const i = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => i, helper: (h) => (i.helpers.add(h), h) };
}
function ed(e, n) {
  for (let i = 0; i < e.length; i++)
    Kl(e[i], n);
}
function Kl(e, n) {
  switch (e.type) {
    case 1:
      ed(e.cases, n), n.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      ed(e.items, n);
      break;
    case 6: {
      Kl(e.key, n), n.helper(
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
function xv(e, n = {}) {
  const i = kv(e);
  i.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && Kl(e.body, i);
  const l = i.context();
  e.helpers = Array.from(l.helpers);
}
function Cv(e) {
  const n = e.body;
  return n.type === 2 ? nd(n) : n.cases.forEach((i) => nd(i)), e;
}
function nd(e) {
  if (e.items.length === 1) {
    const n = e.items[0];
    (n.type === 3 || n.type === 9) && (e.static = n.value, delete n.value);
  } else {
    const n = [];
    for (let i = 0; i < e.items.length; i++) {
      const l = e.items[i];
      if (!(l.type === 3 || l.type === 9) || l.value == null)
        break;
      n.push(l.value);
    }
    if (n.length === e.items.length) {
      e.static = Wl(n);
      for (let i = 0; i < e.items.length; i++) {
        const l = e.items[i];
        (l.type === 3 || l.type === 9) && delete l.value;
      }
    }
  }
}
function vo(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const n = e;
      vo(n.body), n.b = n.body, delete n.body;
      break;
    }
    case 1: {
      const n = e, i = n.cases;
      for (let l = 0; l < i.length; l++)
        vo(i[l]);
      n.c = i, delete n.cases;
      break;
    }
    case 2: {
      const n = e, i = n.items;
      for (let l = 0; l < i.length; l++)
        vo(i[l]);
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
      vo(n.key), n.k = n.key, delete n.key, n.modifier && (vo(n.modifier), n.m = n.modifier, delete n.modifier);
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
function Av(e, n) {
  const { filename: i, breakLineCode: l, needIndent: u } = n, h = n.location !== !1, m = {
    filename: i,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: l,
    needIndent: u,
    indentLevel: 0
  };
  h && e.loc && (m.source = e.loc.source);
  const b = () => m;
  function _(U, Z) {
    m.code += U;
  }
  function E(U, Z = !0) {
    const $ = Z ? l : "";
    _(u ? $ + "  ".repeat(U) : $);
  }
  function M(U = !0) {
    const Z = ++m.indentLevel;
    U && E(Z);
  }
  function k(U = !0) {
    const Z = --m.indentLevel;
    U && E(Z);
  }
  function I() {
    E(m.indentLevel);
  }
  return {
    context: b,
    push: _,
    indent: M,
    deindent: k,
    newline: I,
    helper: (U) => `_${U}`,
    needIndent: () => m.needIndent
  };
}
function Mv(e, n) {
  const { helper: i } = e;
  e.push(`${i(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), ko(e, n.key), n.modifier ? (e.push(", "), ko(e, n.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function Tv(e, n) {
  const { helper: i, needIndent: l } = e;
  e.push(`${i(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(l());
  const u = n.items.length;
  for (let h = 0; h < u && (ko(e, n.items[h]), h !== u - 1); h++)
    e.push(", ");
  e.deindent(l()), e.push("])");
}
function Rv(e, n) {
  const { helper: i, needIndent: l } = e;
  if (n.cases.length > 1) {
    e.push(`${i(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(l());
    const u = n.cases.length;
    for (let h = 0; h < u && (ko(e, n.cases[h]), h !== u - 1); h++)
      e.push(", ");
    e.deindent(l()), e.push("])");
  }
}
function Ov(e, n) {
  n.body ? ko(e, n.body) : e.push("null");
}
function ko(e, n) {
  const { helper: i } = e;
  switch (n.type) {
    case 0:
      Ov(e, n);
      break;
    case 1:
      Rv(e, n);
      break;
    case 2:
      Tv(e, n);
      break;
    case 6:
      Mv(e, n);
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
const Pv = (e, n = {}) => {
  const i = Lt(n.mode) ? n.mode : "normal", l = Lt(n.filename) ? n.filename : "message.intl";
  n.sourceMap;
  const u = n.breakLineCode != null ? n.breakLineCode : i === "arrow" ? ";" : `
`, h = n.needIndent ? n.needIndent : i !== "arrow", m = e.helpers || [], b = Av(e, {
    filename: l,
    breakLineCode: u,
    needIndent: h
  });
  b.push(i === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), b.indent(h), m.length > 0 && (b.push(`const { ${Wl(m.map((M) => `${M}: _${M}`), ", ")} } = ctx`), b.newline()), b.push("return "), ko(b, e), b.deindent(h), b.push("}"), delete e.helpers;
  const { code: _, map: E } = b.context();
  return {
    ast: e,
    code: _,
    map: E ? E.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function Nv(e, n = {}) {
  const i = We({}, n), l = !!i.jit, u = !!i.minify, h = i.optimize == null ? !0 : i.optimize, b = Sv(i).parse(e);
  return l ? (h && Cv(b), u && vo(b), { ast: b, code: "" }) : (xv(b, i), Pv(b, i));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function Iv() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Ds().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function Zr(e) {
  return ce(e) && Us(e) === 0 && (Vn(e, "b") || Vn(e, "body"));
}
const Up = ["b", "body"];
function zp(e) {
  return kr(e, Up);
}
const Bp = ["c", "cases"];
function Lv(e) {
  return kr(e, Bp, []);
}
const jp = ["s", "static"];
function qp(e) {
  return kr(e, jp);
}
const Hp = ["i", "items"];
function Dv(e) {
  return kr(e, Hp, []);
}
const Vp = ["t", "type"];
function Us(e) {
  return kr(e, Vp);
}
const Wp = ["v", "value"];
function ss(e, n) {
  const i = kr(e, Wp);
  if (i != null)
    return i;
  throw Qo(n);
}
const Yp = ["m", "modifier"];
function Fv(e) {
  return kr(e, Yp);
}
const Kp = ["k", "key"];
function $v(e) {
  const n = kr(e, Kp);
  if (n)
    return n;
  throw Qo(
    6
    /* NodeTypes.Linked */
  );
}
function kr(e, n, i) {
  for (let l = 0; l < n.length; l++) {
    const u = n[l];
    if (Vn(e, u) && e[u] != null)
      return e[u];
  }
  return i;
}
const Xp = [
  ...Up,
  ...Bp,
  ...jp,
  ...Hp,
  ...Kp,
  ...Yp,
  ...Wp,
  ...Vp,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function Qo(e) {
  return new Error(`unhandled node type: ${e}`);
}
function el(e) {
  return (i) => Uv(i, e);
}
function Uv(e, n) {
  const i = zp(n);
  if (i == null)
    throw Qo(
      0
      /* NodeTypes.Resource */
    );
  if (Us(i) === 1) {
    const h = Lv(i);
    return e.plural(h.reduce((m, b) => [
      ...m,
      rd(e, b)
    ], []));
  } else
    return rd(e, i);
}
function rd(e, n) {
  const i = qp(n);
  if (i != null)
    return e.type === "text" ? i : e.normalize([i]);
  {
    const l = Dv(n).reduce((u, h) => [...u, El(e, h)], []);
    return e.normalize(l);
  }
}
function El(e, n) {
  const i = Us(n);
  switch (i) {
    case 3:
      return ss(n, i);
    case 9:
      return ss(n, i);
    case 4: {
      const l = n;
      if (Vn(l, "k") && l.k)
        return e.interpolate(e.named(l.k));
      if (Vn(l, "key") && l.key)
        return e.interpolate(e.named(l.key));
      throw Qo(i);
    }
    case 5: {
      const l = n;
      if (Vn(l, "i") && Ve(l.i))
        return e.interpolate(e.list(l.i));
      if (Vn(l, "index") && Ve(l.index))
        return e.interpolate(e.list(l.index));
      throw Qo(i);
    }
    case 6: {
      const l = n, u = Fv(l), h = $v(l);
      return e.linked(El(e, h), u ? El(e, u) : void 0, e.type);
    }
    case 7:
      return ss(n, i);
    case 8:
      return ss(n, i);
    default:
      throw new Error(`unhandled node on format message part: ${i}`);
  }
}
const Gp = /* @__PURE__ */ Symbol("__staticMessage");
let od = be(), id = /* @__PURE__ */ new Map(), nl = /* @__PURE__ */ new Map(), sd = [], as = 0;
const zv = 1e4, Bv = 256;
function ad(e, n) {
  const i = zp(n);
  if (i != null && Us(i) !== 1) {
    const l = qp(i);
    Lt(l) && (e[Gp] = l);
  }
  return e;
}
function jv(e, n = {}) {
  let i = !1;
  const l = n.onError || fv;
  return n.onError = (u) => {
    i = !0, l(u);
  }, { ...Nv(e, n), detectError: i };
}
// @__NO_SIDE_EFFECTS__
function qv(e, n) {
  if (Lt(e)) {
    Pe(n.warnHtmlMessage) && n.warnHtmlMessage;
    const i = n.key === e, u = (i ? nl : id).get(e);
    if (u)
      return u;
    const { ast: h, detectError: m } = jv(e, {
      ...n,
      location: !1,
      jit: !0
    }), b = el(h);
    if (!m) {
      const _ = ad(b, h);
      if (!i)
        id.set(e, _);
      else if (e.length <= Bv) {
        const E = sd[as];
        E !== void 0 && nl.delete(E), nl.set(e, _), sd[as] = e, as = (as + 1) % zv;
      }
    }
    return b;
  } else {
    if (!Zr(e))
      return (() => e);
    const i = e.cacheKey;
    if (i) {
      const l = od[i];
      return l || (od[i] = ad(el(e), e));
    } else
      return el(e);
  }
}
let Zo = null;
function Hv(e) {
  Zo = e;
}
function Vv(e, n, i) {
  Zo && Zo.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: n,
    meta: i
  });
}
const Wv = /* @__PURE__ */ Yv("function:translate");
function Yv(e) {
  return (n) => Zo && Zo.emit(e, n);
}
const ar = {
  INVALID_ARGUMENT: uv,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, Kv = 24;
function lr(e) {
  return $s(e, null, void 0);
}
function Xl(e, n) {
  return n.locale != null ? cd(n.locale) : cd(e.locale);
}
const ld = /* @__PURE__ */ new WeakMap();
function cd(e) {
  if (Lt(e))
    return e;
  if (xe(e)) {
    const n = e.resolvedOnce ? ld.get(e) : void 0;
    if (n != null)
      return n;
    if (e.constructor.name === "Function") {
      const i = e();
      if (N_(i))
        throw lr(ar.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return e.resolvedOnce && ld.set(e, i), i;
    } else
      throw lr(ar.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw lr(ar.NOT_SUPPORT_LOCALE_TYPE);
}
function Xv(e, n, i) {
  return [.../* @__PURE__ */ new Set([
    i,
    ...Ne(n) ? n : ce(n) ? Object.keys(n).filter((l) => l !== "default") : Lt(n) ? [n] : [i]
  ])];
}
function Gv(e, n, i) {
  const l = Lt(i) ? i : ks, u = e;
  let h;
  ce(n) ? (u.__localeChainObjectCache || (u.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), h = u.__localeChainObjectCache.get(n), h || (h = /* @__PURE__ */ new Map(), u.__localeChainObjectCache.set(n, h))) : (u.__localeChainCache || (u.__localeChainCache = /* @__PURE__ */ new Map()), h = u.__localeChainCache.get(n), h || (h = /* @__PURE__ */ new Map(), u.__localeChainCache.set(n, h)));
  const m = h.get(l);
  if (m)
    return m;
  const b = [];
  let _ = [i];
  for (; Ne(_); )
    _ = ud(b, _, n);
  const E = Ne(n) || !Le(n) ? n : n.default ? n.default : null;
  return _ = Lt(E) ? [E] : E, Ne(_) && ud(b, _, !1), h.set(l, b), b;
}
function ud(e, n, i) {
  let l = !0;
  for (let u = 0; u < n.length && Pe(l); u++) {
    const h = n[u];
    Lt(h) && (l = Jv(e, n[u], i));
  }
  return l;
}
function Jv(e, n, i) {
  let l;
  const u = n.split("-");
  do {
    const h = u.join("-");
    l = Qv(e, h, i), u.splice(-1, 1);
  } while (u.length && l === !0);
  return l;
}
function Qv(e, n, i) {
  let l = !1;
  if (!e.includes(n) && (l = !0, n)) {
    l = n[n.length - 1] !== "!";
    const u = n.replace(/!/g, "");
    e.push(u), (Ne(i) || Le(i)) && i[u] && (l = i[u]);
  }
  return l;
}
const fd = /* @__PURE__ */ new Set(Xp), xr = [];
xr[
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
xr[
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
xr[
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
xr[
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
xr[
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
xr[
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
xr[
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
const Zv = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function t1(e) {
  return Zv.test(e);
}
function e1(e) {
  const n = e.charCodeAt(0), i = e.charCodeAt(e.length - 1);
  return n === i && (n === 34 || n === 39) ? e.slice(1, -1) : e;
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
function o1(e) {
  const n = [];
  let i = -1, l = 0, u = 0, h, m, b, _, E, M, k, I = 0;
  const G = [];
  G[
    0
    /* Actions.APPEND */
  ] = () => {
    m === void 0 ? m = b : m += b;
  }, G[
    1
    /* Actions.PUSH */
  ] = () => {
    m !== void 0 && (n.push(m), m = void 0);
  }, G[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    G[
      0
      /* Actions.APPEND */
    ](), u++;
  }, G[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (u > 0)
      u--, l = 4, G[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (u = 0, m === void 0 || (m = r1(m), m === !1))
        return !1;
      G[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function nt() {
    const U = e[i + 1];
    if (l === 5 && U === "'" || l === 6 && U === '"')
      return i++, b = "\\" + U, G[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; l !== null; ) {
    if (i++, h = e[i], h === "\\" && nt())
      continue;
    if (_ = n1(h), k = xr[l], E = k[_] || k.l || 8, E === 8)
      return;
    const U = l;
    if (l = E[0], l === 3 && U !== 3 && (I = i), E[1] !== void 0 && (M = G[E[1]], M)) {
      if (b = h, M() === !1)
        return;
      E[1] === 1 && U === 3 && (n[n.length - 1] = e.slice(I, i));
    }
    if (l === 7)
      return n;
  }
}
const rl = /* @__PURE__ */ new Map(), i1 = 1e4, s1 = 1e3, dd = [];
let ls = 0;
function a1(e, n) {
  return ce(e) ? qe(e, n) : null;
}
function l1(e, n) {
  if (!ce(e))
    return null;
  let i = rl.get(n);
  if (!i) {
    const _ = o1(n);
    if (_ && (i = { keys: _, ast: _.some((E) => fd.has(E)) }, n.length <= s1)) {
      const E = dd[ls];
      E !== void 0 && rl.delete(E), rl.set(n, i), dd[ls] = n, ls = (ls + 1) % i1;
    }
  }
  if (!i)
    return null;
  const { keys: l, ast: u } = i, h = l.length;
  let m = e, b = 0;
  for (; b < h; ) {
    const _ = l[b];
    if (u && fd.has(_) && Zr(m) || !ce(m))
      return null;
    const E = qe(m, _);
    if (E === void 0 || xe(m))
      return null;
    m = E, b++;
  }
  return m;
}
const c1 = "11.4.27", zs = -1, ks = "en-US", xs = "", pd = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function u1() {
  return {
    upper: (e, n) => n === "text" && Lt(e) ? e.toUpperCase() : n === "vnode" && ce(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, n) => n === "text" && Lt(e) ? e.toLowerCase() : n === "vnode" && ce(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, n) => n === "text" && Lt(e) ? pd(e) : n === "vnode" && ce(e) && "__v_isVNode" in e ? pd(e.children) : e
  };
}
let Jp;
function f1(e) {
  Jp = e;
}
let Qp;
function d1(e) {
  Qp = e;
}
let Zp;
function p1(e) {
  Zp = e;
}
let th = null;
const h1 = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  th = e;
}, m1 = /* @__NO_SIDE_EFFECTS__ */ () => th;
let eh = null;
const hd = (e) => {
  eh = e;
}, g1 = () => eh;
let md = 0;
function b1(e = {}) {
  const n = xe(e.onWarn) ? e.onWarn : I_, i = Lt(e.version) ? e.version : c1, l = Lt(e.locale) || xe(e.locale) ? e.locale : ks, u = xe(l) ? ks : l, h = Ne(e.fallbackLocale) || Le(e.fallbackLocale) || Lt(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : u, m = Le(e.messages) ? e.messages : ol(u), b = Le(e.datetimeFormats) ? e.datetimeFormats : ol(u), _ = Le(e.numberFormats) ? e.numberFormats : ol(u), E = We(be(), e.modifiers, u1()), M = e.pluralRules || be(), k = xe(e.missing) ? e.missing : null, I = Pe(e.missingWarn) || Ss(e.missingWarn) ? e.missingWarn : !0, G = Pe(e.fallbackWarn) || Ss(e.fallbackWarn) ? e.fallbackWarn : !0, nt = !!e.fallbackFormat, U = !!e.unresolving, Z = xe(e.postTranslation) ? e.postTranslation : null, $ = Le(e.processor) ? e.processor : null, D = Pe(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, J = !!e.escapeParameter, F = xe(e.messageCompiler) ? e.messageCompiler : Jp, it = xe(e.messageResolver) ? e.messageResolver : Qp || a1, et = xe(e.localeFallbacker) ? e.localeFallbacker : Zp || Xv, H = ce(e.fallbackContext) ? e.fallbackContext : void 0, V = e, dt = ce(V.__datetimeFormatters) ? V.__datetimeFormatters : /* @__PURE__ */ new Map(), lt = ce(V.__numberFormatters) ? V.__numberFormatters : /* @__PURE__ */ new Map(), st = ce(V.__meta) ? V.__meta : {};
  md++;
  const ht = {
    version: i,
    cid: md,
    locale: l,
    fallbackLocale: h,
    messages: m,
    modifiers: E,
    pluralRules: M,
    missing: k,
    missingWarn: I,
    fallbackWarn: G,
    fallbackFormat: nt,
    unresolving: U,
    postTranslation: Z,
    processor: $,
    warnHtmlMessage: D,
    escapeParameter: J,
    messageCompiler: F,
    messageResolver: it,
    localeFallbacker: et,
    fallbackContext: H,
    onWarn: n,
    __meta: st
  };
  return ht.datetimeFormats = b, ht.numberFormats = _, ht.__datetimeFormatters = dt, ht.__numberFormatters = lt, __INTLIFY_PROD_DEVTOOLS__ && Vv(ht, i, st), ht;
}
const ol = (e) => ({ [e]: be() });
function nh(e, n, i, l, u) {
  const { missing: h, onWarn: m } = e;
  if (h !== null) {
    const b = h(e, i, n, u);
    return Lt(b) ? b : n;
  } else
    return n;
}
function gd(e, n) {
  var l, u;
  const i = e;
  ce(n) ? (l = i.__localeChainObjectCache) == null || l.delete(n) : (u = i.__localeChainCache) == null || u.delete(n);
}
function cs(e, n, i) {
  gd(e, i), e.fallbackContext && gd(e.fallbackContext, i), e.localeFallbacker(e, i, n);
}
function y1(e, n) {
  return e === n ? !1 : e.split("-")[0] === n.split("-")[0];
}
function _1(e, n) {
  const i = n.indexOf(e);
  if (i === -1)
    return !1;
  for (let l = i + 1; l < n.length; l++)
    if (y1(e, n[l]))
      return !0;
  return !1;
}
function rh(e, n, i, l, u, h, m) {
  const { fallbackLocale: b, localeFallbacker: _, onWarn: E } = e, M = _(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    b,
    i
  );
  for (let k = 0; k < M.length; k++) {
    const I = M[k], G = qe(qe(l, I) || {}, n);
    if (Le(G) && Lt(I))
      return I;
    nh(e, n, I, u, m);
  }
  return null;
}
function oh(e, n, i) {
  let l = `${e}__${n}`;
  return Le(i) && !Hl(i) && (l = `${l}__${JSON.stringify(i)}`), l;
}
function ih(e, n, i) {
  for (const l in i) {
    const u = `${n}__${l}`;
    for (const h of e.keys())
      (h === u || h.startsWith(`${u}__`)) && e.delete(h);
  }
}
function sh(e, n, i, l) {
  const [, u, h, m] = e;
  let b = i;
  return Lt(u) ? n.key = u : Le(u) && Object.keys(u).forEach((_) => {
    l.includes(_) ? b[_] = u[_] : n[_] = u[_];
  }), Lt(h) ? n.locale = h : Le(h) && (b = h), Le(m) && (b = m), b;
}
function bd(e, ...n) {
  const { datetimeFormats: i, unresolving: l, onWarn: u } = e, { __datetimeFormatters: h } = e;
  if (!Lt(n[0]) && !Ap(n[0]) && !Ve(n[0]))
    return xs;
  const [m, b, _, E] = Sl(...n), M = Pe(_.missingWarn) ? _.missingWarn : e.missingWarn, k = Pe(_.fallbackWarn) ? _.fallbackWarn : e.fallbackWarn, I = !!_.part, G = Xl(e, _);
  if (!Lt(m) || m === "") {
    const D = new Intl.DateTimeFormat(G.replace(/!/g, ""), E);
    return I ? D.formatToParts(b) : D.format(b);
  }
  const nt = rh(e, m, G, i, M, k, "datetime format");
  if (!Lt(nt))
    return l ? zs : m;
  const U = i[nt][m], Z = oh(nt, m, E);
  let $ = h.get(Z);
  return $ || ($ = new Intl.DateTimeFormat(nt, We({}, U, E)), h.set(Z, $)), I ? $.formatToParts(b) : $.format(b);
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
function Sl(...e) {
  const [n] = e, i = be(), l = be();
  let u;
  if (Lt(n)) {
    const m = n.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!m)
      throw lr(ar.INVALID_ISO_DATE_ARGUMENT);
    const b = m[3] ? m[3].trim().startsWith("T") ? `${m[1].trim()}${m[3].trim()}` : `${m[1].trim()}T${m[3].trim()}` : m[1].trim();
    u = new Date(b);
    try {
      u.toISOString();
    } catch {
      throw lr(ar.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (Ap(n)) {
    if (isNaN(n.getTime()))
      throw lr(ar.INVALID_DATE_ARGUMENT);
    u = n;
  } else if (Ve(n))
    u = n;
  else
    throw lr(ar.INVALID_ARGUMENT);
  const h = sh(e, i, l, ah);
  return [i.key || "", u, i, h];
}
function yd(e, n, i) {
  ih(e.__datetimeFormatters, n, i);
}
function _d(e, ...n) {
  const { numberFormats: i, unresolving: l, onWarn: u } = e, { __numberFormatters: h } = e;
  if (!Ve(n[0]))
    return xs;
  const [m, b, _, E] = kl(...n), M = Pe(_.missingWarn) ? _.missingWarn : e.missingWarn, k = Pe(_.fallbackWarn) ? _.fallbackWarn : e.fallbackWarn, I = !!_.part, G = Xl(e, _);
  if (!Lt(m) || m === "") {
    const D = new Intl.NumberFormat(G.replace(/!/g, ""), E);
    return I ? D.formatToParts(b) : D.format(b);
  }
  const nt = rh(e, m, G, i, M, k, "number format");
  if (!Lt(nt))
    return l ? zs : m;
  const U = i[nt][m], Z = oh(nt, m, E);
  let $ = h.get(Z);
  return $ || ($ = new Intl.NumberFormat(nt, We({}, U, E)), h.set(Z, $)), I ? $.formatToParts(b) : $.format(b);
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
function kl(...e) {
  const [n] = e, i = be(), l = be();
  if (!Ve(n))
    throw lr(ar.INVALID_ARGUMENT);
  const u = n, h = sh(e, i, l, lh);
  return [i.key || "", u, i, h];
}
function vd(e, n, i) {
  ih(e.__numberFormatters, n, i);
}
const v1 = (e) => e, w1 = (e) => "", E1 = "text", S1 = (e) => e.length === 0 ? "" : Wl(e), k1 = Rp;
function il(e, n) {
  return e = Math.abs(e), n === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function x1(e) {
  var i, l;
  const n = Ve(e.pluralIndex) ? e.pluralIndex : -1;
  return Ve((i = e.named) == null ? void 0 : i.count) ? e.named.count : Ve((l = e.named) == null ? void 0 : l.n) ? e.named.n : n;
}
function C1(e) {
  const n = be();
  for (const i of Object.keys(e)) {
    const l = e[i];
    n[i] = Lt(l) ? Fs(l) : l;
  }
  return n;
}
function A1(e = {}) {
  var J, F, it;
  const n = e.locale, i = x1(e), l = Lt(n) && e.pluralRules && xe(qe(e.pluralRules, n)) ? e.pluralRules[n] : il, u = l === il ? void 0 : il, h = (et) => et[l(i, et.length, u)], m = e.list || [], b = (et) => m[et], _ = e.named || be(), E = Ve(e.pluralIndex), M = e.escapeNamed ? C1(_) : null, k = (et) => {
    let H;
    return M && et in M ? H = M[et] : (H = Mp(et) ? qe(_, et) : _[et], M && Lt(H) && (H = Fs(H))), E && !H && (et === "count" || et === "n") ? e.pluralIndex : H;
  };
  function I(et, H) {
    const V = xe(e.messages) ? e.messages(et, !!H) : ce(e.messages) ? e.messages[et] : !1;
    return V || (e.parent ? e.parent.message(et) : w1);
  }
  const G = (et) => e.modifiers ? qe(e.modifiers, et) : v1, nt = xe((J = e.processor) == null ? void 0 : J.normalize) ? e.processor.normalize : S1, U = xe((F = e.processor) == null ? void 0 : F.interpolate) ? e.processor.interpolate : k1, Z = Lt((it = e.processor) == null ? void 0 : it.type) ? e.processor.type : E1, D = {
    list: b,
    named: k,
    plural: h,
    linked: (et, ...H) => {
      const [V, dt] = H;
      let lt = "text", st = "";
      H.length === 1 ? ce(V) ? (st = V.modifier || st, lt = V.type || lt) : Lt(V) && (st = V || st) : H.length === 2 && (Lt(V) && (st = V || st), Lt(dt) && (lt = dt || lt));
      const ht = I(et, !0)(D), Mt = ht === "" || ht === void 0 ? et : ht, Ct = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        lt === "vnode" && Ne(Mt) && st ? Mt[0] : Mt
      );
      if (!st)
        return Ct;
      const It = G(st);
      return xe(It) ? It(Ct, lt) : Ct;
    },
    message: I,
    type: Z,
    interpolate: U,
    normalize: nt,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: We(be(), m, M || _, E ? { count: k("count"), n: k("n") } : {})
  };
  return D;
}
const wd = () => "", M1 = Object.freeze(be()), cr = (e) => xe(e), ti = (e) => Lt(e) || Zr(e) || cr(e);
function Ed(e, ...n) {
  const { fallbackFormat: i, postTranslation: l, unresolving: u, messageCompiler: h, fallbackLocale: m, messages: b } = e, [_, E] = Cl(...n), M = Pe(E.missingWarn) ? E.missingWarn : e.missingWarn, k = Pe(E.fallbackWarn) ? E.fallbackWarn : e.fallbackWarn, I = Pe(E.escapeParameter) ? E.escapeParameter : e.escapeParameter, G = !!E.resolvedMessage, nt = Lt(E.default) ? E.default : (Pe(E.default) ? E.default : i) ? h ? _ : () => _ : null, U = nt != null && (Lt(nt) || xe(nt)), Z = Xl(e, E);
  I && T1(E);
  let [$, D, J] = G ? [_, Z, qe(b, Z) || be()] : xl(e, _, Z, m, k, M), F = $, it = _;
  if (!G && !ti(F) && U && (F = nt, it = F), !G && (!ti(F) || !Lt(D)))
    return u ? zs : _;
  let et = !1;
  const H = () => {
    et = !0;
  }, V = cr(F) ? F : ch(e, _, D, F, it, H);
  if (et)
    return F;
  const dt = e.processor == null ? V[Gp] : void 0, lt = dt === void 0 ? A1(D1(e, D, J, E, I)) : void 0, st = P1(e, V, lt, dt);
  let ht = l ? l(st, _) : st;
  if (I && Lt(ht) && (ht = lv(ht)), __INTLIFY_PROD_DEVTOOLS__) {
    const Mt = {
      timestamp: Date.now(),
      key: Lt(_) ? _ : cr(F) ? F.key : "",
      locale: D || (cr(F) ? F.locale : ""),
      format: Lt(F) ? F : cr(F) ? F.source : "",
      message: ht
    };
    Mt.meta = We({}, e.__meta, /* @__PURE__ */ m1() || {}), Wv(Mt);
  }
  return ht;
}
function T1(e) {
  Ne(e.list) && (e.list = e.list.map((n) => Lt(n) ? Fs(n) : n));
}
function R1(e) {
  return Lt(e) ? e : Fs(Rp(e));
}
function O1(e, n) {
  return !n || xe(e == null ? void 0 : e.interpolate) ? e : We({}, e, {
    interpolate: R1
  });
}
function xl(e, n, i, l, u, h) {
  const { messages: m, onWarn: b, messageResolver: _, localeFallbacker: E } = e, M = E(e, l, i);
  let k = be(), I, G = null;
  const nt = "translate";
  for (let U = 0; U < M.length && (I = M[U], k = qe(m, I) || be(), (G = _(k, n)) === null && (G = qe(k, n)), !ti(G)); U++)
    if (!_1(I, M)) {
      const Z = nh(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        n,
        I,
        h,
        nt
      );
      Z !== n && (G = Z);
    }
  return [G, I, k];
}
function ch(e, n, i, l, u, h) {
  const { messageCompiler: m, warnHtmlMessage: b } = e;
  if (cr(l)) {
    const E = l;
    return E.locale = E.locale || i, E.key = E.key || n, E;
  }
  if (m == null) {
    const E = (() => l);
    return E.locale = i, E.key = n, E;
  }
  const _ = m(l, I1(e, i, u, l, b, h));
  return _.locale = i, _.key = n, _.source = l, _;
}
function P1(e, n, i, l) {
  return i ? n(i) : l;
}
function N1(e) {
  const n = Object.getPrototypeOf(e);
  return n === Object.prototype || n === null;
}
function Cl(...e) {
  const [n, i, l] = e;
  if (!Lt(n) && !Ve(n) && !cr(n) && !Zr(n))
    throw lr(ar.INVALID_ARGUMENT);
  const u = Ve(n) ? String(n) : (cr(n), n);
  if (i === void 0 && l === void 0)
    return [u, M1];
  const h = be();
  return Ve(i) ? h.plural = i : Lt(i) ? h.default = i : Le(i) && !(Hl(i) && N1(i)) ? h.named = i : Ne(i) && (h.list = i), Ve(l) ? h.plural = l : Lt(l) ? h.default = l : Le(l) && We(h, l), [u, h];
}
function I1(e, n, i, l, u, h) {
  return {
    locale: n,
    key: i,
    warnHtmlMessage: u,
    onError: (m) => {
      throw h && h(m), m;
    },
    onCacheKey: (m) => T_(n, i, m)
  };
}
function L1(e, n, i, l, u) {
  const { messages: h, messageResolver: m, localeFallbacker: b } = e, _ = b(e, l, i);
  for (let E = 0; E < _.length; E++) {
    const M = qe(h, _[E]);
    if (M == null)
      continue;
    let k = M === u ? null : m(M, n);
    if (k === null && (k = qe(M, n)), ti(k))
      return k;
  }
  return null;
}
function D1(e, n, i, l, u) {
  const { modifiers: h, pluralRules: m, messageResolver: b, fallbackLocale: _, fallbackContext: E } = e, M = Pe(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, k = Pe(l.missingWarn) ? l.missingWarn : e.missingWarn, G = {
    locale: n,
    modifiers: h,
    pluralRules: m,
    messages: (U, Z) => {
      let $ = b(i, U);
      if ($ == null && Z && E && L1(e, U, n, _, i) != null && ($ = xl(e, U, n, _, M, k)[0]), $ == null && (E || Z)) {
        const [D, , J] = xl(
          E || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          U,
          n,
          _,
          M,
          k
        );
        $ = D ?? b(J, U);
      }
      if (Lt($) || Zr($)) {
        let D = !1;
        const F = ch(e, U, n, $, U, () => {
          D = !0;
        });
        return D ? wd : F;
      } else return cr($) ? $ : wd;
    }
  }, nt = O1(e.processor, u);
  return nt && (G.processor = nt), l.list && (G.list = l.list), l.named && (G.named = l.named, u && (G.escapeNamed = !0)), Ve(l.plural) && (G.pluralIndex = l.plural), G;
}
Iv();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const F1 = "11.4.27";
function $1() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Ds().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const Pn = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: Kv,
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
function Fn(e, ...n) {
  return $s(e, null, void 0);
}
const Al = /* @__PURE__ */ Sr("__translateVNode"), Ml = /* @__PURE__ */ Sr("__datetimeParts"), Tl = /* @__PURE__ */ Sr("__numberParts"), U1 = Sr("__setPluralRules"), z1 = /* @__PURE__ */ Sr("__injectWithOption"), Eo = /* @__PURE__ */ Sr("__dispose");
let uh = null;
{
  const e = Ds().__VUE_INSTANCE_SETTERS__;
  Ne(e) && e.push((n) => {
    uh = n;
  });
}
function Vr(e) {
  return !!Mp(e);
}
function ei(e) {
  if (!ce(e) || Zr(e))
    return e;
  for (const n in e)
    if (Vn(e, n))
      if (!n.includes("."))
        ce(e[n]) && ei(e[n]);
      else {
        const i = n.split("."), l = i.length - 1;
        let u = e, h = !1;
        for (let b = 0; b < l; b++) {
          if (i[b] === "__proto__")
            throw new Error(`unsafe key: ${i[b]}`);
          if (i[b] in u || (u[i[b]] = be()), !ce(u[i[b]])) {
            h = !0;
            break;
          }
          if (Zr(u[i[b]]) && Xp.includes(i[b + 1])) {
            h = !0;
            break;
          }
          u = u[i[b]];
        }
        h || (u[i[l]] = e[n], delete e[n]);
        const m = u[i[l]];
        ce(m) && ei(m);
      }
  return e;
}
function fh(e, n) {
  const { messages: i, __i18n: l, messageResolver: u, flatJson: h } = n, m = Le(i) ? i : Ne(l) ? be() : { [e]: be() };
  if (Ne(l) && l.forEach((b) => {
    if ("locale" in b && "resource" in b) {
      const { locale: _, resource: E } = b;
      if (_) {
        if (Vr(_))
          return;
        m[_] = qe(m, _) || be(), gs(E, m[_]);
      } else
        gs(E, m);
    } else
      Lt(b) && gs(JSON.parse(b), m);
  }), u == null && h)
    for (const b in m)
      Vn(m, b) && ei(m[b]);
  return m;
}
function dh(e) {
  return e.type;
}
function B1(e, n, i) {
  let l = ce(n.messages) ? n.messages : be();
  "__i18nGlobal" in i && (l = fh(e.locale.value, {
    messages: l,
    __i18n: i.__i18nGlobal
  }));
  const u = Object.keys(l);
  u.length && u.forEach((h) => {
    e.mergeLocaleMessage(h, l[h]);
  });
  {
    if (ce(n.datetimeFormats)) {
      const h = Object.keys(n.datetimeFormats);
      h.length && h.forEach((m) => {
        e.mergeDateTimeFormat(m, n.datetimeFormats[m]);
      });
    }
    if (ce(n.numberFormats)) {
      const h = Object.keys(n.numberFormats);
      h.length && h.forEach((m) => {
        e.mergeNumberFormat(m, n.numberFormats[m]);
      });
    }
  }
}
function Sd(e) {
  return Zn(_0, null, e, 0);
}
function Gl() {
  return uh ?? g0();
}
function ph(e) {
  return e.scope;
}
function j1(e, n) {
  const i = ph(e);
  i.active ? i.run(() => Bd(n)) : n();
}
const kd = "__INTLIFY_META__", xd = () => [], q1 = () => !1;
let Cd = 0;
function Ad(e) {
  return ((n, i, l, u) => e(i, l, Gl() || void 0, u));
}
const H1 = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = Gl();
  let n = null;
  return e && (n = dh(e)[kd]) ? { [kd]: n } : null;
};
function Rl(e = {}) {
  const { __root: n, __injectWithOption: i } = e, l = n === void 0, u = e.flatJson, h = Es ? He : m0;
  let m = Pe(e.inheritLocale) ? e.inheritLocale : !0;
  const b = h(
    // prettier-ignore
    n && m ? n.locale.value : Lt(e.locale) ? e.locale : ks
  ), _ = h(
    // prettier-ignore
    n && m ? n.fallbackLocale.value : Lt(e.fallbackLocale) || Ne(e.fallbackLocale) || Le(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : b.value
  ), E = h(fh(b.value, e)), M = h(Le(e.datetimeFormats) ? e.datetimeFormats : { [b.value]: {} }), k = h(Le(e.numberFormats) ? e.numberFormats : { [b.value]: {} });
  let I = n ? n.missingWarn : Pe(e.missingWarn) || Ss(e.missingWarn) ? e.missingWarn : !0, G = n ? n.fallbackWarn : Pe(e.fallbackWarn) || Ss(e.fallbackWarn) ? e.fallbackWarn : !0, nt = n ? n.fallbackRoot : Pe(e.fallbackRoot) ? e.fallbackRoot : !0, U = !!e.fallbackFormat, Z = xe(e.missing) ? e.missing : null, $ = xe(e.missing) ? Ad(e.missing) : null, D = xe(e.postTranslation) ? e.postTranslation : null, J = n ? n.warnHtmlMessage : Pe(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, F = !!e.escapeParameter;
  const it = n ? n.modifiers : Le(e.modifiers) ? e.modifiers : {};
  let et = e.pluralRules || n && n.pluralRules, H;
  H = (() => {
    l && hd(null);
    const ut = {
      version: F1,
      locale: b.value,
      fallbackLocale: _.value,
      messages: E.value,
      modifiers: it,
      pluralRules: et,
      missing: $ === null ? void 0 : $,
      missingWarn: I,
      fallbackWarn: G,
      fallbackFormat: U,
      unresolving: !0,
      postTranslation: D === null ? void 0 : D,
      warnHtmlMessage: J,
      escapeParameter: F,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    ut.datetimeFormats = M.value, ut.numberFormats = k.value;
    const kt = b1(ut);
    return l && hd(kt), kt;
  })(), cs(H, b.value, _.value);
  function dt() {
    return [
      b.value,
      _.value,
      E.value,
      M.value,
      k.value
    ];
  }
  const lt = Ie({
    get: () => b.value,
    set: (ut) => {
      H.locale = ut, b.value = ut;
    }
  });
  function st(ut) {
    l || (H.fallbackContext = g1());
    try {
      return ut();
    } finally {
      l || (H.fallbackContext = void 0);
    }
  }
  function ht(ut) {
    st(() => cs(H, b.value, ut));
  }
  const Mt = Ie({
    get: () => _.value,
    set: (ut) => {
      _.value = ut, H.fallbackLocale = _.value, ht(_.value);
    }
  }), Ct = Ie(() => E.value), It = /* @__PURE__ */ Ie(() => M.value), Dt = /* @__PURE__ */ Ie(() => k.value);
  function ue() {
    return xe(D) ? D : null;
  }
  function Se(ut) {
    D = ut, H.postTranslation = ut;
  }
  function oe() {
    return Z;
  }
  function Kt(ut) {
    $ = xe(ut) ? Ad(ut) : null, Z = xe(ut) ? ut : null, H.missing = $;
  }
  const te = (ut, kt, ke, Gt, En, Sn) => {
    dt();
    let Wn;
    try {
      __INTLIFY_PROD_DEVTOOLS__, Wn = st(() => ut(H));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (ke !== "translate exists" && // for not `te` (e.g `t`)
    Ve(Wn) && Wn === zs || ke === "translate exists" && !Wn) {
      const [to, Cr, eo] = kt();
      return n && nt ? Gt(n) : En(to);
    } else {
      if (Sn(Wn))
        return Wn;
      throw Fn(Pn.UNEXPECTED_RETURN_TYPE);
    }
  };
  function Be(...ut) {
    return te((kt) => Reflect.apply(Ed, null, [kt, ...ut]), () => Cl(...ut), "translate", (kt) => Reflect.apply(kt.t, kt, [...ut]), (kt) => kt, (kt) => Lt(kt));
  }
  function Ut(...ut) {
    const [kt, ke, Gt] = ut;
    if (Gt && !ce(Gt))
      throw Fn(Pn.INVALID_ARGUMENT);
    return Be(kt, ke, We({ resolvedMessage: !0 }, Gt || {}));
  }
  function ne(...ut) {
    return te((kt) => Reflect.apply(bd, null, [kt, ...ut]), () => Sl(...ut), "datetime format", (kt) => Reflect.apply(kt.d, kt, [...ut]), () => xs, (kt) => Lt(kt) || Ne(kt));
  }
  function qt(...ut) {
    return te((kt) => Reflect.apply(_d, null, [kt, ...ut]), () => kl(...ut), "number format", (kt) => Reflect.apply(kt.n, kt, [...ut]), () => xs, (kt) => Lt(kt) || Ne(kt));
  }
  function ee(ut) {
    return ut.map((kt) => Lt(kt) || Ve(kt) || Pe(kt) ? Sd(String(kt)) : kt);
  }
  const Qt = {
    normalize: ee,
    interpolate: (ut) => ut,
    type: "vnode"
  };
  function Zt(...ut) {
    return te((kt) => {
      let ke;
      const Gt = kt;
      try {
        Gt.processor = Qt, ke = Reflect.apply(Ed, null, [Gt, ...ut]);
      } finally {
        Gt.processor = null;
      }
      return ke;
    }, () => Cl(...ut), "translate", (kt) => kt[Al](...ut), (kt) => [Sd(kt)], (kt) => Ne(kt));
  }
  function Yt(...ut) {
    return te((kt) => Reflect.apply(_d, null, [kt, ...ut]), () => kl(...ut), "number format", (kt) => kt[Tl](...ut), xd, (kt) => Lt(kt) || Ne(kt));
  }
  function ye(...ut) {
    return te((kt) => Reflect.apply(bd, null, [kt, ...ut]), () => Sl(...ut), "datetime format", (kt) => kt[Ml](...ut), xd, (kt) => Lt(kt) || Ne(kt));
  }
  function $t(ut) {
    et = ut, H.pluralRules = et;
  }
  function _e(ut, kt) {
    const ke = Je(ut), Gt = H.messageResolver(ke, kt);
    return Gt === null ? qe(ke, kt) : Gt;
  }
  function cn(ut, kt) {
    return te(() => {
      if (!ut)
        return !1;
      const ke = Lt(kt) ? kt : b.value, Gt = Lt(kt) ? [ke] : H.localeFallbacker(H, _.value, ke);
      for (let En = 0; En < Gt.length; En++)
        if (ti(_e(Gt[En], ut)))
          return !0;
      return !1;
    }, () => [ut], "translate exists", (ke) => Reflect.apply(ke.te, ke, [ut, kt]), q1, (ke) => Pe(ke));
  }
  function $e(ut) {
    let kt = null;
    const ke = H.localeFallbacker(H, _.value, b.value);
    for (let Gt = 0; Gt < ke.length; Gt++) {
      const En = _e(ke[Gt], ut);
      if (En != null) {
        kt = En;
        break;
      }
    }
    return kt;
  }
  function Ge(ut) {
    const kt = $e(ut);
    return kt ?? (n && nt ? n.tm(ut) || {} : {});
  }
  function Je(ut) {
    return qe(E.value, ut) || {};
  }
  function Me(ut, kt) {
    Vr(ut) || (u && ei(kt), E.value[ut] = kt, H.messages = E.value);
  }
  function P(ut, kt) {
    Vr(ut) || (E.value[ut] = qe(E.value, ut) || {}, u && ei(kt), gs(kt, E.value[ut]), H.messages = E.value);
  }
  function z(ut) {
    return qe(M.value, ut) || {};
  }
  function ct(ut, kt) {
    Vr(ut) || (M.value[ut] = kt, H.datetimeFormats = M.value, yd(H, ut, kt));
  }
  function Ot(ut, kt) {
    Vr(ut) || (M.value[ut] = We(qe(M.value, ut) || {}, kt), H.datetimeFormats = M.value, yd(H, ut, kt));
  }
  function Ht(ut) {
    return qe(k.value, ut) || {};
  }
  function zt(ut, kt) {
    Vr(ut) || (k.value[ut] = kt, H.numberFormats = k.value, vd(H, ut, kt));
  }
  function re(ut, kt) {
    Vr(ut) || (k.value[ut] = We(qe(k.value, ut) || {}, kt), H.numberFormats = k.value, vd(H, ut, kt));
  }
  Cd++, Yr(_, () => ht(_.value), { deep: !0, flush: "sync" }), n && Es && (Yr(n.locale, (ut) => {
    m && (b.value = ut, H.locale = ut, cs(H, b.value, _.value));
  }), Yr(n.fallbackLocale, (ut) => {
    m && (_.value = ut, H.fallbackLocale = _.value, cs(H, b.value, _.value));
  }));
  const de = {
    id: Cd,
    locale: lt,
    fallbackLocale: Mt,
    get inheritLocale() {
      return m;
    },
    set inheritLocale(ut) {
      m = ut, ut && n && (lt.value = n.locale.value, Mt.value = n.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(E.value).sort();
    },
    messages: Ct,
    get modifiers() {
      return it;
    },
    get pluralRules() {
      return et || {};
    },
    get isGlobal() {
      return l;
    },
    get missingWarn() {
      return I;
    },
    set missingWarn(ut) {
      I = ut, H.missingWarn = I;
    },
    get fallbackWarn() {
      return G;
    },
    set fallbackWarn(ut) {
      G = ut, H.fallbackWarn = G;
    },
    get fallbackRoot() {
      return nt;
    },
    set fallbackRoot(ut) {
      nt = ut;
    },
    get fallbackFormat() {
      return U;
    },
    set fallbackFormat(ut) {
      U = ut, H.fallbackFormat = U;
    },
    get warnHtmlMessage() {
      return J;
    },
    set warnHtmlMessage(ut) {
      J = ut, H.warnHtmlMessage = ut;
    },
    get escapeParameter() {
      return F;
    },
    set escapeParameter(ut) {
      F = ut, H.escapeParameter = ut;
    },
    t: Be,
    getLocaleMessage: Je,
    setLocaleMessage: Me,
    mergeLocaleMessage: P,
    getPostTranslationHandler: ue,
    setPostTranslationHandler: Se,
    getMissingHandler: oe,
    setMissingHandler: Kt,
    [U1]: $t
  };
  return de.datetimeFormats = It, de.numberFormats = Dt, de.rt = Ut, de.te = cn, de.tm = Ge, de.d = ne, de.n = qt, de.getDateTimeFormat = z, de.setDateTimeFormat = ct, de.mergeDateTimeFormat = Ot, de.getNumberFormat = Ht, de.setNumberFormat = zt, de.mergeNumberFormat = re, de[z1] = i, de[Al] = Zt, de[Ml] = ye, de[Tl] = Yt, de;
}
const Jl = {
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
function V1({ slots: e }, n) {
  return n.length === 1 && n[0] === "default" ? (e.default ? e.default() : []).reduce((l, u) => [
    ...l,
    // prettier-ignore
    ...u.type === De ? u.children : [u]
  ], []) : n.reduce((i, l) => {
    const u = e[l];
    return u && (i[l] = u()), i;
  }, be());
}
function hh() {
  return De;
}
const W1 = /* @__PURE__ */ Pl({
  /* eslint-disable */
  name: "i18n-t",
  props: We({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (e) => Ve(e) || !isNaN(e)
    }
  }, Jl),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const { slots: i, attrs: l } = n, u = e.i18n || Mn({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const h = () => {
        const _ = Object.keys(i).filter((k) => k[0] !== "_"), E = be();
        e.locale && (E.locale = e.locale), e.plural !== void 0 && (E.plural = Lt(e.plural) ? +e.plural : e.plural);
        const M = V1(n, _);
        return u[Al](e.keypath, M, E);
      }, m = We(be(), l), b = Lt(e.tag) || ce(e.tag) ? e.tag : hh();
      return ce(b) ? bs(b, m, { default: h }) : bs(b, m, h());
    };
  }
}), Md = W1;
function Y1(e) {
  return Ne(e) && !Lt(e[0]);
}
function mh(e, n, i, l) {
  const { slots: u, attrs: h } = n;
  return () => {
    const m = () => {
      const E = { part: !0 };
      let M = be();
      e.locale && (E.locale = e.locale), Lt(e.format) ? E.key = e.format : ce(e.format) && (Lt(e.format.key) && (E.key = e.format.key), M = Object.keys(e.format).reduce((G, nt) => i.includes(nt) ? We(be(), G, { [nt]: e.format[nt] }) : G, be()));
      const k = l(e.value, E, M);
      let I = [E.key];
      return Ne(k) ? I = k.map((G, nt) => {
        const U = u[G.type], Z = U ? U({ [G.type]: G.value, index: nt, parts: k }) : [G.value];
        return Y1(Z) && (Z[0].key = `${G.type}-${nt}`), Z;
      }) : Lt(k) && (I = [k]), I;
    }, b = We(be(), h), _ = Lt(e.tag) || ce(e.tag) ? e.tag : hh();
    return ce(_) ? bs(_, b, { default: m }) : bs(_, b, m());
  };
}
const K1 = /* @__PURE__ */ Pl({
  /* eslint-disable */
  name: "i18n-n",
  props: We({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, Jl),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const i = e.i18n || Mn({
      useScope: e.scope,
      __useComponent: !0
    });
    return mh(e, n, lh, (...l) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      i[Tl](...l)
    ));
  }
}), Td = K1;
function X1(e, n) {
  const i = e;
  if (e.mode === "composition")
    return i.__getInstance(n) || e.global;
  {
    const l = i.__getInstance(n);
    return l != null ? l.__composer : e.global.__composer;
  }
}
function G1(e) {
  const n = (m) => {
    const { instance: b, value: _ } = m;
    if (!b || !b.$)
      throw Fn(Pn.UNEXPECTED_ERROR);
    const E = X1(e, b.$), M = Rd(_);
    return [
      Reflect.apply(E.t, E, [...Od(M)]),
      E
    ];
  };
  return {
    created: (m, b) => {
      const [_, E] = n(b);
      if (Es) {
        const M = ph(b.instance.$);
        M.active && (m.__i18nWatcher = M.run(() => Yr(E.locale, () => {
          b.instance && b.instance.$forceUpdate();
        })));
      }
      m.__composer = E, m.textContent = _;
    },
    unmounted: (m) => {
      Es && m.__i18nWatcher && (m.__i18nWatcher(), m.__i18nWatcher = void 0, delete m.__i18nWatcher), m.__composer && (m.__composer = void 0, delete m.__composer);
    },
    beforeUpdate: (m, { value: b }) => {
      if (m.__composer) {
        const _ = m.__composer, E = Rd(b);
        m.textContent = Reflect.apply(_.t, _, [
          ...Od(E)
        ]);
      }
    },
    getSSRProps: (m) => {
      const [b] = n(m);
      return { textContent: b };
    }
  };
}
function Rd(e) {
  if (Lt(e))
    return { path: e };
  if (Le(e)) {
    if (!("path" in e))
      throw Fn(Pn.REQUIRED_VALUE, "path");
    return e;
  } else
    throw Fn(Pn.INVALID_VALUE);
}
function Od(e) {
  const { path: n, locale: i, args: l, choice: u, plural: h } = e, m = {}, b = l || {};
  return Lt(i) && (m.locale = i), Ve(u) && (m.plural = u), Ve(h) && (m.plural = h), [n, b, m];
}
function J1(e, n, ...i) {
  const l = Le(i[0]) ? i[0] : {};
  (Pe(l.globalInstall) ? l.globalInstall : !0) && ([Md.name, "I18nT"].forEach((h) => e.component(h, Md)), [Td.name, "I18nN"].forEach((h) => e.component(h, Td)), [Id.name, "I18nD"].forEach((h) => e.component(h, Id))), e.directive("t", G1(n));
}
const Q1 = /* @__PURE__ */ Sr("global-vue-i18n");
function Z1(e = {}) {
  const n = Pe(e.globalInjection) ? e.globalInjection : !0, i = /* @__PURE__ */ new Map(), [l, u] = t3(e), h = /* @__PURE__ */ Sr("");
  function m(M) {
    return i.get(M) || null;
  }
  function b(M, k) {
    i.set(M, k);
  }
  function _(M) {
    i.delete(M);
  }
  const E = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(M, ...k) {
      if (M.__VUE_I18N_SYMBOL__ = h, M.provide(M.__VUE_I18N_SYMBOL__, E), Le(k[0])) {
        const nt = k[0];
        E.__composerExtend = nt.__composerExtend, E.__vueI18nExtend = nt.__vueI18nExtend;
      }
      let I = null;
      n && (I = a3(M, E.global)), J1(M, E, ...k);
      const G = M.unmount;
      M.unmount = () => {
        I && I(), E.dispose(), G();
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
    __instances: i,
    // @internal
    __getInstance: m,
    // @internal
    __setInstance: b,
    // @internal
    __deleteInstance: _
  };
  return E;
}
function Mn(e = {}) {
  const n = Gl();
  if (n == null)
    throw Fn(Pn.MUST_BE_CALL_SETUP_TOP);
  if (!n.isCE && n.appContext.app != null && !n.appContext.app.__VUE_I18N_SYMBOL__)
    throw Fn(Pn.NOT_INSTALLED);
  const i = e3(n), l = r3(i), u = dh(n), h = n3(e, u);
  if (h === "global")
    return B1(l, e, u), l;
  if (h === "parent") {
    let _ = Pd(i, n, e.__useComponent);
    return _ == null && (_ = l), _;
  }
  if (h === "isolated") {
    if (i.mode !== "composition")
      throw Fn(Pn.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const _ = i, E = We({}, e), M = Pd(i, n);
    E.__root = M || l;
    const k = Rl(E);
    return _.__composerExtend && (k[Eo] = _.__composerExtend(k)), b0() && Bd(() => {
      const G = k[Eo];
      G && (G(), delete k[Eo]);
    }), k;
  }
  const m = i;
  let b = m.__getInstance(n);
  if (b == null) {
    const _ = We({}, e);
    "__i18n" in u && (_.__i18n = u.__i18n), l && (_.__root = l), b = Rl(_), m.__composerExtend && (b[Eo] = m.__composerExtend(b)), m.__setInstance(n, b), i3(m, n, b);
  }
  return b;
}
function t3(e, n) {
  const i = p0(), l = i.run(() => Rl(e));
  if (l == null)
    throw Fn(Pn.UNEXPECTED_ERROR);
  return [i, l];
}
function e3(e) {
  const n = y0(e.isCE ? Q1 : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!n)
    throw Fn(e.isCE ? Pn.NOT_INSTALLED_WITH_PROVIDE : Pn.UNEXPECTED_ERROR);
  return n;
}
function n3(e, n) {
  return Hl(e) ? "__i18n" in n ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function r3(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function Pd(e, n, i = !1) {
  let l = null;
  const u = n.root;
  let h = o3(n, i);
  for (; h != null; ) {
    const m = e;
    if (e.mode === "composition" && (l = m.__getInstance(h)), l != null || u === h)
      break;
    h = h.parent;
  }
  return l;
}
function o3(e, n = !1) {
  return e == null ? null : n && e.vnode.ctx || e.parent;
}
function i3(e, n, i) {
  ni(() => {
  }, n), j1(n, () => {
    const l = i;
    e.__deleteInstance(n);
    const u = l[Eo];
    u && (u(), delete l[Eo]);
  });
}
const s3 = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], Nd = ["t", "rt", "d", "n", "tm", "te"];
function a3(e, n) {
  const i = /* @__PURE__ */ Object.create(null);
  return s3.forEach((u) => {
    const h = Object.getOwnPropertyDescriptor(n, u);
    if (!h)
      throw Fn(Pn.UNEXPECTED_ERROR);
    const m = h0(h.value) ? {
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
    Object.defineProperty(i, u, m);
  }), e.config.globalProperties.$i18n = i, Nd.forEach((u) => {
    const h = Object.getOwnPropertyDescriptor(n, u);
    if (!h || !h.value)
      throw Fn(Pn.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${u}`, h);
  }), () => {
    delete e.config.globalProperties.$i18n, Nd.forEach((u) => {
      delete e.config.globalProperties[`$${u}`];
    });
  };
}
const l3 = /* @__PURE__ */ Pl({
  /* eslint-disable */
  name: "i18n-d",
  props: We({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, Jl),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const i = e.i18n || Mn({
      useScope: e.scope,
      __useComponent: !0
    });
    return mh(e, n, ah, (...l) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      i[Ml](...l)
    ));
  }
}), Id = l3;
$1();
f1(qv);
d1(l1);
p1(Gv);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = Ds();
  e.__INTLIFY__ = !0, Hv(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const Xr = Z1({
  globalInjection: !0,
  locale: typeof document > "u" ? "en" : document.documentElement.lang || "en",
  fallbackLocale: "en",
  messages: M_,
  missingWarn: !1,
  fallbackWarn: !1
});
function Jt(e, ...n) {
  if (!e) return "";
  const i = typeof document > "u" ? "" : document.documentElement.lang;
  i && Xr.global.locale.value !== i && (Xr.global.locale.value = i);
  const l = Xr.global.t(e, ...n);
  return l !== e ? l : typeof window < "u" && typeof window.gettext == "function" ? window.gettext(e) : e;
}
const sl = {
  Name: ""
};
class Cs {
  constructor(n = {}) {
    Object.assign(this, sl), Object.assign(this, n);
  }
  // Get only the required properties
  getRequiredProperties() {
    const { name: n, description: i, category: l, subcategory: u } = this;
    return { name: n, description: i, category: l, subcategory: u };
  }
  // Get all custom/optional properties (everything except the required ones)
  getCustomProperties() {
    const n = {}, i = Object.keys(sl);
    for (const [l, u] of Object.entries(this))
      i.includes(l) || (n[l] = u);
    return n;
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Item instance from API data
  static fromJSON(n) {
    return new Cs(n);
  }
  // Clone the item with all its properties
  clone() {
    return new Cs({ ...this });
  }
  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(sl).every(
      (n) => this[n] !== void 0 && this[n] !== null
    );
  }
  // Update properties while preserving existing ones
  update(n = []) {
    return Object.assign(this, Object.fromEntries(n)), this;
  }
}
const al = {
  Name: ""
};
class As {
  constructor(n = {}) {
    Object.assign(this, al), Object.assign(this, n);
  }
  // Get only the required properties
  getRequiredProperties() {
    const { name: n, description: i, category: l, subcategory: u } = this;
    return { name: n, description: i, category: l, subcategory: u };
  }
  // Get all custom/optional properties (everything except the required ones)
  getCustomProperties() {
    const n = {}, i = Object.keys(al);
    for (const [l, u] of Object.entries(this))
      i.includes(l) || (n[l] = u);
    return n;
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Location instance from API data
  static fromJSON(n) {
    return new As(n);
  }
  // Clone the item with all its properties
  clone() {
    return new As({ ...this });
  }
  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(al).every(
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
class Ms {
  constructor(n = {}) {
    Object.assign(this, c3), z0(n) || Object.assign(this, n);
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Customer instance from API data
  static fromJSON(n) {
    return new Ms(n);
  }
  // Clone the item with all its properties
  clone() {
    return new Ms({ ...this });
  }
  // Update properties while preserving existing ones
  update(n = []) {
    return Object.assign(this, Object.fromEntries(n)), this;
  }
}
const Rn = {
  async getItemtree(e, n = null, i = null, l = null) {
    let u = "";
    return n && (u += "&item=" + window.admin_escape(n)), i && (u += "&location=" + window.admin_escape(i)), l && (u += "&customer=" + window.admin_escape(l)), _o.get("forecast/itemtree/?measure=" + e + u);
  },
  async getLocationtree(e, n = null, i = null, l = null) {
    let u = "";
    return n && (u += "&item=" + window.admin_escape(n)), i && (u += "&location=" + window.admin_escape(i)), l && (u += "&customer=" + window.admin_escape(l)), _o.get("forecast/locationtree/?measure=" + e + u);
  },
  async getCustomertree(e, n = null, i = null, l = null) {
    let u = "";
    return n && (u += "&item=" + window.admin_escape(n)), i && (u += "&location=" + window.admin_escape(i)), l && (u += "&customer=" + window.admin_escape(l)), _o.get("forecast/customertree/?measure=" + e + u);
  },
  async getForecastDetails(e, n = null, i = null, l = null) {
    let u = "";
    return n && (u += "&item=" + window.admin_escape(n)), i && (u += "&location=" + window.admin_escape(i)), l && (u += "&customer=" + window.admin_escape(l)), _o.get("forecast/detail/?measure=" + e + u);
  },
  async postForecastDetails(e) {
    return _o.wspost("forecast/detail/", e);
  },
  async savePreferences(e) {
    return _o.post("settings/", e);
  }
}, we = Xr.global.t, Un = E0("forecasts", {
  state: () => ({
    item: new Cs(),
    location: new As(),
    customer: new Ms(),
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
      return nn(this.itemTree).length > 0 ? (n.values = [
        {
          bucketname: this.treeBuckets[0],
          value: nn(this.itemTree).map((i) => i.values[0].value).reduce((i, l) => l = i + l)
        },
        {
          bucketname: this.treeBuckets[1],
          value: nn(this.itemTree).map((i) => i.values[1].value).reduce((i, l) => l = i + l)
        },
        {
          bucketname: this.treeBuckets[2],
          value: nn(this.itemTree).map((i) => i.values[2].value).reduce((i, l) => l = i + l)
        }
      ], n.children = !0) : nn(this.locationTree).length > 0 ? n.values = nn(this.locationTree)[0].values : nn(this.customerTree).length > 0 && (n.values = nn(this.customerTree)[0].values), n;
    },
    // fetch trees and forecast details in parallel
    async loadForecasts(e = null, n = null, i = null) {
      this.loading = !0, this.error = null;
      try {
        const [l, u, h, m] = await Promise.all([
          Rn.getItemtree(
            this.currentMeasure,
            e,
            n,
            i
          ),
          Rn.getLocationtree(
            this.currentMeasure,
            e,
            n,
            i
          ),
          Rn.getCustomertree(
            this.currentMeasure,
            e,
            n,
            i
          ),
          Rn.getForecastDetails(
            this.currentMeasure,
            e,
            n,
            i
          )
        ]);
        return this.processItemTree(l), this.processLocationTree(u), this.processCustomerTree(h), this.processForecastDetails(m), { itemResult: l, locationResult: u, customerResult: h, detailsResult: m };
      } catch (l) {
        throw console.error("Batch API Error:", l), this.setError({
          title: we("Error"),
          message: we("Unable to fetch forecast data"),
          details: l.message,
          type: "error"
        }), l;
      } finally {
        this.loading = !1;
      }
    },
    // Extract processing logic for item tree
    processItemTree(e) {
      const { loading: n, backendError: i, responseData: l } = e;
      if (this.loading = n, i)
        throw this.setError({
          title: we("Error"),
          message: we("API Error"),
          details: "",
          type: "error"
        }), new Error(i.value.message || we("API Error"));
      if (l.value) {
        const u = nn(l.value);
        if (u.length === 0) {
          this.itemTree = u;
          return;
        }
        this.treeBuckets = u[0].values.map((h) => h.bucketname), u[0].lvl === 0 && (this.item.Name = u[0].item, u[0].children && (this.treeExpansion.item[0].add(u[0].item), u[0].expanded = 1)), this.itemTree = u;
      }
    },
    // Extract processing logic for location tree
    processLocationTree(e) {
      const { loading: n, backendError: i, responseData: l } = e;
      if (this.loading = n, i)
        throw this.setError({
          title: we("Error"),
          message: we("API Error"),
          details: "",
          type: "error"
        }), new Error(i.value.message || we("API Error"));
      if (l.value) {
        const u = nn(l.value);
        u.length > 0 && (this.treeBuckets = u[0].values.map((h) => h.bucketname)), u[0] && u[0].lvl === 0 && (this.location.Name = u[0].location, u[0].children && (this.treeExpansion.location[0].add(u[0].location), u[0].expanded = 1)), this.locationTree = u;
      }
    },
    // Extract processing logic for customer tree
    processCustomerTree(e) {
      const { loading: n, backendError: i, responseData: l } = e;
      if (this.loading = n, i)
        throw this.setError({
          title: we("Error"),
          message: we("API Error"),
          details: "",
          type: "error"
        }), new Error(i.value.message || we("API Error"));
      if (l.value) {
        const u = nn(l.value);
        u.length > 0 && (this.treeBuckets = u[0].values.map((h) => h.bucketname)), u[0] && u[0].lvl === 0 && (this.customer.Name = u[0].customer, u[0].children && (this.treeExpansion.customer[0].add(u[0].customer), u[0].expanded = 1)), this.customerTree = u;
      }
    },
    // Extract processing logic for forecast details
    processForecastDetails(e) {
      const { loading: n, backendError: i, responseData: l } = e;
      this.loading = n;
      const u = Xr.global.t;
      if (i)
        throw this.setError({
          title: u("Error"),
          message: u("API Error"),
          details: "",
          type: "error"
        }), new Error(i.value.message || u("API Error"));
      if (l.value) {
        const h = nn(l.value);
        if (this.item.update(h.attributes.item), this.itemTree[0] && this.itemTree[0].item === this.item.Name) {
          const m = h.attributes.item.find(
            (b) => [u("Description").toLowerCase(), "description"].includes(
              b[0].toLowerCase()
            )
          );
          m && (this.itemTree[0].description = m[1]);
        }
        this.location.update(h.attributes.location), this.customer.update(h.attributes.customer), this.comments = h.comments, this.buckets = h.forecast, this.forecastAttributes.forecastmethod = h.attributes.forecast.forecastmethod, this.forecastAttributes.oldForecastmethod = h.attributes.forecast.forecastmethod, this.forecastAttributes.forecast_out_method = h.attributes.forecast.forecast_out_method, this.forecastAttributes.forecast_out_smape = h.attributes.forecast.forecast_out_smape, this.currency.length = 0, this.currency.push(...h.attributes.currency);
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
    async setItemLocationCustomer(e, n, i, l, u = !1) {
      let h = [];
      const m = n.Name;
      this[e].Name = m, this[e].Description = n.Description;
      const b = this.currentSequence.split("").map((k) => k === "I" ? "item" : k === "L" ? "location" : "customer");
      let _ = !1;
      const E = { item: null, location: null, customer: null }, M = { item: null, location: null, customer: null };
      for (let k of b) {
        if (_) {
          const I = b.slice(b.indexOf(k));
          if (I.length > 0) {
            const G = I.map((U) => {
              switch (U) {
                case "item":
                  return Rn.getItemtree(
                    this.currentMeasure,
                    E.item,
                    E.location,
                    E.customer
                  );
                case "location":
                  return Rn.getLocationtree(
                    this.currentMeasure,
                    E.item,
                    E.location,
                    E.customer
                  );
                case "customer":
                  return Rn.getCustomertree(
                    this.currentMeasure,
                    E.item,
                    E.location,
                    E.customer
                  );
              }
            }), nt = await Promise.all(G);
            for (let U = 0; U < I.length; U++) {
              const Z = I[U];
              Z === "item" ? this.processItemTree(nt[U]) : Z === "location" ? this.processLocationTree(nt[U]) : Z === "customer" && this.processCustomerTree(nt[U]);
            }
            _ = !1;
          }
        }
        E[k] = this[k].Name, k === e ? (_ = !0, M[k] = m) : M[k] = this[k].Name;
      }
      if (!u) {
        this.treeExpansion[e][l].delete(m), await this.getForecastDetails(
          M.item,
          M.location,
          M.customer
        );
        return;
      }
      if (i) {
        let k = 0;
        switch (e) {
          case "item": {
            k = this.itemTree.findIndex((I) => I.item === m) + 1, h = await this.getItemtree(
              M.item,
              M.location,
              M.customer
            ), this.itemTree.splice(k, 0, ...h), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.item,
              l
            ) || (this.treeExpansion.item[l] = /* @__PURE__ */ new Set()), this.treeExpansion.item[l].add(m);
            break;
          }
          case "location":
            k = this.locationTree.findIndex((I) => I.location === m) + 1, h = await this.getLocationtree(
              M.item,
              M.location,
              M.customer
            ), this.locationTree.splice(k, 0, ...h), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.location,
              l
            ) || (this.treeExpansion.location[l] = /* @__PURE__ */ new Set()), this.treeExpansion.location[l].add(m);
            break;
          case "customer":
            k = this.customerTree.findIndex((I) => I.customer === m) + 1, h = await this.getCustomertree(
              M.item,
              M.location,
              M.customer
            ), this.customerTree.splice(k, 0, ...h), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.customer,
              l
            ) || (this.treeExpansion.customer[l] = /* @__PURE__ */ new Set()), this.treeExpansion.customer[l].add(m);
            break;
        }
      }
      await this.getForecastDetails(
        M.item,
        M.location,
        M.customer
      ), await this.savePreferences();
    },
    async getItemtree(e = null, n = null, i = null) {
      this.loading = !0, this.error = null;
      try {
        const l = await Rn.getItemtree(
          this.currentMeasure,
          e,
          n,
          i
        ), { loading: u, backendError: h, responseData: m } = l;
        if (this.loading = u, h)
          throw this.setError({
            title: we("Error"),
            message: we("API Error"),
            details: "",
            type: "error"
          }), new Error(h.value.message || we("API Error"));
        if (m.value) {
          const b = nn(m.value);
          return b.length === 0 || (this.treeBuckets = b[0].values.map((_) => _.bucketname), b[0].lvl === 0 && (this.item.Name = b[0].item, b[0].children && (this.treeExpansion.item[0].add(b[0].item), b[0].expanded = 1))), b;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (l) {
        throw console.error("API Error:", l), this.error = l.message, l;
      } finally {
        this.loading = !1;
      }
    },
    async getLocationtree(e = null, n = null, i = null) {
      this.error = null;
      try {
        const l = await Rn.getLocationtree(
          this.currentMeasure,
          e,
          n,
          i
        ), { loading: u, backendError: h, responseData: m } = l;
        if (this.loading = u, h)
          throw this.setError({
            title: we("Error"),
            message: we("API Error"),
            details: "",
            type: "error"
          }), new Error(h.value.message || we("API Error"));
        if (m.value) {
          const b = nn(m.value);
          return b.length > 0 && (this.treeBuckets = b[0].values.map((_) => _.bucketname)), b[0].lvl === 0 && (this.location.Name = b[0].location, b[0].children && (this.treeExpansion.location[0].add(b[0].location), b[0].expanded = 1)), b;
        } else
          return console.warn("⚠️ No data received from API"), this.setError({
            title: we("warning"),
            error: null,
            message: we("⚠️ No data received from API"),
            details: "",
            type: "error"
          }), {};
      } catch (l) {
        throw console.error("API Error:", l), this.error = l.message, l;
      } finally {
        this.loading = !1;
      }
    },
    async getCustomertree(e = null, n = null, i = null) {
      this.error = null;
      try {
        const l = await Rn.getCustomertree(
          this.currentMeasure,
          e,
          n,
          i
        ), { loading: u, backendError: h, responseData: m } = l;
        if (this.loading = u, h)
          throw this.setError({
            title: we("Error"),
            message: we("API Error"),
            details: "",
            type: "error"
          }), new Error(h.value.message || we("API Error"));
        if (m.value) {
          const b = nn(m.value);
          return b.length > 0 && (this.treeBuckets = b[0].values.map((_) => _.bucketname)), b[0].lvl === 0 && (this.customer.Name = b[0].customer, b[0].children && (this.treeExpansion.customer[0].add(b[0].customer), b[0].expanded = 1)), b;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (l) {
        throw console.error("API Error:", l), this.error = l.message, l;
      } finally {
        this.loading = !1;
      }
    },
    async getForecastDetails(e = null, n = null, i = null) {
      this.error = null;
      const l = Xr.global.t;
      try {
        const u = await Rn.getForecastDetails(
          this.currentMeasure,
          e,
          n,
          i
        ), { loading: h, backendError: m, responseData: b } = u;
        if (this.loading = h, m)
          throw this.setError({
            title: l("Error"),
            message: l("API Error"),
            details: "",
            type: "error"
          }), new Error(m.value.message || l("API Error"));
        if (b.value) {
          const _ = nn(b.value);
          if (this.item.update(_.attributes.item), this.itemTree[0].item === this.item.Name) {
            const E = _.attributes.item.find(
              (M) => [l("Description").toLowerCase(), "description"].includes(
                M[0].toLowerCase()
              )
            );
            E && (this.itemTree[0].description = E[1]);
          }
          return this.location.update(_.attributes.location), this.customer.update(_.attributes.customer), this.comments = _.comments, this.buckets = _.forecast, this.forecastAttributes.forecastmethod = _.attributes.forecast.forecastmethod, this.forecastAttributes.oldForecastmethod = _.attributes.forecast.forecastmethod, this.forecastAttributes.forecast_out_method = _.attributes.forecast.forecast_out_method, this.forecastAttributes.forecast_out_smape = _.attributes.forecast.forecast_out_smape, this.currency.length = 0, this.currency.push(..._.attributes.currency), _;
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
        const i = /* @__PURE__ */ new Date(
          this.buckets[n].startdate.replace(" ", "T") + "Z"
        ), l = /* @__PURE__ */ new Date(
          this.buckets[n].enddate.replace(" ", "T") + "Z"
        ), u = new Date(this.editForm.startDate), h = new Date(this.editForm.endDate);
        if (i.getTime() < h.getTime() && l.getTime() > u.getTime() && e.push(parseInt(n)), i > h) break;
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
      const i = this.buckets[e], l = new Date(i.startdate), u = new Date(i.enddate), h = new Date(
        Math.round(
          l.getTime() + (u.getTime() - l.getTime()) / 2
        ) - 365 * 24 * 3600 * 1e3 * n
      );
      for (const [m, b] of this.buckets.entries()) {
        const _ = new Date(b.startdate), E = new Date(b.enddate);
        if (h >= _ && h < E)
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
    logChange: function(e, n, i) {
      if (this.buckets[e][n] = i, e in this.bucketChanges ? this.bucketChanges[e][n] = i : this.bucketChanges[e] = {
        bucket: this.buckets[e].bucket,
        [n]: i
      }, n.endsWith("1ago")) {
        const l = this.getBucket(e, 1);
        if (l >= 0 && this.buckets[l]) {
          const u = this.getBaseMeasureName(n);
          l in this.bucketChanges ? this.bucketChanges[l][u] = i : this.bucketChanges[l] = {
            bucket: this.buckets[l].bucket,
            [u]: i
          };
        }
      } else if (n.endsWith("2ago")) {
        const l = this.getBucket(e, 2);
        if (l >= 0 && this.buckets[l]) {
          const u = this.getBaseMeasureName(n);
          l in this.bucketChanges ? this.bucketChanges[l][u] = i : this.bucketChanges[l] = {
            bucket: this.buckets[l].bucket,
            [u]: i
          };
        }
      } else if (n.endsWith("3ago")) {
        const l = this.getBucket(e, 3);
        if (l >= 0 && this.buckets[l]) {
          const u = this.getBaseMeasureName(n);
          l in this.bucketChanges ? this.bucketChanges[l][u] = i : this.bucketChanges[l] = {
            bucket: this.buckets[l].bucket,
            [u]: i
          };
        }
      }
    },
    applyForecastChanges: function() {
      const e = this.editForm.selectedMeasure.name, n = e === "forecastoverride" ? "forecasttotal" : e, i = this.editForm.selectedMeasure.discrete;
      for (const l of this.getBucketIndexesFromFormDates()) {
        switch (this.editForm.mode) {
          case "set":
            this.logChange(
              l,
              e,
              i ? Math.round(this.editForm.setTo) : this.editForm.setTo
            );
            break;
          case "increase": {
            this.logChange(
              l,
              n,
              i ? Math.round(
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
              i ? Math.round(this.buckets[l][n] * u) : this.buckets[l][n] * u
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
      let n = Object.values(nn(this.bucketChanges));
      n.forEach((h) => {
        Object.keys(h).forEach((m) => {
          Object.hasOwn(window.measures, m) && (h[m] === "" || h[m] == null) && (h[m] = window.measures[m].defaultvalue);
        });
      });
      let i = {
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
      this.newComment != "" && (i.comment = this.newComment, i.commenttype = this.commentType);
      for (const h in i.buckets)
        for (const m of Object.keys(i.buckets[h]))
          m != "bucket" && ((m.endsWith("1ago") || m.endsWith("2ago") || m.endsWith("3ago")) && delete i.buckets[h][m], window.measures[m].editable != null && window.measures[m].editable === !1 && delete i.buckets[h][m]);
      i.buckets = i.buckets.filter(
        (h) => Object.keys(h).length > 1
      );
      try {
        const h = await Rn.postForecastDetails(i), { loading: m, backendError: b, responseData: _ } = h;
        if (this.loading = m, b)
          throw this.setError({
            title: we("API Error"),
            message: we("Error in forecast changes"),
            details: "",
            type: "error"
          }), new Error(
            b.value.message || "API Error in forecast changes"
          );
        _.value ? await this.undo() : console.warn("Forecast changes not saved");
      } catch (h) {
        this.setError({
          title: we("Error"),
          message: we("Unable to apply forecast changes"),
          details: ((u = (l = h.response) == null ? void 0 : l.data) == null ? void 0 : u.message) || h.message,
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
        const i = await Rn.savePreferences({
          "freppledb.forecast.planning": this.preferences
        }), { loading: l, backendError: u, responseData: h } = i;
        if (this.loading = l, u)
          throw new Error(u.value.message || we("API Error"));
        h.value || console.warn("Preferences not saved");
      } catch (i) {
        this.setError({
          title: we("Error"),
          message: we("Unable to save preferences"),
          details: ((n = (e = i.response) == null ? void 0 : e.data) == null ? void 0 : n.message) || i.message,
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
}, p3 = {
  class: "card-body ps-0 pe-0 pt-2 pb-2 scrollbar",
  style: { overflow: "auto" }
}, h3 = { class: "" }, m3 = ["id"], g3 = { class: "d-flex w-100" }, b3 = { class: "w-100 d-flex justify-content-end text-start" }, y3 = ["onClick"], _3 = {
  key: 0,
  class: "ms-auto d-flex justify-content-end text-start"
}, v3 = {
  __name: "ForecastSelectionCard",
  props: {
    panelid: {
      type: String,
      default: null
    }
  },
  setup(e) {
    const { t: n } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Un(), l = e, u = Ie(
      () => l.panelid === "I" ? i.itemTree : l.panelid === "L" ? i.locationTree : i.customerTree
    ), h = l.panelid === "I" ? "item" : l.panelid === "L" ? "location" : "customer", m = Ie(() => i.dataRowHeight || 240);
    function b(E, M) {
      i.setItemLocationCustomer(
        E,
        {
          Name: u.value[M][E],
          Description: u.value[M].description
        },
        u.value[M].children,
        u.value[M].lvl,
        u.value[M].expanded === 0
      ), u.value[M].children && _(M);
    }
    function _(E) {
      u.value[E].expanded = u.value[E].expanded === 1 ? 0 : 1;
      const M = u.value[E].expanded === 1;
      let k = 0;
      for (let I = E + 1; I < u.value.length && !(u.value[I].lvl < u.value[E].lvl + 1); I++)
        u.value[I].lvl > u.value[E].lvl + 1 && M || (M ? u.value[I].visible = M : k++);
      k > 0 && u.value.splice(E + 1, k);
    }
    return (E, M) => {
      const k = ri("tooltip");
      return bt(), Et("div", {
        class: "card",
        style: Xo([{ height: m.value - 31 + "px" }, { "min-height": "100px", "max-height": "50vh" }]),
        id: q(h) + "panel"
      }, [
        B("div", f3, [
          B("h5", d3, [
            B("span", null, wt(q(n)(q(h))), 1)
          ])
        ]),
        B("div", p3, [
          B("div", h3, [
            B("div", {
              id: q(h) + "table"
            }, [
              B("div", g3, [
                B("div", b3, [
                  (bt(!0), Et(De, null, vn(q(i).treeBuckets, (I) => (bt(), Et("span", {
                    key: I,
                    class: "numbervalues"
                  }, [
                    B("strong", null, [
                      B("small", null, wt(I), 1)
                    ])
                  ]))), 128))
                ])
              ]),
              (bt(!0), Et(De, null, vn(u.value, (I, G) => (bt(), Et("div", {
                key: I[q(h)],
                class: an([I[q(h)] === q(i)[q(h)].Name ? "bg-light" : "", "d-flex evtitemrow"]),
                onClick: (nt) => b(q(h), G)
              }, [
                An((bt(), Et("div", {
                  class: "overflow-hidden text-nowrap me-3",
                  style: Xo("padding-left: " + I.lvl * 13 + "px")
                }, [
                  M[0] || (M[0] = Oe("  ", -1)),
                  I.children && I.visible ? (bt(), Et("span", {
                    key: 0,
                    class: an(["fa", I.expanded === 1 ? "fa-caret-down" : "fa-caret-right"])
                  }, null, 2)) : Xt("", !0),
                  Oe(" " + wt(I.visible ? I[q(h)] : "") + " ", 1),
                  q(i).showDescription && I.description ? (bt(), Et(De, { key: 1 }, [
                    Oe("  - " + wt(I.description), 1)
                  ], 64)) : Xt("", !0)
                ], 4)), [
                  [k, I.description]
                ]),
                I.visible ? (bt(), Et("div", _3, [
                  (bt(!0), Et(De, null, vn(I.values, (nt) => (bt(), Et("span", {
                    key: nt.bucketname,
                    class: "numbervalues"
                  }, wt(nt.value), 1))), 128))
                ])) : Xt("", !0)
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
  setup(e, { expose: n, emit: i }) {
    const { t: l } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), u = Un(), h = e, m = i, b = Ie(() => Object.values(u.measures).filter(
      (et) => !u.tableRows.includes(et.name)
    ).sort((et, H) => et.label.localeCompare(H.label))), _ = Ie(() => u.tableRows.map((it) => {
      var et;
      return {
        name: it,
        label: ((et = u.measures[it]) == null ? void 0 : et.label) || it
      };
    })), E = () => {
      const it = document.getElementById("popup");
      it && (it.innerHTML = G(), window.showModal("popup"), ys(() => {
        nt(), U();
      }));
    }, M = () => {
      window.hideModal("popup"), m("close");
    };
    let k = null, I = null;
    const G = () => `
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
      (it) => `<li class="list-group-item" style="cursor: move; border: 0px;" data-value="${it.name}">${it.label}</li>`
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
                    ${_.value.map(
      (it) => `<li class="list-group-item" style="cursor: move;; border: 0px;" data-value="${it.name}">${it.label}</li>`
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
  `, nt = () => {
      const it = document.getElementById("selected-measures"), et = document.getElementById("available-measures");
      it && et && window.Sortable && (k && k.destroy(), I && I.destroy(), k = window.Sortable.create(it, {
        group: {
          name: "measures",
          put: ["available-measures"]
        },
        animation: 100,
        onAdd: () => Z(),
        onSort: () => Z()
      }), I = window.Sortable.create(et, {
        group: {
          name: "available-measures",
          put: ["measures"]
        },
        animation: 100,
        onAdd: () => Z()
      }));
    }, U = () => {
      const it = document.getElementById("customize-close");
      it && it.addEventListener("click", M);
      const et = document.getElementById("cancelCustbutton");
      et && et.addEventListener("click", M);
      const H = document.getElementById("resetCustbutton");
      H && H.addEventListener("click", D);
      const V = document.getElementById("okCustbutton");
      V && V.addEventListener("click", J);
      const dt = document.getElementById("showdescription");
      dt && dt.addEventListener("change", $);
    }, Z = () => {
      const it = document.getElementById("selected-measures");
      if (it) {
        const et = [];
        it.querySelectorAll("li").forEach((H) => {
          const V = H.getAttribute("data-value");
          V && et.push(V);
        }), u.tableRows = et;
      }
    }, $ = (it) => {
      u.showDescription = it.target.checked, u.preferences.showdescription = it.target.checked;
    }, D = () => {
      const it = [];
      Object.keys(u.measures).forEach((et) => {
        const H = u.measures[et];
        H.initially_hidden !== !0 && (H.mode_future !== "hidden" || H.mode_past !== "hidden") && it.push(et);
      }), u.tableRows = it, u.showDescription = event.target.checked, F(() => {
        window.location.reload();
      });
    }, J = () => {
      Z(), F(() => {
        window.location.reload();
      });
    }, F = (it) => {
      u.savePreferences().then(() => {
        M(), it && it();
      }).catch(() => {
        M(), it && it();
      });
    };
    return Yr(
      () => h.show,
      (it) => {
        it && E();
      }
    ), Nl(() => {
      k && k.destroy(), I && I.destroy();
    }), n({
      showModal: E
    }), () => {
    };
  }
}, E3 = { class: "row mb-1" }, S3 = { class: "col-auto" }, k3 = { class: "dropdown d-inline w-auto" }, x3 = { class: "d-inline-block" }, C3 = {
  id: "selectseq",
  class: "form-control d-inline w-auto dropdown-toggle text-capitalize",
  name: "sequence",
  type: "button",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, A3 = { class: "dropdown-menu" }, M3 = { key: 0 }, T3 = { key: 1 }, R3 = { key: 2 }, O3 = { key: 3 }, P3 = { key: 4 }, N3 = { key: 5 }, I3 = { key: 6 }, L3 = { key: 7 }, D3 = { key: 8 }, F3 = { key: 9 }, $3 = { class: "dropdown d-inline w-auto" }, U3 = { class: "d-inline-block" }, z3 = ["value"], B3 = { class: "dropdown-menu" }, j3 = ["onClick"], q3 = {
  id: "toolicons",
  class: "col-auto ms-auto hor-align-right ver-align-middle"
}, H3 = {
  class: "d-inline-block",
  "data-bs-placement": "top"
}, V3 = {
  class: "dropdown-menu dropdown-menu-end",
  id: "favoritelist"
}, W3 = ["onClick"], Y3 = { style: { float: "right" } }, K3 = ["onClick"], X3 = { class: "dropdown-item d-flex" }, G3 = { class: "row" }, J3 = {
  __name: "ForecastSelection",
  setup(e) {
    var et;
    const { t: n } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Un(), l = { I: "item", L: "location", C: "customer" }, u = { I: n("item"), L: n("location"), C: n("customer") }, h = He(null), m = He(null), b = He(!1), _ = He(null), E = Ie(() => i.currentMeasure === null ? (i.setCurrentMeasure(i.preferences.measure || "nodata", !1), i.preferences.measure || "nodata") : i.currentMeasure), M = Ie(() => i.currentSequence === null ? (i.setCurrentSequence(i.preferences.sequence || "ILC", !1), i.preferences.sequence || "ILC") : i.currentSequence), k = He(
      Object.keys(((et = i.preferences) == null ? void 0 : et.favorites) ?? {}) || []
    ), I = Ie(() => i.dataRowHeight === null ? (i.setCurrentHeight(i.preferences.height || 240), i.preferences.height || 240) : i.dataRowHeight), G = Ie(() => Object.values(i.measures).sort((H, V) => H.label.localeCompare(V.label))), nt = window.location.pathname.split("/editor/")[1] === "", U = () => window.grid.showBucket(), Z = () => {
      typeof window.url_prefix < "u" && (window.url = window.url_prefix + "/forecast/"), window.import_show("", void 0, !0);
    }, $ = (H) => {
      H.preventDefault(), _.value && _.value.showModal();
    }, D = () => {
      "favorites" in i.preferences || (i.preferences.favorites = {});
      const H = document.querySelector("#favoritename").value;
      H !== "" && (i.preferences.favorites[H] = {
        measure: i.currentMeasure,
        sequence: i.currentSequence,
        rows: nn(i.tableRows)
      }, i.savePreferences(), k.value.includes(H) || k.value.push(H));
    }, J = (H) => {
      if (!(H in i.preferences.favorites)) return;
      const V = i.preferences.favorites[H].measure, dt = i.preferences.favorites[H].sequence, lt = i.preferences.favorites[H].rows;
      i.setCurrentMeasure(V), i.setCurrentSequence(dt), i.tableRows = lt;
    }, F = (H) => {
      delete i.preferences.favorites[H], i.savePreferences(), k.value = k.value.filter((V) => V !== H);
    }, it = (H) => {
      if (!h.value) return;
      b.value = !0;
      const V = H.clientY, dt = I.value, lt = (ht) => {
        if (!b.value) return;
        const Mt = ht.clientY - V, Ct = dt + Mt, It = 150, Dt = window.innerHeight * 0.8;
        Ct >= It && Ct <= Dt && i.setCurrentHeight(Ct);
      }, st = () => {
        b.value = !1, document.removeEventListener("mousemove", lt), document.removeEventListener("mouseup", st), document.body.style.userSelect = "", document.body.style.cursor = "", i.savePreferences();
      };
      document.addEventListener("mousemove", lt), document.addEventListener("mouseup", st), document.body.style.userSelect = "none", document.body.style.cursor = "ns-resize", H.preventDefault();
    };
    return jd(() => {
      document.body.style.userSelect = "", document.body.style.cursor = "";
    }), (H, V) => {
      const dt = ri("tooltip");
      return bt(), Et("div", null, [
        B("div", E3, [
          B("div", S3, [
            B("div", k3, [
              An((bt(), Et("span", x3, [
                B("button", C3, [
                  Oe(wt(u[M.value[0]]) + wt(M.value.length > 1 ? "," : "") + " " + wt(u[M.value[1]]) + wt(M.value.length > 2 ? "," : "") + " " + wt(u[M.value[2]]) + "  ", 1),
                  V[17] || (V[17] = B("span", { class: "caret" }, null, -1))
                ]),
                B("ul", A3, [
                  B("li", null, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[0] || (V[0] = (lt) => q(i).setCurrentSequence("ILC"))
                    }, wt(q(n)(l.I)) + ", " + wt(q(n)(l.L)) + ", " + wt(q(n)(l.C)), 1)
                  ]),
                  nt ? (bt(), Et("li", M3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[1] || (V[1] = (lt) => q(i).setCurrentSequence("LIC"))
                    }, wt(q(n)(l.L)) + ", " + wt(q(n)(l.I)) + ", " + wt(q(n)(l.C)), 1)
                  ])) : Xt("", !0),
                  nt ? (bt(), Et("li", T3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[2] || (V[2] = (lt) => q(i).setCurrentSequence("CLI"))
                    }, wt(q(n)(l.C)) + ", " + wt(q(n)(l.L)) + ", " + wt(q(n)(l.I)), 1)
                  ])) : Xt("", !0),
                  B("li", null, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[3] || (V[3] = (lt) => q(i).setCurrentSequence("ICL"))
                    }, wt(q(n)(l.I)) + ", " + wt(q(n)(l.C)) + ", " + wt(q(n)(l.L)), 1)
                  ]),
                  nt ? (bt(), Et("li", R3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[4] || (V[4] = (lt) => q(i).setCurrentSequence("LCI"))
                    }, wt(q(n)(l.L)) + ", " + wt(q(n)(l.C)) + ", " + wt(q(n)(l.I)), 1)
                  ])) : Xt("", !0),
                  nt ? (bt(), Et("li", O3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[5] || (V[5] = (lt) => q(i).setCurrentSequence("CIL"))
                    }, wt(q(n)(l.C)) + ", " + wt(q(n)(l.I)) + ", " + wt(q(n)(l.L)), 1)
                  ])) : Xt("", !0),
                  B("li", null, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[6] || (V[6] = (lt) => q(i).setCurrentSequence("IL"))
                    }, wt(q(n)(l.I)) + ", " + wt(q(n)(l.L)), 1)
                  ]),
                  nt ? (bt(), Et("li", P3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[7] || (V[7] = (lt) => q(i).setCurrentSequence("LI"))
                    }, wt(q(n)(l.L)) + ", " + wt(q(n)(l.I)), 1)
                  ])) : Xt("", !0),
                  B("li", null, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[8] || (V[8] = (lt) => q(i).setCurrentSequence("IC"))
                    }, wt(q(n)(l.I)) + ", " + wt(q(n)(l.C)), 1)
                  ]),
                  nt ? (bt(), Et("li", N3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[9] || (V[9] = (lt) => q(i).setCurrentSequence("CI"))
                    }, wt(q(n)(l.C)) + ", " + wt(q(n)(l.I)), 1)
                  ])) : Xt("", !0),
                  nt ? (bt(), Et("li", I3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[10] || (V[10] = (lt) => q(i).setCurrentSequence("LC"))
                    }, wt(q(n)(l.L)) + ", " + wt(q(n)(l.C)), 1)
                  ])) : Xt("", !0),
                  nt ? (bt(), Et("li", L3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[11] || (V[11] = (lt) => q(i).setCurrentSequence("CL"))
                    }, wt(q(n)(l.C)) + ", " + wt(q(n)(l.L)), 1)
                  ])) : Xt("", !0),
                  B("li", null, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[12] || (V[12] = (lt) => q(i).setCurrentSequence("I"))
                    }, wt(q(n)(l.I)), 1)
                  ]),
                  nt ? (bt(), Et("li", D3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[13] || (V[13] = (lt) => q(i).setCurrentSequence("L"))
                    }, wt(q(n)(l.L)), 1)
                  ])) : Xt("", !0),
                  nt ? (bt(), Et("li", F3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: V[14] || (V[14] = (lt) => q(i).setCurrentSequence("C"))
                    }, wt(q(n)(l.C)), 1)
                  ])) : Xt("", !0)
                ])
              ])), [
                [dt, q(n)("Select panel sequence")]
              ])
            ]),
            V[19] || (V[19] = Oe("    ", -1)),
            B("div", $3, [
              An((bt(), Et("span", U3, [
                B("button", {
                  id: "selectmeasure",
                  class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
                  name: "measure",
                  value: H.measure,
                  type: "button",
                  "data-bs-toggle": "dropdown",
                  "aria-expanded": "false"
                }, [
                  Oe(wt(q(n)(q(i).measures[E.value].label)) + "  ", 1),
                  V[18] || (V[18] = B("span", { class: "caret" }, null, -1))
                ], 8, z3),
                B("ul", B3, [
                  (bt(!0), Et(De, null, vn(G.value, (lt) => (bt(), Et("li", {
                    key: lt.name
                  }, [
                    lt.computed ? Xt("", !0) : (bt(), Et("a", {
                      key: 0,
                      href: "#",
                      class: "dropdown-item text-capitalize",
                      onClick: (st) => q(i).setCurrentMeasure(lt.name)
                    }, wt(q(n)(lt.label)), 9, j3))
                  ]))), 128))
                ])
              ])), [
                [dt, q(n)("Select panel measure")]
              ])
            ])
          ]),
          B("div", q3, [
            B("div", null, [
              An((bt(), Et("button", {
                type: "button",
                class: "btn btn-sm btn-primary me-1",
                onClick: U,
                "data-bs-placement": "top"
              }, [...V[20] || (V[20] = [
                B("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [dt, q(n)("set time horizon")]
              ]),
              An((bt(), Et("span", H3, [
                V[21] || (V[21] = B("button", {
                  type: "button",
                  class: "btn btn-sm btn-primary me-1",
                  "data-bs-toggle": "dropdown",
                  "aria-haspopup": "true",
                  "aria-expanded": "false"
                }, [
                  B("span", { class: "fa fa-star" })
                ], -1)),
                B("ul", V3, [
                  (bt(!0), Et(De, null, vn(k.value, (lt) => (bt(), Et("li", { key: lt }, [
                    B("a", {
                      class: "dropdown-item",
                      onClick: (st) => J(lt)
                    }, [
                      Oe(wt(lt) + " ", 1),
                      B("div", Y3, [
                        B("span", {
                          class: "fa fa-trash-o",
                          onClick: (st) => F(lt)
                        }, null, 8, K3)
                      ])
                    ], 8, W3)
                  ]))), 128)),
                  B("li", null, [
                    B("a", X3, [
                      B("button", {
                        id: "favoritesave",
                        onClick: V[15] || (V[15] = (lt) => D()),
                        type: "button",
                        class: "flex-fill btn btn-primary btn-sm me-1 text-capitalize aaa"
                      }, wt(q(n)("save")), 1),
                      B("input", {
                        class: "form-control form-control-sm",
                        id: "favoritename",
                        onInput: V[16] || (V[16] = (...lt) => H.checkFavorite && H.checkFavorite(...lt)),
                        type: "text",
                        size: "15"
                      }, null, 32)
                    ])
                  ])
                ])
              ])), [
                [dt, q(n)("Bookmark your favorite report configurations")]
              ]),
              An((bt(), Et("button", {
                type: "button",
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: Z,
                "data-bs-placement": "top"
              }, [...V[22] || (V[22] = [
                B("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [dt, q(n)("Import CSV or Excel file")]
              ]),
              An((bt(), Et("button", {
                type: "button",
                class: "btn btn-sm btn-primary me-1",
                onClick: $,
                "data-bs-placement": "top"
              }, [...V[23] || (V[23] = [
                B("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [dt, q(n)("Customize")]
              ])
            ])
          ])
        ]),
        M.value && E.value && I.value ? (bt(), Et("div", {
          key: 0,
          class: "row resizable",
          id: "data-row",
          style: Xo([{ "max-height": "50vh", "min-height": "150px" }, { height: I.value - 31 + "px" }]),
          ref_key: "resizableContainer",
          ref: h
        }, [
          (bt(!0), Et(De, null, vn(M.value, (lt) => (bt(), Et("div", {
            class: an({
              "col-sm-12": M.value.length === 1,
              "col-sm-6": M.value.length === 2,
              "col-sm-4": M.value.length === 3
            }),
            key: lt
          }, [
            B("div", null, [
              lt ? (bt(), Dn(v3, {
                key: 0,
                panelid: lt
              }, null, 8, ["panelid"])) : Xt("", !0)
            ])
          ], 2))), 128))
        ], 4)) : Xt("", !0),
        B("div", G3, [
          B("div", {
            id: "resize-handle",
            ref_key: "resizeHandle",
            ref: m,
            class: "fa fa-bars handle col",
            style: { display: "block", "text-align": "center", clear: "both", "touch-action": "none" },
            onMousedown: it
          }, null, 544)
        ]),
        Zn(w3, {
          ref_key: "customizeGridRef",
          ref: _
        }, null, 512)
      ]);
    };
  }
}, Q3 = { class: "card" }, Z3 = { class: "card-header" }, tw = {
  class: "card-title text-capitalize mb-0",
  translate: ""
}, ew = { class: "" }, nw = { class: "card-body" }, rw = { class: "table-responsive" }, ow = { class: "table table-borderless table-sm table-hover" }, iw = {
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
    const { t: n, locale: i } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), l = Un(), u = e, h = u.panelid === "I" ? "item" : u.panelid === "L" ? "location" : "customer";
    return (m, b) => (bt(), Et("div", Q3, [
      B("div", Z3, [
        B("h5", tw, [
          B("span", ew, wt(q(n)(q(h))), 1)
        ])
      ]),
      B("div", nw, [
        B("div", rw, [
          B("table", ow, [
            B("tbody", null, [
              (bt(!0), Et(De, null, vn(q(l)[q(h)], (_, E) => (bt(), Et("tr", { key: E }, [
                E === "Name" && (q(i) === "en" || q(i) === "de") ? (bt(), Et("td", iw, wt(E) + ": ", 1)) : Xt("", !0),
                E === "Name" && (q(i) === "en" || q(i) === "de") ? (bt(), Et("td", sw, wt(_), 1)) : Xt("", !0),
                E !== "Name" ? (bt(), Et("td", aw, wt(E) + ": ", 1)) : Xt("", !0),
                E !== "Name" ? (bt(), Et("td", lw, wt(_), 1)) : Xt("", !0)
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
    const n = Un(), i = Ie(() => n.currentSequence);
    return (l, u) => (bt(), Et("div", uw, [
      (bt(!0), Et(De, null, vn(i.value, (h) => (bt(), Et("div", {
        class: "col-sm-4",
        key: h
      }, [
        B("div", null, [
          h ? (bt(), Dn(cw, {
            key: 0,
            panelid: h
          }, null, 8, ["panelid"])) : Xt("", !0)
        ])
      ]))), 128))
    ]));
  }
}, dw = { class: "card" }, pw = { class: "card-header" }, hw = { class: "card-title text-capitalize mb-0" }, mw = { class: "" }, gw = { class: "card-body" }, bw = { style: { "vertical-align": "top", padding: "15px" } }, yw = ["disabled"], _w = { class: "" }, vw = { class: "mb-3 pristine valid" }, ww = {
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
}, kw = ["onClick"], xw = { class: "ng-binding ng-scope" }, Cw = ["value"], Aw = ["value", "min"], Mw = { class: "radio mb-3" }, Tw = ["checked", "value"], Rw = ["value"], Ow = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, Pw = {
  key: 0,
  class: "radio mb-3"
}, Nw = ["checked"], Iw = ["value"], Lw = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, Dw = {
  key: 1,
  class: "radio mb-3"
}, Fw = ["checked"], $w = ["value"], Uw = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, zw = {
  __name: "ForecastEditFormCard",
  setup(e) {
    const { t: n } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Un();
    let l = He(!1);
    const u = He({
      setTo: "",
      increaseBy: "",
      increaseByPercent: ""
    }), h = Ie(() => Object.values(i.measures).filter((U) => U.editable).sort((U, Z) => U.label.localeCompare(Z.label)));
    ni(() => {
      var U;
      h.value.length > 0 && !((U = i.editForm.selectedMeasure) != null && U.label) && (i.editForm.selectedMeasure = h.value[0]), i.editForm.mode = "set";
    });
    function m(U, Z) {
      return ns(Z) ? (u.value[U] = "", !0) : (u.value[U] = "Please enter a valid number", !1);
    }
    function b(U) {
      i.setEditFormValues("selectedMeasure", U), nt();
    }
    function _(U) {
      i.setEditFormValues("startDate", U.target.value), nt();
    }
    function E(U) {
      i.setEditFormValues("endDate", U.target.value), nt();
    }
    function M(U) {
      i.setEditFormValues("mode", U), nt();
    }
    const k = Dl((U, Z) => {
      var $, D;
      Z !== "" && ((($ = i.editForm.selectedMeasure) == null ? void 0 : $.formatter) === "number" || ((D = i.editForm.selectedMeasure) == null ? void 0 : D.formatter) === "currency" ? (m(U, Z), i.setEditFormValues(U, parseFloat(Z))) : i.setEditFormValues(U, Z), nt());
    }, 300);
    function I(U, Z) {
      k(U, Z);
    }
    function G() {
      i.applyForecastChanges();
    }
    function nt() {
      var $;
      if ((($ = i.editForm.selectedMeasure) == null ? void 0 : $.label) === void 0) {
        l.value = !1;
        return;
      }
      let U = !1;
      switch (i.editForm.mode) {
        case "set":
          U = ns(i.editForm.setTo) && parseFloat(i.editForm.setTo) >= 0;
          break;
        case "increase":
          U = ns(i.editForm.increaseBy);
          break;
        case "increasePercent":
          U = ns(i.editForm.increaseByPercent);
          break;
        default:
          U = !1;
          break;
      }
      const Z = Object.values(u.value).some(
        (D) => D !== ""
      );
      l.value = U && !Z, i.preselectedBucketIndexes.value = i.getBucketIndexesFromFormDates();
    }
    return (U, Z) => {
      var $, D, J, F, it;
      return bt(), Et("div", dw, [
        B("div", pw, [
          B("h5", hw, [
            B("span", mw, wt(q(n)("edit")), 1)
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
                    onClick: Z[0] || (Z[0] = (et) => G()),
                    class: "btn btn-primary",
                    disabled: !q(l)
                  }, [
                    B("span", _w, wt(q(n)("Apply")), 1)
                  ], 8, yw)
                ]),
                B("td", null, [
                  B("form", vw, [
                    Oe(wt(q(n)("Update")) + " ", 1),
                    B("div", ww, [
                      B("button", Ew, [
                        Oe(wt((($ = q(i).editForm.selectedMeasure) == null ? void 0 : $.label) || q(n)("select measure")) + "  ", 1),
                        Z[10] || (Z[10] = B("span", { class: "caret" }, null, -1))
                      ]),
                      B("ul", Sw, [
                        (bt(!0), Et(De, null, vn(h.value, (et) => (bt(), Et("li", {
                          key: et.label
                        }, [
                          B("a", {
                            class: "dropdown-item",
                            onClick: (H) => b(et),
                            href: "#"
                          }, [
                            B("span", xw, wt(et.label), 1)
                          ], 8, kw)
                        ]))), 128))
                      ])
                    ]),
                    Oe("  " + wt(q(n)("from")) + "  ", 1),
                    B("input", {
                      id: "editstartdate",
                      type: "date",
                      class: "form-control d-inline w-auto pristine untouched valid not-empty",
                      value: q(i).editForm.startDate,
                      onInput: _
                    }, null, 40, Cw),
                    Oe("  " + wt(q(n)("till")) + "  ", 1),
                    B("input", {
                      id: "editenddate",
                      type: "date",
                      class: "form-control d-inline w-auto pristine untouched valid not-empty",
                      value: q(i).editForm.endDate,
                      onInput: E,
                      min: q(i).editForm.startDate
                    }, null, 40, Aw)
                  ]),
                  B("div", Mw, [
                    B("label", null, [
                      B("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: q(i).editForm.mode === "set",
                        onChange: Z[1] || (Z[1] = (et) => M("set")),
                        name: "optradio",
                        value: U.set
                      }, null, 40, Tw),
                      Oe(" " + wt(q(n)("Set to")) + " ", 1),
                      B("input", {
                        id: "editset",
                        type: "text",
                        class: an(["form-control d-inline pristine untouched valid empty", { "is-invalid": u.value.setTo }]),
                        value: q(i).editForm.setTo,
                        onInput: Z[2] || (Z[2] = (et) => I("setTo", et.target.value)),
                        onFocus: Z[3] || (Z[3] = (et) => M("set")),
                        style: { width: "8rem" }
                      }, null, 42, Rw)
                    ]),
                    u.value.setTo ? (bt(), Et("div", Ow, wt(u.value.setTo), 1)) : Xt("", !0)
                  ]),
                  ((D = q(i).editForm.selectedMeasure) == null ? void 0 : D.formatter) == "number" || ((J = q(i).editForm.selectedMeasure) == null ? void 0 : J.formatter) == "currency" ? (bt(), Et("div", Pw, [
                    B("label", null, [
                      B("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: q(i).editForm.mode === "increase",
                        onChange: Z[4] || (Z[4] = (et) => M("increase")),
                        name: "optradio",
                        value: "increase"
                      }, null, 40, Nw),
                      Oe(" " + wt(q(n)("Increase by")) + " ", 1),
                      B("input", {
                        type: "text",
                        class: an(["form-control d-inline pristine untouched valid empty", { "is-invalid": u.value.increaseBy }]),
                        value: q(i).editForm.increaseBy,
                        onInput: Z[5] || (Z[5] = (et) => I("increaseBy", et.target.value)),
                        onFocus: Z[6] || (Z[6] = (et) => M("increase")),
                        style: { width: "8rem" }
                      }, null, 42, Iw)
                    ]),
                    u.value.increaseBy ? (bt(), Et("div", Lw, wt(u.value.increaseBy), 1)) : Xt("", !0)
                  ])) : Xt("", !0),
                  ((F = q(i).editForm.selectedMeasure) == null ? void 0 : F.formatter) == "number" || ((it = q(i).editForm.selectedMeasure) == null ? void 0 : it.formatter) == "currency" ? (bt(), Et("div", Dw, [
                    B("label", null, [
                      B("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: q(i).editForm.mode === "increasePercent",
                        onChange: Z[7] || (Z[7] = (et) => M("increasePercent")),
                        name: "optradio",
                        value: "increasePercent"
                      }, null, 40, Fw),
                      Oe(" " + wt(q(n)("Increase by")) + " ", 1),
                      B("input", {
                        type: "text",
                        class: an(["form-control d-inline pristine untouched valid empty", {
                          "is-invalid": u.value.increaseByPercent
                        }]),
                        value: q(i).editForm.increaseByPercent,
                        onInput: Z[8] || (Z[8] = (et) => I("increaseByPercent", et.target.value)),
                        onFocus: Z[9] || (Z[9] = (et) => M("increasePercent")),
                        style: { width: "3rem" }
                      }, null, 42, $w),
                      Z[11] || (Z[11] = Oe(" % ", -1))
                    ]),
                    u.value.increaseByPercent ? (bt(), Et("div", Uw, wt(u.value.increaseByPercent), 1)) : Xt("", !0)
                  ])) : Xt("", !0)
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
}, Hw = { class: "card-body" }, Vw = { class: "table table-borderless" }, Ww = { style: { "white-space": "nowrap" } }, Yw = {
  key: 0,
  class: "dropdown d-inline w-auto"
}, Kw = { class: "d-inline-block" }, Xw = {
  class: "dropdown-item text-capitalize",
  id: "automatic",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, Gw = {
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
}, o2 = { class: "ng-binding" }, i2 = { key: 1 }, s2 = {
  translate: "",
  style: { "white-space": "nowrap" }
}, a2 = { class: "ng-binding" }, l2 = {
  __name: "ForecastParametersCard",
  setup(e) {
    const { t: n } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Un(), l = Ie(() => i.forecastAttributes);
    let u = Ie(
      () => l.value.oldForecastmethod !== l.value.forecastmethod
    );
    return (h, m) => {
      const b = ri("tooltip");
      return bt(), Et("div", Bw, [
        B("div", jw, [
          B("h5", qw, [
            B("span", null, wt(q(n)("parameters")), 1)
          ])
        ]),
        B("div", Hw, [
          B("table", Vw, [
            B("tbody", null, [
              B("tr", null, [
                B("td", Ww, [
                  B("span", null, wt(q(n)("Forecast method")), 1)
                ]),
                B("td", null, [
                  l.value.forecastmethod ? (bt(), Et("div", Yw, [
                    An((bt(), Et("span", Kw, [
                      B("button", {
                        style: Xo(
                          q(u) ? "background-color: #ff5252 !important; box-shadow: none !important;" : ""
                        ),
                        class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
                        name: "forecastmethod",
                        id: "forecastmethodbutton",
                        "aria-expanded": "false",
                        type: "button",
                        "data-bs-toggle": "dropdown",
                        "data-bs-auto-close": "true"
                      }, wt(q(n)(l.value.forecastmethod)) + "   ", 5),
                      B("ul", {
                        class: an([
                          l.value.forecastmethod === "aggregate" ? "d-none" : "",
                          "dropdown-menu"
                        ]),
                        "aria-labelledby": "forecastmethodbutton"
                      }, [
                        B("li", {
                          onClick: m[0] || (m[0] = (_) => q(i).setForecastMethod("automatic"))
                        }, [
                          B("a", Xw, [
                            B("span", null, wt(q(n)("Automatic")), 1)
                          ])
                        ]),
                        B("li", {
                          onClick: m[1] || (m[1] = (_) => q(i).setForecastMethod("constant"))
                        }, [
                          B("a", Gw, [
                            B("span", null, wt(q(n)("Constant")), 1)
                          ])
                        ]),
                        B("li", {
                          onClick: m[2] || (m[2] = (_) => q(i).setForecastMethod("trend"))
                        }, [
                          B("a", Jw, [
                            B("span", null, wt(q(n)("Trend")), 1)
                          ])
                        ]),
                        B("li", {
                          onClick: m[3] || (m[3] = (_) => q(i).setForecastMethod("seasonal"))
                        }, [
                          B("a", Qw, [
                            B("span", null, wt(q(n)("Seasonal")), 1)
                          ])
                        ]),
                        B("li", {
                          onClick: m[4] || (m[4] = (_) => q(i).setForecastMethod("intermittent"))
                        }, [
                          B("a", Zw, [
                            B("span", null, wt(q(n)("Intermittent")), 1)
                          ])
                        ]),
                        B("li", {
                          onClick: m[5] || (m[5] = (_) => q(i).setForecastMethod("moving average"))
                        }, [
                          B("a", t2, [
                            B("span", null, wt(q(n)("Moving average")), 1)
                          ])
                        ]),
                        B("li", {
                          onClick: m[6] || (m[6] = (_) => q(i).setForecastMethod("manual"))
                        }, [
                          B("a", e2, [
                            B("span", null, wt(q(n)("Manual")), 1)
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
                  ])) : Xt("", !0)
                ])
              ]),
              l.value.forecastmethod !== "aggregate" ? (bt(), Et("tr", n2, [
                B("td", r2, [
                  B("span", null, wt(q(n)("Selected forecast method")), 1)
                ]),
                B("td", o2, wt(q(n)(l.value.forecast_out_method)), 1)
              ])) : Xt("", !0),
              l.value.forecastmethod !== "aggregate" ? (bt(), Et("tr", i2, [
                B("td", s2, [
                  B("span", null, wt(q(n)("Estimated forecast error")), 1)
                ]),
                B("td", a2, wt(q(n)(l.value.forecast_out_smape)) + " % ", 1)
              ])) : Xt("", !0)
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
var ll = { exports: {} }, Ld;
function u2() {
  return Ld || (Ld = 1, (function(e) {
    (function() {
      var n = {
        version: "3.5.17"
      }, i = [].slice, l = function(t) {
        return i.call(t);
      }, u = this.document;
      function h(t) {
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
            for (var o = r.length, s = new Array(o); o--; ) s[o] = r[o];
            return s;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), u)
        try {
          u.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var b = this.Element.prototype, _ = b.setAttribute, E = b.setAttributeNS, M = this.CSSStyleDeclaration.prototype, k = M.setProperty;
          b.setAttribute = function(r, o) {
            _.call(this, r, o + "");
          }, b.setAttributeNS = function(r, o, s) {
            E.call(this, r, o, s + "");
          }, M.setProperty = function(r, o, s) {
            k.call(this, r, o + "", s);
          };
        }
      n.ascending = I;
      function I(t, r) {
        return t < r ? -1 : t > r ? 1 : t >= r ? 0 : NaN;
      }
      n.descending = function(t, r) {
        return r < t ? -1 : r > t ? 1 : r >= t ? 0 : NaN;
      }, n.min = function(t, r) {
        var o = -1, s = t.length, a, c;
        if (arguments.length === 1) {
          for (; ++o < s; ) if ((c = t[o]) != null && c >= c) {
            a = c;
            break;
          }
          for (; ++o < s; ) (c = t[o]) != null && a > c && (a = c);
        } else {
          for (; ++o < s; ) if ((c = r.call(t, t[o], o)) != null && c >= c) {
            a = c;
            break;
          }
          for (; ++o < s; ) (c = r.call(t, t[o], o)) != null && a > c && (a = c);
        }
        return a;
      }, n.max = function(t, r) {
        var o = -1, s = t.length, a, c;
        if (arguments.length === 1) {
          for (; ++o < s; ) if ((c = t[o]) != null && c >= c) {
            a = c;
            break;
          }
          for (; ++o < s; ) (c = t[o]) != null && c > a && (a = c);
        } else {
          for (; ++o < s; ) if ((c = r.call(t, t[o], o)) != null && c >= c) {
            a = c;
            break;
          }
          for (; ++o < s; ) (c = r.call(t, t[o], o)) != null && c > a && (a = c);
        }
        return a;
      }, n.extent = function(t, r) {
        var o = -1, s = t.length, a, c, d;
        if (arguments.length === 1) {
          for (; ++o < s; ) if ((c = t[o]) != null && c >= c) {
            a = d = c;
            break;
          }
          for (; ++o < s; ) (c = t[o]) != null && (a > c && (a = c), d < c && (d = c));
        } else {
          for (; ++o < s; ) if ((c = r.call(t, t[o], o)) != null && c >= c) {
            a = d = c;
            break;
          }
          for (; ++o < s; ) (c = r.call(t, t[o], o)) != null && (a > c && (a = c), d < c && (d = c));
        }
        return [a, d];
      };
      function G(t) {
        return t === null ? NaN : +t;
      }
      function nt(t) {
        return !isNaN(t);
      }
      n.sum = function(t, r) {
        var o = 0, s = t.length, a, c = -1;
        if (arguments.length === 1)
          for (; ++c < s; ) nt(a = +t[c]) && (o += a);
        else
          for (; ++c < s; ) nt(a = +r.call(t, t[c], c)) && (o += a);
        return o;
      }, n.mean = function(t, r) {
        var o = 0, s = t.length, a, c = -1, d = s;
        if (arguments.length === 1)
          for (; ++c < s; ) nt(a = G(t[c])) ? o += a : --d;
        else
          for (; ++c < s; ) nt(a = G(r.call(t, t[c], c))) ? o += a : --d;
        if (d) return o / d;
      }, n.quantile = function(t, r) {
        var o = (t.length - 1) * r + 1, s = Math.floor(o), a = +t[s - 1], c = o - s;
        return c ? a + c * (t[s] - a) : a;
      }, n.median = function(t, r) {
        var o = [], s = t.length, a, c = -1;
        if (arguments.length === 1)
          for (; ++c < s; ) nt(a = G(t[c])) && o.push(a);
        else
          for (; ++c < s; ) nt(a = G(r.call(t, t[c], c))) && o.push(a);
        if (o.length) return n.quantile(o.sort(I), 0.5);
      }, n.variance = function(t, r) {
        var o = t.length, s = 0, a, c, d = 0, f = -1, p = 0;
        if (arguments.length === 1)
          for (; ++f < o; )
            nt(a = G(t[f])) && (c = a - s, s += c / ++p, d += c * (a - s));
        else
          for (; ++f < o; )
            nt(a = G(r.call(t, t[f], f))) && (c = a - s, s += c / ++p, d += c * (a - s));
        if (p > 1) return d / (p - 1);
      }, n.deviation = function() {
        var t = n.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function U(t) {
        return {
          left: function(r, o, s, a) {
            for (arguments.length < 3 && (s = 0), arguments.length < 4 && (a = r.length); s < a; ) {
              var c = s + a >>> 1;
              t(r[c], o) < 0 ? s = c + 1 : a = c;
            }
            return s;
          },
          right: function(r, o, s, a) {
            for (arguments.length < 3 && (s = 0), arguments.length < 4 && (a = r.length); s < a; ) {
              var c = s + a >>> 1;
              t(r[c], o) > 0 ? a = c : s = c + 1;
            }
            return s;
          }
        };
      }
      var Z = U(I);
      n.bisectLeft = Z.left, n.bisect = n.bisectRight = Z.right, n.bisector = function(t) {
        return U(t.length === 1 ? function(r, o) {
          return I(t(r), o);
        } : t);
      }, n.shuffle = function(t, r, o) {
        (s = arguments.length) < 3 && (o = t.length, s < 2 && (r = 0));
        for (var s = o - r, a, c; s; )
          c = Math.random() * s-- | 0, a = t[s + r], t[s + r] = t[c + r], t[c + r] = a;
        return t;
      }, n.permute = function(t, r) {
        for (var o = r.length, s = new Array(o); o--; ) s[o] = t[r[o]];
        return s;
      }, n.pairs = function(t) {
        for (var r = 0, o = t.length - 1, s = t[0], a = new Array(o < 0 ? 0 : o); r < o; ) a[r] = [s, s = t[++r]];
        return a;
      }, n.transpose = function(t) {
        if (!(c = t.length)) return [];
        for (var r = -1, o = n.min(t, $), s = new Array(o); ++r < o; )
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
        for (var r = t.length, o, s = -1, a = 0, c, d; ++s < r; ) a += t[s].length;
        for (c = new Array(a); --r >= 0; )
          for (d = t[r], o = d.length; --o >= 0; )
            c[--a] = d[o];
        return c;
      };
      var D = Math.abs;
      n.range = function(t, r, o) {
        if (arguments.length < 3 && (o = 1, arguments.length < 2 && (r = t, t = 0)), (r - t) / o === 1 / 0) throw new Error("infinite range");
        var s = [], a = J(D(o)), c = -1, d;
        if (t *= a, r *= a, o *= a, o < 0) for (; (d = t + o * ++c) > r; ) s.push(d / a);
        else for (; (d = t + o * ++c) < r; ) s.push(d / a);
        return s;
      };
      function J(t) {
        for (var r = 1; t * r % 1; ) r *= 10;
        return r;
      }
      function F(t, r) {
        for (var o in r)
          Object.defineProperty(t.prototype, o, {
            value: r[o],
            enumerable: !1
          });
      }
      n.map = function(t, r) {
        var o = new it();
        if (t instanceof it)
          t.forEach(function(f, p) {
            o.set(f, p);
          });
        else if (Array.isArray(t)) {
          var s = -1, a = t.length, c;
          if (arguments.length === 1) for (; ++s < a; ) o.set(s, t[s]);
          else for (; ++s < a; ) o.set(r.call(t, c = t[s], s), c);
        } else
          for (var d in t) o.set(d, t[d]);
        return o;
      };
      function it() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var et = "__proto__", H = "\0";
      F(it, {
        has: lt,
        get: function(t) {
          return this._[V(t)];
        },
        set: function(t, r) {
          return this._[V(t)] = r;
        },
        remove: st,
        keys: ht,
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
      function V(t) {
        return (t += "") === et || t[0] === H ? H + t : t;
      }
      function dt(t) {
        return (t += "")[0] === H ? t.slice(1) : t;
      }
      function lt(t) {
        return V(t) in this._;
      }
      function st(t) {
        return (t = V(t)) in this._ && delete this._[t];
      }
      function ht() {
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
        var t = {}, r = [], o = [], s, a;
        function c(f, p, g) {
          if (g >= r.length) return a ? a.call(t, p) : s ? p.sort(s) : p;
          for (var y = -1, v = p.length, w = r[g++], C, N, S, x = new it(), A; ++y < v; )
            (A = x.get(C = w(N = p[y]))) ? A.push(N) : x.set(C, [N]);
          return f ? (N = f(), S = function(L, T) {
            N.set(L, c(f, T, g));
          }) : (N = {}, S = function(L, T) {
            N[L] = c(f, T, g);
          }), x.forEach(S), N;
        }
        function d(f, p) {
          if (p >= r.length) return f;
          var g = [], y = o[p++];
          return f.forEach(function(v, w) {
            g.push({
              key: v,
              values: d(w, p)
            });
          }), y ? g.sort(function(v, w) {
            return y(v.key, w.key);
          }) : g;
        }
        return t.map = function(f, p) {
          return c(p, f, 0);
        }, t.entries = function(f) {
          return d(c(n.map, f, 0), 0);
        }, t.key = function(f) {
          return r.push(f), t;
        }, t.sortKeys = function(f) {
          return o[r.length - 1] = f, t;
        }, t.sortValues = function(f) {
          return s = f, t;
        }, t.rollup = function(f) {
          return a = f, t;
        }, t;
      }, n.set = function(t) {
        var r = new It();
        if (t) for (var o = 0, s = t.length; o < s; ++o) r.add(t[o]);
        return r;
      };
      function It() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      F(It, {
        has: lt,
        add: function(t) {
          return this._[V(t += "")] = !0, t;
        },
        remove: st,
        values: ht,
        size: Mt,
        empty: Ct,
        forEach: function(t) {
          for (var r in this._) t.call(this, dt(r));
        }
      }), n.behavior = {};
      function Dt(t) {
        return t;
      }
      n.rebind = function(t, r) {
        for (var o = 1, s = arguments.length, a; ++o < s; ) t[a = arguments[o]] = ue(t, r, r[a]);
        return t;
      };
      function ue(t, r, o) {
        return function() {
          var s = o.apply(r, arguments);
          return s === r ? t : s;
        };
      }
      function Se(t, r) {
        if (r in t) return r;
        r = r.charAt(0).toUpperCase() + r.slice(1);
        for (var o = 0, s = oe.length; o < s; ++o) {
          var a = oe[o] + r;
          if (a in t) return a;
        }
      }
      var oe = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function Kt() {
      }
      n.dispatch = function() {
        for (var t = new te(), r = -1, o = arguments.length; ++r < o; ) t[arguments[r]] = Be(t);
        return t;
      };
      function te() {
      }
      te.prototype.on = function(t, r) {
        var o = t.indexOf("."), s = "";
        if (o >= 0 && (s = t.slice(o + 1), t = t.slice(0, o)), t) return arguments.length < 2 ? this[t].on(s) : this[t].on(s, r);
        if (arguments.length === 2) {
          if (r == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(s, null);
          return this;
        }
      };
      function Be(t) {
        var r = [], o = new it();
        function s() {
          for (var a = r, c = -1, d = a.length, f; ++c < d; ) (f = a[c].on) && f.apply(this, arguments);
          return t;
        }
        return s.on = function(a, c) {
          var d = o.get(a), f;
          return arguments.length < 2 ? d && d.on : (d && (d.on = null, r = r.slice(0, f = r.indexOf(d)).concat(r.slice(f + 1)), o.remove(a)), c && r.push(o.set(a, {
            on: c
          })), t);
        }, s;
      }
      n.event = null;
      function Ut() {
        n.event.preventDefault();
      }
      function ne() {
        for (var t = n.event, r; r = t.sourceEvent; ) t = r;
        return t;
      }
      function qt(t) {
        for (var r = new te(), o = 0, s = arguments.length; ++o < s; ) r[arguments[o]] = Be(r);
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
        return t.replace(ee, "\\$&");
      };
      var ee = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, Ee = {}.__proto__ ? function(t, r) {
        t.__proto__ = r;
      } : function(t, r) {
        for (var o in r) t[o] = r[o];
      };
      function Qt(t) {
        return Ee(t, $t), t;
      }
      var Zt = function(t, r) {
        return r.querySelector(t);
      }, Yt = function(t, r) {
        return r.querySelectorAll(t);
      }, ye = function(t, r) {
        var o = t.matches || t[Se(t, "matchesSelector")];
        return ye = function(s, a) {
          return o.call(s, a);
        }, ye(t, r);
      };
      typeof Sizzle == "function" && (Zt = function(t, r) {
        return Sizzle(t, r)[0] || null;
      }, Yt = Sizzle, ye = Sizzle.matchesSelector), n.selection = function() {
        return n.select(u.documentElement);
      };
      var $t = n.selection.prototype = [];
      $t.select = function(t) {
        var r = [], o, s, a, c;
        t = _e(t);
        for (var d = -1, f = this.length; ++d < f; ) {
          r.push(o = []), o.parentNode = (a = this[d]).parentNode;
          for (var p = -1, g = a.length; ++p < g; )
            (c = a[p]) ? (o.push(s = t.call(c, c.__data__, p, d)), s && "__data__" in c && (s.__data__ = c.__data__)) : o.push(null);
        }
        return Qt(r);
      };
      function _e(t) {
        return typeof t == "function" ? t : function() {
          return Zt(t, this);
        };
      }
      $t.selectAll = function(t) {
        var r = [], o, s;
        t = cn(t);
        for (var a = -1, c = this.length; ++a < c; )
          for (var d = this[a], f = -1, p = d.length; ++f < p; )
            (s = d[f]) && (r.push(o = l(t.call(s, s.__data__, f, a))), o.parentNode = s);
        return Qt(r);
      };
      function cn(t) {
        return typeof t == "function" ? t : function() {
          return Yt(t, this);
        };
      }
      var $e = "http://www.w3.org/1999/xhtml", Ge = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: $e,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      n.ns = {
        prefix: Ge,
        qualify: function(t) {
          var r = t.indexOf(":"), o = t;
          return r >= 0 && (o = t.slice(0, r)) !== "xmlns" && (t = t.slice(r + 1)), Ge.hasOwnProperty(o) ? {
            space: Ge[o],
            local: t
          } : t;
        }
      }, $t.attr = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var o = this.node();
            return t = n.ns.qualify(t), t.local ? o.getAttributeNS(t.space, t.local) : o.getAttribute(t);
          }
          for (r in t) this.each(Je(r, t[r]));
          return this;
        }
        return this.each(Je(t, r));
      };
      function Je(t, r) {
        t = n.ns.qualify(t);
        function o() {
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
          var p = r.apply(this, arguments);
          p == null ? this.removeAttribute(t) : this.setAttribute(t, p);
        }
        function f() {
          var p = r.apply(this, arguments);
          p == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, p);
        }
        return r == null ? t.local ? s : o : typeof r == "function" ? t.local ? f : d : t.local ? c : a;
      }
      function Me(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      $t.classed = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var o = this.node(), s = (t = z(t)).length, a = -1;
            if (r = o.classList) {
              for (; ++a < s; ) if (!r.contains(t[a])) return !1;
            } else
              for (r = o.getAttribute("class"); ++a < s; ) if (!P(t[a]).test(r)) return !1;
            return !0;
          }
          for (r in t) this.each(ct(r, t[r]));
          return this;
        }
        return this.each(ct(t, r));
      };
      function P(t) {
        return new RegExp("(?:^|\\s+)" + n.requote(t) + "(?:\\s+|$)", "g");
      }
      function z(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function ct(t, r) {
        t = z(t).map(Ot);
        var o = t.length;
        function s() {
          for (var c = -1; ++c < o; ) t[c](this, r);
        }
        function a() {
          for (var c = -1, d = r.apply(this, arguments); ++c < o; ) t[c](this, d);
        }
        return typeof r == "function" ? a : s;
      }
      function Ot(t) {
        var r = P(t);
        return function(o, s) {
          if (a = o.classList) return s ? a.add(t) : a.remove(t);
          var a = o.getAttribute("class") || "";
          s ? (r.lastIndex = 0, r.test(a) || o.setAttribute("class", Me(a + " " + t))) : o.setAttribute("class", Me(a.replace(r, " ")));
        };
      }
      $t.style = function(t, r, o) {
        var s = arguments.length;
        if (s < 3) {
          if (typeof t != "string") {
            s < 2 && (r = "");
            for (o in t) this.each(Ht(o, t[o], r));
            return this;
          }
          if (s < 2) {
            var a = this.node();
            return m(a).getComputedStyle(a, null).getPropertyValue(t);
          }
          o = "";
        }
        return this.each(Ht(t, r, o));
      };
      function Ht(t, r, o) {
        function s() {
          this.style.removeProperty(t);
        }
        function a() {
          this.style.setProperty(t, r, o);
        }
        function c() {
          var d = r.apply(this, arguments);
          d == null ? this.style.removeProperty(t) : this.style.setProperty(t, d, o);
        }
        return r == null ? s : typeof r == "function" ? c : a;
      }
      $t.property = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (r in t) this.each(zt(r, t[r]));
          return this;
        }
        return this.each(zt(t, r));
      };
      function zt(t, r) {
        function o() {
          delete this[t];
        }
        function s() {
          this[t] = r;
        }
        function a() {
          var c = r.apply(this, arguments);
          c == null ? delete this[t] : this[t] = c;
        }
        return r == null ? o : typeof r == "function" ? a : s;
      }
      $t.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var r = t.apply(this, arguments);
          this.textContent = r ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, $t.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var r = t.apply(this, arguments);
          this.innerHTML = r ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, $t.append = function(t) {
        return t = re(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function re(t) {
        function r() {
          var s = this.ownerDocument, a = this.namespaceURI;
          return a === $e && s.documentElement.namespaceURI === $e ? s.createElement(t) : s.createElementNS(a, t);
        }
        function o() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = n.ns.qualify(t)).local ? o : r;
      }
      $t.insert = function(t, r) {
        return t = re(t), r = _e(r), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), r.apply(this, arguments) || null);
        });
      }, $t.remove = function() {
        return this.each(de);
      };
      function de() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      $t.data = function(t, r) {
        var o = -1, s = this.length, a, c;
        if (!arguments.length) {
          for (t = new Array(s = (a = this[0]).length); ++o < s; )
            (c = a[o]) && (t[o] = c.__data__);
          return t;
        }
        function d(y, v) {
          var w, C = y.length, N = v.length, S = Math.min(C, N), x = new Array(N), A = new Array(N), L = new Array(C), T, O;
          if (r) {
            var Q = new it(), X = new Array(C), K;
            for (w = -1; ++w < C; )
              (T = y[w]) && (Q.has(K = r.call(T, T.__data__, w)) ? L[w] = T : Q.set(K, T), X[w] = K);
            for (w = -1; ++w < N; )
              (T = Q.get(K = r.call(v, O = v[w], w))) ? T !== !0 && (x[w] = T, T.__data__ = O) : A[w] = ut(O), Q.set(K, !0);
            for (w = -1; ++w < C; )
              w in X && Q.get(X[w]) !== !0 && (L[w] = y[w]);
          } else {
            for (w = -1; ++w < S; )
              T = y[w], O = v[w], T ? (T.__data__ = O, x[w] = T) : A[w] = ut(O);
            for (; w < N; ++w)
              A[w] = ut(v[w]);
            for (; w < C; ++w)
              L[w] = y[w];
          }
          A.update = x, A.parentNode = x.parentNode = L.parentNode = y.parentNode, f.push(A), p.push(x), g.push(L);
        }
        var f = En([]), p = Qt([]), g = Qt([]);
        if (typeof t == "function")
          for (; ++o < s; )
            d(a = this[o], t.call(a, a.parentNode.__data__, o));
        else
          for (; ++o < s; )
            d(a = this[o], t);
        return p.enter = function() {
          return f;
        }, p.exit = function() {
          return g;
        }, p;
      };
      function ut(t) {
        return {
          __data__: t
        };
      }
      $t.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, $t.filter = function(t) {
        var r = [], o, s, a;
        typeof t != "function" && (t = kt(t));
        for (var c = 0, d = this.length; c < d; c++) {
          r.push(o = []), o.parentNode = (s = this[c]).parentNode;
          for (var f = 0, p = s.length; f < p; f++)
            (a = s[f]) && t.call(a, a.__data__, f, c) && o.push(a);
        }
        return Qt(r);
      };
      function kt(t) {
        return function() {
          return ye(this, t);
        };
      }
      $t.order = function() {
        for (var t = -1, r = this.length; ++t < r; )
          for (var o = this[t], s = o.length - 1, a = o[s], c; --s >= 0; )
            (c = o[s]) && (a && a !== c.nextSibling && a.parentNode.insertBefore(c, a), a = c);
        return this;
      }, $t.sort = function(t) {
        t = ke.apply(this, arguments);
        for (var r = -1, o = this.length; ++r < o; ) this[r].sort(t);
        return this.order();
      };
      function ke(t) {
        return arguments.length || (t = I), function(r, o) {
          return r && o ? t(r.__data__, o.__data__) : !r - !o;
        };
      }
      $t.each = function(t) {
        return Gt(this, function(r, o, s) {
          t.call(r, r.__data__, o, s);
        });
      };
      function Gt(t, r) {
        for (var o = 0, s = t.length; o < s; o++)
          for (var a = t[o], c = 0, d = a.length, f; c < d; c++)
            (f = a[c]) && r(f, c, o);
        return t;
      }
      $t.call = function(t) {
        var r = l(arguments);
        return t.apply(r[0] = this, r), this;
      }, $t.empty = function() {
        return !this.node();
      }, $t.node = function() {
        for (var t = 0, r = this.length; t < r; t++)
          for (var o = this[t], s = 0, a = o.length; s < a; s++) {
            var c = o[s];
            if (c) return c;
          }
        return null;
      }, $t.size = function() {
        var t = 0;
        return Gt(this, function() {
          ++t;
        }), t;
      };
      function En(t) {
        return Ee(t, Sn), t;
      }
      var Sn = [];
      n.selection.enter = En, n.selection.enter.prototype = Sn, Sn.append = $t.append, Sn.empty = $t.empty, Sn.node = $t.node, Sn.call = $t.call, Sn.size = $t.size, Sn.select = function(t) {
        for (var r = [], o, s, a, c, d, f = -1, p = this.length; ++f < p; ) {
          a = (c = this[f]).update, r.push(o = []), o.parentNode = c.parentNode;
          for (var g = -1, y = c.length; ++g < y; )
            (d = c[g]) ? (o.push(a[g] = s = t.call(c.parentNode, d.__data__, g, f)), s.__data__ = d.__data__) : o.push(null);
        }
        return Qt(r);
      }, Sn.insert = function(t, r) {
        return arguments.length < 2 && (r = Wn(this)), $t.insert.call(this, t, r);
      };
      function Wn(t) {
        var r, o;
        return function(s, a, c) {
          var d = t[c].update, f = d.length, p;
          for (c != o && (o = c, r = 0), a >= r && (r = a + 1); !(p = d[r]) && ++r < f; ) ;
          return p;
        };
      }
      n.select = function(t) {
        var r;
        return typeof t == "string" ? (r = [Zt(t, u)], r.parentNode = u.documentElement) : (r = [t], r.parentNode = h(t)), Qt([r]);
      }, n.selectAll = function(t) {
        var r;
        return typeof t == "string" ? (r = l(Yt(t, u)), r.parentNode = u.documentElement) : (r = l(t), r.parentNode = null), Qt([r]);
      }, $t.on = function(t, r, o) {
        var s = arguments.length;
        if (s < 3) {
          if (typeof t != "string") {
            s < 2 && (r = !1);
            for (o in t) this.each(to(o, t[o], r));
            return this;
          }
          if (s < 2) return (s = this.node()["__on" + t]) && s._;
          o = !1;
        }
        return this.each(to(t, r, o));
      };
      function to(t, r, o) {
        var s = "__on" + t, a = t.indexOf("."), c = eo;
        a > 0 && (t = t.slice(0, a));
        var d = Cr.get(t);
        d && (t = d, c = ai);
        function f() {
          var y = this[s];
          y && (this.removeEventListener(t, y, y.$), delete this[s]);
        }
        function p() {
          var y = c(r, l(arguments));
          f.call(this), this.addEventListener(t, this[s] = y, y.$ = o), y._ = r;
        }
        function g() {
          var y = new RegExp("^__on([^.]+)" + n.requote(t) + "$"), v;
          for (var w in this)
            if (v = w.match(y)) {
              var C = this[w];
              this.removeEventListener(v[1], C, C.$), delete this[w];
            }
        }
        return a ? r ? p : f : r ? Kt : g;
      }
      var Cr = n.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      u && Cr.forEach(function(t) {
        "on" + t in u && Cr.remove(t);
      });
      function eo(t, r) {
        return function(o) {
          var s = n.event;
          n.event = o, r[0] = this.__data__;
          try {
            t.apply(this, r);
          } finally {
            n.event = s;
          }
        };
      }
      function ai(t, r) {
        var o = eo(t, r);
        return function(s) {
          var a = this, c = s.relatedTarget;
          (!c || c !== a && !(c.compareDocumentPosition(a) & 8)) && o.call(a, s);
        };
      }
      var Yn, Bs = 0;
      function zn(t) {
        var r = ".dragsuppress-" + ++Bs, o = "click" + r, s = n.select(m(t)).on("touchmove" + r, Ut).on("dragstart" + r, Ut).on("selectstart" + r, Ut);
        if (Yn == null && (Yn = "onselectstart" in t ? !1 : Se(t.style, "userSelect")), Yn) {
          var a = h(t).style, c = a[Yn];
          a[Yn] = "none";
        }
        return function(d) {
          if (s.on(r, null), Yn && (a[Yn] = c), d) {
            var f = function() {
              s.on(o, null);
            };
            s.on(o, function() {
              Ut(), f();
            }, !0), setTimeout(f, 0);
          }
        };
      }
      n.mouse = function(t) {
        return To(t, ne());
      };
      var Mo = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function To(t, r) {
        r.changedTouches && (r = r.changedTouches[0]);
        var o = t.ownerSVGElement || t;
        if (o.createSVGPoint) {
          var s = o.createSVGPoint();
          if (Mo < 0) {
            var a = m(t);
            if (a.scrollX || a.scrollY) {
              o = n.select("body").append("svg").style({
                position: "absolute",
                top: 0,
                left: 0,
                margin: 0,
                padding: 0,
                border: "none"
              }, "important");
              var c = o[0][0].getScreenCTM();
              Mo = !(c.f || c.e), o.remove();
            }
          }
          return Mo ? (s.x = r.pageX, s.y = r.pageY) : (s.x = r.clientX, s.y = r.clientY), s = s.matrixTransform(t.getScreenCTM().inverse()), [s.x, s.y];
        }
        var d = t.getBoundingClientRect();
        return [r.clientX - d.left - t.clientLeft, r.clientY - d.top - t.clientTop];
      }
      n.touch = function(t, r, o) {
        if (arguments.length < 3 && (o = r, r = ne().changedTouches), r) {
          for (var s = 0, a = r.length, c; s < a; ++s)
            if ((c = r[s]).identifier === o)
              return To(t, c);
        }
      }, n.behavior.drag = function() {
        var t = qt(a, "drag", "dragstart", "dragend"), r = null, o = c(Kt, n.mouse, m, "mousemove", "mouseup"), s = c(js, n.touch, Dt, "touchmove", "touchend");
        function a() {
          this.on("mousedown.drag", o).on("touchstart.drag", s);
        }
        function c(d, f, p, g, y) {
          return function() {
            var v = this, w = n.event.target.correspondingElement || n.event.target, C = v.parentNode, N = t.of(v, arguments), S = 0, x = d(), A = ".drag" + (x == null ? "" : "-" + x), L, T = n.select(p(w)).on(g + A, X).on(y + A, K), O = zn(w), Q = f(C, x);
            r ? (L = r.apply(v, arguments), L = [L.x - Q[0], L.y - Q[1]]) : L = [0, 0], N({
              type: "dragstart"
            });
            function X() {
              var W = f(C, x), at, pt;
              W && (at = W[0] - Q[0], pt = W[1] - Q[1], S |= at | pt, Q = W, N({
                type: "drag",
                x: W[0] + L[0],
                y: W[1] + L[1],
                dx: at,
                dy: pt
              }));
            }
            function K() {
              f(C, x) && (T.on(g + A, null).on(y + A, null), O(S), N({
                type: "dragend"
              }));
            }
          };
        }
        return a.origin = function(d) {
          return arguments.length ? (r = d, a) : r;
        }, n.rebind(a, t, "on");
      };
      function js() {
        return n.event.changedTouches[0].identifier;
      }
      n.touches = function(t, r) {
        return arguments.length < 2 && (r = ne().touches), r ? l(r).map(function(o) {
          var s = To(t, o);
          return s.identifier = o.identifier, s;
        }) : [];
      };
      var Rt = 1e-6, Ar = Rt * Rt, Vt = Math.PI, Y = 2 * Vt, mt = Y - Rt, tt = Vt / 2, j = Vt / 180, xt = 180 / Vt;
      function Ft(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function Bt(t, r, o) {
        return (r[0] - t[0]) * (o[1] - t[1]) - (r[1] - t[1]) * (o[0] - t[0]);
      }
      function le(t) {
        return t > 1 ? 0 : t < -1 ? Vt : Math.acos(t);
      }
      function ae(t) {
        return t > 1 ? tt : t < -1 ? -tt : Math.asin(t);
      }
      function Ye(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function un(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function pe(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function rn(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var Qe = Math.SQRT2, pr = 2, Mr = 4;
      n.interpolateZoom = function(t, r) {
        var o = t[0], s = t[1], a = t[2], c = r[0], d = r[1], f = r[2], p = c - o, g = d - s, y = p * p + g * g, v, w;
        if (y < Ar)
          w = Math.log(f / a) / Qe, v = function(L) {
            return [o + L * p, s + L * g, a * Math.exp(Qe * L * w)];
          };
        else {
          var C = Math.sqrt(y), N = (f * f - a * a + Mr * y) / (2 * a * pr * C), S = (f * f - a * a - Mr * y) / (2 * f * pr * C), x = Math.log(Math.sqrt(N * N + 1) - N), A = Math.log(Math.sqrt(S * S + 1) - S);
          w = (A - x) / Qe, v = function(L) {
            var T = L * w, O = un(x), Q = a / (pr * C) * (O * pe(Qe * T + x) - Ye(x));
            return [o + Q * p, s + Q * g, a * O / un(Qe * T + x)];
          };
        }
        return v.duration = w * 1e3, v;
      }, n.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, r, o, s, a = [960, 500], c = Ro, d = 250, f = 0, p = "mousedown.zoom", g = "mousemove.zoom", y = "mouseup.zoom", v, w = "touchstart.zoom", C, N = qt(T, "zoomstart", "zoom", "zoomend"), S, x, A, L;
        ie || (ie = "onwheel" in u ? (_t = function() {
          return -n.event.deltaY * (n.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in u ? (_t = function() {
          return n.event.wheelDelta;
        }, "mousewheel") : (_t = function() {
          return -n.event.detail;
        }, "MozMousePixelScroll"));
        function T(ot) {
          ot.on(p, St).on(ie + ".zoom", ft).on("dblclick.zoom", yt).on(w, rt);
        }
        T.event = function(ot) {
          ot.each(function() {
            var gt = N.of(this, arguments), Pt = t;
            Ur ? n.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, pt(gt);
            }).tween("zoom:zoom", function() {
              var jt = a[0], Wt = a[1], se = o ? o[0] : jt / 2, me = o ? o[1] : Wt / 2, dn = n.interpolateZoom([(se - t.x) / t.k, (me - t.y) / t.k, jt / t.k], [(se - Pt.x) / Pt.k, (me - Pt.y) / Pt.k, jt / Pt.k]);
              return function(gn) {
                var pn = dn(gn), xn = jt / pn[2];
                this.__chart__ = t = {
                  x: se - pn[0] * xn,
                  y: me - pn[1] * xn,
                  k: xn
                }, At(gt);
              };
            }).each("interrupt.zoom", function() {
              vt(gt);
            }).each("end.zoom", function() {
              vt(gt);
            }) : (this.__chart__ = t, pt(gt), At(gt), vt(gt));
          });
        }, T.translate = function(ot) {
          return arguments.length ? (t = {
            x: +ot[0],
            y: +ot[1],
            k: t.k
          }, at(), T) : [t.x, t.y];
        }, T.scale = function(ot) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, X(+ot), at(), T) : t.k;
        }, T.scaleExtent = function(ot) {
          return arguments.length ? (c = ot == null ? Ro : [+ot[0], +ot[1]], T) : c;
        }, T.center = function(ot) {
          return arguments.length ? (s = ot && [+ot[0], +ot[1]], T) : s;
        }, T.size = function(ot) {
          return arguments.length ? (a = ot && [+ot[0], +ot[1]], T) : a;
        }, T.duration = function(ot) {
          return arguments.length ? (d = +ot, T) : d;
        }, T.x = function(ot) {
          return arguments.length ? (x = ot, S = ot.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, T) : x;
        }, T.y = function(ot) {
          return arguments.length ? (L = ot, A = ot.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, T) : L;
        };
        function O(ot) {
          return [(ot[0] - t.x) / t.k, (ot[1] - t.y) / t.k];
        }
        function Q(ot) {
          return [ot[0] * t.k + t.x, ot[1] * t.k + t.y];
        }
        function X(ot) {
          t.k = Math.max(c[0], Math.min(c[1], ot));
        }
        function K(ot, gt) {
          gt = Q(gt), t.x += ot[0] - gt[0], t.y += ot[1] - gt[1];
        }
        function W(ot, gt, Pt, jt) {
          ot.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, X(Math.pow(2, jt)), K(o = gt, Pt), ot = n.select(ot), d > 0 && (ot = ot.transition().duration(d)), ot.call(T.event);
        }
        function at() {
          x && x.domain(S.range().map(function(ot) {
            return (ot - t.x) / t.k;
          }).map(S.invert)), L && L.domain(A.range().map(function(ot) {
            return (ot - t.y) / t.k;
          }).map(A.invert));
        }
        function pt(ot) {
          f++ || ot({
            type: "zoomstart"
          });
        }
        function At(ot) {
          at(), ot({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function vt(ot) {
          --f || (ot({
            type: "zoomend"
          }), o = null);
        }
        function St() {
          var ot = this, gt = N.of(ot, arguments), Pt = 0, jt = n.select(m(ot)).on(g, me).on(y, dn), Wt = O(n.mouse(ot)), se = zn(ot);
          Ji.call(ot), pt(gt);
          function me() {
            Pt = 1, K(n.mouse(ot), Wt), At(gt);
          }
          function dn() {
            jt.on(g, null).on(y, null), se(Pt), vt(gt);
          }
        }
        function rt() {
          var ot = this, gt = N.of(ot, arguments), Pt = {}, jt = 0, Wt, se = ".zoom-" + n.event.changedTouches[0].identifier, me = "touchmove" + se, dn = "touchend" + se, gn = [], pn = n.select(ot), xn = zn(ot);
          Cn(), pt(gt), pn.on(p, null).on(w, Cn);
          function sn() {
            var Hn = n.touches(ot);
            return Wt = t.k, Hn.forEach(function(tn) {
              tn.identifier in Pt && (Pt[tn.identifier] = O(tn));
            }), Hn;
          }
          function Cn() {
            var Hn = n.event.target;
            n.select(Hn).on(me, Br).on(dn, d0), gn.push(Hn);
            for (var tn = n.event.changedTouches, In = 0, Jn = tn.length; In < Jn; ++In)
              Pt[tn[In].identifier] = null;
            var Ln = sn(), bo = Date.now();
            if (Ln.length === 1) {
              if (bo - C < 500) {
                var jr = Ln[0];
                W(ot, jr, Pt[jr.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Ut();
              }
              C = bo;
            } else if (Ln.length > 1) {
              var jr = Ln[0], vr = Ln[1], es = jr[0] - vr[0], cf = jr[1] - vr[1];
              jt = es * es + cf * cf;
            }
          }
          function Br() {
            var Hn = n.touches(ot), tn, In, Jn, Ln;
            Ji.call(ot);
            for (var bo = 0, jr = Hn.length; bo < jr; ++bo, Ln = null)
              if (Jn = Hn[bo], Ln = Pt[Jn.identifier]) {
                if (In) break;
                tn = Jn, In = Ln;
              }
            if (Ln) {
              var vr = (vr = Jn[0] - tn[0]) * vr + (vr = Jn[1] - tn[1]) * vr, es = jt && Math.sqrt(vr / jt);
              tn = [(tn[0] + Jn[0]) / 2, (tn[1] + Jn[1]) / 2], In = [(In[0] + Ln[0]) / 2, (In[1] + Ln[1]) / 2], X(es * Wt);
            }
            C = null, K(tn, In), At(gt);
          }
          function d0() {
            if (n.event.touches.length) {
              for (var Hn = n.event.changedTouches, tn = 0, In = Hn.length; tn < In; ++tn)
                delete Pt[Hn[tn].identifier];
              for (var Jn in Pt)
                return void sn();
            }
            n.selectAll(gn).on(se, null), pn.on(p, St).on(w, rt), xn(), vt(gt);
          }
        }
        function ft() {
          var ot = N.of(this, arguments);
          v ? clearTimeout(v) : (Ji.call(this), r = O(o = s || n.mouse(this)), pt(ot)), v = setTimeout(function() {
            v = null, vt(ot);
          }, 50), Ut(), X(Math.pow(2, _t() * 2e-3) * t.k), K(o, r), At(ot);
        }
        function yt() {
          var ot = n.mouse(this), gt = Math.log(t.k) / Math.LN2;
          W(this, ot, O(ot), n.event.shiftKey ? Math.ceil(gt) - 1 : Math.floor(gt) + 1);
        }
        return n.rebind(T, N, "on");
      };
      var Ro = [0, 1 / 0], _t, ie;
      n.color = Ce;
      function Ce() {
      }
      Ce.prototype.toString = function() {
        return this.rgb() + "";
      }, n.hsl = Ze;
      function Ze(t, r, o) {
        return this instanceof Ze ? (this.h = +t, this.s = +r, void (this.l = +o)) : arguments.length < 2 ? t instanceof Ze ? new Ze(t.h, t.s, t.l) : rc("" + t, oc, Ze) : new Ze(t, r, o);
      }
      var fn = Ze.prototype = new Ce();
      fn.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ze(this.h, this.s, this.l / t);
      }, fn.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ze(this.h, this.s, t * this.l);
      }, fn.rgb = function() {
        return Tr(this.h, this.s, this.l);
      };
      function Tr(t, r, o) {
        var s, a;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, r = isNaN(r) || r < 0 ? 0 : r > 1 ? 1 : r, o = o < 0 ? 0 : o > 1 ? 1 : o, a = o <= 0.5 ? o * (1 + r) : o + r - o * r, s = 2 * o - a;
        function c(f) {
          return f > 360 ? f -= 360 : f < 0 && (f += 360), f < 60 ? s + (a - s) * f / 60 : f < 180 ? a : f < 240 ? s + (a - s) * (240 - f) / 60 : s;
        }
        function d(f) {
          return Math.round(c(f) * 255);
        }
        return new kn(d(t + 120), d(t), d(t - 120));
      }
      n.hcl = ve;
      function ve(t, r, o) {
        return this instanceof ve ? (this.h = +t, this.c = +r, void (this.l = +o)) : arguments.length < 2 ? t instanceof ve ? new ve(t.h, t.c, t.l) : t instanceof je ? ec(t.l, t.a, t.b) : ec((t = ic((t = n.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new ve(t, r, o);
      }
      var he = ve.prototype = new Ce();
      he.brighter = function(t) {
        return new ve(this.h, this.c, Math.min(100, this.l + Rr * (arguments.length ? t : 1)));
      }, he.darker = function(t) {
        return new ve(this.h, this.c, Math.max(0, this.l - Rr * (arguments.length ? t : 1)));
      }, he.rgb = function() {
        return Te(this.h, this.c, this.l).rgb();
      };
      function Te(t, r, o) {
        return isNaN(t) && (t = 0), isNaN(r) && (r = 0), new je(o, Math.cos(t *= j) * r, Math.sin(t) * r);
      }
      n.lab = je;
      function je(t, r, o) {
        return this instanceof je ? (this.l = +t, this.a = +r, void (this.b = +o)) : arguments.length < 2 ? t instanceof je ? new je(t.l, t.a, t.b) : t instanceof ve ? Te(t.h, t.c, t.l) : ic((t = kn(t)).r, t.g, t.b) : new je(t, r, o);
      }
      var Rr = 18, Kn = 0.95047, no = 1, Zl = 1.08883, qs = je.prototype = new Ce();
      qs.brighter = function(t) {
        return new je(Math.min(100, this.l + Rr * (arguments.length ? t : 1)), this.a, this.b);
      }, qs.darker = function(t) {
        return new je(Math.max(0, this.l - Rr * (arguments.length ? t : 1)), this.a, this.b);
      }, qs.rgb = function() {
        return tc(this.l, this.a, this.b);
      };
      function tc(t, r, o) {
        var s = (t + 16) / 116, a = s + r / 500, c = s - o / 200;
        return a = Hs(a) * Kn, s = Hs(s) * no, c = Hs(c) * Zl, new kn(Ws(3.2404542 * a - 1.5371385 * s - 0.4985314 * c), Ws(-0.969266 * a + 1.8760108 * s + 0.041556 * c), Ws(0.0556434 * a - 0.2040259 * s + 1.0572252 * c));
      }
      function ec(t, r, o) {
        return t > 0 ? new ve(Math.atan2(o, r) * xt, Math.sqrt(r * r + o * o), t) : new ve(NaN, NaN, t);
      }
      function Hs(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function Vs(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function Ws(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      n.rgb = kn;
      function kn(t, r, o) {
        return this instanceof kn ? (this.r = ~~t, this.g = ~~r, void (this.b = ~~o)) : arguments.length < 2 ? t instanceof kn ? new kn(t.r, t.g, t.b) : rc("" + t, kn, Tr) : new kn(t, r, o);
      }
      function nc(t) {
        return new kn(t >> 16, t >> 8 & 255, t & 255);
      }
      function li(t) {
        return nc(t) + "";
      }
      var ci = kn.prototype = new Ce();
      ci.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var r = this.r, o = this.g, s = this.b, a = 30;
        return !r && !o && !s ? new kn(a, a, a) : (r && r < a && (r = a), o && o < a && (o = a), s && s < a && (s = a), new kn(Math.min(255, r / t), Math.min(255, o / t), Math.min(255, s / t)));
      }, ci.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new kn(t * this.r, t * this.g, t * this.b);
      }, ci.hsl = function() {
        return oc(this.r, this.g, this.b);
      }, ci.toString = function() {
        return "#" + ro(this.r) + ro(this.g) + ro(this.b);
      };
      function ro(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function rc(t, r, o) {
        var s = 0, a = 0, c = 0, d, f, p;
        if (d = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), d)
          switch (f = d[2].split(","), d[1]) {
            case "hsl":
              return o(parseFloat(f[0]), parseFloat(f[1]) / 100, parseFloat(f[2]) / 100);
            case "rgb":
              return r(Ks(f[0]), Ks(f[1]), Ks(f[2]));
          }
        return (p = ui.get(t)) ? r(p.r, p.g, p.b) : (t != null && t.charAt(0) === "#" && !isNaN(p = parseInt(t.slice(1), 16)) && (t.length === 4 ? (s = (p & 3840) >> 4, s = s >> 4 | s, a = p & 240, a = a >> 4 | a, c = p & 15, c = c << 4 | c) : t.length === 7 && (s = (p & 16711680) >> 16, a = (p & 65280) >> 8, c = p & 255)), r(s, a, c));
      }
      function oc(t, r, o) {
        var s = Math.min(t /= 255, r /= 255, o /= 255), a = Math.max(t, r, o), c = a - s, d, f, p = (a + s) / 2;
        return c ? (f = p < 0.5 ? c / (a + s) : c / (2 - a - s), t == a ? d = (r - o) / c + (r < o ? 6 : 0) : r == a ? d = (o - t) / c + 2 : d = (t - r) / c + 4, d *= 60) : (d = NaN, f = p > 0 && p < 1 ? 0 : d), new Ze(d, f, p);
      }
      function ic(t, r, o) {
        t = Ys(t), r = Ys(r), o = Ys(o);
        var s = Vs((0.4124564 * t + 0.3575761 * r + 0.1804375 * o) / Kn), a = Vs((0.2126729 * t + 0.7151522 * r + 0.072175 * o) / no), c = Vs((0.0193339 * t + 0.119192 * r + 0.9503041 * o) / Zl);
        return je(116 * a - 16, 500 * (s - a), 200 * (a - c));
      }
      function Ys(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Ks(t) {
        var r = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(r * 2.55) : r;
      }
      var ui = n.map({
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
      ui.forEach(function(t, r) {
        ui.set(t, nc(r));
      });
      function fe(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      n.functor = fe, n.xhr = Xs(Dt);
      function Xs(t) {
        return function(r, o, s) {
          return arguments.length === 2 && typeof o == "function" && (s = o, o = null), fi(r, o, t, s);
        };
      }
      function fi(t, r, o, s) {
        var a = {}, c = n.dispatch("beforesend", "progress", "load", "error"), d = {}, f = new XMLHttpRequest(), p = null;
        this.XDomainRequest && !("withCredentials" in f) && /^(http(s)?:)?\/\//.test(t) && (f = new XDomainRequest()), "onload" in f ? f.onload = f.onerror = g : f.onreadystatechange = function() {
          f.readyState > 3 && g();
        };
        function g() {
          var y = f.status, v;
          if (!y && Ch(f) || y >= 200 && y < 300 || y === 304) {
            try {
              v = o.call(a, f);
            } catch (w) {
              c.error.call(a, w);
              return;
            }
            c.load.call(a, v);
          } else
            c.error.call(a, f);
        }
        return f.onprogress = function(y) {
          var v = n.event;
          n.event = y;
          try {
            c.progress.call(a, f);
          } finally {
            n.event = v;
          }
        }, a.header = function(y, v) {
          return y = (y + "").toLowerCase(), arguments.length < 2 ? d[y] : (v == null ? delete d[y] : d[y] = v + "", a);
        }, a.mimeType = function(y) {
          return arguments.length ? (r = y == null ? null : y + "", a) : r;
        }, a.responseType = function(y) {
          return arguments.length ? (p = y, a) : p;
        }, a.response = function(y) {
          return o = y, a;
        }, ["get", "post"].forEach(function(y) {
          a[y] = function() {
            return a.send.apply(a, [y].concat(l(arguments)));
          };
        }), a.send = function(y, v, w) {
          if (arguments.length === 2 && typeof v == "function" && (w = v, v = null), f.open(y, t, !0), r != null && !("accept" in d) && (d.accept = r + ",*/*"), f.setRequestHeader) for (var C in d) f.setRequestHeader(C, d[C]);
          return r != null && f.overrideMimeType && f.overrideMimeType(r), p != null && (f.responseType = p), w != null && a.on("error", w).on("load", function(N) {
            w(null, N);
          }), c.beforesend.call(a, f), f.send(v ?? null), a;
        }, a.abort = function() {
          return f.abort(), a;
        }, n.rebind(a, c, "on"), s == null ? a : a.get(xh(s));
      }
      function xh(t) {
        return t.length === 1 ? function(r, o) {
          t(r == null ? o : null);
        } : t;
      }
      function Ch(t) {
        var r = t.responseType;
        return r && r !== "text" ? t.response : t.responseText;
      }
      n.dsv = function(t, r) {
        var o = new RegExp('["' + t + `
]`), s = t.charCodeAt(0);
        function a(g, y, v) {
          arguments.length < 3 && (v = y, y = null);
          var w = fi(g, r, y == null ? c : d(y), v);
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
          var v;
          return a.parseRows(g, function(w, C) {
            if (v) return v(w, C - 1);
            var N = new Function("d", "return {" + w.map(function(S, x) {
              return JSON.stringify(S) + ": d[" + x + "]";
            }).join(",") + "}");
            v = y ? function(S, x) {
              return y(N(S), x);
            } : N;
          });
        }, a.parseRows = function(g, y) {
          var v = {}, w = {}, C = [], N = g.length, S = 0, x = 0, A, L;
          function T() {
            if (S >= N) return w;
            if (L) return L = !1, v;
            var Q = S;
            if (g.charCodeAt(Q) === 34) {
              for (var X = Q; X++ < N; )
                if (g.charCodeAt(X) === 34) {
                  if (g.charCodeAt(X + 1) !== 34) break;
                  ++X;
                }
              S = X + 2;
              var K = g.charCodeAt(X + 1);
              return K === 13 ? (L = !0, g.charCodeAt(X + 2) === 10 && ++S) : K === 10 && (L = !0), g.slice(Q + 1, X).replace(/""/g, '"');
            }
            for (; S < N; ) {
              var K = g.charCodeAt(S++), W = 1;
              if (K === 10) L = !0;
              else if (K === 13)
                L = !0, g.charCodeAt(S) === 10 && (++S, ++W);
              else if (K !== s) continue;
              return g.slice(Q, S - W);
            }
            return g.slice(Q);
          }
          for (; (A = T()) !== w; ) {
            for (var O = []; A !== v && A !== w; )
              O.push(A), A = T();
            y && (O = y(O, x++)) == null || C.push(O);
          }
          return C;
        }, a.format = function(g) {
          if (Array.isArray(g[0])) return a.formatRows(g);
          var y = new It(), v = [];
          return g.forEach(function(w) {
            for (var C in w)
              y.has(C) || v.push(y.add(C));
          }), [v.map(p).join(t)].concat(g.map(function(w) {
            return v.map(function(C) {
              return p(w[C]);
            }).join(t);
          })).join(`
`);
        }, a.formatRows = function(g) {
          return g.map(f).join(`
`);
        };
        function f(g) {
          return g.map(p).join(t);
        }
        function p(g) {
          return o.test(g) ? '"' + g.replace(/\"/g, '""') + '"' : g;
        }
        return a;
      }, n.csv = n.dsv(",", "text/csv"), n.tsv = n.dsv("	", "text/tab-separated-values");
      var di, pi, hi, mi, sc = this[Se(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      n.timer = function() {
        gi.apply(this, arguments);
      };
      function gi(t, r, o) {
        var s = arguments.length;
        s < 2 && (r = 0), s < 3 && (o = Date.now());
        var a = o + r, c = {
          c: t,
          t: a,
          n: null
        };
        return pi ? pi.n = c : di = c, pi = c, hi || (mi = clearTimeout(mi), hi = 1, sc(Gs)), c;
      }
      function Gs() {
        var t = ac(), r = lc() - t;
        r > 24 ? (isFinite(r) && (clearTimeout(mi), mi = setTimeout(Gs, r)), hi = 0) : (hi = 1, sc(Gs));
      }
      n.timer.flush = function() {
        ac(), lc();
      };
      function ac() {
        for (var t = Date.now(), r = di; r; )
          t >= r.t && r.c(t - r.t) && (r.c = null), r = r.n;
        return t;
      }
      function lc() {
        for (var t, r = di, o = 1 / 0; r; )
          r.c ? (r.t < o && (o = r.t), r = (t = r).n) : r = t ? t.n = r.n : di = r.n;
        return pi = t, o;
      }
      function Js(t, r) {
        return r - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      n.round = function(t, r) {
        return r ? Math.round(t * (r = Math.pow(10, r))) / r : Math.round(t);
      };
      var Ah = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Mh);
      n.formatPrefix = function(t, r) {
        var o = 0;
        return (t = +t) && (t < 0 && (t *= -1), r && (t = n.round(t, Js(t, r))), o = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), o = Math.max(-24, Math.min(24, Math.floor((o - 1) / 3) * 3))), Ah[8 + o / 3];
      };
      function Mh(t, r) {
        var o = Math.pow(10, D(8 - r) * 3);
        return {
          scale: r > 8 ? function(s) {
            return s / o;
          } : function(s) {
            return s * o;
          },
          symbol: t
        };
      }
      function Th(t) {
        var r = t.decimal, o = t.thousands, s = t.grouping, a = t.currency, c = s && o ? function(d, f) {
          for (var p = d.length, g = [], y = 0, v = s[0], w = 0; p > 0 && v > 0 && (w + v + 1 > f && (v = Math.max(1, f - w)), g.push(d.substring(p -= v, p + v)), !((w += v + 1) > f)); )
            v = s[y = (y + 1) % s.length];
          return g.reverse().join(o);
        } : Dt;
        return function(d) {
          var f = cc.exec(d), p = f[1] || " ", g = f[2] || ">", y = f[3] || "-", v = f[4] || "", w = f[5], C = +f[6], N = f[7], S = f[8], x = f[9], A = 1, L = "", T = "", O = !1, Q = !0;
          switch (S && (S = +S.substring(1)), (w || p === "0" && g === "=") && (w = p = "0", g = "="), x) {
            case "n":
              N = !0, x = "g";
              break;
            case "%":
              A = 100, T = "%", x = "f";
              break;
            case "p":
              A = 100, T = "%", x = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              v === "#" && (L = "0" + x.toLowerCase());
            case "c":
              Q = !1;
            case "d":
              O = !0, S = 0;
              break;
            case "s":
              A = -1, x = "r";
              break;
          }
          v === "$" && (L = a[0], T = a[1]), x == "r" && !S && (x = "g"), S != null && (x == "g" ? S = Math.max(1, Math.min(21, S)) : (x == "e" || x == "f") && (S = Math.max(0, Math.min(20, S)))), x = Rh.get(x) || Oh;
          var X = w && N;
          return function(K) {
            var W = T;
            if (O && K % 1) return "";
            var at = K < 0 || K === 0 && 1 / K < 0 ? (K = -K, "-") : y === "-" ? "" : y;
            if (A < 0) {
              var pt = n.formatPrefix(K, S);
              K = pt.scale(K), W = pt.symbol + T;
            } else
              K *= A;
            K = x(K, S);
            var At = K.lastIndexOf("."), vt, St;
            if (At < 0) {
              var rt = Q ? K.lastIndexOf("e") : -1;
              rt < 0 ? (vt = K, St = "") : (vt = K.substring(0, rt), St = K.substring(rt));
            } else
              vt = K.substring(0, At), St = r + K.substring(At + 1);
            !w && N && (vt = c(vt, 1 / 0));
            var ft = L.length + vt.length + St.length + (X ? 0 : at.length), yt = ft < C ? new Array(ft = C - ft + 1).join(p) : "";
            return X && (vt = c(yt + vt, yt.length ? C - St.length : 1 / 0)), at += L, K = vt + St, (g === "<" ? at + K + yt : g === ">" ? yt + at + K : g === "^" ? yt.substring(0, ft >>= 1) + at + K + yt.substring(ft) : at + (X ? K : yt + K)) + W;
          };
        };
      }
      var cc = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Rh = n.map({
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
          return (t = n.round(t, Js(t, r))).toFixed(Math.max(0, Math.min(20, Js(t * (1 + 1e-15), r))));
        }
      });
      function Oh(t) {
        return t + "";
      }
      var Nt = n.time = {}, on = Date;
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
      function Or(t, r, o) {
        function s(g) {
          var y = t(g), v = c(y, 1);
          return g - y < v - g ? y : v;
        }
        function a(g) {
          return r(g = t(new on(g - 1)), 1), g;
        }
        function c(g, y) {
          return r(g = new on(+g), y), g;
        }
        function d(g, y, v) {
          var w = a(g), C = [];
          if (v > 1)
            for (; w < y; )
              o(w) % v || C.push(/* @__PURE__ */ new Date(+w)), r(w, 1);
          else
            for (; w < y; ) C.push(/* @__PURE__ */ new Date(+w)), r(w, 1);
          return C;
        }
        function f(g, y, v) {
          try {
            on = er;
            var w = new er();
            return w._ = g, d(w, y, v);
          } finally {
            on = Date;
          }
        }
        t.floor = t, t.round = s, t.ceil = a, t.offset = c, t.range = d;
        var p = t.utc = bi(t);
        return p.floor = p, p.round = bi(s), p.ceil = bi(a), p.offset = bi(c), p.range = f, t;
      }
      function bi(t) {
        return function(r, o) {
          try {
            on = er;
            var s = new er();
            return s._ = r, t(s, o)._;
          } finally {
            on = Date;
          }
        };
      }
      Nt.year = Or(function(t) {
        return t = Nt.day(t), t.setMonth(0, 1), t;
      }, function(t, r) {
        t.setFullYear(t.getFullYear() + r);
      }, function(t) {
        return t.getFullYear();
      }), Nt.years = Nt.year.range, Nt.years.utc = Nt.year.utc.range, Nt.day = Or(function(t) {
        var r = new on(2e3, 0);
        return r.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), r;
      }, function(t, r) {
        t.setDate(t.getDate() + r);
      }, function(t) {
        return t.getDate() - 1;
      }), Nt.days = Nt.day.range, Nt.days.utc = Nt.day.utc.range, Nt.dayOfYear = function(t) {
        var r = Nt.year(t);
        return Math.floor((t - r - (t.getTimezoneOffset() - r.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, r) {
        r = 7 - r;
        var o = Nt[t] = Or(function(s) {
          return (s = Nt.day(s)).setDate(s.getDate() - (s.getDay() + r) % 7), s;
        }, function(s, a) {
          s.setDate(s.getDate() + Math.floor(a) * 7);
        }, function(s) {
          var a = Nt.year(s).getDay();
          return Math.floor((Nt.dayOfYear(s) + (a + r) % 7) / 7) - (a !== r);
        });
        Nt[t + "s"] = o.range, Nt[t + "s"].utc = o.utc.range, Nt[t + "OfYear"] = function(s) {
          var a = Nt.year(s).getDay();
          return Math.floor((Nt.dayOfYear(s) + (a + r) % 7) / 7);
        };
      }), Nt.week = Nt.sunday, Nt.weeks = Nt.sunday.range, Nt.weeks.utc = Nt.sunday.utc.range, Nt.weekOfYear = Nt.sundayOfYear;
      function Ph(t) {
        var r = t.dateTime, o = t.date, s = t.time, a = t.periods, c = t.days, d = t.shortDays, f = t.months, p = t.shortMonths;
        function g(rt) {
          var ft = rt.length;
          function yt(ot) {
            for (var gt = [], Pt = -1, jt = 0, Wt, se, me; ++Pt < ft; )
              rt.charCodeAt(Pt) === 37 && (gt.push(rt.slice(jt, Pt)), (se = uc[Wt = rt.charAt(++Pt)]) != null && (Wt = rt.charAt(++Pt)), (me = O[Wt]) && (Wt = me(ot, se ?? (Wt === "e" ? " " : "0"))), gt.push(Wt), jt = Pt + 1);
            return gt.push(rt.slice(jt, Pt)), gt.join("");
          }
          return yt.parse = function(ot) {
            var gt = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, Pt = y(gt, rt, ot, 0);
            if (Pt != ot.length) return null;
            "p" in gt && (gt.H = gt.H % 12 + gt.p * 12);
            var jt = gt.Z != null && on !== er, Wt = new (jt ? er : on)();
            return "j" in gt ? Wt.setFullYear(gt.y, 0, gt.j) : "W" in gt || "U" in gt ? ("w" in gt || (gt.w = "W" in gt ? 1 : 0), Wt.setFullYear(gt.y, 0, 1), Wt.setFullYear(gt.y, 0, "W" in gt ? (gt.w + 6) % 7 + gt.W * 7 - (Wt.getDay() + 5) % 7 : gt.w + gt.U * 7 - (Wt.getDay() + 6) % 7)) : Wt.setFullYear(gt.y, gt.m, gt.d), Wt.setHours(gt.H + (gt.Z / 100 | 0), gt.M + gt.Z % 100, gt.S, gt.L), jt ? Wt._ : Wt;
          }, yt.toString = function() {
            return rt;
          }, yt;
        }
        function y(rt, ft, yt, ot) {
          for (var gt, Pt, jt, Wt = 0, se = ft.length, me = yt.length; Wt < se; ) {
            if (ot >= me) return -1;
            if (gt = ft.charCodeAt(Wt++), gt === 37) {
              if (jt = ft.charAt(Wt++), Pt = Q[jt in uc ? ft.charAt(Wt++) : jt], !Pt || (ot = Pt(rt, yt, ot)) < 0) return -1;
            } else if (gt != yt.charCodeAt(ot++))
              return -1;
          }
          return ot;
        }
        g.utc = function(rt) {
          var ft = g(rt);
          function yt(ot) {
            try {
              on = er;
              var gt = new on();
              return gt._ = ot, ft(gt);
            } finally {
              on = Date;
            }
          }
          return yt.parse = function(ot) {
            try {
              on = er;
              var gt = ft.parse(ot);
              return gt && gt._;
            } finally {
              on = Date;
            }
          }, yt.toString = ft.toString, yt;
        }, g.multi = g.utc.multi = Yh;
        var v = n.map(), w = yi(c), C = _i(c), N = yi(d), S = _i(d), x = yi(f), A = _i(f), L = yi(p), T = _i(p);
        a.forEach(function(rt, ft) {
          v.set(rt.toLowerCase(), ft);
        });
        var O = {
          a: function(rt) {
            return d[rt.getDay()];
          },
          A: function(rt) {
            return c[rt.getDay()];
          },
          b: function(rt) {
            return p[rt.getMonth()];
          },
          B: function(rt) {
            return f[rt.getMonth()];
          },
          c: g(r),
          d: function(rt, ft) {
            return mn(rt.getDate(), ft, 2);
          },
          e: function(rt, ft) {
            return mn(rt.getDate(), ft, 2);
          },
          H: function(rt, ft) {
            return mn(rt.getHours(), ft, 2);
          },
          I: function(rt, ft) {
            return mn(rt.getHours() % 12 || 12, ft, 2);
          },
          j: function(rt, ft) {
            return mn(1 + Nt.dayOfYear(rt), ft, 3);
          },
          L: function(rt, ft) {
            return mn(rt.getMilliseconds(), ft, 3);
          },
          m: function(rt, ft) {
            return mn(rt.getMonth() + 1, ft, 2);
          },
          M: function(rt, ft) {
            return mn(rt.getMinutes(), ft, 2);
          },
          p: function(rt) {
            return a[+(rt.getHours() >= 12)];
          },
          S: function(rt, ft) {
            return mn(rt.getSeconds(), ft, 2);
          },
          U: function(rt, ft) {
            return mn(Nt.sundayOfYear(rt), ft, 2);
          },
          w: function(rt) {
            return rt.getDay();
          },
          W: function(rt, ft) {
            return mn(Nt.mondayOfYear(rt), ft, 2);
          },
          x: g(o),
          X: g(s),
          y: function(rt, ft) {
            return mn(rt.getFullYear() % 100, ft, 2);
          },
          Y: function(rt, ft) {
            return mn(rt.getFullYear() % 1e4, ft, 4);
          },
          Z: Vh,
          "%": function() {
            return "%";
          }
        }, Q = {
          a: X,
          A: K,
          b: W,
          B: at,
          c: pt,
          d: dc,
          e: dc,
          H: pc,
          I: pc,
          j: Bh,
          L: Hh,
          m: zh,
          M: jh,
          p: St,
          S: qh,
          U: Ih,
          w: Nh,
          W: Lh,
          x: At,
          X: vt,
          y: Fh,
          Y: Dh,
          Z: $h,
          "%": Wh
        };
        function X(rt, ft, yt) {
          N.lastIndex = 0;
          var ot = N.exec(ft.slice(yt));
          return ot ? (rt.w = S.get(ot[0].toLowerCase()), yt + ot[0].length) : -1;
        }
        function K(rt, ft, yt) {
          w.lastIndex = 0;
          var ot = w.exec(ft.slice(yt));
          return ot ? (rt.w = C.get(ot[0].toLowerCase()), yt + ot[0].length) : -1;
        }
        function W(rt, ft, yt) {
          L.lastIndex = 0;
          var ot = L.exec(ft.slice(yt));
          return ot ? (rt.m = T.get(ot[0].toLowerCase()), yt + ot[0].length) : -1;
        }
        function at(rt, ft, yt) {
          x.lastIndex = 0;
          var ot = x.exec(ft.slice(yt));
          return ot ? (rt.m = A.get(ot[0].toLowerCase()), yt + ot[0].length) : -1;
        }
        function pt(rt, ft, yt) {
          return y(rt, O.c.toString(), ft, yt);
        }
        function At(rt, ft, yt) {
          return y(rt, O.x.toString(), ft, yt);
        }
        function vt(rt, ft, yt) {
          return y(rt, O.X.toString(), ft, yt);
        }
        function St(rt, ft, yt) {
          var ot = v.get(ft.slice(yt, yt += 2).toLowerCase());
          return ot == null ? -1 : (rt.p = ot, yt);
        }
        return g;
      }
      var uc = {
        "-": "",
        _: " ",
        0: "0"
      }, Re = /^\s*\d+/, fc = /^%/;
      function mn(t, r, o) {
        var s = t < 0 ? "-" : "", a = (s ? -t : t) + "", c = a.length;
        return s + (c < o ? new Array(o - c + 1).join(r) + a : a);
      }
      function yi(t) {
        return new RegExp("^(?:" + t.map(n.requote).join("|") + ")", "i");
      }
      function _i(t) {
        for (var r = new it(), o = -1, s = t.length; ++o < s; ) r.set(t[o].toLowerCase(), o);
        return r;
      }
      function Nh(t, r, o) {
        Re.lastIndex = 0;
        var s = Re.exec(r.slice(o, o + 1));
        return s ? (t.w = +s[0], o + s[0].length) : -1;
      }
      function Ih(t, r, o) {
        Re.lastIndex = 0;
        var s = Re.exec(r.slice(o));
        return s ? (t.U = +s[0], o + s[0].length) : -1;
      }
      function Lh(t, r, o) {
        Re.lastIndex = 0;
        var s = Re.exec(r.slice(o));
        return s ? (t.W = +s[0], o + s[0].length) : -1;
      }
      function Dh(t, r, o) {
        Re.lastIndex = 0;
        var s = Re.exec(r.slice(o, o + 4));
        return s ? (t.y = +s[0], o + s[0].length) : -1;
      }
      function Fh(t, r, o) {
        Re.lastIndex = 0;
        var s = Re.exec(r.slice(o, o + 2));
        return s ? (t.y = Uh(+s[0]), o + s[0].length) : -1;
      }
      function $h(t, r, o) {
        return /^[+-]\d{4}$/.test(r = r.slice(o, o + 5)) ? (t.Z = -r, o + 5) : -1;
      }
      function Uh(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function zh(t, r, o) {
        Re.lastIndex = 0;
        var s = Re.exec(r.slice(o, o + 2));
        return s ? (t.m = s[0] - 1, o + s[0].length) : -1;
      }
      function dc(t, r, o) {
        Re.lastIndex = 0;
        var s = Re.exec(r.slice(o, o + 2));
        return s ? (t.d = +s[0], o + s[0].length) : -1;
      }
      function Bh(t, r, o) {
        Re.lastIndex = 0;
        var s = Re.exec(r.slice(o, o + 3));
        return s ? (t.j = +s[0], o + s[0].length) : -1;
      }
      function pc(t, r, o) {
        Re.lastIndex = 0;
        var s = Re.exec(r.slice(o, o + 2));
        return s ? (t.H = +s[0], o + s[0].length) : -1;
      }
      function jh(t, r, o) {
        Re.lastIndex = 0;
        var s = Re.exec(r.slice(o, o + 2));
        return s ? (t.M = +s[0], o + s[0].length) : -1;
      }
      function qh(t, r, o) {
        Re.lastIndex = 0;
        var s = Re.exec(r.slice(o, o + 2));
        return s ? (t.S = +s[0], o + s[0].length) : -1;
      }
      function Hh(t, r, o) {
        Re.lastIndex = 0;
        var s = Re.exec(r.slice(o, o + 3));
        return s ? (t.L = +s[0], o + s[0].length) : -1;
      }
      function Vh(t) {
        var r = t.getTimezoneOffset(), o = r > 0 ? "-" : "+", s = D(r) / 60 | 0, a = D(r) % 60;
        return o + mn(s, "0", 2) + mn(a, "0", 2);
      }
      function Wh(t, r, o) {
        fc.lastIndex = 0;
        var s = fc.exec(r.slice(o, o + 1));
        return s ? o + s[0].length : -1;
      }
      function Yh(t) {
        for (var r = t.length, o = -1; ++o < r; ) t[o][0] = this(t[o][0]);
        return function(s) {
          for (var a = 0, c = t[a]; !c[1](s); ) c = t[++a];
          return c[0](s);
        };
      }
      n.locale = function(t) {
        return {
          numberFormat: Th(t),
          timeFormat: Ph(t)
        };
      };
      var hc = n.locale({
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
      n.format = hc.numberFormat, n.geo = {};
      function Qs() {
      }
      Qs.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          mc(t, this.t, vi), mc(vi.s, this.s, this), this.s ? this.t += vi.t : this.s = vi.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var vi = new Qs();
      function mc(t, r, o) {
        var s = o.s = t + r, a = s - t, c = s - a;
        o.t = t - c + (r - a);
      }
      n.geo.stream = function(t, r) {
        t && gc.hasOwnProperty(t.type) ? gc[t.type](t, r) : wi(t, r);
      };
      function wi(t, r) {
        t && bc.hasOwnProperty(t.type) && bc[t.type](t, r);
      }
      var gc = {
        Feature: function(t, r) {
          wi(t.geometry, r);
        },
        FeatureCollection: function(t, r) {
          for (var o = t.features, s = -1, a = o.length; ++s < a; ) wi(o[s].geometry, r);
        }
      }, bc = {
        Sphere: function(t, r) {
          r.sphere();
        },
        Point: function(t, r) {
          t = t.coordinates, r.point(t[0], t[1], t[2]);
        },
        MultiPoint: function(t, r) {
          for (var o = t.coordinates, s = -1, a = o.length; ++s < a; ) t = o[s], r.point(t[0], t[1], t[2]);
        },
        LineString: function(t, r) {
          Zs(t.coordinates, r, 0);
        },
        MultiLineString: function(t, r) {
          for (var o = t.coordinates, s = -1, a = o.length; ++s < a; ) Zs(o[s], r, 0);
        },
        Polygon: function(t, r) {
          yc(t.coordinates, r);
        },
        MultiPolygon: function(t, r) {
          for (var o = t.coordinates, s = -1, a = o.length; ++s < a; ) yc(o[s], r);
        },
        GeometryCollection: function(t, r) {
          for (var o = t.geometries, s = -1, a = o.length; ++s < a; ) wi(o[s], r);
        }
      };
      function Zs(t, r, o) {
        var s = -1, a = t.length - o, c;
        for (r.lineStart(); ++s < a; ) c = t[s], r.point(c[0], c[1], c[2]);
        r.lineEnd();
      }
      function yc(t, r) {
        var o = -1, s = t.length;
        for (r.polygonStart(); ++o < s; ) Zs(t[o], r, 1);
        r.polygonEnd();
      }
      n.geo.area = function(t) {
        return Ei = 0, n.geo.stream(t, Tn), Ei;
      };
      var Ei, Pr = new Qs(), Tn = {
        sphere: function() {
          Ei += 4 * Vt;
        },
        point: Kt,
        lineStart: Kt,
        lineEnd: Kt,
        polygonStart: function() {
          Pr.reset(), Tn.lineStart = Kh;
        },
        polygonEnd: function() {
          var t = 2 * Pr;
          Ei += t < 0 ? 4 * Vt + t : t, Tn.lineStart = Tn.lineEnd = Tn.point = Kt;
        }
      };
      function Kh() {
        var t, r, o, s, a;
        Tn.point = function(d, f) {
          Tn.point = c, o = (t = d) * j, s = Math.cos(f = (r = f) * j / 2 + Vt / 4), a = Math.sin(f);
        };
        function c(d, f) {
          d *= j, f = f * j / 2 + Vt / 4;
          var p = d - o, g = p >= 0 ? 1 : -1, y = g * p, v = Math.cos(f), w = Math.sin(f), C = a * w, N = s * v + C * Math.cos(y), S = C * g * Math.sin(y);
          Pr.add(Math.atan2(S, N)), o = d, s = v, a = w;
        }
        Tn.lineEnd = function() {
          c(t, r);
        };
      }
      function Nr(t) {
        var r = t[0], o = t[1], s = Math.cos(o);
        return [s * Math.cos(r), s * Math.sin(r), Math.sin(o)];
      }
      function Si(t, r) {
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2];
      }
      function oo(t, r) {
        return [t[1] * r[2] - t[2] * r[1], t[2] * r[0] - t[0] * r[2], t[0] * r[1] - t[1] * r[0]];
      }
      function ta(t, r) {
        t[0] += r[0], t[1] += r[1], t[2] += r[2];
      }
      function ki(t, r) {
        return [t[0] * r, t[1] * r, t[2] * r];
      }
      function xi(t) {
        var r = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= r, t[1] /= r, t[2] /= r;
      }
      function Ci(t) {
        return [Math.atan2(t[1], t[0]), ae(t[2])];
      }
      function Ai(t, r) {
        return D(t[0] - r[0]) < Rt && D(t[1] - r[1]) < Rt;
      }
      n.geo.bounds = /* @__PURE__ */ (function() {
        var t, r, o, s, a, c, d, f, p, g, y, v = {
          point: w,
          lineStart: N,
          lineEnd: S,
          polygonStart: function() {
            v.point = x, v.lineStart = A, v.lineEnd = L, p = 0, Tn.polygonStart();
          },
          polygonEnd: function() {
            Tn.polygonEnd(), v.point = w, v.lineStart = N, v.lineEnd = S, Pr < 0 ? (t = -(o = 180), r = -(s = 90)) : p > Rt ? s = 90 : p < -Rt && (r = -90), y[0] = t, y[1] = o;
          }
        };
        function w(X, K) {
          g.push(y = [t = X, o = X]), K < r && (r = K), K > s && (s = K);
        }
        function C(X, K) {
          var W = Nr([X * j, K * j]);
          if (f) {
            var at = oo(f, W), pt = [at[1], -at[0], 0], At = oo(pt, at);
            xi(At), At = Ci(At);
            var vt = X - a, St = vt > 0 ? 1 : -1, rt = At[0] * xt * St, ft = D(vt) > 180;
            if (ft ^ (St * a < rt && rt < St * X)) {
              var yt = At[1] * xt;
              yt > s && (s = yt);
            } else if (rt = (rt + 360) % 360 - 180, ft ^ (St * a < rt && rt < St * X)) {
              var yt = -At[1] * xt;
              yt < r && (r = yt);
            } else
              K < r && (r = K), K > s && (s = K);
            ft ? X < a ? T(t, X) > T(t, o) && (o = X) : T(X, o) > T(t, o) && (t = X) : o >= t ? (X < t && (t = X), X > o && (o = X)) : X > a ? T(t, X) > T(t, o) && (o = X) : T(X, o) > T(t, o) && (t = X);
          } else
            w(X, K);
          f = W, a = X;
        }
        function N() {
          v.point = C;
        }
        function S() {
          y[0] = t, y[1] = o, v.point = w, f = null;
        }
        function x(X, K) {
          if (f) {
            var W = X - a;
            p += D(W) > 180 ? W + (W > 0 ? 360 : -360) : W;
          } else c = X, d = K;
          Tn.point(X, K), C(X, K);
        }
        function A() {
          Tn.lineStart();
        }
        function L() {
          x(c, d), Tn.lineEnd(), D(p) > Rt && (t = -(o = 180)), y[0] = t, y[1] = o, f = null;
        }
        function T(X, K) {
          return (K -= X) < 0 ? K + 360 : K;
        }
        function O(X, K) {
          return X[0] - K[0];
        }
        function Q(X, K) {
          return K[0] <= K[1] ? K[0] <= X && X <= K[1] : X < K[0] || K[1] < X;
        }
        return function(X) {
          s = o = -(t = r = 1 / 0), g = [], n.geo.stream(X, v);
          var K = g.length;
          if (K) {
            g.sort(O);
            for (var W = 1, at = g[0], pt, At = [at]; W < K; ++W)
              pt = g[W], Q(pt[0], at) || Q(pt[1], at) ? (T(at[0], pt[1]) > T(at[0], at[1]) && (at[1] = pt[1]), T(pt[0], at[1]) > T(at[0], at[1]) && (at[0] = pt[0])) : At.push(at = pt);
            for (var vt = -1 / 0, St, K = At.length - 1, W = 0, at = At[K], pt; W <= K; at = pt, ++W)
              pt = At[W], (St = T(at[1], pt[0])) > vt && (vt = St, t = pt[0], o = at[1]);
          }
          return g = y = null, t === 1 / 0 || r === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, r], [o, s]];
        };
      })(), n.geo.centroid = function(t) {
        Oo = Mi = Ir = Lr = rr = hr = mr = Xn = io = so = gr = 0, n.geo.stream(t, Bn);
        var r = io, o = so, s = gr, a = r * r + o * o + s * s;
        return a < Ar && (r = hr, o = mr, s = Xn, Mi < Rt && (r = Ir, o = Lr, s = rr), a = r * r + o * o + s * s, a < Ar) ? [NaN, NaN] : [Math.atan2(o, r) * xt, ae(s / Math.sqrt(a)) * xt];
      };
      var Oo, Mi, Ir, Lr, rr, hr, mr, Xn, io, so, gr, Bn = {
        sphere: Kt,
        point: ea,
        lineStart: _c,
        lineEnd: vc,
        polygonStart: function() {
          Bn.lineStart = Xh;
        },
        polygonEnd: function() {
          Bn.lineStart = _c;
        }
      };
      function ea(t, r) {
        t *= j;
        var o = Math.cos(r *= j);
        Po(o * Math.cos(t), o * Math.sin(t), Math.sin(r));
      }
      function Po(t, r, o) {
        ++Oo, Ir += (t - Ir) / Oo, Lr += (r - Lr) / Oo, rr += (o - rr) / Oo;
      }
      function _c() {
        var t, r, o;
        Bn.point = function(a, c) {
          a *= j;
          var d = Math.cos(c *= j);
          t = d * Math.cos(a), r = d * Math.sin(a), o = Math.sin(c), Bn.point = s, Po(t, r, o);
        };
        function s(a, c) {
          a *= j;
          var d = Math.cos(c *= j), f = d * Math.cos(a), p = d * Math.sin(a), g = Math.sin(c), y = Math.atan2(Math.sqrt((y = r * g - o * p) * y + (y = o * f - t * g) * y + (y = t * p - r * f) * y), t * f + r * p + o * g);
          Mi += y, hr += y * (t + (t = f)), mr += y * (r + (r = p)), Xn += y * (o + (o = g)), Po(t, r, o);
        }
      }
      function vc() {
        Bn.point = ea;
      }
      function Xh() {
        var t, r, o, s, a;
        Bn.point = function(d, f) {
          t = d, r = f, Bn.point = c, d *= j;
          var p = Math.cos(f *= j);
          o = p * Math.cos(d), s = p * Math.sin(d), a = Math.sin(f), Po(o, s, a);
        }, Bn.lineEnd = function() {
          c(t, r), Bn.lineEnd = vc, Bn.point = ea;
        };
        function c(d, f) {
          d *= j;
          var p = Math.cos(f *= j), g = p * Math.cos(d), y = p * Math.sin(d), v = Math.sin(f), w = s * v - a * y, C = a * g - o * v, N = o * y - s * g, S = Math.sqrt(w * w + C * C + N * N), x = o * g + s * y + a * v, A = S && -le(x) / S, L = Math.atan2(S, x);
          io += A * w, so += A * C, gr += A * N, Mi += L, hr += L * (o + (o = g)), mr += L * (s + (s = y)), Xn += L * (a + (a = v)), Po(o, s, a);
        }
      }
      function wc(t, r) {
        function o(s, a) {
          return s = t(s, a), r(s[0], s[1]);
        }
        return t.invert && r.invert && (o.invert = function(s, a) {
          return s = r.invert(s, a), s && t.invert(s[0], s[1]);
        }), o;
      }
      function No() {
        return !0;
      }
      function Ec(t, r, o, s, a) {
        var c = [], d = [];
        if (t.forEach(function(S) {
          if (!((x = S.length - 1) <= 0)) {
            var x, A = S[0], L = S[x];
            if (Ai(A, L)) {
              a.lineStart();
              for (var T = 0; T < x; ++T) a.point((A = S[T])[0], A[1]);
              a.lineEnd();
              return;
            }
            var O = new Ti(A, S, null, !0), Q = new Ti(A, null, O, !1);
            O.o = Q, c.push(O), d.push(Q), O = new Ti(L, S, null, !1), Q = new Ti(L, null, O, !0), O.o = Q, c.push(O), d.push(Q);
          }
        }), d.sort(r), Sc(c), Sc(d), !!c.length) {
          for (var f = 0, p = o, g = d.length; f < g; ++f)
            d[f].e = p = !p;
          for (var y = c[0], v, w; ; ) {
            for (var C = y, N = !0; C.v; ) if ((C = C.n) === y) return;
            v = C.z, a.lineStart();
            do {
              if (C.v = C.o.v = !0, C.e) {
                if (N)
                  for (var f = 0, g = v.length; f < g; ++f) a.point((w = v[f])[0], w[1]);
                else
                  s(C.x, C.n.x, 1, a);
                C = C.n;
              } else {
                if (N) {
                  v = C.p.z;
                  for (var f = v.length - 1; f >= 0; --f) a.point((w = v[f])[0], w[1]);
                } else
                  s(C.x, C.p.x, -1, a);
                C = C.p;
              }
              C = C.o, v = C.z, N = !N;
            } while (!C.v);
            a.lineEnd();
          }
        }
      }
      function Sc(t) {
        if (r = t.length) {
          for (var r, o = 0, s = t[0], a; ++o < r; )
            s.n = a = t[o], a.p = s, s = a;
          s.n = a = t[0], a.p = s;
        }
      }
      function Ti(t, r, o, s) {
        this.x = t, this.z = r, this.o = o, this.e = s, this.v = !1, this.n = this.p = null;
      }
      function kc(t, r, o, s) {
        return function(a, c) {
          var d = r(c), f = a.invert(s[0], s[1]), p = {
            point: g,
            lineStart: v,
            lineEnd: w,
            polygonStart: function() {
              p.point = T, p.lineStart = O, p.lineEnd = Q, C = [], A = [];
            },
            polygonEnd: function() {
              p.point = g, p.lineStart = v, p.lineEnd = w, C = n.merge(C);
              var X = em(f, A);
              C.length ? (x || (c.polygonStart(), x = !0), Ec(C, Jh, X, o, c)) : X && (x || (c.polygonStart(), x = !0), c.lineStart(), o(null, null, 1, c), c.lineEnd()), x && (c.polygonEnd(), x = !1), C = A = null;
            },
            sphere: function() {
              c.polygonStart(), c.lineStart(), o(null, null, 1, c), c.lineEnd(), c.polygonEnd();
            }
          };
          function g(X, K) {
            var W = a(X, K);
            t(X = W[0], K = W[1]) && c.point(X, K);
          }
          function y(X, K) {
            var W = a(X, K);
            d.point(W[0], W[1]);
          }
          function v() {
            p.point = y, d.lineStart();
          }
          function w() {
            p.point = g, d.lineEnd();
          }
          var C, N = xc(), S = r(N), x = !1, A, L;
          function T(X, K) {
            L.push([X, K]);
            var W = a(X, K);
            S.point(W[0], W[1]);
          }
          function O() {
            S.lineStart(), L = [];
          }
          function Q() {
            T(L[0][0], L[0][1]), S.lineEnd();
            var X = S.clean(), K = N.buffer(), W, at = K.length;
            if (L.pop(), A.push(L), L = null, !!at) {
              if (X & 1) {
                W = K[0];
                var at = W.length - 1, pt = -1, At;
                if (at > 0) {
                  for (x || (c.polygonStart(), x = !0), c.lineStart(); ++pt < at; ) c.point((At = W[pt])[0], At[1]);
                  c.lineEnd();
                }
                return;
              }
              at > 1 && X & 2 && K.push(K.pop().concat(K.shift())), C.push(K.filter(Gh));
            }
          }
          return p;
        };
      }
      function Gh(t) {
        return t.length > 1;
      }
      function xc() {
        var t = [], r;
        return {
          lineStart: function() {
            t.push(r = []);
          },
          point: function(o, s) {
            r.push([o, s]);
          },
          lineEnd: Kt,
          buffer: function() {
            var o = t;
            return t = [], r = null, o;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function Jh(t, r) {
        return ((t = t.x)[0] < 0 ? t[1] - tt - Rt : tt - t[1]) - ((r = r.x)[0] < 0 ? r[1] - tt - Rt : tt - r[1]);
      }
      var Cc = kc(No, Qh, tm, [-Vt, -Vt / 2]);
      function Qh(t) {
        var r = NaN, o = NaN, s = NaN, a;
        return {
          lineStart: function() {
            t.lineStart(), a = 1;
          },
          point: function(c, d) {
            var f = c > 0 ? Vt : -Vt, p = D(c - r);
            D(p - Vt) < Rt ? (t.point(r, o = (o + d) / 2 > 0 ? tt : -tt), t.point(s, o), t.lineEnd(), t.lineStart(), t.point(f, o), t.point(c, o), a = 0) : s !== f && p >= Vt && (D(r - s) < Rt && (r -= s * Rt), D(c - f) < Rt && (c -= f * Rt), o = Zh(r, o, c, d), t.point(s, o), t.lineEnd(), t.lineStart(), t.point(f, o), a = 0), t.point(r = c, o = d), s = f;
          },
          lineEnd: function() {
            t.lineEnd(), r = o = NaN;
          },
          clean: function() {
            return 2 - a;
          }
        };
      }
      function Zh(t, r, o, s) {
        var a, c, d = Math.sin(t - o);
        return D(d) > Rt ? Math.atan((Math.sin(r) * (c = Math.cos(s)) * Math.sin(o) - Math.sin(s) * (a = Math.cos(r)) * Math.sin(t)) / (a * c * d)) : (r + s) / 2;
      }
      function tm(t, r, o, s) {
        var a;
        if (t == null)
          a = o * tt, s.point(-Vt, a), s.point(0, a), s.point(Vt, a), s.point(Vt, 0), s.point(Vt, -a), s.point(0, -a), s.point(-Vt, -a), s.point(-Vt, 0), s.point(-Vt, a);
        else if (D(t[0] - r[0]) > Rt) {
          var c = t[0] < r[0] ? Vt : -Vt;
          a = o * c / 2, s.point(-c, a), s.point(0, a), s.point(c, a);
        } else
          s.point(r[0], r[1]);
      }
      function em(t, r) {
        var o = t[0], s = t[1], a = [Math.sin(o), -Math.cos(o), 0], c = 0, d = 0;
        Pr.reset();
        for (var f = 0, p = r.length; f < p; ++f) {
          var g = r[f], y = g.length;
          if (y)
            for (var v = g[0], w = v[0], C = v[1] / 2 + Vt / 4, N = Math.sin(C), S = Math.cos(C), x = 1; ; ) {
              x === y && (x = 0), t = g[x];
              var A = t[0], L = t[1] / 2 + Vt / 4, T = Math.sin(L), O = Math.cos(L), Q = A - w, X = Q >= 0 ? 1 : -1, K = X * Q, W = K > Vt, at = N * T;
              if (Pr.add(Math.atan2(at * X * Math.sin(K), S * O + at * Math.cos(K))), c += W ? Q + X * Y : Q, W ^ w >= o ^ A >= o) {
                var pt = oo(Nr(v), Nr(t));
                xi(pt);
                var At = oo(a, pt);
                xi(At);
                var vt = (W ^ Q >= 0 ? -1 : 1) * ae(At[2]);
                (s > vt || s === vt && (pt[0] || pt[1])) && (d += W ^ Q >= 0 ? 1 : -1);
              }
              if (!x++) break;
              w = A, N = T, S = O, v = t;
            }
        }
        return (c < -Rt || c < Rt && Pr < -Rt) ^ d & 1;
      }
      function nm(t) {
        var r = Math.cos(t), o = r > 0, s = D(r) > Rt, a = aa(t, 6 * j);
        return kc(c, d, a, o ? [0, -t] : [-Vt, t - Vt]);
        function c(g, y) {
          return Math.cos(g) * Math.cos(y) > r;
        }
        function d(g) {
          var y, v, w, C, N;
          return {
            lineStart: function() {
              C = w = !1, N = 1;
            },
            point: function(S, x) {
              var A = [S, x], L, T = c(S, x), O = o ? T ? 0 : p(S, x) : T ? p(S + (S < 0 ? Vt : -Vt), x) : 0;
              if (!y && (C = w = T) && g.lineStart(), T !== w && (L = f(y, A), (Ai(y, L) || Ai(A, L)) && (A[0] += Rt, A[1] += Rt, T = c(A[0], A[1]))), T !== w)
                N = 0, T ? (g.lineStart(), L = f(A, y), g.point(L[0], L[1])) : (L = f(y, A), g.point(L[0], L[1]), g.lineEnd()), y = L;
              else if (s && y && o ^ T) {
                var Q;
                !(O & v) && (Q = f(A, y, !0)) && (N = 0, o ? (g.lineStart(), g.point(Q[0][0], Q[0][1]), g.point(Q[1][0], Q[1][1]), g.lineEnd()) : (g.point(Q[1][0], Q[1][1]), g.lineEnd(), g.lineStart(), g.point(Q[0][0], Q[0][1])));
              }
              T && (!y || !Ai(y, A)) && g.point(A[0], A[1]), y = A, w = T, v = O;
            },
            lineEnd: function() {
              w && g.lineEnd(), y = null;
            },
            clean: function() {
              return N | (C && w) << 1;
            }
          };
        }
        function f(g, y, v) {
          var w = Nr(g), C = Nr(y), N = [1, 0, 0], S = oo(w, C), x = Si(S, S), A = S[0], L = x - A * A;
          if (!L) return !v && g;
          var T = r * x / L, O = -r * A / L, Q = oo(N, S), X = ki(N, T), K = ki(S, O);
          ta(X, K);
          var W = Q, at = Si(X, W), pt = Si(W, W), At = at * at - pt * (Si(X, X) - 1);
          if (!(At < 0)) {
            var vt = Math.sqrt(At), St = ki(W, (-at - vt) / pt);
            if (ta(St, X), St = Ci(St), !v) return St;
            var rt = g[0], ft = y[0], yt = g[1], ot = y[1], gt;
            ft < rt && (gt = rt, rt = ft, ft = gt);
            var Pt = ft - rt, jt = D(Pt - Vt) < Rt, Wt = jt || Pt < Rt;
            if (!jt && ot < yt && (gt = yt, yt = ot, ot = gt), Wt ? jt ? yt + ot > 0 ^ St[1] < (D(St[0] - rt) < Rt ? yt : ot) : yt <= St[1] && St[1] <= ot : Pt > Vt ^ (rt <= St[0] && St[0] <= ft)) {
              var se = ki(W, (-at + vt) / pt);
              return ta(se, X), [St, Ci(se)];
            }
          }
        }
        function p(g, y) {
          var v = o ? t : Vt - t, w = 0;
          return g < -v ? w |= 1 : g > v && (w |= 2), y < -v ? w |= 4 : y > v && (w |= 8), w;
        }
      }
      function Ac(t, r, o, s) {
        return function(a) {
          var c = a.a, d = a.b, f = c.x, p = c.y, g = d.x, y = d.y, v = 0, w = 1, C = g - f, N = y - p, S;
          if (S = t - f, !(!C && S > 0)) {
            if (S /= C, C < 0) {
              if (S < v) return;
              S < w && (w = S);
            } else if (C > 0) {
              if (S > w) return;
              S > v && (v = S);
            }
            if (S = o - f, !(!C && S < 0)) {
              if (S /= C, C < 0) {
                if (S > w) return;
                S > v && (v = S);
              } else if (C > 0) {
                if (S < v) return;
                S < w && (w = S);
              }
              if (S = r - p, !(!N && S > 0)) {
                if (S /= N, N < 0) {
                  if (S < v) return;
                  S < w && (w = S);
                } else if (N > 0) {
                  if (S > w) return;
                  S > v && (v = S);
                }
                if (S = s - p, !(!N && S < 0)) {
                  if (S /= N, N < 0) {
                    if (S > w) return;
                    S > v && (v = S);
                  } else if (N > 0) {
                    if (S < v) return;
                    S < w && (w = S);
                  }
                  return v > 0 && (a.a = {
                    x: f + v * C,
                    y: p + v * N
                  }), w < 1 && (a.b = {
                    x: f + w * C,
                    y: p + w * N
                  }), a;
                }
              }
            }
          }
        };
      }
      var Ri = 1e9;
      n.geo.clipExtent = function() {
        var t, r, o, s, a, c, d = {
          stream: function(f) {
            return a && (a.valid = !1), a = c(f), a.valid = !0, a;
          },
          extent: function(f) {
            return arguments.length ? (c = Mc(t = +f[0][0], r = +f[0][1], o = +f[1][0], s = +f[1][1]), a && (a.valid = !1, a = null), d) : [[t, r], [o, s]];
          }
        };
        return d.extent([[0, 0], [960, 500]]);
      };
      function Mc(t, r, o, s) {
        return function(f) {
          var p = f, g = xc(), y = Ac(t, r, o, s), v, w, C, N = {
            point: L,
            lineStart: At,
            lineEnd: vt,
            polygonStart: function() {
              f = g, v = [], w = [], pt = !0;
            },
            polygonEnd: function() {
              f = p, v = n.merge(v);
              var rt = S([t, s]), ft = pt && rt, yt = v.length;
              (ft || yt) && (f.polygonStart(), ft && (f.lineStart(), x(null, null, 1, f), f.lineEnd()), yt && Ec(v, c, rt, x, f), f.polygonEnd()), v = w = C = null;
            }
          };
          function S(rt) {
            for (var ft = 0, yt = w.length, ot = rt[1], gt = 0; gt < yt; ++gt)
              for (var Pt = 1, jt = w[gt], Wt = jt.length, se = jt[0], me; Pt < Wt; ++Pt)
                me = jt[Pt], se[1] <= ot ? me[1] > ot && Bt(se, me, rt) > 0 && ++ft : me[1] <= ot && Bt(se, me, rt) < 0 && --ft, se = me;
            return ft !== 0;
          }
          function x(rt, ft, yt, ot) {
            var gt = 0, Pt = 0;
            if (rt == null || (gt = a(rt, yt)) !== (Pt = a(ft, yt)) || d(rt, ft) < 0 ^ yt > 0)
              do
                ot.point(gt === 0 || gt === 3 ? t : o, gt > 1 ? s : r);
              while ((gt = (gt + yt + 4) % 4) !== Pt);
            else
              ot.point(ft[0], ft[1]);
          }
          function A(rt, ft) {
            return t <= rt && rt <= o && r <= ft && ft <= s;
          }
          function L(rt, ft) {
            A(rt, ft) && f.point(rt, ft);
          }
          var T, O, Q, X, K, W, at, pt;
          function At() {
            N.point = St, w && w.push(C = []), at = !0, W = !1, X = K = NaN;
          }
          function vt() {
            v && (St(T, O), Q && W && g.rejoin(), v.push(g.buffer())), N.point = L, W && f.lineEnd();
          }
          function St(rt, ft) {
            rt = Math.max(-Ri, Math.min(Ri, rt)), ft = Math.max(-Ri, Math.min(Ri, ft));
            var yt = A(rt, ft);
            if (w && C.push([rt, ft]), at)
              T = rt, O = ft, Q = yt, at = !1, yt && (f.lineStart(), f.point(rt, ft));
            else if (yt && W) f.point(rt, ft);
            else {
              var ot = {
                a: {
                  x: X,
                  y: K
                },
                b: {
                  x: rt,
                  y: ft
                }
              };
              y(ot) ? (W || (f.lineStart(), f.point(ot.a.x, ot.a.y)), f.point(ot.b.x, ot.b.y), yt || f.lineEnd(), pt = !1) : yt && (f.lineStart(), f.point(rt, ft), pt = !1);
            }
            X = rt, K = ft, W = yt;
          }
          return N;
        };
        function a(f, p) {
          return D(f[0] - t) < Rt ? p > 0 ? 0 : 3 : D(f[0] - o) < Rt ? p > 0 ? 2 : 1 : D(f[1] - r) < Rt ? p > 0 ? 1 : 0 : p > 0 ? 3 : 2;
        }
        function c(f, p) {
          return d(f.x, p.x);
        }
        function d(f, p) {
          var g = a(f, 1), y = a(p, 1);
          return g !== y ? g - y : g === 0 ? p[1] - f[1] : g === 1 ? f[0] - p[0] : g === 2 ? f[1] - p[1] : p[0] - f[0];
        }
      }
      function na(t) {
        var r = 0, o = Vt / 3, s = ia(t), a = s(r, o);
        return a.parallels = function(c) {
          return arguments.length ? s(r = c[0] * Vt / 180, o = c[1] * Vt / 180) : [r / Vt * 180, o / Vt * 180];
        }, a;
      }
      function Tc(t, r) {
        var o = Math.sin(t), s = (o + Math.sin(r)) / 2, a = 1 + o * (2 * s - o), c = Math.sqrt(a) / s;
        function d(f, p) {
          var g = Math.sqrt(a - 2 * s * Math.sin(p)) / s;
          return [g * Math.sin(f *= s), c - g * Math.cos(f)];
        }
        return d.invert = function(f, p) {
          var g = c - p;
          return [Math.atan2(f, g) / s, ae((a - (f * f + g * g) * s * s) / (2 * s))];
        }, d;
      }
      (n.geo.conicEqualArea = function() {
        return na(Tc);
      }).raw = Tc, n.geo.albers = function() {
        return n.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, n.geo.albersUsa = function() {
        var t = n.geo.albers(), r = n.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), o = n.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), s, a = {
          point: function(g, y) {
            s = [g, y];
          }
        }, c, d, f;
        function p(g) {
          var y = g[0], v = g[1];
          return s = null, c(y, v), s || (d(y, v), s) || f(y, v), s;
        }
        return p.invert = function(g) {
          var y = t.scale(), v = t.translate(), w = (g[0] - v[0]) / y, C = (g[1] - v[1]) / y;
          return (C >= 0.12 && C < 0.234 && w >= -0.425 && w < -0.214 ? r : C >= 0.166 && C < 0.234 && w >= -0.214 && w < -0.115 ? o : t).invert(g);
        }, p.stream = function(g) {
          var y = t.stream(g), v = r.stream(g), w = o.stream(g);
          return {
            point: function(C, N) {
              y.point(C, N), v.point(C, N), w.point(C, N);
            },
            sphere: function() {
              y.sphere(), v.sphere(), w.sphere();
            },
            lineStart: function() {
              y.lineStart(), v.lineStart(), w.lineStart();
            },
            lineEnd: function() {
              y.lineEnd(), v.lineEnd(), w.lineEnd();
            },
            polygonStart: function() {
              y.polygonStart(), v.polygonStart(), w.polygonStart();
            },
            polygonEnd: function() {
              y.polygonEnd(), v.polygonEnd(), w.polygonEnd();
            }
          };
        }, p.precision = function(g) {
          return arguments.length ? (t.precision(g), r.precision(g), o.precision(g), p) : t.precision();
        }, p.scale = function(g) {
          return arguments.length ? (t.scale(g), r.scale(g * 0.35), o.scale(g), p.translate(t.translate())) : t.scale();
        }, p.translate = function(g) {
          if (!arguments.length) return t.translate();
          var y = t.scale(), v = +g[0], w = +g[1];
          return c = t.translate(g).clipExtent([[v - 0.455 * y, w - 0.238 * y], [v + 0.455 * y, w + 0.238 * y]]).stream(a).point, d = r.translate([v - 0.307 * y, w + 0.201 * y]).clipExtent([[v - 0.425 * y + Rt, w + 0.12 * y + Rt], [v - 0.214 * y - Rt, w + 0.234 * y - Rt]]).stream(a).point, f = o.translate([v - 0.205 * y, w + 0.212 * y]).clipExtent([[v - 0.214 * y + Rt, w + 0.166 * y + Rt], [v - 0.115 * y - Rt, w + 0.234 * y - Rt]]).stream(a).point, p;
        }, p.scale(1070);
      };
      var ra, oa, br = {
        point: Kt,
        lineStart: Kt,
        lineEnd: Kt,
        polygonStart: function() {
          oa = 0, br.lineStart = rm;
        },
        polygonEnd: function() {
          br.lineStart = br.lineEnd = br.point = Kt, ra += D(oa / 2);
        }
      };
      function rm() {
        var t, r, o, s;
        br.point = function(c, d) {
          br.point = a, t = o = c, r = s = d;
        };
        function a(c, d) {
          oa += s * c - o * d, o = c, s = d;
        }
        br.lineEnd = function() {
          a(t, r);
        };
      }
      var Oi, Pi, Ni, Ii, om = {
        point: im,
        lineStart: Kt,
        lineEnd: Kt,
        polygonStart: Kt,
        polygonEnd: Kt
      };
      function im(t, r) {
        t < Oi && (Oi = t), t > Ni && (Ni = t), r < Pi && (Pi = r), r > Ii && (Ii = r);
      }
      function sm() {
        var t = Rc(4.5), r = [], o = {
          point: s,
          lineStart: function() {
            o.point = a;
          },
          lineEnd: d,
          polygonStart: function() {
            o.lineEnd = f;
          },
          polygonEnd: function() {
            o.lineEnd = d, o.point = s;
          },
          pointRadius: function(p) {
            return t = Rc(p), o;
          },
          result: function() {
            if (r.length) {
              var p = r.join("");
              return r = [], p;
            }
          }
        };
        function s(p, g) {
          r.push("M", p, ",", g, t);
        }
        function a(p, g) {
          r.push("M", p, ",", g), o.point = c;
        }
        function c(p, g) {
          r.push("L", p, ",", g);
        }
        function d() {
          o.point = s;
        }
        function f() {
          r.push("Z");
        }
        return o;
      }
      function Rc(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var jn = {
        point: Dr,
        lineStart: Oc,
        lineEnd: Pc,
        polygonStart: function() {
          jn.lineStart = am;
        },
        polygonEnd: function() {
          jn.point = Dr, jn.lineStart = Oc, jn.lineEnd = Pc;
        }
      };
      function Dr(t, r) {
        Ir += t, Lr += r, ++rr;
      }
      function Oc() {
        var t, r;
        jn.point = function(s, a) {
          jn.point = o, Dr(t = s, r = a);
        };
        function o(s, a) {
          var c = s - t, d = a - r, f = Math.sqrt(c * c + d * d);
          hr += f * (t + s) / 2, mr += f * (r + a) / 2, Xn += f, Dr(t = s, r = a);
        }
      }
      function Pc() {
        jn.point = Dr;
      }
      function am() {
        var t, r, o, s;
        jn.point = function(c, d) {
          jn.point = a, Dr(t = o = c, r = s = d);
        };
        function a(c, d) {
          var f = c - o, p = d - s, g = Math.sqrt(f * f + p * p);
          hr += g * (o + c) / 2, mr += g * (s + d) / 2, Xn += g, g = s * c - o * d, io += g * (o + c), so += g * (s + d), gr += g * 3, Dr(o = c, s = d);
        }
        jn.lineEnd = function() {
          a(t, r);
        };
      }
      function lm(t) {
        var r = 4.5, o = {
          point: s,
          lineStart: function() {
            o.point = a;
          },
          lineEnd: d,
          polygonStart: function() {
            o.lineEnd = f;
          },
          polygonEnd: function() {
            o.lineEnd = d, o.point = s;
          },
          pointRadius: function(p) {
            return r = p, o;
          },
          result: Kt
        };
        function s(p, g) {
          t.moveTo(p + r, g), t.arc(p, g, r, 0, Y);
        }
        function a(p, g) {
          t.moveTo(p, g), o.point = c;
        }
        function c(p, g) {
          t.lineTo(p, g);
        }
        function d() {
          o.point = s;
        }
        function f() {
          t.closePath();
        }
        return o;
      }
      function Nc(t) {
        var r = 0.5, o = Math.cos(30 * j), s = 16;
        function a(p) {
          return (s ? d : c)(p);
        }
        function c(p) {
          return Lc(p, function(g, y) {
            g = t(g, y), p.point(g[0], g[1]);
          });
        }
        function d(p) {
          var g, y, v, w, C, N, S, x, A, L, T, O, Q = {
            point: X,
            lineStart: K,
            lineEnd: at,
            polygonStart: function() {
              p.polygonStart(), Q.lineStart = pt;
            },
            polygonEnd: function() {
              p.polygonEnd(), Q.lineStart = K;
            }
          };
          function X(St, rt) {
            St = t(St, rt), p.point(St[0], St[1]);
          }
          function K() {
            x = NaN, Q.point = W, p.lineStart();
          }
          function W(St, rt) {
            var ft = Nr([St, rt]), yt = t(St, rt);
            f(x, A, S, L, T, O, x = yt[0], A = yt[1], S = St, L = ft[0], T = ft[1], O = ft[2], s, p), p.point(x, A);
          }
          function at() {
            Q.point = X, p.lineEnd();
          }
          function pt() {
            K(), Q.point = At, Q.lineEnd = vt;
          }
          function At(St, rt) {
            W(g = St, rt), y = x, v = A, w = L, C = T, N = O, Q.point = W;
          }
          function vt() {
            f(x, A, S, L, T, O, y, v, g, w, C, N, s, p), Q.lineEnd = at, at();
          }
          return Q;
        }
        function f(p, g, y, v, w, C, N, S, x, A, L, T, O, Q) {
          var X = N - p, K = S - g, W = X * X + K * K;
          if (W > 4 * r && O--) {
            var at = v + A, pt = w + L, At = C + T, vt = Math.sqrt(at * at + pt * pt + At * At), St = Math.asin(At /= vt), rt = D(D(At) - 1) < Rt || D(y - x) < Rt ? (y + x) / 2 : Math.atan2(pt, at), ft = t(rt, St), yt = ft[0], ot = ft[1], gt = yt - p, Pt = ot - g, jt = K * gt - X * Pt;
            (jt * jt / W > r || D((X * gt + K * Pt) / W - 0.5) > 0.3 || v * A + w * L + C * T < o) && (f(p, g, y, v, w, C, yt, ot, rt, at /= vt, pt /= vt, At, O, Q), Q.point(yt, ot), f(yt, ot, rt, at, pt, At, N, S, x, A, L, T, O, Q));
          }
        }
        return a.precision = function(p) {
          return arguments.length ? (s = (r = p * p) > 0 && 16, a) : Math.sqrt(r);
        }, a;
      }
      n.geo.path = function() {
        var t = 4.5, r, o, s, a, c;
        function d(p) {
          return p && (typeof t == "function" && a.pointRadius(+t.apply(this, arguments)), (!c || !c.valid) && (c = s(a)), n.geo.stream(p, c)), a.result();
        }
        d.area = function(p) {
          return ra = 0, n.geo.stream(p, s(br)), ra;
        }, d.centroid = function(p) {
          return Ir = Lr = rr = hr = mr = Xn = io = so = gr = 0, n.geo.stream(p, s(jn)), gr ? [io / gr, so / gr] : Xn ? [hr / Xn, mr / Xn] : rr ? [Ir / rr, Lr / rr] : [NaN, NaN];
        }, d.bounds = function(p) {
          return Ni = Ii = -(Oi = Pi = 1 / 0), n.geo.stream(p, s(om)), [[Oi, Pi], [Ni, Ii]];
        }, d.projection = function(p) {
          return arguments.length ? (s = (r = p) ? p.stream || cm(p) : Dt, f()) : r;
        }, d.context = function(p) {
          return arguments.length ? (a = (o = p) == null ? new sm() : new lm(p), typeof t != "function" && a.pointRadius(t), f()) : o;
        }, d.pointRadius = function(p) {
          return arguments.length ? (t = typeof p == "function" ? p : (a.pointRadius(+p), +p), d) : t;
        };
        function f() {
          return c = null, d;
        }
        return d.projection(n.geo.albersUsa()).context(null);
      };
      function cm(t) {
        var r = Nc(function(o, s) {
          return t([o * xt, s * xt]);
        });
        return function(o) {
          return Dc(r(o));
        };
      }
      n.geo.transform = function(t) {
        return {
          stream: function(r) {
            var o = new Ic(r);
            for (var s in t) o[s] = t[s];
            return o;
          }
        };
      };
      function Ic(t) {
        this.stream = t;
      }
      Ic.prototype = {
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
      function Lc(t, r) {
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
      n.geo.projection = yr, n.geo.projectionMutator = ia;
      function yr(t) {
        return ia(function() {
          return t;
        })();
      }
      function ia(t) {
        var r, o, s, a = Nc(function(W, at) {
          return W = r(W, at), [W[0] * c + C, N - W[1] * c];
        }), c = 150, d = 480, f = 250, p = 0, g = 0, y = 0, v = 0, w = 0, C, N, S = Cc, x = Dt, A = null, L = null, T;
        function O(W) {
          return W = s(W[0] * j, W[1] * j), [W[0] * c + C, N - W[1] * c];
        }
        function Q(W) {
          return W = s.invert((W[0] - C) / c, (N - W[1]) / c), W && [W[0] * xt, W[1] * xt];
        }
        O.stream = function(W) {
          return T && (T.valid = !1), T = Dc(S(o, a(x(W)))), T.valid = !0, T;
        }, O.clipAngle = function(W) {
          return arguments.length ? (S = W == null ? (A = W, Cc) : nm((A = +W) * j), K()) : A;
        }, O.clipExtent = function(W) {
          return arguments.length ? (L = W, x = W ? Mc(W[0][0], W[0][1], W[1][0], W[1][1]) : Dt, K()) : L;
        }, O.scale = function(W) {
          return arguments.length ? (c = +W, X()) : c;
        }, O.translate = function(W) {
          return arguments.length ? (d = +W[0], f = +W[1], X()) : [d, f];
        }, O.center = function(W) {
          return arguments.length ? (p = W[0] % 360 * j, g = W[1] % 360 * j, X()) : [p * xt, g * xt];
        }, O.rotate = function(W) {
          return arguments.length ? (y = W[0] % 360 * j, v = W[1] % 360 * j, w = W.length > 2 ? W[2] % 360 * j : 0, X()) : [y * xt, v * xt, w * xt];
        }, n.rebind(O, a, "precision");
        function X() {
          s = wc(o = sa(y, v, w), r);
          var W = r(p, g);
          return C = d - W[0] * c, N = f + W[1] * c, K();
        }
        function K() {
          return T && (T.valid = !1, T = null), O;
        }
        return function() {
          return r = t.apply(this, arguments), O.invert = r.invert && Q, X();
        };
      }
      function Dc(t) {
        return Lc(t, function(r, o) {
          t.point(r * j, o * j);
        });
      }
      function Io(t, r) {
        return [t, r];
      }
      (n.geo.equirectangular = function() {
        return yr(Io);
      }).raw = Io.invert = Io, n.geo.rotation = function(t) {
        t = sa(t[0] % 360 * j, t[1] * j, t.length > 2 ? t[2] * j : 0);
        function r(o) {
          return o = t(o[0] * j, o[1] * j), o[0] *= xt, o[1] *= xt, o;
        }
        return r.invert = function(o) {
          return o = t.invert(o[0] * j, o[1] * j), o[0] *= xt, o[1] *= xt, o;
        }, r;
      };
      function Fc(t, r) {
        return [t > Vt ? t - Y : t < -Vt ? t + Y : t, r];
      }
      Fc.invert = Io;
      function sa(t, r, o) {
        return t ? r || o ? wc(Uc(t), zc(r, o)) : Uc(t) : r || o ? zc(r, o) : Fc;
      }
      function $c(t) {
        return function(r, o) {
          return r += t, [r > Vt ? r - Y : r < -Vt ? r + Y : r, o];
        };
      }
      function Uc(t) {
        var r = $c(t);
        return r.invert = $c(-t), r;
      }
      function zc(t, r) {
        var o = Math.cos(t), s = Math.sin(t), a = Math.cos(r), c = Math.sin(r);
        function d(f, p) {
          var g = Math.cos(p), y = Math.cos(f) * g, v = Math.sin(f) * g, w = Math.sin(p), C = w * o + y * s;
          return [Math.atan2(v * a - C * c, y * o - w * s), ae(C * a + v * c)];
        }
        return d.invert = function(f, p) {
          var g = Math.cos(p), y = Math.cos(f) * g, v = Math.sin(f) * g, w = Math.sin(p), C = w * a - v * c;
          return [Math.atan2(v * a + w * c, y * o + C * s), ae(C * o - y * s)];
        }, d;
      }
      n.geo.circle = function() {
        var t = [0, 0], r, o = 6, s;
        function a() {
          var c = typeof t == "function" ? t.apply(this, arguments) : t, d = sa(-c[0] * j, -c[1] * j, 0).invert, f = [];
          return s(null, null, 1, {
            point: function(p, g) {
              f.push(p = d(p, g)), p[0] *= xt, p[1] *= xt;
            }
          }), {
            type: "Polygon",
            coordinates: [f]
          };
        }
        return a.origin = function(c) {
          return arguments.length ? (t = c, a) : t;
        }, a.angle = function(c) {
          return arguments.length ? (s = aa((r = +c) * j, o * j), a) : r;
        }, a.precision = function(c) {
          return arguments.length ? (s = aa(r * j, (o = +c) * j), a) : o;
        }, a.angle(90);
      };
      function aa(t, r) {
        var o = Math.cos(t), s = Math.sin(t);
        return function(a, c, d, f) {
          var p = d * r;
          a != null ? (a = Bc(o, a), c = Bc(o, c), (d > 0 ? a < c : a > c) && (a += d * Y)) : (a = t + d * Y, c = t - 0.5 * p);
          for (var g, y = a; d > 0 ? y > c : y < c; y -= p)
            f.point((g = Ci([o, -s * Math.cos(y), -s * Math.sin(y)]))[0], g[1]);
        };
      }
      function Bc(t, r) {
        var o = Nr(r);
        o[0] -= t, xi(o);
        var s = le(-o[1]);
        return ((-o[2] < 0 ? -s : s) + 2 * Math.PI - Rt) % (2 * Math.PI);
      }
      n.geo.distance = function(t, r) {
        var o = (r[0] - t[0]) * j, s = t[1] * j, a = r[1] * j, c = Math.sin(o), d = Math.cos(o), f = Math.sin(s), p = Math.cos(s), g = Math.sin(a), y = Math.cos(a), v;
        return Math.atan2(Math.sqrt((v = y * c) * v + (v = p * g - f * y * d) * v), f * g + p * y * d);
      }, n.geo.graticule = function() {
        var t, r, o, s, a, c, d, f, p = 10, g = p, y = 90, v = 360, w, C, N, S, x = 2.5;
        function A() {
          return {
            type: "MultiLineString",
            coordinates: L()
          };
        }
        function L() {
          return n.range(Math.ceil(s / y) * y, o, y).map(N).concat(n.range(Math.ceil(f / v) * v, d, v).map(S)).concat(n.range(Math.ceil(r / p) * p, t, p).filter(function(T) {
            return D(T % y) > Rt;
          }).map(w)).concat(n.range(Math.ceil(c / g) * g, a, g).filter(function(T) {
            return D(T % v) > Rt;
          }).map(C));
        }
        return A.lines = function() {
          return L().map(function(T) {
            return {
              type: "LineString",
              coordinates: T
            };
          });
        }, A.outline = function() {
          return {
            type: "Polygon",
            coordinates: [N(s).concat(S(d).slice(1), N(o).reverse().slice(1), S(f).reverse().slice(1))]
          };
        }, A.extent = function(T) {
          return arguments.length ? A.majorExtent(T).minorExtent(T) : A.minorExtent();
        }, A.majorExtent = function(T) {
          return arguments.length ? (s = +T[0][0], o = +T[1][0], f = +T[0][1], d = +T[1][1], s > o && (T = s, s = o, o = T), f > d && (T = f, f = d, d = T), A.precision(x)) : [[s, f], [o, d]];
        }, A.minorExtent = function(T) {
          return arguments.length ? (r = +T[0][0], t = +T[1][0], c = +T[0][1], a = +T[1][1], r > t && (T = r, r = t, t = T), c > a && (T = c, c = a, a = T), A.precision(x)) : [[r, c], [t, a]];
        }, A.step = function(T) {
          return arguments.length ? A.majorStep(T).minorStep(T) : A.minorStep();
        }, A.majorStep = function(T) {
          return arguments.length ? (y = +T[0], v = +T[1], A) : [y, v];
        }, A.minorStep = function(T) {
          return arguments.length ? (p = +T[0], g = +T[1], A) : [p, g];
        }, A.precision = function(T) {
          return arguments.length ? (x = +T, w = jc(c, a, 90), C = qc(r, t, x), N = jc(f, d, 90), S = qc(s, o, x), A) : x;
        }, A.majorExtent([[-180, -90 + Rt], [180, 90 - Rt]]).minorExtent([[-180, -80 - Rt], [180, 80 + Rt]]);
      };
      function jc(t, r, o) {
        var s = n.range(t, r - Rt, o).concat(r);
        return function(a) {
          return s.map(function(c) {
            return [a, c];
          });
        };
      }
      function qc(t, r, o) {
        var s = n.range(t, r - Rt, o).concat(r);
        return function(a) {
          return s.map(function(c) {
            return [c, a];
          });
        };
      }
      function la(t) {
        return t.source;
      }
      function ca(t) {
        return t.target;
      }
      n.geo.greatArc = function() {
        var t = la, r, o = ca, s;
        function a() {
          return {
            type: "LineString",
            coordinates: [r || t.apply(this, arguments), s || o.apply(this, arguments)]
          };
        }
        return a.distance = function() {
          return n.geo.distance(r || t.apply(this, arguments), s || o.apply(this, arguments));
        }, a.source = function(c) {
          return arguments.length ? (t = c, r = typeof c == "function" ? null : c, a) : t;
        }, a.target = function(c) {
          return arguments.length ? (o = c, s = typeof c == "function" ? null : c, a) : o;
        }, a.precision = function() {
          return arguments.length ? a : 0;
        }, a;
      }, n.geo.interpolate = function(t, r) {
        return um(t[0] * j, t[1] * j, r[0] * j, r[1] * j);
      };
      function um(t, r, o, s) {
        var a = Math.cos(r), c = Math.sin(r), d = Math.cos(s), f = Math.sin(s), p = a * Math.cos(t), g = a * Math.sin(t), y = d * Math.cos(o), v = d * Math.sin(o), w = 2 * Math.asin(Math.sqrt(rn(s - r) + a * d * rn(o - t))), C = 1 / Math.sin(w), N = w ? function(S) {
          var x = Math.sin(S *= w) * C, A = Math.sin(w - S) * C, L = A * p + x * y, T = A * g + x * v, O = A * c + x * f;
          return [Math.atan2(T, L) * xt, Math.atan2(O, Math.sqrt(L * L + T * T)) * xt];
        } : function() {
          return [t * xt, r * xt];
        };
        return N.distance = w, N;
      }
      n.geo.length = function(t) {
        return ua = 0, n.geo.stream(t, ao), ua;
      };
      var ua, ao = {
        sphere: Kt,
        point: Kt,
        lineStart: fm,
        lineEnd: Kt,
        polygonStart: Kt,
        polygonEnd: Kt
      };
      function fm() {
        var t, r, o;
        ao.point = function(a, c) {
          t = a * j, r = Math.sin(c *= j), o = Math.cos(c), ao.point = s;
        }, ao.lineEnd = function() {
          ao.point = ao.lineEnd = Kt;
        };
        function s(a, c) {
          var d = Math.sin(c *= j), f = Math.cos(c), p = D((a *= j) - t), g = Math.cos(p);
          ua += Math.atan2(Math.sqrt((p = f * Math.sin(p)) * p + (p = o * d - r * f * g) * p), r * d + o * f * g), t = a, r = d, o = f;
        }
      }
      function Lo(t, r) {
        function o(s, a) {
          var c = Math.cos(s), d = Math.cos(a), f = t(c * d);
          return [f * d * Math.sin(s), f * Math.sin(a)];
        }
        return o.invert = function(s, a) {
          var c = Math.sqrt(s * s + a * a), d = r(c), f = Math.sin(d), p = Math.cos(d);
          return [Math.atan2(s * f, c * p), Math.asin(c && a * f / c)];
        }, o;
      }
      var Hc = Lo(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (n.geo.azimuthalEqualArea = function() {
        return yr(Hc);
      }).raw = Hc;
      var Vc = Lo(function(t) {
        var r = Math.acos(t);
        return r && r / Math.sin(r);
      }, Dt);
      (n.geo.azimuthalEquidistant = function() {
        return yr(Vc);
      }).raw = Vc;
      function Wc(t, r) {
        var o = Math.cos(t), s = function(f) {
          return Math.tan(Vt / 4 + f / 2);
        }, a = t === r ? Math.sin(t) : Math.log(o / Math.cos(r)) / Math.log(s(r) / s(t)), c = o * Math.pow(s(t), a) / a;
        if (!a) return Li;
        function d(f, p) {
          c > 0 ? p < -tt + Rt && (p = -tt + Rt) : p > tt - Rt && (p = tt - Rt);
          var g = c / Math.pow(s(p), a);
          return [g * Math.sin(a * f), c - g * Math.cos(a * f)];
        }
        return d.invert = function(f, p) {
          var g = c - p, y = Ft(a) * Math.sqrt(f * f + g * g);
          return [Math.atan2(f, g) / a, 2 * Math.atan(Math.pow(c / y, 1 / a)) - tt];
        }, d;
      }
      (n.geo.conicConformal = function() {
        return na(Wc);
      }).raw = Wc;
      function Yc(t, r) {
        var o = Math.cos(t), s = t === r ? Math.sin(t) : (o - Math.cos(r)) / (r - t), a = o / s + t;
        if (D(s) < Rt) return Io;
        function c(d, f) {
          var p = a - f;
          return [p * Math.sin(s * d), a - p * Math.cos(s * d)];
        }
        return c.invert = function(d, f) {
          var p = a - f;
          return [Math.atan2(d, p) / s, a - Ft(s) * Math.sqrt(d * d + p * p)];
        }, c;
      }
      (n.geo.conicEquidistant = function() {
        return na(Yc);
      }).raw = Yc;
      var Kc = Lo(function(t) {
        return 1 / t;
      }, Math.atan);
      (n.geo.gnomonic = function() {
        return yr(Kc);
      }).raw = Kc;
      function Li(t, r) {
        return [t, Math.log(Math.tan(Vt / 4 + r / 2))];
      }
      Li.invert = function(t, r) {
        return [t, 2 * Math.atan(Math.exp(r)) - tt];
      };
      function Xc(t) {
        var r = yr(t), o = r.scale, s = r.translate, a = r.clipExtent, c;
        return r.scale = function() {
          var d = o.apply(r, arguments);
          return d === r ? c ? r.clipExtent(null) : r : d;
        }, r.translate = function() {
          var d = s.apply(r, arguments);
          return d === r ? c ? r.clipExtent(null) : r : d;
        }, r.clipExtent = function(d) {
          var f = a.apply(r, arguments);
          if (f === r) {
            if (c = d == null) {
              var p = Vt * o(), g = s();
              a([[g[0] - p, g[1] - p], [g[0] + p, g[1] + p]]);
            }
          } else c && (f = null);
          return f;
        }, r.clipExtent(null);
      }
      (n.geo.mercator = function() {
        return Xc(Li);
      }).raw = Li;
      var Gc = Lo(function() {
        return 1;
      }, Math.asin);
      (n.geo.orthographic = function() {
        return yr(Gc);
      }).raw = Gc;
      var Jc = Lo(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (n.geo.stereographic = function() {
        return yr(Jc);
      }).raw = Jc;
      function fa(t, r) {
        return [Math.log(Math.tan(Vt / 4 + r / 2)), -t];
      }
      fa.invert = function(t, r) {
        return [-r, 2 * Math.atan(Math.exp(t)) - tt];
      }, (n.geo.transverseMercator = function() {
        var t = Xc(fa), r = t.center, o = t.rotate;
        return t.center = function(s) {
          return s ? r([-s[1], s[0]]) : (s = r(), [s[1], -s[0]]);
        }, t.rotate = function(s) {
          return s ? o([s[0], s[1], s.length > 2 ? s[2] + 90 : 90]) : (s = o(), [s[0], s[1], s[2] - 90]);
        }, o([0, 0, 90]);
      }).raw = fa, n.geom = {};
      function lo(t) {
        return t[0];
      }
      function Do(t) {
        return t[1];
      }
      n.geom.hull = function(t) {
        var r = lo, o = Do;
        if (arguments.length) return s(t);
        function s(a) {
          if (a.length < 3) return [];
          var c = fe(r), d = fe(o), f, p = a.length, g = [], y = [];
          for (f = 0; f < p; f++)
            g.push([+c.call(this, a[f], f), +d.call(this, a[f], f), f]);
          for (g.sort(dm), f = 0; f < p; f++) y.push([g[f][0], -g[f][1]]);
          var v = Qc(g), w = Qc(y), C = w[0] === v[0], N = w[w.length - 1] === v[v.length - 1], S = [];
          for (f = v.length - 1; f >= 0; --f) S.push(a[g[v[f]][2]]);
          for (f = +C; f < w.length - N; ++f) S.push(a[g[w[f]][2]]);
          return S;
        }
        return s.x = function(a) {
          return arguments.length ? (r = a, s) : r;
        }, s.y = function(a) {
          return arguments.length ? (o = a, s) : o;
        }, s;
      };
      function Qc(t) {
        for (var r = t.length, o = [0, 1], s = 2, a = 2; a < r; a++) {
          for (; s > 1 && Bt(t[o[s - 2]], t[o[s - 1]], t[a]) <= 0; ) --s;
          o[s++] = a;
        }
        return o.slice(0, s);
      }
      function dm(t, r) {
        return t[0] - r[0] || t[1] - r[1];
      }
      n.geom.polygon = function(t) {
        return Ee(t, Di), t;
      };
      var Di = n.geom.polygon.prototype = [];
      Di.area = function() {
        for (var t = -1, r = this.length, o, s = this[r - 1], a = 0; ++t < r; )
          o = s, s = this[t], a += o[1] * s[0] - o[0] * s[1];
        return a * 0.5;
      }, Di.centroid = function(t) {
        var r = -1, o = this.length, s = 0, a = 0, c, d = this[o - 1], f;
        for (arguments.length || (t = -1 / (6 * this.area())); ++r < o; )
          c = d, d = this[r], f = c[0] * d[1] - d[0] * c[1], s += (c[0] + d[0]) * f, a += (c[1] + d[1]) * f;
        return [s * t, a * t];
      }, Di.clip = function(t) {
        for (var r, o = Zc(t), s = -1, a = this.length - Zc(this), c, d, f = this[a - 1], p, g, y; ++s < a; ) {
          for (r = t.slice(), t.length = 0, p = this[s], g = r[(d = r.length - o) - 1], c = -1; ++c < d; )
            y = r[c], da(y, f, p) ? (da(g, f, p) || t.push(pa(g, y, f, p)), t.push(y)) : da(g, f, p) && t.push(pa(g, y, f, p)), g = y;
          o && t.push(t[0]), f = p;
        }
        return t;
      };
      function da(t, r, o) {
        return (o[0] - r[0]) * (t[1] - r[1]) < (o[1] - r[1]) * (t[0] - r[0]);
      }
      function pa(t, r, o, s) {
        var a = t[0], c = o[0], d = r[0] - a, f = s[0] - c, p = t[1], g = o[1], y = r[1] - p, v = s[1] - g, w = (f * (p - g) - v * (a - c)) / (v * d - f * y);
        return [a + w * d, p + w * y];
      }
      function Zc(t) {
        var r = t[0], o = t[t.length - 1];
        return !(r[0] - o[0] || r[1] - o[1]);
      }
      var co, Fr, uo, tu = [], ha, Fo, eu = [];
      function pm() {
        Ui(this), this.edge = this.site = this.circle = null;
      }
      function nu(t) {
        var r = tu.pop() || new pm();
        return r.site = t, r;
      }
      function ma(t) {
        po(t), uo.remove(t), tu.push(t), Ui(t);
      }
      function hm(t) {
        var r = t.circle, o = r.x, s = r.cy, a = {
          x: o,
          y: s
        }, c = t.P, d = t.N, f = [t];
        ma(t);
        for (var p = c; p.circle && D(o - p.circle.x) < Rt && D(s - p.circle.cy) < Rt; )
          c = p.P, f.unshift(p), ma(p), p = c;
        f.unshift(p), po(p);
        for (var g = d; g.circle && D(o - g.circle.x) < Rt && D(s - g.circle.cy) < Rt; )
          d = g.N, f.push(g), ma(g), g = d;
        f.push(g), po(g);
        var y = f.length, v;
        for (v = 1; v < y; ++v)
          g = f[v], p = f[v - 1], Fi(g.edge, p.site, g.site, a);
        p = f[0], g = f[y - 1], g.edge = $o(p.site, g.site, null, a), fo(p), fo(g);
      }
      function mm(t) {
        for (var r = t.x, o = t.y, s, a, c, d, f = uo._; f; )
          if (c = ru(f, o) - r, c > Rt) f = f.L;
          else if (d = r - gm(f, o), d > Rt) {
            if (!f.R) {
              s = f;
              break;
            }
            f = f.R;
          } else {
            c > -Rt ? (s = f.P, a = f) : d > -Rt ? (s = f, a = f.N) : s = a = f;
            break;
          }
        var p = nu(t);
        if (uo.insert(s, p), !(!s && !a)) {
          if (s === a) {
            po(s), a = nu(s.site), uo.insert(p, a), p.edge = a.edge = $o(s.site, p.site), fo(s), fo(a);
            return;
          }
          if (!a) {
            p.edge = $o(s.site, p.site);
            return;
          }
          po(s), po(a);
          var g = s.site, y = g.x, v = g.y, w = t.x - y, C = t.y - v, N = a.site, S = N.x - y, x = N.y - v, A = 2 * (w * x - C * S), L = w * w + C * C, T = S * S + x * x, O = {
            x: (x * L - C * T) / A + y,
            y: (w * T - S * L) / A + v
          };
          Fi(a.edge, g, N, O), p.edge = $o(g, t, null, O), a.edge = $o(t, N, null, O), fo(s), fo(a);
        }
      }
      function ru(t, r) {
        var o = t.site, s = o.x, a = o.y, c = a - r;
        if (!c) return s;
        var d = t.P;
        if (!d) return -1 / 0;
        o = d.site;
        var f = o.x, p = o.y, g = p - r;
        if (!g) return f;
        var y = f - s, v = 1 / c - 1 / g, w = y / g;
        return v ? (-w + Math.sqrt(w * w - 2 * v * (y * y / (-2 * g) - p + g / 2 + a - c / 2))) / v + s : (s + f) / 2;
      }
      function gm(t, r) {
        var o = t.N;
        if (o) return ru(o, r);
        var s = t.site;
        return s.y === r ? s.x : 1 / 0;
      }
      function ou(t) {
        this.site = t, this.edges = [];
      }
      ou.prototype.prepare = function() {
        for (var t = this.edges, r = t.length, o; r--; )
          o = t[r].edge, (!o.b || !o.a) && t.splice(r, 1);
        return t.sort(iu), t.length;
      };
      function bm(t) {
        for (var r = t[0][0], o = t[1][0], s = t[0][1], a = t[1][1], c, d, f, p, g = Fr, y = g.length, v, w, C, N, S, x; y--; )
          if (v = g[y], !(!v || !v.prepare()))
            for (C = v.edges, N = C.length, w = 0; w < N; )
              x = C[w].end(), f = x.x, p = x.y, S = C[++w % N].start(), c = S.x, d = S.y, (D(f - c) > Rt || D(p - d) > Rt) && (C.splice(w, 0, new $i(wm(v.site, x, D(f - r) < Rt && a - p > Rt ? {
                x: r,
                y: D(c - r) < Rt ? d : a
              } : D(p - a) < Rt && o - f > Rt ? {
                x: D(d - a) < Rt ? c : o,
                y: a
              } : D(f - o) < Rt && p - s > Rt ? {
                x: o,
                y: D(c - o) < Rt ? d : s
              } : D(p - s) < Rt && f - r > Rt ? {
                x: D(d - s) < Rt ? c : r,
                y: s
              } : null), v.site, null)), ++N);
      }
      function iu(t, r) {
        return r.angle - t.angle;
      }
      function ym() {
        Ui(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function fo(t) {
        var r = t.P, o = t.N;
        if (!(!r || !o)) {
          var s = r.site, a = t.site, c = o.site;
          if (s !== c) {
            var d = a.x, f = a.y, p = s.x - d, g = s.y - f, y = c.x - d, x = c.y - f, v = 2 * (p * x - g * y);
            if (!(v >= -Ar)) {
              var w = p * p + g * g, C = y * y + x * x, N = (x * w - g * C) / v, S = (p * C - y * w) / v, x = S + f, A = eu.pop() || new ym();
              A.arc = t, A.site = a, A.x = N + d, A.y = x + Math.sqrt(N * N + S * S), A.cy = x, t.circle = A;
              for (var L = null, T = Fo._; T; )
                if (A.y < T.y || A.y === T.y && A.x <= T.x)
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
              Fo.insert(L, A), L || (ha = A);
            }
          }
        }
      }
      function po(t) {
        var r = t.circle;
        r && (r.P || (ha = r.N), Fo.remove(r), eu.push(r), Ui(r), t.circle = null);
      }
      function _m(t) {
        for (var r = co, o = Ac(t[0][0], t[0][1], t[1][0], t[1][1]), s = r.length, a; s--; )
          a = r[s], (!vm(a, t) || !o(a) || D(a.a.x - a.b.x) < Rt && D(a.a.y - a.b.y) < Rt) && (a.a = a.b = null, r.splice(s, 1));
      }
      function vm(t, r) {
        var o = t.b;
        if (o) return !0;
        var s = t.a, a = r[0][0], c = r[1][0], d = r[0][1], f = r[1][1], p = t.l, g = t.r, y = p.x, v = p.y, w = g.x, C = g.y, N = (y + w) / 2, S = (v + C) / 2, x, A;
        if (C === v) {
          if (N < a || N >= c) return;
          if (y > w) {
            if (!s) s = {
              x: N,
              y: d
            };
            else if (s.y >= f) return;
            o = {
              x: N,
              y: f
            };
          } else {
            if (!s) s = {
              x: N,
              y: f
            };
            else if (s.y < d) return;
            o = {
              x: N,
              y: d
            };
          }
        } else if (x = (y - w) / (C - v), A = S - x * N, x < -1 || x > 1)
          if (y > w) {
            if (!s) s = {
              x: (d - A) / x,
              y: d
            };
            else if (s.y >= f) return;
            o = {
              x: (f - A) / x,
              y: f
            };
          } else {
            if (!s) s = {
              x: (f - A) / x,
              y: f
            };
            else if (s.y < d) return;
            o = {
              x: (d - A) / x,
              y: d
            };
          }
        else if (v < C) {
          if (!s) s = {
            x: a,
            y: x * a + A
          };
          else if (s.x >= c) return;
          o = {
            x: c,
            y: x * c + A
          };
        } else {
          if (!s) s = {
            x: c,
            y: x * c + A
          };
          else if (s.x < a) return;
          o = {
            x: a,
            y: x * a + A
          };
        }
        return t.a = s, t.b = o, !0;
      }
      function su(t, r) {
        this.l = t, this.r = r, this.a = this.b = null;
      }
      function $o(t, r, o, s) {
        var a = new su(t, r);
        return co.push(a), o && Fi(a, t, r, o), s && Fi(a, r, t, s), Fr[t.i].edges.push(new $i(a, t, r)), Fr[r.i].edges.push(new $i(a, r, t)), a;
      }
      function wm(t, r, o) {
        var s = new su(t, null);
        return s.a = r, s.b = o, co.push(s), s;
      }
      function Fi(t, r, o, s) {
        !t.a && !t.b ? (t.a = s, t.l = r, t.r = o) : t.l === o ? t.b = s : t.a = s;
      }
      function $i(t, r, o) {
        var s = t.a, a = t.b;
        this.edge = t, this.site = r, this.angle = o ? Math.atan2(o.y - r.y, o.x - r.x) : t.l === r ? Math.atan2(a.x - s.x, s.y - a.y) : Math.atan2(s.x - a.x, a.y - s.y);
      }
      $i.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function ga() {
        this._ = null;
      }
      function Ui(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      ga.prototype = {
        insert: function(t, r) {
          var o, s, a;
          if (t) {
            if (r.P = t, r.N = t.N, t.N && (t.N.P = r), t.N = r, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = r;
            } else
              t.R = r;
            o = t;
          } else this._ ? (t = au(this._), r.P = null, r.N = t, t.P = t.L = r, o = t) : (r.P = r.N = null, this._ = r, o = null);
          for (r.L = r.R = null, r.U = o, r.C = !0, t = r; o && o.C; )
            s = o.U, o === s.L ? (a = s.R, a && a.C ? (o.C = a.C = !1, s.C = !0, t = s) : (t === o.R && (Uo(this, o), t = o, o = t.U), o.C = !1, s.C = !0, zo(this, s))) : (a = s.L, a && a.C ? (o.C = a.C = !1, s.C = !0, t = s) : (t === o.L && (zo(this, o), t = o, o = t.U), o.C = !1, s.C = !0, Uo(this, s))), o = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var r = t.U, o, s = t.L, a = t.R, c, d;
          if (s ? a ? c = au(a) : c = s : c = a, r ? r.L === t ? r.L = c : r.R = c : this._ = c, s && a ? (d = c.C, c.C = t.C, c.L = s, s.U = c, c !== a ? (r = c.U, c.U = t.U, t = c.R, r.L = t, c.R = a, a.U = c) : (c.U = r, r = c, t = c.R)) : (d = t.C, t = c), t && (t.U = r), !d) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === r.L) {
                if (o = r.R, o.C && (o.C = !1, r.C = !0, Uo(this, r), o = r.R), o.L && o.L.C || o.R && o.R.C) {
                  (!o.R || !o.R.C) && (o.L.C = !1, o.C = !0, zo(this, o), o = r.R), o.C = r.C, r.C = o.R.C = !1, Uo(this, r), t = this._;
                  break;
                }
              } else if (o = r.L, o.C && (o.C = !1, r.C = !0, zo(this, r), o = r.L), o.L && o.L.C || o.R && o.R.C) {
                (!o.L || !o.L.C) && (o.R.C = !1, o.C = !0, Uo(this, o), o = r.L), o.C = r.C, r.C = o.L.C = !1, zo(this, r), t = this._;
                break;
              }
              o.C = !0, t = r, r = r.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function Uo(t, r) {
        var o = r, s = r.R, a = o.U;
        a ? a.L === o ? a.L = s : a.R = s : t._ = s, s.U = a, o.U = s, o.R = s.L, o.R && (o.R.U = o), s.L = o;
      }
      function zo(t, r) {
        var o = r, s = r.L, a = o.U;
        a ? a.L === o ? a.L = s : a.R = s : t._ = s, s.U = a, o.U = s, o.L = s.R, o.L && (o.L.U = o), s.R = o;
      }
      function au(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function ba(t, r) {
        var o = t.sort(Em).pop(), s, a, c;
        for (co = [], Fr = new Array(t.length), uo = new ga(), Fo = new ga(); ; )
          if (c = ha, o && (!c || o.y < c.y || o.y === c.y && o.x < c.x))
            (o.x !== s || o.y !== a) && (Fr[o.i] = new ou(o), mm(o), s = o.x, a = o.y), o = t.pop();
          else if (c)
            hm(c.arc);
          else
            break;
        r && (_m(r), bm(r));
        var d = {
          cells: Fr,
          edges: co
        };
        return uo = Fo = co = Fr = null, d;
      }
      function Em(t, r) {
        return r.y - t.y || r.x - t.x;
      }
      n.geom.voronoi = function(t) {
        var r = lo, o = Do, s = r, a = o, c = zi;
        if (t) return d(t);
        function d(p) {
          var g = new Array(p.length), y = c[0][0], v = c[0][1], w = c[1][0], C = c[1][1];
          return ba(f(p), c).cells.forEach(function(N, S) {
            var x = N.edges, A = N.site, L = g[S] = x.length ? x.map(function(T) {
              var O = T.start();
              return [O.x, O.y];
            }) : A.x >= y && A.x <= w && A.y >= v && A.y <= C ? [[y, C], [w, C], [w, v], [y, v]] : [];
            L.point = p[S];
          }), g;
        }
        function f(p) {
          return p.map(function(g, y) {
            return {
              x: Math.round(s(g, y) / Rt) * Rt,
              y: Math.round(a(g, y) / Rt) * Rt,
              i: y
            };
          });
        }
        return d.links = function(p) {
          return ba(f(p)).edges.filter(function(g) {
            return g.l && g.r;
          }).map(function(g) {
            return {
              source: p[g.l.i],
              target: p[g.r.i]
            };
          });
        }, d.triangles = function(p) {
          var g = [];
          return ba(f(p)).cells.forEach(function(y, v) {
            for (var w = y.site, C = y.edges.sort(iu), N = -1, S = C.length, x, A = C[S - 1].edge, L = A.l === w ? A.r : A.l; ++N < S; )
              x = L, A = C[N].edge, L = A.l === w ? A.r : A.l, v < x.i && v < L.i && Sm(w, x, L) < 0 && g.push([p[v], p[x.i], p[L.i]]);
          }), g;
        }, d.x = function(p) {
          return arguments.length ? (s = fe(r = p), d) : r;
        }, d.y = function(p) {
          return arguments.length ? (a = fe(o = p), d) : o;
        }, d.clipExtent = function(p) {
          return arguments.length ? (c = p ?? zi, d) : c === zi ? null : c;
        }, d.size = function(p) {
          return arguments.length ? d.clipExtent(p && [[0, 0], p]) : c === zi ? null : c && c[1];
        }, d;
      };
      var zi = [[-1e6, -1e6], [1e6, 1e6]];
      function Sm(t, r, o) {
        return (t.x - o.x) * (r.y - t.y) - (t.x - r.x) * (o.y - t.y);
      }
      n.geom.delaunay = function(t) {
        return n.geom.voronoi().triangles(t);
      }, n.geom.quadtree = function(t, r, o, s, a) {
        var c = lo, d = Do, f;
        if (f = arguments.length)
          return c = km, d = xm, f === 3 && (a = o, s = r, o = r = 0), p(t);
        function p(g) {
          var y, v = fe(c), w = fe(d), C, N, S, x, A, L, T, O;
          if (r != null)
            A = r, L = o, T = s, O = a;
          else if (T = O = -(A = L = 1 / 0), C = [], N = [], x = g.length, f) for (S = 0; S < x; ++S)
            y = g[S], y.x < A && (A = y.x), y.y < L && (L = y.y), y.x > T && (T = y.x), y.y > O && (O = y.y), C.push(y.x), N.push(y.y);
          else for (S = 0; S < x; ++S) {
            var Q = +v(y = g[S], S), X = +w(y, S);
            Q < A && (A = Q), X < L && (L = X), Q > T && (T = Q), X > O && (O = X), C.push(Q), N.push(X);
          }
          var K = T - A, W = O - L;
          K > W ? O = L + K : T = A + W;
          function at(vt, St, rt, ft, yt, ot, gt, Pt) {
            if (!(isNaN(rt) || isNaN(ft)))
              if (vt.leaf) {
                var jt = vt.x, Wt = vt.y;
                if (jt != null)
                  if (D(jt - rt) + D(Wt - ft) < 0.01)
                    pt(vt, St, rt, ft, yt, ot, gt, Pt);
                  else {
                    var se = vt.point;
                    vt.x = vt.y = vt.point = null, pt(vt, se, jt, Wt, yt, ot, gt, Pt), pt(vt, St, rt, ft, yt, ot, gt, Pt);
                  }
                else
                  vt.x = rt, vt.y = ft, vt.point = St;
              } else
                pt(vt, St, rt, ft, yt, ot, gt, Pt);
          }
          function pt(vt, St, rt, ft, yt, ot, gt, Pt) {
            var jt = (yt + gt) * 0.5, Wt = (ot + Pt) * 0.5, se = rt >= jt, me = ft >= Wt, dn = me << 1 | se;
            vt.leaf = !1, vt = vt.nodes[dn] || (vt.nodes[dn] = lu()), se ? yt = jt : gt = jt, me ? ot = Wt : Pt = Wt, at(vt, St, rt, ft, yt, ot, gt, Pt);
          }
          var At = lu();
          if (At.add = function(vt) {
            at(At, vt, +v(vt, ++S), +w(vt, S), A, L, T, O);
          }, At.visit = function(vt) {
            Bo(vt, At, A, L, T, O);
          }, At.find = function(vt) {
            return Cm(At, vt[0], vt[1], A, L, T, O);
          }, S = -1, r == null) {
            for (; ++S < x; )
              at(At, g[S], C[S], N[S], A, L, T, O);
            --S;
          } else g.forEach(At.add);
          return C = N = g = y = null, At;
        }
        return p.x = function(g) {
          return arguments.length ? (c = g, p) : c;
        }, p.y = function(g) {
          return arguments.length ? (d = g, p) : d;
        }, p.extent = function(g) {
          return arguments.length ? (g == null ? r = o = s = a = null : (r = +g[0][0], o = +g[0][1], s = +g[1][0], a = +g[1][1]), p) : r == null ? null : [[r, o], [s, a]];
        }, p.size = function(g) {
          return arguments.length ? (g == null ? r = o = s = a = null : (r = o = 0, s = +g[0], a = +g[1]), p) : r == null ? null : [s - r, a - o];
        }, p;
      };
      function km(t) {
        return t.x;
      }
      function xm(t) {
        return t.y;
      }
      function lu() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Bo(t, r, o, s, a, c) {
        if (!t(r, o, s, a, c)) {
          var d = (o + a) * 0.5, f = (s + c) * 0.5, p = r.nodes;
          p[0] && Bo(t, p[0], o, s, d, f), p[1] && Bo(t, p[1], d, s, a, f), p[2] && Bo(t, p[2], o, f, d, c), p[3] && Bo(t, p[3], d, f, a, c);
        }
      }
      function Cm(t, r, o, s, a, c, d) {
        var f = 1 / 0, p;
        return (function g(y, v, w, C, N) {
          if (!(v > c || w > d || C < s || N < a)) {
            if (S = y.point) {
              var S, x = r - y.x, A = o - y.y, L = x * x + A * A;
              if (L < f) {
                var T = Math.sqrt(f = L);
                s = r - T, a = o - T, c = r + T, d = o + T, p = S;
              }
            }
            for (var O = y.nodes, Q = (v + C) * 0.5, X = (w + N) * 0.5, K = r >= Q, W = o >= X, at = W << 1 | K, pt = at + 4; at < pt; ++at)
              if (y = O[at & 3]) switch (at & 3) {
                case 0:
                  g(y, v, w, Q, X);
                  break;
                case 1:
                  g(y, Q, w, C, X);
                  break;
                case 2:
                  g(y, v, X, Q, N);
                  break;
                case 3:
                  g(y, Q, X, C, N);
                  break;
              }
          }
        })(t, s, a, c, d), p;
      }
      n.interpolateRgb = ya;
      function ya(t, r) {
        t = n.rgb(t), r = n.rgb(r);
        var o = t.r, s = t.g, a = t.b, c = r.r - o, d = r.g - s, f = r.b - a;
        return function(p) {
          return "#" + ro(Math.round(o + c * p)) + ro(Math.round(s + d * p)) + ro(Math.round(a + f * p));
        };
      }
      n.interpolateObject = cu;
      function cu(t, r) {
        var o = {}, s = {}, a;
        for (a in t)
          a in r ? o[a] = $r(t[a], r[a]) : s[a] = t[a];
        for (a in r)
          a in t || (s[a] = r[a]);
        return function(c) {
          for (a in o) s[a] = o[a](c);
          return s;
        };
      }
      n.interpolateNumber = or;
      function or(t, r) {
        return t = +t, r = +r, function(o) {
          return t * (1 - o) + r * o;
        };
      }
      n.interpolateString = uu;
      function uu(t, r) {
        var o = _a.lastIndex = va.lastIndex = 0, s, a, c, d = -1, f = [], p = [];
        for (t = t + "", r = r + ""; (s = _a.exec(t)) && (a = va.exec(r)); )
          (c = a.index) > o && (c = r.slice(o, c), f[d] ? f[d] += c : f[++d] = c), (s = s[0]) === (a = a[0]) ? f[d] ? f[d] += a : f[++d] = a : (f[++d] = null, p.push({
            i: d,
            x: or(s, a)
          })), o = va.lastIndex;
        return o < r.length && (c = r.slice(o), f[d] ? f[d] += c : f[++d] = c), f.length < 2 ? p[0] ? (r = p[0].x, function(g) {
          return r(g) + "";
        }) : function() {
          return r;
        } : (r = p.length, function(g) {
          for (var y = 0, v; y < r; ++y) f[(v = p[y]).i] = v.x(g);
          return f.join("");
        });
      }
      var _a = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, va = new RegExp(_a.source, "g");
      n.interpolate = $r;
      function $r(t, r) {
        for (var o = n.interpolators.length, s; --o >= 0 && !(s = n.interpolators[o](t, r)); ) ;
        return s;
      }
      n.interpolators = [function(t, r) {
        var o = typeof r;
        return (o === "string" ? ui.has(r.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(r) ? ya : uu : r instanceof Ce ? ya : Array.isArray(r) ? Bi : o === "object" && isNaN(r) ? cu : or)(t, r);
      }], n.interpolateArray = Bi;
      function Bi(t, r) {
        var o = [], s = [], a = t.length, c = r.length, d = Math.min(t.length, r.length), f;
        for (f = 0; f < d; ++f) o.push($r(t[f], r[f]));
        for (; f < a; ++f) s[f] = t[f];
        for (; f < c; ++f) s[f] = r[f];
        return function(p) {
          for (f = 0; f < d; ++f) s[f] = o[f](p);
          return s;
        };
      }
      var fu = function() {
        return Dt;
      }, Am = n.map({
        linear: fu,
        poly: Nm,
        quad: function() {
          return Rm;
        },
        cubic: function() {
          return Om;
        },
        sin: function() {
          return Im;
        },
        exp: function() {
          return Lm;
        },
        circle: function() {
          return Dm;
        },
        elastic: Fm,
        back: $m,
        bounce: function() {
          return Um;
        }
      }), Mm = n.map({
        in: Dt,
        out: du,
        "in-out": pu,
        "out-in": function(t) {
          return pu(du(t));
        }
      });
      n.ease = function(t) {
        var r = t.indexOf("-"), o = r >= 0 ? t.slice(0, r) : t, s = r >= 0 ? t.slice(r + 1) : "in";
        return o = Am.get(o) || fu, s = Mm.get(s) || Dt, Tm(s(o.apply(null, i.call(arguments, 1))));
      };
      function Tm(t) {
        return function(r) {
          return r <= 0 ? 0 : r >= 1 ? 1 : t(r);
        };
      }
      function du(t) {
        return function(r) {
          return 1 - t(1 - r);
        };
      }
      function pu(t) {
        return function(r) {
          return 0.5 * (r < 0.5 ? t(2 * r) : 2 - t(2 - 2 * r));
        };
      }
      function Rm(t) {
        return t * t;
      }
      function Om(t) {
        return t * t * t;
      }
      function Pm(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var r = t * t, o = r * t;
        return 4 * (t < 0.5 ? o : 3 * (t - r) + o - 0.75);
      }
      function Nm(t) {
        return function(r) {
          return Math.pow(r, t);
        };
      }
      function Im(t) {
        return 1 - Math.cos(t * tt);
      }
      function Lm(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function Dm(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Fm(t, r) {
        var o;
        return arguments.length < 2 && (r = 0.45), arguments.length ? o = r / Y * Math.asin(1 / t) : (t = 1, o = r / 4), function(s) {
          return 1 + t * Math.pow(2, -10 * s) * Math.sin((s - o) * Y / r);
        };
      }
      function $m(t) {
        return t || (t = 1.70158), function(r) {
          return r * r * ((t + 1) * r - t);
        };
      }
      function Um(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      n.interpolateHcl = zm;
      function zm(t, r) {
        t = n.hcl(t), r = n.hcl(r);
        var o = t.h, s = t.c, a = t.l, c = r.h - o, d = r.c - s, f = r.l - a;
        return isNaN(d) && (d = 0, s = isNaN(s) ? r.c : s), isNaN(c) ? (c = 0, o = isNaN(o) ? r.h : o) : c > 180 ? c -= 360 : c < -180 && (c += 360), function(p) {
          return Te(o + c * p, s + d * p, a + f * p) + "";
        };
      }
      n.interpolateHsl = Bm;
      function Bm(t, r) {
        t = n.hsl(t), r = n.hsl(r);
        var o = t.h, s = t.s, a = t.l, c = r.h - o, d = r.s - s, f = r.l - a;
        return isNaN(d) && (d = 0, s = isNaN(s) ? r.s : s), isNaN(c) ? (c = 0, o = isNaN(o) ? r.h : o) : c > 180 ? c -= 360 : c < -180 && (c += 360), function(p) {
          return Tr(o + c * p, s + d * p, a + f * p) + "";
        };
      }
      n.interpolateLab = jm;
      function jm(t, r) {
        t = n.lab(t), r = n.lab(r);
        var o = t.l, s = t.a, a = t.b, c = r.l - o, d = r.a - s, f = r.b - a;
        return function(p) {
          return tc(o + c * p, s + d * p, a + f * p) + "";
        };
      }
      n.interpolateRound = hu;
      function hu(t, r) {
        return r -= t, function(o) {
          return Math.round(t + r * o);
        };
      }
      n.transform = function(t) {
        var r = u.createElementNS(n.ns.prefix.svg, "g");
        return (n.transform = function(o) {
          if (o != null) {
            r.setAttribute("transform", o);
            var s = r.transform.baseVal.consolidate();
          }
          return new mu(s ? s.matrix : Hm);
        })(t);
      };
      function mu(t) {
        var r = [t.a, t.b], o = [t.c, t.d], s = bu(r), a = gu(r, o), c = bu(qm(o, r, -a)) || 0;
        r[0] * o[1] < o[0] * r[1] && (r[0] *= -1, r[1] *= -1, s *= -1, a *= -1), this.rotate = (s ? Math.atan2(r[1], r[0]) : Math.atan2(-o[0], o[1])) * xt, this.translate = [t.e, t.f], this.scale = [s, c], this.skew = c ? Math.atan2(a, c) * xt : 0;
      }
      mu.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function gu(t, r) {
        return t[0] * r[0] + t[1] * r[1];
      }
      function bu(t) {
        var r = Math.sqrt(gu(t, t));
        return r && (t[0] /= r, t[1] /= r), r;
      }
      function qm(t, r, o) {
        return t[0] += o * r[0], t[1] += o * r[1], t;
      }
      var Hm = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      n.interpolateTransform = yu;
      function ho(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Vm(t, r, o, s) {
        if (t[0] !== r[0] || t[1] !== r[1]) {
          var a = o.push("translate(", null, ",", null, ")");
          s.push({
            i: a - 4,
            x: or(t[0], r[0])
          }, {
            i: a - 2,
            x: or(t[1], r[1])
          });
        } else (r[0] || r[1]) && o.push("translate(" + r + ")");
      }
      function Wm(t, r, o, s) {
        t !== r ? (t - r > 180 ? r += 360 : r - t > 180 && (t += 360), s.push({
          i: o.push(ho(o) + "rotate(", null, ")") - 2,
          x: or(t, r)
        })) : r && o.push(ho(o) + "rotate(" + r + ")");
      }
      function Ym(t, r, o, s) {
        t !== r ? s.push({
          i: o.push(ho(o) + "skewX(", null, ")") - 2,
          x: or(t, r)
        }) : r && o.push(ho(o) + "skewX(" + r + ")");
      }
      function Km(t, r, o, s) {
        if (t[0] !== r[0] || t[1] !== r[1]) {
          var a = o.push(ho(o) + "scale(", null, ",", null, ")");
          s.push({
            i: a - 4,
            x: or(t[0], r[0])
          }, {
            i: a - 2,
            x: or(t[1], r[1])
          });
        } else (r[0] !== 1 || r[1] !== 1) && o.push(ho(o) + "scale(" + r + ")");
      }
      function yu(t, r) {
        var o = [], s = [];
        return t = n.transform(t), r = n.transform(r), Vm(t.translate, r.translate, o, s), Wm(t.rotate, r.rotate, o, s), Ym(t.skew, r.skew, o, s), Km(t.scale, r.scale, o, s), t = r = null, function(a) {
          for (var c = -1, d = s.length, f; ++c < d; ) o[(f = s[c]).i] = f.x(a);
          return o.join("");
        };
      }
      function Xm(t, r) {
        return r = (r -= t = +t) || 1 / r, function(o) {
          return (o - t) / r;
        };
      }
      function Gm(t, r) {
        return r = (r -= t = +t) || 1 / r, function(o) {
          return Math.max(0, Math.min(1, (o - t) / r));
        };
      }
      n.layout = {}, n.layout.bundle = function() {
        return function(t) {
          for (var r = [], o = -1, s = t.length; ++o < s; ) r.push(Jm(t[o]));
          return r;
        };
      };
      function Jm(t) {
        for (var r = t.source, o = t.target, s = Qm(r, o), a = [r]; r !== s; )
          r = r.parent, a.push(r);
        for (var c = a.length; o !== s; )
          a.splice(c, 0, o), o = o.parent;
        return a;
      }
      function _u(t) {
        for (var r = [], o = t.parent; o != null; )
          r.push(t), t = o, o = o.parent;
        return r.push(t), r;
      }
      function Qm(t, r) {
        if (t === r) return t;
        for (var o = _u(t), s = _u(r), a = o.pop(), c = s.pop(), d = null; a === c; )
          d = a, a = o.pop(), c = s.pop();
        return d;
      }
      n.layout.chord = function() {
        var t = {}, r, o, s, a, c = 0, d, f, p;
        function g() {
          var v = {}, w = [], C = n.range(a), N = [], S, x, A, L, T;
          for (r = [], o = [], S = 0, L = -1; ++L < a; ) {
            for (x = 0, T = -1; ++T < a; )
              x += s[L][T];
            w.push(x), N.push(n.range(a)), S += x;
          }
          for (d && C.sort(function(At, vt) {
            return d(w[At], w[vt]);
          }), f && N.forEach(function(At, vt) {
            At.sort(function(St, rt) {
              return f(s[vt][St], s[vt][rt]);
            });
          }), S = (Y - c * a) / S, x = 0, L = -1; ++L < a; ) {
            for (A = x, T = -1; ++T < a; ) {
              var O = C[L], Q = N[O][T], X = s[O][Q], K = x, W = x += X * S;
              v[O + "-" + Q] = {
                index: O,
                subindex: Q,
                startAngle: K,
                endAngle: W,
                value: X
              };
            }
            o[O] = {
              index: O,
              startAngle: A,
              endAngle: x,
              value: w[O]
            }, x += c;
          }
          for (L = -1; ++L < a; )
            for (T = L - 1; ++T < a; ) {
              var at = v[L + "-" + T], pt = v[T + "-" + L];
              (at.value || pt.value) && r.push(at.value < pt.value ? {
                source: pt,
                target: at
              } : {
                source: at,
                target: pt
              });
            }
          p && y();
        }
        function y() {
          r.sort(function(v, w) {
            return p((v.source.value + v.target.value) / 2, (w.source.value + w.target.value) / 2);
          });
        }
        return t.matrix = function(v) {
          return arguments.length ? (a = (s = v) && s.length, r = o = null, t) : s;
        }, t.padding = function(v) {
          return arguments.length ? (c = v, r = o = null, t) : c;
        }, t.sortGroups = function(v) {
          return arguments.length ? (d = v, r = o = null, t) : d;
        }, t.sortSubgroups = function(v) {
          return arguments.length ? (f = v, r = null, t) : f;
        }, t.sortChords = function(v) {
          return arguments.length ? (p = v, r && y(), t) : p;
        }, t.chords = function() {
          return r || g(), r;
        }, t.groups = function() {
          return o || g(), o;
        }, t;
      }, n.layout.force = function() {
        var t = {}, r = n.dispatch("start", "tick", "end"), o, s = [1, 1], a, c, d = 0.9, f = rg, p = og, g = -30, y = ig, v = 0.1, w = 0.64, C = [], N = [], S, x, A;
        function L(O) {
          return function(Q, X, K, W) {
            if (Q.point !== O) {
              var at = Q.cx - O.x, pt = Q.cy - O.y, At = W - X, vt = at * at + pt * pt;
              if (At * At / w < vt) {
                if (vt < y) {
                  var St = Q.charge / vt;
                  O.px -= at * St, O.py -= pt * St;
                }
                return !0;
              }
              if (Q.point && vt && vt < y) {
                var St = Q.pointCharge / vt;
                O.px -= at * St, O.py -= pt * St;
              }
            }
            return !Q.charge;
          };
        }
        t.tick = function() {
          if ((c *= 0.99) < 5e-3)
            return o = null, r.end({
              type: "end",
              alpha: c = 0
            }), !0;
          var O = C.length, Q = N.length, X, K, W, at, pt, At, vt, St, rt;
          for (K = 0; K < Q; ++K)
            W = N[K], at = W.source, pt = W.target, St = pt.x - at.x, rt = pt.y - at.y, (At = St * St + rt * rt) && (At = c * x[K] * ((At = Math.sqrt(At)) - S[K]) / At, St *= At, rt *= At, pt.x -= St * (vt = at.weight + pt.weight ? at.weight / (at.weight + pt.weight) : 0.5), pt.y -= rt * vt, at.x += St * (vt = 1 - vt), at.y += rt * vt);
          if ((vt = c * v) && (St = s[0] / 2, rt = s[1] / 2, K = -1, vt))
            for (; ++K < O; )
              W = C[K], W.x += (St - W.x) * vt, W.y += (rt - W.y) * vt;
          if (g)
            for (vu(X = n.geom.quadtree(C), c, A), K = -1; ++K < O; )
              (W = C[K]).fixed || X.visit(L(W));
          for (K = -1; ++K < O; )
            W = C[K], W.fixed ? (W.x = W.px, W.y = W.py) : (W.x -= (W.px - (W.px = W.x)) * d, W.y -= (W.py - (W.py = W.y)) * d);
          r.tick({
            type: "tick",
            alpha: c
          });
        }, t.nodes = function(O) {
          return arguments.length ? (C = O, t) : C;
        }, t.links = function(O) {
          return arguments.length ? (N = O, t) : N;
        }, t.size = function(O) {
          return arguments.length ? (s = O, t) : s;
        }, t.linkDistance = function(O) {
          return arguments.length ? (f = typeof O == "function" ? O : +O, t) : f;
        }, t.distance = t.linkDistance, t.linkStrength = function(O) {
          return arguments.length ? (p = typeof O == "function" ? O : +O, t) : p;
        }, t.friction = function(O) {
          return arguments.length ? (d = +O, t) : d;
        }, t.charge = function(O) {
          return arguments.length ? (g = typeof O == "function" ? O : +O, t) : g;
        }, t.chargeDistance = function(O) {
          return arguments.length ? (y = O * O, t) : Math.sqrt(y);
        }, t.gravity = function(O) {
          return arguments.length ? (v = +O, t) : v;
        }, t.theta = function(O) {
          return arguments.length ? (w = O * O, t) : Math.sqrt(w);
        }, t.alpha = function(O) {
          return arguments.length ? (O = +O, c ? O > 0 ? c = O : (o.c = null, o.t = NaN, o = null, r.end({
            type: "end",
            alpha: c = 0
          })) : O > 0 && (r.start({
            type: "start",
            alpha: c = O
          }), o = gi(t.tick)), t) : c;
        }, t.start = function() {
          var O, Q = C.length, X = N.length, K = s[0], W = s[1], at, pt;
          for (O = 0; O < Q; ++O)
            (pt = C[O]).index = O, pt.weight = 0;
          for (O = 0; O < X; ++O)
            pt = N[O], typeof pt.source == "number" && (pt.source = C[pt.source]), typeof pt.target == "number" && (pt.target = C[pt.target]), ++pt.source.weight, ++pt.target.weight;
          for (O = 0; O < Q; ++O)
            pt = C[O], isNaN(pt.x) && (pt.x = At("x", K)), isNaN(pt.y) && (pt.y = At("y", W)), isNaN(pt.px) && (pt.px = pt.x), isNaN(pt.py) && (pt.py = pt.y);
          if (S = [], typeof f == "function") for (O = 0; O < X; ++O) S[O] = +f.call(this, N[O], O);
          else for (O = 0; O < X; ++O) S[O] = f;
          if (x = [], typeof p == "function") for (O = 0; O < X; ++O) x[O] = +p.call(this, N[O], O);
          else for (O = 0; O < X; ++O) x[O] = p;
          if (A = [], typeof g == "function") for (O = 0; O < Q; ++O) A[O] = +g.call(this, C[O], O);
          else for (O = 0; O < Q; ++O) A[O] = g;
          function At(vt, St) {
            if (!at) {
              for (at = new Array(Q), yt = 0; yt < Q; ++yt)
                at[yt] = [];
              for (yt = 0; yt < X; ++yt) {
                var rt = N[yt];
                at[rt.source.index].push(rt.target), at[rt.target.index].push(rt.source);
              }
            }
            for (var ft = at[O], yt = -1, ot = ft.length, gt; ++yt < ot; ) if (!isNaN(gt = ft[yt][vt])) return gt;
            return Math.random() * St;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (a || (a = n.behavior.drag().origin(Dt).on("dragstart.force", Zm).on("drag.force", T).on("dragend.force", tg)), !arguments.length) return a;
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
      function vu(t, r, o) {
        var s = 0, a = 0;
        if (t.charge = 0, !t.leaf)
          for (var c = t.nodes, d = c.length, f = -1, p; ++f < d; )
            p = c[f], p != null && (vu(p, r, o), t.charge += p.charge, s += p.charge * p.cx, a += p.charge * p.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var g = r * o[t.point.index];
          t.charge += t.pointCharge = g, s += g * t.point.x, a += g * t.point.y;
        }
        t.cx = s / t.charge, t.cy = a / t.charge;
      }
      var rg = 20, og = 1, ig = 1 / 0;
      n.layout.hierarchy = function() {
        var t = lg, r = sg, o = ag;
        function s(a) {
          var c = [a], d = [], f;
          for (a.depth = 0; (f = c.pop()) != null; )
            if (d.push(f), (g = r.call(s, f, f.depth)) && (p = g.length)) {
              for (var p, g, y; --p >= 0; )
                c.push(y = g[p]), y.parent = f, y.depth = f.depth + 1;
              o && (f.value = 0), f.children = g;
            } else
              o && (f.value = +o.call(s, f, f.depth) || 0), delete f.children;
          return Gn(a, function(v) {
            var w, C;
            t && (w = v.children) && w.sort(t), o && (C = v.parent) && (C.value += v.value);
          }), d;
        }
        return s.sort = function(a) {
          return arguments.length ? (t = a, s) : t;
        }, s.children = function(a) {
          return arguments.length ? (r = a, s) : r;
        }, s.value = function(a) {
          return arguments.length ? (o = a, s) : o;
        }, s.revalue = function(a) {
          return o && (qo(a, function(c) {
            c.children && (c.value = 0);
          }), Gn(a, function(c) {
            var d;
            c.children || (c.value = +o.call(s, c, c.depth) || 0), (d = c.parent) && (d.value += c.value);
          })), a;
        }, s;
      };
      function jo(t, r) {
        return n.rebind(t, r, "sort", "children", "value"), t.nodes = t, t.links = cg, t;
      }
      function qo(t, r) {
        for (var o = [t]; (t = o.pop()) != null; )
          if (r(t), (a = t.children) && (s = a.length))
            for (var s, a; --s >= 0; ) o.push(a[s]);
      }
      function Gn(t, r) {
        for (var o = [t], s = []; (t = o.pop()) != null; )
          if (s.push(t), (d = t.children) && (c = d.length))
            for (var a = -1, c, d; ++a < c; ) o.push(d[a]);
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
        function o(c, d, f, p) {
          var g = c.children;
          if (c.x = d, c.y = c.depth * p, c.dx = f, c.dy = p, g && (v = g.length)) {
            var y = -1, v, w, C;
            for (f = c.value ? f / c.value : 0; ++y < v; )
              o(w = g[y], d, C = w.value * f, p), d += C;
          }
        }
        function s(c) {
          var d = c.children, f = 0;
          if (d && (g = d.length))
            for (var p = -1, g; ++p < g; ) f = Math.max(f, s(d[p]));
          return 1 + f;
        }
        function a(c, d) {
          var f = t.call(this, c, d);
          return o(f[0], 0, r[0], r[1] / s(f[0])), f;
        }
        return a.size = function(c) {
          return arguments.length ? (r = c, a) : r;
        }, jo(a, t);
      }, n.layout.pie = function() {
        var t = Number, r = wu, o = 0, s = Y, a = 0;
        function c(d) {
          var f = d.length, p = d.map(function(L, T) {
            return +t.call(c, L, T);
          }), g = +(typeof o == "function" ? o.apply(this, arguments) : o), y = (typeof s == "function" ? s.apply(this, arguments) : s) - g, v = Math.min(Math.abs(y) / f, +(typeof a == "function" ? a.apply(this, arguments) : a)), w = v * (y < 0 ? -1 : 1), C = n.sum(p), N = C ? (y - f * w) / C : 0, S = n.range(f), x = [], A;
          return r != null && S.sort(r === wu ? function(L, T) {
            return p[T] - p[L];
          } : function(L, T) {
            return r(d[L], d[T]);
          }), S.forEach(function(L) {
            x[L] = {
              data: d[L],
              value: A = p[L],
              startAngle: g,
              endAngle: g += A * N + w,
              padAngle: v
            };
          }), x;
        }
        return c.value = function(d) {
          return arguments.length ? (t = d, c) : t;
        }, c.sort = function(d) {
          return arguments.length ? (r = d, c) : r;
        }, c.startAngle = function(d) {
          return arguments.length ? (o = d, c) : o;
        }, c.endAngle = function(d) {
          return arguments.length ? (s = d, c) : s;
        }, c.padAngle = function(d) {
          return arguments.length ? (a = d, c) : a;
        }, c;
      };
      var wu = {};
      n.layout.stack = function() {
        var t = Dt, r = wa, o = Ea, s = dg, a = ug, c = fg;
        function d(f, p) {
          if (!(N = f.length)) return f;
          var g = f.map(function(L, T) {
            return t.call(d, L, T);
          }), y = g.map(function(L) {
            return L.map(function(T, O) {
              return [a.call(d, T, O), c.call(d, T, O)];
            });
          }), v = r.call(d, y, p);
          g = n.permute(g, v), y = n.permute(y, v);
          var w = o.call(d, y, p), C = g[0].length, N, S, x, A;
          for (x = 0; x < C; ++x)
            for (s.call(d, g[0][x], A = w[x], y[0][x][1]), S = 1; S < N; ++S)
              s.call(d, g[S][x], A += y[S - 1][x][1], y[S][x][1]);
          return f;
        }
        return d.values = function(f) {
          return arguments.length ? (t = f, d) : t;
        }, d.order = function(f) {
          return arguments.length ? (r = typeof f == "function" ? f : pg.get(f) || wa, d) : r;
        }, d.offset = function(f) {
          return arguments.length ? (o = typeof f == "function" ? f : hg.get(f) || Ea, d) : o;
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
      function dg(t, r, o) {
        t.y0 = r, t.y = o;
      }
      var pg = n.map({
        "inside-out": function(t) {
          var r = t.length, o, s, a = t.map(mg), c = t.map(gg), d = n.range(r).sort(function(v, w) {
            return a[v] - a[w];
          }), f = 0, p = 0, g = [], y = [];
          for (o = 0; o < r; ++o)
            s = d[o], f < p ? (f += c[s], g.push(s)) : (p += c[s], y.push(s));
          return y.reverse().concat(g);
        },
        reverse: function(t) {
          return n.range(t.length).reverse();
        },
        default: wa
      }), hg = n.map({
        silhouette: function(t) {
          var r = t.length, o = t[0].length, s = [], a = 0, c, d, f, p = [];
          for (d = 0; d < o; ++d) {
            for (c = 0, f = 0; c < r; c++) f += t[c][d][1];
            f > a && (a = f), s.push(f);
          }
          for (d = 0; d < o; ++d)
            p[d] = (a - s[d]) / 2;
          return p;
        },
        wiggle: function(t) {
          var r = t.length, o = t[0], s = o.length, a, c, d, f, p, g, y, v, w, C = [];
          for (C[0] = v = w = 0, c = 1; c < s; ++c) {
            for (a = 0, f = 0; a < r; ++a) f += t[a][c][1];
            for (a = 0, p = 0, y = o[c][0] - o[c - 1][0]; a < r; ++a) {
              for (d = 0, g = (t[a][c][1] - t[a][c - 1][1]) / (2 * y); d < a; ++d)
                g += (t[d][c][1] - t[d][c - 1][1]) / y;
              p += g * t[a][c][1];
            }
            C[c] = v -= f ? p / f * y : 0, v < w && (w = v);
          }
          for (c = 0; c < s; ++c) C[c] -= w;
          return C;
        },
        expand: function(t) {
          var r = t.length, o = t[0].length, s = 1 / r, a, c, d, f = [];
          for (c = 0; c < o; ++c) {
            for (a = 0, d = 0; a < r; a++) d += t[a][c][1];
            if (d) for (a = 0; a < r; a++) t[a][c][1] /= d;
            else for (a = 0; a < r; a++) t[a][c][1] = s;
          }
          for (c = 0; c < o; ++c) f[c] = 0;
          return f;
        },
        zero: Ea
      });
      function wa(t) {
        return n.range(t.length);
      }
      function Ea(t) {
        for (var r = -1, o = t[0].length, s = []; ++r < o; ) s[r] = 0;
        return s;
      }
      function mg(t) {
        for (var r = 1, o = 0, s = t[0][1], a, c = t.length; r < c; ++r)
          (a = t[r][1]) > s && (o = r, s = a);
        return o;
      }
      function gg(t) {
        return t.reduce(bg, 0);
      }
      function bg(t, r) {
        return t + r[1];
      }
      n.layout.histogram = function() {
        var t = !0, r = Number, o = _g, s = yg;
        function a(c, w) {
          for (var f = [], p = c.map(r, this), g = o.call(this, p, w), y = s.call(this, g, p, w), v, w = -1, C = p.length, N = y.length - 1, S = t ? 1 : 1 / C, x; ++w < N; )
            v = f[w] = [], v.dx = y[w + 1] - (v.x = y[w]), v.y = 0;
          if (N > 0)
            for (w = -1; ++w < C; )
              x = p[w], x >= g[0] && x <= g[1] && (v = f[n.bisect(y, x, 1, N) - 1], v.y += S, v.push(c[w]));
          return f;
        }
        return a.value = function(c) {
          return arguments.length ? (r = c, a) : r;
        }, a.range = function(c) {
          return arguments.length ? (o = fe(c), a) : o;
        }, a.bins = function(c) {
          return arguments.length ? (s = typeof c == "number" ? function(d) {
            return Eu(d, c);
          } : fe(c), a) : s;
        }, a.frequency = function(c) {
          return arguments.length ? (t = !!c, a) : t;
        }, a;
      };
      function yg(t, r) {
        return Eu(t, Math.ceil(Math.log(r.length) / Math.LN2 + 1));
      }
      function Eu(t, r) {
        for (var o = -1, s = +t[0], a = (t[1] - s) / r, c = []; ++o <= r; ) c[o] = a * o + s;
        return c;
      }
      function _g(t) {
        return [n.min(t), n.max(t)];
      }
      n.layout.pack = function() {
        var t = n.layout.hierarchy().sort(vg), r = 0, o = [1, 1], s;
        function a(c, d) {
          var f = t.call(this, c, d), p = f[0], g = o[0], y = o[1], v = s == null ? Math.sqrt : typeof s == "function" ? s : function() {
            return s;
          };
          if (p.x = p.y = 0, Gn(p, function(C) {
            C.r = +v(C.value);
          }), Gn(p, xu), r) {
            var w = r * (s ? 1 : Math.max(2 * p.r / g, 2 * p.r / y)) / 2;
            Gn(p, function(C) {
              C.r += w;
            }), Gn(p, xu), Gn(p, function(C) {
              C.r -= w;
            });
          }
          return Cu(p, g / 2, y / 2, s ? 1 : 1 / Math.max(2 * p.r / g, 2 * p.r / y)), f;
        }
        return a.size = function(c) {
          return arguments.length ? (o = c, a) : o;
        }, a.radius = function(c) {
          return arguments.length ? (s = c == null || typeof c == "function" ? c : +c, a) : s;
        }, a.padding = function(c) {
          return arguments.length ? (r = +c, a) : r;
        }, jo(a, t);
      };
      function vg(t, r) {
        return t.value - r.value;
      }
      function Sa(t, r) {
        var o = t._pack_next;
        t._pack_next = r, r._pack_prev = t, r._pack_next = o, o._pack_prev = r;
      }
      function Su(t, r) {
        t._pack_next = r, r._pack_prev = t;
      }
      function ku(t, r) {
        var o = r.x - t.x, s = r.y - t.y, a = t.r + r.r;
        return 0.999 * a * a > o * o + s * s;
      }
      function xu(t) {
        if (!(r = t.children) || !(w = r.length)) return;
        var r, o = 1 / 0, s = -1 / 0, a = 1 / 0, c = -1 / 0, d, f, p, g, y, v, w;
        function C(O) {
          o = Math.min(O.x - O.r, o), s = Math.max(O.x + O.r, s), a = Math.min(O.y - O.r, a), c = Math.max(O.y + O.r, c);
        }
        if (r.forEach(wg), d = r[0], d.x = -d.r, d.y = 0, C(d), w > 1 && (f = r[1], f.x = f.r, f.y = 0, C(f), w > 2))
          for (p = r[2], Au(d, f, p), C(p), Sa(d, p), d._pack_prev = p, Sa(p, f), f = d._pack_next, g = 3; g < w; g++) {
            Au(d, f, p = r[g]);
            var N = 0, S = 1, x = 1;
            for (y = f._pack_next; y !== f; y = y._pack_next, S++)
              if (ku(y, p)) {
                N = 1;
                break;
              }
            if (N == 1)
              for (v = d._pack_prev; v !== y._pack_prev && !ku(v, p); v = v._pack_prev, x++)
                ;
            N ? (S < x || S == x && f.r < d.r ? Su(d, f = y) : Su(d = v, f), g--) : (Sa(d, p), f = p, C(p));
          }
        var A = (o + s) / 2, L = (a + c) / 2, T = 0;
        for (g = 0; g < w; g++)
          p = r[g], p.x -= A, p.y -= L, T = Math.max(T, p.r + Math.sqrt(p.x * p.x + p.y * p.y));
        t.r = T, r.forEach(Eg);
      }
      function wg(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Eg(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function Cu(t, r, o, s) {
        var a = t.children;
        if (t.x = r += s * t.x, t.y = o += s * t.y, t.r *= s, a)
          for (var c = -1, d = a.length; ++c < d; ) Cu(a[c], r, o, s);
      }
      function Au(t, r, o) {
        var s = t.r + o.r, a = r.x - t.x, c = r.y - t.y;
        if (s && (a || c)) {
          var d = r.r + o.r, f = a * a + c * c;
          d *= d, s *= s;
          var p = 0.5 + (s - d) / (2 * f), g = Math.sqrt(Math.max(0, 2 * d * (s + f) - (s -= f) * s - d * d)) / (2 * f);
          o.x = t.x + p * a + g * c, o.y = t.y + p * c - g * a;
        } else
          o.x = t.x + s, o.y = t.y;
      }
      n.layout.tree = function() {
        var t = n.layout.hierarchy().sort(null).value(null), r = Mu, o = [1, 1], s = null;
        function a(y, v) {
          var w = t.call(this, y, v), C = w[0], N = c(C);
          if (Gn(N, d), N.parent.m = -N.z, qo(N, f), s) qo(C, g);
          else {
            var S = C, x = C, A = C;
            qo(C, function(Q) {
              Q.x < S.x && (S = Q), Q.x > x.x && (x = Q), Q.depth > A.depth && (A = Q);
            });
            var L = r(S, x) / 2 - S.x, T = o[0] / (x.x + r(x, S) / 2 + L), O = o[1] / (A.depth || 1);
            qo(C, function(Q) {
              Q.x = (Q.x + L) * T, Q.y = Q.depth * O;
            });
          }
          return w;
        }
        function c(y) {
          for (var v = {
            A: null,
            children: [y]
          }, w = [v], C; (C = w.pop()) != null; )
            for (var N = C.children, S, x = 0, A = N.length; x < A; ++x)
              w.push((N[x] = S = {
                _: N[x],
                parent: C,
                children: (S = N[x].children) && S.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: x
              }).a = S);
          return v.children[0];
        }
        function d(y) {
          var v = y.children, w = y.parent.children, C = y.i ? w[y.i - 1] : null;
          if (v.length) {
            kg(y);
            var N = (v[0].z + v[v.length - 1].z) / 2;
            C ? (y.z = C.z + r(y._, C._), y.m = y.z - N) : y.z = N;
          } else C && (y.z = C.z + r(y._, C._));
          y.parent.A = p(y, C, y.parent.A || w[0]);
        }
        function f(y) {
          y._.x = y.z + y.parent.m, y.m += y.parent.m;
        }
        function p(y, v, w) {
          if (v) {
            for (var C = y, N = y, S = v, x = C.parent.children[0], A = C.m, L = N.m, T = S.m, O = x.m, Q; S = xa(S), C = ka(C), S && C; )
              x = ka(x), N = xa(N), N.a = y, Q = S.z + T - C.z - A + r(S._, C._), Q > 0 && (Sg(xg(S, y, w), y, Q), A += Q, L += Q), T += S.m, A += C.m, O += x.m, L += N.m;
            S && !xa(N) && (N.t = S, N.m += T - L), C && !ka(x) && (x.t = C, x.m += A - O, w = y);
          }
          return w;
        }
        function g(y) {
          y.x *= o[0], y.y = y.depth * o[1];
        }
        return a.separation = function(y) {
          return arguments.length ? (r = y, a) : r;
        }, a.size = function(y) {
          return arguments.length ? (s = (o = y) == null ? g : null, a) : s ? null : o;
        }, a.nodeSize = function(y) {
          return arguments.length ? (s = (o = y) == null ? null : g, a) : s ? o : null;
        }, jo(a, t);
      };
      function Mu(t, r) {
        return t.parent == r.parent ? 1 : 2;
      }
      function ka(t) {
        var r = t.children;
        return r.length ? r[0] : t.t;
      }
      function xa(t) {
        var r = t.children, o;
        return (o = r.length) ? r[o - 1] : t.t;
      }
      function Sg(t, r, o) {
        var s = o / (r.i - t.i);
        r.c -= s, r.s += o, t.c += s, r.z += o, r.m += o;
      }
      function kg(t) {
        for (var r = 0, o = 0, s = t.children, a = s.length, c; --a >= 0; )
          c = s[a], c.z += r, c.m += r, r += c.s + (o += c.c);
      }
      function xg(t, r, o) {
        return t.a.parent === r.parent ? t.a : o;
      }
      n.layout.cluster = function() {
        var t = n.layout.hierarchy().sort(null).value(null), r = Mu, o = [1, 1], s = !1;
        function a(c, d) {
          var f = t.call(this, c, d), p = f[0], g, y = 0;
          Gn(p, function(S) {
            var x = S.children;
            x && x.length ? (S.x = Ag(x), S.y = Cg(x)) : (S.x = g ? y += r(S, g) : 0, S.y = 0, g = S);
          });
          var v = Tu(p), w = Ru(p), C = v.x - r(v, w) / 2, N = w.x + r(w, v) / 2;
          return Gn(p, s ? function(S) {
            S.x = (S.x - p.x) * o[0], S.y = (p.y - S.y) * o[1];
          } : function(S) {
            S.x = (S.x - C) / (N - C) * o[0], S.y = (1 - (p.y ? S.y / p.y : 1)) * o[1];
          }), f;
        }
        return a.separation = function(c) {
          return arguments.length ? (r = c, a) : r;
        }, a.size = function(c) {
          return arguments.length ? (s = (o = c) == null, a) : s ? null : o;
        }, a.nodeSize = function(c) {
          return arguments.length ? (s = (o = c) != null, a) : s ? o : null;
        }, jo(a, t);
      };
      function Cg(t) {
        return 1 + n.max(t, function(r) {
          return r.y;
        });
      }
      function Ag(t) {
        return t.reduce(function(r, o) {
          return r + o.x;
        }, 0) / t.length;
      }
      function Tu(t) {
        var r = t.children;
        return r && r.length ? Tu(r[0]) : t;
      }
      function Ru(t) {
        var r = t.children, o;
        return r && (o = r.length) ? Ru(r[o - 1]) : t;
      }
      n.layout.treemap = function() {
        var t = n.layout.hierarchy(), r = Math.round, o = [1, 1], s = null, a = Ca, c = !1, d, f = "squarify", p = 0.5 * (1 + Math.sqrt(5));
        function g(S, x) {
          for (var A = -1, L = S.length, T, O; ++A < L; )
            O = (T = S[A]).value * (x < 0 ? 0 : x), T.area = isNaN(O) || O <= 0 ? 0 : O;
        }
        function y(S) {
          var x = S.children;
          if (x && x.length) {
            var A = a(S), L = [], T = x.slice(), O, Q = 1 / 0, X, K = f === "slice" ? A.dx : f === "dice" ? A.dy : f === "slice-dice" ? S.depth & 1 ? A.dy : A.dx : Math.min(A.dx, A.dy), W;
            for (g(T, A.dx * A.dy / S.value), L.area = 0; (W = T.length) > 0; )
              L.push(O = T[W - 1]), L.area += O.area, f !== "squarify" || (X = w(L, K)) <= Q ? (T.pop(), Q = X) : (L.area -= L.pop().area, C(L, K, A, !1), K = Math.min(A.dx, A.dy), L.length = L.area = 0, Q = 1 / 0);
            L.length && (C(L, K, A, !0), L.length = L.area = 0), x.forEach(y);
          }
        }
        function v(S) {
          var x = S.children;
          if (x && x.length) {
            var A = a(S), L = x.slice(), T, O = [];
            for (g(L, A.dx * A.dy / S.value), O.area = 0; T = L.pop(); )
              O.push(T), O.area += T.area, T.z != null && (C(O, T.z ? A.dx : A.dy, A, !L.length), O.length = O.area = 0);
            x.forEach(v);
          }
        }
        function w(S, x) {
          for (var A = S.area, L, T = 0, O = 1 / 0, Q = -1, X = S.length; ++Q < X; )
            (L = S[Q].area) && (L < O && (O = L), L > T && (T = L));
          return A *= A, x *= x, A ? Math.max(x * T * p / A, A / (x * O * p)) : 1 / 0;
        }
        function C(S, x, A, L) {
          var T = -1, O = S.length, Q = A.x, X = A.y, K = x ? r(S.area / x) : 0, W;
          if (x == A.dx) {
            for ((L || K > A.dy) && (K = A.dy); ++T < O; )
              W = S[T], W.x = Q, W.y = X, W.dy = K, Q += W.dx = Math.min(A.x + A.dx - Q, K ? r(W.area / K) : 0);
            W.z = !0, W.dx += A.x + A.dx - Q, A.y += K, A.dy -= K;
          } else {
            for ((L || K > A.dx) && (K = A.dx); ++T < O; )
              W = S[T], W.x = Q, W.y = X, W.dx = K, X += W.dy = Math.min(A.y + A.dy - X, K ? r(W.area / K) : 0);
            W.z = !1, W.dy += A.y + A.dy - X, A.x += K, A.dx -= K;
          }
        }
        function N(S) {
          var x = d || t(S), A = x[0];
          return A.x = A.y = 0, A.value ? (A.dx = o[0], A.dy = o[1]) : A.dx = A.dy = 0, d && t.revalue(A), g([A], A.dx * A.dy / A.value), (d ? v : y)(A), c && (d = x), x;
        }
        return N.size = function(S) {
          return arguments.length ? (o = S, N) : o;
        }, N.padding = function(S) {
          if (!arguments.length) return s;
          function x(T) {
            var O = S.call(N, T, T.depth);
            return O == null ? Ca(T) : Ou(T, typeof O == "number" ? [O, O, O, O] : O);
          }
          function A(T) {
            return Ou(T, S);
          }
          var L;
          return a = (s = S) == null ? Ca : (L = typeof S) == "function" ? x : (L === "number" && (S = [S, S, S, S]), A), N;
        }, N.round = function(S) {
          return arguments.length ? (r = S ? Math.round : Number, N) : r != Number;
        }, N.sticky = function(S) {
          return arguments.length ? (c = S, d = null, N) : c;
        }, N.ratio = function(S) {
          return arguments.length ? (p = S, N) : p;
        }, N.mode = function(S) {
          return arguments.length ? (f = S + "", N) : f;
        }, jo(N, t);
      };
      function Ca(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function Ou(t, r) {
        var o = t.x + r[3], s = t.y + r[0], a = t.dx - r[1] - r[3], c = t.dy - r[0] - r[2];
        return a < 0 && (o += a / 2, a = 0), c < 0 && (s += c / 2, c = 0), {
          x: o,
          y: s,
          dx: a,
          dy: c
        };
      }
      n.random = {
        normal: function(t, r) {
          var o = arguments.length;
          return o < 2 && (r = 1), o < 1 && (t = 0), function() {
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
            for (var r = 0, o = 0; o < t; o++) r += Math.random();
            return r;
          };
        }
      }, n.scale = {};
      function mo(t) {
        var r = t[0], o = t[t.length - 1];
        return r < o ? [r, o] : [o, r];
      }
      function ji(t) {
        return t.rangeExtent ? t.rangeExtent() : mo(t.range());
      }
      function Mg(t, r, o, s) {
        var a = o(t[0], t[1]), c = s(r[0], r[1]);
        return function(d) {
          return c(a(d));
        };
      }
      function qi(t, r) {
        var o = 0, s = t.length - 1, a = t[o], c = t[s], d;
        return c < a && (d = o, o = s, s = d, d = a, a = c, c = d), t[o] = r.floor(a), t[s] = r.ceil(c), t;
      }
      function Pu(t) {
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
        floor: Dt,
        ceil: Dt
      };
      function Rg(t, r, o, s) {
        var a = [], c = [], d = 0, f = Math.min(t.length, r.length) - 1;
        for (t[f] < t[0] && (t = t.slice().reverse(), r = r.slice().reverse()); ++d <= f; )
          a.push(o(t[d - 1], t[d])), c.push(s(r[d - 1], r[d]));
        return function(p) {
          var g = n.bisect(t, p, 1, f) - 1;
          return c[g](a[g](p));
        };
      }
      n.scale.linear = function() {
        return Nu([0, 1], [0, 1], $r, !1);
      };
      function Nu(t, r, o, s) {
        var a, c;
        function d() {
          var p = Math.min(t.length, r.length) > 2 ? Rg : Mg, g = s ? Gm : Xm;
          return a = p(t, r, g, o), c = p(r, t, g, $r), f;
        }
        function f(p) {
          return a(p);
        }
        return f.invert = function(p) {
          return c(p);
        }, f.domain = function(p) {
          return arguments.length ? (t = p.map(Number), d()) : t;
        }, f.range = function(p) {
          return arguments.length ? (r = p, d()) : r;
        }, f.rangeRound = function(p) {
          return f.range(p).interpolate(hu);
        }, f.clamp = function(p) {
          return arguments.length ? (s = p, d()) : s;
        }, f.interpolate = function(p) {
          return arguments.length ? (o = p, d()) : o;
        }, f.ticks = function(p) {
          return Ma(t, p);
        }, f.tickFormat = function(p, g) {
          return Ta(t, p, g);
        }, f.nice = function(p) {
          return Iu(t, p), d();
        }, f.copy = function() {
          return Nu(t, r, o, s);
        }, d();
      }
      function Aa(t, r) {
        return n.rebind(t, r, "range", "rangeRound", "interpolate", "clamp");
      }
      function Iu(t, r) {
        return qi(t, Pu(go(t, r)[2])), qi(t, Pu(go(t, r)[2])), t;
      }
      function go(t, r) {
        r == null && (r = 10);
        var o = mo(t), s = o[1] - o[0], a = Math.pow(10, Math.floor(Math.log(s / r) / Math.LN10)), c = r / s * a;
        return c <= 0.15 ? a *= 10 : c <= 0.35 ? a *= 5 : c <= 0.75 && (a *= 2), o[0] = Math.ceil(o[0] / a) * a, o[1] = Math.floor(o[1] / a) * a + a * 0.5, o[2] = a, o;
      }
      function Ma(t, r) {
        return n.range.apply(n, go(t, r));
      }
      function Ta(t, r, o) {
        var s = go(t, r);
        if (o) {
          var a = cc.exec(o);
          if (a.shift(), a[8] === "s") {
            var c = n.formatPrefix(Math.max(D(s[0]), D(s[1])));
            return a[7] || (a[7] = "." + Hi(c.scale(s[2]))), a[8] = "f", o = n.format(a.join("")), function(d) {
              return o(c.scale(d)) + c.symbol;
            };
          }
          a[7] || (a[7] = "." + Pg(a[8], s)), o = a.join("");
        } else
          o = ",." + Hi(s[2]) + "f";
        return n.format(o);
      }
      var Og = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Hi(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Pg(t, r) {
        var o = Hi(r[2]);
        return t in Og ? Math.abs(o - Hi(Math.max(D(r[0]), D(r[1])))) + +(t !== "e") : o - (t === "%") * 2;
      }
      n.scale.log = function() {
        return Lu(n.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Lu(t, r, o, s) {
        function a(f) {
          return (o ? Math.log(f < 0 ? 0 : f) : -Math.log(f > 0 ? 0 : -f)) / Math.log(r);
        }
        function c(f) {
          return o ? Math.pow(r, f) : -Math.pow(r, -f);
        }
        function d(f) {
          return t(a(f));
        }
        return d.invert = function(f) {
          return c(t.invert(f));
        }, d.domain = function(f) {
          return arguments.length ? (o = f[0] >= 0, t.domain((s = f.map(Number)).map(a)), d) : s;
        }, d.base = function(f) {
          return arguments.length ? (r = +f, t.domain(s.map(a)), d) : r;
        }, d.nice = function() {
          var f = qi(s.map(a), o ? Math : Ng);
          return t.domain(f), s = f.map(c), d;
        }, d.ticks = function() {
          var f = mo(s), p = [], g = f[0], y = f[1], v = Math.floor(a(g)), w = Math.ceil(a(y)), C = r % 1 ? 2 : r;
          if (isFinite(w - v)) {
            if (o) {
              for (; v < w; v++) for (var N = 1; N < C; N++) p.push(c(v) * N);
              p.push(c(v));
            } else
              for (p.push(c(v)); v++ < w; ) for (var N = C - 1; N > 0; N--) p.push(c(v) * N);
            for (v = 0; p[v] < g; v++)
              ;
            for (w = p.length; p[w - 1] > y; w--)
              ;
            p = p.slice(v, w);
          }
          return p;
        }, d.tickFormat = function(f, p) {
          if (!arguments.length) return Du;
          arguments.length < 2 ? p = Du : typeof p != "function" && (p = n.format(p));
          var g = Math.max(1, r * f / d.ticks().length);
          return function(y) {
            var v = y / c(Math.round(a(y)));
            return v * r < r - 0.5 && (v *= r), v <= g ? p(y) : "";
          };
        }, d.copy = function() {
          return Lu(t.copy(), r, o, s);
        }, Aa(d, t);
      }
      var Du = n.format(".0e"), Ng = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      n.scale.pow = function() {
        return Fu(n.scale.linear(), 1, [0, 1]);
      };
      function Fu(t, r, o) {
        var s = Vi(r), a = Vi(1 / r);
        function c(d) {
          return t(s(d));
        }
        return c.invert = function(d) {
          return a(t.invert(d));
        }, c.domain = function(d) {
          return arguments.length ? (t.domain((o = d.map(Number)).map(s)), c) : o;
        }, c.ticks = function(d) {
          return Ma(o, d);
        }, c.tickFormat = function(d, f) {
          return Ta(o, d, f);
        }, c.nice = function(d) {
          return c.domain(Iu(o, d));
        }, c.exponent = function(d) {
          return arguments.length ? (s = Vi(r = d), a = Vi(1 / r), t.domain(o.map(s)), c) : r;
        }, c.copy = function() {
          return Fu(t.copy(), r, o);
        }, Aa(c, t);
      }
      function Vi(t) {
        return function(r) {
          return r < 0 ? -Math.pow(-r, t) : Math.pow(r, t);
        };
      }
      n.scale.sqrt = function() {
        return n.scale.pow().exponent(0.5);
      }, n.scale.ordinal = function() {
        return $u([], {
          t: "range",
          a: [[]]
        });
      };
      function $u(t, r) {
        var o, s, a;
        function c(f) {
          return s[((o.get(f) || (r.t === "range" ? o.set(f, t.push(f)) : NaN)) - 1) % s.length];
        }
        function d(f, p) {
          return n.range(t.length).map(function(g) {
            return f + p * g;
          });
        }
        return c.domain = function(f) {
          if (!arguments.length) return t;
          t = [], o = new it();
          for (var p = -1, g = f.length, y; ++p < g; ) o.has(y = f[p]) || o.set(y, t.push(y));
          return c[r.t].apply(c, r.a);
        }, c.range = function(f) {
          return arguments.length ? (s = f, a = 0, r = {
            t: "range",
            a: arguments
          }, c) : s;
        }, c.rangePoints = function(f, p) {
          arguments.length < 2 && (p = 0);
          var g = f[0], y = f[1], v = t.length < 2 ? (g = (g + y) / 2, 0) : (y - g) / (t.length - 1 + p);
          return s = d(g + v * p / 2, v), a = 0, r = {
            t: "rangePoints",
            a: arguments
          }, c;
        }, c.rangeRoundPoints = function(f, p) {
          arguments.length < 2 && (p = 0);
          var g = f[0], y = f[1], v = t.length < 2 ? (g = y = Math.round((g + y) / 2), 0) : (y - g) / (t.length - 1 + p) | 0;
          return s = d(g + Math.round(v * p / 2 + (y - g - (t.length - 1 + p) * v) / 2), v), a = 0, r = {
            t: "rangeRoundPoints",
            a: arguments
          }, c;
        }, c.rangeBands = function(f, p, g) {
          arguments.length < 2 && (p = 0), arguments.length < 3 && (g = p);
          var y = f[1] < f[0], v = f[y - 0], w = f[1 - y], C = (w - v) / (t.length - p + 2 * g);
          return s = d(v + C * g, C), y && s.reverse(), a = C * (1 - p), r = {
            t: "rangeBands",
            a: arguments
          }, c;
        }, c.rangeRoundBands = function(f, p, g) {
          arguments.length < 2 && (p = 0), arguments.length < 3 && (g = p);
          var y = f[1] < f[0], v = f[y - 0], w = f[1 - y], C = Math.floor((w - v) / (t.length - p + 2 * g));
          return s = d(v + Math.round((w - v - (t.length - p) * C) / 2), C), y && s.reverse(), a = Math.round(C * (1 - p)), r = {
            t: "rangeRoundBands",
            a: arguments
          }, c;
        }, c.rangeBand = function() {
          return a;
        }, c.rangeExtent = function() {
          return mo(r.a[0]);
        }, c.copy = function() {
          return $u(t, r);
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
      var Ig = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(li), Lg = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(li), Dg = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(li), Fg = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(li);
      n.scale.quantile = function() {
        return Uu([], []);
      };
      function Uu(t, r) {
        var o;
        function s() {
          var c = 0, d = r.length;
          for (o = []; ++c < d; ) o[c - 1] = n.quantile(t, c / d);
          return a;
        }
        function a(c) {
          if (!isNaN(c = +c)) return r[n.bisect(o, c)];
        }
        return a.domain = function(c) {
          return arguments.length ? (t = c.map(G).filter(nt).sort(I), s()) : t;
        }, a.range = function(c) {
          return arguments.length ? (r = c, s()) : r;
        }, a.quantiles = function() {
          return o;
        }, a.invertExtent = function(c) {
          return c = r.indexOf(c), c < 0 ? [NaN, NaN] : [c > 0 ? o[c - 1] : t[0], c < o.length ? o[c] : t[t.length - 1]];
        }, a.copy = function() {
          return Uu(t, r);
        }, s();
      }
      n.scale.quantize = function() {
        return zu(0, 1, [0, 1]);
      };
      function zu(t, r, o) {
        var s, a;
        function c(f) {
          return o[Math.max(0, Math.min(a, Math.floor(s * (f - t))))];
        }
        function d() {
          return s = o.length / (r - t), a = o.length - 1, c;
        }
        return c.domain = function(f) {
          return arguments.length ? (t = +f[0], r = +f[f.length - 1], d()) : [t, r];
        }, c.range = function(f) {
          return arguments.length ? (o = f, d()) : o;
        }, c.invertExtent = function(f) {
          return f = o.indexOf(f), f = f < 0 ? NaN : f / s + t, [f, f + 1 / s];
        }, c.copy = function() {
          return zu(t, r, o);
        }, d();
      }
      n.scale.threshold = function() {
        return Bu([0.5], [0, 1]);
      };
      function Bu(t, r) {
        function o(s) {
          if (s <= s) return r[n.bisect(t, s)];
        }
        return o.domain = function(s) {
          return arguments.length ? (t = s, o) : t;
        }, o.range = function(s) {
          return arguments.length ? (r = s, o) : r;
        }, o.invertExtent = function(s) {
          return s = r.indexOf(s), [t[s - 1], t[s]];
        }, o.copy = function() {
          return Bu(t, r);
        }, o;
      }
      n.scale.identity = function() {
        return ju([0, 1]);
      };
      function ju(t) {
        function r(o) {
          return +o;
        }
        return r.invert = r, r.domain = r.range = function(o) {
          return arguments.length ? (t = o.map(r), r) : t;
        }, r.ticks = function(o) {
          return Ma(t, o);
        }, r.tickFormat = function(o, s) {
          return Ta(t, o, s);
        }, r.copy = function() {
          return ju(t);
        }, r;
      }
      n.svg = {};
      function $g() {
        return 0;
      }
      n.svg.arc = function() {
        var t = Ug, r = zg, o = $g, s = Wi, a = qu, c = Hu, d = Bg;
        function f() {
          var g = Math.max(0, +t.apply(this, arguments)), y = Math.max(0, +r.apply(this, arguments)), v = a.apply(this, arguments) - tt, w = c.apply(this, arguments) - tt, C = Math.abs(w - v), N = v > w ? 0 : 1;
          if (y < g && (S = y, y = g, g = S), C >= mt) return p(y, N) + (g ? p(g, 1 - N) : "") + "Z";
          var S, x, A, L, T = 0, O = 0, Q, X, K, W, at, pt, At, vt, St = [];
          if ((L = (+d.apply(this, arguments) || 0) / 2) && (A = s === Wi ? Math.sqrt(g * g + y * y) : +s.apply(this, arguments), N || (O *= -1), y && (O = ae(A / y * Math.sin(L))), g && (T = ae(A / g * Math.sin(L)))), y) {
            Q = y * Math.cos(v + O), X = y * Math.sin(v + O), K = y * Math.cos(w - O), W = y * Math.sin(w - O);
            var rt = Math.abs(w - v - 2 * O) <= Vt ? 0 : 1;
            if (O && Yi(Q, X, K, W) === N ^ rt) {
              var ft = (v + w) / 2;
              Q = y * Math.cos(ft), X = y * Math.sin(ft), K = W = null;
            }
          } else
            Q = X = 0;
          if (g) {
            at = g * Math.cos(w - T), pt = g * Math.sin(w - T), At = g * Math.cos(v + T), vt = g * Math.sin(v + T);
            var yt = Math.abs(v - w + 2 * T) <= Vt ? 0 : 1;
            if (T && Yi(at, pt, At, vt) === 1 - N ^ yt) {
              var ot = (v + w) / 2;
              at = g * Math.cos(ot), pt = g * Math.sin(ot), At = vt = null;
            }
          } else
            at = pt = 0;
          if (C > Rt && (S = Math.min(Math.abs(y - g) / 2, +o.apply(this, arguments))) > 1e-3) {
            x = g < y ^ N ? 0 : 1;
            var gt = S, Pt = S;
            if (C < Vt) {
              var jt = At == null ? [at, pt] : K == null ? [Q, X] : pa([Q, X], [At, vt], [K, W], [at, pt]), Wt = Q - jt[0], se = X - jt[1], me = K - jt[0], dn = W - jt[1], gn = 1 / Math.sin(Math.acos((Wt * me + se * dn) / (Math.sqrt(Wt * Wt + se * se) * Math.sqrt(me * me + dn * dn))) / 2), pn = Math.sqrt(jt[0] * jt[0] + jt[1] * jt[1]);
              Pt = Math.min(S, (g - pn) / (gn - 1)), gt = Math.min(S, (y - pn) / (gn + 1));
            }
            if (K != null) {
              var xn = Ki(At == null ? [at, pt] : [At, vt], [Q, X], y, gt, N), sn = Ki([K, W], [at, pt], y, gt, N);
              S === gt ? St.push("M", xn[0], "A", gt, ",", gt, " 0 0,", x, " ", xn[1], "A", y, ",", y, " 0 ", 1 - N ^ Yi(xn[1][0], xn[1][1], sn[1][0], sn[1][1]), ",", N, " ", sn[1], "A", gt, ",", gt, " 0 0,", x, " ", sn[0]) : St.push("M", xn[0], "A", gt, ",", gt, " 0 1,", x, " ", sn[0]);
            } else
              St.push("M", Q, ",", X);
            if (At != null) {
              var Cn = Ki([Q, X], [At, vt], g, -Pt, N), Br = Ki([at, pt], K == null ? [Q, X] : [K, W], g, -Pt, N);
              S === Pt ? St.push("L", Br[0], "A", Pt, ",", Pt, " 0 0,", x, " ", Br[1], "A", g, ",", g, " 0 ", N ^ Yi(Br[1][0], Br[1][1], Cn[1][0], Cn[1][1]), ",", 1 - N, " ", Cn[1], "A", Pt, ",", Pt, " 0 0,", x, " ", Cn[0]) : St.push("L", Br[0], "A", Pt, ",", Pt, " 0 0,", x, " ", Cn[0]);
            } else
              St.push("L", at, ",", pt);
          } else
            St.push("M", Q, ",", X), K != null && St.push("A", y, ",", y, " 0 ", rt, ",", N, " ", K, ",", W), St.push("L", at, ",", pt), At != null && St.push("A", g, ",", g, " 0 ", yt, ",", 1 - N, " ", At, ",", vt);
          return St.push("Z"), St.join("");
        }
        function p(g, y) {
          return "M0," + g + "A" + g + "," + g + " 0 1," + y + " 0," + -g + "A" + g + "," + g + " 0 1," + y + " 0," + g;
        }
        return f.innerRadius = function(g) {
          return arguments.length ? (t = fe(g), f) : t;
        }, f.outerRadius = function(g) {
          return arguments.length ? (r = fe(g), f) : r;
        }, f.cornerRadius = function(g) {
          return arguments.length ? (o = fe(g), f) : o;
        }, f.padRadius = function(g) {
          return arguments.length ? (s = g == Wi ? Wi : fe(g), f) : s;
        }, f.startAngle = function(g) {
          return arguments.length ? (a = fe(g), f) : a;
        }, f.endAngle = function(g) {
          return arguments.length ? (c = fe(g), f) : c;
        }, f.padAngle = function(g) {
          return arguments.length ? (d = fe(g), f) : d;
        }, f.centroid = function() {
          var g = (+t.apply(this, arguments) + +r.apply(this, arguments)) / 2, y = (+a.apply(this, arguments) + +c.apply(this, arguments)) / 2 - tt;
          return [Math.cos(y) * g, Math.sin(y) * g];
        }, f;
      };
      var Wi = "auto";
      function Ug(t) {
        return t.innerRadius;
      }
      function zg(t) {
        return t.outerRadius;
      }
      function qu(t) {
        return t.startAngle;
      }
      function Hu(t) {
        return t.endAngle;
      }
      function Bg(t) {
        return t && t.padAngle;
      }
      function Yi(t, r, o, s) {
        return (t - o) * r - (r - s) * t > 0 ? 0 : 1;
      }
      function Ki(t, r, o, s, a) {
        var c = t[0] - r[0], d = t[1] - r[1], f = (a ? s : -s) / Math.sqrt(c * c + d * d), p = f * d, g = -f * c, y = t[0] + p, v = t[1] + g, w = r[0] + p, C = r[1] + g, N = (y + w) / 2, S = (v + C) / 2, x = w - y, A = C - v, L = x * x + A * A, T = o - s, O = y * C - w * v, Q = (A < 0 ? -1 : 1) * Math.sqrt(Math.max(0, T * T * L - O * O)), X = (O * A - x * Q) / L, K = (-O * x - A * Q) / L, W = (O * A + x * Q) / L, at = (-O * x + A * Q) / L, pt = X - N, At = K - S, vt = W - N, St = at - S;
        return pt * pt + At * At > vt * vt + St * St && (X = W, K = at), [[X - p, K - g], [X * o / T, K * o / T]];
      }
      function Vu(t) {
        var r = lo, o = Do, s = No, a = qn, c = a.key, d = 0.7;
        function f(p) {
          var g = [], y = [], v = -1, w = p.length, C, N = fe(r), S = fe(o);
          function x() {
            g.push("M", a(t(y), d));
          }
          for (; ++v < w; )
            s.call(this, C = p[v], v) ? y.push([+N.call(this, C, v), +S.call(this, C, v)]) : y.length && (x(), y = []);
          return y.length && x(), g.length ? g.join("") : null;
        }
        return f.x = function(p) {
          return arguments.length ? (r = p, f) : r;
        }, f.y = function(p) {
          return arguments.length ? (o = p, f) : o;
        }, f.defined = function(p) {
          return arguments.length ? (s = p, f) : s;
        }, f.interpolate = function(p) {
          return arguments.length ? (typeof p == "function" ? c = a = p : c = (a = Ra.get(p) || qn).key, f) : c;
        }, f.tension = function(p) {
          return arguments.length ? (d = p, f) : d;
        }, f;
      }
      n.svg.line = function() {
        return Vu(Dt);
      };
      var Ra = n.map({
        linear: qn,
        "linear-closed": Wu,
        step: jg,
        "step-before": Oa,
        "step-after": Pa,
        basis: Yu,
        "basis-open": Wg,
        "basis-closed": Yg,
        bundle: Kg,
        cardinal: Vg,
        "cardinal-open": qg,
        "cardinal-closed": Hg,
        monotone: Jg
      });
      Ra.forEach(function(t, r) {
        r.key = t, r.closed = /-closed$/.test(t);
      });
      function qn(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Wu(t) {
        return t.join("L") + "Z";
      }
      function jg(t) {
        for (var r = 0, o = t.length, s = t[0], a = [s[0], ",", s[1]]; ++r < o; ) a.push("H", (s[0] + (s = t[r])[0]) / 2, "V", s[1]);
        return o > 1 && a.push("H", s[0]), a.join("");
      }
      function Oa(t) {
        for (var r = 0, o = t.length, s = t[0], a = [s[0], ",", s[1]]; ++r < o; ) a.push("V", (s = t[r])[1], "H", s[0]);
        return a.join("");
      }
      function Pa(t) {
        for (var r = 0, o = t.length, s = t[0], a = [s[0], ",", s[1]]; ++r < o; ) a.push("H", (s = t[r])[0], "V", s[1]);
        return a.join("");
      }
      function qg(t, r) {
        return t.length < 4 ? qn(t) : t[1] + Xi(t.slice(1, -1), Na(t, r));
      }
      function Hg(t, r) {
        return t.length < 3 ? Wu(t) : t[0] + Xi((t.push(t[0]), t), Na([t[t.length - 2]].concat(t, [t[1]]), r));
      }
      function Vg(t, r) {
        return t.length < 3 ? qn(t) : t[0] + Xi(t, Na(t, r));
      }
      function Xi(t, r) {
        if (r.length < 1 || t.length != r.length && t.length != r.length + 2)
          return qn(t);
        var o = t.length != r.length, s = "", a = t[0], c = t[1], d = r[0], f = d, p = 1;
        if (o && (s += "Q" + (c[0] - d[0] * 2 / 3) + "," + (c[1] - d[1] * 2 / 3) + "," + c[0] + "," + c[1], a = t[1], p = 2), r.length > 1) {
          f = r[1], c = t[p], p++, s += "C" + (a[0] + d[0]) + "," + (a[1] + d[1]) + "," + (c[0] - f[0]) + "," + (c[1] - f[1]) + "," + c[0] + "," + c[1];
          for (var g = 2; g < r.length; g++, p++)
            c = t[p], f = r[g], s += "S" + (c[0] - f[0]) + "," + (c[1] - f[1]) + "," + c[0] + "," + c[1];
        }
        if (o) {
          var y = t[p];
          s += "Q" + (c[0] + f[0] * 2 / 3) + "," + (c[1] + f[1] * 2 / 3) + "," + y[0] + "," + y[1];
        }
        return s;
      }
      function Na(t, r) {
        for (var o = [], s = (1 - r) / 2, a, c = t[0], d = t[1], f = 1, p = t.length; ++f < p; )
          a = c, c = d, d = t[f], o.push([s * (d[0] - a[0]), s * (d[1] - a[1])]);
        return o;
      }
      function Yu(t) {
        if (t.length < 3) return qn(t);
        var r = 1, o = t.length, s = t[0], a = s[0], c = s[1], d = [a, a, a, (s = t[1])[0]], f = [c, c, c, s[1]], p = [a, ",", c, "L", Nn(_r, d), ",", Nn(_r, f)];
        for (t.push(t[o - 1]); ++r <= o; )
          s = t[r], d.shift(), d.push(s[0]), f.shift(), f.push(s[1]), Ia(p, d, f);
        return t.pop(), p.push("L", s), p.join("");
      }
      function Wg(t) {
        if (t.length < 4) return qn(t);
        for (var r = [], o = -1, s = t.length, a, c = [0], d = [0]; ++o < 3; )
          a = t[o], c.push(a[0]), d.push(a[1]);
        for (r.push(Nn(_r, c) + "," + Nn(_r, d)), --o; ++o < s; )
          a = t[o], c.shift(), c.push(a[0]), d.shift(), d.push(a[1]), Ia(r, c, d);
        return r.join("");
      }
      function Yg(t) {
        for (var r, o = -1, s = t.length, a = s + 4, c, d = [], f = []; ++o < 4; )
          c = t[o % s], d.push(c[0]), f.push(c[1]);
        for (r = [Nn(_r, d), ",", Nn(_r, f)], --o; ++o < a; )
          c = t[o % s], d.shift(), d.push(c[0]), f.shift(), f.push(c[1]), Ia(r, d, f);
        return r.join("");
      }
      function Kg(t, r) {
        var o = t.length - 1;
        if (o)
          for (var s = t[0][0], a = t[0][1], c = t[o][0] - s, d = t[o][1] - a, f = -1, p, g; ++f <= o; )
            p = t[f], g = f / o, p[0] = r * p[0] + (1 - r) * (s + g * c), p[1] = r * p[1] + (1 - r) * (a + g * d);
        return Yu(t);
      }
      function Nn(t, r) {
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2] + t[3] * r[3];
      }
      var Ku = [0, 2 / 3, 1 / 3, 0], Xu = [0, 1 / 3, 2 / 3, 0], _r = [0, 1 / 6, 2 / 3, 1 / 6];
      function Ia(t, r, o) {
        t.push("C", Nn(Ku, r), ",", Nn(Ku, o), ",", Nn(Xu, r), ",", Nn(Xu, o), ",", Nn(_r, r), ",", Nn(_r, o));
      }
      function La(t, r) {
        return (r[1] - t[1]) / (r[0] - t[0]);
      }
      function Xg(t) {
        for (var r = 0, o = t.length - 1, s = [], a = t[0], c = t[1], d = s[0] = La(a, c); ++r < o; )
          s[r] = (d + (d = La(a = c, c = t[r + 1]))) / 2;
        return s[r] = d, s;
      }
      function Gg(t) {
        for (var r = [], o, s, a, c, d = Xg(t), f = -1, p = t.length - 1; ++f < p; )
          o = La(t[f], t[f + 1]), D(o) < Rt ? d[f] = d[f + 1] = 0 : (s = d[f] / o, a = d[f + 1] / o, c = s * s + a * a, c > 9 && (c = o * 3 / Math.sqrt(c), d[f] = c * s, d[f + 1] = c * a));
        for (f = -1; ++f <= p; )
          c = (t[Math.min(p, f + 1)][0] - t[Math.max(0, f - 1)][0]) / (6 * (1 + d[f] * d[f])), r.push([c || 0, d[f] * c || 0]);
        return r;
      }
      function Jg(t) {
        return t.length < 3 ? qn(t) : t[0] + Xi(t, Gg(t));
      }
      n.svg.line.radial = function() {
        var t = Vu(Gu);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Gu(t) {
        for (var r, o = -1, s = t.length, a, c; ++o < s; )
          r = t[o], a = r[0], c = r[1] - tt, r[0] = a * Math.cos(c), r[1] = a * Math.sin(c);
        return t;
      }
      function Ju(t) {
        var r = lo, o = lo, s = 0, a = Do, c = No, d = qn, f = d.key, p = d, g = "L", y = 0.7;
        function v(w) {
          var C = [], N = [], S = [], x = -1, A = w.length, L, T = fe(r), O = fe(s), Q = r === o ? function() {
            return K;
          } : fe(o), X = s === a ? function() {
            return W;
          } : fe(a), K, W;
          function at() {
            C.push("M", d(t(S), y), g, p(t(N.reverse()), y), "Z");
          }
          for (; ++x < A; )
            c.call(this, L = w[x], x) ? (N.push([K = +T.call(this, L, x), W = +O.call(this, L, x)]), S.push([+Q.call(this, L, x), +X.call(this, L, x)])) : N.length && (at(), N = [], S = []);
          return N.length && at(), C.length ? C.join("") : null;
        }
        return v.x = function(w) {
          return arguments.length ? (r = o = w, v) : o;
        }, v.x0 = function(w) {
          return arguments.length ? (r = w, v) : r;
        }, v.x1 = function(w) {
          return arguments.length ? (o = w, v) : o;
        }, v.y = function(w) {
          return arguments.length ? (s = a = w, v) : a;
        }, v.y0 = function(w) {
          return arguments.length ? (s = w, v) : s;
        }, v.y1 = function(w) {
          return arguments.length ? (a = w, v) : a;
        }, v.defined = function(w) {
          return arguments.length ? (c = w, v) : c;
        }, v.interpolate = function(w) {
          return arguments.length ? (typeof w == "function" ? f = d = w : f = (d = Ra.get(w) || qn).key, p = d.reverse || d, g = d.closed ? "M" : "L", v) : f;
        }, v.tension = function(w) {
          return arguments.length ? (y = w, v) : y;
        }, v;
      }
      Oa.reverse = Pa, Pa.reverse = Oa, n.svg.area = function() {
        return Ju(Dt);
      }, n.svg.area.radial = function() {
        var t = Ju(Gu);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, n.svg.chord = function() {
        var t = la, r = ca, o = Qg, s = qu, a = Hu;
        function c(y, v) {
          var w = d(this, t, y, v), C = d(this, r, y, v);
          return "M" + w.p0 + p(w.r, w.p1, w.a1 - w.a0) + (f(w, C) ? g(w.r, w.p1, w.r, w.p0) : g(w.r, w.p1, C.r, C.p0) + p(C.r, C.p1, C.a1 - C.a0) + g(C.r, C.p1, w.r, w.p0)) + "Z";
        }
        function d(y, v, w, C) {
          var N = v.call(y, w, C), S = o.call(y, N, C), x = s.call(y, N, C) - tt, A = a.call(y, N, C) - tt;
          return {
            r: S,
            a0: x,
            a1: A,
            p0: [S * Math.cos(x), S * Math.sin(x)],
            p1: [S * Math.cos(A), S * Math.sin(A)]
          };
        }
        function f(y, v) {
          return y.a0 == v.a0 && y.a1 == v.a1;
        }
        function p(y, v, w) {
          return "A" + y + "," + y + " 0 " + +(w > Vt) + ",1 " + v;
        }
        function g(y, v, w, C) {
          return "Q 0,0 " + C;
        }
        return c.radius = function(y) {
          return arguments.length ? (o = fe(y), c) : o;
        }, c.source = function(y) {
          return arguments.length ? (t = fe(y), c) : t;
        }, c.target = function(y) {
          return arguments.length ? (r = fe(y), c) : r;
        }, c.startAngle = function(y) {
          return arguments.length ? (s = fe(y), c) : s;
        }, c.endAngle = function(y) {
          return arguments.length ? (a = fe(y), c) : a;
        }, c;
      };
      function Qg(t) {
        return t.radius;
      }
      n.svg.diagonal = function() {
        var t = la, r = ca, o = Qu;
        function s(a, c) {
          var d = t.call(this, a, c), f = r.call(this, a, c), p = (d.y + f.y) / 2, g = [d, {
            x: d.x,
            y: p
          }, {
            x: f.x,
            y: p
          }, f];
          return g = g.map(o), "M" + g[0] + "C" + g[1] + " " + g[2] + " " + g[3];
        }
        return s.source = function(a) {
          return arguments.length ? (t = fe(a), s) : t;
        }, s.target = function(a) {
          return arguments.length ? (r = fe(a), s) : r;
        }, s.projection = function(a) {
          return arguments.length ? (o = a, s) : o;
        }, s;
      };
      function Qu(t) {
        return [t.x, t.y];
      }
      n.svg.diagonal.radial = function() {
        var t = n.svg.diagonal(), r = Qu, o = t.projection;
        return t.projection = function(s) {
          return arguments.length ? o(Zg(r = s)) : r;
        }, t;
      };
      function Zg(t) {
        return function() {
          var r = t.apply(this, arguments), o = r[0], s = r[1] - tt;
          return [o * Math.cos(s), o * Math.sin(s)];
        };
      }
      n.svg.symbol = function() {
        var t = e0, r = t0;
        function o(s, a) {
          return (tf.get(t.call(this, s, a)) || Zu)(r.call(this, s, a));
        }
        return o.type = function(s) {
          return arguments.length ? (t = fe(s), o) : t;
        }, o.size = function(s) {
          return arguments.length ? (r = fe(s), o) : r;
        }, o;
      };
      function t0() {
        return 64;
      }
      function e0() {
        return "circle";
      }
      function Zu(t) {
        var r = Math.sqrt(t / Vt);
        return "M0," + r + "A" + r + "," + r + " 0 1,1 0," + -r + "A" + r + "," + r + " 0 1,1 0," + r + "Z";
      }
      var tf = n.map({
        circle: Zu,
        cross: function(t) {
          var r = Math.sqrt(t / 5) / 2;
          return "M" + -3 * r + "," + -r + "H" + -r + "V" + -3 * r + "H" + r + "V" + -r + "H" + 3 * r + "V" + r + "H" + r + "V" + 3 * r + "H" + -r + "V" + r + "H" + -3 * r + "Z";
        },
        diamond: function(t) {
          var r = Math.sqrt(t / (2 * ef)), o = r * ef;
          return "M0," + -r + "L" + o + ",0 0," + r + " " + -o + ",0Z";
        },
        square: function(t) {
          var r = Math.sqrt(t) / 2;
          return "M" + -r + "," + -r + "L" + r + "," + -r + " " + r + "," + r + " " + -r + "," + r + "Z";
        },
        "triangle-down": function(t) {
          var r = Math.sqrt(t / Gi), o = r * Gi / 2;
          return "M0," + o + "L" + r + "," + -o + " " + -r + "," + -o + "Z";
        },
        "triangle-up": function(t) {
          var r = Math.sqrt(t / Gi), o = r * Gi / 2;
          return "M0," + -o + "L" + r + "," + o + " " + -r + "," + o + "Z";
        }
      });
      n.svg.symbolTypes = tf.keys();
      var Gi = Math.sqrt(3), ef = Math.tan(30 * j);
      $t.transition = function(t) {
        for (var r = Ur || ++rf, o = Fa(t), s = [], a, c, d = Qi || {
          time: Date.now(),
          ease: Pm,
          delay: 0,
          duration: 250
        }, f = -1, p = this.length; ++f < p; ) {
          s.push(a = []);
          for (var g = this[f], y = -1, v = g.length; ++y < v; )
            (c = g[y]) && Zi(c, y, o, r, d), a.push(c);
        }
        return Ho(s, o, r);
      }, $t.interrupt = function(t) {
        return this.each(t == null ? Ji : nf(Fa(t)));
      };
      var Ji = nf(Fa());
      function nf(t) {
        return function() {
          var r, o, s;
          (r = this[t]) && (s = r[o = r.active]) && (s.timer.c = null, s.timer.t = NaN, --r.count ? delete r[o] : delete this[t], r.active += 0.5, s.event && s.event.interrupt.call(this, this.__data__, s.index));
        };
      }
      function Ho(t, r, o) {
        return Ee(t, Ue), t.namespace = r, t.id = o, t;
      }
      var Ue = [], rf = 0, Ur, Qi;
      Ue.call = $t.call, Ue.empty = $t.empty, Ue.node = $t.node, Ue.size = $t.size, n.transition = function(t, r) {
        return t && t.transition ? Ur ? t.transition(r) : t : n.selection().transition(t);
      }, n.transition.prototype = Ue, Ue.select = function(t) {
        var r = this.id, o = this.namespace, s = [], a, c, d;
        t = _e(t);
        for (var f = -1, p = this.length; ++f < p; ) {
          s.push(a = []);
          for (var g = this[f], y = -1, v = g.length; ++y < v; )
            (d = g[y]) && (c = t.call(d, d.__data__, y, f)) ? ("__data__" in d && (c.__data__ = d.__data__), Zi(c, y, o, r, d[o][r]), a.push(c)) : a.push(null);
        }
        return Ho(s, o, r);
      }, Ue.selectAll = function(t) {
        var r = this.id, o = this.namespace, s = [], a, c, d, f, p;
        t = cn(t);
        for (var g = -1, y = this.length; ++g < y; )
          for (var v = this[g], w = -1, C = v.length; ++w < C; )
            if (d = v[w]) {
              p = d[o][r], c = t.call(d, d.__data__, w, g), s.push(a = []);
              for (var N = -1, S = c.length; ++N < S; )
                (f = c[N]) && Zi(f, N, o, r, p), a.push(f);
            }
        return Ho(s, o, r);
      }, Ue.filter = function(t) {
        var r = [], o, s, a;
        typeof t != "function" && (t = kt(t));
        for (var c = 0, d = this.length; c < d; c++) {
          r.push(o = []);
          for (var s = this[c], f = 0, p = s.length; f < p; f++)
            (a = s[f]) && t.call(a, a.__data__, f, c) && o.push(a);
        }
        return Ho(r, this.namespace, this.id);
      }, Ue.tween = function(t, r) {
        var o = this.id, s = this.namespace;
        return arguments.length < 2 ? this.node()[s][o].tween.get(t) : Gt(this, r == null ? function(a) {
          a[s][o].tween.remove(t);
        } : function(a) {
          a[s][o].tween.set(t, r);
        });
      };
      function Da(t, r, o, s) {
        var a = t.id, c = t.namespace;
        return Gt(t, typeof o == "function" ? function(d, f, p) {
          d[c][a].tween.set(r, s(o.call(d, d.__data__, f, p)));
        } : (o = s(o), function(d) {
          d[c][a].tween.set(r, o);
        }));
      }
      Ue.attr = function(t, r) {
        if (arguments.length < 2) {
          for (r in t) this.attr(r, t[r]);
          return this;
        }
        var o = t == "transform" ? yu : $r, s = n.ns.qualify(t);
        function a() {
          this.removeAttribute(s);
        }
        function c() {
          this.removeAttributeNS(s.space, s.local);
        }
        function d(p) {
          return p == null ? a : (p += "", function() {
            var g = this.getAttribute(s), y;
            return g !== p && (y = o(g, p), function(v) {
              this.setAttribute(s, y(v));
            });
          });
        }
        function f(p) {
          return p == null ? c : (p += "", function() {
            var g = this.getAttributeNS(s.space, s.local), y;
            return g !== p && (y = o(g, p), function(v) {
              this.setAttributeNS(s.space, s.local, y(v));
            });
          });
        }
        return Da(this, "attr." + t, r, s.local ? f : d);
      }, Ue.attrTween = function(t, r) {
        var o = n.ns.qualify(t);
        function s(c, d) {
          var f = r.call(this, c, d, this.getAttribute(o));
          return f && function(p) {
            this.setAttribute(o, f(p));
          };
        }
        function a(c, d) {
          var f = r.call(this, c, d, this.getAttributeNS(o.space, o.local));
          return f && function(p) {
            this.setAttributeNS(o.space, o.local, f(p));
          };
        }
        return this.tween("attr." + t, o.local ? a : s);
      }, Ue.style = function(t, r, o) {
        var s = arguments.length;
        if (s < 3) {
          if (typeof t != "string") {
            s < 2 && (r = "");
            for (o in t) this.style(o, t[o], r);
            return this;
          }
          o = "";
        }
        function a() {
          this.style.removeProperty(t);
        }
        function c(d) {
          return d == null ? a : (d += "", function() {
            var f = m(this).getComputedStyle(this, null).getPropertyValue(t), p;
            return f !== d && (p = $r(f, d), function(g) {
              this.style.setProperty(t, p(g), o);
            });
          });
        }
        return Da(this, "style." + t, r, c);
      }, Ue.styleTween = function(t, r, o) {
        arguments.length < 3 && (o = "");
        function s(a, c) {
          var d = r.call(this, a, c, m(this).getComputedStyle(this, null).getPropertyValue(t));
          return d && function(f) {
            this.style.setProperty(t, d(f), o);
          };
        }
        return this.tween("style." + t, s);
      }, Ue.text = function(t) {
        return Da(this, "text", t, n0);
      };
      function n0(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      Ue.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var r;
          this[t].count < 2 && (r = this.parentNode) && r.removeChild(this);
        });
      }, Ue.ease = function(t) {
        var r = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][r].ease : (typeof t != "function" && (t = n.ease.apply(n, arguments)), Gt(this, function(s) {
          s[o][r].ease = t;
        }));
      }, Ue.delay = function(t) {
        var r = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][r].delay : Gt(this, typeof t == "function" ? function(s, a, c) {
          s[o][r].delay = +t.call(s, s.__data__, a, c);
        } : (t = +t, function(s) {
          s[o][r].delay = t;
        }));
      }, Ue.duration = function(t) {
        var r = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][r].duration : Gt(this, typeof t == "function" ? function(s, a, c) {
          s[o][r].duration = Math.max(1, t.call(s, s.__data__, a, c));
        } : (t = Math.max(1, t), function(s) {
          s[o][r].duration = t;
        }));
      }, Ue.each = function(t, r) {
        var o = this.id, s = this.namespace;
        if (arguments.length < 2) {
          var a = Qi, c = Ur;
          try {
            Ur = o, Gt(this, function(d, f, p) {
              Qi = d[s][o], t.call(d, d.__data__, f, p);
            });
          } finally {
            Qi = a, Ur = c;
          }
        } else
          Gt(this, function(d) {
            var f = d[s][o];
            (f.event || (f.event = n.dispatch("start", "end", "interrupt"))).on(t, r);
          });
        return this;
      }, Ue.transition = function() {
        for (var t = this.id, r = ++rf, o = this.namespace, s = [], a, c, d, f, p = 0, g = this.length; p < g; p++) {
          s.push(a = []);
          for (var c = this[p], y = 0, v = c.length; y < v; y++)
            (d = c[y]) && (f = d[o][t], Zi(d, y, o, r, {
              time: f.time,
              ease: f.ease,
              delay: f.delay + f.duration,
              duration: f.duration
            })), a.push(d);
        }
        return Ho(s, o, r);
      };
      function Fa(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Zi(t, r, o, s, a) {
        var c = t[o] || (t[o] = {
          active: 0,
          count: 0
        }), d = c[s], f, p, g, y, v;
        function w(S) {
          var x = d.delay;
          if (p.t = x + f, x <= S) return C(S - x);
          p.c = C;
        }
        function C(S) {
          var x = c.active, A = c[x];
          A && (A.timer.c = null, A.timer.t = NaN, --c.count, delete c[x], A.event && A.event.interrupt.call(t, t.__data__, A.index));
          for (var L in c)
            if (+L < s) {
              var T = c[L];
              T.timer.c = null, T.timer.t = NaN, --c.count, delete c[L];
            }
          p.c = N, gi(function() {
            return p.c && N(S || 1) && (p.c = null, p.t = NaN), 1;
          }, 0, f), c.active = s, d.event && d.event.start.call(t, t.__data__, r), v = [], d.tween.forEach(function(O, Q) {
            (Q = Q.call(t, t.__data__, r)) && v.push(Q);
          }), y = d.ease, g = d.duration;
        }
        function N(S) {
          for (var x = S / g, A = y(x), L = v.length; L > 0; )
            v[--L].call(t, A);
          if (x >= 1)
            return d.event && d.event.end.call(t, t.__data__, r), --c.count ? delete c[s] : delete t[o], 1;
        }
        d || (f = a.time, p = gi(w, 0, f), d = c[s] = {
          tween: new it(),
          time: f,
          timer: p,
          delay: a.delay,
          duration: a.duration,
          ease: a.ease,
          index: r
        }, a = null, ++c.count);
      }
      n.svg.axis = function() {
        var t = n.scale.linear(), r = of, o = 6, s = 6, a = 3, c = [10], d = null, f;
        function p(g) {
          g.each(function() {
            var y = n.select(this), v = this.__chart__ || t, w = this.__chart__ = t.copy(), C = d ?? (w.ticks ? w.ticks.apply(w, c) : w.domain()), N = f ?? (w.tickFormat ? w.tickFormat.apply(w, c) : Dt), S = y.selectAll(".tick").data(C, w), x = S.enter().insert("g", ".domain").attr("class", "tick").style("opacity", Rt), A = n.transition(S.exit()).style("opacity", Rt).remove(), L = n.transition(S.order()).style("opacity", 1), T = Math.max(o, 0) + a, O, Q = ji(w), X = y.selectAll(".domain").data([0]), K = (X.enter().append("path").attr("class", "domain"), n.transition(X));
            x.append("line"), x.append("text");
            var W = x.select("line"), at = L.select("line"), pt = S.select("text").text(N), At = x.select("text"), vt = L.select("text"), St = r === "top" || r === "left" ? -1 : 1, rt, ft, yt, ot;
            if (r === "bottom" || r === "top" ? (O = o0, rt = "x", yt = "y", ft = "x2", ot = "y2", pt.attr("dy", St < 0 ? "0em" : ".71em").style("text-anchor", "middle"), K.attr("d", "M" + Q[0] + "," + St * s + "V0H" + Q[1] + "V" + St * s)) : (O = i0, rt = "y", yt = "x", ft = "y2", ot = "x2", pt.attr("dy", ".32em").style("text-anchor", St < 0 ? "end" : "start"), K.attr("d", "M" + St * s + "," + Q[0] + "H0V" + Q[1] + "H" + St * s)), W.attr(ot, St * o), At.attr(yt, St * T), at.attr(ft, 0).attr(ot, St * o), vt.attr(rt, 0).attr(yt, St * T), w.rangeBand) {
              var gt = w, Pt = gt.rangeBand() / 2;
              v = w = function(jt) {
                return gt(jt) + Pt;
              };
            } else v.rangeBand ? v = w : A.call(O, w, v);
            x.call(O, v, w), L.call(O, w, w);
          });
        }
        return p.scale = function(g) {
          return arguments.length ? (t = g, p) : t;
        }, p.orient = function(g) {
          return arguments.length ? (r = g in r0 ? g + "" : of, p) : r;
        }, p.ticks = function() {
          return arguments.length ? (c = l(arguments), p) : c;
        }, p.tickValues = function(g) {
          return arguments.length ? (d = g, p) : d;
        }, p.tickFormat = function(g) {
          return arguments.length ? (f = g, p) : f;
        }, p.tickSize = function(g) {
          var y = arguments.length;
          return y ? (o = +g, s = +arguments[y - 1], p) : o;
        }, p.innerTickSize = function(g) {
          return arguments.length ? (o = +g, p) : o;
        }, p.outerTickSize = function(g) {
          return arguments.length ? (s = +g, p) : s;
        }, p.tickPadding = function(g) {
          return arguments.length ? (a = +g, p) : a;
        }, p.tickSubdivide = function() {
          return arguments.length && p;
        }, p;
      };
      var of = "bottom", r0 = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function o0(t, r, o) {
        t.attr("transform", function(s) {
          var a = r(s);
          return "translate(" + (isFinite(a) ? a : o(s)) + ",0)";
        });
      }
      function i0(t, r, o) {
        t.attr("transform", function(s) {
          var a = r(s);
          return "translate(0," + (isFinite(a) ? a : o(s)) + ")";
        });
      }
      n.svg.brush = function() {
        var t = qt(y, "brushstart", "brush", "brushend"), r = null, o = null, s = [0, 0], a = [0, 0], c, d, f = !0, p = !0, g = $a[0];
        function y(S) {
          S.each(function() {
            var x = n.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", N).on("touchstart.brush", N), A = x.selectAll(".background").data([0]);
            A.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), x.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var L = x.selectAll(".resize").data(g, Dt);
            L.exit().remove(), L.enter().append("g").attr("class", function(X) {
              return "resize " + X;
            }).style("cursor", function(X) {
              return s0[X];
            }).append("rect").attr("x", function(X) {
              return /[ew]$/.test(X) ? -3 : null;
            }).attr("y", function(X) {
              return /^[ns]/.test(X) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), L.style("display", y.empty() ? "none" : null);
            var T = n.transition(x), O = n.transition(A), Q;
            r && (Q = ji(r), O.attr("x", Q[0]).attr("width", Q[1] - Q[0]), w(T)), o && (Q = ji(o), O.attr("y", Q[0]).attr("height", Q[1] - Q[0]), C(T)), v(T);
          });
        }
        y.event = function(S) {
          S.each(function() {
            var x = t.of(this, arguments), A = {
              x: s,
              y: a,
              i: c,
              j: d
            }, L = this.__chart__ || A;
            this.__chart__ = A, Ur ? n.select(this).transition().each("start.brush", function() {
              c = L.i, d = L.j, s = L.x, a = L.y, x({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var T = Bi(s, A.x), O = Bi(a, A.y);
              return c = d = null, function(Q) {
                s = A.x = T(Q), a = A.y = O(Q), x({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              c = A.i, d = A.j, x({
                type: "brush",
                mode: "resize"
              }), x({
                type: "brushend"
              });
            }) : (x({
              type: "brushstart"
            }), x({
              type: "brush",
              mode: "resize"
            }), x({
              type: "brushend"
            }));
          });
        };
        function v(S) {
          S.selectAll(".resize").attr("transform", function(x) {
            return "translate(" + s[+/e$/.test(x)] + "," + a[+/^s/.test(x)] + ")";
          });
        }
        function w(S) {
          S.select(".extent").attr("x", s[0]), S.selectAll(".extent,.n>rect,.s>rect").attr("width", s[1] - s[0]);
        }
        function C(S) {
          S.select(".extent").attr("y", a[0]), S.selectAll(".extent,.e>rect,.w>rect").attr("height", a[1] - a[0]);
        }
        function N() {
          var S = this, x = n.select(n.event.target), A = t.of(S, arguments), L = n.select(S), T = x.datum(), O = !/^(n|s)$/.test(T) && r, Q = !/^(e|w)$/.test(T) && o, X = x.classed("extent"), K = zn(S), W, at = n.mouse(S), pt, At = n.select(m(S)).on("keydown.brush", rt).on("keyup.brush", ft);
          if (n.event.changedTouches ? At.on("touchmove.brush", yt).on("touchend.brush", gt) : At.on("mousemove.brush", yt).on("mouseup.brush", gt), L.interrupt().selectAll("*").interrupt(), X)
            at[0] = s[0] - at[0], at[1] = a[0] - at[1];
          else if (T) {
            var vt = +/w$/.test(T), St = +/^n/.test(T);
            pt = [s[1 - vt] - at[0], a[1 - St] - at[1]], at[0] = s[vt], at[1] = a[St];
          } else n.event.altKey && (W = at.slice());
          L.style("pointer-events", "none").selectAll(".resize").style("display", null), n.select("body").style("cursor", x.style("cursor")), A({
            type: "brushstart"
          }), yt();
          function rt() {
            n.event.keyCode == 32 && (X || (W = null, at[0] -= s[1], at[1] -= a[1], X = 2), Ut());
          }
          function ft() {
            n.event.keyCode == 32 && X == 2 && (at[0] += s[1], at[1] += a[1], X = 0, Ut());
          }
          function yt() {
            var Pt = n.mouse(S), jt = !1;
            pt && (Pt[0] += pt[0], Pt[1] += pt[1]), X || (n.event.altKey ? (W || (W = [(s[0] + s[1]) / 2, (a[0] + a[1]) / 2]), at[0] = s[+(Pt[0] < W[0])], at[1] = a[+(Pt[1] < W[1])]) : W = null), O && ot(Pt, r, 0) && (w(L), jt = !0), Q && ot(Pt, o, 1) && (C(L), jt = !0), jt && (v(L), A({
              type: "brush",
              mode: X ? "move" : "resize"
            }));
          }
          function ot(Pt, jt, Wt) {
            var se = ji(jt), me = se[0], dn = se[1], gn = at[Wt], pn = Wt ? a : s, xn = pn[1] - pn[0], sn, Cn;
            if (X && (me -= gn, dn -= xn + gn), sn = (Wt ? p : f) ? Math.max(me, Math.min(dn, Pt[Wt])) : Pt[Wt], X ? Cn = (sn += gn) + xn : (W && (gn = Math.max(me, Math.min(dn, 2 * W[Wt] - sn))), gn < sn ? (Cn = sn, sn = gn) : Cn = gn), pn[0] != sn || pn[1] != Cn)
              return Wt ? d = null : c = null, pn[0] = sn, pn[1] = Cn, !0;
          }
          function gt() {
            yt(), L.style("pointer-events", "all").selectAll(".resize").style("display", y.empty() ? "none" : null), n.select("body").style("cursor", null), At.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), K(), A({
              type: "brushend"
            });
          }
        }
        return y.x = function(S) {
          return arguments.length ? (r = S, g = $a[!r << 1 | !o], y) : r;
        }, y.y = function(S) {
          return arguments.length ? (o = S, g = $a[!r << 1 | !o], y) : o;
        }, y.clamp = function(S) {
          return arguments.length ? (r && o ? (f = !!S[0], p = !!S[1]) : r ? f = !!S : o && (p = !!S), y) : r && o ? [f, p] : r ? f : o ? p : null;
        }, y.extent = function(S) {
          var x, A, L, T, O;
          return arguments.length ? (r && (x = S[0], A = S[1], o && (x = x[0], A = A[0]), c = [x, A], r.invert && (x = r(x), A = r(A)), A < x && (O = x, x = A, A = O), (x != s[0] || A != s[1]) && (s = [x, A])), o && (L = S[0], T = S[1], r && (L = L[1], T = T[1]), d = [L, T], o.invert && (L = o(L), T = o(T)), T < L && (O = L, L = T, T = O), (L != a[0] || T != a[1]) && (a = [L, T])), y) : (r && (c ? (x = c[0], A = c[1]) : (x = s[0], A = s[1], r.invert && (x = r.invert(x), A = r.invert(A)), A < x && (O = x, x = A, A = O))), o && (d ? (L = d[0], T = d[1]) : (L = a[0], T = a[1], o.invert && (L = o.invert(L), T = o.invert(T)), T < L && (O = L, L = T, T = O))), r && o ? [[x, L], [A, T]] : r ? [x, A] : o && [L, T]);
        }, y.clear = function() {
          return y.empty() || (s = [0, 0], a = [0, 0], c = d = null), y;
        }, y.empty = function() {
          return !!r && s[0] == s[1] || !!o && a[0] == a[1];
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
      }, $a = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Ua = Nt.format = hc.timeFormat, sf = Ua.utc, af = sf("%Y-%m-%dT%H:%M:%S.%LZ");
      Ua.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? za : af;
      function za(t) {
        return t.toISOString();
      }
      za.parse = function(t) {
        var r = new Date(t);
        return isNaN(r) ? null : r;
      }, za.toString = af.toString, Nt.second = Or(function(t) {
        return new on(Math.floor(t / 1e3) * 1e3);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Nt.seconds = Nt.second.range, Nt.seconds.utc = Nt.second.utc.range, Nt.minute = Or(function(t) {
        return new on(Math.floor(t / 6e4) * 6e4);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Nt.minutes = Nt.minute.range, Nt.minutes.utc = Nt.minute.utc.range, Nt.hour = Or(function(t) {
        var r = t.getTimezoneOffset() / 60;
        return new on((Math.floor(t / 36e5 - r) + r) * 36e5);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 36e5);
      }, function(t) {
        return t.getHours();
      }), Nt.hours = Nt.hour.range, Nt.hours.utc = Nt.hour.utc.range, Nt.month = Or(function(t) {
        return t = Nt.day(t), t.setDate(1), t;
      }, function(t, r) {
        t.setMonth(t.getMonth() + r);
      }, function(t) {
        return t.getMonth();
      }), Nt.months = Nt.month.range, Nt.months.utc = Nt.month.utc.range;
      function Ba(t, r, o) {
        function s(c) {
          return t(c);
        }
        s.invert = function(c) {
          return zr(t.invert(c));
        }, s.domain = function(c) {
          return arguments.length ? (t.domain(c), s) : t.domain().map(zr);
        };
        function a(c, d) {
          var f = c[1] - c[0], p = f / d, g = n.bisect(ts, p);
          return g == ts.length ? [r.year, go(c.map(function(y) {
            return y / 31536e6;
          }), d)[2]] : g ? r[p / ts[g - 1] < ts[g] / p ? g - 1 : g] : [l0, go(c, d)[2]];
        }
        return s.nice = function(c, d) {
          var f = s.domain(), p = mo(f), g = c == null ? a(p, 10) : typeof c == "number" && a(p, c);
          g && (c = g[0], d = g[1]);
          function y(v) {
            return !isNaN(v) && !c.range(v, zr(+v + 1), d).length;
          }
          return s.domain(qi(f, d > 1 ? {
            floor: function(v) {
              for (; y(v = c.floor(v)); ) v = zr(v - 1);
              return v;
            },
            ceil: function(v) {
              for (; y(v = c.ceil(v)); ) v = zr(+v + 1);
              return v;
            }
          } : c));
        }, s.ticks = function(c, d) {
          var f = mo(s.domain()), p = c == null ? a(f, 10) : typeof c == "number" ? a(f, c) : !c.range && [{
            range: c
          }, d];
          return p && (c = p[0], d = p[1]), c.range(f[0], zr(+f[1] + 1), d < 1 ? 1 : d);
        }, s.tickFormat = function() {
          return o;
        }, s.copy = function() {
          return Ba(t.copy(), r, o);
        }, Aa(s, t);
      }
      function zr(t) {
        return new Date(t);
      }
      var ts = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], ja = [[Nt.second, 1], [Nt.second, 5], [Nt.second, 15], [Nt.second, 30], [Nt.minute, 1], [Nt.minute, 5], [Nt.minute, 15], [Nt.minute, 30], [Nt.hour, 1], [Nt.hour, 3], [Nt.hour, 6], [Nt.hour, 12], [Nt.day, 1], [Nt.day, 2], [Nt.week, 1], [Nt.month, 1], [Nt.month, 3], [Nt.year, 1]], a0 = Ua.multi([[".%L", function(t) {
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
      }], ["%Y", No]]), l0 = {
        range: function(t, r, o) {
          return n.range(Math.ceil(t / o) * o, +r, o).map(zr);
        },
        floor: Dt,
        ceil: Dt
      };
      ja.year = Nt.year, Nt.scale = function() {
        return Ba(n.scale.linear(), ja, a0);
      };
      var lf = ja.map(function(t) {
        return [t[0].utc, t[1]];
      }), c0 = sf.multi([[".%L", function(t) {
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
      }], ["%Y", No]]);
      lf.year = Nt.year.utc, Nt.scale.utc = function() {
        return Ba(n.scale.linear(), lf, c0);
      }, n.text = Xs(function(t) {
        return t.responseText;
      }), n.json = function(t, r) {
        return fi(t, "application/json", u0, r);
      };
      function u0(t) {
        return JSON.parse(t.responseText);
      }
      n.html = function(t, r) {
        return fi(t, "text/html", f0, r);
      };
      function f0(t) {
        var r = u.createRange();
        return r.selectNode(u.body), r.createContextualFragment(t.responseText);
      }
      n.xml = Xs(function(t) {
        return t.responseXML;
      }), e.exports ? e.exports = n : this.d3 = n;
    }).call(globalThis);
  })(ll)), ll.exports;
}
var f2 = u2();
const en = /* @__PURE__ */ c2(f2), d2 = { class: "row mb-3" }, p2 = { class: "col" }, h2 = {
  __name: "ForecastGraph",
  setup(e) {
    const { t: n } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Un(), l = He(null), u = Ie(() => {
      const U = i.buckets;
      return i.bucketChanges, U;
    }), h = i.tableRows, m = q0(en);
    let b = null;
    const _ = () => {
      clearTimeout(b), b = setTimeout(() => {
        nt();
      }, 100);
    }, E = () => {
      if (!u.value || u.value.length === 0) return null;
      let U;
      if (h.includes("orderstotal3ago") || h.includes("ordersadjustment3ago") || h.includes("ordersadjustmentvalue3ago") || h.includes("ordersadjustmentvalue3ago"))
        return u.value[0].bucket;
      if (h.includes("orderstotal2ago") || h.includes("ordersadjustment2ago") || h.includes("ordersadjustmentvalue2ago") || h.includes("ordersadjustmentvalue2ago"))
        U = 2;
      else if (h.includes("orderstotal1ago") || h.includes("ordersadjustment1ago") || h.includes("ordersadjustmentvalue1ago") || h.includes("ordersadjustmentvalue1ago"))
        U = 1;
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
        -365 * 24 * 3600 * 1e3 * U + Math.round(
          $.getTime() + (D.getTime() - $.getTime()) / 2
        )
      );
      for (const F of u.value) {
        const it = new Date(F.startdate.substring(0, 10)), et = new Date(F.enddate.substring(0, 10));
        if (J >= it && J < et)
          return F.bucket;
      }
      return u.value[0].bucket;
    }, M = (U) => window.grid && window.grid.formatNumber ? window.grid.formatNumber(U) : (U == null ? void 0 : U.toLocaleString()) || "", k = (U, Z) => {
      m.showTooltip(U, Z || en.event);
    }, I = (U) => {
      m.hideTooltip(U || en.event);
    }, G = (U) => {
      m.moveTooltip(U || en.event);
    }, nt = () => {
      if (!u.value || !l.value || u.value.length === 0)
        return;
      const U = {
        top: 0,
        right: 130,
        bottom: 30,
        left: 50
      }, Z = l.value.clientWidth, $ = l.value.clientHeight || 400, D = Z - U.left - U.right, J = $ - U.top - U.bottom;
      if (D <= 0 || J <= 0) return;
      const F = E(), it = [];
      let et = 0, H = 0, V = !1;
      const dt = [];
      if (u.value.forEach((qt, ee) => {
        !V && qt.bucket === F && (H -= parseInt(ee), V = !0), V && (it.push(qt.bucket), et = Math.max(qt.bucket.length, et), dt.push(qt), window.currentbucket == qt.bucket && (H += parseInt(ee)));
      }), dt.length === 0) return;
      const lt = en.scale.ordinal().domain(it).rangeRoundBands([0, D], 0), st = lt.rangeBand(), ht = en.scale.linear().rangeRound([J, 0]);
      en.select(l.value).selectAll("*").remove();
      const Mt = en.select(l.value).append("svg").attr("class", "graphcell").attr("width", D + U.left + U.right).attr("height", J + U.top + U.bottom).append("g").attr("transform", `translate(${U.left},${U.top})`);
      let Ct = 0, It = 0;
      dt.forEach((qt) => {
        const ee = qt.orderstotal || 0, Ee = qt.ordersadjustment || 0, Qt = qt.forecasttotal || 0;
        ee + Ee > Ct && (Ct = ee + Ee), Qt > Ct && (Ct = Qt), ee < It && (It = ee), Qt < It && (It = Qt);
      }), ht.domain([It, Ct]);
      const Dt = ht(0);
      Mt.selectAll("g").data(dt).enter().append("g").attr("transform", (qt) => `translate(${lt(qt.bucket)},0)`).each(function(qt, ee) {
        const Ee = en.select(this), Qt = qt.ordersopen || 0;
        if (Qt > 0) {
          const Zt = ht(Qt);
          Ee.append("rect").attr("width", st).attr("height", Dt - Zt).attr("x", st / 2).attr("y", Zt).style("fill", "var(--frepple-color-orders-open, #2B95EC)");
        }
        Ee.append("rect").attr("height", J).attr("width", st).attr("fill-opacity", 0).on("mouseenter", function(Zt) {
          const Yt = ee >= H ? `<div style="text-align:center"><strong>${Zt.bucket}</strong></div>
               <table style="margin: 5px;">
                 <tr><td>${n("total orders")}</td><td style="text-align:right">${M(Zt.orderstotal || 0)}</td></tr>
                 <tr><td>${n("open orders")}</td><td style="text-align:right">${M(Zt.ordersopen || 0)}</td></tr>
                 <tr><td>${n("orders adjustment")}</td><td style="text-align:right">${Zt.ordersadjustment === null || Zt.ordersadjustment === void 0 ? "" : M(Zt.ordersadjustment)}</td></tr>
                 <tr><td>${n("forecast baseline")}</td><td style="text-align:right">${M(Zt.forecastbaseline || 0)}</td></tr>
                 <tr><td>${n("forecast override")}</td><td style="text-align:right">${!Object.prototype.hasOwnProperty.call(Zt, "forecastoverride") || Zt.forecastoverride === null || Zt.forecastoverride === void 0 ? "" : M(Zt.forecastoverride)}</td></tr>
                 <tr><td>${n("forecast total")}</td><td style="text-align:right">${M(Zt.forecasttotal || 0)}</td></tr>
                 <tr><td>${n("forecast net")}</td><td style="text-align:right">${M(Zt.forecastnet || 0)}</td></tr>
                 <tr><td>${n("forecast consumed")}</td><td style="text-align:right">${M(Zt.forecastconsumed || 0)}</td></tr>
               </table>` : `<div style="text-align:center"><strong>${Zt.bucket}</strong></div>
               <table style="margin: 5px;">
                 <tr><td>${n("total orders")}</td><td style="text-align:right">${M(Zt.orderstotal || 0)}</td></tr>
                 <tr><td>${n("open orders")}</td><td style="text-align:right">${M(Zt.ordersopen || 0)}</td></tr>
                 <tr><td>${n("orders adjustment")}</td><td style="text-align:right">${Zt.ordersadjustment === null || Zt.ordersadjustment === void 0 ? "" : M(Zt.ordersadjustment)}</td></tr>
                 <tr><td>${n("past forecast")}</td><td style="text-align:right">${M(Zt.forecasttotal || 0)}</td></tr>
               </table>`;
          k(Yt, en.event);
        }).on("mouseleave", function() {
          I(en.event);
        }).on("mousemove", function() {
          G(en.event);
        });
      });
      let ue = en.svg.line().x((qt) => lt(qt.bucket) + st / 2).y((qt) => ht(Math.max(0, (qt.orderstotal || 0) + (qt.ordersadjustment || 0))));
      Mt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-orders-total, #8BBA00)").attr("d", ue(dt)), ue = en.svg.line().x((qt) => lt(qt.bucket) + st / 2).y((qt, ee) => ht(ee >= H && qt.forecasttotal || 0)), Mt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-forecast, #FF0000)").attr("d", ue(dt)), ue = en.svg.line().x((qt) => lt(qt.bucket) + st / 2).y((qt, ee) => ht(ee < H && qt.forecasttotal || 0)), Mt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-forecast-past, #FF7B00)").attr("d", ue(dt));
      const Se = en.svg.axis().scale(ht).orient("left").tickFormat(en.format("s"));
      Mt.append("g").attr("class", "y axis").call(Se);
      const oe = Math.ceil(
        dt.length / D * et * 10
      ), Kt = [];
      dt.forEach((qt, ee) => {
        ee % oe === 0 && Kt.push(qt.bucket);
      });
      const te = en.svg.axis().scale(lt).tickValues(Kt).orient("bottom");
      Mt.append("g").attr("class", "x axis").attr("transform", `translate(0,${J})`).call(te);
      const Be = Mt.append("g"), Ut = [
        [n("open orders"), "var(--frepple-color-orders-open, #2B95EC)", 1],
        [n("total orders"), "var(--frepple-color-orders-total, #8BBA00)", 0],
        [n("forecast total"), "var(--frepple-color-forecast, #FF0000)", 5],
        [n("past forecast"), "var(--frepple-color-forecast-past, #FF7B00)", 6]
      ];
      let ne = 0;
      Ut.forEach((qt) => {
        Be.append("rect").attr("x", D + 82).attr("width", 18).attr("height", 18).style("fill", qt[1]).attr("transform", `translate(0,${ne * 20 + 10})`), Be.append("text").attr("x", D + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(qt[0]).attr("transform", `translate(0,${ne * 20 + 10})`), ne += 1;
      });
    };
    return Yr(
      u,
      () => {
        ys(() => {
          nt();
        });
      },
      { deep: !0 }
    ), ni(() => {
      window.addEventListener("resize", _), ys(() => {
        nt();
      });
    }), jd(() => {
      window.removeEventListener("resize", _), b && clearTimeout(b);
    }), (U, Z) => (bt(), Et("div", d2, [
      B("div", p2, [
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
}, y2 = { class: "forecast-grid-container" }, _2 = {
  class: "pull-left",
  style: { "border-top-left-radius": "6px", "border-bottom-left-radius": "6px" }
}, v2 = {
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
}, k2 = {
  class: "table-sm table-hover",
  id: "fforecasttable"
}, x2 = {
  class: "thead-default",
  id: "fforecasttablehead"
}, C2 = { id: "row0" }, A2 = { id: "forecasttablebody" }, M2 = ["data-index", "data-measure", "value", "tabindex", "onInput", "onFocus"], T2 = {
  key: 1,
  class: "text-center text-nowrap"
}, R2 = {
  key: 0,
  class: "red"
}, O2 = { key: 1 }, P2 = ["href"], N2 = {
  key: 3,
  class: "fa fa-warning text-danger"
}, I2 = {
  __name: "ForecastTable",
  setup(e) {
    const { t: n } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Un(), l = window.grid.formatNumber, u = Ie(() => i.buckets), h = i.measures, m = n("Demand outlier"), b = Ie(() => {
      if (!u.value) return [];
      const H = i.getBucketIndexFromName(i.currentBucketName) || 0;
      return u.value.slice(H);
    }), _ = Ie(() => u.value ? (i.setPreselectedBucketIndexes(), i.preselectedBucketIndexes) : []), E = (H) => H ? new Date(H).toLocaleDateString() : "", M = (H, V) => {
      const dt = h[V];
      if (!dt) return;
      const lt = i.getBucketIndexFromName(H.bucket);
      let st, ht, Mt;
      if (dt.name.endsWith("1ago")) {
        const Ct = i.getBucket(lt, 1);
        if (Ct >= 0 && u.value[Ct]) {
          const It = i.getBaseMeasureName(dt.name);
          st = u.value[Ct][It], ht = Ct, Mt = u.value[Ct].outlier;
        }
      } else if (dt.name.endsWith("2ago")) {
        const Ct = i.getBucket(lt, 2);
        if (Ct >= 0 && u.value[Ct]) {
          const It = i.getBaseMeasureName(dt.name);
          st = u.value[Ct][It], ht = Ct, Mt = u.value[Ct].outlier;
        }
      } else if (dt.name.endsWith("3ago")) {
        const Ct = i.getBucket(lt, 3);
        if (Ct >= 0 && u.value[Ct]) {
          const It = i.getBaseMeasureName(dt.name);
          st = u.value[Ct][It], ht = Ct, Mt = u.value[Ct].outlier;
        }
      } else
        st = H[V], ht = lt, Mt = H.outlier;
      return { value: st, idx: ht, outlier: Mt };
    }, k = (H, V) => {
      const dt = i.getBucketIndexFromName(H);
      i.setEditFormValues(
        "startDate",
        u.value[dt].startdate.split(" ")[0]
      ), i.setEditFormValues(
        "endDate",
        u.value[dt].enddate.split(" ")[0]
      ), i.setEditFormValues("selectedMeasure", h[V]), i.setEditFormValues("mode", "set"), i.setEditFormValues("setTo", u.value[dt][V]), i.setPreselectedBucketIndexes();
    }, I = (H, V) => {
      if ($(H.bucket, V))
        return i.bucketChanges[i.getBucketIndexFromName(H.bucket)][V];
      const dt = M(
        H,
        V,
        b.value.indexOf(H)
      );
      return (dt == null ? void 0 : dt.value) ?? null;
    }, G = (H, V) => H == null ? "" : V.formatter === "currency" ? `${i.currency[0] || ""}${l(H, 0)}${i.currency[1] || ""}` : l(H), nt = (H) => H.includes("backlog"), U = (H, V) => M(
      H,
      V,
      b.value.indexOf(H)
    ).outlier === 1, Z = (H, V) => i.editForm.selectedMeasure ? _.value.indexOf(i.getBucketIndexFromName(H)) > -1 && V === i.editForm.selectedMeasure.name : !1, $ = (H, V) => {
      if (!i.editForm.selectedMeasure) return !1;
      const dt = i.getBucketIndexFromName(H).toString();
      return Object.keys(i.bucketChanges).includes(dt) && i.bucketChanges[dt][V] !== void 0;
    }, D = (H, V) => {
      var st;
      const dt = I(V, H);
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
      ].includes((st = h[H]) == null ? void 0 : st.name);
    }, J = (H, V) => {
      if (!u.value) return "#";
      const dt = encodeURIComponent(i.item.Name || "All items"), lt = encodeURIComponent(i.location.Name || "All locations"), st = encodeURIComponent(
        i.customer.Name || "Generic customer"
      );
      let ht = V.startdate.split("-"), Mt = V.enddate.split("-");
      return H.endsWith("1ago") ? (ht[0] = parseInt(ht[0]) - 1, Mt[0] = parseInt(Mt[0]) - 1) : H.endsWith("2ago") ? (ht[0] = parseInt(ht[0]) - 2, Mt[0] = parseInt(Mt[0]) - 2) : H.endsWith("3ago") && (ht[0] = parseInt(ht[0]) - 3, Mt[0] = parseInt(Mt[0]) - 3), ht = ht.join("-"), Mt = Mt.join("-"), `${window.url_prefix || ""}/forecast/demand/?noautofilter&item__name__ico=${dt}&location__name__ico=${lt}&customer__name__ico=${st}&due__gte=${ht}&due__lt=${Mt}`;
    }, F = Dl((H, V, dt) => {
      i.setEditFormValues("mode", "set"), i.setEditFormValues("setTo", dt), i.applyForecastChanges();
    }, 300), it = (H, V, dt) => {
      const lt = dt.target.value;
      F(H, V, lt);
    };
    Yr(
      () => JSON.stringify(i.bucketChanges),
      () => {
        ys(() => {
          document.querySelectorAll("input.ng-dirty").forEach((V) => {
            const dt = V.getAttribute("data-index"), lt = V.getAttribute("data-measure");
            dt && lt && i.bucketChanges[i.getBucketIndexFromName(
              b.value[dt].bucket
            )] && (V.value = i.bucketChanges[i.getBucketIndexFromName(
              b.value[dt].bucket
            )][lt] || V.value);
          });
        });
      }
    );
    const et = (H) => {
      var dt;
      const V = (dt = H.target.closest("a")) == null ? void 0 : dt.getAttribute("href");
      V && (window.location.href = V);
    };
    return (H, V) => {
      const dt = ri("tooltip");
      return bt(), Et("div", m2, [
        B("div", g2, [
          B("div", b2, [
            B("div", y2, [
              B("div", _2, [
                B("table", v2, [
                  V[1] || (V[1] = B("thead", { class: "thead-default" }, [
                    B("tr", null, [
                      B("th", { style: { "background-color": "var(--bs-card-cap-bg)", "border-top-left-radius": "6px" } }, "   ")
                    ])
                  ], -1)),
                  B("tbody", null, [
                    (bt(!0), Et(De, null, vn(q(i).tableRows, (lt) => (bt(), Et("tr", { key: lt }, [
                      q(h)[lt].mode_future !== "edit" ? (bt(), Et("td", w2, wt(q(h)[lt].label || lt), 1)) : (bt(), Et("td", E2, [
                        Oe(wt(q(h)[lt].label || lt) + " ", 1),
                        V[0] || (V[0] = B("input", {
                          style: { width: "0" },
                          class: "invisible"
                        }, null, -1))
                      ]))
                    ]))), 128))
                  ])
                ])
              ]),
              B("form", S2, [
                B("table", k2, [
                  B("thead", x2, [
                    B("tr", C2, [
                      (bt(!0), Et(De, null, vn(b.value, (lt, st) => An((bt(), Et("th", {
                        key: st,
                        class: "text-center text-nowrap",
                        style: { "background-color": "var(--bs-card-cap-bg)" }
                      }, [
                        Oe(wt(lt.bucket), 1)
                      ])), [
                        [
                          dt,
                          `${E(lt.startdate)} - ${E(lt.enddate)}`
                        ]
                      ])), 128))
                    ])
                  ]),
                  B("tbody", A2, [
                    (bt(!0), Et(De, null, vn(q(i).tableRows, (lt, st) => (bt(), Et("tr", { key: st }, [
                      (bt(!0), Et(De, null, vn(b.value, (ht, Mt) => (bt(), Et("td", { key: Mt }, [
                        M(ht, lt) !== void 0 ? (bt(), Et(De, { key: 0 }, [
                          q(h)[lt].mode_future === "edit" ? (bt(), Et(De, { key: 0 }, [
                            B("input", {
                              class: an([{
                                "edit-cell": Z(ht.bucket, lt),
                                "ng-dirty": $(ht.bucket, lt)
                              }, "smallpadding"]),
                              "data-index": Mt,
                              "data-measure": q(i).getBaseMeasureName(lt),
                              type: "number",
                              value: I(ht, lt),
                              tabindex: st,
                              onInput: (Ct) => it(ht, lt, Ct),
                              onFocus: (Ct) => k(ht.bucket, lt)
                            }, null, 42, M2),
                            V[2] || (V[2] = B("br", null, null, -1))
                          ], 64)) : (bt(), Et("div", T2, [
                            nt(lt) && I(ht, lt) > 0 ? (bt(), Et("span", R2, wt(G(
                              I(ht, lt),
                              q(h)[lt]
                            )), 1)) : (bt(), Et("span", O2, wt(G(
                              I(ht, lt),
                              q(h)[lt]
                            )), 1)),
                            D(lt, ht) ? (bt(), Et("a", {
                              key: 2,
                              href: J(lt, ht),
                              onClick: Il(et, ["prevent", "stop"])
                            }, [...V[3] || (V[3] = [
                              B("span", { class: "ps-1 fa fa-caret-right" }, null, -1)
                            ])], 8, P2)) : Xt("", !0),
                            U(ht, lt) ? An((bt(), Et("span", N2, null, 512)), [
                              [dt, q(m)]
                            ]) : Xt("", !0)
                          ]))
                        ], 64)) : (bt(), Et(De, { key: 1 }, [], 64))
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
}, D2 = { class: "col-12 col-lg-auto mb-3" }, F2 = { class: "col-12 col-lg-auto mb-3" }, $2 = {
  __name: "ForecastTab",
  setup(e) {
    return (n, i) => (bt(), Et("div", null, [
      Zn(h2),
      Zn(I2),
      B("div", L2, [
        B("div", D2, [
          Zn(zw)
        ]),
        B("div", F2, [
          Zn(l2)
        ])
      ])
    ]));
  }
}, U2 = {
  id: "commentsdata",
  class: "clear"
}, z2 = { class: "row" }, B2 = { class: "col" }, j2 = { style: { clear: "both" } }, q2 = ["value"], H2 = ["value"], V2 = ["value"], W2 = ["value"], Y2 = ["placeholder"], K2 = { key: 0 }, X2 = ["id"], G2 = { class: "text-capitalize" }, J2 = { class: "float_right" }, Q2 = {
  __name: "CommentsTab",
  setup(e) {
    const { t: n } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Un();
    function l() {
      return i.comments;
    }
    function u(b) {
      i.setCommentType(b);
    }
    const h = Dl(() => {
      i.updateCommentContent(i.newComment);
    }, 300), m = (b) => {
      const _ = b.split(" ");
      return _[0] = (_[0] === "itemlocation" ? n("item-location") : n(_[0])) + ":", _.join(" ");
    };
    return (b, _) => (bt(), Et("div", U2, [
      B("div", z2, [
        B("div", B2, [
          B("div", j2, [
            B("input", {
              type: "submit",
              role: "button",
              id: "commentitem",
              value: q(n)("new item comment"),
              onClick: _[0] || (_[0] = (E) => u("item")),
              "aria-disabled": "false",
              class: an([q(i).commentType === "item" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, q2),
            B("input", {
              type: "submit",
              role: "button",
              id: "commentitemlocation",
              value: q(n)("new item-location comment"),
              onClick: _[1] || (_[1] = (E) => u("itemlocation")),
              "aria-disabled": "false",
              class: an([
                q(i).commentType === "itemlocation" ? "active" : "inactive",
                "btn btn-primary text-capitalize me-1"
              ])
            }, null, 10, H2),
            B("input", {
              type: "submit",
              role: "button",
              id: "commentlocation",
              value: q(n)("new location comment"),
              onClick: _[2] || (_[2] = (E) => u("location")),
              "aria-disabled": "false",
              class: an([q(i).commentType === "location" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, V2),
            B("input", {
              type: "submit",
              role: "button",
              id: "commentcustomer",
              value: q(n)("new customer comment"),
              onClick: _[3] || (_[3] = (E) => u("customer")),
              "aria-disabled": "false",
              class: an([q(i).commentType === "customer" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, W2),
            An(B("textarea", {
              class: "form-control mt-2 mb-2",
              style: { resize: "vertical", width: "100%" },
              id: "newcomment",
              rows: "5",
              "onUpdate:modelValue": _[4] || (_[4] = (E) => q(i).newComment = E),
              onInput: _[5] || (_[5] = (...E) => q(h) && q(h)(...E)),
              placeholder: q(n)("Enter your comment here...")
            }, "          ", 40, Y2), [
              [qd, q(i).commentType],
              [v0, q(i).newComment]
            ]),
            _[7] || (_[7] = B("br", null, null, -1)),
            l().length > 0 ? (bt(), Et("div", K2, [
              (bt(!0), Et(De, null, vn(l(), (E, M) => (bt(), Et("div", {
                id: "pastcomments" + M,
                key: M
              }, [
                _[6] || (_[6] = B("hr", null, null, -1)),
                B("h3", G2, wt(E.user) + " - " + wt(m(E.type)), 1),
                B("span", J2, wt(q(B0)(E.lastmodified)) + " " + wt(q(j0)(E.lastmodified)), 1),
                B("pre", null, wt(E.comment), 1)
              ], 8, X2))), 128))
            ])) : Xt("", !0)
          ])
        ])
      ])
    ]));
  }
}, Z2 = { class: "row align-items-center" }, tE = { class: "col-auto" }, eE = { class: "form-inline" }, nE = ["disabled"], rE = ["disabled"], oE = { class: "col" }, iE = { key: 0 }, sE = { key: 1 }, aE = ["href"], lE = { key: 2 }, cE = ["href"], uE = { key: 3 }, fE = ["href"], dE = {
  id: "tabs",
  class: "col-auto form-inline"
}, pE = { class: "nav nav-tabs" }, hE = { class: "tab-content mt-3 mb-3" }, mE = {
  __name: "ForcastDetails",
  setup(e) {
    const { t: n } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Un(), l = Ie(() => window.database);
    function u() {
      i.hasChanges && i.saveForecastChanges();
    }
    function h() {
      i.hasChanges && i.undo();
    }
    return (m, b) => {
      const _ = ri("tooltip");
      return bt(), Et("div", null, [
        B("div", Z2, [
          B("div", tE, [
            B("div", eE, [
              An((bt(), Et("button", {
                id: "save",
                class: an(["btn btn-primary me-1 text-capitalize", q(i).hasChanges ? "btn-danger" : ""]),
                onClick: b[0] || (b[0] = (E) => u()),
                disabled: !q(i).hasChanges
              }, [
                Oe(wt(q(n)("save")), 1)
              ], 10, nE)), [
                [_, q(n)("Save changes")]
              ]),
              An((bt(), Et("button", {
                id: "undo",
                class: an(["btn btn-primary text-capitalize", q(i).hasChanges ? "btn-danger" : ""]),
                onClick: b[1] || (b[1] = (E) => h()),
                disabled: !q(i).hasChanges
              }, [
                Oe(wt(q(n)("Undo")), 1)
              ], 10, rE)), [
                [_, q(n)("Undo changes")]
              ])
            ])
          ]),
          B("div", oE, [
            (bt(!0), Et(De, null, vn(q(i).currentSequence, (E, M) => (bt(), Et("h1", {
              class: "d-inline",
              key: E
            }, [
              M > 0 ? (bt(), Et("span", iE, " - ")) : Xt("", !0),
              E === "I" ? (bt(), Et("span", sE, [
                Oe(wt(q(i).item.Name) + wt(q(i).item.Description ? " (" + q(i).item.Description + ")" : "") + " ", 1),
                B("a", {
                  href: "/" + l.value + "/detail/input/item/" + q(i).item.Name + "/",
                  "onclick.stop": ""
                }, [...b[5] || (b[5] = [
                  B("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, aE)
              ])) : Xt("", !0),
              E === "L" ? (bt(), Et("span", lE, [
                Oe(wt(q(i).location.Name) + wt(q(i).location.Description ? " (" + q(i).location.Description + ")" : "") + " ", 1),
                B("a", {
                  href: "/" + l.value + "/detail/input/location/" + q(i).location.Name + "/",
                  "onclick.stop": ""
                }, [...b[6] || (b[6] = [
                  B("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, cE)
              ])) : Xt("", !0),
              E === "C" ? (bt(), Et("span", uE, [
                Oe(wt(q(i).customer.Name) + wt(q(i).customer.Description ? " (" + q(i).customer.Description + ")" : "") + " ", 1),
                B("a", {
                  href: "/" + l.value + "/detail/input/customer/" + q(i).customer.Name + "/",
                  "onclick.stop": ""
                }, [...b[7] || (b[7] = [
                  B("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, fE)
              ])) : Xt("", !0)
            ]))), 128))
          ]),
          B("div", dE, [
            B("ul", pE, [
              B("li", {
                class: "nav-item",
                id: "attributestab",
                role: "presentation",
                onClick: b[2] || (b[2] = (E) => q(i).setShowTab("attributes"))
              }, [
                B("a", {
                  class: an([[
                    "text-capitalize",
                    { "nav-link": !0, active: q(i).showTab === "attributes" }
                  ], "text-capitalize nav-link"])
                }, [
                  B("span", null, wt(q(n)("attributes")), 1)
                ], 2)
              ]),
              B("li", {
                class: "nav-item",
                id: "forecasttab",
                role: "presentation",
                onClick: b[3] || (b[3] = (E) => q(i).setShowTab("forecast"))
              }, [
                B("a", {
                  class: an([[
                    "text-capitalize",
                    { "nav-link": !0, active: q(i).showTab === "forecast" }
                  ], "text-capitalize nav-link"])
                }, [
                  B("span", null, wt(q(n)("forecast")), 1)
                ], 2)
              ]),
              B("li", {
                class: "nav-item",
                id: "commentstab",
                role: "presentation",
                onClick: b[4] || (b[4] = (E) => q(i).setShowTab("comments"))
              }, [
                B("a", {
                  class: an([[
                    "text-capitalize",
                    { "nav-link": !0, active: q(i).showTab === "comments" }
                  ], "text-capitalize nav-link"])
                }, [
                  B("span", null, wt(q(n)("comments")), 1)
                ], 2)
              ])
            ])
          ])
        ]),
        B("div", hE, [
          q(i).showTab === "attributes" ? (bt(), Dn(fw, { key: 0 })) : Xt("", !0),
          q(i).showTab === "forecast" ? (bt(), Dn($2, { key: 1 })) : Xt("", !0),
          q(i).showTab === "comments" ? (bt(), Dn(Q2, { key: 2 })) : Xt("", !0)
        ])
      ]);
    };
  }
}, gE = { class: "modal-dialog modal-dialog-centered" }, bE = { class: "modal-content" }, yE = { class: "modal-header bg-danger" }, _E = { class: "modal-title" }, vE = {
  class: "modal-body",
  style: { "max-height": "350px", overflow: "auto" }
}, wE = {
  key: 0,
  class: "mb-3"
}, EE = { class: "mb-0" }, SE = {
  key: 1,
  class: "mt-3"
}, kE = { class: "modal-footer" }, xE = {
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
    const i = e, l = n, u = Ie({
      get: () => i.modelValue,
      set: (b) => l("update:modelValue", b)
    }), h = () => {
      u.value = !1, l("close");
    }, m = (b) => {
      b.target === b.currentTarget && h();
    };
    return (b, _) => (bt(), Et("div", null, [
      u.value ? (bt(), Et("div", {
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
              B("h5", _E, wt(e.title), 1),
              B("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                onClick: h
              })
            ]),
            B("div", vE, [
              e.message ? (bt(), Et("div", wE, [
                B("p", EE, wt(e.message), 1)
              ])) : Xt("", !0),
              e.details ? (bt(), Et("div", SE, wt(e.details), 1)) : Xt("", !0),
              ln(b.$slots, "content")
            ]),
            B("div", kE, [
              ln(b.$slots, "actions", {}, () => [
                B("button", {
                  type: "button",
                  class: "btn btn-primary",
                  onClick: h
                }, " Close ")
              ])
            ])
          ])
        ])
      ])) : Xt("", !0),
      u.value ? (bt(), Et("div", xE)) : Xt("", !0)
    ]));
  }
}, AE = { class: "row mb-3" }, ME = { class: "row mb-3" }, TE = {
  __name: "App",
  setup(e) {
    const { t: n } = Mn(), i = Un(), l = Ie({
      get: () => !!i.error && i.error.showError,
      set: (u) => {
        u || (i.error = {
          showError: !1,
          message: "",
          details: "",
          type: "error",
          title: ""
        });
      }
    });
    return (u, h) => {
      var m, b, _, E, M;
      return bt(), Et("main", null, [
        B("div", null, [
          B("div", AE, [
            Zn(J3)
          ]),
          B("div", ME, [
            Zn(mE)
          ]),
          Zn(CE, {
            modelValue: l.value,
            "onUpdate:modelValue": h[0] || (h[0] = (k) => l.value = k),
            title: ((m = q(i).error) == null ? void 0 : m.title) || q(n)("Error"),
            message: ((b = q(i).error) == null ? void 0 : b.message) || "",
            details: ((_ = q(i).error) == null ? void 0 : _.details) || "",
            type: ((E = q(i).error) == null ? void 0 : E.type) || "error",
            "show-details": !!((M = q(i).error) != null && M.details)
          }, null, 8, ["modelValue", "title", "message", "details", "type", "show-details"])
        ])
      ]);
    };
  }
}, RE = { show: 500, hide: 100 };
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
  return n.delay !== void 0 ? n.delay : { ...RE };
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
function OE(e, n) {
  const i = gh(n), l = bh(e, i);
  l && e.setAttribute("data-bs-title", l);
  const u = e.getAttribute("data-bs-html");
  return window.bootstrap.Tooltip.getOrCreateInstance(e, {
    container: "body",
    trigger: i.trigger ?? "hover",
    placement: i.placement ?? e.getAttribute("data-bs-placement") ?? "top",
    delay: yh(e, i),
    html: i.html ?? u === "true"
  });
}
function PE(e) {
  return e == null || e === !1 ? !1 : typeof e == "string" ? e !== "" : e.title !== null && e.title !== void 0 && e.title !== "";
}
function NE(e) {
  return vh(e).some(
    (n) => n.classList.contains("show") || n.getAttribute("aria-expanded") === "true"
  );
}
function Dd(e, n) {
  var l;
  const i = window.bootstrap.Tooltip.getInstance(e);
  if (i && i.dispose(), e.removeAttribute("data-bs-original-title"), !PE(n)) {
    e._vTooltipSig = null;
    return;
  }
  OE(e, n), NE(e) && ((l = window.bootstrap.Tooltip.getInstance(e)) == null || l.disable()), e._vTooltipSig = _h(e, n);
}
function vh(e) {
  var n;
  return (n = e.matches) != null && n.call(e, '[data-bs-toggle="dropdown"]') ? [e] : [...e.querySelectorAll('[data-bs-toggle="dropdown"]')];
}
function Fd(e) {
  const n = vh(e);
  if (!n.length)
    return null;
  const i = () => {
    const u = window.bootstrap.Tooltip.getInstance(e);
    u && (u.hide(), u.disable());
  }, l = () => {
    var u;
    (u = window.bootstrap.Tooltip.getInstance(e)) == null || u.enable();
  };
  return n.forEach((u) => {
    u.addEventListener("show.bs.dropdown", i), u.addEventListener("hide.bs.dropdown", l);
  }), () => {
    n.forEach((u) => {
      u.removeEventListener("show.bs.dropdown", i), u.removeEventListener("hide.bs.dropdown", l);
    });
  };
}
function cl(e) {
  typeof e._vTooltipDropdownCleanup == "function" && (e._vTooltipDropdownCleanup(), e._vTooltipDropdownCleanup = null);
}
const IE = {
  mounted(e, n) {
    window.bootstrap && (Dd(e, n.value), cl(e), e._vTooltipDropdownCleanup = Fd(e));
  },
  updated(e, n) {
    window.bootstrap && (_h(e, n.value) !== e._vTooltipSig && Dd(e, n.value), cl(e), e._vTooltipDropdownCleanup = Fd(e));
  },
  unmounted(e) {
    if (cl(e), !window.bootstrap) return;
    const n = window.bootstrap.Tooltip.getInstance(e);
    n && n.dispose(), e._vTooltipSig = null;
  }
}, LE = { style: { "text-align": "center" } }, ul = 150, DE = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const n = He(null);
    function i() {
      return typeof window > "u" ? 345 : Math.max(ul, Math.min(345, window.innerHeight - 340));
    }
    function l() {
      return typeof window > "u" ? 1 / 0 : Math.max(ul, window.innerHeight - 150);
    }
    const u = He(i());
    let h = !1, m = 0, b = 0;
    function _(I) {
      h = !0, m = I.clientY, b = u.value;
      try {
        I.target.setPointerCapture(I.pointerId);
      } catch {
      }
      I.preventDefault();
    }
    function E(I) {
      if (!h) return;
      const G = b + (I.clientY - m);
      u.value = Math.max(ul, Math.min(l(), G));
    }
    function M() {
      h = !1;
    }
    function k() {
      u.value > l() && (u.value = l());
    }
    return ni(() => {
      window.addEventListener("pointermove", E), window.addEventListener("pointerup", M), window.addEventListener("resize", k);
    }), Nl(() => {
      window.removeEventListener("pointermove", E), window.removeEventListener("pointerup", M), window.removeEventListener("resize", k);
    }), (I, G) => (bt(), Dn(q(k0), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "help-url": "user-interface/plan-analysis/supply-path-where-used.html"
    }, {
      "before-table": hn(() => [
        B("div", {
          ref_key: "graphHost",
          ref: n,
          "data-d3-path": "",
          id: "svggraph",
          style: Xo({
            clear: "both",
            height: u.value + "px",
            overflow: "hidden"
          })
        }, null, 4),
        B("div", LE, [
          B("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: _
          }, null, 32)
        ]),
        G[0] || (G[0] = B("div", {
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
function Ql() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function $E(e, n, i) {
  const l = Ql();
  let u = 0, h = 0;
  if (e && (u = e.clientWidth || 0, h = e.clientHeight || 0), (!u || !h) && l)
    try {
      !u && n && (u = l(n).width() || 0), !h && i && (h = l(i).height() || 0);
    } catch {
    }
  return { width: u, height: h };
}
function UE(e, n) {
  if (e && typeof e.querySelector == "function") {
    const l = e.querySelector(n);
    if (l && l.clientWidth) return l.clientWidth;
    if (e.clientWidth) return e.clientWidth;
  }
  const i = Ql();
  if (i)
    try {
      const l = i(n).width();
      if (l) return l;
    } catch {
    }
  return 0;
}
function zE({ hostEl: e, singleEl: n, single: i }) {
  if (i) return n ? [n] : [];
  const l = Ql(), u = e || (typeof document < "u" ? document : null);
  if (l && u)
    try {
      if (u === document) return l("#grid").find(".graph").toArray();
      const h = l(u).find(".graph").toArray();
      if (h.length) return h;
    } catch {
    }
  return u && typeof u.querySelectorAll == "function" ? Array.from(u.querySelectorAll(".graph")) : [];
}
function wh(e) {
  const n = e || (typeof document < "u" ? document : null);
  if (!(!n || typeof n.querySelectorAll != "function"))
    try {
      n.querySelectorAll("svg").forEach((i) => i.remove());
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
    function n({
      prefix: E = "",
      d3: M = null
    } = {}) {
      let k = [], I = [], G = {}, nt = {}, U = {}, Z = {}, $ = 0, D = 0, J = 150, F = null, it = null, et = null, H = null, V = null, dt = null, lt = null, st = null, ht = { translate: [0, 0], scale: 1 }, Mt = null, Ct = null, It = null, Dt = null, ue = !1;
      const Se = {}, oe = {}, Kt = {};
      let te = null;
      function Be() {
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
      const Ut = () => {
        var Y, mt;
        if (te) {
          if ((Y = te.matches) != null && Y.call(te, "#svggraph,[data-d3-single]")) return te;
          const tt = (mt = te.querySelector) == null ? void 0 : mt.call(te, "#svggraph,[data-d3-path]");
          return tt || te;
        }
        return typeof document < "u" ? document.getElementById("svggraph") : null;
      };
      function ne(Y) {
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
      function qt(Y) {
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
      function ee(Y) {
        if (Y === void 0 || Y === "") return "";
        let mt = "";
        for (const tt in Y) {
          const j = Array.isArray(Y[tt]) ? Y[tt][0] : Y[tt];
          mt += _s(j) + `<a href="${E}/detail/input/resource/` + window.admin_escape(String(j)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
        }
        return mt;
      }
      function Ee(Y) {
        return Y.type === "resource" ? "resource" : Y.type === "buffer" ? "buffer" : "operation";
      }
      function Qt() {
        return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
      }
      function Zt(Y) {
        const mt = Y == null ? void 0 : Y.querySelector('td[aria-describedby="grid_operation"]');
        return ((mt == null ? void 0 : mt.textContent) || "").trim();
      }
      function Yt() {
        const Y = typeof window < "u" ? window.jQuery : null;
        if (!Y) return { jq: null, grid: null, ids: [] };
        const mt = Y("#grid");
        if (!mt.length) return { jq: Y, grid: null, ids: [] };
        try {
          return { jq: Y, grid: mt, ids: mt.jqGrid("getDataIDs") || [] };
        } catch {
          return { jq: Y, grid: null, ids: [] };
        }
      }
      function ye() {
        const Y = typeof window < "u" ? window.jQuery : null;
        Y && Y("#grid").find(".table-success").removeClass("table-success");
      }
      function $t(Y) {
        const { jq: mt, grid: tt, ids: j } = Yt();
        if (!mt || !tt) return;
        let xt = null;
        for (const un of j) {
          const pe = tt.find("#" + mt.escapeSelector(String(un))), rn = Zt(pe[0]);
          rn && Y.indexOf(rn) >= 0 && (pe.addClass("table-success"), xt || (xt = pe));
        }
        if (!xt) return;
        const Ft = xt.closest(".ui-jqgrid-bdiv");
        if (!Ft.length) return;
        const Bt = xt[0].offsetTop, le = Ft.scrollTop(), ae = Ft.height(), Ye = xt.outerHeight();
        (Bt < le || Bt + Ye > le + ae) && Ft.stop().animate({ scrollTop: Bt - ae / 2 + Ye / 2 }, 200);
      }
      function _e(Y) {
        const mt = Qt();
        mt && (mt.textContent = Y.tooltip ? Y.tooltip.join(`
`) : Y.name, mt.style.display = "block"), $t(Y.operationNames || [Y.name]);
      }
      function cn() {
        const Y = Qt(), mt = typeof window < "u" ? window.jQuery : null, tt = M.event;
        if (!Y || !mt || !tt) return;
        const j = mt(Y).outerWidth(), xt = mt(Y).outerHeight();
        let Ft = tt.clientX + 10, Bt = tt.clientY - 32;
        Ft + j > window.innerWidth && (Ft = tt.clientX - j - 10), Bt + xt > window.innerHeight && (Bt = tt.clientY - xt - 8), Bt < 0 && (Bt = tt.clientY + 16), Y.style.left = Ft + "px", Y.style.top = Bt + "px";
      }
      function $e() {
        const Y = Qt();
        Y && (Y.style.display = "none"), ye();
      }
      function Ge(Y) {
        if (!F || !lt) return;
        const mt = F.attr("viewBox");
        if (!mt) return;
        const [tt, j, xt, Ft] = mt.split(/[\s,]+/).map(Number), Bt = ht.scale || 1, [le, ae] = ht.translate || [0, 0], Ye = Y.x * Bt + le, un = Y.y * Bt + ae, pe = 60;
        if (Ye > tt + pe && Ye < tt + xt - pe && un > j + pe && un < j + Ft - pe)
          return;
        const rn = tt + xt / 2 - Y.x * Bt, Qe = j + Ft / 2 - Y.y * Bt;
        lt.translate([rn, Qe]), ht = { translate: [rn, Qe], scale: Bt };
        const pr = "translate(" + rn + "," + Qe + ") scale(" + Bt + ")";
        for (const Mr of [it, st])
          Mr && Mr.transition().duration(300).attr("transform", pr);
      }
      function Je(Y, mt) {
        et && et.each(function(tt) {
          if (!tt || !(tt.id === Y.id || tt.operationNames && tt.operationNames.indexOf(mt) >= 0)) return;
          const xt = M.select(this);
          this.style.setProperty(
            "--node-translate",
            xt.attr("transform") || "translate(0,0)"
          ), xt.classed("path-node-highlight", !0);
        });
      }
      function Me() {
        et && M.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
      }
      function P(Y) {
        const mt = Zt(Y);
        if (!mt || !(mt in G)) return;
        const tt = k[G[mt]];
        tt && (Ge(tt), Je(tt, mt));
      }
      function z(Y) {
        const mt = Y.currentTarget;
        It && clearTimeout(It), Dt = mt, It = setTimeout(() => {
          It = null, Dt === mt && P(mt);
        }, 1e3);
      }
      function ct() {
        It && (clearTimeout(It), It = null), Dt = null, Me();
      }
      function Ot() {
        const Y = typeof window < "u" ? window.jQuery : null;
        !Y || ue || (Y(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", z), Y(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", ct), ue = !0);
      }
      function Ht() {
        const Y = typeof window < "u" ? window.jQuery : null;
        !Y || !ue || (Y(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), Y(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), ue = !1);
      }
      function zt() {
        const Y = Ut();
        if (!Y) return null;
        const mt = typeof getComputedStyle == "function" ? getComputedStyle(Y) : null, tt = mt ? (parseFloat(mt.paddingLeft) || 0) + (parseFloat(mt.paddingRight) || 0) : 0, j = mt ? (parseFloat(mt.paddingTop) || 0) + (parseFloat(mt.paddingBottom) || 0) : 0;
        return {
          el: Y,
          width: Math.max(200, (Y.clientWidth || 800) - tt),
          height: Math.max(150, (Y.clientHeight || 400) - j)
        };
      }
      function re(Y) {
        let mt = Y.halfW || 52, tt = Y.halfH || 14;
        return (Y.type === "routing" || Y.type === "alternate" || Y.type === "split") && Y.numsuboperations > 0 && (Y.type === "alternate" || Y.type === "split" ? tt = 13 * (2 + Y.numsuboperations) : tt = 13 * 1.4), [mt, tt];
      }
      function de() {
        if (!F) return;
        const Y = zt();
        if (!Y) return;
        let mt = 1 / 0, tt = -1 / 0, j = 1 / 0, xt = -1 / 0;
        for (const pe of k) {
          if (!Kt[pe.id]) continue;
          const [rn, Qe] = re(pe);
          pe.x - rn < mt && (mt = pe.x - rn), pe.x + rn > tt && (tt = pe.x + rn), pe.y - Qe < j && (j = pe.y - Qe), pe.y + Qe > xt && (xt = pe.y + Qe);
        }
        if (!isFinite(mt) || !isFinite(j)) return;
        j -= 50;
        const Ft = 40;
        let Bt = mt - Ft, le = j - Ft, ae = tt - mt + 2 * Ft, Ye = xt - j + 2 * Ft;
        const un = Y.width / Y.height;
        if (ae / Ye < un) {
          const pe = Ye * un;
          Bt -= (pe - ae) / 2, ae = pe;
        } else {
          const pe = ae / un;
          le -= (pe - Ye) / 2, Ye = pe;
        }
        F.attr("width", Y.width).attr("height", Y.height).attr("viewBox", Bt + " " + le + " " + ae + " " + Ye), Y.el.scrollTop = 0, Y.el.scrollLeft = 0;
      }
      function ut() {
        if (!F) return;
        const Y = zt();
        Y && (F.attr("width", Y.width), de());
      }
      function kt() {
        if (Ct && (clearTimeout(Ct), Ct = null), !!Mt) {
          try {
            Mt.disconnect();
          } catch {
          }
          Mt = null;
        }
      }
      function ke() {
        kt();
        const Y = Ut();
        !Y || typeof ResizeObserver > "u" || (Mt = new ResizeObserver(() => {
          Ct && clearTimeout(Ct), Ct = setTimeout(() => {
            Ct = null, ut();
          }, 120);
        }), Mt.observe(Y));
      }
      function Gt(Y, mt) {
        const tt = {}, j = [Y];
        for (tt[Y] = !0; j.length; ) {
          const xt = j.pop();
          for (const Ft of I) {
            const Bt = Ft.source.id, le = Ft.target.id;
            let ae = -1;
            mt ? le === xt && (ae = Bt) : Bt === xt && (ae = le), ae >= 0 && !tt[ae] && (tt[ae] = !0, j.push(ae));
          }
        }
        return tt;
      }
      function En(Y) {
        const mt = {};
        for (const tt of k) tt.level === Y && (mt[tt.id] = !0);
        return mt;
      }
      function Sn(Y, mt) {
        let tt = !0;
        for (; tt; ) {
          tt = !1;
          for (const j of k) {
            if (!Y[j.id] || j.parent < 0) continue;
            const xt = k[j.parent];
            if (!(!xt || xt.type !== "routing")) {
              Y[xt.id] || (Y[xt.id] = !0, tt = !0);
              for (const Ft of k)
                if (Ft.parent === xt.id) {
                  Y[Ft.id] || (Y[Ft.id] = !0, tt = !0);
                  const Bt = Gt(Ft.id, mt);
                  for (const le in Bt)
                    Y[le] || (Y[le] = !0, tt = !0);
                }
            }
          }
        }
        return Y;
      }
      function Wn(Y, mt) {
        let tt = !0;
        for (; tt; ) {
          tt = !1;
          for (const j of k) {
            if (!Y[j.id] || j.parent < 0) continue;
            const xt = k[j.parent];
            if (!xt || xt.type !== "routing") continue;
            const Ft = Gt(j.id, !0);
            for (const Bt in Ft) {
              const le = k[parseInt(Bt)];
              le && le.type === "buffer" && !mt[Bt] && !Y[Bt] && (Y[Bt] = !0, tt = !0);
            }
          }
        }
        return Y;
      }
      function to(Y, mt) {
        let tt = !0;
        for (; tt; ) {
          tt = !1;
          for (const j of k) {
            if (!Y[j.id] || !ne(j)) continue;
            const xt = Gt(j.id, !0);
            for (const Ft in xt)
              !mt[Ft] && !Y[Ft] && (Y[Ft] = !0, tt = !0);
          }
        }
        return Y;
      }
      function Cr(Y, mt) {
        for (const tt of k) {
          if (tt.type !== "resource" || mt && mt[tt.id]) continue;
          let j = !0, xt = !1;
          for (const Ft of I)
            if (Ft.type === "load" && Ft.target.id === tt.id && (xt = !0, !Y[Ft.source.id])) {
              j = !1;
              break;
            }
          xt && j && (Y[tt.id] = !0);
        }
        return Y;
      }
      function eo(Y, mt) {
        let tt = !0;
        for (; tt; ) {
          tt = !1;
          for (const j of k) {
            if (Y[j.id] || mt && mt[j.id] || !ne(j)) continue;
            let xt = !1, Ft = !0;
            for (const Bt of I) {
              if (Bt.type !== "flow") continue;
              let le = null;
              if (Bt.source.id === j.id && Bt.target.type === "buffer" ? le = Bt.target : Bt.target.id === j.id && Bt.source.type === "buffer" && (le = Bt.source), !!le && (xt = !0, !Y[le.id])) {
                Ft = !1;
                break;
              }
            }
            xt && Ft && (Y[j.id] = !0, tt = !0);
          }
        }
        return Y;
      }
      function ai(Y, mt) {
        for (const tt of k) {
          if (tt.type !== "buffer" || mt[tt.id]) continue;
          let j = !1, xt = !0;
          for (const Ft of I)
            if (Ft.type === "flow" && Ft.target.id === tt.id && ne(Ft.source) && (j = !0, !Y[Ft.source.id])) {
              xt = !1;
              break;
            }
          j && xt && (Y[tt.id] = !0);
        }
        return Y;
      }
      function Yn() {
        for (const j of k) Kt[j.id] = !0;
        const Y = {};
        let mt = null, tt = null;
        for (const j in Se)
          Se[j] && (mt === null || parseFloat(j) < mt) && (mt = parseFloat(j));
        for (const j in oe)
          oe[j] && (tt === null || parseFloat(j) > tt) && (tt = parseFloat(j));
        if (mt !== null) {
          let j = {};
          const xt = En(mt);
          for (const Ft in xt) Y[Ft] = !0;
          for (const Ft in xt) {
            const Bt = Gt(parseInt(Ft), !0);
            for (const le in Bt)
              xt[le] || (j[le] = !0);
          }
          j = Sn(j, !0), j = ai(
            j,
            Y
          ), j = eo(
            j,
            Y
          ), j = Cr(
            j,
            Y
          );
          for (const Ft in j)
            Y[Ft] || (Kt[Ft] = !1);
        }
        if (tt !== null) {
          let j = {};
          const xt = En(tt), Ft = {};
          for (const Bt in xt) {
            Y[Bt] = !0;
            const le = Gt(parseInt(Bt), !0);
            for (const ae in le) Ft[ae] = !0;
          }
          for (const Bt in xt) {
            const le = Gt(parseInt(Bt), !1);
            for (const ae in le)
              xt[ae] || (j[ae] = !0);
          }
          j = Sn(
            j,
            !1
          ), j = to(
            j,
            Ft
          ), j = Wn(
            j,
            Ft
          ), j = ai(
            j,
            Y
          ), j = eo(
            j,
            Y
          ), j = Cr(
            j,
            Y
          );
          for (const Bt in j)
            Y[Bt] || (Kt[Bt] = !1);
        }
        et && et.style("display", (j) => Kt[j.id] ? null : "none"), H && H.style(
          "display",
          (j) => Kt[j.source.id] && Kt[j.target.id] ? null : "none"
        ), V && (V.style("display", (j) => {
          for (const xt in Se)
            if (Se[xt] && j.level > parseFloat(xt))
              return "none";
          for (const xt in oe)
            if (oe[xt] && j.level < parseFloat(xt))
              return "none";
          return null;
        }), V.selectAll("line.level-upstream-vertical").style(
          "display",
          (j) => j.show_upstream && !Se[j.level] ? null : "none"
        ), V.selectAll("line.level-downstream-vertical").style(
          "display",
          (j) => j.show_downstream && !oe[j.level] ? null : "none"
        )), Rt();
      }
      function Bs(Y, mt) {
        const tt = mt === "upstream" ? Se : oe;
        if (tt[Y]) delete tt[Y];
        else {
          for (const j in tt) tt[j] && delete tt[j];
          tt[Y] = !0;
        }
        Yn();
      }
      function zn(Y, mt) {
        M.event.stopPropagation(), Bs(Y.level, mt);
      }
      function Mo(Y) {
        if (Y.parent >= 0 && Y.suboperindex >= 0) {
          const mt = k[Y.parent], tt = mt && mt.halfW ? 2 * mt.halfW : 105, j = mt && mt.numsuboperations > 0 ? mt.numsuboperations : 1, xt = 8, Ft = 4, Bt = (tt - 2 * xt) / j;
          Y._subopW = Bt - 2 * Ft;
        }
        return "translate(" + Y.x + " " + Y.y + ")";
      }
      function To(Y) {
        const mt = 2 * Y.alpha / 10;
        et.attr("transform", (tt) => {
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
                tt.x = k[tt.parent].x, tt.y = k[tt.parent].y + (tt.suboperindex + k[tt.parent].numsuboperations + 1) * 30 - 5;
              else {
                const j = k[tt.parent], xt = j && j.halfW ? 2 * j.halfW : 105, Ft = xt / 2, Bt = 8;
                tt.y = k[tt.parent].y, tt.x = k[tt.parent].x - Ft + Bt + (tt.suboperindex - 0.5) * (xt - 2 * Bt) / k[tt.parent].numsuboperations;
              }
            else
              tt.x = J * (0.5 + D - tt.level), tt.type !== "buffer" && (tt.y += (1e3 - tt.y) * mt);
          else tt.parent < 0 && (tt.type !== "resource" && (tt.x = J * (0.5 + D - tt.level)), tt.y += (1e3 - tt.y) * mt);
          return Mo(tt);
        }), js();
      }
      function js() {
        H && H.attr("d", function(Y) {
          const mt = Y.source, tt = Y.target, j = (mt.x + tt.x) / 2;
          return `M${mt.x},${mt.y} C${j},${mt.y} ${j},${tt.y} ${tt.x},${tt.y}`;
        });
      }
      function Rt() {
        if (!V) return;
        let Y = 1 / 0;
        for (const tt of k) {
          let j = tt.y;
          tt.type === "resource" ? j = tt.y - (tt.halfH || 14) : (tt.type === "routing" || tt.type === "alternate" || tt.type === "split") && tt.numsuboperations && (j = tt.type === "routing" ? tt.y - 40 : tt.y - 13), j < Y && (Y = j);
        }
        isFinite(Y) || (Y = 60);
        const mt = Y - 40;
        V.attr(
          "transform",
          (tt) => "translate(" + tt.x + " " + mt + ")"
        );
      }
      function Ar(Y) {
        const mt = M, tt = Ut();
        if (!mt || !tt) return;
        k = [], I = [], G = {}, nt = {}, U = {}, Z = {}, $ = 0, D = 0;
        for (const _t in Se) delete Se[_t];
        for (const _t in oe) delete oe[_t];
        const j = Y && Y.rows || [];
        let xt = -1;
        const Ft = {};
        for (const _t of j) {
          const ie = _t.operation || _t.item || _t.id;
          if (!ie || ie in G && _t.type !== "purchase") continue;
          const Ce = parseInt(_t.realdepth) || 0;
          Z[Ce] = !0, Ce < $ && ($ = Ce), Ce > D && (D = Ce);
          let Ze = -1;
          _t.parentoper != null && _t.parentoper in G && (Ze = G[_t.parentoper]);
          let fn = "operation";
          (_t.alternate === "true" || _t.alternate === !0) && (fn = "operation_alternate"), ["alternate", "routing", "split"].includes(_t.type) ? fn = _t.type : _t.type === "purchase" ? fn = "itemsupplier" : _t.type === "distribution" && (fn = _t.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
          const Tr = _t.numsuboperations != null ? Math.abs(parseInt(_t.numsuboperations)) : 0;
          let ve = -1;
          if (fn === "itemsupplier" && Array.isArray(_t.buffers)) {
            const he = _t.buffers.map((Te) => Te[0]).sort().join("|");
            he && he in Ft && (ve = Ft[he]);
          }
          if (ve < 0)
            xt += 1, ve = k.push({
              id: xt,
              level: Ce,
              name: ie,
              operationNames: [ie],
              item: _t.item || ie,
              tooltip: _t.type === "purchase" ? [
                ie.replace(" from ", ` from:
`) + " (" + (_t.priority || 1) + ")"
              ] : [ie],
              weight: 1,
              type: fn,
              parent: Ze,
              suboperindex: _t.suboperation != null ? parseInt(_t.suboperation) : 0,
              numsuboperations: Tr,
              halfW: 52,
              halfH: 13,
              y: 1e3 + xt,
              charge: Ze > -1 ? 0 : -200
            }) - 1;
          else if (fn === "itemsupplier") {
            const he = ie.split(" from "), Te = (he.length > 1 ? he[1] : ie) + " (" + (_t.priority || 1) + ")", je = k[ve];
            je.tooltip.indexOf(Te) < 0 && je.tooltip.push(Te), je.operationNames.indexOf(ie) < 0 && je.operationNames.push(ie);
          }
          if (G[ie] = k[ve].id, Array.isArray(_t.blockedby))
            for (const he of _t.blockedby)
              he && he[0] in G && I.push({
                source: k[G[he[0]]],
                target: k[ve],
                type: "depends"
              });
          if (Array.isArray(_t.blocking))
            for (const he of _t.blocking)
              he && he[0] in G && I.push({
                source: k[ve],
                target: k[G[he[0]]],
                type: "depends"
              });
          if (Array.isArray(_t.resources))
            for (const he of _t.resources) {
              const Te = he && he[0];
              Te && (Te in nt || (xt += 1, nt[Te] = k.push({
                id: xt,
                level: Ce,
                name: Te,
                weight: 1,
                type: "resource",
                parent: -1,
                suboperindex: 0,
                numsuboperations: 0,
                halfW: 34,
                halfH: 14,
                y: 900 + xt,
                charge: -200
              }) - 1), I.push({
                source: k[ve],
                target: k[nt[Te]],
                type: "load"
              }));
            }
          if (Array.isArray(_t.buffers))
            for (const he of _t.buffers) {
              const Te = he && he[0];
              if (!Te) continue;
              const je = he[1] > 0, Rr = he[2] === "infinite", Kn = je ? Ce - 0.5 : Ce + 0.5;
              if (Kn < $ && ($ = Kn), Kn > D && (D = Kn), Te in U) {
                const no = k[U[Te]];
                no.level < Kn && (no.level = Kn), Rr && (no.infinite = !0), je ? I.push({
                  source: k[ve],
                  target: k[U[Te]],
                  type: "flow"
                }) : I.push({
                  source: k[U[Te]],
                  target: k[ve],
                  type: "flow"
                });
              } else
                xt += 1, U[Te] = k.push({
                  id: xt,
                  level: Kn,
                  name: Te,
                  weight: 1,
                  type: "buffer",
                  infinite: Rr,
                  parent: -1,
                  suboperindex: 0,
                  numsuboperations: 0,
                  halfW: 30,
                  halfH: 10,
                  y: 1050,
                  charge: -200
                }) - 1, je ? I.push({
                  source: k[ve],
                  target: k[U[Te]],
                  type: "flow"
                }) : I.push({
                  source: k[U[Te]],
                  target: k[ve],
                  type: "flow"
                });
            }
        }
        if (!k.length) return;
        let Bt = !0, le = 50;
        for (; Bt && le-- > 0; ) {
          Bt = !1;
          for (const _t of I) {
            if (_t.type !== "flow" && _t.type !== "depends") continue;
            const ie = _t.source, Ce = _t.target;
            if (_t.type === "depends" && ie.parent >= 0 && ie.parent === Ce.parent)
              continue;
            let Ze = ie.level;
            ie.parent >= 0 && k[ie.parent] && (Ze = Math.max(Ze, k[ie.parent].level));
            let fn = Ce.level;
            if (Ce.parent >= 0 && k[Ce.parent] && (fn = Math.max(fn, k[Ce.parent].level)), Ze > fn) continue;
            const Tr = ie.type === "buffer" || Ce.type === "buffer" ? 0.5 : 1, ve = fn + Tr;
            let he = ie;
            ie.parent >= 0 && k[ie.parent] && (he = k[ie.parent]), he.level < ve && (he.level = ve, ve > D && (D = ve), Bt = !0);
          }
        }
        const ae = {};
        for (const _t of k) ae[_t.level] = !0;
        const Ye = Object.keys(ae).map(parseFloat).sort((_t, ie) => _t - ie), un = {};
        for (let _t = 0; _t < Ye.length; _t++)
          un[Ye[_t]] = _t * 0.5;
        for (const _t of k) _t.level = un[_t.level];
        const pe = {};
        for (const _t in Z) {
          const ie = parseFloat(_t);
          un[ie] !== void 0 && (pe[un[ie]] = !0);
        }
        Z = pe, $ = Ye.length > 0 ? 0 : $, D = Ye.length > 0 ? (Ye.length - 1) * 0.5 : D, tt.innerHTML = "", Be();
        const rn = zt(), Qe = rn ? rn.width : tt.clientWidth || 800, pr = 2e3;
        J = Qe / (D - $ + 1), J < 500 && (J = 500);
        for (const _t of k) _t.x = J * (0.5 + D - _t.level);
        dt = mt.layout.force().charge((_t) => _t.charge || -200).linkDistance(70).size([Qe, pr]).nodes(k).links(I).start(), F = mt.select(tt).append("svg").attr("width", Qe).attr("height", pr).attr("preserveAspectRatio", "xMinYMin meet"), it = F.append("g");
        const Mr = F.append("defs"), Ro = (_t, ie) => {
          Mr.append("marker").attr("id", _t).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", ie);
        };
        Ro("path-arrow", "#475569"), Ro("path-arrow-load", "#94a3b8"), H = it.selectAll("path.graphlink").data(I).enter().append("path").attr("class", (_t) => "graphlink " + _t.type).attr("fill", "none").attr(
          "stroke",
          (_t) => _t.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
        ).attr("stroke-width", (_t) => _t.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (_t) => _t.type === "load" ? "5,4" : null).attr(
          "marker-end",
          (_t) => _t.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
        ), et = it.selectAll("g.path-node").data(k).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(_t) {
          mt.event && mt.event.defaultPrevented || (window.location.href = `${E}/detail/input/${Ee(_t)}/${window.admin_escape(_t.name)}/`);
        }).on("mouseover", function(_t) {
          _e(_t);
        }).on("mousemove", function() {
          cn();
        }).on("mouseout", function() {
          const _t = M.event;
          _t && _t.relatedTarget && this.contains(_t.relatedTarget) || $e();
        }).call(dt.drag), et.filter((_t) => _t.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (_t) => qt(_t.type)), et.filter((_t) => _t.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (_t) => qt(_t.type)), et.filter((_t) => _t.type !== "resource" && _t.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (_t) => qt(_t.type)), et.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text(
          (_t) => _t.name && _t.name.length > 16 ? _t.name.slice(0, 15) + "…" : _t.name
        ), dt.on("tick", To), Vt(), lt = mt.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
          ht = {
            translate: [mt.event.translate[0], mt.event.translate[1]],
            scale: mt.event.scale
          };
          const _t = "translate(" + ht.translate + ") scale(" + ht.scale + ")";
          it.attr("transform", _t), st && st.attr("transform", _t);
        }), F.call(lt).on("dblclick.zoom", null), Yn(), Ot(), ke(), de();
      }
      function Vt(Y) {
        const mt = [];
        for (const j in Z) mt.push(parseFloat(j));
        mt.sort((j, xt) => j - xt);
        const tt = [];
        for (let j = 0; j < mt.length; j++)
          tt.push({
            level: mt[j],
            x: J * (0.5 + D - mt[j]),
            y: 900,
            show_upstream: j < mt.length - 1,
            show_downstream: j > 0
          });
        st = F.append("svg:g"), V = st.selectAll("g.level-control").data(tt).enter().append("svg:g").attr("class", "level-control").attr("transform", (j) => "translate(" + j.x + " " + j.y + ")"), V.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (j) => j.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (j) => zn(j, "upstream")).append("svg:title").text(Jt("Collapse/expand upstream")), V.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-horizontal"
        ).attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (j) => j.show_upstream ? null : "none").on("click", (j) => zn(j, "upstream")), V.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-vertical"
        ).attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (j) => j.show_upstream ? null : "none").on("click", (j) => zn(j, "upstream")), V.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (j) => j.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (j) => zn(j, "downstream")).append("svg:title").text(Jt("Collapse/expand downstream")), V.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-horizontal"
        ).attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (j) => j.show_downstream ? null : "none").on("click", (j) => zn(j, "downstream")), V.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-vertical"
        ).attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (j) => j.show_downstream ? null : "none").on("click", (j) => zn(j, "downstream")), Rt();
      }
      return {
        id: "path",
        globals: { reslistfmt: ee },
        mount(Y, mt) {
          if (Y && (te = Y), mt)
            try {
              Ar(mt);
            } catch (tt) {
              console.error("Failed to draw the supply path graph", tt);
            }
        },
        update(Y) {
          if (Y)
            try {
              Ar(Y);
            } catch (mt) {
              console.error("Failed to draw the supply path graph", mt);
            }
        },
        resize: ut,
        destroy(Y = null) {
          if (Ht(), kt(), It && (clearTimeout(It), It = null), Dt = null, $e(), Me(), dt && dt.stop(), F)
            try {
              F.remove();
            } catch {
            }
          try {
            wh(Y || te);
          } catch {
          }
          et = null, H = null, V = null, st = null, F = null, it = null, ht = { translate: [0, 0], scale: 1 }, (!Y || Y === te) && (te = null);
        }
      };
    }
    Ts(Hd, n);
    const { meta: i, loading: l, error: u, isNotFound: h, reload: m, origin: b, search: _ } = x0(["path"]);
    return (E, M) => (bt(), Et("div", null, [
      q(l) ? (bt(), Et("div", BE, [...M[1] || (M[1] = [
        B("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : q(h) ? (bt(), Dn(q(C0), { key: 1 })) : q(u) ? (bt(), Et("div", jE, [
        Oe(wt(q(Jt)("Failed to load this report.")) + " ", 1),
        B("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: M[0] || (M[0] = Il((...k) => q(m) && q(m)(...k), ["prevent"]))
        }, wt(q(Jt)("Retry")), 1)
      ])) : q(i) ? (bt(), Dn(DE, {
        key: 3,
        meta: q(i),
        origin: q(b),
        search: q(_)
      }, null, 8, ["meta", "origin", "search"])) : Xt("", !0)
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
    function n({ prefix: i = "" } = {}) {
      function l(u, h, m) {
        let b;
        if (m.entity === "material") b = "input/buffer";
        else if (m.entity === "capacity") b = "input/resource";
        else if (m.entity === "forecast") {
          const _ = m.owner.substring(0, m.owner.lastIndexOf(" - "));
          return _s(u) + '<a href="' + i + "/detail/forecast/forecast/" + ff(_) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else m.entity === "demand" ? b = "input/demand" : b = "input/operation";
        return _s(u) + '<a href="' + i + "/detail/" + b + "/" + ff(u) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: l } };
    }
    return Ts(A0, n), (i, l) => (bt(), Dn(q(Ll), {
      title: e.title,
      "post-title": e.postTitle,
      "help-url": e.helpUrl
    }, {
      save_undo_buttons: hn((u) => [
        ln(i.$slots, "save_undo_buttons", yn(_n(u)))
      ]),
      toolicons: hn((u) => [
        ln(i.$slots, "toolicons", yn(_n(u)))
      ]),
      "toolicons-extra": hn((u) => [
        ln(i.$slots, "toolicons-extra", yn(_n(u)))
      ]),
      after_table: hn((u) => [
        ln(i.$slots, "after_table", yn(_n(u)))
      ]),
      "empty-message": hn((u) => [
        ln(i.$slots, "empty-message", yn(_n(u)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, VE = {
  key: 0,
  class: "text-center mt-5"
}, WE = {
  key: 1,
  class: "alert alert-warning m-3",
  role: "alert"
}, fl = "freppledb.forecast.planning", YE = "/static/forecast/spa/main.js", KE = "/static/forecast/editor.css", $d = {
  __name: "ForecastEditorView",
  setup(e) {
    const n = F0(), i = M0(), l = He(null), u = He(!1), h = He(null);
    let m = !1;
    function b(k) {
      return new Promise((I, G) => {
        if (document.querySelector(
          `script[data-forecast-editor="${k}"]`
        )) {
          I();
          return;
        }
        const U = document.createElement("script");
        U.type = "module", U.src = k, U.dataset.forecastEditor = k, U.onload = () => I(), U.onerror = () => G(new Error(`failed to load ${k}`)), document.head.appendChild(U);
      });
    }
    function _(k) {
      if (document.querySelector(`link[data-forecast-editor="${k}"]`)) return;
      const I = document.createElement("link");
      I.rel = "stylesheet", I.href = k, I.dataset.forecastEditor = k, document.head.appendChild(I);
    }
    function E(k, I) {
      window.measures = k.measures || {}, window.bucketsperyear = k.bucketsperyear || [], window.currentbucket = k.currentbucket || "", window.currentdate = k.currentdate || "", window.language = i.language, window.service_token = k.token || "", window.service_url = k.proxied ? `/svc/${i.database}/` : `${location.protocol}//${k.port}/`, I0({ preferences: I, favorites: I.favorites || {} });
    }
    async function M() {
      u.value = !0, h.value = null;
      try {
        _(KE);
        const [k] = await Promise.all([
          R0(`${n.path}?format=json`, i, {
            headers: O0(i, fl)
          }),
          b(YE)
        ]);
        P0(i, fl, k);
        const I = await N0(i, fl);
        E(k, I), k.title && i.pushCrumb(k.title, n.fullPath), await uf("forecast:mount-request", "forecast:mounted", {
          target: l.value
        }), m = !0;
      } catch (k) {
        h.value = k, m = !1;
      } finally {
        u.value = !1;
      }
    }
    return ni(M), Nl(() => {
      m && (m = !1, uf("forecast:unmount-request", "forecast:unmounted", {}, 2e3).catch(
        () => {
        }
      ));
    }), (k, I) => (bt(), Et(De, null, [
      Zn(q(T0), {
        title: q(Jt)("Forecast editor"),
        "help-url": "user-interface/plan-analysis/forecast-editor.html"
      }, null, 8, ["title"]),
      B("div", null, [
        u.value ? (bt(), Et("div", VE, [...I[0] || (I[0] = [
          B("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : h.value ? (bt(), Et("div", WE, [
          Oe(wt(q(Jt)("The forecast editor could not be loaded.")) + " ", 1),
          B("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: Il(M, ["prevent"])
          }, wt(q(Jt)("Retry")), 1)
        ])) : Xt("", !0),
        An(B("div", {
          ref_key: "host",
          ref: l
        }, null, 512), [
          [qd, !h.value]
        ])
      ])
    ], 64));
  }
}, qr = (e) => e && e.charAt(0).toUpperCase() + e.slice(1), us = (e, n) => window.grid.formatNumber(e, n), On = (e) => window.admin_escape(e);
function XE(e = "table") {
  return { mountRoot: null, currentMode: e || "table" };
}
function GE(e, n, i, l) {
  e.mountRoot = n || null, i && l(i, n);
}
function JE(e, n, i) {
  n && i(n, e.mountRoot);
}
function QE(e, n) {
  try {
    wh(n || e.mountRoot);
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
      prefix: i = "",
      store: l = null,
      extra: u = {},
      mode: h = "table",
      d3: m = null,
      graph: b = null
    } = {}) {
      let _ = [];
      const E = XE(h);
      let M = [], k = [], I = ["", ""];
      const G = u && u.proxied ? `/svc/${l && l.database || "default"}/` : `${location.protocol}//${u.port}/`, nt = u.token || "";
      function U(st, ht, Mt) {
        M = st || [], k = ht || [], _ = Mt || [];
        try {
          I = u.currency ? JSON.parse(u.currency) : ["", ""];
        } catch {
          I = ["", ""];
        }
        window.currency = I;
      }
      function Z() {
        const st = window.jQuery, ht = window.event;
        if (!ht || !ht.target) return;
        const Mt = st(ht.target).offset().left, Ct = st("#grid_frozen").offset().left + st("#grid_frozen").width(), It = st("#gbox_grid").offset().left + st("#gbox_grid").width();
        if (Mt < Ct || Mt + st(ht.target).width() > It) {
          const Dt = st(".ui-jqgrid-bdiv");
          Dt.scrollLeft(Dt.scrollLeft() + Mt - Ct - 3);
        }
      }
      function $() {
        const st = window.jQuery, ht = [];
        return st(".dirty-cell").each(function() {
          const Mt = window.jQuery.jgrid.getCellIndex(st(this).closest("td,th")), Ct = st(this).closest("tr").attr("id"), It = st("#grid").jqGrid("getRowData", Ct), Dt = st("#grid").jqGrid("getGridParam", "colModel")[Mt], ue = st(this).attr("data-measure"), Se = st(this).attr("tabindex");
          ht.push({
            id: Ct,
            item: It.item,
            location: It.location,
            customer: It.customer,
            startdate: Dt.startdate,
            enddate: Dt.enddate,
            [ue]: st(this).val() ? st(this).val() : M[k[Se]].defaultvalue
          });
        }), ht;
      }
      function D(st) {
        const ht = window.jQuery;
        ht(st.target).addClass("dirty-cell"), window.upload.select();
      }
      function J(st, ht) {
        const Mt = window.jQuery;
        Mt.ajax({
          url: G + "forecast/detail/",
          data: JSON.stringify(st),
          type: "POST",
          headers: { Authorization: "Bearer " + nt },
          contentType: "application/json",
          success: function() {
            window.upload.undo(), Mt("#save i").addClass("hidden"), Mt(".ng-dirty").removeClass("ng-dirty"), typeof ht < "u" && ht();
          },
          error: window.ajaxerror
        });
      }
      function F(st, ht, Mt) {
        let Ct = "";
        for (const It in k) {
          const Dt = M[k[It]];
          if (st[0] == 1 && Dt.mode_past == "edit" || st[1] == 1 && Dt.mode_future == "edit")
            Ct += '<input type="number" class="w-100 smallpadding" data-measure="' + Dt.key + '" value="' + (st[k[It]] === null ? "" : st[k[It]]) + '" tabindex="' + It + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
          else if (st[0] == 1 && Dt.mode_past == "view" || st[1] == 1 && Dt.mode_future == "view") {
            const ue = Dt.key.includes("backlog") && st[k[It]] !== null && st[k[It]] > 0;
            switch (ue && (Ct += "<span class='red'>"), Dt.formatter == "currency" ? Ct += I[0] + us(st[k[It]], 2) + I[1] : Ct += us(st[k[It]]), ue && (Ct += "</span>"), Dt.key) {
              case "orderstotal":
              case "orderstotalvalue":
                st[k[It]] != 0 && (Ct += `<a href="${i}/forecast/demand/?noautofilter&item__name__ico=` + On(Mt.item) + "&location__name__ico=" + On(Mt.location) + "&customer__name__ico=" + On(Mt.customer) + "&o=5a&due__gte=" + ht.colModel.startdate + "&due__lt=" + ht.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), st[2] && (Ct += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + Jt("Demand outlier") + '"></span>');
                break;
              case "ordersopen":
              case "ordersopenvalue":
                st[k[It]] != 0 && (Ct += `<a href="${i}/forecast/demand/?noautofilter&item__name__ico=` + On(Mt.item) + "&location__name__ico=" + On(Mt.location) + "&customer__name__ico=" + On(Mt.customer) + "&o=5a&due__gte=" + ht.colModel.startdate + "&due__lt=" + ht.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
              case "ordersplanned":
              case "ordersplannedvalue":
                st[1] === 1 && st[k[It]] != 0 && (Ct += `<a href="${i}/data/input/deliveryorder/?noautofilter&item=` + On(Mt.item) + "&location=" + On(Mt.location) + "&cust=" + On(Mt.customer) + "&o=5a&enddate__gte=" + ht.colModel.startdate + "&enddate__lt=" + ht.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
              case "forecastplanned":
              case "forecastplannedvalue":
                st[1] === 1 && st[k[It]] != 0 && Mt.hasForecastRecord == "True" && (Ct += `<a href="${i}/demandpegging/forecast/` + On(Mt.forecast) + "/?noautofilter&startdate=" + ht.colModel.startdate + "&enddate=" + ht.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
            }
            Dt.editable && (Ct += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), Ct += "<br>";
          } else
            Dt.editable ? Ct += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : Ct += '<span class="invisible">-</span><br>';
        }
        return Ct;
      }
      function it(st, ht = null) {
        ht && (E.mountRoot = ht);
        const Mt = ht || E.mountRoot, Ct = m;
        if (!Ct) return;
        const It = b, Dt = window.jQuery;
        Dt("#curerror").html("");
        const ue = FE(Mt), Se = !!ue, oe = Se ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Kt = Se ? $E(ue, "#graph", "#graph") : { width: UE(Mt, "#grid_graph"), height: 80 }, te = Kt.width - oe.left - oe.right, Be = Kt.height - oe.top - oe.bottom, Ut = {};
        for (const Yt of k) Ut[M[Yt].key] = 0;
        const ne = [];
        let qt = 0;
        for (const Yt in _)
          ne.push(_[Yt].name), qt = Math.max(_[Yt].name.length, qt);
        const ee = Ct.scale.ordinal().domain(ne).rangeRoundBands([0, te], 0), Ee = ee.rangeBand();
        E.currentMode === "graph" && It && It.header && It.header(oe.left, ee);
        const Qt = Ct.scale.linear().rangeRound([Be, 0]);
        zE({ hostEl: Mt, singleEl: ue, single: Se }).forEach((Yt, ye) => {
          Dt(Yt).html("");
          const $t = Ct.select(Yt).append("svg").attr("class", "graphcell").attr("width", te + oe.left + oe.right).attr("height", Be + oe.top + oe.bottom).append("g").attr("transform", "translate(" + oe.left + "," + oe.top + ")");
          let _e = 0;
          const cn = 0, $e = [];
          for (const P in _) {
            const z = st.rows[ye][_[P].name], ct = {
              forecast: st.rows[ye].forecast,
              bucket: P
            };
            for (const Ot in M) ct[M[Ot].key] = z[Ot];
            $e.push(ct), ct.forecastoverride > _e && ("forecastoverride" in Ut || "forecastoverridevalue" in Ut) && (_e = ct.forecastoverride), ct.forecasttotal > _e && ("forecasttotal" in Ut || "forecasttotalvalue" in Ut) && (_e = ct.forecasttotal), ct.orderstotal > _e && ("orderstotal" in Ut || "orderstotalvalue" in Ut) && (_e = ct.orderstotal), ct.ordersplanned + ct.forecastplanned > _e && ("ordersplanned" in Ut || "ordersplannedvalue" in Ut) && ("forecastplanned" in Ut || "forecastplannedvalue" in Ut) ? _e = ct.ordersplanned + ct.forecastplanned : ct.ordersplanned > _e && ("ordersplanned" in Ut || "ordersplannedvalue" in Ut) ? _e = ct.ordersplanned : ct.forecastplanned > _e && ("forecastplanned" in Ut || "forecastplannedvalue" in Ut) && (_e = ct.forecastplanned), ct.backlog > _e && ("backlog" in Ut || "backlogvalue" in Ut) && (_e = ct.backlog);
          }
          Qt.domain([cn, _e]);
          const Ge = Qt(0);
          $t.selectAll("g").data($e).enter().append("g").attr(
            "transform",
            (P) => "translate(" + ee(_[P.bucket].name) + ",0)"
          ).each(function(P) {
            const z = Ct.select(this);
            P.ordersopen > 0 && ("ordersopen" in Ut || "ordersopenvalue" in Ut) && z.append("rect").attr("width", Ee / 2).attr("height", Ge - Qt(P.ordersopen)).attr("x", Ee / 2).attr("y", Qt(P.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), P.ordersplanned > 0 && ("ordersplanned" in Ut || "ordersplannedvalue" in Ut) && z.append("rect").attr("width", Ee / 2).attr("y", Qt(P.ordersplanned)).attr("height", Ge - Qt(P.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), P.forecastplanned > 0 && ("forecastplanned" in Ut || "forecastplannedvalue" in Ut) && z.append("rect").attr("width", Ee / 2).attr("y", Qt(P.forecastplanned + P.ordersplanned)).attr(
              "height",
              Qt(P.ordersplanned) - Qt(P.forecastplanned + P.ordersplanned)
            ).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), z.append("rect").attr("height", Be).attr("width", Ee).attr("fill-opacity", 0).on("click", function() {
              Ct.event.defaultPrevented || P.orderstotal === 0 || (Ct.select("#tooltip").style("display", "none"), window.location = `${i}/forecast/demand/?noautofilter&item__name__ico=` + On(st.rows[ye].item) + "&location__name__ico=" + On(st.rows[ye].location) + "&customer__name__ico=" + On(st.rows[ye].customer) + "&o=5a&due__gte=" + _[P.bucket].startdate + "&o=5a&due__lt=" + _[P.bucket].enddate, Ct.event.stopPropagation());
            }).on("mouseenter", function() {
              let ct = '<div style="text-align:center; font-weight:bold">' + _[P.bucket].name + "</div><table>";
              for (const Ot of k) {
                const Ht = M[Ot];
                (P.future == 1 && Ht.mode_future != "hide" || P.past == 1 && Ht.mode_past != "hide") && (Ht.formatter == "currency" ? ct += "<tr><td>" + Ht.name + '</td><td style="text-align:right">' + I[0] + us(P[Ht.key], 2) + I[1] + "</td></tr>" : ct += "<tr><td>" + Ht.name + '</td><td style="text-align:right">' + us(P[Ht.key]) + "</td></tr>");
              }
              ct += "</table>", It && It.showTooltip(ct, Ct.event);
            }).on("mouseleave", () => It && It.hideTooltip(Ct.event)).on("mousemove", () => It && It.moveTooltip(Ct.event));
          });
          const Je = (P, z, ct) => {
            const Ot = Ct.svg.line().x((Ht) => ee(_[Ht.bucket].name) + Ee / 2).y((Ht) => Qt(z(Ht)));
            $t.append("svg:path").attr("class", "graphline").attr("stroke", ct).attr("d", Ot($e));
          };
          ("orderstotal" in Ut || "orderstotalvalue" in Ut) && Je(
            "orderstotal",
            (P) => P.orderstotal,
            "var(--frepple-color-orders-total, #8BBA00)"
          ), ("forecasttotal" in Ut || "forecasttotalvalue" in Ut || "forecastoverride" in Ut || "forecastoverridevalue" in Ut) && (Je(
            "forecasttotal",
            (P) => P.future == 1 ? P.forecasttotal : 0,
            "var(--frepple-color-forecast, #FF0000)"
          ), Je(
            "forecasttotal",
            (P) => P.future != 1 ? P.forecasttotal : 0,
            "var(--frepple-color-forecast-past, #FF7B00)"
          )), ("backlog" in Ut || "backlogvalue" in Ut) && Je("backlog", (P) => P.backlog, "#090808");
          const Me = Ct.svg.axis().scale(Qt).orient("left").tickFormat(Ct.format("s"));
          if (!Se && It && It.miniAxis)
            $t.append("g").attr("class", "miniaxis").call(It.miniAxis.bind(Me));
          else {
            $t.append("g").attr("class", "y axis").call(Me);
            const P = Math.ceil(_.length / te * qt * 10) || 1, z = [];
            for (const re in _)
              re % P === 0 && z.push(_[re].name);
            const ct = Ct.svg.axis().scale(ee).tickValues(z).orient("bottom");
            $t.append("g").attr("class", "x axis").attr("transform", "translate(0," + Be + ")").call(ct);
            const Ot = $t.append("g"), Ht = [
              [
                qr(Jt("open orders")),
                "var(--frepple-color-orders-open, #2B95EC)",
                "ordersopen"
              ],
              [
                qr(Jt("total orders")),
                "var(--frepple-color-orders-total, #8BBA00)",
                "orderstotal"
              ],
              [
                qr(Jt("forecast total")),
                "var(--frepple-color-forecast, #FF0000)",
                "forecasttotal"
              ],
              [
                qr(Jt("planned orders")),
                "var(--frepple-color-orders-planned, #7B5E08)",
                "ordersplanned"
              ],
              [
                qr(Jt("planned net forecast")),
                "var(--frepple-color-forecast-planned, #F6BD0F)",
                "forecastplanned"
              ],
              [
                qr(Jt("past forecast")),
                "var(--frepple-color-forecast-past, #FF7B00)",
                "forecasttotal"
              ],
              [
                qr(Jt("backlog")),
                "var(--frepple-color-backlog, #090808)",
                "backlog"
              ]
            ];
            let zt = 0;
            for (const re of Ht)
              !(re[2] in Ut) && !(re[2] + "value" in Ut) || (Ot.append("rect").attr("x", te + 82).attr("width", 18).attr("height", 18).style("fill", re[1]).attr("transform", "translate(0," + (zt * 20 + 10) + ")"), Ot.append("text").attr("x", te + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(re[0]).attr("transform", "translate(0," + (zt * 20 + 10) + ")"), zt += 1);
          }
        });
      }
      function et(st, ht) {
        GE(E, st, ht, it);
      }
      function H(st) {
        JE(E, st, it);
      }
      function V(st) {
        QE(E, st);
      }
      function dt(st) {
        ZE(E, st);
      }
      function lt() {
        if (typeof window > "u" || !window.jQuery) return null;
        const st = window.jQuery(window).height();
        return {
          width: window.jQuery(window).width() - 55,
          height: st > 800 || st < 580 ? 280 : st - 520
        };
      }
      return {
        init: U,
        setMode: dt,
        crosses: F,
        mount: et,
        update: H,
        destroy: V,
        singleSize: lt,
        installGlobals() {
          window.assureVisible = Z, window.getDirtyData = $, window.onChange = D, window.saveData = J;
        }
      };
    }
    return Ts(L0, n), (i, l) => (bt(), Dn(q(D0), { "help-url": "user-interface/plan-analysis/forecast-report.html" }, {
      toolicons: hn((u) => [
        ln(i.$slots, "toolicons", yn(_n(u)))
      ]),
      "toolicons-extra": hn((u) => [
        ln(i.$slots, "toolicons-extra", yn(_n(u)))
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
      const _ = Math.round(parseInt(m.delay) / 8640) / 10;
      if (parseInt(m.criticality) === 999) return "#f00";
      if (_ < 0 || _ === 0) return "#008000";
      if (_ > 0)
        return b > 100 || b < 0 ? "#f00" : "rgb(255," + Math.round(b / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function i(m) {
    return typeof m == "string" || m instanceof String ? m.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : m;
  }
  function l(m, b, _) {
    const E = window.gantt, M = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, k = window.jQuery("#jqgh_grid_operationplans").width() || 1, I = k / 1e4, G = 1e4 / k * 0.5, nt = [], U = (_.operationplans || []).slice().sort(($, D) => {
      const J = Number($.start_ts ?? $.startdate ?? $.x ?? 0), F = Number(D.start_ts ?? D.startdate ?? D.x ?? 0);
      if (J !== F) return J - F;
      const it = Number($.end_ts ?? $.enddate ?? ($.x ?? 0) + ($.w ?? 0)), et = Number(D.end_ts ?? D.enddate ?? (D.x ?? 0) + (D.w ?? 0));
      if (it !== et) return it - et;
      const H = Number($.x) || 0, V = Number(D.x) || 0;
      if (H !== V) return H - V;
      const dt = Number($.w) || 0, lt = Number(D.w) || 0;
      return dt !== lt ? dt - lt : String($.reference || "").localeCompare(String(D.reference || ""));
    }), Z = [];
    for (const $ of U) {
      const D = Number($.x) || 0, J = Math.max(Number($.w) || 0, 1), F = D + J;
      let it = 0;
      for (; it < nt.length; ++it)
        if (D >= nt[it] - G) {
          nt[it] = F;
          break;
        }
      it >= nt.length && nt.push(F);
      const et = M[$.type] || "";
      let V = `<a href="${et ? `${e}/data/input/${et}/?reference=${encodeURIComponent(String($.reference || ""))}` : "#"}"><rect class="opplan" x="${D}" y="${-it * E.rowsize}" fill="${n($)}" width="${J}" height="${E.rowsize - 3}"`;
      $.status === "proposed" && (V += ' fill-opacity="0.5"');
      for (const [dt, lt] of Object.entries($))
        lt != null && (dt === "w" || dt === "x" || (V += ` data-${dt}="${i(String(lt))}"`));
      V += "/></a>", Z.push(V);
    }
    return Z.push(
      `<line x1="${_.due}" y1="${E.rowsize}" x2="${_.due}" y2="-${nt.length * E.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), Z.push(
      `<line x1="${_.current}" y1="${E.rowsize}" x2="${_.current}" y2="-${nt.length * E.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${E.rowsize * nt.length + 3}px"><g class="transformer" transform="scale(${I},1) translate(0, ${(nt.length - 1) * E.rowsize + 3})" title="${nt.length}">` + Z.join(`
`) + "</g></svg>";
  }
  function u(m) {
    if (m === void 0 || m === "") return "";
    let b = "";
    for (const _ in m)
      b += _s(m[_]) + `<a href="${e}/detail/input/resource/` + window.admin_escape(m[_]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return b;
  }
  function h() {
    const m = this, b = (G) => window.jQuery(m).attr("data-" + G);
    let _ = "", E = Math.round(parseFloat(parseInt(b("delay"))) / 8640) / 10;
    E < 0.1 ? E = "" + -E + " days early" : E > 0.1 ? E = "" + E + " days late" : E = "on time", b("description") && (_ += Jt("description") + ": " + b("description") + "<br>"), b("batch") && (_ += Jt("batch") + ": " + b("batch") + "<br>");
    const M = b("type"), k = (G) => window.grid ? window.grid.formatNumber(G) : G, I = (G) => Jt(G) + "<br>" + (b("operation") ? b("operation") + "<br>" : "") + Jt("reference") + ": " + b("reference") + "<br>" + _ + Jt("start") + ": " + b("startdate") + "<br>" + Jt("end") + ": " + b("enddate") + "<br>" + Jt("quantity") + ": " + k(parseFloat(b("quantity"))) + "<br>" + (b("required_quantity") != null ? Jt("required quantity") + ": " + k(parseFloat(b("required_quantity"))) + "<br>" : "") + Jt("criticality") + ": " + b("criticality") + "<br>" + Jt("delay") + ": " + E + "<br>" + Jt("status") + ": " + Jt(b("status")) + "<br>";
    return M === "MO" ? I("manufacturing order") : M === "WO" ? I("work order") : M === "PO" ? I("purchase order").replace(
      "<br>",
      " " + b("item") + " @ " + b("location") + "<br>" + (b("supplier") ? Jt("supplier") + ": " + b("supplier") + "<br>" : "")
    ) : M === "DO" ? I("distribution order").replace(
      "<br>",
      " " + b("item") + " @ " + b("location") + "<br>" + (b("origin") ? Jt("origin") + ": " + b("origin") + "<br>" : "")
    ) : M === "STCK" ? Jt("inventory") + "<br>" + b("item") + " @ " + b("location") + "<br>" + Jt("quantity") + ": " + k(parseFloat(b("quantity"))) + "<br>" : M === "DLVR" ? Jt("customer delivery") + "<br>" + _ + b("item") + " @ " + b("location") + "<br>" + Jt("demand") + ": " + b("demand") + "<br>" + Jt("start") + ": " + b("startdate") + "<br>" + Jt("end") + ": " + b("enddate") + "<br>" + Jt("quantity") + ": " + k(parseFloat(b("quantity"))) + "<br>" + Jt("criticality") + ": " + b("criticality") + "<br>" + Jt("delay") + ": " + E + "<br>" + Jt("status") + ": " + Jt(b("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: l,
      reslistfmt: u,
      buildcolor: n,
      escapeAttribute: i,
      buildtooltip: h
    },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(m) {
      if (window.jQuery("#curerror").html(""), m.rows && m.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(Jt("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: h,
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
    return Ts(Hd, eS), (n, i) => (bt(), Dn(q(Ll), {
      "help-url": "user-interface/plan-analysis/demand-gantt-report.html",
      "post-title": q(Jt)("plan")
    }, {
      save_undo_buttons: hn((l) => [
        ln(n.$slots, "save_undo_buttons", yn(_n(l)))
      ]),
      toolicons: hn((l) => [
        ln(n.$slots, "toolicons", yn(_n(l)))
      ]),
      "toolicons-extra": hn((l) => [
        ln(n.$slots, "toolicons-extra", yn(_n(l)))
      ]),
      after_table: hn((l) => [
        ln(n.$slots, "after_table", yn(_n(l)))
      ]),
      _: 3
    }, 8, ["post-title"]));
  }
}, rS = {
  __name: "ForecastGridReportView",
  setup(e) {
    return (n, i) => (bt(), Dn(q(Ll), null, {
      save_undo_buttons: hn((l) => [
        ln(n.$slots, "save_undo_buttons", yn(_n(l)))
      ]),
      toolicons: hn((l) => [
        ln(n.$slots, "toolicons", yn(_n(l)))
      ]),
      "toolicons-extra": hn((l) => [
        ln(n.$slots, "toolicons-extra", yn(_n(l)))
      ]),
      after_table: hn((l) => [
        ln(n.$slots, "after_table", yn(_n(l)))
      ]),
      _: 3
    }));
  }
};
let So = null, Ol = null;
function Eh(e) {
  const n = e instanceof HTMLElement ? e : document.getElementById("app");
  if (!n) throw new Error('forecast editor host "#app" not found');
  if (So && Ol === n) return So;
  Sh();
  const i = w0(TE);
  return i.use(Xr), i.use(S0()), i.directive("tooltip", IE), i.mount(n), So = i, Ol = n, i;
}
function Sh() {
  if (So) {
    try {
      So.unmount();
    } catch {
    }
    So = null, Ol = null;
  }
}
function oS(e) {
  const n = e && e.detail ? e.detail : {}, i = n.requestId;
  let l = !0, u = "";
  try {
    Eh(n.target);
  } catch (h) {
    l = !1, u = h && h.message || String(h);
  }
  document.dispatchEvent(
    new CustomEvent("forecast:mounted", { detail: { requestId: i, ok: l, error: u } })
  );
}
function iS(e) {
  const i = (e && e.detail ? e.detail : {}).requestId;
  let l = !0;
  try {
    Sh();
  } catch {
    l = !1;
  }
  document.dispatchEvent(
    new CustomEvent("forecast:unmounted", { detail: { requestId: i, ok: l } })
  );
}
document.addEventListener("forecast:mount-request", oS);
document.addEventListener("forecast:unmount-request", iS);
const Ud = () => {
  try {
    Eh();
  } catch {
  }
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Ud) : Ud();
const kh = (e) => (n, i, l, u) => ({
  path: n,
  name: i,
  component: e,
  meta: { app: "forecast", reportKey: l, ...u || {} }
}), zd = kh(tS), dl = kh(rS), sS = [
  // The forecast report. ForecastPivotView imports the D3 pivot renderer.
  zd(
    "/forecast/",
    "forecast-overview",
    "freppledb.forecast.views.OverviewReport"
  ),
  zd(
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
    component: $d,
    meta: { app: "forecast" }
  },
  {
    path: "/forecast/editor/:item(.+)/",
    name: "forecast-editor-item",
    component: $d,
    meta: { app: "forecast" }
  },
  // Forecast master data and the demand forecast.
  dl(
    "/data/forecast/forecast/",
    "forecast-list",
    "freppledb.forecast.views.ForecastList"
  ),
  dl(
    "/data/forecast/measure/",
    "forecast-measure-list",
    "freppledb.forecast.views.MeasureList"
  ),
  dl(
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
  Eh as mountWidget,
  lS as order,
  sS as routes,
  Sh as unmountWidget
};
