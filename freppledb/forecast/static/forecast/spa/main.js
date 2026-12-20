import { toValue as Za, ref as Be, effectScope as Og, computed as Ne, watch as jr, isRef as Ig, shallowRef as Lg, defineComponent as gl, h as ls, getCurrentInstance as Dg, getCurrentScope as Fg, onScopeDispose as dd, Fragment as De, inject as $g, onMounted as Ko, createVNode as Qn, Text as Ug, toRaw as Ze, resolveDirective as Xo, openBlock as mt, createElementBlock as Et, unref as B, normalizeStyle as Bo, createElementVNode as $, toDisplayString as wt, renderList as vn, normalizeClass as sn, withDirectives as xn, createTextVNode as Ae, createCommentVNode as Gt, onBeforeUnmount as bl, nextTick as cs, onUnmounted as pd, createBlock as Ln, withModifiers as _l, vShow as hd, vModelText as zg, renderSlot as an, withCtx as dn, provide as vs, normalizeProps as bn, guardReactiveProps as _n, createApp as Bg } from "vue";
import { defineStore as jg, createPinia as qg } from "pinia";
import { FreppleGrid as Hg, TreeCreatorKey as md, useReportScreen as Vg, NotFound as Wg, FormatterCreatorKey as Yg, GridReportView as vl, useSpaStore as Kg, TitleRow as Xg, apiGet as Gg, preferenceVersionHeaders as Jg, applyPreferenceEnvelope as Qg, fetchReportPreferences as Zg, callWidget as Yu, publishPreferences as t0, PivotRendererKey as e0, PivotReportView as n0 } from "@spa";
import { useRoute as r0 } from "vue-router";
/*!
 * SPDX-FileCopyrightText: 2007-2026 frePPLe bv
 * SPDX-License-Identifier: MIT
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
const o0 = (r) => r == null, i0 = (r) => r && typeof r == "object", s0 = (r) => o0(r) || Array.isArray(r) && r.length === 0 || i0(r) && Object.keys(r).length === 0 || typeof r == "string" && r.trim().length === 0, Xi = (r) => r === "" || r === null || r === void 0 ? !1 : !isNaN(parseFloat(r)) && isFinite(r), a0 = (r, e) => {
  if (!r) return "";
  const s = new Date(r);
  return moment(s).format(e || window.dateformat);
}, l0 = (r) => {
  if (!r) return "";
  const e = new Date(r);
  return moment(e).format("HH:mm:ss");
};
function yl(r, e = 300) {
  let s;
  return function(...u) {
    const h = () => {
      s = null, r.apply(this, u);
    };
    clearTimeout(s), s = setTimeout(h, e), s || r.apply(this, u);
  };
}
function Ku(r) {
  return r ? String(r).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function Xu(r) {
  return String(r ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function c0(r) {
  return r ? {
    showTooltip: function(e, s) {
      let c = r.select("#tooltip");
      c.empty() && (c = r.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), c.html("" + e).style("display", "block"), this.moveTooltip(s);
    },
    hideTooltip: function(e) {
      r.select("#tooltip").style("display", "none");
      const s = e || r.event;
      if (s && typeof s.stopPropagation == "function")
        try {
          s.stopPropagation();
        } catch {
        }
    },
    moveTooltip: function(e) {
      const s = e || r.event || (typeof window < "u" ? window.event : null);
      if (!s) return;
      const c = s.pageX != null ? s.pageX : 0, u = s.pageY != null ? s.pageY : 0, h = c + 5;
      let b = u - 28;
      const _ = r.select("#tooltip");
      if (_.empty() || !_.node()) return;
      const w = window.innerWidth - _.node().offsetWidth - 20, S = window.innerHeight - _.node().offsetHeight - 20;
      if (h > w && (b = u + 5), b > S && (b = u - _.node().offsetHeight - 25), _.style("left", h + "px"), _.style("top", b + "px"), typeof s.stopPropagation == "function")
        try {
          s.stopPropagation();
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
function gd(r, e) {
  return function() {
    return r.apply(e, arguments);
  };
}
const { toString: u0 } = Object.prototype, { getPrototypeOf: br } = Object, { iterator: Go, toStringTag: bd } = Symbol, jo = (({ hasOwnProperty: r }) => (e, s) => r.call(e, s))(Object.prototype), _d = (r) => typeof r == "string" && (r === "__proto__" || r === "constructor" || r === "prototype"), vd = (r, e, s) => r === Object.prototype || !s && e === null, f0 = (r) => {
  if (!Object.isExtensible(r))
    return !1;
  const e = Object.getOwnPropertyNames(r);
  return Object.getOwnPropertySymbols && e.push(...Object.getOwnPropertySymbols(r)), e.every((s) => {
    if (_d(s))
      return !1;
    const c = Object.getOwnPropertyDescriptor(r, s);
    return !!c && c.configurable && c.writable === !0;
  });
}, qo = (r, e) => {
  let s = r;
  const c = [];
  for (; s != null; ) {
    if (c.indexOf(s) !== -1)
      return !1;
    c.push(s);
    const u = br(s);
    if (vd(s, u, s === r))
      return !1;
    if (jo(s, e))
      return !0;
    s = u;
  }
  return !1;
}, d0 = (r, e) => r != null && qo(r, e) ? r[e] : void 0, p0 = (r) => {
  if (r == null || typeof r != "object" && typeof r != "function")
    return r;
  const e = br(r);
  if (e === null && f0(r))
    return r;
  const s = /* @__PURE__ */ Object.create(null), c = /* @__PURE__ */ Object.create(null), u = [];
  let h = r;
  for (; h != null && u.indexOf(h) === -1; ) {
    u.push(h);
    const b = h === r ? e : br(h);
    if (vd(h, b, h === r))
      break;
    const _ = Object.getOwnPropertyNames(h);
    Object.getOwnPropertySymbols && _.push(...Object.getOwnPropertySymbols(h));
    for (const w of _)
      _d(w) || jo(c, w) || (s[w] = r[w], c[w] = !0);
    h = b;
  }
  return s;
}, wl = /* @__PURE__ */ ((r) => (e) => {
  const s = u0.call(e);
  return r[s] || (r[s] = s.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), Fn = (r) => (r = r.toLowerCase(), (e) => wl(e) === r), ys = (r) => (e) => typeof e === r, { isArray: Vr } = Array, Wr = ys("undefined");
function vo(r) {
  return r !== null && !Wr(r) && r.constructor !== null && !Wr(r.constructor) && Cn(r.constructor.isBuffer) && r.constructor.isBuffer(r);
}
const yd = Fn("ArrayBuffer");
function h0(r) {
  let e;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? e = ArrayBuffer.isView(r) : e = r && r.buffer && yd(r.buffer), e;
}
const m0 = ys("string"), Cn = ys("function"), wd = ys("number"), yo = (r) => r !== null && typeof r == "object", g0 = (r) => r === !0 || r === !1, rs = (r) => {
  if (!yo(r))
    return !1;
  const e = br(r);
  return (e === null || e === Object.prototype || br(e) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !qo(r, bd) && !qo(r, Go);
}, b0 = (r) => {
  if (!yo(r) || vo(r))
    return !1;
  try {
    return Object.keys(r).length === 0 && Object.getPrototypeOf(r) === Object.prototype;
  } catch {
    return !1;
  }
}, _0 = Fn("Date"), v0 = Fn("File"), y0 = (r) => !!(r && typeof r.uri < "u"), w0 = (r) => r && typeof r.getParts < "u", E0 = Fn("Blob"), S0 = Fn("FileList"), k0 = Fn("Set"), x0 = (r) => yo(r) && Cn(r.pipe);
function C0() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Gu = C0(), Ju = typeof Gu.FormData < "u" ? Gu.FormData : void 0, M0 = (r) => {
  if (!r) return !1;
  if (Ju && r instanceof Ju) return !0;
  const e = br(r);
  if (!e || e === Object.prototype || !Cn(r.append)) return !1;
  const s = wl(r);
  return s === "formdata" || // detect form-data instance
  s === "object" && Cn(r.toString) && r.toString() === "[object FormData]";
}, A0 = Fn("URLSearchParams"), [T0, R0, N0, P0] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(Fn), O0 = (r) => r.trim ? r.trim() : r.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Jo(r, e, { allOwnKeys: s = !1 } = {}) {
  if (r === null || typeof r > "u")
    return;
  let c, u;
  if (typeof r != "object" && (r = [r]), Vr(r))
    for (c = 0, u = r.length; c < u; c++)
      e.call(null, r[c], c, r);
  else {
    if (vo(r))
      return;
    const h = s ? Object.getOwnPropertyNames(r) : Object.keys(r), b = h.length;
    let _;
    for (c = 0; c < b; c++)
      _ = h[c], e.call(null, r[_], _, r);
  }
}
function Ed(r, e) {
  if (vo(r))
    return null;
  e = e.toLowerCase();
  const s = Object.keys(r);
  let c = s.length, u;
  for (; c-- > 0; )
    if (u = s[c], e === u.toLowerCase())
      return u;
  return null;
}
const Br = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Sd = (r) => !Wr(r) && r !== Br;
function tl(...r) {
  const { caseless: e, skipUndefined: s } = Sd(this) && this || {}, c = {}, u = (h, b) => {
    if (b === "__proto__" || b === "constructor" || b === "prototype")
      return;
    const _ = e && typeof b == "string" && Ed(c, b) || b, w = jo(c, _) ? c[_] : void 0;
    rs(w) && rs(h) ? c[_] = tl(w, h) : rs(h) ? c[_] = tl({}, h) : Vr(h) ? c[_] = h.slice() : (!s || !Wr(h)) && (c[_] = h);
  };
  for (let h = 0, b = r.length; h < b; h++) {
    const _ = r[h];
    if (!_ || vo(_) || (Jo(_, u), typeof _ != "object" || Vr(_)))
      continue;
    const w = Object.getOwnPropertySymbols(_);
    for (let S = 0; S < w.length; S++) {
      const A = w[S];
      V0.call(_, A) && u(_[A], A);
    }
  }
  return c;
}
const I0 = (r, e, s, { allOwnKeys: c } = {}) => (Jo(
  e,
  (u, h) => {
    s && Cn(u) ? Object.defineProperty(r, h, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: gd(u, s),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(r, h, {
      __proto__: null,
      value: u,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: c }
), r), L0 = (r) => (r.charCodeAt(0) === 65279 && (r = r.slice(1)), r), D0 = (r, e, s, c) => {
  r.prototype = Object.create(e.prototype, c), Object.defineProperty(r.prototype, "constructor", {
    __proto__: null,
    value: r,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(r, "super", {
    __proto__: null,
    value: e.prototype
  }), s && Object.assign(r.prototype, s);
}, F0 = (r, e, s, c) => {
  let u, h, b;
  const _ = {};
  if (e = e || {}, r == null) return e;
  do {
    for (u = Object.getOwnPropertyNames(r), h = u.length; h-- > 0; )
      b = u[h], (!c || c(b, r, e)) && !_[b] && (e[b] = r[b], _[b] = !0);
    r = s !== !1 && br(r);
  } while (r && (!s || s(r, e)) && r !== Object.prototype);
  return e;
}, $0 = (r, e, s) => {
  r = String(r), (s === void 0 || s > r.length) && (s = r.length), s -= e.length;
  const c = r.indexOf(e, s);
  return c !== -1 && c === s;
}, U0 = (r) => {
  if (!r) return null;
  if (Vr(r)) return r;
  let e = r.length;
  if (!wd(e)) return null;
  const s = new Array(e);
  for (; e-- > 0; )
    s[e] = r[e];
  return s;
}, z0 = /* @__PURE__ */ ((r) => (e) => r && e instanceof r)(typeof Uint8Array < "u" && br(Uint8Array)), B0 = (r, e) => {
  const c = (r && r[Go]).call(r);
  let u;
  for (; (u = c.next()) && !u.done; ) {
    const h = u.value;
    e.call(r, h[0], h[1]);
  }
}, j0 = (r, e) => {
  let s;
  const c = [];
  for (; (s = r.exec(e)) !== null; )
    c.push(s);
  return c;
}, q0 = Fn("HTMLFormElement"), H0 = (r) => r.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(s, c, u) {
  return c.toUpperCase() + u;
}), { propertyIsEnumerable: V0 } = Object.prototype, W0 = Fn("RegExp"), kd = (r, e) => {
  const s = Object.getOwnPropertyDescriptors(r), c = {};
  Jo(s, (u, h) => {
    let b;
    (b = e(u, h, r)) !== !1 && (c[h] = b || u);
  }), Object.defineProperties(r, c);
}, Y0 = (r) => {
  kd(r, (e, s) => {
    if (Cn(r) && ["arguments", "caller", "callee"].includes(s))
      return !1;
    const c = r[s];
    if (Cn(c)) {
      if (e.enumerable = !1, "writable" in e) {
        e.writable = !1;
        return;
      }
      e.set || (e.set = () => {
        throw Error("Can not rewrite read-only method '" + s + "'");
      });
    }
  });
}, K0 = (r, e) => {
  const s = {}, c = (u) => {
    u.forEach((h) => {
      s[h] = !0;
    });
  };
  return Vr(r) ? c(r) : c(String(r).split(e)), s;
}, X0 = () => {
}, G0 = (r, e) => r != null && Number.isFinite(r = +r) ? r : e;
function J0(r) {
  return !!(r && Cn(r.append) && r[bd] === "FormData" && r[Go]);
}
const Q0 = (r) => {
  const e = /* @__PURE__ */ new WeakSet(), s = (c) => {
    if (yo(c)) {
      if (e.has(c))
        return;
      if (vo(c))
        return c;
      if (!("toJSON" in c)) {
        e.add(c);
        let u;
        if (k0(c)) {
          u = [];
          for (const h of c) {
            const b = s(h);
            !Wr(b) && u.push(b);
          }
        } else
          u = Vr(c) ? [] : {}, Jo(c, (h, b) => {
            const _ = s(h);
            !Wr(_) && (u[b] = _);
          });
        return e.delete(c), u;
      }
    }
    return c;
  };
  return s(r);
}, Z0 = Fn("AsyncFunction"), tb = (r) => r && (yo(r) || Cn(r)) && Cn(r.then) && Cn(r.catch), xd = ((r, e) => r ? setImmediate : e ? ((s, c) => (Br.addEventListener(
  "message",
  ({ source: u, data: h }) => {
    u === Br && h === s && c.length && c.shift()();
  },
  !1
), (u) => {
  c.push(u), Br.postMessage(s, "*");
}))(`axios@${Math.random()}`, []) : (s) => setTimeout(s))(typeof setImmediate == "function", Cn(Br.postMessage)), eb = typeof queueMicrotask < "u" ? queueMicrotask.bind(Br) : typeof process < "u" && process.nextTick || xd, Cd = (r) => r != null && Cn(r[Go]), nb = (r) => r != null && qo(r, Go) && Cd(r), q = {
  isArray: Vr,
  isArrayBuffer: yd,
  isBuffer: vo,
  isFormData: M0,
  isArrayBufferView: h0,
  isString: m0,
  isNumber: wd,
  isBoolean: g0,
  isObject: yo,
  isPlainObject: rs,
  isEmptyObject: b0,
  isReadableStream: T0,
  isRequest: R0,
  isResponse: N0,
  isHeaders: P0,
  isUndefined: Wr,
  isDate: _0,
  isFile: v0,
  isReactNativeBlob: y0,
  isReactNative: w0,
  isBlob: E0,
  isRegExp: W0,
  isFunction: Cn,
  isStream: x0,
  isURLSearchParams: A0,
  isTypedArray: z0,
  isFileList: S0,
  forEach: Jo,
  merge: tl,
  extend: I0,
  trim: O0,
  stripBOM: L0,
  inherits: D0,
  toFlatObject: F0,
  kindOf: wl,
  kindOfTest: Fn,
  endsWith: $0,
  toArray: U0,
  forEachEntry: B0,
  matchAll: j0,
  isHTMLForm: q0,
  hasOwnProperty: jo,
  hasOwnProp: jo,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: qo,
  getSafeProp: d0,
  toSafeFlatObject: p0,
  reduceDescriptors: kd,
  freezeMethods: Y0,
  toObjectSet: K0,
  toCamelCase: H0,
  noop: X0,
  toFiniteNumber: G0,
  findKey: Ed,
  global: Br,
  isContextDefined: Sd,
  isSpecCompliantForm: J0,
  toJSONObject: Q0,
  isAsyncFn: Z0,
  isThenable: tb,
  setImmediate: xd,
  asap: eb,
  isIterable: Cd,
  isSafeIterable: nb
}, rb = q.toObjectSet([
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
]), ob = (r) => {
  const e = {};
  let s, c, u;
  return r && r.split(`
`).forEach(function(b) {
    u = b.indexOf(":"), s = b.substring(0, u).trim().toLowerCase(), c = b.substring(u + 1).trim();
    const _ = q.hasOwnProp(e, s);
    !s || _ && q.hasOwnProp(rb, s) || (s === "set-cookie" ? _ ? e[s].push(c) : e[s] = [c] : e[s] = _ ? e[s] + ", " + c : c);
  }), e;
};
function ib(r) {
  let e = 0, s = r.length;
  for (; e < s; ) {
    const c = r.charCodeAt(e);
    if (c !== 9 && c !== 32)
      break;
    e += 1;
  }
  for (; s > e; ) {
    const c = r.charCodeAt(s - 1);
    if (c !== 9 && c !== 32)
      break;
    s -= 1;
  }
  return e === 0 && s === r.length ? r : r.slice(e, s);
}
const sb = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), ab = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function El(r, e) {
  return q.isArray(r) ? r.map((s) => El(s, e)) : ib(String(r).replace(e, ""));
}
const lb = (r) => El(r, sb), cb = (r) => El(r, ab);
function Md(r) {
  const e = /* @__PURE__ */ Object.create(null);
  return q.forEach(r.toJSON(), (s, c) => {
    e[c] = cb(s);
  }), e;
}
const Qu = Symbol("internals");
function $o(r) {
  return r && String(r).trim().toLowerCase();
}
function os(r) {
  return r === !1 || r == null ? r : q.isArray(r) ? r.map(os) : lb(String(r));
}
function ub(r) {
  const e = /* @__PURE__ */ Object.create(null), s = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let c;
  for (; c = s.exec(r); )
    e[c[1]] = c[2];
  return e;
}
const fb = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function Na(r) {
  let e = 0, s = r.length;
  for (; e < s; ) {
    const c = r.charCodeAt(e);
    if (c !== 9 && c !== 32)
      break;
    e += 1;
  }
  for (; s > e; ) {
    const c = r.charCodeAt(s - 1);
    if (c !== 9 && c !== 32)
      break;
    s -= 1;
  }
  return e === 0 && s === r.length ? r : r.slice(e, s);
}
function db(r) {
  const e = r.length - 1;
  if (e < 1 || r.charCodeAt(0) !== 34 || r.charCodeAt(e) !== 34)
    return r;
  let s = "";
  for (let c = 1; c < e; c++) {
    const u = r.charCodeAt(c);
    if (u === 34 || u === 92 && (c += 1, c >= e))
      return r;
    s += r[c];
  }
  return s;
}
function pb(r) {
  const e = /* @__PURE__ */ Object.create(null), s = String(r);
  let c = 0, u = !1, h = !1;
  function b(_) {
    const w = Na(s.slice(c, _)), S = w.indexOf("=");
    if (S < 1)
      return;
    const A = Na(w.slice(0, S));
    if (!fb.test(A))
      return;
    const x = A.toLowerCase();
    if (x === "__proto__" || x === "constructor" || x === "prototype")
      return;
    const D = Na(w.slice(S + 1));
    e[x] = db(D);
  }
  for (let _ = 0; _ < s.length; _++) {
    const w = s.charCodeAt(_);
    u ? h ? h = !1 : w === 92 ? h = !0 : w === 34 && (u = !1) : w === 34 ? u = !0 : (w === 44 || w === 59) && (b(_), c = _ + 1);
  }
  return b(s.length), e;
}
const hb = (r) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(r.trim());
function Pa(r, e, s, c, u) {
  if (q.isFunction(c))
    return c.call(this, e, s);
  if (u && (e = s), !!q.isString(e)) {
    if (q.isString(c))
      return e.indexOf(c) !== -1;
    if (q.isRegExp(c))
      return c.test(e);
  }
}
function mb(r) {
  return r.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (e, s, c) => s.toUpperCase() + c);
}
function gb(r, e) {
  const s = q.toCamelCase(" " + e);
  ["get", "set", "has"].forEach((c) => {
    Object.defineProperty(r, c + s, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(u, h, b) {
        return this[c].call(this, e, u, h, b);
      },
      configurable: !0
    });
  });
}
let pn = class {
  constructor(e) {
    e && this.set(e);
  }
  set(e, s, c) {
    const u = this;
    function h(_, w, S) {
      const A = $o(w);
      if (!A)
        return;
      const x = q.findKey(u, A);
      (!x || u[x] === void 0 || S === !0 || S === void 0 && u[x] !== !1) && (u[x || w] = os(_));
    }
    const b = (_, w) => q.forEach(_, (S, A) => h(S, A, w));
    if (q.isPlainObject(e) || e instanceof this.constructor)
      b(e, s);
    else if (q.isString(e) && (e = e.trim()) && !hb(e))
      b(ob(e), s);
    else if (q.isObject(e) && q.isSafeIterable(e)) {
      let _ = /* @__PURE__ */ Object.create(null), w, S;
      for (const A of e) {
        if (!q.isArray(A))
          throw new TypeError("Object iterator must return a key-value pair");
        S = A[0], q.hasOwnProp(_, S) ? (w = _[S], _[S] = q.isArray(w) ? [...w, A[1]] : [w, A[1]]) : _[S] = A[1];
      }
      b(_, s);
    } else
      e != null && h(s, e, c);
    return this;
  }
  get(e, s) {
    if (e = $o(e), e) {
      const c = q.findKey(this, e);
      if (c) {
        const u = this[c];
        if (!s)
          return u;
        if (s === !0)
          return ub(u);
        if (q.isFunction(s))
          return s.call(this, u, c);
        if (q.isRegExp(s))
          return s.exec(u);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(e, s) {
    if (e = $o(e), e) {
      const c = q.findKey(this, e);
      return !!(c && this[c] !== void 0 && (!s || Pa(this, this[c], c, s)));
    }
    return !1;
  }
  delete(e, s) {
    const c = this;
    let u = !1;
    function h(b) {
      if (b = $o(b), b) {
        const _ = q.findKey(c, b);
        _ && (!s || Pa(c, c[_], _, s)) && (delete c[_], u = !0);
      }
    }
    return q.isArray(e) ? e.forEach(h) : h(e), u;
  }
  clear(e) {
    const s = Object.keys(this);
    let c = s.length, u = !1;
    for (; c--; ) {
      const h = s[c];
      (!e || Pa(this, this[h], h, e, !0)) && (delete this[h], u = !0);
    }
    return u;
  }
  normalize(e) {
    const s = this, c = {};
    return q.forEach(this, (u, h) => {
      const b = q.findKey(c, h);
      if (b) {
        s[b] = os(u), delete s[h];
        return;
      }
      const _ = e ? mb(h) : String(h).trim();
      _ !== h && delete s[h], s[_] = os(u), c[_] = !0;
    }), this;
  }
  concat(...e) {
    return this.constructor.concat(this, ...e);
  }
  toJSON(e) {
    const s = /* @__PURE__ */ Object.create(null);
    return q.forEach(this, (c, u) => {
      c != null && c !== !1 && (s[u] = e && q.isArray(c) ? c.join(", ") : c);
    }), s;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([e, s]) => e + ": " + s).join(`
`);
  }
  getSetCookie() {
    const e = this.get("set-cookie");
    return q.isArray(e) ? e : e == null || e === !1 ? [] : [e];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(e) {
    return e instanceof this ? e : new this(e);
  }
  static parseParameters(e) {
    return pb(e);
  }
  static concat(e, ...s) {
    const c = new this(e);
    return s.forEach((u) => c.set(u)), c;
  }
  static accessor(e) {
    const c = (this[Qu] = this[Qu] = {
      accessors: {}
    }).accessors, u = this.prototype;
    function h(b) {
      const _ = $o(b);
      c[_] || (gb(u, b), c[_] = !0);
    }
    return q.isArray(e) ? e.forEach(h) : h(e), this;
  }
};
pn.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
q.reduceDescriptors(pn.prototype, ({ value: r }, e) => {
  let s = e[0].toUpperCase() + e.slice(1);
  return {
    get: () => r,
    set(c) {
      this[s] = c;
    }
  };
});
q.freezeMethods(pn);
const us = "[REDACTED ****]";
function bb(r) {
  if (q.hasOwnProp(r, "toJSON"))
    return !0;
  let e = Object.getPrototypeOf(r);
  for (; e && e !== Object.prototype; ) {
    if (q.hasOwnProp(e, "toJSON"))
      return !0;
    e = Object.getPrototypeOf(e);
  }
  return !1;
}
function _b(r, e) {
  const s = new Set(e.map((h) => String(h).toLowerCase())), c = [], u = (h) => {
    if (h === null || typeof h != "object" || q.isBuffer(h)) return h;
    if (c.indexOf(h) !== -1) return;
    h instanceof pn && (h = h.toJSON()), c.push(h);
    let b;
    if (q.isArray(h))
      b = [], h.forEach((_, w) => {
        const S = u(_);
        q.isUndefined(S) || (b[w] = S);
      });
    else {
      if (!q.isPlainObject(h) && bb(h))
        return c.pop(), h;
      b = /* @__PURE__ */ Object.create(null);
      for (const [_, w] of Object.entries(h)) {
        const S = s.has(_.toLowerCase()) ? us : u(w);
        q.isUndefined(S) || (b[_] = S);
      }
    }
    return c.pop(), b;
  };
  return u(r);
}
function Zu(r) {
  try {
    return String(r);
  } catch {
    return "";
  }
}
function vb(r) {
  return r.errors.map((s) => {
    try {
      return s && s.message ? Zu(s.message) : Zu(s);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || r.name || "AggregateError";
}
let Ot = class Ad extends Error {
  static from(e, s, c, u, h, b) {
    let _ = e.message;
    !_ && q.isArray(e.errors) && e.errors.length && (_ = vb(e));
    const w = new Ad(_, s || e.code, c, u, h);
    return Object.defineProperty(w, "cause", {
      __proto__: null,
      value: e,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), w.name = e.name, e.status != null && w.status == null && (w.status = e.status), b && Object.assign(w, b), w;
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
  constructor(e, s, c, u, h) {
    super(e), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: e,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, s && (this.code = s), c && (this.config = c), u && (this.request = u), h && (this.response = h, this.status = h.status);
  }
  toJSON() {
    const e = this.config, s = e && q.hasOwnProp(e, "redact") ? e.redact : void 0, c = q.isArray(s) && s.length > 0 ? _b(e, s) : q.toJSONObject(e);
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
      config: c,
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
const yb = null, Td = 100;
function el(r) {
  return q.isPlainObject(r) || q.isArray(r);
}
function Rd(r) {
  return q.endsWith(r, "[]") ? r.slice(0, -2) : r;
}
function Oa(r, e, s) {
  return r ? r.concat(e).map(function(u, h) {
    return u = Rd(u), !s && h ? "[" + u + "]" : u;
  }).join(s ? "." : "") : e;
}
function wb(r) {
  return q.isArray(r) && !r.some(el);
}
const Eb = q.toFlatObject(q, {}, null, function(e) {
  return /^is[A-Z]/.test(e);
});
function ws(r, e, s) {
  if (!q.isObject(r))
    throw new TypeError("target must be an object");
  e = e || new FormData();
  const c = (L, it) => {
    const G = q.getSafeProp(s, L);
    return q.isUndefined(G) ? it : G;
  }, u = c("metaTokens", !0), h = c("visitor") || W, b = c("dots", !1), _ = c("indexes", !1), w = c("Blob") || typeof Blob < "u" && Blob, S = c("maxDepth", Td), A = w && q.isSpecCompliantForm(e), x = [];
  if (!q.isFunction(h))
    throw new TypeError("visitor must be a function");
  function D(L) {
    if (L === null) return "";
    if (q.isDate(L))
      return L.toISOString();
    if (q.isBoolean(L))
      return L.toString();
    if (!A && q.isBlob(L))
      throw new Ot("Blob is not supported. Use a Buffer instead.");
    if (q.isArrayBuffer(L) || q.isTypedArray(L)) {
      if (A && typeof w == "function")
        return new w([L]);
      throw new Ot(
        "Blob is not supported. Use a Buffer instead.",
        Ot.ERR_NOT_SUPPORT
      );
    }
    return L;
  }
  function Q(L) {
    if (L > S)
      throw new Ot(
        "Object is too deeply nested (" + L + " levels). Max depth: " + S,
        Ot.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function rt(L, it) {
    if (S === 1 / 0)
      return JSON.stringify(L);
    const G = [];
    return JSON.stringify(L, function(nt, z) {
      if (!q.isObject(z))
        return z;
      for (; G.length && G[G.length - 1] !== this; )
        G.pop();
      return G.push(z), Q(it + G.length - 1), z;
    });
  }
  function W(L, it, G) {
    let ot = L;
    if (q.isReactNative(e) && q.isReactNativeBlob(L))
      return e.append(Oa(G, it, b), D(L)), !1;
    if (L && !G && typeof L == "object") {
      if (q.endsWith(it, "{}"))
        it = u ? it : it.slice(0, -2), L = rt(L, 1);
      else if (q.isArray(L) && wb(L) || (q.isFileList(L) || q.endsWith(it, "[]")) && (ot = q.toArray(L)))
        return it = Rd(it), ot.forEach(function(z, K) {
          !(q.isUndefined(z) || z === null) && e.append(
            // eslint-disable-next-line no-nested-ternary
            _ === !0 ? Oa([it], K, b) : _ === null ? it : it + "[]",
            D(z)
          );
        }), !1;
    }
    return el(L) ? !0 : (e.append(Oa(G, it, b), D(L)), !1);
  }
  const et = Object.assign(Eb, {
    defaultVisitor: W,
    convertValue: D,
    isVisitable: el
  });
  function R(L, it, G = 0) {
    if (!q.isUndefined(L)) {
      if (Q(G), x.indexOf(L) !== -1)
        throw new Error("Circular reference detected in " + it.join("."));
      x.push(L), q.forEach(L, function(nt, z) {
        (!(q.isUndefined(nt) || nt === null) && h.call(e, nt, q.isString(z) ? z.trim() : z, it, et)) === !0 && R(nt, it ? it.concat(z) : [z], G + 1);
      }), x.pop();
    }
  }
  if (!q.isObject(r))
    throw new TypeError("data must be an object");
  return R(r), e;
}
function tf(r) {
  const e = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
  };
  return encodeURIComponent(r).replace(/[!'()~]|%20/g, function(c) {
    return e[c];
  });
}
function Sl(r, e) {
  this._pairs = [], r && ws(r, this, e);
}
const Nd = Sl.prototype;
Nd.append = function(e, s) {
  this._pairs.push([e, s]);
};
Nd.toString = function(e) {
  const s = e ? (c) => e.call(this, c, tf) : tf;
  return this._pairs.map(function(u) {
    return s(u[0]) + "=" + s(u[1]);
  }, "").join("&");
};
function Sb(r) {
  return encodeURIComponent(r).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Pd(r, e, s) {
  if (!e)
    return r;
  r = r || "";
  const c = q.isFunction(s) ? {
    serialize: s
  } : s, u = q.getSafeProp(c, "encode") || Sb, h = q.getSafeProp(c, "serialize");
  let b;
  if (h ? b = h(e, c) : b = q.isURLSearchParams(e) ? e.toString() : new Sl(e, c).toString(u), b) {
    const _ = r.indexOf("#");
    _ !== -1 && (r = r.slice(0, _)), r += (r.indexOf("?") === -1 ? "?" : "&") + b;
  }
  return r;
}
const Uo = Symbol("internals");
function Od(r) {
  return r ? r.length : 0;
}
function ef(r) {
  if (r)
    for (; r.length && r[r.length - 1] === null; )
      r.pop();
}
function zo(r, e) {
  const s = r.handlers, c = Od(s);
  s !== e.handlersRef ? (e.handlersRef = s, e.handlerEntries.clear()) : c !== e.handlersLength && (c ? e.handlerEntries.forEach(function(h, b) {
    s[h.index] !== h.handler && e.handlerEntries.delete(b);
  }) : e.handlerEntries.clear()), e.handlersLength = c;
}
class nf {
  constructor() {
    this.handlers = [], this[Uo] = {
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
  use(e, s, c) {
    const u = {
      fulfilled: e,
      rejected: s,
      synchronous: c ? c.synchronous : !1,
      runWhen: c ? c.runWhen : null
    }, h = this[Uo];
    this.handlers == null && (this.handlers = []), zo(this, h);
    const b = h.nextId++;
    return this.handlers.push(u), h.handlerEntries.set(b, {
      handler: u,
      index: this.handlers.length - 1
    }), h.handlersLength = this.handlers.length, b;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(e) {
    const s = this[Uo];
    zo(this, s);
    const c = s.handlerEntries.get(e);
    if (c) {
      if (s.handlerEntries.delete(e), this.handlers[c.index] !== c.handler)
        return;
      this.handlers[c.index] = null, s.iterationDepth || (ef(this.handlers), s.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], zo(this, this[Uo]));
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
  forEach(e) {
    const s = this[Uo];
    zo(this, s), s.iterationDepth++;
    try {
      q.forEach(this.handlers, function(u) {
        u !== null && e(u);
      });
    } finally {
      --s.iterationDepth || (zo(this, s), ef(this.handlers), s.handlersLength = Od(this.handlers));
    }
  }
}
const kl = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, kb = typeof URLSearchParams < "u" ? URLSearchParams : Sl, xb = typeof FormData < "u" ? FormData : null, Cb = typeof Blob < "u" ? Blob : null, Mb = {
  isBrowser: !0,
  classes: {
    URLSearchParams: kb,
    FormData: xb,
    Blob: Cb
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, xl = typeof window < "u" && typeof document < "u", nl = typeof navigator == "object" && navigator || void 0, Ab = xl && (!nl || ["ReactNative", "NativeScript", "NS"].indexOf(nl.product) < 0), Tb = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Rb = xl && window.location.href || "http://localhost", Nb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: xl,
  hasStandardBrowserEnv: Ab,
  hasStandardBrowserWebWorkerEnv: Tb,
  navigator: nl,
  origin: Rb
}, Symbol.toStringTag, { value: "Module" })), tn = {
  ...Nb,
  ...Mb
};
function Pb(r, e) {
  return ws(r, new tn.classes.URLSearchParams(), {
    visitor: function(s, c, u, h) {
      return tn.isNode && q.isBuffer(s) ? (this.append(c, s.toString("base64")), !1) : h.defaultVisitor.apply(this, arguments);
    },
    ...e
  });
}
const rf = Td;
function Id(r) {
  if (r > rf)
    throw new Ot(
      "FormData field is too deeply nested (" + r + " levels). Max depth: " + rf,
      Ot.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function Ob(r) {
  const e = [], s = /[^.[\]]+|\[([^.[\]]*)]/g;
  let c;
  for (; (c = s.exec(r)) !== null; )
    Id(e.length), e.push(c[0] === "[]" ? "" : c[1] || c[0]);
  return e;
}
function Ib(r) {
  const e = {}, s = Object.keys(r);
  let c;
  const u = s.length;
  let h;
  for (c = 0; c < u; c++)
    h = s[c], e[h] = r[h];
  return e;
}
function Ld(r) {
  function e(s, c, u, h) {
    Id(h);
    let b = s[h++];
    if (b === "__proto__") return !0;
    const _ = Number.isFinite(+b), w = h >= s.length;
    return b = !b && q.isArray(u) ? u.length : b, w ? (q.hasOwnProp(u, b) ? u[b] = q.isArray(u[b]) ? u[b].concat(c) : [u[b], c] : u[b] = c, !_) : ((!q.hasOwnProp(u, b) || !q.isObject(u[b])) && (u[b] = []), e(s, c, u[b], h) && q.isArray(u[b]) && (u[b] = Ib(u[b])), !_);
  }
  if (q.isFormData(r) && q.isFunction(r.entries)) {
    const s = {};
    return q.forEachEntry(r, (c, u) => {
      e(Ob(c), u, s, 0);
    }), s;
  }
  return null;
}
const Dd = Object.freeze([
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
]), po = (r, e) => r != null && q.hasOwnProp(r, e) ? r[e] : void 0;
function Lb(r, e, s) {
  if (q.isString(r))
    try {
      return (e || JSON.parse)(r), q.trim(r);
    } catch (c) {
      if (c.name !== "SyntaxError")
        throw c;
    }
  return (s || JSON.stringify)(r);
}
const Qo = {
  transitional: kl,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(e, s) {
      const c = s.getContentType() || "", u = c.indexOf("application/json") > -1, h = q.isObject(e);
      if (h && q.isHTMLForm(e) && (e = new FormData(e)), q.isFormData(e))
        return u ? JSON.stringify(Ld(e)) : e;
      if (q.isArrayBuffer(e) || q.isBuffer(e) || q.isStream(e) || q.isFile(e) || q.isBlob(e) || q.isReadableStream(e))
        return e;
      if (q.isArrayBufferView(e))
        return e.buffer;
      if (q.isURLSearchParams(e))
        return s.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), e.toString();
      let _;
      if (h) {
        const w = po(this, "formSerializer");
        if (c.indexOf("application/x-www-form-urlencoded") > -1)
          return Pb(e, w).toString();
        if ((_ = q.isFileList(e)) || c.indexOf("multipart/form-data") > -1) {
          const S = po(this, "env"), A = S && S.FormData;
          return ws(
            _ ? { "files[]": e } : e,
            A && new A(),
            w
          );
        }
      }
      return h || u ? (s.setContentType("application/json", !1), Lb(e)) : e;
    }
  ],
  transformResponse: [
    function(e) {
      const s = po(this, "transitional") || Qo.transitional, c = s && s.forcedJSONParsing, u = po(this, "responseType"), h = u === "json";
      if (q.isResponse(e) || q.isReadableStream(e))
        return e;
      if (e && q.isString(e) && (c && !u || h)) {
        const _ = !(s && s.silentJSONParsing) && h;
        try {
          return JSON.parse(e, po(this, "parseReviver"));
        } catch (w) {
          if (_)
            throw w.name === "SyntaxError" ? Ot.from(w, Ot.ERR_BAD_RESPONSE, this, null, po(this, "response")) : w;
        }
      }
      return e;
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
    FormData: tn.classes.FormData,
    Blob: tn.classes.Blob
  },
  validateStatus: function(e) {
    return e >= 200 && e < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
q.forEach(Dd, (r) => {
  Qo.headers[r] = {};
});
function Ia(r, e) {
  const s = this || Qo, c = e || s, u = pn.from(c.headers);
  let h = c.data;
  return q.forEach(r, function(_) {
    h = _.call(s, h, u.normalize(), e ? e.status : void 0);
  }), u.normalize(), h;
}
function Fd(r) {
  return !!(r && r.__CANCEL__);
}
let Zo = class extends Ot {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(e, s, c) {
    super(e ?? "canceled", Ot.ERR_CANCELED, s, c), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function $d(r, e, s) {
  const c = s.config.validateStatus;
  !s.status || !c || c(s.status) ? r(s) : e(new Ot(
    "Request failed with status code " + s.status,
    s.status >= 400 && s.status < 500 ? Ot.ERR_BAD_REQUEST : Ot.ERR_BAD_RESPONSE,
    s.config,
    s.request,
    s
  ));
}
const Db = /[\t\n\r]/g;
function Ud(r) {
  if (typeof r != "string")
    return r;
  let e = 0;
  for (; e < r.length && r.charCodeAt(e) <= 32; )
    e++;
  return r.slice(e).replace(Db, "");
}
function La(r) {
  const e = /^([-+\w]{1,25}):(?:\/\/)?/.exec(r);
  return e && e[1] || "";
}
function Fb(r, e) {
  r = r || 10;
  const s = new Array(r), c = new Array(r);
  let u = 0, h = 0, b;
  return e = e !== void 0 ? e : 1e3, function(w) {
    const S = Date.now(), A = c[h];
    b || (b = S), s[u] = w, c[u] = S;
    let x = h, D = 0;
    for (; x !== u; )
      D += s[x++], x = x % r;
    if (u = (u + 1) % r, u === h && (h = (h + 1) % r), S - b < e)
      return;
    const Q = A && S - A;
    return Q ? Math.round(D * 1e3 / Q) : void 0;
  };
}
function $b(r, e) {
  let s = 0, c = 1e3 / e, u, h;
  const b = (A, x = Date.now()) => {
    s = x, u = null, h && (clearTimeout(h), h = null), r(...A);
  };
  return [(...A) => {
    const x = Date.now(), D = x - s;
    D >= c ? b(A, x) : (u = A, h || (h = setTimeout(() => {
      h = null, b(u);
    }, c - D)));
  }, () => u && b(u), (...A) => b(A)];
}
const fs = (r, e, s = 3) => {
  let c = 0;
  const u = Fb(50, 250);
  return $b((h) => {
    if (!h || !q.isNumber(h.loaded))
      return;
    const b = h.loaded, _ = h.lengthComputable ? h.total : void 0, w = Math.max(0, _ != null ? Math.min(b, _) : b), S = Math.max(0, w - c), A = u(S);
    c = Math.max(c, w);
    const x = {
      loaded: w,
      total: _,
      progress: _ ? w / _ : void 0,
      bytes: S,
      rate: A || void 0,
      estimated: A && _ ? (_ - w) / A : void 0,
      event: h,
      lengthComputable: _ != null,
      [e ? "download" : "upload"]: !0
    };
    r(x);
  }, s);
}, of = (r, e) => {
  const s = r != null;
  return [
    (c) => e[0]({
      lengthComputable: s,
      total: r,
      loaded: c
    }),
    e[1]
  ];
}, sf = (r, e = q.asap) => (...s) => e(() => r(...s)), Ub = tn.hasStandardBrowserEnv ? /* @__PURE__ */ ((r, e) => (s) => (s = new URL(s, tn.origin), r.protocol === s.protocol && r.host === s.host && (e || r.port === s.port)))(
  new URL(tn.origin),
  tn.navigator && /(msie|trident)/i.test(tn.navigator.userAgent)
) : () => !0, zb = tn.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(r, e, s, c, u, h, b) {
      if (typeof document > "u") return;
      const _ = [`${r}=${encodeURIComponent(e)}`];
      q.isNumber(s) && _.push(`expires=${new Date(s).toUTCString()}`), q.isString(c) && _.push(`path=${c}`), q.isString(u) && _.push(`domain=${u}`), h === !0 && _.push("secure"), q.isString(b) && _.push(`SameSite=${b}`), document.cookie = _.join("; ");
    },
    read(r) {
      if (typeof document > "u") return null;
      const e = document.cookie.split(";");
      for (let s = 0; s < e.length; s++) {
        const c = e[s].replace(/^\s+/, ""), u = c.indexOf("=");
        if (u !== -1 && c.slice(0, u) === r)
          try {
            return decodeURIComponent(c.slice(u + 1));
          } catch {
            return c.slice(u + 1);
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
function Bb(r) {
  return typeof r != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(r);
}
function jb(r, e) {
  if (!e)
    return r;
  let s = r.length;
  for (; s > 0 && r.charCodeAt(s - 1) === 47; )
    s--;
  return r.slice(0, s) + "/" + e.replace(/^\/+/, "");
}
const qb = /^https?:(?!\/\/)/i;
function Hb(r) {
  return r && r.replace(/(^|&)([^=&]*=)?[^&]+/g, (e, s, c = "") => `${s}${c}${us}`);
}
function Vb(r) {
  const e = r.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${us}@`), s = e.indexOf("#"), u = (s === -1 ? e : e.slice(0, s)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${us}`
  );
  return s === -1 ? u : `${u}#${Hb(e.slice(s + 1))}`;
}
function af(r, e) {
  if (typeof r == "string") {
    const s = Ud(r);
    if (qb.test(s))
      throw new Ot(
        `Invalid URL ${JSON.stringify(Vb(s))}: missing "//" after protocol`,
        Ot.ERR_INVALID_URL,
        e
      );
  }
}
function zd(r, e, s, c) {
  af(e, c);
  let u = !Bb(e);
  return r && (u || s === !1) ? (af(r, c), jb(r, e)) : e;
}
const lf = (r) => r instanceof pn ? { ...r } : r, Wb = (r) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(r).concat(
  Object.getOwnPropertySymbols(r).filter(
    (e) => Object.getOwnPropertyDescriptor(r, e).enumerable
  )
) : Object.keys(r);
function Yr(r, e) {
  r = r || {}, e = e || {};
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
  function c(A, x, D, Q) {
    return q.isPlainObject(A) && q.isPlainObject(x) ? q.merge.call({ caseless: Q }, A, x) : q.isPlainObject(x) ? q.merge({}, x) : q.isArray(x) ? x.slice() : x;
  }
  function u(A, x, D, Q) {
    if (q.isUndefined(x)) {
      if (!q.isUndefined(A))
        return c(void 0, A, D, Q);
    } else return c(A, x, D, Q);
  }
  function h(A, x) {
    if (!q.isUndefined(x))
      return c(void 0, x);
  }
  function b(A, x) {
    if (q.isUndefined(x)) {
      if (!q.isUndefined(A))
        return c(void 0, A);
    } else return c(void 0, x);
  }
  function _(A) {
    const x = q.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (!q.isUndefined(x))
      if (q.isPlainObject(x)) {
        if (q.hasOwnProp(x, A))
          return x[A];
      } else
        return;
    const D = q.hasOwnProp(r, "transitional") ? r.transitional : void 0;
    if (q.isPlainObject(D) && q.hasOwnProp(D, A))
      return D[A];
  }
  function w(A, x, D) {
    if (q.hasOwnProp(e, D))
      return c(A, x);
    if (q.hasOwnProp(r, D))
      return c(void 0, A);
  }
  const S = {
    url: h,
    method: h,
    data: h,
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
    headers: (A, x, D) => u(lf(A), lf(x), D, !0)
  };
  return q.forEach(Wb({ ...r, ...e }), function(x) {
    if (x === "__proto__" || x === "constructor" || x === "prototype") return;
    const D = q.hasOwnProp(S, x) ? S[x] : u, Q = q.hasOwnProp(r, x) ? r[x] : void 0, rt = q.hasOwnProp(e, x) ? e[x] : void 0, W = D(Q, rt, x);
    q.isUndefined(W) && D !== w || (s[x] = W);
  }), q.hasOwnProp(e, "validateStatus") && q.isUndefined(e.validateStatus) && _("validateStatusUndefinedResolves") === !1 && (q.hasOwnProp(r, "validateStatus") ? s.validateStatus = c(void 0, r.validateStatus) : delete s.validateStatus), s;
}
const Yb = ["content-type", "content-length"];
function Kb(r, e, s) {
  if (s !== "content-only") {
    r.set(e);
    return;
  }
  Object.entries(e || {}).forEach(([c, u]) => {
    Yb.includes(c.toLowerCase()) && r.set(c, u);
  });
}
const Xb = (r) => encodeURIComponent(r).replace(
  /%([0-9A-F]{2})/gi,
  (e, s) => String.fromCharCode(parseInt(s, 16))
);
function Bd(r) {
  const e = Yr({}, r), s = (D) => q.hasOwnProp(e, D) ? e[D] : void 0, c = s("data");
  let u = s("withXSRFToken");
  const h = s("xsrfHeaderName"), b = s("xsrfCookieName");
  let _ = s("headers");
  const w = s("auth"), S = s("baseURL"), A = s("allowAbsoluteUrls"), x = s("url");
  if (e.headers = _ = pn.from(_), e.url = Pd(
    zd(S, x, A, e),
    s("params"),
    s("paramsSerializer")
  ), w) {
    const D = q.getSafeProp(w, "username") || "", Q = q.getSafeProp(w, "password") || "";
    try {
      _.set(
        "Authorization",
        "Basic " + btoa(D + ":" + (Q ? Xb(Q) : ""))
      );
    } catch (rt) {
      throw Ot.from(rt, Ot.ERR_BAD_OPTION_VALUE, r);
    }
  }
  if (q.isFormData(c)) {
    const D = q.getSafeProp(c, "getHeaders");
    tn.hasStandardBrowserEnv || tn.hasStandardBrowserWebWorkerEnv || q.isReactNative(c) ? _.setContentType(void 0) : q.isFunction(D) && Kb(_, D.call(c), s("formDataHeaderPolicy"));
  }
  if (tn.hasStandardBrowserEnv && (q.isFunction(u) && (u = u(e)), u === !0 || u == null && Ub(e.url))) {
    const Q = h && b && zb.read(b);
    Q && _.set(h, Q);
  }
  return e;
}
const Gb = typeof XMLHttpRequest < "u", Jb = Gb && function(r) {
  return new Promise(function(s, c) {
    const u = Bd(r);
    let h = u.data;
    const b = pn.from(u.headers).normalize();
    let { responseType: _, onUploadProgress: w, onDownloadProgress: S } = u, A, x, D, Q, rt, W;
    function et() {
      Q && Q(), rt && rt(), u.cancelToken && u.cancelToken.unsubscribe(A), u.signal && u.signal.removeEventListener("abort", A);
    }
    let R = new XMLHttpRequest();
    R.open(u.method.toUpperCase(), u.url, !0), R.timeout = u.timeout;
    function L(G) {
      if (!R)
        return;
      if (R.status === 0 && (La(Ud(u.url)) || La(tn.origin)) !== "file" && !(R.responseURL && R.responseURL.startsWith("file:"))) {
        c(new Ot("Request aborted", Ot.ECONNABORTED, r, R)), et(), R = null;
        return;
      }
      try {
        G ? W && W(G) : rt && rt();
      } catch (K) {
        setTimeout(() => {
          throw K;
        });
      }
      if (!R)
        return;
      const ot = pn.from(
        "getAllResponseHeaders" in R && R.getAllResponseHeaders()
      ), z = {
        data: !_ || _ === "text" || _ === "json" ? R.responseText : R.response,
        status: R.status,
        statusText: R.statusText,
        headers: ot,
        config: r,
        request: R
      };
      $d(
        function(gt) {
          s(gt), et();
        },
        function(gt) {
          c(gt), et();
        },
        z
      ), R = null;
    }
    "onloadend" in R ? R.onloadend = L : R.onreadystatechange = function() {
      !R || R.readyState !== 4 || R.status === 0 && !(R.responseURL && R.responseURL.startsWith("file:")) || setTimeout(L);
    }, R.onabort = function() {
      R && (c(new Ot("Request aborted", Ot.ECONNABORTED, r, R)), et(), R = null);
    }, R.onerror = function(ot) {
      const nt = ot && ot.message ? ot.message : "Network Error", z = new Ot(nt, Ot.ERR_NETWORK, r, R);
      z.event = ot || null, c(z), et(), R = null;
    }, R.ontimeout = function() {
      let ot = u.timeout ? "timeout of " + u.timeout + "ms exceeded" : "timeout exceeded";
      const nt = u.transitional || kl;
      u.timeoutErrorMessage && (ot = u.timeoutErrorMessage), c(
        new Ot(
          ot,
          nt.clarifyTimeoutError ? Ot.ETIMEDOUT : Ot.ECONNABORTED,
          r,
          R
        )
      ), et(), R = null;
    }, h === void 0 && b.setContentType(null), "setRequestHeader" in R && q.forEach(Md(b), function(ot, nt) {
      R.setRequestHeader(nt, ot);
    }), q.isUndefined(u.withCredentials) || (R.withCredentials = !!u.withCredentials), _ && _ !== "json" && (R.responseType = u.responseType), S && ([D, rt, W] = fs(
      S,
      !0
    ), R.addEventListener("progress", D)), w && R.upload && ([x, Q] = fs(w), R.upload.addEventListener("progress", x), R.upload.addEventListener("loadend", Q)), (u.cancelToken || u.signal) && (A = (G) => {
      R && (c(!G || G.type ? new Zo(null, r, R) : G), R.abort(), et(), R = null);
    }, u.cancelToken && u.cancelToken.subscribe(A), u.signal && (u.signal.aborted ? A() : u.signal.addEventListener("abort", A)));
    const it = La(u.url);
    if (it && !tn.protocols.includes(it)) {
      c(
        new Ot(
          "Unsupported protocol " + it + ":",
          Ot.ERR_BAD_REQUEST,
          r
        )
      ), et();
      return;
    }
    R.send(h || null);
  });
}, Qb = (r, e) => {
  if (r = r ? r.filter(Boolean) : [], !e && !r.length)
    return;
  const s = new AbortController();
  let c = !1;
  const u = function(w) {
    if (!c) {
      c = !0, b();
      const S = w instanceof Error ? w : this.reason;
      s.abort(
        S instanceof Ot ? S : new Zo(S instanceof Error ? S.message : S)
      );
    }
  };
  let h = e && setTimeout(() => {
    h = null, u(new Ot(`timeout of ${e}ms exceeded`, Ot.ETIMEDOUT));
  }, e);
  const b = () => {
    r && (h && clearTimeout(h), h = null, r.forEach((w) => {
      w.unsubscribe ? w.unsubscribe(u) : w.removeEventListener("abort", u);
    }), r = null);
  };
  r.forEach((w) => {
    if (!c) {
      if (w.aborted) {
        u.call(w);
        return;
      }
      w.addEventListener("abort", u, { once: !0 });
    }
  });
  const { signal: _ } = s;
  return _.unsubscribe = () => q.asap(b), _;
}, Zb = function* (r, e) {
  let s = r.byteLength;
  if (s < e) {
    yield r;
    return;
  }
  let c = 0, u;
  for (; c < s; )
    u = c + e, yield r.slice(c, u), c = u;
}, t_ = async function* (r, e) {
  for await (const s of e_(r))
    yield* Zb(s, e);
}, e_ = async function* (r) {
  if (r[Symbol.asyncIterator]) {
    yield* r;
    return;
  }
  const e = r.getReader();
  try {
    for (; ; ) {
      const { done: s, value: c } = await e.read();
      if (s)
        break;
      yield c;
    }
  } finally {
    await e.cancel();
  }
}, cf = (r, e, s, c) => {
  const u = t_(r, e);
  let h = 0, b, _ = (w) => {
    b || (b = !0, c && c(w));
  };
  return new ReadableStream(
    {
      async pull(w) {
        try {
          const { done: S, value: A } = await u.next();
          if (S) {
            _(), w.close();
            return;
          }
          let x = A.byteLength;
          if (s) {
            let D = h += x;
            s(D);
          }
          w.enqueue(new Uint8Array(A));
        } catch (S) {
          throw _(S), S;
        }
      },
      cancel(w) {
        return _(w), u.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, uf = (r) => r >= 48 && r <= 57 || r >= 65 && r <= 70 || r >= 97 && r <= 102, jd = (r, e, s) => e + 2 < s && uf(r.charCodeAt(e + 1)) && uf(r.charCodeAt(e + 2)), ff = (r) => r <= 57 ? r - 48 : (r & 223) - 55, n_ = (r) => r >= 65 && r <= 90 || // A-Z
r >= 97 && r <= 122 || // a-z
r >= 48 && r <= 57 || // 0-9
r === 43 || // +
r === 47 || // /
r === 45 || // - (base64url)
r === 95, r_ = (r) => r === 9 || r === 10 || r === 12 || r === 13 || r === 32, o_ = (r) => {
  const e = Math.floor(r / 4), s = r % 4;
  return e * 3 + (s === 2 ? 1 : s === 3 ? 2 : 0);
}, i_ = (r) => {
  const e = r.length;
  let s = 0;
  return e > 0 && r.charCodeAt(e - 1) === 61 && (s++, e > 1 && r.charCodeAt(e - 2) === 61 && s++), Math.floor((e - s) * 3 / 4);
}, s_ = (r) => {
  const e = r.length;
  let s = 0, c = 0, u = !1;
  for (let h = 0; h < e; h++) {
    let b = r.charCodeAt(h);
    if (b === 37 && jd(r, h, e) && (b = ff(r.charCodeAt(h + 1)) * 16 + ff(r.charCodeAt(h + 2)), h += 2), !r_(b)) {
      if (b === 61) {
        c++;
        continue;
      }
      if (!n_(b) || c > 0) {
        u = !0;
        continue;
      }
      s++;
    }
  }
  return u || c > 2 || c > 0 && (s + c) % 4 !== 0 || s % 4 === 1 ? i_(r) : o_(s);
}, a_ = (r, e) => {
  if (!r || typeof r != "string" || !r.startsWith("data:")) return 0;
  const s = r.indexOf(",");
  if (s < 0) return 0;
  const c = r.slice(5, s), u = r.slice(s + 1);
  if (/;base64/i.test(c))
    return e(u);
  let b = 0;
  for (let _ = 0, w = u.length; _ < w; _++) {
    const S = u.charCodeAt(_);
    if (S === 37 && jd(u, _, w))
      b += 1, _ += 2;
    else if (S < 128)
      b += 1;
    else if (S < 2048)
      b += 2;
    else if (S >= 55296 && S <= 56319 && _ + 1 < w) {
      const A = u.charCodeAt(_ + 1);
      A >= 56320 && A <= 57343 ? (b += 4, _++) : b += 3;
    } else
      b += 3;
  }
  return b;
};
function l_(r) {
  const e = typeof r == "string" ? r.indexOf("#") : -1;
  return a_(
    e === -1 ? r : r.slice(0, e),
    s_
  );
}
const Cl = "1.20.0", df = 64 * 1024, c_ = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: Gi } = q, u_ = (r) => encodeURIComponent(r).replace(
  /%([0-9A-F]{2})/gi,
  (e, s) => String.fromCharCode(parseInt(s, 16))
), pf = (r) => {
  if (!q.isString(r))
    return r;
  try {
    return decodeURIComponent(r);
  } catch {
    return r;
  }
}, hf = (r, ...e) => {
  try {
    return !!r(...e);
  } catch {
    return !1;
  }
}, f_ = (r) => {
  const e = r.indexOf("://");
  let s = r;
  return e !== -1 && (s = s.slice(e + 3)), s.includes("@") || s.includes(":");
}, d_ = (r) => {
  const e = q.global !== void 0 && q.global !== null ? q.global : globalThis, { ReadableStream: s, TextEncoder: c } = e;
  r = q.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: e.Request,
      Response: e.Response
    },
    r
  );
  const { fetch: u, Request: h, Response: b } = r, _ = u ? Gi(u) : typeof fetch == "function", w = Gi(h), S = Gi(b);
  if (!_)
    return !1;
  const A = _ && Gi(s), x = _ && (typeof c == "function" ? /* @__PURE__ */ ((R) => (L) => R.encode(L))(new c()) : async (R) => new Uint8Array(await new h(R).arrayBuffer())), D = w && A && hf(() => {
    let R = !1;
    const L = new h(tn.origin, {
      body: new s(),
      method: "POST",
      get duplex() {
        return R = !0, "half";
      }
    }), it = L.headers.has("Content-Type");
    return L.body != null && L.body.cancel(), R && !it;
  }), Q = S && A && hf(() => q.isReadableStream(new b("").body)), rt = {
    stream: Q && ((R) => R.body)
  };
  _ && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((R) => {
    !rt[R] && (rt[R] = (L, it) => {
      let G = L && L[R];
      if (G)
        return G.call(L);
      throw new Ot(
        `Response type '${R}' is not supported`,
        Ot.ERR_NOT_SUPPORT,
        it
      );
    });
  });
  const W = async (R) => {
    if (R == null)
      return 0;
    if (q.isBlob(R))
      return R.size;
    if (q.isSpecCompliantForm(R))
      return (await new h(tn.origin, {
        method: "POST",
        body: R
      }).arrayBuffer()).byteLength;
    if (q.isArrayBufferView(R) || q.isArrayBuffer(R))
      return R.byteLength;
    if (q.isURLSearchParams(R) && (R = R + ""), q.isString(R))
      return (await x(R)).byteLength;
  }, et = async (R, L) => {
    const it = q.toFiniteNumber(R.getContentLength());
    return it ?? W(L);
  };
  return async (R) => {
    let {
      url: L,
      method: it,
      data: G,
      signal: ot,
      cancelToken: nt,
      timeout: z,
      onDownloadProgress: K,
      onUploadProgress: gt,
      responseType: lt,
      headers: ct,
      withCredentials: _t = "same-origin",
      fetchOptions: Rt,
      maxContentLength: xt,
      maxBodyLength: It,
      maxRedirects: jt
    } = Bd(R);
    const ue = q.isNumber(xt) && xt > -1, be = q.isNumber(It) && It > -1, fe = (Vt) => q.hasOwnProp(R, Vt) ? R[Vt] : void 0;
    let Jt = u || fetch;
    lt = lt ? (lt + "").toLowerCase() : "text";
    let Xt = Qb(
      [ot, nt && nt.toAbortSignal()],
      z
    ), ne = null;
    const Ft = Xt && Xt.unsubscribe && (() => {
      Xt.unsubscribe();
    });
    let Se, Ht = null;
    const ce = () => new Ot(
      "Request body larger than maxBodyLength limit",
      Ot.ERR_BAD_REQUEST,
      R,
      ne
    );
    try {
      let Vt;
      const Yt = fe("auth");
      if (Yt) {
        const Bt = q.getSafeProp(Yt, "username") || "", P = q.getSafeProp(Yt, "password") || "";
        Vt = {
          username: Bt,
          password: P
        };
      }
      if (f_(L)) {
        const Bt = new URL(L, tn.origin);
        if (!Vt && (Bt.username || Bt.password)) {
          const P = pf(Bt.username), U = pf(Bt.password);
          Vt = {
            username: P,
            password: U
          };
        }
        (Bt.username || Bt.password) && (Bt.username = "", Bt.password = "", L = Bt.href);
      }
      if (Vt && (ct.delete("authorization"), ct.set(
        "Authorization",
        "Basic " + btoa(u_((Vt.username || "") + ":" + (Vt.password || "")))
      )), ue && typeof L == "string" && L.startsWith("data:") && l_(L) > xt)
        throw new Ot(
          "maxContentLength size of " + xt + " exceeded",
          Ot.ERR_BAD_RESPONSE,
          R,
          ne
        );
      if (be && it !== "get" && it !== "head") {
        const Bt = await W(G);
        if (typeof Bt == "number" && isFinite(Bt) && (Se = Bt, Bt > It))
          throw ce();
      }
      const Zt = be && (q.isReadableStream(G) || q.isStream(G)), Oe = (Bt, P, U) => cf(
        Bt,
        df,
        (st) => {
          if (be && st > It)
            throw Ht = ce();
          P && P(st);
        },
        U
      );
      if (D && it !== "get" && it !== "head" && (gt || Zt)) {
        if (Se = Se ?? await et(ct, G), Se !== 0 || Zt) {
          let Bt = new h(L, {
            method: "POST",
            body: G,
            duplex: "half"
          }), P;
          if (q.isFormData(G) && (P = Bt.headers.get("content-type")) && ct.setContentType(P), Bt.body) {
            const [U, st] = gt && of(
              Se,
              fs(sf(gt))
            ) || [];
            G = Oe(Bt.body, U, st);
          }
        }
      } else if (Zt && !w && A && it !== "get" && it !== "head")
        G = Oe(G);
      else if (Zt && w && !D && it !== "get" && it !== "head")
        throw new Ot(
          "Stream request bodies are not supported by the current fetch implementation",
          Ot.ERR_NOT_SUPPORT,
          R,
          ne
        );
      q.isString(_t) || (_t = _t ? "include" : "omit");
      const Ke = w && "credentials" in h.prototype;
      if (q.isFormData(G)) {
        const Bt = ct.getContentType();
        Bt && /^multipart\/form-data/i.test(Bt) && !/boundary=/i.test(Bt) && ct.delete("content-type");
      }
      ct.set("User-Agent", "axios/" + Cl, !1);
      const $t = Rt == null ? Rt : Object.assign(/* @__PURE__ */ Object.create(null), Rt);
      $t && (delete $t.body, delete $t.headers, delete $t.method, delete $t.signal, delete $t.duplex, delete $t.credentials);
      const te = Object.assign(/* @__PURE__ */ Object.create(null), $t, {
        signal: Xt,
        method: it.toUpperCase(),
        headers: Md(ct.normalize()),
        body: G,
        duplex: "half",
        credentials: Ke ? _t : void 0
      });
      w && (q.forEach(c_, (Bt, P) => {
        te[P] === void 0 && (te[P] = Bt);
      }), te.signal === void 0 && (te.signal = null), te.body === void 0 && (te.body = null)), jt === 0 && (te.redirect = "manual", $t && ($t.redirect = "manual")), ne = w && new h(L, te);
      let Le = await (w ? Jt(ne, $t) : Jt(L, te));
      const He = pn.from(Le.headers);
      if (ue) {
        const Bt = q.toFiniteNumber(He.getContentLength());
        if (Bt != null && Bt > xt)
          throw new Ot(
            "maxContentLength size of " + xt + " exceeded",
            Ot.ERR_BAD_RESPONSE,
            R,
            ne
          );
      }
      const Ve = Q && (lt === "stream" || lt === "response");
      if (Q && Le.body && (K || ue || Ve && Ft)) {
        const Bt = {};
        ["status", "statusText", "headers"].forEach((ie) => {
          Bt[ie] = Le[ie];
        });
        const P = q.toFiniteNumber(He.getContentLength()), [U, st] = K && of(
          P,
          fs(sf(K), !0)
        ) || [];
        let Tt = 0;
        const Kt = (ie) => {
          if (ue && (Tt = ie, Tt > xt))
            throw new Ot(
              "maxContentLength size of " + xt + " exceeded",
              Ot.ERR_BAD_RESPONSE,
              R,
              ne
            );
          U && U(ie);
        };
        Le = new b(
          cf(Le.body, df, Kt, () => {
            st && st(), Ft && Ft();
          }),
          Bt
        );
      }
      lt = lt || "text";
      let we = await rt[q.findKey(rt, lt) || "text"](
        Le,
        R
      );
      if (ue && !Q && !Ve) {
        let Bt;
        if (we != null && (typeof we.byteLength == "number" ? Bt = we.byteLength : typeof we.size == "number" ? Bt = we.size : typeof we == "string" && (Bt = typeof c == "function" ? new c().encode(we).byteLength : we.length)), typeof Bt == "number" && Bt > xt)
          throw new Ot(
            "maxContentLength size of " + xt + " exceeded",
            Ot.ERR_BAD_RESPONSE,
            R,
            ne
          );
      }
      return !Ve && Ft && Ft(), await new Promise((Bt, P) => {
        $d(Bt, P, {
          data: we,
          headers: pn.from(Le.headers),
          status: Le.status,
          statusText: Le.statusText,
          config: R,
          request: ne
        });
      });
    } catch (Vt) {
      if (Ft && Ft(), Xt && Xt.aborted && Xt.reason instanceof Ot) {
        const Yt = Xt.reason;
        throw Yt.config = R, ne && (Yt.request = ne), Vt !== Yt && Object.defineProperty(Yt, "cause", {
          __proto__: null,
          value: Vt,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), Yt;
      }
      if (Ht)
        throw ne && !Ht.request && (Ht.request = ne), Ht;
      if (Vt instanceof Ot)
        throw ne && !Vt.request && (Vt.request = ne), Vt;
      if (Vt && Vt.name === "TypeError" && /Load failed|fetch/i.test(Vt.message)) {
        const Yt = new Ot(
          "Network Error",
          Ot.ERR_NETWORK,
          R,
          ne,
          Vt && Vt.response
        );
        throw Object.defineProperty(Yt, "cause", {
          __proto__: null,
          value: Vt.cause || Vt,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), Yt;
      }
      throw Ot.from(Vt, Vt && Vt.code, R, ne, Vt && Vt.response);
    }
  };
}, p_ = /* @__PURE__ */ new Map(), qd = (r) => {
  let e = r && r.env || {};
  const { fetch: s, Request: c, Response: u } = e, h = [c, u, s];
  let b = h.length, _ = b, w, S, A = p_;
  for (; _--; )
    w = h[_], S = A.get(w), S === void 0 && A.set(w, S = _ ? /* @__PURE__ */ new Map() : d_(e)), A = S;
  return S;
};
qd();
const Ml = {
  http: yb,
  xhr: Jb,
  fetch: {
    get: qd
  }
};
q.forEach(Ml, (r, e) => {
  if (r) {
    try {
      Object.defineProperty(r, "name", { __proto__: null, value: e });
    } catch {
    }
    Object.defineProperty(r, "adapterName", { __proto__: null, value: e });
  }
});
const mf = (r) => `- ${r}`, h_ = (r) => q.isFunction(r) || r === null || r === !1;
function m_(r, e) {
  r = q.isArray(r) ? r : [r];
  const { length: s } = r;
  let c, u;
  const h = {};
  for (let b = 0; b < s; b++) {
    c = r[b];
    let _;
    if (u = c, !h_(c) && (u = Ml[(_ = String(c)).toLowerCase()], u === void 0))
      throw new Ot(`Unknown adapter '${_}'`);
    if (u && (q.isFunction(u) || (u = u.get(e))))
      break;
    h[_ || "#" + b] = u;
  }
  if (!u) {
    const b = Object.entries(h).map(
      ([w, S]) => `adapter ${w} ` + (S === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let _ = s ? b.length > 1 ? `since :
` + b.map(mf).join(`
`) : " " + mf(b[0]) : "as no adapter specified";
    throw new Ot(
      "There is no suitable adapter to dispatch the request " + _,
      Ot.ERR_NOT_SUPPORT
    );
  }
  return u;
}
const Hd = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: m_,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Ml
};
function Da(r) {
  if (r.cancelToken && r.cancelToken.throwIfRequested(), r.signal && r.signal.aborted)
    throw new Zo(null, r);
}
function Fa(r) {
  const e = q.toSafeFlatObject(r);
  return Da(e), e.headers = pn.from(q.getSafeProp(e, "headers")), e.data = Ia.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Hd.getAdapter(e.adapter || Qo.adapter, e)(e).then(
    function(u) {
      Da(e), e.response = u;
      try {
        u.data = Ia.call(e, e.transformResponse, u);
      } finally {
        delete e.response;
      }
      return u.headers = pn.from(u.headers), u;
    },
    function(u) {
      if (!Fd(u) && (Da(e), u && u.response)) {
        e.response = u.response;
        try {
          u.response.data = Ia.call(
            e,
            e.transformResponse,
            u.response
          );
        } finally {
          delete e.response;
        }
        u.response.headers = pn.from(u.response.headers);
      }
      return Promise.reject(u);
    }
  );
}
const Es = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((r, e) => {
  Es[r] = function(c) {
    return typeof c === r || "a" + (e < 1 ? "n " : " ") + r;
  };
});
const gf = {};
Es.transitional = function(e, s, c) {
  function u(h, b) {
    return "[Axios v" + Cl + "] Transitional option '" + h + "'" + b + (c ? ". " + c : "");
  }
  return (h, b, _) => {
    if (e === !1)
      throw new Ot(
        u(b, " has been removed" + (s ? " in " + s : "")),
        Ot.ERR_DEPRECATED
      );
    return s && !gf[b] && (gf[b] = !0, console.warn(
      u(
        b,
        " has been deprecated since v" + s + " and will be removed in the near future"
      )
    )), e ? e(h, b, _) : !0;
  };
};
Es.spelling = function(e) {
  return (s, c) => (console.warn(`${c} is likely a misspelling of ${e}`), !0);
};
function g_(r, e, s) {
  if (typeof r != "object" || r === null)
    throw new Ot("options must be an object", Ot.ERR_BAD_OPTION_VALUE);
  const c = Object.keys(r);
  let u = c.length;
  for (; u-- > 0; ) {
    const h = c[u], b = Object.prototype.hasOwnProperty.call(e, h) ? e[h] : void 0;
    if (b) {
      const _ = r[h], w = _ === void 0 || b(_, h, r);
      if (w !== !0)
        throw new Ot(
          "option " + h + " must be " + w,
          Ot.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (s !== !0)
      throw new Ot("Unknown option " + h, Ot.ERR_BAD_OPTION);
  }
}
const is = {
  assertOptions: g_,
  validators: Es
}, fn = is.validators;
let qr = class {
  constructor(e) {
    this.defaults = e || {}, this.interceptors = {
      request: new nf(),
      response: new nf()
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
  async request(e, s) {
    try {
      return await this._request(e, s);
    } catch (c) {
      if (c instanceof Error)
        try {
          let u = {};
          Error.captureStackTrace ? Error.captureStackTrace(u) : u = new Error();
          const h = u.stack;
          let b = "";
          if (typeof h == "string") {
            const _ = h.indexOf(`
`);
            b = _ === -1 ? "" : h.slice(_ + 1);
          }
          if (!c.stack)
            c.stack = b;
          else if (b) {
            const _ = b.indexOf(`
`), w = _ === -1 ? -1 : b.indexOf(`
`, _ + 1), S = w === -1 ? "" : b.slice(w + 1);
            String(c.stack).endsWith(S) || (c.stack += `
` + b);
          }
        } catch {
        }
      throw c;
    }
  }
  _request(e, s) {
    typeof e == "string" ? (s = s || {}, s.url = e) : s = e || {}, s = Yr(this.defaults, s);
    const { transitional: c, paramsSerializer: u, headers: h } = s;
    c !== void 0 && is.assertOptions(
      c,
      {
        silentJSONParsing: fn.transitional(fn.boolean),
        forcedJSONParsing: fn.transitional(fn.boolean),
        clarifyTimeoutError: fn.transitional(fn.boolean),
        legacyInterceptorReqResOrdering: fn.transitional(fn.boolean),
        advertiseZstdAcceptEncoding: fn.transitional(fn.boolean),
        validateStatusUndefinedResolves: fn.transitional(fn.boolean)
      },
      !1
    ), u != null && (q.isFunction(u) ? s.paramsSerializer = {
      serialize: u
    } : is.assertOptions(
      u,
      {
        encode: fn.function,
        serialize: fn.function
      },
      !0
    )), s.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? s.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : s.allowAbsoluteUrls = !0), is.assertOptions(
      s,
      {
        baseUrl: fn.spelling("baseURL"),
        withXsrfToken: fn.spelling("withXSRFToken")
      },
      !0
    ), s.method = (q.getSafeProp(s, "method") || q.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let b = h && q.merge(h.common, h[s.method]);
    h && q.forEach(Dd.concat("common"), (rt) => {
      delete h[rt];
    }), s.headers = pn.concat(b, h);
    const _ = [];
    let w = !0;
    this.interceptors.request.forEach(function(W) {
      if (typeof W.runWhen == "function" && W.runWhen(s) === !1)
        return;
      w = w && W.synchronous;
      const et = s.transitional || kl;
      et && et.legacyInterceptorReqResOrdering ? _.unshift(W.fulfilled, W.rejected) : _.push(W.fulfilled, W.rejected);
    });
    const S = [];
    this.interceptors.response.forEach(function(W) {
      S.push(W.fulfilled, W.rejected);
    });
    let A, x = 0, D;
    if (!w) {
      const rt = [Fa.bind(this), void 0];
      for (rt.unshift(..._), rt.push(...S), D = rt.length, A = Promise.resolve(s); x < D; )
        A = A.then(rt[x++], rt[x++]);
      return A;
    }
    D = _.length;
    let Q = s;
    for (; x < D; ) {
      const rt = _[x++], W = _[x++];
      try {
        Q = rt ? rt(Q) : Q;
      } catch (et) {
        if (!W) {
          A = Promise.reject(et);
          break;
        }
        try {
          const R = W.call(this, et);
          q.isThenable(R) && (A = Promise.resolve(R).then(
            () => Fa.call(this, Q)
          ));
        } catch (R) {
          A = Promise.reject(R);
        }
        break;
      }
    }
    if (!A)
      try {
        A = Fa.call(this, Q);
      } catch (rt) {
        A = Promise.reject(rt);
      }
    for (x = 0, D = S.length; x < D; )
      A = A.then(S[x++], S[x++]);
    return A;
  }
  getUri(e) {
    e = Yr(this.defaults, e);
    const s = zd(e.baseURL, e.url, e.allowAbsoluteUrls, e);
    return Pd(s, e.params, e.paramsSerializer);
  }
};
q.forEach(["delete", "get", "head", "options"], function(e) {
  qr.prototype[e] = function(s, c) {
    return this.request(
      Yr(c || {}, {
        method: e,
        url: s,
        data: c && q.hasOwnProp(c, "data") ? c.data : void 0
      })
    );
  };
});
q.forEach(["post", "put", "patch", "query"], function(e) {
  function s(c) {
    return function(h, b, _) {
      return this.request(
        Yr(_ || {}, {
          method: e,
          headers: c ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: h,
          data: b
        })
      );
    };
  }
  qr.prototype[e] = s(), e !== "query" && (qr.prototype[e + "Form"] = s(!0));
});
let b_ = class Vd {
  constructor(e) {
    if (typeof e != "function")
      throw new TypeError("executor must be a function.");
    let s;
    this.promise = new Promise(function(h) {
      s = h;
    });
    const c = this;
    this.promise.then((u) => {
      if (!c._listeners) return;
      let h = c._listeners.length;
      for (; h-- > 0; )
        c._listeners[h](u);
      c._listeners = null;
    }), this.promise.then = (u) => {
      let h;
      const b = new Promise((_) => {
        c.subscribe(_), h = _;
      }).then(u);
      return b.cancel = function() {
        c.unsubscribe(h);
      }, b;
    }, e(function(h, b, _) {
      c.reason || (c.reason = new Zo(h, b, _), s(c.reason));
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
  subscribe(e) {
    if (this.reason) {
      e(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(e) : this._listeners = [e];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(e) {
    if (!this._listeners)
      return;
    const s = this._listeners.indexOf(e);
    s !== -1 && this._listeners.splice(s, 1);
  }
  toAbortSignal() {
    const e = new AbortController(), s = (c) => {
      e.abort(c);
    };
    return this.subscribe(s), e.signal.unsubscribe = () => this.unsubscribe(s), e.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let e;
    return {
      token: new Vd(function(u) {
        e = u;
      }),
      cancel: e
    };
  }
};
function __(r) {
  return function(s) {
    return r.apply(null, s);
  };
}
function v_(r) {
  return q.isObject(r) && r.isAxiosError === !0;
}
const ss = {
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
Object.entries(ss).forEach(([r, e]) => {
  ss[e] === void 0 && (ss[e] = r);
});
function Wd(r) {
  const e = new qr(r), s = gd(qr.prototype.request, e);
  return q.extend(s, qr.prototype, e, { allOwnKeys: !0 }), q.extend(s, e, null, { allOwnKeys: !0 }), s.create = function(u) {
    return Wd(Yr(r, u));
  }, s;
}
const $e = Wd(Qo);
$e.Axios = qr;
$e.CanceledError = Zo;
$e.CancelToken = b_;
$e.isCancel = Fd;
$e.VERSION = Cl;
$e.toFormData = ws;
$e.AxiosError = Ot;
$e.Cancel = $e.CanceledError;
$e.all = function(e) {
  return Promise.all(e);
};
$e.spread = __;
$e.isAxiosError = v_;
$e.mergeConfig = Yr;
$e.AxiosHeaders = pn;
$e.formToJSON = (r) => Ld(q.isHTMLForm(r) ? new FormData(r) : r);
$e.getAdapter = Hd.getAdapter;
$e.HttpStatusCode = ss;
$e.default = $e;
const {
  Axios: lE,
  AxiosError: cE,
  CanceledError: uE,
  isCancel: fE,
  CancelToken: dE,
  VERSION: pE,
  all: hE,
  Cancel: mE,
  isAxiosError: gE,
  spread: bE,
  toFormData: _E,
  AxiosHeaders: vE,
  HttpStatusCode: yE,
  formToJSON: wE,
  getAdapter: EE,
  mergeConfig: SE,
  create: kE
} = $e, Ss = $e.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function bf() {
  const r = "csrftoken=", s = decodeURIComponent(document.cookie).split(";");
  for (let c of s)
    if (c = c.trim(), c.indexOf(r) === 0)
      return c.substring(r.length);
  return "";
}
Ss.interceptors.request.use(
  (r) => r,
  (r) => Promise.reject(r)
);
Ss.interceptors.response.use(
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
function _f(r, e = {}) {
  const s = Za(r), c = Be(null), u = Be(null), h = Be(!0), b = Ss.get(s, {
    headers: e
  }).then((_) => (u.value = _.data, h.value = !1, { loading: h, backendError: c, responseData: u })).catch((_) => (c.value = _, h.value = !1, { loading: h, backendError: c, responseData: u }));
  return {
    loading: h,
    backendError: c,
    responseData: u,
    then: (_, w) => b.then(_, w)
  };
}
function vf(r, e, s = {}) {
  const c = Za(r), u = Be(null), h = Be(null), b = Be(!0), _ = Ss.post(c, Za(e), {
    headers: s
  }).then((w) => (h.value = w.data, b.value = !1, { loading: b, backendError: u, responseData: h })).catch((w) => (u.value = w, b.value = !1, { loading: b, backendError: u, responseData: h }));
  return {
    loading: b,
    backendError: u,
    responseData: h,
    then: (w, S) => _.then(w, S)
  };
}
const ho = {
  async wspost(r, e, s = {}) {
    const c = {
      Authorization: "Bearer " + window.service_token
    }, { loading: u, backendError: h, responseData: b } = await vf(
      window.service_url + r,
      e,
      { ...c, ...s }
    );
    if (h.value)
      throw new Error(h.value);
    return { loading: u, responseData: b };
  },
  async wsget(r, e = {}) {
    const s = {
      Authorization: "Bearer " + window.service_token
    }, { loading: c, backendError: u, responseData: h } = await _f(
      window.service_url + r,
      { ...s, ...e }
    );
    if (u.value)
      throw new Error(u.value);
    return { loading: c, responseData: h };
  },
  async post(r, e, s = {}) {
    const c = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": bf(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: u, backendError: h, responseData: b } = await vf(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + r,
      e,
      { ...c, ...s }
    );
    if (h.value)
      throw new Error(h.value);
    return { loading: u, responseData: b };
  },
  async get(r, e = {}) {
    const s = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": bf(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: c, backendError: u, responseData: h } = await _f(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + r,
      { ...s, ...e }
    );
    if (u.value)
      throw new Error(u.value);
    return { loading: c, responseData: h };
  }
}, $a = (r) => r && typeof r == "object" && !Array.isArray(r), rl = (r, ...e) => {
  if (!e.length) return r;
  const s = e.shift();
  if ($a(r) && $a(s))
    for (const c in s)
      $a(s[c]) ? (r[c] || Object.assign(r, { [c]: {} }), rl(r[c], s[c])) : Object.assign(r, { [c]: s[c] });
  return rl(r, ...e);
}, y_ = rl(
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
const ds = typeof window < "u", _r = (r, e = !1) => e ? Symbol.for(r) : Symbol(r), w_ = (r, e, s) => E_({ l: r, k: e, s }), E_ = (r) => JSON.stringify(r).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), je = (r) => typeof r == "number" && isFinite(r), Yd = (r) => Tl(r) === "[object Date]", ps = (r) => Tl(r) === "[object RegExp]", Al = (r) => Pe(r) && Object.keys(r).length === 0, qe = Object.assign, S_ = Object.create, ge = (r = null) => S_(r);
let yf;
const ks = () => yf || (yf = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : ge()), k_ = Object.prototype.hasOwnProperty;
function Hn(r, e) {
  return k_.call(r, e);
}
function ze(r, e) {
  const s = r[e];
  return Hn(r, e) ? s : void 0;
}
function Kd(r) {
  return Hn(Object.prototype, r);
}
const Re = Array.isArray, Ee = (r) => typeof r == "function", Lt = (r) => typeof r == "string", Te = (r) => typeof r == "boolean", le = (r) => r !== null && typeof r == "object", x_ = (r) => le(r) && Ee(r.then) && Ee(r.catch), Xd = Object.prototype.toString, Tl = (r) => Xd.call(r), Pe = (r) => Tl(r) === "[object Object]", Gd = (r) => r == null ? "" : Re(r) || Pe(r) && r.toString === Xd ? JSON.stringify(r, null, 2) : String(r);
function Rl(r, e = "") {
  return r.reduce((s, c, u) => u === 0 ? s + c : s + e + c, "");
}
function C_(r, e) {
  typeof console < "u" && (console.warn("[intlify] " + r), e && console.warn(e.stack));
}
function xs(r) {
  return r.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function M_(r) {
  return r.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Jd = /^javascript:/i, A_ = /^data:/i, T_ = /^(?:href|xlink:href|src|data|action|formaction)$/i, R_ = /^use$/i, N_ = /^(?:href|xlink:href)$/i, Qd = /&#(?:x([0-9a-f]+)|(\d+));?/gi, P_ = /&(?:Tab|NewLine);/g, O_ = /&colon;?/gi, I_ = /[\u0000-\u0020\u007f-\u009f]/g, L_ = /^on\w/i, D_ = /^srcdoc$/i, F_ = /^(?:base|animate|set|script|plaintext)$/i, $_ = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, Ua = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, za = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, Ji = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function Zd(r, e, s) {
  const c = e || s;
  if (!c)
    return r;
  const u = Number.parseInt(c, e ? 16 : 10);
  return u <= 127 ? String.fromCharCode(u) : r;
}
function tp(r) {
  return r.replace(Qd, Zd).replace(P_, "").replace(O_, ":").replace(I_, "");
}
function U_(r) {
  return Jd.test(tp(r));
}
function z_(r) {
  const e = /url\s*\(/gi;
  let s = "", c = 0, u;
  for (; (u = e.exec(r)) !== null; ) {
    const h = u.index, b = e.lastIndex - 1;
    let _ = b + 1, w = 1, S = null;
    for (; _ < r.length; _++) {
      const D = r[_];
      if (S) {
        D === S && (S = null);
        continue;
      }
      if (D === '"' || D === "'")
        S = D;
      else if (D === "(")
        w++;
      else if (D === ")" && (w--, w === 0))
        break;
    }
    if (w !== 0)
      break;
    const A = r.slice(b + 1, _).trim(), x = A.startsWith('"') && A.endsWith('"') || A.startsWith("'") && A.endsWith("'") ? A.slice(1, -1).trim() : A;
    s += r.slice(c, h), s += U_(x) ? "url(about:blank)" : r.slice(h, _ + 1), c = _ + 1;
  }
  return s + r.slice(c);
}
function ep(r, e, s = "") {
  if (T_.test(r)) {
    const u = tp(e);
    if (Jd.test(u) || A_.test(u) && N_.test(r) && R_.test(s))
      return "about:blank";
  }
  const c = r.toLowerCase() === "style" ? z_(e) : e;
  return M_(c);
}
function Ur(r) {
  return r.replace(/</g, "&lt;");
}
function B_(r, e, s, c, u) {
  let h = e;
  if (L_.test(e) ? (u.eventHandler = !0, h = `&#111;n${e.slice(2)}`) : D_.test(e) && (u.srcdoc = !0, h = `&#115;${e.slice(1)}`), s === void 0)
    return h;
  const b = c || "";
  return `${h}=${b}${ep(e, s, r)}${b}`;
}
const Zn = 0, wf = 1, Ef = 2, j_ = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, q_ = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, H_ = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, V_ = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, W_ = /^(?:foreignobject|desc|title)$/, Y_ = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, np = /^(?:mi|mo|mn|ms|mtext)$/, K_ = /^(?:text\/html|application\/xhtml\+xml)$/i;
function ol(r) {
  return r.replace(/[A-Z]+/g, (e) => e.toLowerCase());
}
function X_(r, e) {
  return !!r && r.namespace !== Zn && (!r.integration || np.test(r.name) && (e === "mglyph" || e === "malignmark")) && !(r.name === "annotation-xml" && e === "svg");
}
function G_(r, e) {
  return q_.test(r) || r === "font" && (e.has("color") || e.has("face") || e.has("size"));
}
function Nl(r, e, s) {
  let c = "";
  for (let u = r.length - 1; u >= e; u--) {
    const h = r[u];
    h.namespace === Zn && h.name === "form" ? s[h.part] = Ur(s[h.part]) : c += `</${h.name}>`;
  }
  return r.length = e, c;
}
function rp(r, e) {
  let s = r.length;
  for (; s > 0 && r[s - 1].namespace !== Zn && !r[s - 1].integration; )
    s--;
  return Nl(r, s, e);
}
function J_(r, e, s, c, u, h) {
  const b = e.length + 1;
  let _ = "";
  const w = r[r.length - 1];
  if (X_(w, s)) {
    if (!G_(s, c)) {
      const S = w.namespace === Ef && s === "annotation-xml" ? ep("encoding", c.get("encoding") || "").replace(Qd, Zd) : "";
      if (S.includes("&")) {
        h.encoding = !0;
        return;
      }
      return u || r.push({
        name: s,
        namespace: w.namespace,
        integration: w.namespace === wf ? W_.test(s) : np.test(s) || K_.test(S),
        part: b
      }), _;
    }
    _ = rp(r, e);
  }
  if (H_.test(s))
    for (let S = r.length - 1; S >= 0; S--) {
      const A = r[S];
      if (A.namespace === Zn ? V_.test(A.name) : A.integration)
        break;
      if (A.namespace === Zn && A.name === "p") {
        _ += Nl(r, S, e);
        break;
      }
    }
  if (!Y_.test(s))
    return s === "svg" || s === "math" ? u || r.push({
      name: s,
      namespace: s === "svg" ? wf : Ef,
      integration: !1,
      part: b
    }) : j_.test(s) || r.push({ name: s, namespace: Zn, integration: !1, part: b }), _;
}
function Q_(r, e, s) {
  let c = "";
  (s === "p" || s === "br") && (c = rp(r, e));
  let u = r.length - 1;
  for (; u >= 0 && r[u].namespace !== Zn && r[u].name !== s; )
    u--;
  if (!(u >= 0 && r[u].namespace !== Zn)) for (; u >= 0 && !(r[u].namespace === Zn && r[u].name === s); )
    u--;
  return u < 0 ? s === "br" || s === "p" ? c : void 0 : (c += Nl(r, u + 1, e), r.length = u, c);
}
function op(r, e, s) {
  Ua.lastIndex = e;
  const c = Ua.exec(r);
  if (!c)
    return;
  const [, u, h] = c;
  let b = c[0];
  const _ = /* @__PURE__ */ new Map();
  let w;
  for (za.lastIndex = Ua.lastIndex; w = za.exec(r); ) {
    const [S, A, x, D, Q, rt, W, et] = w;
    if (x) {
      const R = za.lastIndex;
      return [
        u ? r.slice(e, R) : b + S,
        h,
        R,
        !u && A.endsWith("/"),
        _
      ];
    }
    if (Q && !W)
      break;
    if (!u) {
      const R = Q ? rt : et, L = ol(D);
      _.has(L) || _.set(L, R || ""), b += A + B_(h, D, R, Q, s);
    }
  }
  return [b, h, -1, !1, _];
}
function Z_(r, e, s) {
  for (let c = r.indexOf("</", e); c !== -1; c = r.indexOf("</", c + 2)) {
    const u = op(r, c, {});
    if (u && u[1].toLowerCase() === s.toLowerCase())
      return u[2] === -1 ? -1 : c;
  }
  return -1;
}
function tv(r) {
  const e = {}, s = [], c = [];
  let u = 0, h;
  for (; (h = r.indexOf("<", u)) !== -1; ) {
    s.push(r.slice(u, h)), u = h + 1;
    const b = op(r, h, e);
    if (b) {
      const [_, w, S, A, x] = b;
      if (S === -1) {
        e.unclosed = !0, s.push(Ur(r.slice(h))), u = r.length;
        break;
      }
      if (u = S, _[1] === "/") {
        const D = Q_(c, s, ol(w));
        D === void 0 ? e.closed = !0 : (D && (e.closed = !0), s.push(D + _));
      } else if (F_.test(w))
        e.element = !0, s.push(Ur(_));
      else {
        let D = "", Q = _, rt = A;
        if ($_.test(w)) {
          const et = Z_(r, S, w);
          if (et === -1) {
            e.unclosed = !0, s.push(Ur(_));
            continue;
          }
          D = Ur(r.slice(S, et)), u = et, A && (e.selfClosing = !0, Q = _.replace(/\/+>$/, ">"), rt = !1);
        }
        const W = J_(c, s, ol(w), x, rt, e);
        W === void 0 ? (e.closed = !0, s.push(Ur(_) + D)) : s.push(W, Q + D);
      }
      continue;
    }
    if (Ji.lastIndex = h, Ji.test(r)) {
      s.push(r.slice(h, Ji.lastIndex)), u = Ji.lastIndex;
      continue;
    }
    r.startsWith("<!--", h) && (e.unclosed = !0), s.push("&lt;");
  }
  s.push(r.slice(u));
  for (let b = c.length - 1; b >= 0; b--) {
    const _ = c[b];
    e.closed = !0, _.namespace === Zn && _.name === "form" ? s[_.part] = Ur(s[_.part]) : s.push(`</${_.name}>`);
  }
  return s.join("");
}
const Sf = (r) => !le(r) || Re(r);
function as(r, e) {
  if (Sf(r) || Sf(e) || e === Object.prototype)
    throw new Error("Invalid value");
  const s = [{ src: r, des: e }];
  for (; s.length; ) {
    const { src: c, des: u } = s.pop();
    Object.keys(c).forEach((h) => {
      if (h === "__proto__")
        return;
      const b = c[h];
      if (Re(b)) {
        const _ = [];
        _.length = b.length, u[h] = _, s.push({ src: b, des: _ });
      } else le(b) ? ((!le(u[h]) || Re(u[h])) && (u[h] = ge()), s.push({ src: b, des: u[h] })) : u[h] = b;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function ev(r, e, s) {
  return { line: r, column: e, offset: s };
}
function il(r, e, s) {
  return { start: r, end: e };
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
}, nv = 17;
function Cs(r, e, s = {}) {
  const { domain: c, messages: u, args: h } = s, b = r, _ = new SyntaxError(String(b));
  return _.code = r, e && (_.location = e), _.domain = c, _;
}
function rv(r) {
  throw r;
}
const or = " ", ov = "\r", gn = `
`, iv = "\u2028", sv = "\u2029";
function av(r) {
  const e = r;
  let s = 0, c = 1, u = 1, h = 0;
  const b = (z) => e[z] === ov && e[z + 1] === gn, _ = (z) => e[z] === gn, w = (z) => e[z] === sv, S = (z) => e[z] === iv, A = (z) => b(z) || _(z) || w(z) || S(z), x = () => s, D = () => c, Q = () => u, rt = () => h, W = (z) => b(z) || w(z) || S(z) ? gn : e[z], et = () => W(s), R = () => W(s + h);
  function L() {
    return h = 0, A(s) && (c++, u = 0), b(s) && s++, s++, u++, e[s];
  }
  function it() {
    return b(s + h) && h++, h++, e[s + h];
  }
  function G() {
    s = 0, c = 1, u = 1, h = 0;
  }
  function ot(z = 0) {
    h = z;
  }
  function nt() {
    const z = s + h;
    for (; z !== s; )
      L();
    h = 0;
  }
  return {
    index: x,
    line: D,
    column: Q,
    peekOffset: rt,
    charAt: W,
    currentChar: et,
    currentPeek: R,
    next: L,
    peek: it,
    reset: G,
    resetPeek: ot,
    skipToPeek: nt
  };
}
const ir = void 0, kf = "	", xf = "'", lv = "tokenizer";
function cv(r, e = {}) {
  const s = e.location !== !1, c = av(r), u = () => c.index(), h = () => ev(c.line(), c.column(), c.index()), b = h(), _ = u(), w = {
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
  }, S = () => w, { onError: A } = e;
  function x(P, U, st, ...Tt) {
    const Kt = S();
    if (U.column += st, U.offset += st, A) {
      const ie = s ? il(Kt.startLoc, U) : null, We = Cs(P, ie, {
        domain: lv,
        args: Tt
      });
      A(We);
    }
  }
  function D(P, U, st) {
    P.endLoc = h(), P.currentType = U;
    const Tt = { type: U };
    return s && (Tt.loc = il(P.startLoc, P.endLoc)), st != null && (Tt.value = st), Tt;
  }
  const Q = (P) => D(
    P,
    13
    /* TokenTypes.EOF */
  );
  function rt(P, U) {
    return P.currentChar() === U ? (P.next(), U) : (x(me.EXPECTED_TOKEN, h(), 0, U), "");
  }
  function W(P) {
    let U = "";
    for (; P.currentPeek() === or || P.currentPeek() === gn; )
      U += P.currentPeek(), P.peek();
    return U;
  }
  function et(P) {
    const U = W(P);
    return P.skipToPeek(), U;
  }
  function R(P) {
    if (P === ir)
      return !1;
    const U = P.charCodeAt(0);
    return U >= 97 && U <= 122 || // a-z
    U >= 65 && U <= 90 || // A-Z
    U === 95;
  }
  function L(P) {
    if (P === ir)
      return !1;
    const U = P.charCodeAt(0);
    return U >= 48 && U <= 57;
  }
  function it(P, U) {
    const { currentType: st } = U;
    if (st !== 2)
      return !1;
    W(P);
    const Tt = R(P.currentPeek());
    return P.resetPeek(), Tt;
  }
  function G(P, U) {
    const { currentType: st } = U;
    if (st !== 2)
      return !1;
    W(P);
    const Tt = P.currentPeek() === "-" ? P.peek() : P.currentPeek(), Kt = L(Tt);
    return P.resetPeek(), Kt;
  }
  function ot(P, U) {
    const { currentType: st } = U;
    if (st !== 2)
      return !1;
    W(P);
    const Tt = P.currentPeek() === xf;
    return P.resetPeek(), Tt;
  }
  function nt(P, U) {
    const { currentType: st } = U;
    if (st !== 7)
      return !1;
    W(P);
    const Tt = P.currentPeek() === ".";
    return P.resetPeek(), Tt;
  }
  function z(P, U) {
    const { currentType: st } = U;
    if (st !== 8)
      return !1;
    W(P);
    const Tt = R(P.currentPeek());
    return P.resetPeek(), Tt;
  }
  function K(P, U) {
    const { currentType: st } = U;
    if (!(st === 7 || st === 11))
      return !1;
    W(P);
    const Tt = P.currentPeek() === ":";
    return P.resetPeek(), Tt;
  }
  function gt(P, U) {
    const { currentType: st } = U;
    if (st !== 9)
      return !1;
    const Kt = (() => {
      for (; P.currentPeek() === gn; )
        P.peek();
      const ie = P.currentPeek();
      return ie === "{" ? R(P.peek()) : ie === "@" || ie === "|" || ie === ":" || ie === "." || ie === or || !ie ? !1 : ct(P, !1);
    })();
    return P.resetPeek(), Kt;
  }
  function lt(P) {
    W(P);
    const U = P.currentPeek() === "|";
    return P.resetPeek(), U;
  }
  function ct(P, U = !0) {
    let st = !1, Tt = P.currentPeek();
    for (; Tt === or || Tt === gn; )
      st = !0, P.peek(), Tt = P.currentPeek();
    let Kt = !0;
    return Tt === "{" || Tt === "@" || !Tt ? Kt = st : Tt === "|" && (Kt = !st), U && P.resetPeek(), Kt;
  }
  function _t(P, U) {
    const st = P.currentChar();
    return st === ir ? ir : U(st) ? (P.next(), st) : null;
  }
  function Rt(P) {
    const U = P.charCodeAt(0);
    return U >= 97 && U <= 122 || // a-z
    U >= 65 && U <= 90 || // A-Z
    U >= 48 && U <= 57 || // 0-9
    U === 95 || // _
    U === 36;
  }
  function xt(P) {
    return _t(P, Rt);
  }
  function It(P) {
    const U = P.charCodeAt(0);
    return U >= 97 && U <= 122 || // a-z
    U >= 65 && U <= 90 || // A-Z
    U >= 48 && U <= 57 || // 0-9
    U === 95 || // _
    U === 36 || // $
    U === 45;
  }
  function jt(P) {
    return _t(P, It);
  }
  function ue(P) {
    const U = P.charCodeAt(0);
    return U >= 48 && U <= 57;
  }
  function be(P) {
    return _t(P, ue);
  }
  function fe(P) {
    const U = P.charCodeAt(0);
    return U >= 48 && U <= 57 || // 0-9
    U >= 65 && U <= 70 || // A-F
    U >= 97 && U <= 102;
  }
  function Jt(P) {
    return _t(P, fe);
  }
  function Xt(P) {
    let U = "", st = "";
    for (; U = be(P); )
      st += U;
    return st;
  }
  function ne(P) {
    let U = "";
    for (; ; ) {
      const st = P.currentChar();
      if (st === "\\") {
        const Tt = P.peek();
        Tt === "{" || Tt === "}" || Tt === "@" || Tt === "|" || Tt === "\\" ? (U += st + Tt, P.next(), P.next()) : (P.resetPeek(), U += st, P.next());
      } else {
        if (st === "{" || st === "}" || st === "@" || st === "|" || !st)
          break;
        if (st === or || st === gn)
          if (ct(P)) {
            let Tt = st;
            do
              U += Tt, P.next(), Tt = P.currentChar();
            while (Tt === or || Tt === gn);
          } else {
            if (lt(P))
              break;
            U += st, P.next();
          }
        else
          U += st, P.next();
      }
    }
    return U;
  }
  function Ft(P) {
    et(P);
    let U = "", st = "";
    for (; U = jt(P); )
      st += U;
    const Tt = P.currentChar();
    if (Tt && Tt !== "}" && Tt !== ir && Tt !== or && Tt !== gn && Tt !== "　") {
      const Kt = Oe(P);
      return x(me.INVALID_TOKEN_IN_PLACEHOLDER, h(), 0, st + Kt), st + Kt;
    }
    return P.currentChar() === ir && x(me.UNTERMINATED_CLOSING_BRACE, h(), 0), st;
  }
  function Se(P) {
    et(P);
    let U = "";
    return P.currentChar() === "-" ? (P.next(), U += `-${Xt(P)}`) : U += Xt(P), P.currentChar() === ir && x(me.UNTERMINATED_CLOSING_BRACE, h(), 0), U;
  }
  function Ht(P) {
    return P !== xf && P !== gn;
  }
  function ce(P) {
    et(P), rt(P, "'");
    let U = "", st = "";
    for (; U = _t(P, Ht); )
      U === "\\" ? st += Vt(P) : st += U;
    const Tt = P.currentChar();
    return Tt === gn || Tt === ir ? (x(me.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, h(), 0), Tt === gn && (P.next(), rt(P, "'")), st) : (rt(P, "'"), st);
  }
  function Vt(P) {
    const U = P.currentChar();
    switch (U) {
      case "\\":
      case "'":
        return P.next(), `\\${U}`;
      case "u":
        return Yt(P, U, 4);
      case "U":
        return Yt(P, U, 6);
      default:
        return x(me.UNKNOWN_ESCAPE_SEQUENCE, h(), 0, U), "";
    }
  }
  function Yt(P, U, st) {
    rt(P, U);
    let Tt = "";
    for (let Kt = 0; Kt < st; Kt++) {
      const ie = Jt(P);
      if (!ie) {
        x(me.INVALID_UNICODE_ESCAPE_SEQUENCE, h(), 0, `\\${U}${Tt}${P.currentChar()}`);
        break;
      }
      Tt += ie;
    }
    return `\\${U}${Tt}`;
  }
  function Zt(P) {
    return P !== "{" && P !== "}" && P !== or && P !== gn;
  }
  function Oe(P) {
    et(P);
    let U = "", st = "";
    for (; U = _t(P, Zt); )
      st += U;
    return st;
  }
  function Ke(P) {
    let U = "", st = "";
    for (; U = xt(P); )
      st += U;
    return st;
  }
  function $t(P) {
    return !(P === "{" || P === "@" || P === "|" || P === "(" || P === ")" || P === or || P === kf || P === gn);
  }
  function te(P) {
    for (; P.currentChar() === kf; )
      P.next();
    let U = "", st;
    for (; (st = P.currentChar()) && $t(st); )
      U += st, P.next();
    return U;
  }
  function Le(P) {
    et(P);
    const U = rt(
      P,
      "|"
      /* TokenChars.Pipe */
    );
    return et(P), U;
  }
  function He(P, U) {
    let st = null;
    switch (P.currentChar()) {
      case "{":
        return U.braceNest >= 1 && x(me.NOT_ALLOW_NEST_PLACEHOLDER, h(), 0), P.next(), st = D(
          U,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), et(P), U.braceNest++, st;
      case "}":
        return U.braceNest > 0 && U.currentType === 2 && x(me.EMPTY_PLACEHOLDER, h(), 0), P.next(), st = D(
          U,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), U.braceNest--, U.braceNest > 0 && et(P), U.inLinked && U.braceNest === 0 && (U.inLinked = !1), st;
      case "@":
        return U.braceNest > 0 && x(me.UNTERMINATED_CLOSING_BRACE, h(), 0), st = Ve(P, U) || Q(U), U.braceNest = 0, st;
      default: {
        let Kt = !0, ie = !0, We = !0;
        if (lt(P))
          return U.braceNest > 0 && x(me.UNTERMINATED_CLOSING_BRACE, h(), 0), st = D(U, 1, Le(P)), U.braceNest = 0, U.inLinked = !1, st;
        if (U.braceNest > 0 && (U.currentType === 4 || U.currentType === 5 || U.currentType === 6))
          return x(me.UNTERMINATED_CLOSING_BRACE, h(), 0), U.braceNest = 0, we(P, U);
        if (Kt = it(P, U))
          return st = D(U, 4, Ft(P)), et(P), st;
        if (ie = G(P, U))
          return st = D(U, 5, Se(P)), et(P), st;
        if (We = ot(P, U))
          return st = D(U, 6, ce(P)), et(P), st;
        if (!Kt && !ie && !We)
          return st = D(U, 12, Oe(P)), x(me.INVALID_TOKEN_IN_PLACEHOLDER, h(), 0, st.value), et(P), st;
        break;
      }
    }
    return st;
  }
  function Ve(P, U) {
    const { currentType: st } = U;
    let Tt = null;
    const Kt = P.currentChar();
    switch ((st === 7 || st === 8 || st === 11 || st === 9) && (Kt === gn || Kt === or) && x(me.INVALID_LINKED_FORMAT, h(), 0), Kt) {
      case "@":
        return P.next(), Tt = D(
          U,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), U.inLinked = !0, Tt;
      case ".":
        return et(P), P.next(), D(
          U,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return et(P), P.next(), D(
          U,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return lt(P) ? (Tt = D(U, 1, Le(P)), U.braceNest = 0, U.inLinked = !1, Tt) : nt(P, U) || K(P, U) ? (et(P), Ve(P, U)) : z(P, U) ? (et(P), D(U, 11, Ke(P))) : gt(P, U) ? (et(P), Kt === "{" ? He(P, U) || Tt : D(U, 10, te(P))) : (st === 7 && x(me.INVALID_LINKED_FORMAT, h(), 0), U.braceNest = 0, U.inLinked = !1, we(P, U));
    }
  }
  function we(P, U) {
    let st = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (U.braceNest > 0)
      return He(P, U) || Q(U);
    if (U.inLinked)
      return Ve(P, U) || Q(U);
    switch (P.currentChar()) {
      case "{":
        return He(P, U) || Q(U);
      case "}":
        return x(me.UNBALANCED_CLOSING_BRACE, h(), 0), P.next(), D(
          U,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Ve(P, U) || Q(U);
      default: {
        if (lt(P))
          return st = D(U, 1, Le(P)), U.braceNest = 0, U.inLinked = !1, st;
        if (ct(P))
          return D(U, 0, ne(P));
        break;
      }
    }
    return st;
  }
  function Bt() {
    const { currentType: P, offset: U, startLoc: st, endLoc: Tt } = w;
    return w.lastType = P, w.lastOffset = U, w.lastStartLoc = st, w.lastEndLoc = Tt, w.offset = u(), w.startLoc = h(), c.currentChar() === ir ? D(
      w,
      13
      /* TokenTypes.EOF */
    ) : we(c, w);
  }
  return {
    nextToken: Bt,
    currentOffset: u,
    currentPosition: h,
    context: S
  };
}
const uv = "parser", fv = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, dv = /\\([\\@{}|])/g;
function pv(r, e) {
  return e;
}
function hv(r, e, s) {
  switch (r) {
    case "\\\\":
      return "\\";
    // eslint-disable-next-line no-useless-escape
    case "\\'":
      return "'";
    default: {
      const c = parseInt(e || s, 16);
      return c <= 55295 || c >= 57344 ? String.fromCodePoint(c) : "�";
    }
  }
}
function mv(r = {}) {
  const e = r.location !== !1, { onError: s } = r;
  function c(R, L, it, G, ...ot) {
    const nt = R.currentPosition();
    if (nt.offset += G, nt.column += G, s) {
      const z = e ? il(it, nt) : null, K = Cs(L, z, {
        domain: uv,
        args: ot
      });
      s(K);
    }
  }
  function u(R, L, it) {
    const G = { type: R };
    return e && (G.start = L, G.end = L, G.loc = { start: it, end: it }), G;
  }
  function h(R, L, it, G) {
    e && (R.end = L, R.loc && (R.loc.end = it));
  }
  function b(R, L) {
    const it = R.context(), G = u(3, it.offset, it.startLoc);
    return G.value = L.replace(dv, pv), h(G, R.currentOffset(), R.currentPosition()), G;
  }
  function _(R, L) {
    const it = R.context(), { lastOffset: G, lastStartLoc: ot } = it, nt = u(5, G, ot);
    return nt.index = parseInt(L, 10), R.nextToken(), h(nt, R.currentOffset(), R.currentPosition()), nt;
  }
  function w(R, L) {
    const it = R.context(), { lastOffset: G, lastStartLoc: ot } = it, nt = u(4, G, ot);
    return nt.key = L, R.nextToken(), h(nt, R.currentOffset(), R.currentPosition()), nt;
  }
  function S(R, L) {
    const it = R.context(), { lastOffset: G, lastStartLoc: ot } = it, nt = u(9, G, ot);
    return nt.value = L.replace(fv, hv), R.nextToken(), h(nt, R.currentOffset(), R.currentPosition()), nt;
  }
  function A(R) {
    const L = R.nextToken(), it = R.context(), { lastOffset: G, lastStartLoc: ot } = it, nt = u(8, G, ot);
    return L.type !== 11 ? (c(R, me.UNEXPECTED_EMPTY_LINKED_MODIFIER, it.lastStartLoc, 0), nt.value = "", h(nt, G, ot), {
      nextConsumeToken: L,
      node: nt
    }) : (L.value == null && c(R, me.UNEXPECTED_LEXICAL_ANALYSIS, it.lastStartLoc, 0, Jn(L)), nt.value = L.value || "", h(nt, R.currentOffset(), R.currentPosition()), {
      node: nt
    });
  }
  function x(R, L) {
    const it = R.context(), G = u(7, it.offset, it.startLoc);
    return G.value = L, h(G, R.currentOffset(), R.currentPosition()), G;
  }
  function D(R) {
    const L = R.context(), it = u(6, L.offset, L.startLoc);
    let G = R.nextToken();
    if (G.type === 8) {
      const ot = A(R);
      it.modifier = ot.node, G = ot.nextConsumeToken || R.nextToken();
    }
    switch (G.type !== 9 && c(R, me.UNEXPECTED_LEXICAL_ANALYSIS, L.lastStartLoc, 0, Jn(G)), G = R.nextToken(), G.type === 2 && (G = R.nextToken()), G.type) {
      case 10:
        G.value == null && c(R, me.UNEXPECTED_LEXICAL_ANALYSIS, L.lastStartLoc, 0, Jn(G)), it.key = x(R, G.value || "");
        break;
      case 4:
        G.value == null && c(R, me.UNEXPECTED_LEXICAL_ANALYSIS, L.lastStartLoc, 0, Jn(G)), it.key = w(R, G.value || "");
        break;
      case 5:
        G.value == null && c(R, me.UNEXPECTED_LEXICAL_ANALYSIS, L.lastStartLoc, 0, Jn(G)), it.key = _(R, G.value || "");
        break;
      case 6:
        G.value == null && c(R, me.UNEXPECTED_LEXICAL_ANALYSIS, L.lastStartLoc, 0, Jn(G)), it.key = S(R, G.value || "");
        break;
      default: {
        c(R, me.UNEXPECTED_EMPTY_LINKED_KEY, L.lastStartLoc, 0);
        const ot = R.context(), nt = u(7, ot.offset, ot.startLoc);
        return nt.value = "", h(nt, ot.offset, ot.startLoc), it.key = nt, h(it, ot.offset, ot.startLoc), {
          nextConsumeToken: G,
          node: it
        };
      }
    }
    return h(it, R.currentOffset(), R.currentPosition()), {
      node: it
    };
  }
  function Q(R) {
    const L = R.context(), it = L.currentType === 1 ? R.currentOffset() : L.offset, G = L.currentType === 1 ? L.endLoc : L.startLoc, ot = u(2, it, G);
    ot.items = [];
    let nt = null;
    do {
      const gt = nt || R.nextToken();
      switch (nt = null, gt.type) {
        case 0:
          gt.value == null && c(R, me.UNEXPECTED_LEXICAL_ANALYSIS, L.lastStartLoc, 0, Jn(gt)), ot.items.push(b(R, gt.value || ""));
          break;
        case 5:
          gt.value == null && c(R, me.UNEXPECTED_LEXICAL_ANALYSIS, L.lastStartLoc, 0, Jn(gt)), ot.items.push(_(R, gt.value || ""));
          break;
        case 4:
          gt.value == null && c(R, me.UNEXPECTED_LEXICAL_ANALYSIS, L.lastStartLoc, 0, Jn(gt)), ot.items.push(w(R, gt.value || ""));
          break;
        case 6:
          gt.value == null && c(R, me.UNEXPECTED_LEXICAL_ANALYSIS, L.lastStartLoc, 0, Jn(gt)), ot.items.push(S(R, gt.value || ""));
          break;
        case 7: {
          const lt = D(R);
          ot.items.push(lt.node), nt = lt.nextConsumeToken || null;
          break;
        }
      }
    } while (L.currentType !== 13 && L.currentType !== 1);
    const z = L.currentType === 1 ? L.lastOffset : R.currentOffset(), K = L.currentType === 1 ? L.lastEndLoc : R.currentPosition();
    return h(ot, z, K), ot;
  }
  function rt(R, L, it, G) {
    const ot = R.context();
    let nt = G.items.length === 0;
    const z = u(1, L, it);
    z.cases = [], z.cases.push(G);
    do {
      const K = Q(R);
      nt || (nt = K.items.length === 0), z.cases.push(K);
    } while (ot.currentType !== 13);
    return nt && c(R, me.MUST_HAVE_MESSAGES_IN_PLURAL, it, 0), h(z, R.currentOffset(), R.currentPosition()), z;
  }
  function W(R) {
    const L = R.context(), { offset: it, startLoc: G } = L, ot = Q(R);
    return L.currentType === 13 ? ot : rt(R, it, G, ot);
  }
  function et(R) {
    const L = cv(R, qe({}, r)), it = L.context(), G = u(0, it.offset, it.startLoc);
    return e && G.loc && (G.loc.source = R), G.body = W(L), r.onCacheKey && (G.cacheKey = r.onCacheKey(R)), it.currentType !== 13 && c(L, me.UNEXPECTED_LEXICAL_ANALYSIS, it.lastStartLoc, 0, R[it.offset] || ""), h(G, L.currentOffset(), L.currentPosition()), G;
  }
  return { parse: et };
}
function Jn(r) {
  if (r.type === 13)
    return "EOF";
  const e = (r.value || "").replace(/\r?\n/gu, "\\n");
  return e.length > 10 ? e.slice(0, 9) + "…" : e;
}
function gv(r, e = {}) {
  const s = {
    ast: r,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => s, helper: (h) => (s.helpers.add(h), h) };
}
function Cf(r, e) {
  for (let s = 0; s < r.length; s++)
    Pl(r[s], e);
}
function Pl(r, e) {
  switch (r.type) {
    case 1:
      Cf(r.cases, e), e.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      Cf(r.items, e);
      break;
    case 6: {
      Pl(r.key, e), e.helper(
        "linked"
        /* HelperNameMap.LINKED */
      ), e.helper(
        "type"
        /* HelperNameMap.TYPE */
      );
      break;
    }
    case 5:
      e.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), e.helper(
        "list"
        /* HelperNameMap.LIST */
      );
      break;
    case 4:
      e.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), e.helper(
        "named"
        /* HelperNameMap.NAMED */
      );
      break;
  }
}
function bv(r, e = {}) {
  const s = gv(r);
  s.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), r.body && Pl(r.body, s);
  const c = s.context();
  r.helpers = Array.from(c.helpers);
}
function _v(r) {
  const e = r.body;
  return e.type === 2 ? Mf(e) : e.cases.forEach((s) => Mf(s)), r;
}
function Mf(r) {
  if (r.items.length === 1) {
    const e = r.items[0];
    (e.type === 3 || e.type === 9) && (r.static = e.value, delete e.value);
  } else {
    const e = [];
    for (let s = 0; s < r.items.length; s++) {
      const c = r.items[s];
      if (!(c.type === 3 || c.type === 9) || c.value == null)
        break;
      e.push(c.value);
    }
    if (e.length === r.items.length) {
      r.static = Rl(e);
      for (let s = 0; s < r.items.length; s++) {
        const c = r.items[s];
        (c.type === 3 || c.type === 9) && delete c.value;
      }
    }
  }
}
function mo(r) {
  switch (r.t = r.type, r.type) {
    case 0: {
      const e = r;
      mo(e.body), e.b = e.body, delete e.body;
      break;
    }
    case 1: {
      const e = r, s = e.cases;
      for (let c = 0; c < s.length; c++)
        mo(s[c]);
      e.c = s, delete e.cases;
      break;
    }
    case 2: {
      const e = r, s = e.items;
      for (let c = 0; c < s.length; c++)
        mo(s[c]);
      e.i = s, delete e.items, e.static && (e.s = e.static, delete e.static);
      break;
    }
    case 3:
    case 9:
    case 8:
    case 7: {
      const e = r;
      e.value && (e.v = e.value, delete e.value);
      break;
    }
    case 6: {
      const e = r;
      mo(e.key), e.k = e.key, delete e.key, e.modifier && (mo(e.modifier), e.m = e.modifier, delete e.modifier);
      break;
    }
    case 5: {
      const e = r;
      e.i = e.index, delete e.index;
      break;
    }
    case 4: {
      const e = r;
      e.k = e.key, delete e.key;
      break;
    }
  }
  delete r.type;
}
function vv(r, e) {
  const { filename: s, breakLineCode: c, needIndent: u } = e, h = e.location !== !1, b = {
    filename: s,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: c,
    needIndent: u,
    indentLevel: 0
  };
  h && r.loc && (b.source = r.loc.source);
  const _ = () => b;
  function w(W, et) {
    b.code += W;
  }
  function S(W, et = !0) {
    const R = et ? c : "";
    w(u ? R + "  ".repeat(W) : R);
  }
  function A(W = !0) {
    const et = ++b.indentLevel;
    W && S(et);
  }
  function x(W = !0) {
    const et = --b.indentLevel;
    W && S(et);
  }
  function D() {
    S(b.indentLevel);
  }
  return {
    context: _,
    push: w,
    indent: A,
    deindent: x,
    newline: D,
    helper: (W) => `_${W}`,
    needIndent: () => b.needIndent
  };
}
function yv(r, e) {
  const { helper: s } = r;
  r.push(`${s(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), _o(r, e.key), e.modifier ? (r.push(", "), _o(r, e.modifier), r.push(", _type")) : r.push(", undefined, _type"), r.push(")");
}
function wv(r, e) {
  const { helper: s, needIndent: c } = r;
  r.push(`${s(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), r.indent(c());
  const u = e.items.length;
  for (let h = 0; h < u && (_o(r, e.items[h]), h !== u - 1); h++)
    r.push(", ");
  r.deindent(c()), r.push("])");
}
function Ev(r, e) {
  const { helper: s, needIndent: c } = r;
  if (e.cases.length > 1) {
    r.push(`${s(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), r.indent(c());
    const u = e.cases.length;
    for (let h = 0; h < u && (_o(r, e.cases[h]), h !== u - 1); h++)
      r.push(", ");
    r.deindent(c()), r.push("])");
  }
}
function Sv(r, e) {
  e.body ? _o(r, e.body) : r.push("null");
}
function _o(r, e) {
  const { helper: s } = r;
  switch (e.type) {
    case 0:
      Sv(r, e);
      break;
    case 1:
      Ev(r, e);
      break;
    case 2:
      wv(r, e);
      break;
    case 6:
      yv(r, e);
      break;
    case 8:
      r.push(JSON.stringify(e.value), e);
      break;
    case 7:
      r.push(JSON.stringify(e.value), e);
      break;
    case 5:
      r.push(`${s(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${s(
        "list"
        /* HelperNameMap.LIST */
      )}(${e.index}))`, e);
      break;
    case 4:
      r.push(`${s(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${s(
        "named"
        /* HelperNameMap.NAMED */
      )}(${JSON.stringify(e.key)}))`, e);
      break;
    case 9:
      r.push(JSON.stringify(e.value), e);
      break;
    case 3:
      r.push(JSON.stringify(e.value), e);
      break;
  }
}
const kv = (r, e = {}) => {
  const s = Lt(e.mode) ? e.mode : "normal", c = Lt(e.filename) ? e.filename : "message.intl";
  e.sourceMap;
  const u = e.breakLineCode != null ? e.breakLineCode : s === "arrow" ? ";" : `
`, h = e.needIndent ? e.needIndent : s !== "arrow", b = r.helpers || [], _ = vv(r, {
    filename: c,
    breakLineCode: u,
    needIndent: h
  });
  _.push(s === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), _.indent(h), b.length > 0 && (_.push(`const { ${Rl(b.map((A) => `${A}: _${A}`), ", ")} } = ctx`), _.newline()), _.push("return "), _o(_, r), _.deindent(h), _.push("}"), delete r.helpers;
  const { code: w, map: S } = _.context();
  return {
    ast: r,
    code: w,
    map: S ? S.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function xv(r, e = {}) {
  const s = qe({}, e), c = !!s.jit, u = !!s.minify, h = s.optimize == null ? !0 : s.optimize, _ = mv(s).parse(r);
  return c ? (h && _v(_), u && mo(_), { ast: _, code: "" }) : (bv(_, s), kv(_, s));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function Cv() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (ks().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function Kr(r) {
  return le(r) && Ms(r) === 0 && (Hn(r, "b") || Hn(r, "body"));
}
const ip = ["b", "body"];
function sp(r) {
  return vr(r, ip);
}
const ap = ["c", "cases"];
function Mv(r) {
  return vr(r, ap, []);
}
const lp = ["s", "static"];
function cp(r) {
  return vr(r, lp);
}
const up = ["i", "items"];
function Av(r) {
  return vr(r, up, []);
}
const fp = ["t", "type"];
function Ms(r) {
  return vr(r, fp);
}
const dp = ["v", "value"];
function Qi(r, e) {
  const s = vr(r, dp);
  if (s != null)
    return s;
  throw Ho(e);
}
const pp = ["m", "modifier"];
function Tv(r) {
  return vr(r, pp);
}
const hp = ["k", "key"];
function Rv(r) {
  const e = vr(r, hp);
  if (e)
    return e;
  throw Ho(
    6
    /* NodeTypes.Linked */
  );
}
function vr(r, e, s) {
  for (let c = 0; c < e.length; c++) {
    const u = e[c];
    if (Hn(r, u) && r[u] != null)
      return r[u];
  }
  return s;
}
const mp = [
  ...ip,
  ...ap,
  ...lp,
  ...up,
  ...hp,
  ...pp,
  ...dp,
  ...fp,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function Ho(r) {
  return new Error(`unhandled node type: ${r}`);
}
function Ba(r) {
  return (s) => Nv(s, r);
}
function Nv(r, e) {
  const s = sp(e);
  if (s == null)
    throw Ho(
      0
      /* NodeTypes.Resource */
    );
  if (Ms(s) === 1) {
    const h = Mv(s);
    return r.plural(h.reduce((b, _) => [
      ...b,
      Af(r, _)
    ], []));
  } else
    return Af(r, s);
}
function Af(r, e) {
  const s = cp(e);
  if (s != null)
    return r.type === "text" ? s : r.normalize([s]);
  {
    const c = Av(e).reduce((u, h) => [...u, sl(r, h)], []);
    return r.normalize(c);
  }
}
function sl(r, e) {
  const s = Ms(e);
  switch (s) {
    case 3:
      return Qi(e, s);
    case 9:
      return Qi(e, s);
    case 4: {
      const c = e;
      if (Hn(c, "k") && c.k)
        return r.interpolate(r.named(c.k));
      if (Hn(c, "key") && c.key)
        return r.interpolate(r.named(c.key));
      throw Ho(s);
    }
    case 5: {
      const c = e;
      if (Hn(c, "i") && je(c.i))
        return r.interpolate(r.list(c.i));
      if (Hn(c, "index") && je(c.index))
        return r.interpolate(r.list(c.index));
      throw Ho(s);
    }
    case 6: {
      const c = e, u = Tv(c), h = Rv(c);
      return r.linked(sl(r, h), u ? sl(r, u) : void 0, r.type);
    }
    case 7:
      return Qi(e, s);
    case 8:
      return Qi(e, s);
    default:
      throw new Error(`unhandled node on format message part: ${s}`);
  }
}
const gp = /* @__PURE__ */ Symbol("__staticMessage");
let Tf = ge(), Rf = /* @__PURE__ */ new Map(), ja = /* @__PURE__ */ new Map(), Nf = [], Zi = 0;
const Pv = 1e4, Ov = 256;
function Pf(r, e) {
  const s = sp(e);
  if (s != null && Ms(s) !== 1) {
    const c = cp(s);
    Lt(c) && (r[gp] = c);
  }
  return r;
}
function Iv(r, e = {}) {
  let s = !1;
  const c = e.onError || rv;
  return e.onError = (u) => {
    s = !0, c(u);
  }, { ...xv(r, e), detectError: s };
}
// @__NO_SIDE_EFFECTS__
function Lv(r, e) {
  if (Lt(r)) {
    Te(e.warnHtmlMessage) && e.warnHtmlMessage;
    const s = e.key === r, u = (s ? ja : Rf).get(r);
    if (u)
      return u;
    const { ast: h, detectError: b } = Iv(r, {
      ...e,
      location: !1,
      jit: !0
    }), _ = Ba(h);
    if (!b) {
      const w = Pf(_, h);
      if (!s)
        Rf.set(r, w);
      else if (r.length <= Ov) {
        const S = Nf[Zi];
        S !== void 0 && ja.delete(S), ja.set(r, w), Nf[Zi] = r, Zi = (Zi + 1) % Pv;
      }
    }
    return _;
  } else {
    if (!Kr(r))
      return (() => r);
    const s = r.cacheKey;
    if (s) {
      const c = Tf[s];
      return c || (Tf[s] = Pf(Ba(r), r));
    } else
      return Ba(r);
  }
}
let Vo = null;
function Dv(r) {
  Vo = r;
}
function Fv(r, e, s) {
  Vo && Vo.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: r,
    version: e,
    meta: s
  });
}
const $v = /* @__PURE__ */ Uv("function:translate");
function Uv(r) {
  return (e) => Vo && Vo.emit(r, e);
}
const sr = {
  INVALID_ARGUMENT: nv,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, zv = 24;
function ar(r) {
  return Cs(r, null, void 0);
}
function Ol(r, e) {
  return e.locale != null ? If(e.locale) : If(r.locale);
}
const Of = /* @__PURE__ */ new WeakMap();
function If(r) {
  if (Lt(r))
    return r;
  if (Ee(r)) {
    const e = r.resolvedOnce ? Of.get(r) : void 0;
    if (e != null)
      return e;
    if (r.constructor.name === "Function") {
      const s = r();
      if (x_(s))
        throw ar(sr.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return r.resolvedOnce && Of.set(r, s), s;
    } else
      throw ar(sr.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw ar(sr.NOT_SUPPORT_LOCALE_TYPE);
}
function Bv(r, e, s) {
  return [.../* @__PURE__ */ new Set([
    s,
    ...Re(e) ? e : le(e) ? Object.keys(e).filter((c) => c !== "default") : Lt(e) ? [e] : [s]
  ])];
}
function jv(r, e, s) {
  const c = Lt(s) ? s : hs, u = r;
  let h;
  le(e) ? (u.__localeChainObjectCache || (u.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), h = u.__localeChainObjectCache.get(e), h || (h = /* @__PURE__ */ new Map(), u.__localeChainObjectCache.set(e, h))) : (u.__localeChainCache || (u.__localeChainCache = /* @__PURE__ */ new Map()), h = u.__localeChainCache.get(e), h || (h = /* @__PURE__ */ new Map(), u.__localeChainCache.set(e, h)));
  const b = h.get(c);
  if (b)
    return b;
  const _ = [];
  let w = [s];
  for (; Re(w); )
    w = Lf(_, w, e);
  const S = Re(e) || !Pe(e) ? e : e.default ? e.default : null;
  return w = Lt(S) ? [S] : S, Re(w) && Lf(_, w, !1), h.set(c, _), _;
}
function Lf(r, e, s) {
  let c = !0;
  for (let u = 0; u < e.length && Te(c); u++) {
    const h = e[u];
    Lt(h) && (c = qv(r, e[u], s));
  }
  return c;
}
function qv(r, e, s) {
  let c;
  const u = e.split("-");
  do {
    const h = u.join("-");
    c = Hv(r, h, s), u.splice(-1, 1);
  } while (u.length && c === !0);
  return c;
}
function Hv(r, e, s) {
  let c = !1;
  if (!r.includes(e) && (c = !0, e)) {
    c = e[e.length - 1] !== "!";
    const u = e.replace(/!/g, "");
    r.push(u), (Re(s) || Pe(s)) && s[u] && (c = s[u]);
  }
  return c;
}
const Df = /* @__PURE__ */ new Set(mp), yr = [];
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
const Vv = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function Wv(r) {
  return Vv.test(r);
}
function Yv(r) {
  const e = r.charCodeAt(0), s = r.charCodeAt(r.length - 1);
  return e === s && (e === 34 || e === 39) ? r.slice(1, -1) : r;
}
function Kv(r) {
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
function Xv(r) {
  const e = r.trim();
  return r.charAt(0) === "0" && isNaN(parseInt(r)) ? !1 : Wv(e) ? Yv(e) : "*" + e;
}
function Gv(r) {
  const e = [];
  let s = -1, c = 0, u = 0, h, b, _, w, S, A, x, D = 0;
  const Q = [];
  Q[
    0
    /* Actions.APPEND */
  ] = () => {
    b === void 0 ? b = _ : b += _;
  }, Q[
    1
    /* Actions.PUSH */
  ] = () => {
    b !== void 0 && (e.push(b), b = void 0);
  }, Q[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    Q[
      0
      /* Actions.APPEND */
    ](), u++;
  }, Q[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (u > 0)
      u--, c = 4, Q[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (u = 0, b === void 0 || (b = Xv(b), b === !1))
        return !1;
      Q[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function rt() {
    const W = r[s + 1];
    if (c === 5 && W === "'" || c === 6 && W === '"')
      return s++, _ = "\\" + W, Q[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; c !== null; ) {
    if (s++, h = r[s], h === "\\" && rt())
      continue;
    if (w = Kv(h), x = yr[c], S = x[w] || x.l || 8, S === 8)
      return;
    const W = c;
    if (c = S[0], c === 3 && W !== 3 && (D = s), S[1] !== void 0 && (A = Q[S[1]], A)) {
      if (_ = h, A() === !1)
        return;
      S[1] === 1 && W === 3 && (e[e.length - 1] = r.slice(D, s));
    }
    if (c === 7)
      return e;
  }
}
const qa = /* @__PURE__ */ new Map(), Jv = 1e4, Qv = 1e3, Ff = [];
let ts = 0;
function Zv(r, e) {
  return le(r) ? ze(r, e) : null;
}
function ty(r, e) {
  if (!le(r))
    return null;
  let s = qa.get(e);
  if (!s) {
    const w = Gv(e);
    if (w && (s = { keys: w, ast: w.some((S) => Df.has(S)) }, e.length <= Qv)) {
      const S = Ff[ts];
      S !== void 0 && qa.delete(S), qa.set(e, s), Ff[ts] = e, ts = (ts + 1) % Jv;
    }
  }
  if (!s)
    return null;
  const { keys: c, ast: u } = s, h = c.length;
  let b = r, _ = 0;
  for (; _ < h; ) {
    const w = c[_];
    if (u && Df.has(w) && Kr(b) || !le(b))
      return null;
    const S = ze(b, w);
    if (S === void 0 || Ee(b))
      return null;
    b = S, _++;
  }
  return b;
}
const ey = "11.4.27", As = -1, hs = "en-US", ms = "", $f = (r) => `${r.charAt(0).toLocaleUpperCase()}${r.substr(1)}`;
function ny() {
  return {
    upper: (r, e) => e === "text" && Lt(r) ? r.toUpperCase() : e === "vnode" && le(r) && "__v_isVNode" in r ? r.children.toUpperCase() : r,
    lower: (r, e) => e === "text" && Lt(r) ? r.toLowerCase() : e === "vnode" && le(r) && "__v_isVNode" in r ? r.children.toLowerCase() : r,
    capitalize: (r, e) => e === "text" && Lt(r) ? $f(r) : e === "vnode" && le(r) && "__v_isVNode" in r ? $f(r.children) : r
  };
}
let bp;
function ry(r) {
  bp = r;
}
let _p;
function oy(r) {
  _p = r;
}
let vp;
function iy(r) {
  vp = r;
}
let yp = null;
const sy = /* @__NO_SIDE_EFFECTS__ */ (r) => {
  yp = r;
}, ay = /* @__NO_SIDE_EFFECTS__ */ () => yp;
let wp = null;
const Uf = (r) => {
  wp = r;
}, ly = () => wp;
let zf = 0;
function cy(r = {}) {
  const e = Ee(r.onWarn) ? r.onWarn : C_, s = Lt(r.version) ? r.version : ey, c = Lt(r.locale) || Ee(r.locale) ? r.locale : hs, u = Ee(c) ? hs : c, h = Re(r.fallbackLocale) || Pe(r.fallbackLocale) || Lt(r.fallbackLocale) || r.fallbackLocale === !1 ? r.fallbackLocale : u, b = Pe(r.messages) ? r.messages : Ha(u), _ = Pe(r.datetimeFormats) ? r.datetimeFormats : Ha(u), w = Pe(r.numberFormats) ? r.numberFormats : Ha(u), S = qe(ge(), r.modifiers, ny()), A = r.pluralRules || ge(), x = Ee(r.missing) ? r.missing : null, D = Te(r.missingWarn) || ps(r.missingWarn) ? r.missingWarn : !0, Q = Te(r.fallbackWarn) || ps(r.fallbackWarn) ? r.fallbackWarn : !0, rt = !!r.fallbackFormat, W = !!r.unresolving, et = Ee(r.postTranslation) ? r.postTranslation : null, R = Pe(r.processor) ? r.processor : null, L = Te(r.warnHtmlMessage) ? r.warnHtmlMessage : !0, it = !!r.escapeParameter, G = Ee(r.messageCompiler) ? r.messageCompiler : bp, ot = Ee(r.messageResolver) ? r.messageResolver : _p || Zv, nt = Ee(r.localeFallbacker) ? r.localeFallbacker : vp || Bv, z = le(r.fallbackContext) ? r.fallbackContext : void 0, K = r, gt = le(K.__datetimeFormatters) ? K.__datetimeFormatters : /* @__PURE__ */ new Map(), lt = le(K.__numberFormatters) ? K.__numberFormatters : /* @__PURE__ */ new Map(), ct = le(K.__meta) ? K.__meta : {};
  zf++;
  const _t = {
    version: s,
    cid: zf,
    locale: c,
    fallbackLocale: h,
    messages: b,
    modifiers: S,
    pluralRules: A,
    missing: x,
    missingWarn: D,
    fallbackWarn: Q,
    fallbackFormat: rt,
    unresolving: W,
    postTranslation: et,
    processor: R,
    warnHtmlMessage: L,
    escapeParameter: it,
    messageCompiler: G,
    messageResolver: ot,
    localeFallbacker: nt,
    fallbackContext: z,
    onWarn: e,
    __meta: ct
  };
  return _t.datetimeFormats = _, _t.numberFormats = w, _t.__datetimeFormatters = gt, _t.__numberFormatters = lt, __INTLIFY_PROD_DEVTOOLS__ && Fv(_t, s, ct), _t;
}
const Ha = (r) => ({ [r]: ge() });
function Ep(r, e, s, c, u) {
  const { missing: h, onWarn: b } = r;
  if (h !== null) {
    const _ = h(r, s, e, u);
    return Lt(_) ? _ : e;
  } else
    return e;
}
function Bf(r, e) {
  var c, u;
  const s = r;
  le(e) ? (c = s.__localeChainObjectCache) == null || c.delete(e) : (u = s.__localeChainCache) == null || u.delete(e);
}
function es(r, e, s) {
  Bf(r, s), r.fallbackContext && Bf(r.fallbackContext, s), r.localeFallbacker(r, s, e);
}
function uy(r, e) {
  return r === e ? !1 : r.split("-")[0] === e.split("-")[0];
}
function fy(r, e) {
  const s = e.indexOf(r);
  if (s === -1)
    return !1;
  for (let c = s + 1; c < e.length; c++)
    if (uy(r, e[c]))
      return !0;
  return !1;
}
function Sp(r, e, s, c, u, h, b) {
  const { fallbackLocale: _, localeFallbacker: w, onWarn: S } = r, A = w(
    r,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    _,
    s
  );
  for (let x = 0; x < A.length; x++) {
    const D = A[x], Q = ze(ze(c, D) || {}, e);
    if (Pe(Q) && Lt(D))
      return D;
    Ep(r, e, D, u, b);
  }
  return null;
}
function kp(r, e, s) {
  let c = `${r}__${e}`;
  return Pe(s) && !Al(s) && (c = `${c}__${JSON.stringify(s)}`), c;
}
function xp(r, e, s) {
  for (const c in s) {
    const u = `${e}__${c}`;
    for (const h of r.keys())
      (h === u || h.startsWith(`${u}__`)) && r.delete(h);
  }
}
function Cp(r, e, s, c) {
  const [, u, h, b] = r;
  let _ = s;
  return Lt(u) ? e.key = u : Pe(u) && Object.keys(u).forEach((w) => {
    c.includes(w) ? _[w] = u[w] : e[w] = u[w];
  }), Lt(h) ? e.locale = h : Pe(h) && (_ = h), Pe(b) && (_ = b), _;
}
function jf(r, ...e) {
  const { datetimeFormats: s, unresolving: c, onWarn: u } = r, { __datetimeFormatters: h } = r;
  if (!Lt(e[0]) && !Yd(e[0]) && !je(e[0]))
    return ms;
  const [b, _, w, S] = al(...e), A = Te(w.missingWarn) ? w.missingWarn : r.missingWarn, x = Te(w.fallbackWarn) ? w.fallbackWarn : r.fallbackWarn, D = !!w.part, Q = Ol(r, w);
  if (!Lt(b) || b === "") {
    const L = new Intl.DateTimeFormat(Q.replace(/!/g, ""), S);
    return D ? L.formatToParts(_) : L.format(_);
  }
  const rt = Sp(r, b, Q, s, A, x, "datetime format");
  if (!Lt(rt))
    return c ? As : b;
  const W = s[rt][b], et = kp(rt, b, S);
  let R = h.get(et);
  return R || (R = new Intl.DateTimeFormat(rt, qe({}, W, S)), h.set(et, R)), D ? R.formatToParts(_) : R.format(_);
}
const Mp = [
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
function al(...r) {
  const [e] = r, s = ge(), c = ge();
  let u;
  if (Lt(e)) {
    const b = e.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!b)
      throw ar(sr.INVALID_ISO_DATE_ARGUMENT);
    const _ = b[3] ? b[3].trim().startsWith("T") ? `${b[1].trim()}${b[3].trim()}` : `${b[1].trim()}T${b[3].trim()}` : b[1].trim();
    u = new Date(_);
    try {
      u.toISOString();
    } catch {
      throw ar(sr.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (Yd(e)) {
    if (isNaN(e.getTime()))
      throw ar(sr.INVALID_DATE_ARGUMENT);
    u = e;
  } else if (je(e))
    u = e;
  else
    throw ar(sr.INVALID_ARGUMENT);
  const h = Cp(r, s, c, Mp);
  return [s.key || "", u, s, h];
}
function qf(r, e, s) {
  xp(r.__datetimeFormatters, e, s);
}
function Hf(r, ...e) {
  const { numberFormats: s, unresolving: c, onWarn: u } = r, { __numberFormatters: h } = r;
  if (!je(e[0]))
    return ms;
  const [b, _, w, S] = ll(...e), A = Te(w.missingWarn) ? w.missingWarn : r.missingWarn, x = Te(w.fallbackWarn) ? w.fallbackWarn : r.fallbackWarn, D = !!w.part, Q = Ol(r, w);
  if (!Lt(b) || b === "") {
    const L = new Intl.NumberFormat(Q.replace(/!/g, ""), S);
    return D ? L.formatToParts(_) : L.format(_);
  }
  const rt = Sp(r, b, Q, s, A, x, "number format");
  if (!Lt(rt))
    return c ? As : b;
  const W = s[rt][b], et = kp(rt, b, S);
  let R = h.get(et);
  return R || (R = new Intl.NumberFormat(rt, qe({}, W, S)), h.set(et, R)), D ? R.formatToParts(_) : R.format(_);
}
const Ap = [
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
function ll(...r) {
  const [e] = r, s = ge(), c = ge();
  if (!je(e))
    throw ar(sr.INVALID_ARGUMENT);
  const u = e, h = Cp(r, s, c, Ap);
  return [s.key || "", u, s, h];
}
function Vf(r, e, s) {
  xp(r.__numberFormatters, e, s);
}
const dy = (r) => r, py = (r) => "", hy = "text", my = (r) => r.length === 0 ? "" : Rl(r), gy = Gd;
function Va(r, e) {
  return r = Math.abs(r), e === 2 ? r === 1 ? 0 : 1 : Math.min(r, 2);
}
function by(r) {
  var s, c;
  const e = je(r.pluralIndex) ? r.pluralIndex : -1;
  return je((s = r.named) == null ? void 0 : s.count) ? r.named.count : je((c = r.named) == null ? void 0 : c.n) ? r.named.n : e;
}
function _y(r) {
  const e = ge();
  for (const s of Object.keys(r)) {
    const c = r[s];
    e[s] = Lt(c) ? xs(c) : c;
  }
  return e;
}
function vy(r = {}) {
  var it, G, ot;
  const e = r.locale, s = by(r), c = Lt(e) && r.pluralRules && Ee(ze(r.pluralRules, e)) ? r.pluralRules[e] : Va, u = c === Va ? void 0 : Va, h = (nt) => nt[c(s, nt.length, u)], b = r.list || [], _ = (nt) => b[nt], w = r.named || ge(), S = je(r.pluralIndex), A = r.escapeNamed ? _y(w) : null, x = (nt) => {
    let z;
    return A && nt in A ? z = A[nt] : (z = Kd(nt) ? ze(w, nt) : w[nt], A && Lt(z) && (z = xs(z))), S && !z && (nt === "count" || nt === "n") ? r.pluralIndex : z;
  };
  function D(nt, z) {
    const K = Ee(r.messages) ? r.messages(nt, !!z) : le(r.messages) ? r.messages[nt] : !1;
    return K || (r.parent ? r.parent.message(nt) : py);
  }
  const Q = (nt) => r.modifiers ? ze(r.modifiers, nt) : dy, rt = Ee((it = r.processor) == null ? void 0 : it.normalize) ? r.processor.normalize : my, W = Ee((G = r.processor) == null ? void 0 : G.interpolate) ? r.processor.interpolate : gy, et = Lt((ot = r.processor) == null ? void 0 : ot.type) ? r.processor.type : hy, L = {
    list: _,
    named: x,
    plural: h,
    linked: (nt, ...z) => {
      const [K, gt] = z;
      let lt = "text", ct = "";
      z.length === 1 ? le(K) ? (ct = K.modifier || ct, lt = K.type || lt) : Lt(K) && (ct = K || ct) : z.length === 2 && (Lt(K) && (ct = K || ct), Lt(gt) && (lt = gt || lt));
      const _t = D(nt, !0)(L), Rt = _t === "" || _t === void 0 ? nt : _t, xt = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        lt === "vnode" && Re(Rt) && ct ? Rt[0] : Rt
      );
      if (!ct)
        return xt;
      const It = Q(ct);
      return Ee(It) ? It(xt, lt) : xt;
    },
    message: D,
    type: et,
    interpolate: W,
    normalize: rt,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: qe(ge(), b, A || w, S ? { count: x("count"), n: x("n") } : {})
  };
  return L;
}
const Wf = () => "", yy = Object.freeze(ge()), lr = (r) => Ee(r), Wo = (r) => Lt(r) || Kr(r) || lr(r);
function Yf(r, ...e) {
  const { fallbackFormat: s, postTranslation: c, unresolving: u, messageCompiler: h, fallbackLocale: b, messages: _ } = r, [w, S] = ul(...e), A = Te(S.missingWarn) ? S.missingWarn : r.missingWarn, x = Te(S.fallbackWarn) ? S.fallbackWarn : r.fallbackWarn, D = Te(S.escapeParameter) ? S.escapeParameter : r.escapeParameter, Q = !!S.resolvedMessage, rt = Lt(S.default) ? S.default : (Te(S.default) ? S.default : s) ? h ? w : () => w : null, W = rt != null && (Lt(rt) || Ee(rt)), et = Ol(r, S);
  D && wy(S);
  let [R, L, it] = Q ? [w, et, ze(_, et) || ge()] : cl(r, w, et, b, x, A), G = R, ot = w;
  if (!Q && !Wo(G) && W && (G = rt, ot = G), !Q && (!Wo(G) || !Lt(L)))
    return u ? As : w;
  let nt = !1;
  const z = () => {
    nt = !0;
  }, K = lr(G) ? G : Tp(r, w, L, G, ot, z);
  if (nt)
    return G;
  const gt = r.processor == null ? K[gp] : void 0, lt = gt === void 0 ? vy(Ay(r, L, it, S, D)) : void 0, ct = ky(r, K, lt, gt);
  let _t = c ? c(ct, w) : ct;
  if (D && Lt(_t) && (_t = tv(_t)), __INTLIFY_PROD_DEVTOOLS__) {
    const Rt = {
      timestamp: Date.now(),
      key: Lt(w) ? w : lr(G) ? G.key : "",
      locale: L || (lr(G) ? G.locale : ""),
      format: Lt(G) ? G : lr(G) ? G.source : "",
      message: _t
    };
    Rt.meta = qe({}, r.__meta, /* @__PURE__ */ ay() || {}), $v(Rt);
  }
  return _t;
}
function wy(r) {
  Re(r.list) && (r.list = r.list.map((e) => Lt(e) ? xs(e) : e));
}
function Ey(r) {
  return Lt(r) ? r : xs(Gd(r));
}
function Sy(r, e) {
  return !e || Ee(r == null ? void 0 : r.interpolate) ? r : qe({}, r, {
    interpolate: Ey
  });
}
function cl(r, e, s, c, u, h) {
  const { messages: b, onWarn: _, messageResolver: w, localeFallbacker: S } = r, A = S(r, c, s);
  let x = ge(), D, Q = null;
  const rt = "translate";
  for (let W = 0; W < A.length && (D = A[W], x = ze(b, D) || ge(), (Q = w(x, e)) === null && (Q = ze(x, e)), !Wo(Q)); W++)
    if (!fy(D, A)) {
      const et = Ep(
        r,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        e,
        D,
        h,
        rt
      );
      et !== e && (Q = et);
    }
  return [Q, D, x];
}
function Tp(r, e, s, c, u, h) {
  const { messageCompiler: b, warnHtmlMessage: _ } = r;
  if (lr(c)) {
    const S = c;
    return S.locale = S.locale || s, S.key = S.key || e, S;
  }
  if (b == null) {
    const S = (() => c);
    return S.locale = s, S.key = e, S;
  }
  const w = b(c, Cy(r, s, u, c, _, h));
  return w.locale = s, w.key = e, w.source = c, w;
}
function ky(r, e, s, c) {
  return s ? e(s) : c;
}
function xy(r) {
  const e = Object.getPrototypeOf(r);
  return e === Object.prototype || e === null;
}
function ul(...r) {
  const [e, s, c] = r;
  if (!Lt(e) && !je(e) && !lr(e) && !Kr(e))
    throw ar(sr.INVALID_ARGUMENT);
  const u = je(e) ? String(e) : (lr(e), e);
  if (s === void 0 && c === void 0)
    return [u, yy];
  const h = ge();
  return je(s) ? h.plural = s : Lt(s) ? h.default = s : Pe(s) && !(Al(s) && xy(s)) ? h.named = s : Re(s) && (h.list = s), je(c) ? h.plural = c : Lt(c) ? h.default = c : Pe(c) && qe(h, c), [u, h];
}
function Cy(r, e, s, c, u, h) {
  return {
    locale: e,
    key: s,
    warnHtmlMessage: u,
    onError: (b) => {
      throw h && h(b), b;
    },
    onCacheKey: (b) => w_(e, s, b)
  };
}
function My(r, e, s, c, u) {
  const { messages: h, messageResolver: b, localeFallbacker: _ } = r, w = _(r, c, s);
  for (let S = 0; S < w.length; S++) {
    const A = ze(h, w[S]);
    if (A == null)
      continue;
    let x = A === u ? null : b(A, e);
    if (x === null && (x = ze(A, e)), Wo(x))
      return x;
  }
  return null;
}
function Ay(r, e, s, c, u) {
  const { modifiers: h, pluralRules: b, messageResolver: _, fallbackLocale: w, fallbackContext: S } = r, A = Te(c.fallbackWarn) ? c.fallbackWarn : r.fallbackWarn, x = Te(c.missingWarn) ? c.missingWarn : r.missingWarn, Q = {
    locale: e,
    modifiers: h,
    pluralRules: b,
    messages: (W, et) => {
      let R = _(s, W);
      if (R == null && et && S && My(r, W, e, w, s) != null && (R = cl(r, W, e, w, A, x)[0]), R == null && (S || et)) {
        const [L, , it] = cl(
          S || r,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          W,
          e,
          w,
          A,
          x
        );
        R = L ?? _(it, W);
      }
      if (Lt(R) || Kr(R)) {
        let L = !1;
        const G = Tp(r, W, e, R, W, () => {
          L = !0;
        });
        return L ? Wf : G;
      } else return lr(R) ? R : Wf;
    }
  }, rt = Sy(r.processor, u);
  return rt && (Q.processor = rt), c.list && (Q.list = c.list), c.named && (Q.named = c.named, u && (Q.escapeNamed = !0)), je(c.plural) && (Q.pluralIndex = c.plural), Q;
}
Cv();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const Ty = "11.4.27";
function Ry() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (ks().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const Nn = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: zv,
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
function Dn(r, ...e) {
  return Cs(r, null, void 0);
}
const fl = /* @__PURE__ */ _r("__translateVNode"), dl = /* @__PURE__ */ _r("__datetimeParts"), pl = /* @__PURE__ */ _r("__numberParts"), Ny = _r("__setPluralRules"), Py = /* @__PURE__ */ _r("__injectWithOption"), go = /* @__PURE__ */ _r("__dispose");
let Rp = null;
{
  const r = ks().__VUE_INSTANCE_SETTERS__;
  Re(r) && r.push((e) => {
    Rp = e;
  });
}
function zr(r) {
  return !!Kd(r);
}
function Yo(r) {
  if (!le(r) || Kr(r))
    return r;
  for (const e in r)
    if (Hn(r, e))
      if (!e.includes("."))
        le(r[e]) && Yo(r[e]);
      else {
        const s = e.split("."), c = s.length - 1;
        let u = r, h = !1;
        for (let _ = 0; _ < c; _++) {
          if (s[_] === "__proto__")
            throw new Error(`unsafe key: ${s[_]}`);
          if (s[_] in u || (u[s[_]] = ge()), !le(u[s[_]])) {
            h = !0;
            break;
          }
          if (Kr(u[s[_]]) && mp.includes(s[_ + 1])) {
            h = !0;
            break;
          }
          u = u[s[_]];
        }
        h || (u[s[c]] = r[e], delete r[e]);
        const b = u[s[c]];
        le(b) && Yo(b);
      }
  return r;
}
function Np(r, e) {
  const { messages: s, __i18n: c, messageResolver: u, flatJson: h } = e, b = Pe(s) ? s : Re(c) ? ge() : { [r]: ge() };
  if (Re(c) && c.forEach((_) => {
    if ("locale" in _ && "resource" in _) {
      const { locale: w, resource: S } = _;
      if (w) {
        if (zr(w))
          return;
        b[w] = ze(b, w) || ge(), as(S, b[w]);
      } else
        as(S, b);
    } else
      Lt(_) && as(JSON.parse(_), b);
  }), u == null && h)
    for (const _ in b)
      Hn(b, _) && Yo(b[_]);
  return b;
}
function Pp(r) {
  return r.type;
}
function Oy(r, e, s) {
  let c = le(e.messages) ? e.messages : ge();
  "__i18nGlobal" in s && (c = Np(r.locale.value, {
    messages: c,
    __i18n: s.__i18nGlobal
  }));
  const u = Object.keys(c);
  u.length && u.forEach((h) => {
    r.mergeLocaleMessage(h, c[h]);
  });
  {
    if (le(e.datetimeFormats)) {
      const h = Object.keys(e.datetimeFormats);
      h.length && h.forEach((b) => {
        r.mergeDateTimeFormat(b, e.datetimeFormats[b]);
      });
    }
    if (le(e.numberFormats)) {
      const h = Object.keys(e.numberFormats);
      h.length && h.forEach((b) => {
        r.mergeNumberFormat(b, e.numberFormats[b]);
      });
    }
  }
}
function Kf(r) {
  return Qn(Ug, null, r, 0);
}
function Il() {
  return Rp ?? Dg();
}
function Op(r) {
  return r.scope;
}
function Iy(r, e) {
  const s = Op(r);
  s.active ? s.run(() => dd(e)) : e();
}
const Xf = "__INTLIFY_META__", Gf = () => [], Ly = () => !1;
let Jf = 0;
function Qf(r) {
  return ((e, s, c, u) => r(s, c, Il() || void 0, u));
}
const Dy = /* @__NO_SIDE_EFFECTS__ */ () => {
  const r = Il();
  let e = null;
  return r && (e = Pp(r)[Xf]) ? { [Xf]: e } : null;
};
function hl(r = {}) {
  const { __root: e, __injectWithOption: s } = r, c = e === void 0, u = r.flatJson, h = ds ? Be : Lg;
  let b = Te(r.inheritLocale) ? r.inheritLocale : !0;
  const _ = h(
    // prettier-ignore
    e && b ? e.locale.value : Lt(r.locale) ? r.locale : hs
  ), w = h(
    // prettier-ignore
    e && b ? e.fallbackLocale.value : Lt(r.fallbackLocale) || Re(r.fallbackLocale) || Pe(r.fallbackLocale) || r.fallbackLocale === !1 ? r.fallbackLocale : _.value
  ), S = h(Np(_.value, r)), A = h(Pe(r.datetimeFormats) ? r.datetimeFormats : { [_.value]: {} }), x = h(Pe(r.numberFormats) ? r.numberFormats : { [_.value]: {} });
  let D = e ? e.missingWarn : Te(r.missingWarn) || ps(r.missingWarn) ? r.missingWarn : !0, Q = e ? e.fallbackWarn : Te(r.fallbackWarn) || ps(r.fallbackWarn) ? r.fallbackWarn : !0, rt = e ? e.fallbackRoot : Te(r.fallbackRoot) ? r.fallbackRoot : !0, W = !!r.fallbackFormat, et = Ee(r.missing) ? r.missing : null, R = Ee(r.missing) ? Qf(r.missing) : null, L = Ee(r.postTranslation) ? r.postTranslation : null, it = e ? e.warnHtmlMessage : Te(r.warnHtmlMessage) ? r.warnHtmlMessage : !0, G = !!r.escapeParameter;
  const ot = e ? e.modifiers : Pe(r.modifiers) ? r.modifiers : {};
  let nt = r.pluralRules || e && e.pluralRules, z;
  z = (() => {
    c && Uf(null);
    const ft = {
      version: Ty,
      locale: _.value,
      fallbackLocale: w.value,
      messages: S.value,
      modifiers: ot,
      pluralRules: nt,
      missing: R === null ? void 0 : R,
      missingWarn: D,
      fallbackWarn: Q,
      fallbackFormat: W,
      unresolving: !0,
      postTranslation: L === null ? void 0 : L,
      warnHtmlMessage: it,
      escapeParameter: G,
      messageResolver: r.messageResolver,
      messageCompiler: r.messageCompiler,
      __meta: { framework: "vue" }
    };
    ft.datetimeFormats = A.value, ft.numberFormats = x.value;
    const Ct = cy(ft);
    return c && Uf(Ct), Ct;
  })(), es(z, _.value, w.value);
  function gt() {
    return [
      _.value,
      w.value,
      S.value,
      A.value,
      x.value
    ];
  }
  const lt = Ne({
    get: () => _.value,
    set: (ft) => {
      z.locale = ft, _.value = ft;
    }
  });
  function ct(ft) {
    c || (z.fallbackContext = ly());
    try {
      return ft();
    } finally {
      c || (z.fallbackContext = void 0);
    }
  }
  function _t(ft) {
    ct(() => es(z, _.value, ft));
  }
  const Rt = Ne({
    get: () => w.value,
    set: (ft) => {
      w.value = ft, z.fallbackLocale = w.value, _t(w.value);
    }
  }), xt = Ne(() => S.value), It = /* @__PURE__ */ Ne(() => A.value), jt = /* @__PURE__ */ Ne(() => x.value);
  function ue() {
    return Ee(L) ? L : null;
  }
  function be(ft) {
    L = ft, z.postTranslation = ft;
  }
  function fe() {
    return et;
  }
  function Jt(ft) {
    R = Ee(ft) ? Qf(ft) : null, et = Ee(ft) ? ft : null, z.missing = R;
  }
  const Xt = (ft, Ct, ke, ee, yn, wn) => {
    gt();
    let Vn;
    try {
      __INTLIFY_PROD_DEVTOOLS__, Vn = ct(() => ft(z));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (ke !== "translate exists" && // for not `te` (e.g `t`)
    je(Vn) && Vn === As || ke === "translate exists" && !Vn) {
      const [Xr, wr, Gr] = Ct();
      return e && rt ? ee(e) : yn(Xr);
    } else {
      if (wn(Vn))
        return Vn;
      throw Dn(Nn.UNEXPECTED_RETURN_TYPE);
    }
  };
  function ne(...ft) {
    return Xt((Ct) => Reflect.apply(Yf, null, [Ct, ...ft]), () => ul(...ft), "translate", (Ct) => Reflect.apply(Ct.t, Ct, [...ft]), (Ct) => Ct, (Ct) => Lt(Ct));
  }
  function Ft(...ft) {
    const [Ct, ke, ee] = ft;
    if (ee && !le(ee))
      throw Dn(Nn.INVALID_ARGUMENT);
    return ne(Ct, ke, qe({ resolvedMessage: !0 }, ee || {}));
  }
  function Se(...ft) {
    return Xt((Ct) => Reflect.apply(jf, null, [Ct, ...ft]), () => al(...ft), "datetime format", (Ct) => Reflect.apply(Ct.d, Ct, [...ft]), () => ms, (Ct) => Lt(Ct) || Re(Ct));
  }
  function Ht(...ft) {
    return Xt((Ct) => Reflect.apply(Hf, null, [Ct, ...ft]), () => ll(...ft), "number format", (Ct) => Reflect.apply(Ct.n, Ct, [...ft]), () => ms, (Ct) => Lt(Ct) || Re(Ct));
  }
  function ce(ft) {
    return ft.map((Ct) => Lt(Ct) || je(Ct) || Te(Ct) ? Kf(String(Ct)) : Ct);
  }
  const Yt = {
    normalize: ce,
    interpolate: (ft) => ft,
    type: "vnode"
  };
  function Zt(...ft) {
    return Xt((Ct) => {
      let ke;
      const ee = Ct;
      try {
        ee.processor = Yt, ke = Reflect.apply(Yf, null, [ee, ...ft]);
      } finally {
        ee.processor = null;
      }
      return ke;
    }, () => ul(...ft), "translate", (Ct) => Ct[fl](...ft), (Ct) => [Kf(Ct)], (Ct) => Re(Ct));
  }
  function Oe(...ft) {
    return Xt((Ct) => Reflect.apply(Hf, null, [Ct, ...ft]), () => ll(...ft), "number format", (Ct) => Ct[pl](...ft), Gf, (Ct) => Lt(Ct) || Re(Ct));
  }
  function Ke(...ft) {
    return Xt((Ct) => Reflect.apply(jf, null, [Ct, ...ft]), () => al(...ft), "datetime format", (Ct) => Ct[dl](...ft), Gf, (Ct) => Lt(Ct) || Re(Ct));
  }
  function $t(ft) {
    nt = ft, z.pluralRules = nt;
  }
  function te(ft, Ct) {
    const ke = we(ft), ee = z.messageResolver(ke, Ct);
    return ee === null ? ze(ke, Ct) : ee;
  }
  function Le(ft, Ct) {
    return Xt(() => {
      if (!ft)
        return !1;
      const ke = Lt(Ct) ? Ct : _.value, ee = Lt(Ct) ? [ke] : z.localeFallbacker(z, w.value, ke);
      for (let yn = 0; yn < ee.length; yn++)
        if (Wo(te(ee[yn], ft)))
          return !0;
      return !1;
    }, () => [ft], "translate exists", (ke) => Reflect.apply(ke.te, ke, [ft, Ct]), Ly, (ke) => Te(ke));
  }
  function He(ft) {
    let Ct = null;
    const ke = z.localeFallbacker(z, w.value, _.value);
    for (let ee = 0; ee < ke.length; ee++) {
      const yn = te(ke[ee], ft);
      if (yn != null) {
        Ct = yn;
        break;
      }
    }
    return Ct;
  }
  function Ve(ft) {
    const Ct = He(ft);
    return Ct ?? (e && rt ? e.tm(ft) || {} : {});
  }
  function we(ft) {
    return ze(S.value, ft) || {};
  }
  function Bt(ft, Ct) {
    zr(ft) || (u && Yo(Ct), S.value[ft] = Ct, z.messages = S.value);
  }
  function P(ft, Ct) {
    zr(ft) || (S.value[ft] = ze(S.value, ft) || {}, u && Yo(Ct), as(Ct, S.value[ft]), z.messages = S.value);
  }
  function U(ft) {
    return ze(A.value, ft) || {};
  }
  function st(ft, Ct) {
    zr(ft) || (A.value[ft] = Ct, z.datetimeFormats = A.value, qf(z, ft, Ct));
  }
  function Tt(ft, Ct) {
    zr(ft) || (A.value[ft] = qe(ze(A.value, ft) || {}, Ct), z.datetimeFormats = A.value, qf(z, ft, Ct));
  }
  function Kt(ft) {
    return ze(x.value, ft) || {};
  }
  function ie(ft, Ct) {
    zr(ft) || (x.value[ft] = Ct, z.numberFormats = x.value, Vf(z, ft, Ct));
  }
  function We(ft, Ct) {
    zr(ft) || (x.value[ft] = qe(ze(x.value, ft) || {}, Ct), z.numberFormats = x.value, Vf(z, ft, Ct));
  }
  Jf++, jr(w, () => _t(w.value), { deep: !0, flush: "sync" }), e && ds && (jr(e.locale, (ft) => {
    b && (_.value = ft, z.locale = ft, es(z, _.value, w.value));
  }), jr(e.fallbackLocale, (ft) => {
    b && (w.value = ft, z.fallbackLocale = w.value, es(z, _.value, w.value));
  }));
  const Ie = {
    id: Jf,
    locale: lt,
    fallbackLocale: Rt,
    get inheritLocale() {
      return b;
    },
    set inheritLocale(ft) {
      b = ft, ft && e && (lt.value = e.locale.value, Rt.value = e.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(S.value).sort();
    },
    messages: xt,
    get modifiers() {
      return ot;
    },
    get pluralRules() {
      return nt || {};
    },
    get isGlobal() {
      return c;
    },
    get missingWarn() {
      return D;
    },
    set missingWarn(ft) {
      D = ft, z.missingWarn = D;
    },
    get fallbackWarn() {
      return Q;
    },
    set fallbackWarn(ft) {
      Q = ft, z.fallbackWarn = Q;
    },
    get fallbackRoot() {
      return rt;
    },
    set fallbackRoot(ft) {
      rt = ft;
    },
    get fallbackFormat() {
      return W;
    },
    set fallbackFormat(ft) {
      W = ft, z.fallbackFormat = W;
    },
    get warnHtmlMessage() {
      return it;
    },
    set warnHtmlMessage(ft) {
      it = ft, z.warnHtmlMessage = ft;
    },
    get escapeParameter() {
      return G;
    },
    set escapeParameter(ft) {
      G = ft, z.escapeParameter = ft;
    },
    t: ne,
    getLocaleMessage: we,
    setLocaleMessage: Bt,
    mergeLocaleMessage: P,
    getPostTranslationHandler: ue,
    setPostTranslationHandler: be,
    getMissingHandler: fe,
    setMissingHandler: Jt,
    [Ny]: $t
  };
  return Ie.datetimeFormats = It, Ie.numberFormats = jt, Ie.rt = Ft, Ie.te = Le, Ie.tm = Ve, Ie.d = Se, Ie.n = Ht, Ie.getDateTimeFormat = U, Ie.setDateTimeFormat = st, Ie.mergeDateTimeFormat = Tt, Ie.getNumberFormat = Kt, Ie.setNumberFormat = ie, Ie.mergeNumberFormat = We, Ie[Py] = s, Ie[fl] = Zt, Ie[dl] = Ke, Ie[pl] = Oe, Ie;
}
const Ll = {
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
function Fy({ slots: r }, e) {
  return e.length === 1 && e[0] === "default" ? (r.default ? r.default() : []).reduce((c, u) => [
    ...c,
    // prettier-ignore
    ...u.type === De ? u.children : [u]
  ], []) : e.reduce((s, c) => {
    const u = r[c];
    return u && (s[c] = u()), s;
  }, ge());
}
function Ip() {
  return De;
}
const $y = /* @__PURE__ */ gl({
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
  }, Ll),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(r, e) {
    const { slots: s, attrs: c } = e, u = r.i18n || Mn({
      useScope: r.scope,
      __useComponent: !0
    });
    return () => {
      const h = () => {
        const w = Object.keys(s).filter((x) => x[0] !== "_"), S = ge();
        r.locale && (S.locale = r.locale), r.plural !== void 0 && (S.plural = Lt(r.plural) ? +r.plural : r.plural);
        const A = Fy(e, w);
        return u[fl](r.keypath, A, S);
      }, b = qe(ge(), c), _ = Lt(r.tag) || le(r.tag) ? r.tag : Ip();
      return le(_) ? ls(_, b, { default: h }) : ls(_, b, h());
    };
  }
}), Zf = $y;
function Uy(r) {
  return Re(r) && !Lt(r[0]);
}
function Lp(r, e, s, c) {
  const { slots: u, attrs: h } = e;
  return () => {
    const b = () => {
      const S = { part: !0 };
      let A = ge();
      r.locale && (S.locale = r.locale), Lt(r.format) ? S.key = r.format : le(r.format) && (Lt(r.format.key) && (S.key = r.format.key), A = Object.keys(r.format).reduce((Q, rt) => s.includes(rt) ? qe(ge(), Q, { [rt]: r.format[rt] }) : Q, ge()));
      const x = c(r.value, S, A);
      let D = [S.key];
      return Re(x) ? D = x.map((Q, rt) => {
        const W = u[Q.type], et = W ? W({ [Q.type]: Q.value, index: rt, parts: x }) : [Q.value];
        return Uy(et) && (et[0].key = `${Q.type}-${rt}`), et;
      }) : Lt(x) && (D = [x]), D;
    }, _ = qe(ge(), h), w = Lt(r.tag) || le(r.tag) ? r.tag : Ip();
    return le(w) ? ls(w, _, { default: b }) : ls(w, _, b());
  };
}
const zy = /* @__PURE__ */ gl({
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
  }, Ll),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(r, e) {
    const s = r.i18n || Mn({
      useScope: r.scope,
      __useComponent: !0
    });
    return Lp(r, e, Ap, (...c) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      s[pl](...c)
    ));
  }
}), td = zy;
function By(r, e) {
  const s = r;
  if (r.mode === "composition")
    return s.__getInstance(e) || r.global;
  {
    const c = s.__getInstance(e);
    return c != null ? c.__composer : r.global.__composer;
  }
}
function jy(r) {
  const e = (b) => {
    const { instance: _, value: w } = b;
    if (!_ || !_.$)
      throw Dn(Nn.UNEXPECTED_ERROR);
    const S = By(r, _.$), A = ed(w);
    return [
      Reflect.apply(S.t, S, [...nd(A)]),
      S
    ];
  };
  return {
    created: (b, _) => {
      const [w, S] = e(_);
      if (ds) {
        const A = Op(_.instance.$);
        A.active && (b.__i18nWatcher = A.run(() => jr(S.locale, () => {
          _.instance && _.instance.$forceUpdate();
        })));
      }
      b.__composer = S, b.textContent = w;
    },
    unmounted: (b) => {
      ds && b.__i18nWatcher && (b.__i18nWatcher(), b.__i18nWatcher = void 0, delete b.__i18nWatcher), b.__composer && (b.__composer = void 0, delete b.__composer);
    },
    beforeUpdate: (b, { value: _ }) => {
      if (b.__composer) {
        const w = b.__composer, S = ed(_);
        b.textContent = Reflect.apply(w.t, w, [
          ...nd(S)
        ]);
      }
    },
    getSSRProps: (b) => {
      const [_] = e(b);
      return { textContent: _ };
    }
  };
}
function ed(r) {
  if (Lt(r))
    return { path: r };
  if (Pe(r)) {
    if (!("path" in r))
      throw Dn(Nn.REQUIRED_VALUE, "path");
    return r;
  } else
    throw Dn(Nn.INVALID_VALUE);
}
function nd(r) {
  const { path: e, locale: s, args: c, choice: u, plural: h } = r, b = {}, _ = c || {};
  return Lt(s) && (b.locale = s), je(u) && (b.plural = u), je(h) && (b.plural = h), [e, _, b];
}
function qy(r, e, ...s) {
  const c = Pe(s[0]) ? s[0] : {};
  (Te(c.globalInstall) ? c.globalInstall : !0) && ([Zf.name, "I18nT"].forEach((h) => r.component(h, Zf)), [td.name, "I18nN"].forEach((h) => r.component(h, td)), [id.name, "I18nD"].forEach((h) => r.component(h, id))), r.directive("t", jy(e));
}
const Hy = /* @__PURE__ */ _r("global-vue-i18n");
function Vy(r = {}) {
  const e = Te(r.globalInjection) ? r.globalInjection : !0, s = /* @__PURE__ */ new Map(), [c, u] = Wy(r), h = /* @__PURE__ */ _r("");
  function b(A) {
    return s.get(A) || null;
  }
  function _(A, x) {
    s.set(A, x);
  }
  function w(A) {
    s.delete(A);
  }
  const S = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(A, ...x) {
      if (A.__VUE_I18N_SYMBOL__ = h, A.provide(A.__VUE_I18N_SYMBOL__, S), Pe(x[0])) {
        const rt = x[0];
        S.__composerExtend = rt.__composerExtend, S.__vueI18nExtend = rt.__vueI18nExtend;
      }
      let D = null;
      e && (D = Zy(A, S.global)), qy(A, S, ...x);
      const Q = A.unmount;
      A.unmount = () => {
        D && D(), S.dispose(), Q();
      };
    },
    // global accessor
    get global() {
      return u;
    },
    dispose() {
      c.stop();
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
function Mn(r = {}) {
  const e = Il();
  if (e == null)
    throw Dn(Nn.MUST_BE_CALL_SETUP_TOP);
  if (!e.isCE && e.appContext.app != null && !e.appContext.app.__VUE_I18N_SYMBOL__)
    throw Dn(Nn.NOT_INSTALLED);
  const s = Yy(e), c = Xy(s), u = Pp(e), h = Ky(r, u);
  if (h === "global")
    return Oy(c, r, u), c;
  if (h === "parent") {
    let w = rd(s, e, r.__useComponent);
    return w == null && (w = c), w;
  }
  if (h === "isolated") {
    if (s.mode !== "composition")
      throw Dn(Nn.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const w = s, S = qe({}, r), A = rd(s, e);
    S.__root = A || c;
    const x = hl(S);
    return w.__composerExtend && (x[go] = w.__composerExtend(x)), Fg() && dd(() => {
      const Q = x[go];
      Q && (Q(), delete x[go]);
    }), x;
  }
  const b = s;
  let _ = b.__getInstance(e);
  if (_ == null) {
    const w = qe({}, r);
    "__i18n" in u && (w.__i18n = u.__i18n), c && (w.__root = c), _ = hl(w), b.__composerExtend && (_[go] = b.__composerExtend(_)), b.__setInstance(e, _), Jy(b, e, _);
  }
  return _;
}
function Wy(r, e) {
  const s = Og(), c = s.run(() => hl(r));
  if (c == null)
    throw Dn(Nn.UNEXPECTED_ERROR);
  return [s, c];
}
function Yy(r) {
  const e = $g(r.isCE ? Hy : r.appContext.app.__VUE_I18N_SYMBOL__);
  if (!e)
    throw Dn(r.isCE ? Nn.NOT_INSTALLED_WITH_PROVIDE : Nn.UNEXPECTED_ERROR);
  return e;
}
function Ky(r, e) {
  return Al(r) ? "__i18n" in e ? "local" : "global" : r.useScope ? r.useScope : "local";
}
function Xy(r) {
  return r.mode === "composition" ? r.global : r.global.__composer;
}
function rd(r, e, s = !1) {
  let c = null;
  const u = e.root;
  let h = Gy(e, s);
  for (; h != null; ) {
    const b = r;
    if (r.mode === "composition" && (c = b.__getInstance(h)), c != null || u === h)
      break;
    h = h.parent;
  }
  return c;
}
function Gy(r, e = !1) {
  return r == null ? null : e && r.vnode.ctx || r.parent;
}
function Jy(r, e, s) {
  Ko(() => {
  }, e), Iy(e, () => {
    const c = s;
    r.__deleteInstance(e);
    const u = c[go];
    u && (u(), delete c[go]);
  });
}
const Qy = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], od = ["t", "rt", "d", "n", "tm", "te"];
function Zy(r, e) {
  const s = /* @__PURE__ */ Object.create(null);
  return Qy.forEach((u) => {
    const h = Object.getOwnPropertyDescriptor(e, u);
    if (!h)
      throw Dn(Nn.UNEXPECTED_ERROR);
    const b = Ig(h.value) ? {
      get() {
        return h.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(_) {
        h.value.value = _;
      }
    } : {
      get() {
        return h.get && h.get();
      }
    };
    Object.defineProperty(s, u, b);
  }), r.config.globalProperties.$i18n = s, od.forEach((u) => {
    const h = Object.getOwnPropertyDescriptor(e, u);
    if (!h || !h.value)
      throw Dn(Nn.UNEXPECTED_ERROR);
    Object.defineProperty(r.config.globalProperties, `$${u}`, h);
  }), () => {
    delete r.config.globalProperties.$i18n, od.forEach((u) => {
      delete r.config.globalProperties[`$${u}`];
    });
  };
}
const t1 = /* @__PURE__ */ gl({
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
  }, Ll),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(r, e) {
    const s = r.i18n || Mn({
      useScope: r.scope,
      __useComponent: !0
    });
    return Lp(r, e, Mp, (...c) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      s[dl](...c)
    ));
  }
}), id = t1;
Ry();
ry(Lv);
oy(ty);
iy(jv);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const r = ks();
  r.__INTLIFY__ = !0, Dv(r.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const Hr = Vy({
  globalInjection: !0,
  locale: typeof document > "u" ? "en" : document.documentElement.lang || "en",
  fallbackLocale: "en",
  messages: y_,
  missingWarn: !1,
  fallbackWarn: !1
});
function Qt(r, ...e) {
  if (!r) return "";
  const s = typeof document > "u" ? "" : document.documentElement.lang;
  s && Hr.global.locale.value !== s && (Hr.global.locale.value = s);
  const c = Hr.global.t(r, ...e);
  return c !== r ? c : typeof window < "u" && typeof window.gettext == "function" ? window.gettext(r) : r;
}
const Wa = {
  Name: ""
};
class gs {
  constructor(e = {}) {
    Object.assign(this, Wa), Object.assign(this, e);
  }
  // Get only the required properties
  getRequiredProperties() {
    const { name: e, description: s, category: c, subcategory: u } = this;
    return { name: e, description: s, category: c, subcategory: u };
  }
  // Get all custom/optional properties (everything except the required ones)
  getCustomProperties() {
    const e = {}, s = Object.keys(Wa);
    for (const [c, u] of Object.entries(this))
      s.includes(c) || (e[c] = u);
    return e;
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Item instance from API data
  static fromJSON(e) {
    return new gs(e);
  }
  // Clone the item with all its properties
  clone() {
    return new gs({ ...this });
  }
  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(Wa).every(
      (e) => this[e] !== void 0 && this[e] !== null
    );
  }
  // Update properties while preserving existing ones
  update(e = []) {
    return Object.assign(this, Object.fromEntries(e)), this;
  }
}
const Ya = {
  Name: ""
};
class bs {
  constructor(e = {}) {
    Object.assign(this, Ya), Object.assign(this, e);
  }
  // Get only the required properties
  getRequiredProperties() {
    const { name: e, description: s, category: c, subcategory: u } = this;
    return { name: e, description: s, category: c, subcategory: u };
  }
  // Get all custom/optional properties (everything except the required ones)
  getCustomProperties() {
    const e = {}, s = Object.keys(Ya);
    for (const [c, u] of Object.entries(this))
      s.includes(c) || (e[c] = u);
    return e;
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Location instance from API data
  static fromJSON(e) {
    return new bs(e);
  }
  // Clone the item with all its properties
  clone() {
    return new bs({ ...this });
  }
  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(Ya).every(
      (e) => this[e] !== void 0 && this[e] !== null
    );
  }
  // Update properties while preserving existing ones
  update(e = []) {
    return Object.assign(this, Object.fromEntries(e)), this;
  }
}
const e1 = {
  Name: ""
};
class _s {
  constructor(e = {}) {
    Object.assign(this, e1), s0(e) || Object.assign(this, e);
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Customer instance from API data
  static fromJSON(e) {
    return new _s(e);
  }
  // Clone the item with all its properties
  clone() {
    return new _s({ ...this });
  }
  // Update properties while preserving existing ones
  update(e = []) {
    return Object.assign(this, Object.fromEntries(e)), this;
  }
}
const Tn = {
  async getItemtree(r, e = null, s = null, c = null) {
    let u = "";
    return e && (u += "&item=" + window.admin_escape(e)), s && (u += "&location=" + window.admin_escape(s)), c && (u += "&customer=" + window.admin_escape(c)), ho.get("forecast/itemtree/?measure=" + r + u);
  },
  async getLocationtree(r, e = null, s = null, c = null) {
    let u = "";
    return e && (u += "&item=" + window.admin_escape(e)), s && (u += "&location=" + window.admin_escape(s)), c && (u += "&customer=" + window.admin_escape(c)), ho.get("forecast/locationtree/?measure=" + r + u);
  },
  async getCustomertree(r, e = null, s = null, c = null) {
    let u = "";
    return e && (u += "&item=" + window.admin_escape(e)), s && (u += "&location=" + window.admin_escape(s)), c && (u += "&customer=" + window.admin_escape(c)), ho.get("forecast/customertree/?measure=" + r + u);
  },
  async getForecastDetails(r, e = null, s = null, c = null) {
    let u = "";
    return e && (u += "&item=" + window.admin_escape(e)), s && (u += "&location=" + window.admin_escape(s)), c && (u += "&customer=" + window.admin_escape(c)), ho.get("forecast/detail/?measure=" + r + u);
  },
  async postForecastDetails(r) {
    return ho.wspost("forecast/detail/", r);
  },
  async savePreferences(r) {
    return ho.post("settings/", r);
  }
}, ye = Hr.global.t, $n = jg("forecasts", {
  state: () => ({
    item: new gs(),
    location: new bs(),
    customer: new _s(),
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
      const e = [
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
      return r.tableRows = window.preferences.rows === void 0 ? e : window.preferences.rows, r.showDescription = window.preferences.showdescription === void 0 ? !1 : window.preferences.showdescription, window.location.pathname.split("/editor/")[1] !== "" && (r.currentSequence = "ILC"), window.preferences;
    },
    currentBucketName: () => window.currentbucket
  },
  actions: {
    createFilteredRoot(r) {
      const e = {
        item: r,
        description: null,
        values: [],
        lvl: 0,
        children: !1,
        visible: !0,
        expanded: 0
      };
      return Ze(this.itemTree).length > 0 ? (e.values = [
        {
          bucketname: this.treeBuckets[0],
          value: Ze(this.itemTree).map((s) => s.values[0].value).reduce((s, c) => c = s + c)
        },
        {
          bucketname: this.treeBuckets[1],
          value: Ze(this.itemTree).map((s) => s.values[1].value).reduce((s, c) => c = s + c)
        },
        {
          bucketname: this.treeBuckets[2],
          value: Ze(this.itemTree).map((s) => s.values[2].value).reduce((s, c) => c = s + c)
        }
      ], e.children = !0) : Ze(this.locationTree).length > 0 ? e.values = Ze(this.locationTree)[0].values : Ze(this.customerTree).length > 0 && (e.values = Ze(this.customerTree)[0].values), e;
    },
    // fetch trees and forecast details in parallel
    async loadForecasts(r = null, e = null, s = null) {
      this.loading = !0, this.error = null;
      try {
        const [c, u, h, b] = await Promise.all([
          Tn.getItemtree(
            this.currentMeasure,
            r,
            e,
            s
          ),
          Tn.getLocationtree(
            this.currentMeasure,
            r,
            e,
            s
          ),
          Tn.getCustomertree(
            this.currentMeasure,
            r,
            e,
            s
          ),
          Tn.getForecastDetails(
            this.currentMeasure,
            r,
            e,
            s
          )
        ]);
        return this.processItemTree(c), this.processLocationTree(u), this.processCustomerTree(h), this.processForecastDetails(b), { itemResult: c, locationResult: u, customerResult: h, detailsResult: b };
      } catch (c) {
        throw console.error("Batch API Error:", c), this.setError({
          title: ye("Error"),
          message: ye("Unable to fetch forecast data"),
          details: c.message,
          type: "error"
        }), c;
      } finally {
        this.loading = !1;
      }
    },
    // Extract processing logic for item tree
    processItemTree(r) {
      const { loading: e, backendError: s, responseData: c } = r;
      if (this.loading = e, s)
        throw this.setError({
          title: ye("Error"),
          message: ye("API Error"),
          details: "",
          type: "error"
        }), new Error(s.value.message || ye("API Error"));
      if (c.value) {
        const u = Ze(c.value);
        if (u.length === 0) {
          this.itemTree = u;
          return;
        }
        this.treeBuckets = u[0].values.map((h) => h.bucketname), u[0].lvl === 0 && (this.item.Name = u[0].item, u[0].children && (this.treeExpansion.item[0].add(u[0].item), u[0].expanded = 1)), this.itemTree = u;
      }
    },
    // Extract processing logic for location tree
    processLocationTree(r) {
      const { loading: e, backendError: s, responseData: c } = r;
      if (this.loading = e, s)
        throw this.setError({
          title: ye("Error"),
          message: ye("API Error"),
          details: "",
          type: "error"
        }), new Error(s.value.message || ye("API Error"));
      if (c.value) {
        const u = Ze(c.value);
        u.length > 0 && (this.treeBuckets = u[0].values.map((h) => h.bucketname)), u[0] && u[0].lvl === 0 && (this.location.Name = u[0].location, u[0].children && (this.treeExpansion.location[0].add(u[0].location), u[0].expanded = 1)), this.locationTree = u;
      }
    },
    // Extract processing logic for customer tree
    processCustomerTree(r) {
      const { loading: e, backendError: s, responseData: c } = r;
      if (this.loading = e, s)
        throw this.setError({
          title: ye("Error"),
          message: ye("API Error"),
          details: "",
          type: "error"
        }), new Error(s.value.message || ye("API Error"));
      if (c.value) {
        const u = Ze(c.value);
        u.length > 0 && (this.treeBuckets = u[0].values.map((h) => h.bucketname)), u[0] && u[0].lvl === 0 && (this.customer.Name = u[0].customer, u[0].children && (this.treeExpansion.customer[0].add(u[0].customer), u[0].expanded = 1)), this.customerTree = u;
      }
    },
    // Extract processing logic for forecast details
    processForecastDetails(r) {
      const { loading: e, backendError: s, responseData: c } = r;
      this.loading = e;
      const u = Hr.global.t;
      if (s)
        throw this.setError({
          title: u("Error"),
          message: u("API Error"),
          details: "",
          type: "error"
        }), new Error(s.value.message || u("API Error"));
      if (c.value) {
        const h = Ze(c.value);
        if (this.item.update(h.attributes.item), this.itemTree[0] && this.itemTree[0].item === this.item.Name) {
          const b = h.attributes.item.find(
            (_) => [u("Description").toLowerCase(), "description"].includes(
              _[0].toLowerCase()
            )
          );
          b && (this.itemTree[0].description = b[1]);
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
        const r = window.location.pathname.split("/editor/")[1];
        if (r !== "") {
          const e = decodeURIComponent(
            window.admin_unescape(r.replace(/\/$/, ""))
          );
          await this.loadForecasts(e, null, null), this.itemTree.unshift(this.createFilteredRoot(e)), this.itemTree[0].expanded = 1;
        } else
          await this.loadForecasts(), this.itemTree[0].expanded = 1, this.locationTree[0].expanded = 1, this.customerTree[0].expanded = 1;
        return !0;
      } catch {
        return !1;
      }
    },
    async setCurrentMeasure(r, e = !0) {
      this.currentMeasure !== r && (this.currentMeasure = r, this.currentSequence !== null && await this.reloadForecasts() && e && await this.savePreferences());
    },
    async setCurrentSequence(r, e = !0) {
      this.currentSequence !== r && (this.currentSequence = r, this.currentMeasure !== null && await this.reloadForecasts() && e && await this.savePreferences());
    },
    setCurrentHeight(r) {
      this.dataRowHeight = r, this.preferences.height = r;
    },
    async setItemLocationCustomer(r, e, s, c, u = !1) {
      let h = [];
      const b = e.Name;
      this[r].Name = b, this[r].Description = e.Description;
      const _ = this.currentSequence.split("").map((x) => x === "I" ? "item" : x === "L" ? "location" : "customer");
      let w = !1;
      const S = { item: null, location: null, customer: null }, A = { item: null, location: null, customer: null };
      for (let x of _) {
        if (w) {
          const D = _.slice(_.indexOf(x));
          if (D.length > 0) {
            const Q = D.map((W) => {
              switch (W) {
                case "item":
                  return Tn.getItemtree(
                    this.currentMeasure,
                    S.item,
                    S.location,
                    S.customer
                  );
                case "location":
                  return Tn.getLocationtree(
                    this.currentMeasure,
                    S.item,
                    S.location,
                    S.customer
                  );
                case "customer":
                  return Tn.getCustomertree(
                    this.currentMeasure,
                    S.item,
                    S.location,
                    S.customer
                  );
              }
            }), rt = await Promise.all(Q);
            for (let W = 0; W < D.length; W++) {
              const et = D[W];
              et === "item" ? this.processItemTree(rt[W]) : et === "location" ? this.processLocationTree(rt[W]) : et === "customer" && this.processCustomerTree(rt[W]);
            }
            w = !1;
          }
        }
        S[x] = this[x].Name, x === r ? (w = !0, A[x] = b) : A[x] = this[x].Name;
      }
      if (!u) {
        this.treeExpansion[r][c].delete(b), await this.getForecastDetails(
          A.item,
          A.location,
          A.customer
        );
        return;
      }
      if (s) {
        let x = 0;
        switch (r) {
          case "item": {
            x = this.itemTree.findIndex((D) => D.item === b) + 1, h = await this.getItemtree(
              A.item,
              A.location,
              A.customer
            ), this.itemTree.splice(x, 0, ...h), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.item,
              c
            ) || (this.treeExpansion.item[c] = /* @__PURE__ */ new Set()), this.treeExpansion.item[c].add(b);
            break;
          }
          case "location":
            x = this.locationTree.findIndex((D) => D.location === b) + 1, h = await this.getLocationtree(
              A.item,
              A.location,
              A.customer
            ), this.locationTree.splice(x, 0, ...h), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.location,
              c
            ) || (this.treeExpansion.location[c] = /* @__PURE__ */ new Set()), this.treeExpansion.location[c].add(b);
            break;
          case "customer":
            x = this.customerTree.findIndex((D) => D.customer === b) + 1, h = await this.getCustomertree(
              A.item,
              A.location,
              A.customer
            ), this.customerTree.splice(x, 0, ...h), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.customer,
              c
            ) || (this.treeExpansion.customer[c] = /* @__PURE__ */ new Set()), this.treeExpansion.customer[c].add(b);
            break;
        }
      }
      await this.getForecastDetails(
        A.item,
        A.location,
        A.customer
      ), await this.savePreferences();
    },
    async getItemtree(r = null, e = null, s = null) {
      this.loading = !0, this.error = null;
      try {
        const c = await Tn.getItemtree(
          this.currentMeasure,
          r,
          e,
          s
        ), { loading: u, backendError: h, responseData: b } = c;
        if (this.loading = u, h)
          throw this.setError({
            title: ye("Error"),
            message: ye("API Error"),
            details: "",
            type: "error"
          }), new Error(h.value.message || ye("API Error"));
        if (b.value) {
          const _ = Ze(b.value);
          return _.length === 0 || (this.treeBuckets = _[0].values.map((w) => w.bucketname), _[0].lvl === 0 && (this.item.Name = _[0].item, _[0].children && (this.treeExpansion.item[0].add(_[0].item), _[0].expanded = 1))), _;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (c) {
        throw console.error("API Error:", c), this.error = c.message, c;
      } finally {
        this.loading = !1;
      }
    },
    async getLocationtree(r = null, e = null, s = null) {
      this.error = null;
      try {
        const c = await Tn.getLocationtree(
          this.currentMeasure,
          r,
          e,
          s
        ), { loading: u, backendError: h, responseData: b } = c;
        if (this.loading = u, h)
          throw this.setError({
            title: ye("Error"),
            message: ye("API Error"),
            details: "",
            type: "error"
          }), new Error(h.value.message || ye("API Error"));
        if (b.value) {
          const _ = Ze(b.value);
          return _.length > 0 && (this.treeBuckets = _[0].values.map((w) => w.bucketname)), _[0].lvl === 0 && (this.location.Name = _[0].location, _[0].children && (this.treeExpansion.location[0].add(_[0].location), _[0].expanded = 1)), _;
        } else
          return console.warn("⚠️ No data received from API"), this.setError({
            title: ye("warning"),
            error: null,
            message: ye("⚠️ No data received from API"),
            details: "",
            type: "error"
          }), {};
      } catch (c) {
        throw console.error("API Error:", c), this.error = c.message, c;
      } finally {
        this.loading = !1;
      }
    },
    async getCustomertree(r = null, e = null, s = null) {
      this.error = null;
      try {
        const c = await Tn.getCustomertree(
          this.currentMeasure,
          r,
          e,
          s
        ), { loading: u, backendError: h, responseData: b } = c;
        if (this.loading = u, h)
          throw this.setError({
            title: ye("Error"),
            message: ye("API Error"),
            details: "",
            type: "error"
          }), new Error(h.value.message || ye("API Error"));
        if (b.value) {
          const _ = Ze(b.value);
          return _.length > 0 && (this.treeBuckets = _[0].values.map((w) => w.bucketname)), _[0].lvl === 0 && (this.customer.Name = _[0].customer, _[0].children && (this.treeExpansion.customer[0].add(_[0].customer), _[0].expanded = 1)), _;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (c) {
        throw console.error("API Error:", c), this.error = c.message, c;
      } finally {
        this.loading = !1;
      }
    },
    async getForecastDetails(r = null, e = null, s = null) {
      this.error = null;
      const c = Hr.global.t;
      try {
        const u = await Tn.getForecastDetails(
          this.currentMeasure,
          r,
          e,
          s
        ), { loading: h, backendError: b, responseData: _ } = u;
        if (this.loading = h, b)
          throw this.setError({
            title: c("Error"),
            message: c("API Error"),
            details: "",
            type: "error"
          }), new Error(b.value.message || c("API Error"));
        if (_.value) {
          const w = Ze(_.value);
          if (this.item.update(w.attributes.item), this.itemTree[0].item === this.item.Name) {
            const S = w.attributes.item.find(
              (A) => [c("Description").toLowerCase(), "description"].includes(
                A[0].toLowerCase()
              )
            );
            S && (this.itemTree[0].description = S[1]);
          }
          return this.location.update(w.attributes.location), this.customer.update(w.attributes.customer), this.comments = w.comments, this.buckets = w.forecast, this.forecastAttributes.forecastmethod = w.attributes.forecast.forecastmethod, this.forecastAttributes.oldForecastmethod = w.attributes.forecast.forecastmethod, this.forecastAttributes.forecast_out_method = w.attributes.forecast.forecast_out_method, this.forecastAttributes.forecast_out_smape = w.attributes.forecast.forecast_out_smape, this.currency.length = 0, this.currency.push(...w.attributes.currency), w;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (u) {
        throw console.error("API Error:", u), this.error = u.message, u;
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
      for (const e in this.buckets) {
        const s = /* @__PURE__ */ new Date(
          this.buckets[e].startdate.replace(" ", "T") + "Z"
        ), c = /* @__PURE__ */ new Date(
          this.buckets[e].enddate.replace(" ", "T") + "Z"
        ), u = new Date(this.editForm.startDate), h = new Date(this.editForm.endDate);
        if (s.getTime() < h.getTime() && c.getTime() > u.getTime() && r.push(parseInt(e)), s > h) break;
      }
      return r;
    },
    setPreselectedBucketIndexes() {
      this.preselectedBucketIndexes.length = 0, this.preselectedBucketIndexes.push(
        ...this.getBucketIndexesFromFormDates()
      );
    },
    getBucketIndexFromName(r) {
      return r ? this.buckets.findIndex((e) => e.bucket === r) : 0;
    },
    getBucket(r, e) {
      if (!this.buckets[r]) return;
      const s = this.buckets[r], c = new Date(s.startdate), u = new Date(s.enddate), h = new Date(
        Math.round(
          c.getTime() + (u.getTime() - c.getTime()) / 2
        ) - 365 * 24 * 3600 * 1e3 * e
      );
      for (const [b, _] of this.buckets.entries()) {
        const w = new Date(_.startdate), S = new Date(_.enddate);
        if (h >= w && h < S)
          return b;
      }
    },
    getBaseMeasureName(r) {
      return r.replace(/[123]ago$/, "");
    },
    setEditFormValues(r, e) {
      switch (r) {
        case "selectedMeasure":
          this.editForm.selectedMeasure = e;
          break;
        case "startDate":
          this.editForm.startDate = e;
          break;
        case "endDate":
          this.editForm.endDate = e;
          break;
        case "setTo":
          this.editForm.setTo = e;
          break;
        case "mode":
          this.editForm.mode = e;
          break;
        case "increaseBy":
          this.editForm.increaseBy = e;
          break;
        case "increaseByPercent":
          this.editForm.increaseByPercent = e;
          break;
      }
    },
    logChange: function(r, e, s) {
      if (this.buckets[r][e] = s, r in this.bucketChanges ? this.bucketChanges[r][e] = s : this.bucketChanges[r] = {
        bucket: this.buckets[r].bucket,
        [e]: s
      }, e.endsWith("1ago")) {
        const c = this.getBucket(r, 1);
        if (c >= 0 && this.buckets[c]) {
          const u = this.getBaseMeasureName(e);
          c in this.bucketChanges ? this.bucketChanges[c][u] = s : this.bucketChanges[c] = {
            bucket: this.buckets[c].bucket,
            [u]: s
          };
        }
      } else if (e.endsWith("2ago")) {
        const c = this.getBucket(r, 2);
        if (c >= 0 && this.buckets[c]) {
          const u = this.getBaseMeasureName(e);
          c in this.bucketChanges ? this.bucketChanges[c][u] = s : this.bucketChanges[c] = {
            bucket: this.buckets[c].bucket,
            [u]: s
          };
        }
      } else if (e.endsWith("3ago")) {
        const c = this.getBucket(r, 3);
        if (c >= 0 && this.buckets[c]) {
          const u = this.getBaseMeasureName(e);
          c in this.bucketChanges ? this.bucketChanges[c][u] = s : this.bucketChanges[c] = {
            bucket: this.buckets[c].bucket,
            [u]: s
          };
        }
      }
    },
    applyForecastChanges: function() {
      const r = this.editForm.selectedMeasure.name, e = r === "forecastoverride" ? "forecasttotal" : r, s = this.editForm.selectedMeasure.discrete;
      for (const c of this.getBucketIndexesFromFormDates()) {
        switch (this.editForm.mode) {
          case "set":
            this.logChange(
              c,
              r,
              s ? Math.round(this.editForm.setTo) : this.editForm.setTo
            );
            break;
          case "increase": {
            this.logChange(
              c,
              e,
              s ? Math.round(
                parseInt(this.buckets[c][e]) + this.editForm.increaseBy
              ) : parseFloat(this.buckets[c][e]) + this.editForm.increaseBy
            ), r === "forecastoverride" && this.logChange(
              c,
              "forecastoverride",
              this.buckets[c][e]
            );
            break;
          }
          case "increasePercent": {
            const u = 1 + this.editForm.increaseByPercent / 100;
            this.logChange(
              c,
              e,
              s ? Math.round(this.buckets[c][e] * u) : this.buckets[c][e] * u
            ), r === "forecastoverride" && this.logChange(
              c,
              "forecastoverride",
              this.buckets[c][e]
            );
            break;
          }
          default:
            return;
        }
        r === "forecastoverride" && (this.buckets[c].forecasttotal = this.buckets[c].forecastoverride !== -1 && this.buckets[c].forecastoverride != null && this.buckets[c].forecastoverride != "" ? this.buckets[c].forecastoverride : this.buckets[c].forecastbaseline), this.hasChanges = !0;
      }
    },
    async saveForecastChanges(r = !1) {
      var c, u;
      this.loading = !0, this.clearError();
      let e = Object.values(Ze(this.bucketChanges));
      e.forEach((h) => {
        Object.keys(h).forEach((b) => {
          Object.hasOwn(window.measures, b) && (h[b] === "" || h[b] == null) && (h[b] = window.measures[b].defaultvalue);
        });
      });
      let s = {
        item: this.item.Name,
        location: this.location.Name,
        customer: this.customer.Name,
        units: this.currentMeasure,
        horizon: this.horizon,
        buckets: e,
        horizonbuckets: this.horizonbuckets,
        forecastmethod: this.forecastAttributes.forecastmethod,
        recalculate: r
      };
      this.newComment != "" && (s.comment = this.newComment, s.commenttype = this.commentType);
      for (const h in s.buckets)
        for (const b of Object.keys(s.buckets[h]))
          b != "bucket" && ((b.endsWith("1ago") || b.endsWith("2ago") || b.endsWith("3ago")) && delete s.buckets[h][b], window.measures[b].editable != null && window.measures[b].editable === !1 && delete s.buckets[h][b]);
      s.buckets = s.buckets.filter(
        (h) => Object.keys(h).length > 1
      );
      try {
        const h = await Tn.postForecastDetails(s), { loading: b, backendError: _, responseData: w } = h;
        if (this.loading = b, _)
          throw this.setError({
            title: ye("API Error"),
            message: ye("Error in forecast changes"),
            details: "",
            type: "error"
          }), new Error(
            _.value.message || "API Error in forecast changes"
          );
        w.value ? await this.undo() : console.warn("Forecast changes not saved");
      } catch (h) {
        this.setError({
          title: ye("Error"),
          message: ye("Unable to apply forecast changes"),
          details: ((u = (c = h.response) == null ? void 0 : c.data) == null ? void 0 : u.message) || h.message,
          type: "error"
        });
      } finally {
        this.loading = !1;
      }
    },
    async savePreferences() {
      var r, e;
      this.loading = !0, this.error = null, this.preferences.sequence = this.currentSequence, this.preferences.measure = this.currentMeasure, this.preferences.showdescription = this.showDescription, this.preferences.rows = this.tableRows, this.dataRowHeight !== null && (this.preferences.height = this.dataRowHeight);
      try {
        const s = await Tn.savePreferences({
          "freppledb.forecast.planning": this.preferences
        }), { loading: c, backendError: u, responseData: h } = s;
        if (this.loading = c, u)
          throw new Error(u.value.message || ye("API Error"));
        h.value || console.warn("Preferences not saved");
      } catch (s) {
        this.setError({
          title: ye("Error"),
          message: ye("Unable to save preferences"),
          details: ((e = (r = s.response) == null ? void 0 : r.data) == null ? void 0 : e.message) || s.message,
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
}), n1 = ["id"], r1 = { class: "card-header" }, o1 = {
  class: "card-title text-capitalize mb-0",
  translate: ""
}, i1 = {
  class: "card-body ps-0 pe-0 pt-2 pb-2 scrollbar",
  style: { overflow: "auto" }
}, s1 = { class: "" }, a1 = ["id"], l1 = { class: "d-flex w-100" }, c1 = { class: "w-100 d-flex justify-content-end text-start" }, u1 = ["onClick"], f1 = {
  key: 0,
  class: "ms-auto d-flex justify-content-end text-start"
}, d1 = {
  __name: "ForecastSelectionCard",
  props: {
    panelid: {
      type: String,
      default: null
    }
  },
  setup(r) {
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = $n(), c = r, u = Ne(
      () => c.panelid === "I" ? s.itemTree : c.panelid === "L" ? s.locationTree : s.customerTree
    ), h = c.panelid === "I" ? "item" : c.panelid === "L" ? "location" : "customer", b = Ne(() => s.dataRowHeight || 240);
    function _(S, A) {
      s.setItemLocationCustomer(
        S,
        {
          Name: u.value[A][S],
          Description: u.value[A].description
        },
        u.value[A].children,
        u.value[A].lvl,
        u.value[A].expanded === 0
      ), u.value[A].children && w(A);
    }
    function w(S) {
      u.value[S].expanded = u.value[S].expanded === 1 ? 0 : 1;
      const A = u.value[S].expanded === 1;
      let x = 0;
      for (let D = S + 1; D < u.value.length && !(u.value[D].lvl < u.value[S].lvl + 1); D++)
        u.value[D].lvl > u.value[S].lvl + 1 && A || (A ? u.value[D].visible = A : x++);
      x > 0 && u.value.splice(S + 1, x);
    }
    return (S, A) => {
      const x = Xo("tooltip");
      return mt(), Et("div", {
        class: "card",
        style: Bo([{ height: b.value - 31 + "px" }, { "min-height": "100px", "max-height": "50vh" }]),
        id: B(h) + "panel"
      }, [
        $("div", r1, [
          $("h5", o1, [
            $("span", null, wt(B(e)(B(h))), 1)
          ])
        ]),
        $("div", i1, [
          $("div", s1, [
            $("div", {
              id: B(h) + "table"
            }, [
              $("div", l1, [
                $("div", c1, [
                  (mt(!0), Et(De, null, vn(B(s).treeBuckets, (D) => (mt(), Et("span", {
                    key: D,
                    class: "numbervalues"
                  }, [
                    $("strong", null, [
                      $("small", null, wt(D), 1)
                    ])
                  ]))), 128))
                ])
              ]),
              (mt(!0), Et(De, null, vn(u.value, (D, Q) => (mt(), Et("div", {
                key: D[B(h)],
                class: sn([D[B(h)] === B(s)[B(h)].Name ? "bg-light" : "", "d-flex evtitemrow"]),
                onClick: (rt) => _(B(h), Q)
              }, [
                xn((mt(), Et("div", {
                  class: "overflow-hidden text-nowrap me-3",
                  style: Bo("padding-left: " + D.lvl * 13 + "px")
                }, [
                  A[0] || (A[0] = Ae("  ", -1)),
                  D.children && D.visible ? (mt(), Et("span", {
                    key: 0,
                    class: sn(["fa", D.expanded === 1 ? "fa-caret-down" : "fa-caret-right"])
                  }, null, 2)) : Gt("", !0),
                  Ae(" " + wt(D.visible ? D[B(h)] : "") + " ", 1),
                  B(s).showDescription && D.description ? (mt(), Et(De, { key: 1 }, [
                    Ae("  - " + wt(D.description), 1)
                  ], 64)) : Gt("", !0)
                ], 4)), [
                  [x, D.description]
                ]),
                D.visible ? (mt(), Et("div", f1, [
                  (mt(!0), Et(De, null, vn(D.values, (rt) => (mt(), Et("span", {
                    key: rt.bucketname,
                    class: "numbervalues"
                  }, wt(rt.value), 1))), 128))
                ])) : Gt("", !0)
              ], 10, u1))), 128))
            ], 8, a1)
          ])
        ])
      ], 12, n1);
    };
  }
}, p1 = {
  __name: "CustomizeGrid",
  props: {
    show: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["close"],
  setup(r, { expose: e, emit: s }) {
    const { t: c } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), u = $n(), h = r, b = s, _ = Ne(() => Object.values(u.measures).filter(
      (nt) => !u.tableRows.includes(nt.name)
    ).sort((nt, z) => nt.label.localeCompare(z.label))), w = Ne(() => u.tableRows.map((ot) => {
      var nt;
      return {
        name: ot,
        label: ((nt = u.measures[ot]) == null ? void 0 : nt.label) || ot
      };
    })), S = () => {
      const ot = document.getElementById("popup");
      ot && (ot.innerHTML = Q(), window.showModal("popup"), cs(() => {
        rt(), W();
      }));
    }, A = () => {
      window.hideModal("popup"), b("close");
    };
    let x = null, D = null;
    const Q = () => `
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">${c("Customize")}</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" id="customize-close"></button>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-6">
              <div class="card">
                <div class="card-header">${c("Available Cross")}</div>
                <div class="card-body">
                  <ul id="available-measures" class="list-group" style="height: 160px; overflow-y: scroll; border: 0px;">
                    ${_.value.map(
      (ot) => `<li class="list-group-item" style="cursor: move; border: 0px;" data-value="${ot.name}">${ot.label}</li>`
    ).join("")}
                  </ul>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="card">
                <div class="card-header">${c("Selected Cross")}</div>
                <div class="card-body">
                  <ul id="selected-measures" class="list-group" style="height: 160px; overflow-y: scroll;; border: 0px;">
                    ${w.value.map(
      (ot) => `<li class="list-group-item" style="cursor: move;; border: 0px;" data-value="${ot.name}">${ot.label}</li>`
    ).join("")}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div class="row mt-3">
            <div class="col-12">
              <input class="form-check-input" type="checkbox" id="showdescription" ${u.showDescription ? "checked" : ""}>
              <label for="showdescription">&nbsp;&nbsp;${c("Show descriptions")}</label>
            </div>
          </div>
        </div>
        <div class="modal-footer justify-content-between">
          <input type="submit" id="cancelCustbutton" role="button" class="btn btn-gray" value="${c("Cancel")}">
          <input type="submit" id="resetCustbutton" role="button" class="btn btn-primary" value="${c("Reset")}">
          <input type="submit" id="okCustbutton" role="button" class="btn btn-primary" value="${c("OK")}">
        </div>
      </div>
    </div>
  `, rt = () => {
      const ot = document.getElementById("selected-measures"), nt = document.getElementById("available-measures");
      ot && nt && window.Sortable && (x && x.destroy(), D && D.destroy(), x = window.Sortable.create(ot, {
        group: {
          name: "measures",
          put: ["available-measures"]
        },
        animation: 100,
        onAdd: () => et(),
        onSort: () => et()
      }), D = window.Sortable.create(nt, {
        group: {
          name: "available-measures",
          put: ["measures"]
        },
        animation: 100,
        onAdd: () => et()
      }));
    }, W = () => {
      const ot = document.getElementById("customize-close");
      ot && ot.addEventListener("click", A);
      const nt = document.getElementById("cancelCustbutton");
      nt && nt.addEventListener("click", A);
      const z = document.getElementById("resetCustbutton");
      z && z.addEventListener("click", L);
      const K = document.getElementById("okCustbutton");
      K && K.addEventListener("click", it);
      const gt = document.getElementById("showdescription");
      gt && gt.addEventListener("change", R);
    }, et = () => {
      const ot = document.getElementById("selected-measures");
      if (ot) {
        const nt = [];
        ot.querySelectorAll("li").forEach((z) => {
          const K = z.getAttribute("data-value");
          K && nt.push(K);
        }), u.tableRows = nt;
      }
    }, R = (ot) => {
      u.showDescription = ot.target.checked, u.preferences.showdescription = ot.target.checked;
    }, L = () => {
      const ot = [];
      Object.keys(u.measures).forEach((nt) => {
        const z = u.measures[nt];
        z.initially_hidden !== !0 && (z.mode_future !== "hidden" || z.mode_past !== "hidden") && ot.push(nt);
      }), u.tableRows = ot, u.showDescription = event.target.checked, G(() => {
        window.location.reload();
      });
    }, it = () => {
      et(), G(() => {
        window.location.reload();
      });
    }, G = (ot) => {
      u.savePreferences().then(() => {
        A(), ot && ot();
      }).catch(() => {
        A(), ot && ot();
      });
    };
    return jr(
      () => h.show,
      (ot) => {
        ot && S();
      }
    ), bl(() => {
      x && x.destroy(), D && D.destroy();
    }), e({
      showModal: S
    }), () => {
    };
  }
}, h1 = { class: "row mb-1" }, m1 = { class: "col-auto" }, g1 = { class: "dropdown d-inline w-auto" }, b1 = { class: "d-inline-block" }, _1 = {
  id: "selectseq",
  class: "form-control d-inline w-auto dropdown-toggle text-capitalize",
  name: "sequence",
  type: "button",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, v1 = { class: "dropdown-menu" }, y1 = { key: 0 }, w1 = { key: 1 }, E1 = { key: 2 }, S1 = { key: 3 }, k1 = { key: 4 }, x1 = { key: 5 }, C1 = { key: 6 }, M1 = { key: 7 }, A1 = { key: 8 }, T1 = { key: 9 }, R1 = { class: "dropdown d-inline w-auto" }, N1 = { class: "d-inline-block" }, P1 = ["value"], O1 = { class: "dropdown-menu" }, I1 = ["onClick"], L1 = {
  id: "toolicons",
  class: "col-auto ms-auto hor-align-right ver-align-middle"
}, D1 = {
  class: "d-inline-block",
  "data-bs-placement": "top"
}, F1 = {
  class: "dropdown-menu dropdown-menu-end",
  id: "favoritelist"
}, $1 = ["onClick"], U1 = { style: { float: "right" } }, z1 = ["onClick"], B1 = { class: "dropdown-item d-flex" }, j1 = { class: "row" }, q1 = {
  __name: "ForecastSelection",
  setup(r) {
    var nt;
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = $n(), c = { I: "item", L: "location", C: "customer" }, u = { I: e("item"), L: e("location"), C: e("customer") }, h = Be(null), b = Be(null), _ = Be(!1), w = Be(null), S = Ne(() => s.currentMeasure === null ? (s.setCurrentMeasure(s.preferences.measure || "nodata", !1), s.preferences.measure || "nodata") : s.currentMeasure), A = Ne(() => s.currentSequence === null ? (s.setCurrentSequence(s.preferences.sequence || "ILC", !1), s.preferences.sequence || "ILC") : s.currentSequence), x = Be(
      Object.keys(((nt = s.preferences) == null ? void 0 : nt.favorites) ?? {}) || []
    ), D = Ne(() => s.dataRowHeight === null ? (s.setCurrentHeight(s.preferences.height || 240), s.preferences.height || 240) : s.dataRowHeight), Q = Ne(() => Object.values(s.measures).sort((z, K) => z.label.localeCompare(K.label))), rt = window.location.pathname.split("/editor/")[1] === "", W = () => window.grid.showBucket(), et = () => {
      typeof window.url_prefix < "u" && (window.url = window.url_prefix + "/forecast/"), window.import_show("", void 0, !0);
    }, R = (z) => {
      z.preventDefault(), w.value && w.value.showModal();
    }, L = () => {
      "favorites" in s.preferences || (s.preferences.favorites = {});
      const z = document.querySelector("#favoritename").value;
      z !== "" && (s.preferences.favorites[z] = {
        measure: s.currentMeasure,
        sequence: s.currentSequence,
        rows: Ze(s.tableRows)
      }, s.savePreferences(), x.value.includes(z) || x.value.push(z));
    }, it = (z) => {
      if (!(z in s.preferences.favorites)) return;
      const K = s.preferences.favorites[z].measure, gt = s.preferences.favorites[z].sequence, lt = s.preferences.favorites[z].rows;
      s.setCurrentMeasure(K), s.setCurrentSequence(gt), s.tableRows = lt;
    }, G = (z) => {
      delete s.preferences.favorites[z], s.savePreferences(), x.value = x.value.filter((K) => K !== z);
    }, ot = (z) => {
      if (!h.value) return;
      _.value = !0;
      const K = z.clientY, gt = D.value, lt = (_t) => {
        if (!_.value) return;
        const Rt = _t.clientY - K, xt = gt + Rt, It = 150, jt = window.innerHeight * 0.8;
        xt >= It && xt <= jt && s.setCurrentHeight(xt);
      }, ct = () => {
        _.value = !1, document.removeEventListener("mousemove", lt), document.removeEventListener("mouseup", ct), document.body.style.userSelect = "", document.body.style.cursor = "", s.savePreferences();
      };
      document.addEventListener("mousemove", lt), document.addEventListener("mouseup", ct), document.body.style.userSelect = "none", document.body.style.cursor = "ns-resize", z.preventDefault();
    };
    return pd(() => {
      document.body.style.userSelect = "", document.body.style.cursor = "";
    }), (z, K) => {
      const gt = Xo("tooltip");
      return mt(), Et("div", null, [
        $("div", h1, [
          $("div", m1, [
            $("div", g1, [
              xn((mt(), Et("span", b1, [
                $("button", _1, [
                  Ae(wt(u[A.value[0]]) + wt(A.value.length > 1 ? "," : "") + " " + wt(u[A.value[1]]) + wt(A.value.length > 2 ? "," : "") + " " + wt(u[A.value[2]]) + "  ", 1),
                  K[17] || (K[17] = $("span", { class: "caret" }, null, -1))
                ]),
                $("ul", v1, [
                  $("li", null, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[0] || (K[0] = (lt) => B(s).setCurrentSequence("ILC"))
                    }, wt(B(e)(c.I)) + ", " + wt(B(e)(c.L)) + ", " + wt(B(e)(c.C)), 1)
                  ]),
                  rt ? (mt(), Et("li", y1, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[1] || (K[1] = (lt) => B(s).setCurrentSequence("LIC"))
                    }, wt(B(e)(c.L)) + ", " + wt(B(e)(c.I)) + ", " + wt(B(e)(c.C)), 1)
                  ])) : Gt("", !0),
                  rt ? (mt(), Et("li", w1, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[2] || (K[2] = (lt) => B(s).setCurrentSequence("CLI"))
                    }, wt(B(e)(c.C)) + ", " + wt(B(e)(c.L)) + ", " + wt(B(e)(c.I)), 1)
                  ])) : Gt("", !0),
                  $("li", null, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[3] || (K[3] = (lt) => B(s).setCurrentSequence("ICL"))
                    }, wt(B(e)(c.I)) + ", " + wt(B(e)(c.C)) + ", " + wt(B(e)(c.L)), 1)
                  ]),
                  rt ? (mt(), Et("li", E1, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[4] || (K[4] = (lt) => B(s).setCurrentSequence("LCI"))
                    }, wt(B(e)(c.L)) + ", " + wt(B(e)(c.C)) + ", " + wt(B(e)(c.I)), 1)
                  ])) : Gt("", !0),
                  rt ? (mt(), Et("li", S1, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[5] || (K[5] = (lt) => B(s).setCurrentSequence("CIL"))
                    }, wt(B(e)(c.C)) + ", " + wt(B(e)(c.I)) + ", " + wt(B(e)(c.L)), 1)
                  ])) : Gt("", !0),
                  $("li", null, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[6] || (K[6] = (lt) => B(s).setCurrentSequence("IL"))
                    }, wt(B(e)(c.I)) + ", " + wt(B(e)(c.L)), 1)
                  ]),
                  rt ? (mt(), Et("li", k1, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[7] || (K[7] = (lt) => B(s).setCurrentSequence("LI"))
                    }, wt(B(e)(c.L)) + ", " + wt(B(e)(c.I)), 1)
                  ])) : Gt("", !0),
                  $("li", null, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[8] || (K[8] = (lt) => B(s).setCurrentSequence("IC"))
                    }, wt(B(e)(c.I)) + ", " + wt(B(e)(c.C)), 1)
                  ]),
                  rt ? (mt(), Et("li", x1, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[9] || (K[9] = (lt) => B(s).setCurrentSequence("CI"))
                    }, wt(B(e)(c.C)) + ", " + wt(B(e)(c.I)), 1)
                  ])) : Gt("", !0),
                  rt ? (mt(), Et("li", C1, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[10] || (K[10] = (lt) => B(s).setCurrentSequence("LC"))
                    }, wt(B(e)(c.L)) + ", " + wt(B(e)(c.C)), 1)
                  ])) : Gt("", !0),
                  rt ? (mt(), Et("li", M1, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[11] || (K[11] = (lt) => B(s).setCurrentSequence("CL"))
                    }, wt(B(e)(c.C)) + ", " + wt(B(e)(c.L)), 1)
                  ])) : Gt("", !0),
                  $("li", null, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[12] || (K[12] = (lt) => B(s).setCurrentSequence("I"))
                    }, wt(B(e)(c.I)), 1)
                  ]),
                  rt ? (mt(), Et("li", A1, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[13] || (K[13] = (lt) => B(s).setCurrentSequence("L"))
                    }, wt(B(e)(c.L)), 1)
                  ])) : Gt("", !0),
                  rt ? (mt(), Et("li", T1, [
                    $("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: K[14] || (K[14] = (lt) => B(s).setCurrentSequence("C"))
                    }, wt(B(e)(c.C)), 1)
                  ])) : Gt("", !0)
                ])
              ])), [
                [gt, B(e)("Select panel sequence")]
              ])
            ]),
            K[19] || (K[19] = Ae("    ", -1)),
            $("div", R1, [
              xn((mt(), Et("span", N1, [
                $("button", {
                  id: "selectmeasure",
                  class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
                  name: "measure",
                  value: z.measure,
                  type: "button",
                  "data-bs-toggle": "dropdown",
                  "aria-expanded": "false"
                }, [
                  Ae(wt(B(e)(B(s).measures[S.value].label)) + "  ", 1),
                  K[18] || (K[18] = $("span", { class: "caret" }, null, -1))
                ], 8, P1),
                $("ul", O1, [
                  (mt(!0), Et(De, null, vn(Q.value, (lt) => (mt(), Et("li", {
                    key: lt.name
                  }, [
                    lt.computed ? Gt("", !0) : (mt(), Et("a", {
                      key: 0,
                      href: "#",
                      class: "dropdown-item text-capitalize",
                      onClick: (ct) => B(s).setCurrentMeasure(lt.name)
                    }, wt(B(e)(lt.label)), 9, I1))
                  ]))), 128))
                ])
              ])), [
                [gt, B(e)("Select panel measure")]
              ])
            ])
          ]),
          $("div", L1, [
            $("div", null, [
              xn((mt(), Et("button", {
                type: "button",
                class: "btn btn-sm btn-primary me-1",
                onClick: W,
                "data-bs-placement": "top"
              }, [...K[20] || (K[20] = [
                $("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [gt, B(e)("set time horizon")]
              ]),
              xn((mt(), Et("span", D1, [
                K[21] || (K[21] = $("button", {
                  type: "button",
                  class: "btn btn-sm btn-primary me-1",
                  "data-bs-toggle": "dropdown",
                  "aria-haspopup": "true",
                  "aria-expanded": "false"
                }, [
                  $("span", { class: "fa fa-star" })
                ], -1)),
                $("ul", F1, [
                  (mt(!0), Et(De, null, vn(x.value, (lt) => (mt(), Et("li", { key: lt }, [
                    $("a", {
                      class: "dropdown-item",
                      onClick: (ct) => it(lt)
                    }, [
                      Ae(wt(lt) + " ", 1),
                      $("div", U1, [
                        $("span", {
                          class: "fa fa-trash-o",
                          onClick: (ct) => G(lt)
                        }, null, 8, z1)
                      ])
                    ], 8, $1)
                  ]))), 128)),
                  $("li", null, [
                    $("a", B1, [
                      $("button", {
                        id: "favoritesave",
                        onClick: K[15] || (K[15] = (lt) => L()),
                        type: "button",
                        class: "flex-fill btn btn-primary btn-sm me-1 text-capitalize aaa"
                      }, wt(B(e)("save")), 1),
                      $("input", {
                        class: "form-control form-control-sm",
                        id: "favoritename",
                        onInput: K[16] || (K[16] = (...lt) => z.checkFavorite && z.checkFavorite(...lt)),
                        type: "text",
                        size: "15"
                      }, null, 32)
                    ])
                  ])
                ])
              ])), [
                [gt, B(e)("Bookmark your favorite report configurations")]
              ]),
              xn((mt(), Et("button", {
                type: "button",
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: et,
                "data-bs-placement": "top"
              }, [...K[22] || (K[22] = [
                $("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [gt, B(e)("Import CSV or Excel file")]
              ]),
              xn((mt(), Et("button", {
                type: "button",
                class: "btn btn-sm btn-primary me-1",
                onClick: R,
                "data-bs-placement": "top"
              }, [...K[23] || (K[23] = [
                $("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [gt, B(e)("Customize")]
              ])
            ])
          ])
        ]),
        A.value && S.value && D.value ? (mt(), Et("div", {
          key: 0,
          class: "row resizable",
          id: "data-row",
          style: Bo([{ "max-height": "50vh", "min-height": "150px" }, { height: D.value - 31 + "px" }]),
          ref_key: "resizableContainer",
          ref: h
        }, [
          (mt(!0), Et(De, null, vn(A.value, (lt) => (mt(), Et("div", {
            class: sn({
              "col-sm-12": A.value.length === 1,
              "col-sm-6": A.value.length === 2,
              "col-sm-4": A.value.length === 3
            }),
            key: lt
          }, [
            $("div", null, [
              lt ? (mt(), Ln(d1, {
                key: 0,
                panelid: lt
              }, null, 8, ["panelid"])) : Gt("", !0)
            ])
          ], 2))), 128))
        ], 4)) : Gt("", !0),
        $("div", j1, [
          $("div", {
            id: "resize-handle",
            ref_key: "resizeHandle",
            ref: b,
            class: "fa fa-bars handle col",
            style: { display: "block", "text-align": "center", clear: "both", "touch-action": "none" },
            onMousedown: ot
          }, null, 544)
        ]),
        Qn(p1, {
          ref_key: "customizeGridRef",
          ref: w
        }, null, 512)
      ]);
    };
  }
}, H1 = { class: "card" }, V1 = { class: "card-header" }, W1 = {
  class: "card-title text-capitalize mb-0",
  translate: ""
}, Y1 = { class: "" }, K1 = { class: "card-body" }, X1 = { class: "table-responsive" }, G1 = { class: "table table-borderless table-sm table-hover" }, J1 = {
  key: 0,
  style: { width: "100px", "white-space": "nowrap" }
}, Q1 = { key: 1 }, Z1 = {
  key: 2,
  style: { width: "100px", "white-space": "nowrap" }
}, t3 = { key: 3 }, e3 = {
  __name: "AttributesCard",
  props: {
    panelid: {
      type: String,
      default: null
    }
  },
  setup(r) {
    const { t: e, locale: s } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), c = $n(), u = r, h = u.panelid === "I" ? "item" : u.panelid === "L" ? "location" : "customer";
    return (b, _) => (mt(), Et("div", H1, [
      $("div", V1, [
        $("h5", W1, [
          $("span", Y1, wt(B(e)(B(h))), 1)
        ])
      ]),
      $("div", K1, [
        $("div", X1, [
          $("table", G1, [
            $("tbody", null, [
              (mt(!0), Et(De, null, vn(B(c)[B(h)], (w, S) => (mt(), Et("tr", { key: S }, [
                S === "Name" && (B(s) === "en" || B(s) === "de") ? (mt(), Et("td", J1, wt(S) + ": ", 1)) : Gt("", !0),
                S === "Name" && (B(s) === "en" || B(s) === "de") ? (mt(), Et("td", Q1, wt(w), 1)) : Gt("", !0),
                S !== "Name" ? (mt(), Et("td", Z1, wt(S) + ": ", 1)) : Gt("", !0),
                S !== "Name" ? (mt(), Et("td", t3, wt(w), 1)) : Gt("", !0)
              ]))), 128))
            ])
          ])
        ])
      ])
    ]));
  }
}, n3 = { class: "attributes-tab row" }, r3 = {
  __name: "AttributesTab",
  setup(r) {
    const e = $n(), s = Ne(() => e.currentSequence);
    return (c, u) => (mt(), Et("div", n3, [
      (mt(!0), Et(De, null, vn(s.value, (h) => (mt(), Et("div", {
        class: "col-sm-4",
        key: h
      }, [
        $("div", null, [
          h ? (mt(), Ln(e3, {
            key: 0,
            panelid: h
          }, null, 8, ["panelid"])) : Gt("", !0)
        ])
      ]))), 128))
    ]));
  }
}, o3 = { class: "card" }, i3 = { class: "card-header" }, s3 = { class: "card-title text-capitalize mb-0" }, a3 = { class: "" }, l3 = { class: "card-body" }, c3 = { style: { "vertical-align": "top", padding: "15px" } }, u3 = ["disabled"], f3 = { class: "" }, d3 = { class: "mb-3 pristine valid" }, p3 = {
  class: "dropdown",
  style: { display: "inline-block" }
}, h3 = {
  type: "button",
  class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
  "data-bs-toggle": "dropdown",
  id: "editmeasure",
  name: "editmeasure",
  "aria-haspopup": "true",
  "aria-expanded": "false",
  style: { "min-width": "200px" }
}, m3 = {
  class: "dropdown-menu",
  "aria-labelledby": "editmeasure"
}, g3 = ["onClick"], b3 = { class: "ng-binding ng-scope" }, _3 = ["value"], v3 = ["value", "min"], y3 = { class: "radio mb-3" }, w3 = ["checked", "value"], E3 = ["value"], S3 = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, k3 = {
  key: 0,
  class: "radio mb-3"
}, x3 = ["checked"], C3 = ["value"], M3 = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, A3 = {
  key: 1,
  class: "radio mb-3"
}, T3 = ["checked"], R3 = ["value"], N3 = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, P3 = {
  __name: "ForecastEditFormCard",
  setup(r) {
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = $n();
    let c = Be(!1);
    const u = Be({
      setTo: "",
      increaseBy: "",
      increaseByPercent: ""
    }), h = Ne(() => Object.values(s.measures).filter((W) => W.editable).sort((W, et) => W.label.localeCompare(et.label)));
    Ko(() => {
      var W;
      h.value.length > 0 && !((W = s.editForm.selectedMeasure) != null && W.label) && (s.editForm.selectedMeasure = h.value[0]), s.editForm.mode = "set";
    });
    function b(W, et) {
      return Xi(et) ? (u.value[W] = "", !0) : (u.value[W] = "Please enter a valid number", !1);
    }
    function _(W) {
      s.setEditFormValues("selectedMeasure", W), rt();
    }
    function w(W) {
      s.setEditFormValues("startDate", W.target.value), rt();
    }
    function S(W) {
      s.setEditFormValues("endDate", W.target.value), rt();
    }
    function A(W) {
      s.setEditFormValues("mode", W), rt();
    }
    const x = yl((W, et) => {
      var R, L;
      et !== "" && (((R = s.editForm.selectedMeasure) == null ? void 0 : R.formatter) === "number" || ((L = s.editForm.selectedMeasure) == null ? void 0 : L.formatter) === "currency" ? (b(W, et), s.setEditFormValues(W, parseFloat(et))) : s.setEditFormValues(W, et), rt());
    }, 300);
    function D(W, et) {
      x(W, et);
    }
    function Q() {
      s.applyForecastChanges();
    }
    function rt() {
      var R;
      if (((R = s.editForm.selectedMeasure) == null ? void 0 : R.label) === void 0) {
        c.value = !1;
        return;
      }
      let W = !1;
      switch (s.editForm.mode) {
        case "set":
          W = Xi(s.editForm.setTo) && parseFloat(s.editForm.setTo) >= 0;
          break;
        case "increase":
          W = Xi(s.editForm.increaseBy);
          break;
        case "increasePercent":
          W = Xi(s.editForm.increaseByPercent);
          break;
        default:
          W = !1;
          break;
      }
      const et = Object.values(u.value).some(
        (L) => L !== ""
      );
      c.value = W && !et, s.preselectedBucketIndexes.value = s.getBucketIndexesFromFormDates();
    }
    return (W, et) => {
      var R, L, it, G, ot;
      return mt(), Et("div", o3, [
        $("div", i3, [
          $("h5", s3, [
            $("span", a3, wt(B(e)("edit")), 1)
          ])
        ]),
        $("div", l3, [
          $("table", null, [
            $("tbody", null, [
              $("tr", null, [
                $("td", c3, [
                  $("button", {
                    id: "applyedit",
                    type: "submit",
                    onClick: et[0] || (et[0] = (nt) => Q()),
                    class: "btn btn-primary",
                    disabled: !B(c)
                  }, [
                    $("span", f3, wt(B(e)("Apply")), 1)
                  ], 8, u3)
                ]),
                $("td", null, [
                  $("form", d3, [
                    Ae(wt(B(e)("Update")) + " ", 1),
                    $("div", p3, [
                      $("button", h3, [
                        Ae(wt(((R = B(s).editForm.selectedMeasure) == null ? void 0 : R.label) || B(e)("select measure")) + "  ", 1),
                        et[10] || (et[10] = $("span", { class: "caret" }, null, -1))
                      ]),
                      $("ul", m3, [
                        (mt(!0), Et(De, null, vn(h.value, (nt) => (mt(), Et("li", {
                          key: nt.label
                        }, [
                          $("a", {
                            class: "dropdown-item",
                            onClick: (z) => _(nt),
                            href: "#"
                          }, [
                            $("span", b3, wt(nt.label), 1)
                          ], 8, g3)
                        ]))), 128))
                      ])
                    ]),
                    Ae("  " + wt(B(e)("from")) + "  ", 1),
                    $("input", {
                      id: "editstartdate",
                      type: "date",
                      class: "form-control d-inline w-auto pristine untouched valid not-empty",
                      value: B(s).editForm.startDate,
                      onInput: w
                    }, null, 40, _3),
                    Ae("  " + wt(B(e)("till")) + "  ", 1),
                    $("input", {
                      id: "editenddate",
                      type: "date",
                      class: "form-control d-inline w-auto pristine untouched valid not-empty",
                      value: B(s).editForm.endDate,
                      onInput: S,
                      min: B(s).editForm.startDate
                    }, null, 40, v3)
                  ]),
                  $("div", y3, [
                    $("label", null, [
                      $("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: B(s).editForm.mode === "set",
                        onChange: et[1] || (et[1] = (nt) => A("set")),
                        name: "optradio",
                        value: W.set
                      }, null, 40, w3),
                      Ae(" " + wt(B(e)("Set to")) + " ", 1),
                      $("input", {
                        id: "editset",
                        type: "text",
                        class: sn(["form-control d-inline pristine untouched valid empty", { "is-invalid": u.value.setTo }]),
                        value: B(s).editForm.setTo,
                        onInput: et[2] || (et[2] = (nt) => D("setTo", nt.target.value)),
                        onFocus: et[3] || (et[3] = (nt) => A("set")),
                        style: { width: "8rem" }
                      }, null, 42, E3)
                    ]),
                    u.value.setTo ? (mt(), Et("div", S3, wt(u.value.setTo), 1)) : Gt("", !0)
                  ]),
                  ((L = B(s).editForm.selectedMeasure) == null ? void 0 : L.formatter) == "number" || ((it = B(s).editForm.selectedMeasure) == null ? void 0 : it.formatter) == "currency" ? (mt(), Et("div", k3, [
                    $("label", null, [
                      $("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: B(s).editForm.mode === "increase",
                        onChange: et[4] || (et[4] = (nt) => A("increase")),
                        name: "optradio",
                        value: "increase"
                      }, null, 40, x3),
                      Ae(" " + wt(B(e)("Increase by")) + " ", 1),
                      $("input", {
                        type: "text",
                        class: sn(["form-control d-inline pristine untouched valid empty", { "is-invalid": u.value.increaseBy }]),
                        value: B(s).editForm.increaseBy,
                        onInput: et[5] || (et[5] = (nt) => D("increaseBy", nt.target.value)),
                        onFocus: et[6] || (et[6] = (nt) => A("increase")),
                        style: { width: "8rem" }
                      }, null, 42, C3)
                    ]),
                    u.value.increaseBy ? (mt(), Et("div", M3, wt(u.value.increaseBy), 1)) : Gt("", !0)
                  ])) : Gt("", !0),
                  ((G = B(s).editForm.selectedMeasure) == null ? void 0 : G.formatter) == "number" || ((ot = B(s).editForm.selectedMeasure) == null ? void 0 : ot.formatter) == "currency" ? (mt(), Et("div", A3, [
                    $("label", null, [
                      $("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: B(s).editForm.mode === "increasePercent",
                        onChange: et[7] || (et[7] = (nt) => A("increasePercent")),
                        name: "optradio",
                        value: "increasePercent"
                      }, null, 40, T3),
                      Ae(" " + wt(B(e)("Increase by")) + " ", 1),
                      $("input", {
                        type: "text",
                        class: sn(["form-control d-inline pristine untouched valid empty", {
                          "is-invalid": u.value.increaseByPercent
                        }]),
                        value: B(s).editForm.increaseByPercent,
                        onInput: et[8] || (et[8] = (nt) => D("increaseByPercent", nt.target.value)),
                        onFocus: et[9] || (et[9] = (nt) => A("increasePercent")),
                        style: { width: "3rem" }
                      }, null, 42, R3),
                      et[11] || (et[11] = Ae(" % ", -1))
                    ]),
                    u.value.increaseByPercent ? (mt(), Et("div", N3, wt(u.value.increaseByPercent), 1)) : Gt("", !0)
                  ])) : Gt("", !0)
                ])
              ])
            ])
          ])
        ])
      ]);
    };
  }
}, O3 = { class: "card" }, I3 = { class: "card-header" }, L3 = {
  class: "card-title mb-0 text-capitalize",
  "data-translate": ""
}, D3 = { class: "card-body" }, F3 = { class: "table table-borderless" }, $3 = { style: { "white-space": "nowrap" } }, U3 = {
  key: 0,
  class: "dropdown d-inline w-auto"
}, z3 = { class: "d-inline-block" }, B3 = {
  class: "dropdown-item text-capitalize",
  id: "automatic",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, j3 = {
  class: "dropdown-item text-capitalize",
  id: "constant",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, q3 = {
  class: "dropdown-item text-capitalize",
  id: "trend",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, H3 = {
  class: "dropdown-item text-capitalize",
  id: "seasonal",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, V3 = {
  class: "dropdown-item text-capitalize",
  id: "intermittent",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, W3 = {
  class: "dropdown-item text-capitalize",
  id: "movingaverage",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, Y3 = {
  class: "dropdown-item text-capitalize",
  id: "manual",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, K3 = { key: 0 }, X3 = {
  translate: "",
  style: { "white-space": "nowrap" }
}, G3 = { class: "ng-binding" }, J3 = { key: 1 }, Q3 = {
  translate: "",
  style: { "white-space": "nowrap" }
}, Z3 = { class: "ng-binding" }, t2 = {
  __name: "ForecastParametersCard",
  setup(r) {
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = $n(), c = Ne(() => s.forecastAttributes);
    let u = Ne(
      () => c.value.oldForecastmethod !== c.value.forecastmethod
    );
    return (h, b) => {
      const _ = Xo("tooltip");
      return mt(), Et("div", O3, [
        $("div", I3, [
          $("h5", L3, [
            $("span", null, wt(B(e)("parameters")), 1)
          ])
        ]),
        $("div", D3, [
          $("table", F3, [
            $("tbody", null, [
              $("tr", null, [
                $("td", $3, [
                  $("span", null, wt(B(e)("Forecast method")), 1)
                ]),
                $("td", null, [
                  c.value.forecastmethod ? (mt(), Et("div", U3, [
                    xn((mt(), Et("span", z3, [
                      $("button", {
                        style: Bo(
                          B(u) ? "background-color: #ff5252 !important; box-shadow: none !important;" : ""
                        ),
                        class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
                        name: "forecastmethod",
                        id: "forecastmethodbutton",
                        "aria-expanded": "false",
                        type: "button",
                        "data-bs-toggle": "dropdown",
                        "data-bs-auto-close": "true"
                      }, wt(B(e)(c.value.forecastmethod)) + "   ", 5),
                      $("ul", {
                        class: sn([
                          c.value.forecastmethod === "aggregate" ? "d-none" : "",
                          "dropdown-menu"
                        ]),
                        "aria-labelledby": "forecastmethodbutton"
                      }, [
                        $("li", {
                          onClick: b[0] || (b[0] = (w) => B(s).setForecastMethod("automatic"))
                        }, [
                          $("a", B3, [
                            $("span", null, wt(B(e)("Automatic")), 1)
                          ])
                        ]),
                        $("li", {
                          onClick: b[1] || (b[1] = (w) => B(s).setForecastMethod("constant"))
                        }, [
                          $("a", j3, [
                            $("span", null, wt(B(e)("Constant")), 1)
                          ])
                        ]),
                        $("li", {
                          onClick: b[2] || (b[2] = (w) => B(s).setForecastMethod("trend"))
                        }, [
                          $("a", q3, [
                            $("span", null, wt(B(e)("Trend")), 1)
                          ])
                        ]),
                        $("li", {
                          onClick: b[3] || (b[3] = (w) => B(s).setForecastMethod("seasonal"))
                        }, [
                          $("a", H3, [
                            $("span", null, wt(B(e)("Seasonal")), 1)
                          ])
                        ]),
                        $("li", {
                          onClick: b[4] || (b[4] = (w) => B(s).setForecastMethod("intermittent"))
                        }, [
                          $("a", V3, [
                            $("span", null, wt(B(e)("Intermittent")), 1)
                          ])
                        ]),
                        $("li", {
                          onClick: b[5] || (b[5] = (w) => B(s).setForecastMethod("moving average"))
                        }, [
                          $("a", W3, [
                            $("span", null, wt(B(e)("Moving average")), 1)
                          ])
                        ]),
                        $("li", {
                          onClick: b[6] || (b[6] = (w) => B(s).setForecastMethod("manual"))
                        }, [
                          $("a", Y3, [
                            $("span", null, wt(B(e)("Manual")), 1)
                          ])
                        ])
                      ], 2)
                    ])), [
                      [
                        _,
                        B(e)(
                          "Select forecast method, only possible at single item/location/customer level"
                        )
                      ]
                    ])
                  ])) : Gt("", !0)
                ])
              ]),
              c.value.forecastmethod !== "aggregate" ? (mt(), Et("tr", K3, [
                $("td", X3, [
                  $("span", null, wt(B(e)("Selected forecast method")), 1)
                ]),
                $("td", G3, wt(B(e)(c.value.forecast_out_method)), 1)
              ])) : Gt("", !0),
              c.value.forecastmethod !== "aggregate" ? (mt(), Et("tr", J3, [
                $("td", Q3, [
                  $("span", null, wt(B(e)("Estimated forecast error")), 1)
                ]),
                $("td", Z3, wt(B(e)(c.value.forecast_out_smape)) + " % ", 1)
              ])) : Gt("", !0)
            ])
          ])
        ])
      ]);
    };
  }
};
function e2(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Ka = { exports: {} }, sd;
function n2() {
  return sd || (sd = 1, (function(r) {
    (function() {
      var e = {
        version: "3.5.17"
      }, s = [].slice, c = function(t) {
        return s.call(t);
      }, u = this.document;
      function h(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function b(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (u)
        try {
          c(u.documentElement.childNodes)[0].nodeType;
        } catch {
          c = function(n) {
            for (var o = n.length, i = new Array(o); o--; ) i[o] = n[o];
            return i;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), u)
        try {
          u.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var _ = this.Element.prototype, w = _.setAttribute, S = _.setAttributeNS, A = this.CSSStyleDeclaration.prototype, x = A.setProperty;
          _.setAttribute = function(n, o) {
            w.call(this, n, o + "");
          }, _.setAttributeNS = function(n, o, i) {
            S.call(this, n, o, i + "");
          }, A.setProperty = function(n, o, i) {
            x.call(this, n, o + "", i);
          };
        }
      e.ascending = D;
      function D(t, n) {
        return t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
      }
      e.descending = function(t, n) {
        return n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
      }, e.min = function(t, n) {
        var o = -1, i = t.length, a, l;
        if (arguments.length === 1) {
          for (; ++o < i; ) if ((l = t[o]) != null && l >= l) {
            a = l;
            break;
          }
          for (; ++o < i; ) (l = t[o]) != null && a > l && (a = l);
        } else {
          for (; ++o < i; ) if ((l = n.call(t, t[o], o)) != null && l >= l) {
            a = l;
            break;
          }
          for (; ++o < i; ) (l = n.call(t, t[o], o)) != null && a > l && (a = l);
        }
        return a;
      }, e.max = function(t, n) {
        var o = -1, i = t.length, a, l;
        if (arguments.length === 1) {
          for (; ++o < i; ) if ((l = t[o]) != null && l >= l) {
            a = l;
            break;
          }
          for (; ++o < i; ) (l = t[o]) != null && l > a && (a = l);
        } else {
          for (; ++o < i; ) if ((l = n.call(t, t[o], o)) != null && l >= l) {
            a = l;
            break;
          }
          for (; ++o < i; ) (l = n.call(t, t[o], o)) != null && l > a && (a = l);
        }
        return a;
      }, e.extent = function(t, n) {
        var o = -1, i = t.length, a, l, d;
        if (arguments.length === 1) {
          for (; ++o < i; ) if ((l = t[o]) != null && l >= l) {
            a = d = l;
            break;
          }
          for (; ++o < i; ) (l = t[o]) != null && (a > l && (a = l), d < l && (d = l));
        } else {
          for (; ++o < i; ) if ((l = n.call(t, t[o], o)) != null && l >= l) {
            a = d = l;
            break;
          }
          for (; ++o < i; ) (l = n.call(t, t[o], o)) != null && (a > l && (a = l), d < l && (d = l));
        }
        return [a, d];
      };
      function Q(t) {
        return t === null ? NaN : +t;
      }
      function rt(t) {
        return !isNaN(t);
      }
      e.sum = function(t, n) {
        var o = 0, i = t.length, a, l = -1;
        if (arguments.length === 1)
          for (; ++l < i; ) rt(a = +t[l]) && (o += a);
        else
          for (; ++l < i; ) rt(a = +n.call(t, t[l], l)) && (o += a);
        return o;
      }, e.mean = function(t, n) {
        var o = 0, i = t.length, a, l = -1, d = i;
        if (arguments.length === 1)
          for (; ++l < i; ) rt(a = Q(t[l])) ? o += a : --d;
        else
          for (; ++l < i; ) rt(a = Q(n.call(t, t[l], l))) ? o += a : --d;
        if (d) return o / d;
      }, e.quantile = function(t, n) {
        var o = (t.length - 1) * n + 1, i = Math.floor(o), a = +t[i - 1], l = o - i;
        return l ? a + l * (t[i] - a) : a;
      }, e.median = function(t, n) {
        var o = [], i = t.length, a, l = -1;
        if (arguments.length === 1)
          for (; ++l < i; ) rt(a = Q(t[l])) && o.push(a);
        else
          for (; ++l < i; ) rt(a = Q(n.call(t, t[l], l))) && o.push(a);
        if (o.length) return e.quantile(o.sort(D), 0.5);
      }, e.variance = function(t, n) {
        var o = t.length, i = 0, a, l, d = 0, f = -1, p = 0;
        if (arguments.length === 1)
          for (; ++f < o; )
            rt(a = Q(t[f])) && (l = a - i, i += l / ++p, d += l * (a - i));
        else
          for (; ++f < o; )
            rt(a = Q(n.call(t, t[f], f))) && (l = a - i, i += l / ++p, d += l * (a - i));
        if (p > 1) return d / (p - 1);
      }, e.deviation = function() {
        var t = e.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function W(t) {
        return {
          left: function(n, o, i, a) {
            for (arguments.length < 3 && (i = 0), arguments.length < 4 && (a = n.length); i < a; ) {
              var l = i + a >>> 1;
              t(n[l], o) < 0 ? i = l + 1 : a = l;
            }
            return i;
          },
          right: function(n, o, i, a) {
            for (arguments.length < 3 && (i = 0), arguments.length < 4 && (a = n.length); i < a; ) {
              var l = i + a >>> 1;
              t(n[l], o) > 0 ? a = l : i = l + 1;
            }
            return i;
          }
        };
      }
      var et = W(D);
      e.bisectLeft = et.left, e.bisect = e.bisectRight = et.right, e.bisector = function(t) {
        return W(t.length === 1 ? function(n, o) {
          return D(t(n), o);
        } : t);
      }, e.shuffle = function(t, n, o) {
        (i = arguments.length) < 3 && (o = t.length, i < 2 && (n = 0));
        for (var i = o - n, a, l; i; )
          l = Math.random() * i-- | 0, a = t[i + n], t[i + n] = t[l + n], t[l + n] = a;
        return t;
      }, e.permute = function(t, n) {
        for (var o = n.length, i = new Array(o); o--; ) i[o] = t[n[o]];
        return i;
      }, e.pairs = function(t) {
        for (var n = 0, o = t.length - 1, i = t[0], a = new Array(o < 0 ? 0 : o); n < o; ) a[n] = [i, i = t[++n]];
        return a;
      }, e.transpose = function(t) {
        if (!(l = t.length)) return [];
        for (var n = -1, o = e.min(t, R), i = new Array(o); ++n < o; )
          for (var a = -1, l, d = i[n] = new Array(l); ++a < l; )
            d[a] = t[a][n];
        return i;
      };
      function R(t) {
        return t.length;
      }
      e.zip = function() {
        return e.transpose(arguments);
      }, e.keys = function(t) {
        var n = [];
        for (var o in t) n.push(o);
        return n;
      }, e.values = function(t) {
        var n = [];
        for (var o in t) n.push(t[o]);
        return n;
      }, e.entries = function(t) {
        var n = [];
        for (var o in t) n.push({
          key: o,
          value: t[o]
        });
        return n;
      }, e.merge = function(t) {
        for (var n = t.length, o, i = -1, a = 0, l, d; ++i < n; ) a += t[i].length;
        for (l = new Array(a); --n >= 0; )
          for (d = t[n], o = d.length; --o >= 0; )
            l[--a] = d[o];
        return l;
      };
      var L = Math.abs;
      e.range = function(t, n, o) {
        if (arguments.length < 3 && (o = 1, arguments.length < 2 && (n = t, t = 0)), (n - t) / o === 1 / 0) throw new Error("infinite range");
        var i = [], a = it(L(o)), l = -1, d;
        if (t *= a, n *= a, o *= a, o < 0) for (; (d = t + o * ++l) > n; ) i.push(d / a);
        else for (; (d = t + o * ++l) < n; ) i.push(d / a);
        return i;
      };
      function it(t) {
        for (var n = 1; t * n % 1; ) n *= 10;
        return n;
      }
      function G(t, n) {
        for (var o in n)
          Object.defineProperty(t.prototype, o, {
            value: n[o],
            enumerable: !1
          });
      }
      e.map = function(t, n) {
        var o = new ot();
        if (t instanceof ot)
          t.forEach(function(f, p) {
            o.set(f, p);
          });
        else if (Array.isArray(t)) {
          var i = -1, a = t.length, l;
          if (arguments.length === 1) for (; ++i < a; ) o.set(i, t[i]);
          else for (; ++i < a; ) o.set(n.call(t, l = t[i], i), l);
        } else
          for (var d in t) o.set(d, t[d]);
        return o;
      };
      function ot() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var nt = "__proto__", z = "\0";
      G(ot, {
        has: lt,
        get: function(t) {
          return this._[K(t)];
        },
        set: function(t, n) {
          return this._[K(t)] = n;
        },
        remove: ct,
        keys: _t,
        values: function() {
          var t = [];
          for (var n in this._) t.push(this._[n]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var n in this._) t.push({
            key: gt(n),
            value: this._[n]
          });
          return t;
        },
        size: Rt,
        empty: xt,
        forEach: function(t) {
          for (var n in this._) t.call(this, gt(n), this._[n]);
        }
      });
      function K(t) {
        return (t += "") === nt || t[0] === z ? z + t : t;
      }
      function gt(t) {
        return (t += "")[0] === z ? t.slice(1) : t;
      }
      function lt(t) {
        return K(t) in this._;
      }
      function ct(t) {
        return (t = K(t)) in this._ && delete this._[t];
      }
      function _t() {
        var t = [];
        for (var n in this._) t.push(gt(n));
        return t;
      }
      function Rt() {
        var t = 0;
        for (var n in this._) ++t;
        return t;
      }
      function xt() {
        for (var t in this._) return !1;
        return !0;
      }
      e.nest = function() {
        var t = {}, n = [], o = [], i, a;
        function l(f, p, m) {
          if (m >= n.length) return a ? a.call(t, p) : i ? p.sort(i) : p;
          for (var g = -1, v = p.length, y = n[m++], C, O, E, k = new ot(), M; ++g < v; )
            (M = k.get(C = y(O = p[g]))) ? M.push(O) : k.set(C, [O]);
          return f ? (O = f(), E = function(I, T) {
            O.set(I, l(f, T, m));
          }) : (O = {}, E = function(I, T) {
            O[I] = l(f, T, m);
          }), k.forEach(E), O;
        }
        function d(f, p) {
          if (p >= n.length) return f;
          var m = [], g = o[p++];
          return f.forEach(function(v, y) {
            m.push({
              key: v,
              values: d(y, p)
            });
          }), g ? m.sort(function(v, y) {
            return g(v.key, y.key);
          }) : m;
        }
        return t.map = function(f, p) {
          return l(p, f, 0);
        }, t.entries = function(f) {
          return d(l(e.map, f, 0), 0);
        }, t.key = function(f) {
          return n.push(f), t;
        }, t.sortKeys = function(f) {
          return o[n.length - 1] = f, t;
        }, t.sortValues = function(f) {
          return i = f, t;
        }, t.rollup = function(f) {
          return a = f, t;
        }, t;
      }, e.set = function(t) {
        var n = new It();
        if (t) for (var o = 0, i = t.length; o < i; ++o) n.add(t[o]);
        return n;
      };
      function It() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      G(It, {
        has: lt,
        add: function(t) {
          return this._[K(t += "")] = !0, t;
        },
        remove: ct,
        values: _t,
        size: Rt,
        empty: xt,
        forEach: function(t) {
          for (var n in this._) t.call(this, gt(n));
        }
      }), e.behavior = {};
      function jt(t) {
        return t;
      }
      e.rebind = function(t, n) {
        for (var o = 1, i = arguments.length, a; ++o < i; ) t[a = arguments[o]] = ue(t, n, n[a]);
        return t;
      };
      function ue(t, n, o) {
        return function() {
          var i = o.apply(n, arguments);
          return i === n ? t : i;
        };
      }
      function be(t, n) {
        if (n in t) return n;
        n = n.charAt(0).toUpperCase() + n.slice(1);
        for (var o = 0, i = fe.length; o < i; ++o) {
          var a = fe[o] + n;
          if (a in t) return a;
        }
      }
      var fe = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function Jt() {
      }
      e.dispatch = function() {
        for (var t = new Xt(), n = -1, o = arguments.length; ++n < o; ) t[arguments[n]] = ne(t);
        return t;
      };
      function Xt() {
      }
      Xt.prototype.on = function(t, n) {
        var o = t.indexOf("."), i = "";
        if (o >= 0 && (i = t.slice(o + 1), t = t.slice(0, o)), t) return arguments.length < 2 ? this[t].on(i) : this[t].on(i, n);
        if (arguments.length === 2) {
          if (n == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(i, null);
          return this;
        }
      };
      function ne(t) {
        var n = [], o = new ot();
        function i() {
          for (var a = n, l = -1, d = a.length, f; ++l < d; ) (f = a[l].on) && f.apply(this, arguments);
          return t;
        }
        return i.on = function(a, l) {
          var d = o.get(a), f;
          return arguments.length < 2 ? d && d.on : (d && (d.on = null, n = n.slice(0, f = n.indexOf(d)).concat(n.slice(f + 1)), o.remove(a)), l && n.push(o.set(a, {
            on: l
          })), t);
        }, i;
      }
      e.event = null;
      function Ft() {
        e.event.preventDefault();
      }
      function Se() {
        for (var t = e.event, n; n = t.sourceEvent; ) t = n;
        return t;
      }
      function Ht(t) {
        for (var n = new Xt(), o = 0, i = arguments.length; ++o < i; ) n[arguments[o]] = ne(n);
        return n.of = function(a, l) {
          return function(d) {
            try {
              var f = d.sourceEvent = e.event;
              d.target = t, e.event = d, n[d.type].apply(a, l);
            } finally {
              e.event = f;
            }
          };
        }, n;
      }
      e.requote = function(t) {
        return t.replace(ce, "\\$&");
      };
      var ce = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, Vt = {}.__proto__ ? function(t, n) {
        t.__proto__ = n;
      } : function(t, n) {
        for (var o in n) t[o] = n[o];
      };
      function Yt(t) {
        return Vt(t, $t), t;
      }
      var Zt = function(t, n) {
        return n.querySelector(t);
      }, Oe = function(t, n) {
        return n.querySelectorAll(t);
      }, Ke = function(t, n) {
        var o = t.matches || t[be(t, "matchesSelector")];
        return Ke = function(i, a) {
          return o.call(i, a);
        }, Ke(t, n);
      };
      typeof Sizzle == "function" && (Zt = function(t, n) {
        return Sizzle(t, n)[0] || null;
      }, Oe = Sizzle, Ke = Sizzle.matchesSelector), e.selection = function() {
        return e.select(u.documentElement);
      };
      var $t = e.selection.prototype = [];
      $t.select = function(t) {
        var n = [], o, i, a, l;
        t = te(t);
        for (var d = -1, f = this.length; ++d < f; ) {
          n.push(o = []), o.parentNode = (a = this[d]).parentNode;
          for (var p = -1, m = a.length; ++p < m; )
            (l = a[p]) ? (o.push(i = t.call(l, l.__data__, p, d)), i && "__data__" in l && (i.__data__ = l.__data__)) : o.push(null);
        }
        return Yt(n);
      };
      function te(t) {
        return typeof t == "function" ? t : function() {
          return Zt(t, this);
        };
      }
      $t.selectAll = function(t) {
        var n = [], o, i;
        t = Le(t);
        for (var a = -1, l = this.length; ++a < l; )
          for (var d = this[a], f = -1, p = d.length; ++f < p; )
            (i = d[f]) && (n.push(o = c(t.call(i, i.__data__, f, a))), o.parentNode = i);
        return Yt(n);
      };
      function Le(t) {
        return typeof t == "function" ? t : function() {
          return Oe(t, this);
        };
      }
      var He = "http://www.w3.org/1999/xhtml", Ve = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: He,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      e.ns = {
        prefix: Ve,
        qualify: function(t) {
          var n = t.indexOf(":"), o = t;
          return n >= 0 && (o = t.slice(0, n)) !== "xmlns" && (t = t.slice(n + 1)), Ve.hasOwnProperty(o) ? {
            space: Ve[o],
            local: t
          } : t;
        }
      }, $t.attr = function(t, n) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var o = this.node();
            return t = e.ns.qualify(t), t.local ? o.getAttributeNS(t.space, t.local) : o.getAttribute(t);
          }
          for (n in t) this.each(we(n, t[n]));
          return this;
        }
        return this.each(we(t, n));
      };
      function we(t, n) {
        t = e.ns.qualify(t);
        function o() {
          this.removeAttribute(t);
        }
        function i() {
          this.removeAttributeNS(t.space, t.local);
        }
        function a() {
          this.setAttribute(t, n);
        }
        function l() {
          this.setAttributeNS(t.space, t.local, n);
        }
        function d() {
          var p = n.apply(this, arguments);
          p == null ? this.removeAttribute(t) : this.setAttribute(t, p);
        }
        function f() {
          var p = n.apply(this, arguments);
          p == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, p);
        }
        return n == null ? t.local ? i : o : typeof n == "function" ? t.local ? f : d : t.local ? l : a;
      }
      function Bt(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      $t.classed = function(t, n) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var o = this.node(), i = (t = U(t)).length, a = -1;
            if (n = o.classList) {
              for (; ++a < i; ) if (!n.contains(t[a])) return !1;
            } else
              for (n = o.getAttribute("class"); ++a < i; ) if (!P(t[a]).test(n)) return !1;
            return !0;
          }
          for (n in t) this.each(st(n, t[n]));
          return this;
        }
        return this.each(st(t, n));
      };
      function P(t) {
        return new RegExp("(?:^|\\s+)" + e.requote(t) + "(?:\\s+|$)", "g");
      }
      function U(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function st(t, n) {
        t = U(t).map(Tt);
        var o = t.length;
        function i() {
          for (var l = -1; ++l < o; ) t[l](this, n);
        }
        function a() {
          for (var l = -1, d = n.apply(this, arguments); ++l < o; ) t[l](this, d);
        }
        return typeof n == "function" ? a : i;
      }
      function Tt(t) {
        var n = P(t);
        return function(o, i) {
          if (a = o.classList) return i ? a.add(t) : a.remove(t);
          var a = o.getAttribute("class") || "";
          i ? (n.lastIndex = 0, n.test(a) || o.setAttribute("class", Bt(a + " " + t))) : o.setAttribute("class", Bt(a.replace(n, " ")));
        };
      }
      $t.style = function(t, n, o) {
        var i = arguments.length;
        if (i < 3) {
          if (typeof t != "string") {
            i < 2 && (n = "");
            for (o in t) this.each(Kt(o, t[o], n));
            return this;
          }
          if (i < 2) {
            var a = this.node();
            return b(a).getComputedStyle(a, null).getPropertyValue(t);
          }
          o = "";
        }
        return this.each(Kt(t, n, o));
      };
      function Kt(t, n, o) {
        function i() {
          this.style.removeProperty(t);
        }
        function a() {
          this.style.setProperty(t, n, o);
        }
        function l() {
          var d = n.apply(this, arguments);
          d == null ? this.style.removeProperty(t) : this.style.setProperty(t, d, o);
        }
        return n == null ? i : typeof n == "function" ? l : a;
      }
      $t.property = function(t, n) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (n in t) this.each(ie(n, t[n]));
          return this;
        }
        return this.each(ie(t, n));
      };
      function ie(t, n) {
        function o() {
          delete this[t];
        }
        function i() {
          this[t] = n;
        }
        function a() {
          var l = n.apply(this, arguments);
          l == null ? delete this[t] : this[t] = l;
        }
        return n == null ? o : typeof n == "function" ? a : i;
      }
      $t.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var n = t.apply(this, arguments);
          this.textContent = n ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, $t.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var n = t.apply(this, arguments);
          this.innerHTML = n ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, $t.append = function(t) {
        return t = We(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function We(t) {
        function n() {
          var i = this.ownerDocument, a = this.namespaceURI;
          return a === He && i.documentElement.namespaceURI === He ? i.createElement(t) : i.createElementNS(a, t);
        }
        function o() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = e.ns.qualify(t)).local ? o : n;
      }
      $t.insert = function(t, n) {
        return t = We(t), n = te(n), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), n.apply(this, arguments) || null);
        });
      }, $t.remove = function() {
        return this.each(Ie);
      };
      function Ie() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      $t.data = function(t, n) {
        var o = -1, i = this.length, a, l;
        if (!arguments.length) {
          for (t = new Array(i = (a = this[0]).length); ++o < i; )
            (l = a[o]) && (t[o] = l.__data__);
          return t;
        }
        function d(g, v) {
          var y, C = g.length, O = v.length, E = Math.min(C, O), k = new Array(O), M = new Array(O), I = new Array(C), T, N;
          if (n) {
            var X = new ot(), Y = new Array(C), V;
            for (y = -1; ++y < C; )
              (T = g[y]) && (X.has(V = n.call(T, T.__data__, y)) ? I[y] = T : X.set(V, T), Y[y] = V);
            for (y = -1; ++y < O; )
              (T = X.get(V = n.call(v, N = v[y], y))) ? T !== !0 && (k[y] = T, T.__data__ = N) : M[y] = ft(N), X.set(V, !0);
            for (y = -1; ++y < C; )
              y in Y && X.get(Y[y]) !== !0 && (I[y] = g[y]);
          } else {
            for (y = -1; ++y < E; )
              T = g[y], N = v[y], T ? (T.__data__ = N, k[y] = T) : M[y] = ft(N);
            for (; y < O; ++y)
              M[y] = ft(v[y]);
            for (; y < C; ++y)
              I[y] = g[y];
          }
          M.update = k, M.parentNode = k.parentNode = I.parentNode = g.parentNode, f.push(M), p.push(k), m.push(I);
        }
        var f = yn([]), p = Yt([]), m = Yt([]);
        if (typeof t == "function")
          for (; ++o < i; )
            d(a = this[o], t.call(a, a.parentNode.__data__, o));
        else
          for (; ++o < i; )
            d(a = this[o], t);
        return p.enter = function() {
          return f;
        }, p.exit = function() {
          return m;
        }, p;
      };
      function ft(t) {
        return {
          __data__: t
        };
      }
      $t.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, $t.filter = function(t) {
        var n = [], o, i, a;
        typeof t != "function" && (t = Ct(t));
        for (var l = 0, d = this.length; l < d; l++) {
          n.push(o = []), o.parentNode = (i = this[l]).parentNode;
          for (var f = 0, p = i.length; f < p; f++)
            (a = i[f]) && t.call(a, a.__data__, f, l) && o.push(a);
        }
        return Yt(n);
      };
      function Ct(t) {
        return function() {
          return Ke(this, t);
        };
      }
      $t.order = function() {
        for (var t = -1, n = this.length; ++t < n; )
          for (var o = this[t], i = o.length - 1, a = o[i], l; --i >= 0; )
            (l = o[i]) && (a && a !== l.nextSibling && a.parentNode.insertBefore(l, a), a = l);
        return this;
      }, $t.sort = function(t) {
        t = ke.apply(this, arguments);
        for (var n = -1, o = this.length; ++n < o; ) this[n].sort(t);
        return this.order();
      };
      function ke(t) {
        return arguments.length || (t = D), function(n, o) {
          return n && o ? t(n.__data__, o.__data__) : !n - !o;
        };
      }
      $t.each = function(t) {
        return ee(this, function(n, o, i) {
          t.call(n, n.__data__, o, i);
        });
      };
      function ee(t, n) {
        for (var o = 0, i = t.length; o < i; o++)
          for (var a = t[o], l = 0, d = a.length, f; l < d; l++)
            (f = a[l]) && n(f, l, o);
        return t;
      }
      $t.call = function(t) {
        var n = c(arguments);
        return t.apply(n[0] = this, n), this;
      }, $t.empty = function() {
        return !this.node();
      }, $t.node = function() {
        for (var t = 0, n = this.length; t < n; t++)
          for (var o = this[t], i = 0, a = o.length; i < a; i++) {
            var l = o[i];
            if (l) return l;
          }
        return null;
      }, $t.size = function() {
        var t = 0;
        return ee(this, function() {
          ++t;
        }), t;
      };
      function yn(t) {
        return Vt(t, wn), t;
      }
      var wn = [];
      e.selection.enter = yn, e.selection.enter.prototype = wn, wn.append = $t.append, wn.empty = $t.empty, wn.node = $t.node, wn.call = $t.call, wn.size = $t.size, wn.select = function(t) {
        for (var n = [], o, i, a, l, d, f = -1, p = this.length; ++f < p; ) {
          a = (l = this[f]).update, n.push(o = []), o.parentNode = l.parentNode;
          for (var m = -1, g = l.length; ++m < g; )
            (d = l[m]) ? (o.push(a[m] = i = t.call(l.parentNode, d.__data__, m, f)), i.__data__ = d.__data__) : o.push(null);
        }
        return Yt(n);
      }, wn.insert = function(t, n) {
        return arguments.length < 2 && (n = Vn(this)), $t.insert.call(this, t, n);
      };
      function Vn(t) {
        var n, o;
        return function(i, a, l) {
          var d = t[l].update, f = d.length, p;
          for (l != o && (o = l, n = 0), a >= n && (n = a + 1); !(p = d[n]) && ++n < f; ) ;
          return p;
        };
      }
      e.select = function(t) {
        var n;
        return typeof t == "string" ? (n = [Zt(t, u)], n.parentNode = u.documentElement) : (n = [t], n.parentNode = h(t)), Yt([n]);
      }, e.selectAll = function(t) {
        var n;
        return typeof t == "string" ? (n = c(Oe(t, u)), n.parentNode = u.documentElement) : (n = c(t), n.parentNode = null), Yt([n]);
      }, $t.on = function(t, n, o) {
        var i = arguments.length;
        if (i < 3) {
          if (typeof t != "string") {
            i < 2 && (n = !1);
            for (o in t) this.each(Xr(o, t[o], n));
            return this;
          }
          if (i < 2) return (i = this.node()["__on" + t]) && i._;
          o = !1;
        }
        return this.each(Xr(t, n, o));
      };
      function Xr(t, n, o) {
        var i = "__on" + t, a = t.indexOf("."), l = Gr;
        a > 0 && (t = t.slice(0, a));
        var d = wr.get(t);
        d && (t = d, l = ti);
        function f() {
          var g = this[i];
          g && (this.removeEventListener(t, g, g.$), delete this[i]);
        }
        function p() {
          var g = l(n, c(arguments));
          f.call(this), this.addEventListener(t, this[i] = g, g.$ = o), g._ = n;
        }
        function m() {
          var g = new RegExp("^__on([^.]+)" + e.requote(t) + "$"), v;
          for (var y in this)
            if (v = y.match(g)) {
              var C = this[y];
              this.removeEventListener(v[1], C, C.$), delete this[y];
            }
        }
        return a ? n ? p : f : n ? Jt : m;
      }
      var wr = e.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      u && wr.forEach(function(t) {
        "on" + t in u && wr.remove(t);
      });
      function Gr(t, n) {
        return function(o) {
          var i = e.event;
          e.event = o, n[0] = this.__data__;
          try {
            t.apply(this, n);
          } finally {
            e.event = i;
          }
        };
      }
      function ti(t, n) {
        var o = Gr(t, n);
        return function(i) {
          var a = this, l = i.relatedTarget;
          (!l || l !== a && !(l.compareDocumentPosition(a) & 8)) && o.call(a, i);
        };
      }
      var Wn, Ts = 0;
      function Un(t) {
        var n = ".dragsuppress-" + ++Ts, o = "click" + n, i = e.select(b(t)).on("touchmove" + n, Ft).on("dragstart" + n, Ft).on("selectstart" + n, Ft);
        if (Wn == null && (Wn = "onselectstart" in t ? !1 : be(t.style, "userSelect")), Wn) {
          var a = h(t).style, l = a[Wn];
          a[Wn] = "none";
        }
        return function(d) {
          if (i.on(n, null), Wn && (a[Wn] = l), d) {
            var f = function() {
              i.on(o, null);
            };
            i.on(o, function() {
              Ft(), f();
            }, !0), setTimeout(f, 0);
          }
        };
      }
      e.mouse = function(t) {
        return Eo(t, Se());
      };
      var wo = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function Eo(t, n) {
        n.changedTouches && (n = n.changedTouches[0]);
        var o = t.ownerSVGElement || t;
        if (o.createSVGPoint) {
          var i = o.createSVGPoint();
          if (wo < 0) {
            var a = b(t);
            if (a.scrollX || a.scrollY) {
              o = e.select("body").append("svg").style({
                position: "absolute",
                top: 0,
                left: 0,
                margin: 0,
                padding: 0,
                border: "none"
              }, "important");
              var l = o[0][0].getScreenCTM();
              wo = !(l.f || l.e), o.remove();
            }
          }
          return wo ? (i.x = n.pageX, i.y = n.pageY) : (i.x = n.clientX, i.y = n.clientY), i = i.matrixTransform(t.getScreenCTM().inverse()), [i.x, i.y];
        }
        var d = t.getBoundingClientRect();
        return [n.clientX - d.left - t.clientLeft, n.clientY - d.top - t.clientTop];
      }
      e.touch = function(t, n, o) {
        if (arguments.length < 3 && (o = n, n = Se().changedTouches), n) {
          for (var i = 0, a = n.length, l; i < a; ++i)
            if ((l = n[i]).identifier === o)
              return Eo(t, l);
        }
      }, e.behavior.drag = function() {
        var t = Ht(a, "drag", "dragstart", "dragend"), n = null, o = l(Jt, e.mouse, b, "mousemove", "mouseup"), i = l(Rs, e.touch, jt, "touchmove", "touchend");
        function a() {
          this.on("mousedown.drag", o).on("touchstart.drag", i);
        }
        function l(d, f, p, m, g) {
          return function() {
            var v = this, y = e.event.target.correspondingElement || e.event.target, C = v.parentNode, O = t.of(v, arguments), E = 0, k = d(), M = ".drag" + (k == null ? "" : "-" + k), I, T = e.select(p(y)).on(m + M, Y).on(g + M, V), N = Un(y), X = f(C, k);
            n ? (I = n.apply(v, arguments), I = [I.x - X[0], I.y - X[1]]) : I = [0, 0], O({
              type: "dragstart"
            });
            function Y() {
              var j = f(C, k), at, dt;
              j && (at = j[0] - X[0], dt = j[1] - X[1], E |= at | dt, X = j, O({
                type: "drag",
                x: j[0] + I[0],
                y: j[1] + I[1],
                dx: at,
                dy: dt
              }));
            }
            function V() {
              f(C, k) && (T.on(m + M, null).on(g + M, null), N(E), O({
                type: "dragend"
              }));
            }
          };
        }
        return a.origin = function(d) {
          return arguments.length ? (n = d, a) : n;
        }, e.rebind(a, t, "on");
      };
      function Rs() {
        return e.event.changedTouches[0].identifier;
      }
      e.touches = function(t, n) {
        return arguments.length < 2 && (n = Se().touches), n ? c(n).map(function(o) {
          var i = Eo(t, o);
          return i.identifier = o.identifier, i;
        }) : [];
      };
      var At = 1e-6, Er = At * At, qt = Math.PI, H = 2 * qt, pt = H - At, J = qt / 2, F = qt / 180, St = 180 / qt;
      function Dt(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function Ut(t, n, o) {
        return (n[0] - t[0]) * (o[1] - t[1]) - (n[1] - t[1]) * (o[0] - t[0]);
      }
      function ae(t) {
        return t > 1 ? 0 : t < -1 ? qt : Math.acos(t);
      }
      function se(t) {
        return t > 1 ? J : t < -1 ? -J : Math.asin(t);
      }
      function Ye(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function en(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function _e(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function nn(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var Xe = Math.SQRT2, cr = 2, Sr = 4;
      e.interpolateZoom = function(t, n) {
        var o = t[0], i = t[1], a = t[2], l = n[0], d = n[1], f = n[2], p = l - o, m = d - i, g = p * p + m * m, v, y;
        if (g < Er)
          y = Math.log(f / a) / Xe, v = function(I) {
            return [o + I * p, i + I * m, a * Math.exp(Xe * I * y)];
          };
        else {
          var C = Math.sqrt(g), O = (f * f - a * a + Sr * g) / (2 * a * cr * C), E = (f * f - a * a - Sr * g) / (2 * f * cr * C), k = Math.log(Math.sqrt(O * O + 1) - O), M = Math.log(Math.sqrt(E * E + 1) - E);
          y = (M - k) / Xe, v = function(I) {
            var T = I * y, N = en(k), X = a / (cr * C) * (N * _e(Xe * T + k) - Ye(k));
            return [o + X * p, i + X * m, a * N / en(Xe * T + k)];
          };
        }
        return v.duration = y * 1e3, v;
      }, e.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, n, o, i, a = [960, 500], l = So, d = 250, f = 0, p = "mousedown.zoom", m = "mousemove.zoom", g = "mouseup.zoom", v, y = "touchstart.zoom", C, O = Ht(T, "zoomstart", "zoom", "zoomend"), E, k, M, I;
        re || (re = "onwheel" in u ? (vt = function() {
          return -e.event.deltaY * (e.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in u ? (vt = function() {
          return e.event.wheelDelta;
        }, "mousewheel") : (vt = function() {
          return -e.event.detail;
        }, "MozMousePixelScroll"));
        function T(tt) {
          tt.on(p, kt).on(re + ".zoom", ut).on("dblclick.zoom", bt).on(y, Z);
        }
        T.event = function(tt) {
          tt.each(function() {
            var ht = O.of(this, arguments), Nt = t;
            Ir ? e.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, dt(ht);
            }).tween("zoom:zoom", function() {
              var zt = a[0], Wt = a[1], oe = o ? o[0] : zt / 2, he = o ? o[1] : Wt / 2, cn = e.interpolateZoom([(oe - t.x) / t.k, (he - t.y) / t.k, zt / t.k], [(oe - Nt.x) / Nt.k, (he - Nt.y) / Nt.k, zt / Nt.k]);
              return function(mn) {
                var un = cn(mn), Sn = zt / un[2];
                this.__chart__ = t = {
                  x: oe - un[0] * Sn,
                  y: he - un[1] * Sn,
                  k: Sn
                }, Mt(ht);
              };
            }).each("interrupt.zoom", function() {
              yt(ht);
            }).each("end.zoom", function() {
              yt(ht);
            }) : (this.__chart__ = t, dt(ht), Mt(ht), yt(ht));
          });
        }, T.translate = function(tt) {
          return arguments.length ? (t = {
            x: +tt[0],
            y: +tt[1],
            k: t.k
          }, at(), T) : [t.x, t.y];
        }, T.scale = function(tt) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, Y(+tt), at(), T) : t.k;
        }, T.scaleExtent = function(tt) {
          return arguments.length ? (l = tt == null ? So : [+tt[0], +tt[1]], T) : l;
        }, T.center = function(tt) {
          return arguments.length ? (i = tt && [+tt[0], +tt[1]], T) : i;
        }, T.size = function(tt) {
          return arguments.length ? (a = tt && [+tt[0], +tt[1]], T) : a;
        }, T.duration = function(tt) {
          return arguments.length ? (d = +tt, T) : d;
        }, T.x = function(tt) {
          return arguments.length ? (k = tt, E = tt.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, T) : k;
        }, T.y = function(tt) {
          return arguments.length ? (I = tt, M = tt.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, T) : I;
        };
        function N(tt) {
          return [(tt[0] - t.x) / t.k, (tt[1] - t.y) / t.k];
        }
        function X(tt) {
          return [tt[0] * t.k + t.x, tt[1] * t.k + t.y];
        }
        function Y(tt) {
          t.k = Math.max(l[0], Math.min(l[1], tt));
        }
        function V(tt, ht) {
          ht = X(ht), t.x += tt[0] - ht[0], t.y += tt[1] - ht[1];
        }
        function j(tt, ht, Nt, zt) {
          tt.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, Y(Math.pow(2, zt)), V(o = ht, Nt), tt = e.select(tt), d > 0 && (tt = tt.transition().duration(d)), tt.call(T.event);
        }
        function at() {
          k && k.domain(E.range().map(function(tt) {
            return (tt - t.x) / t.k;
          }).map(E.invert)), I && I.domain(M.range().map(function(tt) {
            return (tt - t.y) / t.k;
          }).map(M.invert));
        }
        function dt(tt) {
          f++ || tt({
            type: "zoomstart"
          });
        }
        function Mt(tt) {
          at(), tt({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function yt(tt) {
          --f || (tt({
            type: "zoomend"
          }), o = null);
        }
        function kt() {
          var tt = this, ht = O.of(tt, arguments), Nt = 0, zt = e.select(b(tt)).on(m, he).on(g, cn), Wt = N(e.mouse(tt)), oe = Un(tt);
          Hi.call(tt), dt(ht);
          function he() {
            Nt = 1, V(e.mouse(tt), Wt), Mt(ht);
          }
          function cn() {
            zt.on(m, null).on(g, null), oe(Nt), yt(ht);
          }
        }
        function Z() {
          var tt = this, ht = O.of(tt, arguments), Nt = {}, zt = 0, Wt, oe = ".zoom-" + e.event.changedTouches[0].identifier, he = "touchmove" + oe, cn = "touchend" + oe, mn = [], un = e.select(tt), Sn = Un(tt);
          kn(), dt(ht), un.on(p, null).on(y, kn);
          function on() {
            var qn = e.touches(tt);
            return Wt = t.k, qn.forEach(function(Je) {
              Je.identifier in Nt && (Nt[Je.identifier] = N(Je));
            }), qn;
          }
          function kn() {
            var qn = e.event.target;
            e.select(qn).on(he, Dr).on(cn, Pg), mn.push(qn);
            for (var Je = e.event.changedTouches, On = 0, Gn = Je.length; On < Gn; ++On)
              Nt[Je[On].identifier] = null;
            var In = on(), fo = Date.now();
            if (In.length === 1) {
              if (fo - C < 500) {
                var Fr = In[0];
                j(tt, Fr, Nt[Fr.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Ft();
              }
              C = fo;
            } else if (In.length > 1) {
              var Fr = In[0], gr = In[1], Ki = Fr[0] - gr[0], Wu = Fr[1] - gr[1];
              zt = Ki * Ki + Wu * Wu;
            }
          }
          function Dr() {
            var qn = e.touches(tt), Je, On, Gn, In;
            Hi.call(tt);
            for (var fo = 0, Fr = qn.length; fo < Fr; ++fo, In = null)
              if (Gn = qn[fo], In = Nt[Gn.identifier]) {
                if (On) break;
                Je = Gn, On = In;
              }
            if (In) {
              var gr = (gr = Gn[0] - Je[0]) * gr + (gr = Gn[1] - Je[1]) * gr, Ki = zt && Math.sqrt(gr / zt);
              Je = [(Je[0] + Gn[0]) / 2, (Je[1] + Gn[1]) / 2], On = [(On[0] + In[0]) / 2, (On[1] + In[1]) / 2], Y(Ki * Wt);
            }
            C = null, V(Je, On), Mt(ht);
          }
          function Pg() {
            if (e.event.touches.length) {
              for (var qn = e.event.changedTouches, Je = 0, On = qn.length; Je < On; ++Je)
                delete Nt[qn[Je].identifier];
              for (var Gn in Nt)
                return void on();
            }
            e.selectAll(mn).on(oe, null), un.on(p, kt).on(y, Z), Sn(), yt(ht);
          }
        }
        function ut() {
          var tt = O.of(this, arguments);
          v ? clearTimeout(v) : (Hi.call(this), n = N(o = i || e.mouse(this)), dt(tt)), v = setTimeout(function() {
            v = null, yt(tt);
          }, 50), Ft(), Y(Math.pow(2, vt() * 2e-3) * t.k), V(o, n), Mt(tt);
        }
        function bt() {
          var tt = e.mouse(this), ht = Math.log(t.k) / Math.LN2;
          j(this, tt, N(tt), e.event.shiftKey ? Math.ceil(ht) - 1 : Math.floor(ht) + 1);
        }
        return e.rebind(T, O, "on");
      };
      var So = [0, 1 / 0], vt, re;
      e.color = xe;
      function xe() {
      }
      xe.prototype.toString = function() {
        return this.rgb() + "";
      }, e.hsl = Ge;
      function Ge(t, n, o) {
        return this instanceof Ge ? (this.h = +t, this.s = +n, void (this.l = +o)) : arguments.length < 2 ? t instanceof Ge ? new Ge(t.h, t.s, t.l) : Bl("" + t, jl, Ge) : new Ge(t, n, o);
      }
      var ln = Ge.prototype = new xe();
      ln.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ge(this.h, this.s, this.l / t);
      }, ln.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ge(this.h, this.s, t * this.l);
      }, ln.rgb = function() {
        return kr(this.h, this.s, this.l);
      };
      function kr(t, n, o) {
        var i, a;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, n = isNaN(n) || n < 0 ? 0 : n > 1 ? 1 : n, o = o < 0 ? 0 : o > 1 ? 1 : o, a = o <= 0.5 ? o * (1 + n) : o + n - o * n, i = 2 * o - a;
        function l(f) {
          return f > 360 ? f -= 360 : f < 0 && (f += 360), f < 60 ? i + (a - i) * f / 60 : f < 180 ? a : f < 240 ? i + (a - i) * (240 - f) / 60 : i;
        }
        function d(f) {
          return Math.round(l(f) * 255);
        }
        return new En(d(t + 120), d(t), d(t - 120));
      }
      e.hcl = ve;
      function ve(t, n, o) {
        return this instanceof ve ? (this.h = +t, this.c = +n, void (this.l = +o)) : arguments.length < 2 ? t instanceof ve ? new ve(t.h, t.c, t.l) : t instanceof Ue ? Ul(t.l, t.a, t.b) : Ul((t = ql((t = e.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new ve(t, n, o);
      }
      var pe = ve.prototype = new xe();
      pe.brighter = function(t) {
        return new ve(this.h, this.c, Math.min(100, this.l + xr * (arguments.length ? t : 1)));
      }, pe.darker = function(t) {
        return new ve(this.h, this.c, Math.max(0, this.l - xr * (arguments.length ? t : 1)));
      }, pe.rgb = function() {
        return Ce(this.h, this.c, this.l).rgb();
      };
      function Ce(t, n, o) {
        return isNaN(t) && (t = 0), isNaN(n) && (n = 0), new Ue(o, Math.cos(t *= F) * n, Math.sin(t) * n);
      }
      e.lab = Ue;
      function Ue(t, n, o) {
        return this instanceof Ue ? (this.l = +t, this.a = +n, void (this.b = +o)) : arguments.length < 2 ? t instanceof Ue ? new Ue(t.l, t.a, t.b) : t instanceof ve ? Ce(t.h, t.c, t.l) : ql((t = En(t)).r, t.g, t.b) : new Ue(t, n, o);
      }
      var xr = 18, Yn = 0.95047, Jr = 1, Fl = 1.08883, Ns = Ue.prototype = new xe();
      Ns.brighter = function(t) {
        return new Ue(Math.min(100, this.l + xr * (arguments.length ? t : 1)), this.a, this.b);
      }, Ns.darker = function(t) {
        return new Ue(Math.max(0, this.l - xr * (arguments.length ? t : 1)), this.a, this.b);
      }, Ns.rgb = function() {
        return $l(this.l, this.a, this.b);
      };
      function $l(t, n, o) {
        var i = (t + 16) / 116, a = i + n / 500, l = i - o / 200;
        return a = Ps(a) * Yn, i = Ps(i) * Jr, l = Ps(l) * Fl, new En(Is(3.2404542 * a - 1.5371385 * i - 0.4985314 * l), Is(-0.969266 * a + 1.8760108 * i + 0.041556 * l), Is(0.0556434 * a - 0.2040259 * i + 1.0572252 * l));
      }
      function Ul(t, n, o) {
        return t > 0 ? new ve(Math.atan2(o, n) * St, Math.sqrt(n * n + o * o), t) : new ve(NaN, NaN, t);
      }
      function Ps(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function Os(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function Is(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      e.rgb = En;
      function En(t, n, o) {
        return this instanceof En ? (this.r = ~~t, this.g = ~~n, void (this.b = ~~o)) : arguments.length < 2 ? t instanceof En ? new En(t.r, t.g, t.b) : Bl("" + t, En, kr) : new En(t, n, o);
      }
      function zl(t) {
        return new En(t >> 16, t >> 8 & 255, t & 255);
      }
      function ei(t) {
        return zl(t) + "";
      }
      var ni = En.prototype = new xe();
      ni.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var n = this.r, o = this.g, i = this.b, a = 30;
        return !n && !o && !i ? new En(a, a, a) : (n && n < a && (n = a), o && o < a && (o = a), i && i < a && (i = a), new En(Math.min(255, n / t), Math.min(255, o / t), Math.min(255, i / t)));
      }, ni.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new En(t * this.r, t * this.g, t * this.b);
      }, ni.hsl = function() {
        return jl(this.r, this.g, this.b);
      }, ni.toString = function() {
        return "#" + Qr(this.r) + Qr(this.g) + Qr(this.b);
      };
      function Qr(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function Bl(t, n, o) {
        var i = 0, a = 0, l = 0, d, f, p;
        if (d = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), d)
          switch (f = d[2].split(","), d[1]) {
            case "hsl":
              return o(parseFloat(f[0]), parseFloat(f[1]) / 100, parseFloat(f[2]) / 100);
            case "rgb":
              return n(Ds(f[0]), Ds(f[1]), Ds(f[2]));
          }
        return (p = ri.get(t)) ? n(p.r, p.g, p.b) : (t != null && t.charAt(0) === "#" && !isNaN(p = parseInt(t.slice(1), 16)) && (t.length === 4 ? (i = (p & 3840) >> 4, i = i >> 4 | i, a = p & 240, a = a >> 4 | a, l = p & 15, l = l << 4 | l) : t.length === 7 && (i = (p & 16711680) >> 16, a = (p & 65280) >> 8, l = p & 255)), n(i, a, l));
      }
      function jl(t, n, o) {
        var i = Math.min(t /= 255, n /= 255, o /= 255), a = Math.max(t, n, o), l = a - i, d, f, p = (a + i) / 2;
        return l ? (f = p < 0.5 ? l / (a + i) : l / (2 - a - i), t == a ? d = (n - o) / l + (n < o ? 6 : 0) : n == a ? d = (o - t) / l + 2 : d = (t - n) / l + 4, d *= 60) : (d = NaN, f = p > 0 && p < 1 ? 0 : d), new Ge(d, f, p);
      }
      function ql(t, n, o) {
        t = Ls(t), n = Ls(n), o = Ls(o);
        var i = Os((0.4124564 * t + 0.3575761 * n + 0.1804375 * o) / Yn), a = Os((0.2126729 * t + 0.7151522 * n + 0.072175 * o) / Jr), l = Os((0.0193339 * t + 0.119192 * n + 0.9503041 * o) / Fl);
        return Ue(116 * a - 16, 500 * (i - a), 200 * (a - l));
      }
      function Ls(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Ds(t) {
        var n = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(n * 2.55) : n;
      }
      var ri = e.map({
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
      ri.forEach(function(t, n) {
        ri.set(t, zl(n));
      });
      function de(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      e.functor = de, e.xhr = Fs(jt);
      function Fs(t) {
        return function(n, o, i) {
          return arguments.length === 2 && typeof o == "function" && (i = o, o = null), oi(n, o, t, i);
        };
      }
      function oi(t, n, o, i) {
        var a = {}, l = e.dispatch("beforesend", "progress", "load", "error"), d = {}, f = new XMLHttpRequest(), p = null;
        this.XDomainRequest && !("withCredentials" in f) && /^(http(s)?:)?\/\//.test(t) && (f = new XDomainRequest()), "onload" in f ? f.onload = f.onerror = m : f.onreadystatechange = function() {
          f.readyState > 3 && m();
        };
        function m() {
          var g = f.status, v;
          if (!g && Wp(f) || g >= 200 && g < 300 || g === 304) {
            try {
              v = o.call(a, f);
            } catch (y) {
              l.error.call(a, y);
              return;
            }
            l.load.call(a, v);
          } else
            l.error.call(a, f);
        }
        return f.onprogress = function(g) {
          var v = e.event;
          e.event = g;
          try {
            l.progress.call(a, f);
          } finally {
            e.event = v;
          }
        }, a.header = function(g, v) {
          return g = (g + "").toLowerCase(), arguments.length < 2 ? d[g] : (v == null ? delete d[g] : d[g] = v + "", a);
        }, a.mimeType = function(g) {
          return arguments.length ? (n = g == null ? null : g + "", a) : n;
        }, a.responseType = function(g) {
          return arguments.length ? (p = g, a) : p;
        }, a.response = function(g) {
          return o = g, a;
        }, ["get", "post"].forEach(function(g) {
          a[g] = function() {
            return a.send.apply(a, [g].concat(c(arguments)));
          };
        }), a.send = function(g, v, y) {
          if (arguments.length === 2 && typeof v == "function" && (y = v, v = null), f.open(g, t, !0), n != null && !("accept" in d) && (d.accept = n + ",*/*"), f.setRequestHeader) for (var C in d) f.setRequestHeader(C, d[C]);
          return n != null && f.overrideMimeType && f.overrideMimeType(n), p != null && (f.responseType = p), y != null && a.on("error", y).on("load", function(O) {
            y(null, O);
          }), l.beforesend.call(a, f), f.send(v ?? null), a;
        }, a.abort = function() {
          return f.abort(), a;
        }, e.rebind(a, l, "on"), i == null ? a : a.get(Vp(i));
      }
      function Vp(t) {
        return t.length === 1 ? function(n, o) {
          t(n == null ? o : null);
        } : t;
      }
      function Wp(t) {
        var n = t.responseType;
        return n && n !== "text" ? t.response : t.responseText;
      }
      e.dsv = function(t, n) {
        var o = new RegExp('["' + t + `
]`), i = t.charCodeAt(0);
        function a(m, g, v) {
          arguments.length < 3 && (v = g, g = null);
          var y = oi(m, n, g == null ? l : d(g), v);
          return y.row = function(C) {
            return arguments.length ? y.response((g = C) == null ? l : d(C)) : g;
          }, y;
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
          var v;
          return a.parseRows(m, function(y, C) {
            if (v) return v(y, C - 1);
            var O = new Function("d", "return {" + y.map(function(E, k) {
              return JSON.stringify(E) + ": d[" + k + "]";
            }).join(",") + "}");
            v = g ? function(E, k) {
              return g(O(E), k);
            } : O;
          });
        }, a.parseRows = function(m, g) {
          var v = {}, y = {}, C = [], O = m.length, E = 0, k = 0, M, I;
          function T() {
            if (E >= O) return y;
            if (I) return I = !1, v;
            var X = E;
            if (m.charCodeAt(X) === 34) {
              for (var Y = X; Y++ < O; )
                if (m.charCodeAt(Y) === 34) {
                  if (m.charCodeAt(Y + 1) !== 34) break;
                  ++Y;
                }
              E = Y + 2;
              var V = m.charCodeAt(Y + 1);
              return V === 13 ? (I = !0, m.charCodeAt(Y + 2) === 10 && ++E) : V === 10 && (I = !0), m.slice(X + 1, Y).replace(/""/g, '"');
            }
            for (; E < O; ) {
              var V = m.charCodeAt(E++), j = 1;
              if (V === 10) I = !0;
              else if (V === 13)
                I = !0, m.charCodeAt(E) === 10 && (++E, ++j);
              else if (V !== i) continue;
              return m.slice(X, E - j);
            }
            return m.slice(X);
          }
          for (; (M = T()) !== y; ) {
            for (var N = []; M !== v && M !== y; )
              N.push(M), M = T();
            g && (N = g(N, k++)) == null || C.push(N);
          }
          return C;
        }, a.format = function(m) {
          if (Array.isArray(m[0])) return a.formatRows(m);
          var g = new It(), v = [];
          return m.forEach(function(y) {
            for (var C in y)
              g.has(C) || v.push(g.add(C));
          }), [v.map(p).join(t)].concat(m.map(function(y) {
            return v.map(function(C) {
              return p(y[C]);
            }).join(t);
          })).join(`
`);
        }, a.formatRows = function(m) {
          return m.map(f).join(`
`);
        };
        function f(m) {
          return m.map(p).join(t);
        }
        function p(m) {
          return o.test(m) ? '"' + m.replace(/\"/g, '""') + '"' : m;
        }
        return a;
      }, e.csv = e.dsv(",", "text/csv"), e.tsv = e.dsv("	", "text/tab-separated-values");
      var ii, si, ai, li, Hl = this[be(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      e.timer = function() {
        ci.apply(this, arguments);
      };
      function ci(t, n, o) {
        var i = arguments.length;
        i < 2 && (n = 0), i < 3 && (o = Date.now());
        var a = o + n, l = {
          c: t,
          t: a,
          n: null
        };
        return si ? si.n = l : ii = l, si = l, ai || (li = clearTimeout(li), ai = 1, Hl($s)), l;
      }
      function $s() {
        var t = Vl(), n = Wl() - t;
        n > 24 ? (isFinite(n) && (clearTimeout(li), li = setTimeout($s, n)), ai = 0) : (ai = 1, Hl($s));
      }
      e.timer.flush = function() {
        Vl(), Wl();
      };
      function Vl() {
        for (var t = Date.now(), n = ii; n; )
          t >= n.t && n.c(t - n.t) && (n.c = null), n = n.n;
        return t;
      }
      function Wl() {
        for (var t, n = ii, o = 1 / 0; n; )
          n.c ? (n.t < o && (o = n.t), n = (t = n).n) : n = t ? t.n = n.n : ii = n.n;
        return si = t, o;
      }
      function Us(t, n) {
        return n - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      e.round = function(t, n) {
        return n ? Math.round(t * (n = Math.pow(10, n))) / n : Math.round(t);
      };
      var Yp = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Kp);
      e.formatPrefix = function(t, n) {
        var o = 0;
        return (t = +t) && (t < 0 && (t *= -1), n && (t = e.round(t, Us(t, n))), o = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), o = Math.max(-24, Math.min(24, Math.floor((o - 1) / 3) * 3))), Yp[8 + o / 3];
      };
      function Kp(t, n) {
        var o = Math.pow(10, L(8 - n) * 3);
        return {
          scale: n > 8 ? function(i) {
            return i / o;
          } : function(i) {
            return i * o;
          },
          symbol: t
        };
      }
      function Xp(t) {
        var n = t.decimal, o = t.thousands, i = t.grouping, a = t.currency, l = i && o ? function(d, f) {
          for (var p = d.length, m = [], g = 0, v = i[0], y = 0; p > 0 && v > 0 && (y + v + 1 > f && (v = Math.max(1, f - y)), m.push(d.substring(p -= v, p + v)), !((y += v + 1) > f)); )
            v = i[g = (g + 1) % i.length];
          return m.reverse().join(o);
        } : jt;
        return function(d) {
          var f = Yl.exec(d), p = f[1] || " ", m = f[2] || ">", g = f[3] || "-", v = f[4] || "", y = f[5], C = +f[6], O = f[7], E = f[8], k = f[9], M = 1, I = "", T = "", N = !1, X = !0;
          switch (E && (E = +E.substring(1)), (y || p === "0" && m === "=") && (y = p = "0", m = "="), k) {
            case "n":
              O = !0, k = "g";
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
              v === "#" && (I = "0" + k.toLowerCase());
            case "c":
              X = !1;
            case "d":
              N = !0, E = 0;
              break;
            case "s":
              M = -1, k = "r";
              break;
          }
          v === "$" && (I = a[0], T = a[1]), k == "r" && !E && (k = "g"), E != null && (k == "g" ? E = Math.max(1, Math.min(21, E)) : (k == "e" || k == "f") && (E = Math.max(0, Math.min(20, E)))), k = Gp.get(k) || Jp;
          var Y = y && O;
          return function(V) {
            var j = T;
            if (N && V % 1) return "";
            var at = V < 0 || V === 0 && 1 / V < 0 ? (V = -V, "-") : g === "-" ? "" : g;
            if (M < 0) {
              var dt = e.formatPrefix(V, E);
              V = dt.scale(V), j = dt.symbol + T;
            } else
              V *= M;
            V = k(V, E);
            var Mt = V.lastIndexOf("."), yt, kt;
            if (Mt < 0) {
              var Z = X ? V.lastIndexOf("e") : -1;
              Z < 0 ? (yt = V, kt = "") : (yt = V.substring(0, Z), kt = V.substring(Z));
            } else
              yt = V.substring(0, Mt), kt = n + V.substring(Mt + 1);
            !y && O && (yt = l(yt, 1 / 0));
            var ut = I.length + yt.length + kt.length + (Y ? 0 : at.length), bt = ut < C ? new Array(ut = C - ut + 1).join(p) : "";
            return Y && (yt = l(bt + yt, bt.length ? C - kt.length : 1 / 0)), at += I, V = yt + kt, (m === "<" ? at + V + bt : m === ">" ? bt + at + V : m === "^" ? bt.substring(0, ut >>= 1) + at + V + bt.substring(ut) : at + (Y ? V : bt + V)) + j;
          };
        };
      }
      var Yl = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Gp = e.map({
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
        g: function(t, n) {
          return t.toPrecision(n);
        },
        e: function(t, n) {
          return t.toExponential(n);
        },
        f: function(t, n) {
          return t.toFixed(n);
        },
        r: function(t, n) {
          return (t = e.round(t, Us(t, n))).toFixed(Math.max(0, Math.min(20, Us(t * (1 + 1e-15), n))));
        }
      });
      function Jp(t) {
        return t + "";
      }
      var Pt = e.time = {}, rn = Date;
      function tr() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      tr.prototype = {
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
          er.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          er.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          er.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          er.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          er.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          er.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          er.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          er.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          er.setTime.apply(this._, arguments);
        }
      };
      var er = Date.prototype;
      function Cr(t, n, o) {
        function i(m) {
          var g = t(m), v = l(g, 1);
          return m - g < v - m ? g : v;
        }
        function a(m) {
          return n(m = t(new rn(m - 1)), 1), m;
        }
        function l(m, g) {
          return n(m = new rn(+m), g), m;
        }
        function d(m, g, v) {
          var y = a(m), C = [];
          if (v > 1)
            for (; y < g; )
              o(y) % v || C.push(/* @__PURE__ */ new Date(+y)), n(y, 1);
          else
            for (; y < g; ) C.push(/* @__PURE__ */ new Date(+y)), n(y, 1);
          return C;
        }
        function f(m, g, v) {
          try {
            rn = tr;
            var y = new tr();
            return y._ = m, d(y, g, v);
          } finally {
            rn = Date;
          }
        }
        t.floor = t, t.round = i, t.ceil = a, t.offset = l, t.range = d;
        var p = t.utc = ui(t);
        return p.floor = p, p.round = ui(i), p.ceil = ui(a), p.offset = ui(l), p.range = f, t;
      }
      function ui(t) {
        return function(n, o) {
          try {
            rn = tr;
            var i = new tr();
            return i._ = n, t(i, o)._;
          } finally {
            rn = Date;
          }
        };
      }
      Pt.year = Cr(function(t) {
        return t = Pt.day(t), t.setMonth(0, 1), t;
      }, function(t, n) {
        t.setFullYear(t.getFullYear() + n);
      }, function(t) {
        return t.getFullYear();
      }), Pt.years = Pt.year.range, Pt.years.utc = Pt.year.utc.range, Pt.day = Cr(function(t) {
        var n = new rn(2e3, 0);
        return n.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), n;
      }, function(t, n) {
        t.setDate(t.getDate() + n);
      }, function(t) {
        return t.getDate() - 1;
      }), Pt.days = Pt.day.range, Pt.days.utc = Pt.day.utc.range, Pt.dayOfYear = function(t) {
        var n = Pt.year(t);
        return Math.floor((t - n - (t.getTimezoneOffset() - n.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, n) {
        n = 7 - n;
        var o = Pt[t] = Cr(function(i) {
          return (i = Pt.day(i)).setDate(i.getDate() - (i.getDay() + n) % 7), i;
        }, function(i, a) {
          i.setDate(i.getDate() + Math.floor(a) * 7);
        }, function(i) {
          var a = Pt.year(i).getDay();
          return Math.floor((Pt.dayOfYear(i) + (a + n) % 7) / 7) - (a !== n);
        });
        Pt[t + "s"] = o.range, Pt[t + "s"].utc = o.utc.range, Pt[t + "OfYear"] = function(i) {
          var a = Pt.year(i).getDay();
          return Math.floor((Pt.dayOfYear(i) + (a + n) % 7) / 7);
        };
      }), Pt.week = Pt.sunday, Pt.weeks = Pt.sunday.range, Pt.weeks.utc = Pt.sunday.utc.range, Pt.weekOfYear = Pt.sundayOfYear;
      function Qp(t) {
        var n = t.dateTime, o = t.date, i = t.time, a = t.periods, l = t.days, d = t.shortDays, f = t.months, p = t.shortMonths;
        function m(Z) {
          var ut = Z.length;
          function bt(tt) {
            for (var ht = [], Nt = -1, zt = 0, Wt, oe, he; ++Nt < ut; )
              Z.charCodeAt(Nt) === 37 && (ht.push(Z.slice(zt, Nt)), (oe = Kl[Wt = Z.charAt(++Nt)]) != null && (Wt = Z.charAt(++Nt)), (he = N[Wt]) && (Wt = he(tt, oe ?? (Wt === "e" ? " " : "0"))), ht.push(Wt), zt = Nt + 1);
            return ht.push(Z.slice(zt, Nt)), ht.join("");
          }
          return bt.parse = function(tt) {
            var ht = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, Nt = g(ht, Z, tt, 0);
            if (Nt != tt.length) return null;
            "p" in ht && (ht.H = ht.H % 12 + ht.p * 12);
            var zt = ht.Z != null && rn !== tr, Wt = new (zt ? tr : rn)();
            return "j" in ht ? Wt.setFullYear(ht.y, 0, ht.j) : "W" in ht || "U" in ht ? ("w" in ht || (ht.w = "W" in ht ? 1 : 0), Wt.setFullYear(ht.y, 0, 1), Wt.setFullYear(ht.y, 0, "W" in ht ? (ht.w + 6) % 7 + ht.W * 7 - (Wt.getDay() + 5) % 7 : ht.w + ht.U * 7 - (Wt.getDay() + 6) % 7)) : Wt.setFullYear(ht.y, ht.m, ht.d), Wt.setHours(ht.H + (ht.Z / 100 | 0), ht.M + ht.Z % 100, ht.S, ht.L), zt ? Wt._ : Wt;
          }, bt.toString = function() {
            return Z;
          }, bt;
        }
        function g(Z, ut, bt, tt) {
          for (var ht, Nt, zt, Wt = 0, oe = ut.length, he = bt.length; Wt < oe; ) {
            if (tt >= he) return -1;
            if (ht = ut.charCodeAt(Wt++), ht === 37) {
              if (zt = ut.charAt(Wt++), Nt = X[zt in Kl ? ut.charAt(Wt++) : zt], !Nt || (tt = Nt(Z, bt, tt)) < 0) return -1;
            } else if (ht != bt.charCodeAt(tt++))
              return -1;
          }
          return tt;
        }
        m.utc = function(Z) {
          var ut = m(Z);
          function bt(tt) {
            try {
              rn = tr;
              var ht = new rn();
              return ht._ = tt, ut(ht);
            } finally {
              rn = Date;
            }
          }
          return bt.parse = function(tt) {
            try {
              rn = tr;
              var ht = ut.parse(tt);
              return ht && ht._;
            } finally {
              rn = Date;
            }
          }, bt.toString = ut.toString, bt;
        }, m.multi = m.utc.multi = ph;
        var v = e.map(), y = fi(l), C = di(l), O = fi(d), E = di(d), k = fi(f), M = di(f), I = fi(p), T = di(p);
        a.forEach(function(Z, ut) {
          v.set(Z.toLowerCase(), ut);
        });
        var N = {
          a: function(Z) {
            return d[Z.getDay()];
          },
          A: function(Z) {
            return l[Z.getDay()];
          },
          b: function(Z) {
            return p[Z.getMonth()];
          },
          B: function(Z) {
            return f[Z.getMonth()];
          },
          c: m(n),
          d: function(Z, ut) {
            return hn(Z.getDate(), ut, 2);
          },
          e: function(Z, ut) {
            return hn(Z.getDate(), ut, 2);
          },
          H: function(Z, ut) {
            return hn(Z.getHours(), ut, 2);
          },
          I: function(Z, ut) {
            return hn(Z.getHours() % 12 || 12, ut, 2);
          },
          j: function(Z, ut) {
            return hn(1 + Pt.dayOfYear(Z), ut, 3);
          },
          L: function(Z, ut) {
            return hn(Z.getMilliseconds(), ut, 3);
          },
          m: function(Z, ut) {
            return hn(Z.getMonth() + 1, ut, 2);
          },
          M: function(Z, ut) {
            return hn(Z.getMinutes(), ut, 2);
          },
          p: function(Z) {
            return a[+(Z.getHours() >= 12)];
          },
          S: function(Z, ut) {
            return hn(Z.getSeconds(), ut, 2);
          },
          U: function(Z, ut) {
            return hn(Pt.sundayOfYear(Z), ut, 2);
          },
          w: function(Z) {
            return Z.getDay();
          },
          W: function(Z, ut) {
            return hn(Pt.mondayOfYear(Z), ut, 2);
          },
          x: m(o),
          X: m(i),
          y: function(Z, ut) {
            return hn(Z.getFullYear() % 100, ut, 2);
          },
          Y: function(Z, ut) {
            return hn(Z.getFullYear() % 1e4, ut, 4);
          },
          Z: fh,
          "%": function() {
            return "%";
          }
        }, X = {
          a: Y,
          A: V,
          b: j,
          B: at,
          c: dt,
          d: Gl,
          e: Gl,
          H: Jl,
          I: Jl,
          j: ah,
          L: uh,
          m: sh,
          M: lh,
          p: kt,
          S: ch,
          U: th,
          w: Zp,
          W: eh,
          x: Mt,
          X: yt,
          y: rh,
          Y: nh,
          Z: oh,
          "%": dh
        };
        function Y(Z, ut, bt) {
          O.lastIndex = 0;
          var tt = O.exec(ut.slice(bt));
          return tt ? (Z.w = E.get(tt[0].toLowerCase()), bt + tt[0].length) : -1;
        }
        function V(Z, ut, bt) {
          y.lastIndex = 0;
          var tt = y.exec(ut.slice(bt));
          return tt ? (Z.w = C.get(tt[0].toLowerCase()), bt + tt[0].length) : -1;
        }
        function j(Z, ut, bt) {
          I.lastIndex = 0;
          var tt = I.exec(ut.slice(bt));
          return tt ? (Z.m = T.get(tt[0].toLowerCase()), bt + tt[0].length) : -1;
        }
        function at(Z, ut, bt) {
          k.lastIndex = 0;
          var tt = k.exec(ut.slice(bt));
          return tt ? (Z.m = M.get(tt[0].toLowerCase()), bt + tt[0].length) : -1;
        }
        function dt(Z, ut, bt) {
          return g(Z, N.c.toString(), ut, bt);
        }
        function Mt(Z, ut, bt) {
          return g(Z, N.x.toString(), ut, bt);
        }
        function yt(Z, ut, bt) {
          return g(Z, N.X.toString(), ut, bt);
        }
        function kt(Z, ut, bt) {
          var tt = v.get(ut.slice(bt, bt += 2).toLowerCase());
          return tt == null ? -1 : (Z.p = tt, bt);
        }
        return m;
      }
      var Kl = {
        "-": "",
        _: " ",
        0: "0"
      }, Me = /^\s*\d+/, Xl = /^%/;
      function hn(t, n, o) {
        var i = t < 0 ? "-" : "", a = (i ? -t : t) + "", l = a.length;
        return i + (l < o ? new Array(o - l + 1).join(n) + a : a);
      }
      function fi(t) {
        return new RegExp("^(?:" + t.map(e.requote).join("|") + ")", "i");
      }
      function di(t) {
        for (var n = new ot(), o = -1, i = t.length; ++o < i; ) n.set(t[o].toLowerCase(), o);
        return n;
      }
      function Zp(t, n, o) {
        Me.lastIndex = 0;
        var i = Me.exec(n.slice(o, o + 1));
        return i ? (t.w = +i[0], o + i[0].length) : -1;
      }
      function th(t, n, o) {
        Me.lastIndex = 0;
        var i = Me.exec(n.slice(o));
        return i ? (t.U = +i[0], o + i[0].length) : -1;
      }
      function eh(t, n, o) {
        Me.lastIndex = 0;
        var i = Me.exec(n.slice(o));
        return i ? (t.W = +i[0], o + i[0].length) : -1;
      }
      function nh(t, n, o) {
        Me.lastIndex = 0;
        var i = Me.exec(n.slice(o, o + 4));
        return i ? (t.y = +i[0], o + i[0].length) : -1;
      }
      function rh(t, n, o) {
        Me.lastIndex = 0;
        var i = Me.exec(n.slice(o, o + 2));
        return i ? (t.y = ih(+i[0]), o + i[0].length) : -1;
      }
      function oh(t, n, o) {
        return /^[+-]\d{4}$/.test(n = n.slice(o, o + 5)) ? (t.Z = -n, o + 5) : -1;
      }
      function ih(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function sh(t, n, o) {
        Me.lastIndex = 0;
        var i = Me.exec(n.slice(o, o + 2));
        return i ? (t.m = i[0] - 1, o + i[0].length) : -1;
      }
      function Gl(t, n, o) {
        Me.lastIndex = 0;
        var i = Me.exec(n.slice(o, o + 2));
        return i ? (t.d = +i[0], o + i[0].length) : -1;
      }
      function ah(t, n, o) {
        Me.lastIndex = 0;
        var i = Me.exec(n.slice(o, o + 3));
        return i ? (t.j = +i[0], o + i[0].length) : -1;
      }
      function Jl(t, n, o) {
        Me.lastIndex = 0;
        var i = Me.exec(n.slice(o, o + 2));
        return i ? (t.H = +i[0], o + i[0].length) : -1;
      }
      function lh(t, n, o) {
        Me.lastIndex = 0;
        var i = Me.exec(n.slice(o, o + 2));
        return i ? (t.M = +i[0], o + i[0].length) : -1;
      }
      function ch(t, n, o) {
        Me.lastIndex = 0;
        var i = Me.exec(n.slice(o, o + 2));
        return i ? (t.S = +i[0], o + i[0].length) : -1;
      }
      function uh(t, n, o) {
        Me.lastIndex = 0;
        var i = Me.exec(n.slice(o, o + 3));
        return i ? (t.L = +i[0], o + i[0].length) : -1;
      }
      function fh(t) {
        var n = t.getTimezoneOffset(), o = n > 0 ? "-" : "+", i = L(n) / 60 | 0, a = L(n) % 60;
        return o + hn(i, "0", 2) + hn(a, "0", 2);
      }
      function dh(t, n, o) {
        Xl.lastIndex = 0;
        var i = Xl.exec(n.slice(o, o + 1));
        return i ? o + i[0].length : -1;
      }
      function ph(t) {
        for (var n = t.length, o = -1; ++o < n; ) t[o][0] = this(t[o][0]);
        return function(i) {
          for (var a = 0, l = t[a]; !l[1](i); ) l = t[++a];
          return l[0](i);
        };
      }
      e.locale = function(t) {
        return {
          numberFormat: Xp(t),
          timeFormat: Qp(t)
        };
      };
      var Ql = e.locale({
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
      e.format = Ql.numberFormat, e.geo = {};
      function zs() {
      }
      zs.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          Zl(t, this.t, pi), Zl(pi.s, this.s, this), this.s ? this.t += pi.t : this.s = pi.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var pi = new zs();
      function Zl(t, n, o) {
        var i = o.s = t + n, a = i - t, l = i - a;
        o.t = t - l + (n - a);
      }
      e.geo.stream = function(t, n) {
        t && tc.hasOwnProperty(t.type) ? tc[t.type](t, n) : hi(t, n);
      };
      function hi(t, n) {
        t && ec.hasOwnProperty(t.type) && ec[t.type](t, n);
      }
      var tc = {
        Feature: function(t, n) {
          hi(t.geometry, n);
        },
        FeatureCollection: function(t, n) {
          for (var o = t.features, i = -1, a = o.length; ++i < a; ) hi(o[i].geometry, n);
        }
      }, ec = {
        Sphere: function(t, n) {
          n.sphere();
        },
        Point: function(t, n) {
          t = t.coordinates, n.point(t[0], t[1], t[2]);
        },
        MultiPoint: function(t, n) {
          for (var o = t.coordinates, i = -1, a = o.length; ++i < a; ) t = o[i], n.point(t[0], t[1], t[2]);
        },
        LineString: function(t, n) {
          Bs(t.coordinates, n, 0);
        },
        MultiLineString: function(t, n) {
          for (var o = t.coordinates, i = -1, a = o.length; ++i < a; ) Bs(o[i], n, 0);
        },
        Polygon: function(t, n) {
          nc(t.coordinates, n);
        },
        MultiPolygon: function(t, n) {
          for (var o = t.coordinates, i = -1, a = o.length; ++i < a; ) nc(o[i], n);
        },
        GeometryCollection: function(t, n) {
          for (var o = t.geometries, i = -1, a = o.length; ++i < a; ) hi(o[i], n);
        }
      };
      function Bs(t, n, o) {
        var i = -1, a = t.length - o, l;
        for (n.lineStart(); ++i < a; ) l = t[i], n.point(l[0], l[1], l[2]);
        n.lineEnd();
      }
      function nc(t, n) {
        var o = -1, i = t.length;
        for (n.polygonStart(); ++o < i; ) Bs(t[o], n, 1);
        n.polygonEnd();
      }
      e.geo.area = function(t) {
        return mi = 0, e.geo.stream(t, An), mi;
      };
      var mi, Mr = new zs(), An = {
        sphere: function() {
          mi += 4 * qt;
        },
        point: Jt,
        lineStart: Jt,
        lineEnd: Jt,
        polygonStart: function() {
          Mr.reset(), An.lineStart = hh;
        },
        polygonEnd: function() {
          var t = 2 * Mr;
          mi += t < 0 ? 4 * qt + t : t, An.lineStart = An.lineEnd = An.point = Jt;
        }
      };
      function hh() {
        var t, n, o, i, a;
        An.point = function(d, f) {
          An.point = l, o = (t = d) * F, i = Math.cos(f = (n = f) * F / 2 + qt / 4), a = Math.sin(f);
        };
        function l(d, f) {
          d *= F, f = f * F / 2 + qt / 4;
          var p = d - o, m = p >= 0 ? 1 : -1, g = m * p, v = Math.cos(f), y = Math.sin(f), C = a * y, O = i * v + C * Math.cos(g), E = C * m * Math.sin(g);
          Mr.add(Math.atan2(E, O)), o = d, i = v, a = y;
        }
        An.lineEnd = function() {
          l(t, n);
        };
      }
      function Ar(t) {
        var n = t[0], o = t[1], i = Math.cos(o);
        return [i * Math.cos(n), i * Math.sin(n), Math.sin(o)];
      }
      function gi(t, n) {
        return t[0] * n[0] + t[1] * n[1] + t[2] * n[2];
      }
      function Zr(t, n) {
        return [t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]];
      }
      function js(t, n) {
        t[0] += n[0], t[1] += n[1], t[2] += n[2];
      }
      function bi(t, n) {
        return [t[0] * n, t[1] * n, t[2] * n];
      }
      function _i(t) {
        var n = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= n, t[1] /= n, t[2] /= n;
      }
      function vi(t) {
        return [Math.atan2(t[1], t[0]), se(t[2])];
      }
      function yi(t, n) {
        return L(t[0] - n[0]) < At && L(t[1] - n[1]) < At;
      }
      e.geo.bounds = /* @__PURE__ */ (function() {
        var t, n, o, i, a, l, d, f, p, m, g, v = {
          point: y,
          lineStart: O,
          lineEnd: E,
          polygonStart: function() {
            v.point = k, v.lineStart = M, v.lineEnd = I, p = 0, An.polygonStart();
          },
          polygonEnd: function() {
            An.polygonEnd(), v.point = y, v.lineStart = O, v.lineEnd = E, Mr < 0 ? (t = -(o = 180), n = -(i = 90)) : p > At ? i = 90 : p < -At && (n = -90), g[0] = t, g[1] = o;
          }
        };
        function y(Y, V) {
          m.push(g = [t = Y, o = Y]), V < n && (n = V), V > i && (i = V);
        }
        function C(Y, V) {
          var j = Ar([Y * F, V * F]);
          if (f) {
            var at = Zr(f, j), dt = [at[1], -at[0], 0], Mt = Zr(dt, at);
            _i(Mt), Mt = vi(Mt);
            var yt = Y - a, kt = yt > 0 ? 1 : -1, Z = Mt[0] * St * kt, ut = L(yt) > 180;
            if (ut ^ (kt * a < Z && Z < kt * Y)) {
              var bt = Mt[1] * St;
              bt > i && (i = bt);
            } else if (Z = (Z + 360) % 360 - 180, ut ^ (kt * a < Z && Z < kt * Y)) {
              var bt = -Mt[1] * St;
              bt < n && (n = bt);
            } else
              V < n && (n = V), V > i && (i = V);
            ut ? Y < a ? T(t, Y) > T(t, o) && (o = Y) : T(Y, o) > T(t, o) && (t = Y) : o >= t ? (Y < t && (t = Y), Y > o && (o = Y)) : Y > a ? T(t, Y) > T(t, o) && (o = Y) : T(Y, o) > T(t, o) && (t = Y);
          } else
            y(Y, V);
          f = j, a = Y;
        }
        function O() {
          v.point = C;
        }
        function E() {
          g[0] = t, g[1] = o, v.point = y, f = null;
        }
        function k(Y, V) {
          if (f) {
            var j = Y - a;
            p += L(j) > 180 ? j + (j > 0 ? 360 : -360) : j;
          } else l = Y, d = V;
          An.point(Y, V), C(Y, V);
        }
        function M() {
          An.lineStart();
        }
        function I() {
          k(l, d), An.lineEnd(), L(p) > At && (t = -(o = 180)), g[0] = t, g[1] = o, f = null;
        }
        function T(Y, V) {
          return (V -= Y) < 0 ? V + 360 : V;
        }
        function N(Y, V) {
          return Y[0] - V[0];
        }
        function X(Y, V) {
          return V[0] <= V[1] ? V[0] <= Y && Y <= V[1] : Y < V[0] || V[1] < Y;
        }
        return function(Y) {
          i = o = -(t = n = 1 / 0), m = [], e.geo.stream(Y, v);
          var V = m.length;
          if (V) {
            m.sort(N);
            for (var j = 1, at = m[0], dt, Mt = [at]; j < V; ++j)
              dt = m[j], X(dt[0], at) || X(dt[1], at) ? (T(at[0], dt[1]) > T(at[0], at[1]) && (at[1] = dt[1]), T(dt[0], at[1]) > T(at[0], at[1]) && (at[0] = dt[0])) : Mt.push(at = dt);
            for (var yt = -1 / 0, kt, V = Mt.length - 1, j = 0, at = Mt[V], dt; j <= V; at = dt, ++j)
              dt = Mt[j], (kt = T(at[1], dt[0])) > yt && (yt = kt, t = dt[0], o = at[1]);
          }
          return m = g = null, t === 1 / 0 || n === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, n], [o, i]];
        };
      })(), e.geo.centroid = function(t) {
        ko = wi = Tr = Rr = nr = ur = fr = Kn = to = eo = dr = 0, e.geo.stream(t, zn);
        var n = to, o = eo, i = dr, a = n * n + o * o + i * i;
        return a < Er && (n = ur, o = fr, i = Kn, wi < At && (n = Tr, o = Rr, i = nr), a = n * n + o * o + i * i, a < Er) ? [NaN, NaN] : [Math.atan2(o, n) * St, se(i / Math.sqrt(a)) * St];
      };
      var ko, wi, Tr, Rr, nr, ur, fr, Kn, to, eo, dr, zn = {
        sphere: Jt,
        point: qs,
        lineStart: rc,
        lineEnd: oc,
        polygonStart: function() {
          zn.lineStart = mh;
        },
        polygonEnd: function() {
          zn.lineStart = rc;
        }
      };
      function qs(t, n) {
        t *= F;
        var o = Math.cos(n *= F);
        xo(o * Math.cos(t), o * Math.sin(t), Math.sin(n));
      }
      function xo(t, n, o) {
        ++ko, Tr += (t - Tr) / ko, Rr += (n - Rr) / ko, nr += (o - nr) / ko;
      }
      function rc() {
        var t, n, o;
        zn.point = function(a, l) {
          a *= F;
          var d = Math.cos(l *= F);
          t = d * Math.cos(a), n = d * Math.sin(a), o = Math.sin(l), zn.point = i, xo(t, n, o);
        };
        function i(a, l) {
          a *= F;
          var d = Math.cos(l *= F), f = d * Math.cos(a), p = d * Math.sin(a), m = Math.sin(l), g = Math.atan2(Math.sqrt((g = n * m - o * p) * g + (g = o * f - t * m) * g + (g = t * p - n * f) * g), t * f + n * p + o * m);
          wi += g, ur += g * (t + (t = f)), fr += g * (n + (n = p)), Kn += g * (o + (o = m)), xo(t, n, o);
        }
      }
      function oc() {
        zn.point = qs;
      }
      function mh() {
        var t, n, o, i, a;
        zn.point = function(d, f) {
          t = d, n = f, zn.point = l, d *= F;
          var p = Math.cos(f *= F);
          o = p * Math.cos(d), i = p * Math.sin(d), a = Math.sin(f), xo(o, i, a);
        }, zn.lineEnd = function() {
          l(t, n), zn.lineEnd = oc, zn.point = qs;
        };
        function l(d, f) {
          d *= F;
          var p = Math.cos(f *= F), m = p * Math.cos(d), g = p * Math.sin(d), v = Math.sin(f), y = i * v - a * g, C = a * m - o * v, O = o * g - i * m, E = Math.sqrt(y * y + C * C + O * O), k = o * m + i * g + a * v, M = E && -ae(k) / E, I = Math.atan2(E, k);
          to += M * y, eo += M * C, dr += M * O, wi += I, ur += I * (o + (o = m)), fr += I * (i + (i = g)), Kn += I * (a + (a = v)), xo(o, i, a);
        }
      }
      function ic(t, n) {
        function o(i, a) {
          return i = t(i, a), n(i[0], i[1]);
        }
        return t.invert && n.invert && (o.invert = function(i, a) {
          return i = n.invert(i, a), i && t.invert(i[0], i[1]);
        }), o;
      }
      function Co() {
        return !0;
      }
      function sc(t, n, o, i, a) {
        var l = [], d = [];
        if (t.forEach(function(E) {
          if (!((k = E.length - 1) <= 0)) {
            var k, M = E[0], I = E[k];
            if (yi(M, I)) {
              a.lineStart();
              for (var T = 0; T < k; ++T) a.point((M = E[T])[0], M[1]);
              a.lineEnd();
              return;
            }
            var N = new Ei(M, E, null, !0), X = new Ei(M, null, N, !1);
            N.o = X, l.push(N), d.push(X), N = new Ei(I, E, null, !1), X = new Ei(I, null, N, !0), N.o = X, l.push(N), d.push(X);
          }
        }), d.sort(n), ac(l), ac(d), !!l.length) {
          for (var f = 0, p = o, m = d.length; f < m; ++f)
            d[f].e = p = !p;
          for (var g = l[0], v, y; ; ) {
            for (var C = g, O = !0; C.v; ) if ((C = C.n) === g) return;
            v = C.z, a.lineStart();
            do {
              if (C.v = C.o.v = !0, C.e) {
                if (O)
                  for (var f = 0, m = v.length; f < m; ++f) a.point((y = v[f])[0], y[1]);
                else
                  i(C.x, C.n.x, 1, a);
                C = C.n;
              } else {
                if (O) {
                  v = C.p.z;
                  for (var f = v.length - 1; f >= 0; --f) a.point((y = v[f])[0], y[1]);
                } else
                  i(C.x, C.p.x, -1, a);
                C = C.p;
              }
              C = C.o, v = C.z, O = !O;
            } while (!C.v);
            a.lineEnd();
          }
        }
      }
      function ac(t) {
        if (n = t.length) {
          for (var n, o = 0, i = t[0], a; ++o < n; )
            i.n = a = t[o], a.p = i, i = a;
          i.n = a = t[0], a.p = i;
        }
      }
      function Ei(t, n, o, i) {
        this.x = t, this.z = n, this.o = o, this.e = i, this.v = !1, this.n = this.p = null;
      }
      function lc(t, n, o, i) {
        return function(a, l) {
          var d = n(l), f = a.invert(i[0], i[1]), p = {
            point: m,
            lineStart: v,
            lineEnd: y,
            polygonStart: function() {
              p.point = T, p.lineStart = N, p.lineEnd = X, C = [], M = [];
            },
            polygonEnd: function() {
              p.point = m, p.lineStart = v, p.lineEnd = y, C = e.merge(C);
              var Y = wh(f, M);
              C.length ? (k || (l.polygonStart(), k = !0), sc(C, bh, Y, o, l)) : Y && (k || (l.polygonStart(), k = !0), l.lineStart(), o(null, null, 1, l), l.lineEnd()), k && (l.polygonEnd(), k = !1), C = M = null;
            },
            sphere: function() {
              l.polygonStart(), l.lineStart(), o(null, null, 1, l), l.lineEnd(), l.polygonEnd();
            }
          };
          function m(Y, V) {
            var j = a(Y, V);
            t(Y = j[0], V = j[1]) && l.point(Y, V);
          }
          function g(Y, V) {
            var j = a(Y, V);
            d.point(j[0], j[1]);
          }
          function v() {
            p.point = g, d.lineStart();
          }
          function y() {
            p.point = m, d.lineEnd();
          }
          var C, O = cc(), E = n(O), k = !1, M, I;
          function T(Y, V) {
            I.push([Y, V]);
            var j = a(Y, V);
            E.point(j[0], j[1]);
          }
          function N() {
            E.lineStart(), I = [];
          }
          function X() {
            T(I[0][0], I[0][1]), E.lineEnd();
            var Y = E.clean(), V = O.buffer(), j, at = V.length;
            if (I.pop(), M.push(I), I = null, !!at) {
              if (Y & 1) {
                j = V[0];
                var at = j.length - 1, dt = -1, Mt;
                if (at > 0) {
                  for (k || (l.polygonStart(), k = !0), l.lineStart(); ++dt < at; ) l.point((Mt = j[dt])[0], Mt[1]);
                  l.lineEnd();
                }
                return;
              }
              at > 1 && Y & 2 && V.push(V.pop().concat(V.shift())), C.push(V.filter(gh));
            }
          }
          return p;
        };
      }
      function gh(t) {
        return t.length > 1;
      }
      function cc() {
        var t = [], n;
        return {
          lineStart: function() {
            t.push(n = []);
          },
          point: function(o, i) {
            n.push([o, i]);
          },
          lineEnd: Jt,
          buffer: function() {
            var o = t;
            return t = [], n = null, o;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function bh(t, n) {
        return ((t = t.x)[0] < 0 ? t[1] - J - At : J - t[1]) - ((n = n.x)[0] < 0 ? n[1] - J - At : J - n[1]);
      }
      var uc = lc(Co, _h, yh, [-qt, -qt / 2]);
      function _h(t) {
        var n = NaN, o = NaN, i = NaN, a;
        return {
          lineStart: function() {
            t.lineStart(), a = 1;
          },
          point: function(l, d) {
            var f = l > 0 ? qt : -qt, p = L(l - n);
            L(p - qt) < At ? (t.point(n, o = (o + d) / 2 > 0 ? J : -J), t.point(i, o), t.lineEnd(), t.lineStart(), t.point(f, o), t.point(l, o), a = 0) : i !== f && p >= qt && (L(n - i) < At && (n -= i * At), L(l - f) < At && (l -= f * At), o = vh(n, o, l, d), t.point(i, o), t.lineEnd(), t.lineStart(), t.point(f, o), a = 0), t.point(n = l, o = d), i = f;
          },
          lineEnd: function() {
            t.lineEnd(), n = o = NaN;
          },
          clean: function() {
            return 2 - a;
          }
        };
      }
      function vh(t, n, o, i) {
        var a, l, d = Math.sin(t - o);
        return L(d) > At ? Math.atan((Math.sin(n) * (l = Math.cos(i)) * Math.sin(o) - Math.sin(i) * (a = Math.cos(n)) * Math.sin(t)) / (a * l * d)) : (n + i) / 2;
      }
      function yh(t, n, o, i) {
        var a;
        if (t == null)
          a = o * J, i.point(-qt, a), i.point(0, a), i.point(qt, a), i.point(qt, 0), i.point(qt, -a), i.point(0, -a), i.point(-qt, -a), i.point(-qt, 0), i.point(-qt, a);
        else if (L(t[0] - n[0]) > At) {
          var l = t[0] < n[0] ? qt : -qt;
          a = o * l / 2, i.point(-l, a), i.point(0, a), i.point(l, a);
        } else
          i.point(n[0], n[1]);
      }
      function wh(t, n) {
        var o = t[0], i = t[1], a = [Math.sin(o), -Math.cos(o), 0], l = 0, d = 0;
        Mr.reset();
        for (var f = 0, p = n.length; f < p; ++f) {
          var m = n[f], g = m.length;
          if (g)
            for (var v = m[0], y = v[0], C = v[1] / 2 + qt / 4, O = Math.sin(C), E = Math.cos(C), k = 1; ; ) {
              k === g && (k = 0), t = m[k];
              var M = t[0], I = t[1] / 2 + qt / 4, T = Math.sin(I), N = Math.cos(I), X = M - y, Y = X >= 0 ? 1 : -1, V = Y * X, j = V > qt, at = O * T;
              if (Mr.add(Math.atan2(at * Y * Math.sin(V), E * N + at * Math.cos(V))), l += j ? X + Y * H : X, j ^ y >= o ^ M >= o) {
                var dt = Zr(Ar(v), Ar(t));
                _i(dt);
                var Mt = Zr(a, dt);
                _i(Mt);
                var yt = (j ^ X >= 0 ? -1 : 1) * se(Mt[2]);
                (i > yt || i === yt && (dt[0] || dt[1])) && (d += j ^ X >= 0 ? 1 : -1);
              }
              if (!k++) break;
              y = M, O = T, E = N, v = t;
            }
        }
        return (l < -At || l < At && Mr < -At) ^ d & 1;
      }
      function Eh(t) {
        var n = Math.cos(t), o = n > 0, i = L(n) > At, a = Xs(t, 6 * F);
        return lc(l, d, a, o ? [0, -t] : [-qt, t - qt]);
        function l(m, g) {
          return Math.cos(m) * Math.cos(g) > n;
        }
        function d(m) {
          var g, v, y, C, O;
          return {
            lineStart: function() {
              C = y = !1, O = 1;
            },
            point: function(E, k) {
              var M = [E, k], I, T = l(E, k), N = o ? T ? 0 : p(E, k) : T ? p(E + (E < 0 ? qt : -qt), k) : 0;
              if (!g && (C = y = T) && m.lineStart(), T !== y && (I = f(g, M), (yi(g, I) || yi(M, I)) && (M[0] += At, M[1] += At, T = l(M[0], M[1]))), T !== y)
                O = 0, T ? (m.lineStart(), I = f(M, g), m.point(I[0], I[1])) : (I = f(g, M), m.point(I[0], I[1]), m.lineEnd()), g = I;
              else if (i && g && o ^ T) {
                var X;
                !(N & v) && (X = f(M, g, !0)) && (O = 0, o ? (m.lineStart(), m.point(X[0][0], X[0][1]), m.point(X[1][0], X[1][1]), m.lineEnd()) : (m.point(X[1][0], X[1][1]), m.lineEnd(), m.lineStart(), m.point(X[0][0], X[0][1])));
              }
              T && (!g || !yi(g, M)) && m.point(M[0], M[1]), g = M, y = T, v = N;
            },
            lineEnd: function() {
              y && m.lineEnd(), g = null;
            },
            clean: function() {
              return O | (C && y) << 1;
            }
          };
        }
        function f(m, g, v) {
          var y = Ar(m), C = Ar(g), O = [1, 0, 0], E = Zr(y, C), k = gi(E, E), M = E[0], I = k - M * M;
          if (!I) return !v && m;
          var T = n * k / I, N = -n * M / I, X = Zr(O, E), Y = bi(O, T), V = bi(E, N);
          js(Y, V);
          var j = X, at = gi(Y, j), dt = gi(j, j), Mt = at * at - dt * (gi(Y, Y) - 1);
          if (!(Mt < 0)) {
            var yt = Math.sqrt(Mt), kt = bi(j, (-at - yt) / dt);
            if (js(kt, Y), kt = vi(kt), !v) return kt;
            var Z = m[0], ut = g[0], bt = m[1], tt = g[1], ht;
            ut < Z && (ht = Z, Z = ut, ut = ht);
            var Nt = ut - Z, zt = L(Nt - qt) < At, Wt = zt || Nt < At;
            if (!zt && tt < bt && (ht = bt, bt = tt, tt = ht), Wt ? zt ? bt + tt > 0 ^ kt[1] < (L(kt[0] - Z) < At ? bt : tt) : bt <= kt[1] && kt[1] <= tt : Nt > qt ^ (Z <= kt[0] && kt[0] <= ut)) {
              var oe = bi(j, (-at + yt) / dt);
              return js(oe, Y), [kt, vi(oe)];
            }
          }
        }
        function p(m, g) {
          var v = o ? t : qt - t, y = 0;
          return m < -v ? y |= 1 : m > v && (y |= 2), g < -v ? y |= 4 : g > v && (y |= 8), y;
        }
      }
      function fc(t, n, o, i) {
        return function(a) {
          var l = a.a, d = a.b, f = l.x, p = l.y, m = d.x, g = d.y, v = 0, y = 1, C = m - f, O = g - p, E;
          if (E = t - f, !(!C && E > 0)) {
            if (E /= C, C < 0) {
              if (E < v) return;
              E < y && (y = E);
            } else if (C > 0) {
              if (E > y) return;
              E > v && (v = E);
            }
            if (E = o - f, !(!C && E < 0)) {
              if (E /= C, C < 0) {
                if (E > y) return;
                E > v && (v = E);
              } else if (C > 0) {
                if (E < v) return;
                E < y && (y = E);
              }
              if (E = n - p, !(!O && E > 0)) {
                if (E /= O, O < 0) {
                  if (E < v) return;
                  E < y && (y = E);
                } else if (O > 0) {
                  if (E > y) return;
                  E > v && (v = E);
                }
                if (E = i - p, !(!O && E < 0)) {
                  if (E /= O, O < 0) {
                    if (E > y) return;
                    E > v && (v = E);
                  } else if (O > 0) {
                    if (E < v) return;
                    E < y && (y = E);
                  }
                  return v > 0 && (a.a = {
                    x: f + v * C,
                    y: p + v * O
                  }), y < 1 && (a.b = {
                    x: f + y * C,
                    y: p + y * O
                  }), a;
                }
              }
            }
          }
        };
      }
      var Si = 1e9;
      e.geo.clipExtent = function() {
        var t, n, o, i, a, l, d = {
          stream: function(f) {
            return a && (a.valid = !1), a = l(f), a.valid = !0, a;
          },
          extent: function(f) {
            return arguments.length ? (l = dc(t = +f[0][0], n = +f[0][1], o = +f[1][0], i = +f[1][1]), a && (a.valid = !1, a = null), d) : [[t, n], [o, i]];
          }
        };
        return d.extent([[0, 0], [960, 500]]);
      };
      function dc(t, n, o, i) {
        return function(f) {
          var p = f, m = cc(), g = fc(t, n, o, i), v, y, C, O = {
            point: I,
            lineStart: Mt,
            lineEnd: yt,
            polygonStart: function() {
              f = m, v = [], y = [], dt = !0;
            },
            polygonEnd: function() {
              f = p, v = e.merge(v);
              var Z = E([t, i]), ut = dt && Z, bt = v.length;
              (ut || bt) && (f.polygonStart(), ut && (f.lineStart(), k(null, null, 1, f), f.lineEnd()), bt && sc(v, l, Z, k, f), f.polygonEnd()), v = y = C = null;
            }
          };
          function E(Z) {
            for (var ut = 0, bt = y.length, tt = Z[1], ht = 0; ht < bt; ++ht)
              for (var Nt = 1, zt = y[ht], Wt = zt.length, oe = zt[0], he; Nt < Wt; ++Nt)
                he = zt[Nt], oe[1] <= tt ? he[1] > tt && Ut(oe, he, Z) > 0 && ++ut : he[1] <= tt && Ut(oe, he, Z) < 0 && --ut, oe = he;
            return ut !== 0;
          }
          function k(Z, ut, bt, tt) {
            var ht = 0, Nt = 0;
            if (Z == null || (ht = a(Z, bt)) !== (Nt = a(ut, bt)) || d(Z, ut) < 0 ^ bt > 0)
              do
                tt.point(ht === 0 || ht === 3 ? t : o, ht > 1 ? i : n);
              while ((ht = (ht + bt + 4) % 4) !== Nt);
            else
              tt.point(ut[0], ut[1]);
          }
          function M(Z, ut) {
            return t <= Z && Z <= o && n <= ut && ut <= i;
          }
          function I(Z, ut) {
            M(Z, ut) && f.point(Z, ut);
          }
          var T, N, X, Y, V, j, at, dt;
          function Mt() {
            O.point = kt, y && y.push(C = []), at = !0, j = !1, Y = V = NaN;
          }
          function yt() {
            v && (kt(T, N), X && j && m.rejoin(), v.push(m.buffer())), O.point = I, j && f.lineEnd();
          }
          function kt(Z, ut) {
            Z = Math.max(-Si, Math.min(Si, Z)), ut = Math.max(-Si, Math.min(Si, ut));
            var bt = M(Z, ut);
            if (y && C.push([Z, ut]), at)
              T = Z, N = ut, X = bt, at = !1, bt && (f.lineStart(), f.point(Z, ut));
            else if (bt && j) f.point(Z, ut);
            else {
              var tt = {
                a: {
                  x: Y,
                  y: V
                },
                b: {
                  x: Z,
                  y: ut
                }
              };
              g(tt) ? (j || (f.lineStart(), f.point(tt.a.x, tt.a.y)), f.point(tt.b.x, tt.b.y), bt || f.lineEnd(), dt = !1) : bt && (f.lineStart(), f.point(Z, ut), dt = !1);
            }
            Y = Z, V = ut, j = bt;
          }
          return O;
        };
        function a(f, p) {
          return L(f[0] - t) < At ? p > 0 ? 0 : 3 : L(f[0] - o) < At ? p > 0 ? 2 : 1 : L(f[1] - n) < At ? p > 0 ? 1 : 0 : p > 0 ? 3 : 2;
        }
        function l(f, p) {
          return d(f.x, p.x);
        }
        function d(f, p) {
          var m = a(f, 1), g = a(p, 1);
          return m !== g ? m - g : m === 0 ? p[1] - f[1] : m === 1 ? f[0] - p[0] : m === 2 ? f[1] - p[1] : p[0] - f[0];
        }
      }
      function Hs(t) {
        var n = 0, o = qt / 3, i = Ys(t), a = i(n, o);
        return a.parallels = function(l) {
          return arguments.length ? i(n = l[0] * qt / 180, o = l[1] * qt / 180) : [n / qt * 180, o / qt * 180];
        }, a;
      }
      function pc(t, n) {
        var o = Math.sin(t), i = (o + Math.sin(n)) / 2, a = 1 + o * (2 * i - o), l = Math.sqrt(a) / i;
        function d(f, p) {
          var m = Math.sqrt(a - 2 * i * Math.sin(p)) / i;
          return [m * Math.sin(f *= i), l - m * Math.cos(f)];
        }
        return d.invert = function(f, p) {
          var m = l - p;
          return [Math.atan2(f, m) / i, se((a - (f * f + m * m) * i * i) / (2 * i))];
        }, d;
      }
      (e.geo.conicEqualArea = function() {
        return Hs(pc);
      }).raw = pc, e.geo.albers = function() {
        return e.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, e.geo.albersUsa = function() {
        var t = e.geo.albers(), n = e.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), o = e.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), i, a = {
          point: function(m, g) {
            i = [m, g];
          }
        }, l, d, f;
        function p(m) {
          var g = m[0], v = m[1];
          return i = null, l(g, v), i || (d(g, v), i) || f(g, v), i;
        }
        return p.invert = function(m) {
          var g = t.scale(), v = t.translate(), y = (m[0] - v[0]) / g, C = (m[1] - v[1]) / g;
          return (C >= 0.12 && C < 0.234 && y >= -0.425 && y < -0.214 ? n : C >= 0.166 && C < 0.234 && y >= -0.214 && y < -0.115 ? o : t).invert(m);
        }, p.stream = function(m) {
          var g = t.stream(m), v = n.stream(m), y = o.stream(m);
          return {
            point: function(C, O) {
              g.point(C, O), v.point(C, O), y.point(C, O);
            },
            sphere: function() {
              g.sphere(), v.sphere(), y.sphere();
            },
            lineStart: function() {
              g.lineStart(), v.lineStart(), y.lineStart();
            },
            lineEnd: function() {
              g.lineEnd(), v.lineEnd(), y.lineEnd();
            },
            polygonStart: function() {
              g.polygonStart(), v.polygonStart(), y.polygonStart();
            },
            polygonEnd: function() {
              g.polygonEnd(), v.polygonEnd(), y.polygonEnd();
            }
          };
        }, p.precision = function(m) {
          return arguments.length ? (t.precision(m), n.precision(m), o.precision(m), p) : t.precision();
        }, p.scale = function(m) {
          return arguments.length ? (t.scale(m), n.scale(m * 0.35), o.scale(m), p.translate(t.translate())) : t.scale();
        }, p.translate = function(m) {
          if (!arguments.length) return t.translate();
          var g = t.scale(), v = +m[0], y = +m[1];
          return l = t.translate(m).clipExtent([[v - 0.455 * g, y - 0.238 * g], [v + 0.455 * g, y + 0.238 * g]]).stream(a).point, d = n.translate([v - 0.307 * g, y + 0.201 * g]).clipExtent([[v - 0.425 * g + At, y + 0.12 * g + At], [v - 0.214 * g - At, y + 0.234 * g - At]]).stream(a).point, f = o.translate([v - 0.205 * g, y + 0.212 * g]).clipExtent([[v - 0.214 * g + At, y + 0.166 * g + At], [v - 0.115 * g - At, y + 0.234 * g - At]]).stream(a).point, p;
        }, p.scale(1070);
      };
      var Vs, Ws, pr = {
        point: Jt,
        lineStart: Jt,
        lineEnd: Jt,
        polygonStart: function() {
          Ws = 0, pr.lineStart = Sh;
        },
        polygonEnd: function() {
          pr.lineStart = pr.lineEnd = pr.point = Jt, Vs += L(Ws / 2);
        }
      };
      function Sh() {
        var t, n, o, i;
        pr.point = function(l, d) {
          pr.point = a, t = o = l, n = i = d;
        };
        function a(l, d) {
          Ws += i * l - o * d, o = l, i = d;
        }
        pr.lineEnd = function() {
          a(t, n);
        };
      }
      var ki, xi, Ci, Mi, kh = {
        point: xh,
        lineStart: Jt,
        lineEnd: Jt,
        polygonStart: Jt,
        polygonEnd: Jt
      };
      function xh(t, n) {
        t < ki && (ki = t), t > Ci && (Ci = t), n < xi && (xi = n), n > Mi && (Mi = n);
      }
      function Ch() {
        var t = hc(4.5), n = [], o = {
          point: i,
          lineStart: function() {
            o.point = a;
          },
          lineEnd: d,
          polygonStart: function() {
            o.lineEnd = f;
          },
          polygonEnd: function() {
            o.lineEnd = d, o.point = i;
          },
          pointRadius: function(p) {
            return t = hc(p), o;
          },
          result: function() {
            if (n.length) {
              var p = n.join("");
              return n = [], p;
            }
          }
        };
        function i(p, m) {
          n.push("M", p, ",", m, t);
        }
        function a(p, m) {
          n.push("M", p, ",", m), o.point = l;
        }
        function l(p, m) {
          n.push("L", p, ",", m);
        }
        function d() {
          o.point = i;
        }
        function f() {
          n.push("Z");
        }
        return o;
      }
      function hc(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var Bn = {
        point: Nr,
        lineStart: mc,
        lineEnd: gc,
        polygonStart: function() {
          Bn.lineStart = Mh;
        },
        polygonEnd: function() {
          Bn.point = Nr, Bn.lineStart = mc, Bn.lineEnd = gc;
        }
      };
      function Nr(t, n) {
        Tr += t, Rr += n, ++nr;
      }
      function mc() {
        var t, n;
        Bn.point = function(i, a) {
          Bn.point = o, Nr(t = i, n = a);
        };
        function o(i, a) {
          var l = i - t, d = a - n, f = Math.sqrt(l * l + d * d);
          ur += f * (t + i) / 2, fr += f * (n + a) / 2, Kn += f, Nr(t = i, n = a);
        }
      }
      function gc() {
        Bn.point = Nr;
      }
      function Mh() {
        var t, n, o, i;
        Bn.point = function(l, d) {
          Bn.point = a, Nr(t = o = l, n = i = d);
        };
        function a(l, d) {
          var f = l - o, p = d - i, m = Math.sqrt(f * f + p * p);
          ur += m * (o + l) / 2, fr += m * (i + d) / 2, Kn += m, m = i * l - o * d, to += m * (o + l), eo += m * (i + d), dr += m * 3, Nr(o = l, i = d);
        }
        Bn.lineEnd = function() {
          a(t, n);
        };
      }
      function Ah(t) {
        var n = 4.5, o = {
          point: i,
          lineStart: function() {
            o.point = a;
          },
          lineEnd: d,
          polygonStart: function() {
            o.lineEnd = f;
          },
          polygonEnd: function() {
            o.lineEnd = d, o.point = i;
          },
          pointRadius: function(p) {
            return n = p, o;
          },
          result: Jt
        };
        function i(p, m) {
          t.moveTo(p + n, m), t.arc(p, m, n, 0, H);
        }
        function a(p, m) {
          t.moveTo(p, m), o.point = l;
        }
        function l(p, m) {
          t.lineTo(p, m);
        }
        function d() {
          o.point = i;
        }
        function f() {
          t.closePath();
        }
        return o;
      }
      function bc(t) {
        var n = 0.5, o = Math.cos(30 * F), i = 16;
        function a(p) {
          return (i ? d : l)(p);
        }
        function l(p) {
          return vc(p, function(m, g) {
            m = t(m, g), p.point(m[0], m[1]);
          });
        }
        function d(p) {
          var m, g, v, y, C, O, E, k, M, I, T, N, X = {
            point: Y,
            lineStart: V,
            lineEnd: at,
            polygonStart: function() {
              p.polygonStart(), X.lineStart = dt;
            },
            polygonEnd: function() {
              p.polygonEnd(), X.lineStart = V;
            }
          };
          function Y(kt, Z) {
            kt = t(kt, Z), p.point(kt[0], kt[1]);
          }
          function V() {
            k = NaN, X.point = j, p.lineStart();
          }
          function j(kt, Z) {
            var ut = Ar([kt, Z]), bt = t(kt, Z);
            f(k, M, E, I, T, N, k = bt[0], M = bt[1], E = kt, I = ut[0], T = ut[1], N = ut[2], i, p), p.point(k, M);
          }
          function at() {
            X.point = Y, p.lineEnd();
          }
          function dt() {
            V(), X.point = Mt, X.lineEnd = yt;
          }
          function Mt(kt, Z) {
            j(m = kt, Z), g = k, v = M, y = I, C = T, O = N, X.point = j;
          }
          function yt() {
            f(k, M, E, I, T, N, g, v, m, y, C, O, i, p), X.lineEnd = at, at();
          }
          return X;
        }
        function f(p, m, g, v, y, C, O, E, k, M, I, T, N, X) {
          var Y = O - p, V = E - m, j = Y * Y + V * V;
          if (j > 4 * n && N--) {
            var at = v + M, dt = y + I, Mt = C + T, yt = Math.sqrt(at * at + dt * dt + Mt * Mt), kt = Math.asin(Mt /= yt), Z = L(L(Mt) - 1) < At || L(g - k) < At ? (g + k) / 2 : Math.atan2(dt, at), ut = t(Z, kt), bt = ut[0], tt = ut[1], ht = bt - p, Nt = tt - m, zt = V * ht - Y * Nt;
            (zt * zt / j > n || L((Y * ht + V * Nt) / j - 0.5) > 0.3 || v * M + y * I + C * T < o) && (f(p, m, g, v, y, C, bt, tt, Z, at /= yt, dt /= yt, Mt, N, X), X.point(bt, tt), f(bt, tt, Z, at, dt, Mt, O, E, k, M, I, T, N, X));
          }
        }
        return a.precision = function(p) {
          return arguments.length ? (i = (n = p * p) > 0 && 16, a) : Math.sqrt(n);
        }, a;
      }
      e.geo.path = function() {
        var t = 4.5, n, o, i, a, l;
        function d(p) {
          return p && (typeof t == "function" && a.pointRadius(+t.apply(this, arguments)), (!l || !l.valid) && (l = i(a)), e.geo.stream(p, l)), a.result();
        }
        d.area = function(p) {
          return Vs = 0, e.geo.stream(p, i(pr)), Vs;
        }, d.centroid = function(p) {
          return Tr = Rr = nr = ur = fr = Kn = to = eo = dr = 0, e.geo.stream(p, i(Bn)), dr ? [to / dr, eo / dr] : Kn ? [ur / Kn, fr / Kn] : nr ? [Tr / nr, Rr / nr] : [NaN, NaN];
        }, d.bounds = function(p) {
          return Ci = Mi = -(ki = xi = 1 / 0), e.geo.stream(p, i(kh)), [[ki, xi], [Ci, Mi]];
        }, d.projection = function(p) {
          return arguments.length ? (i = (n = p) ? p.stream || Th(p) : jt, f()) : n;
        }, d.context = function(p) {
          return arguments.length ? (a = (o = p) == null ? new Ch() : new Ah(p), typeof t != "function" && a.pointRadius(t), f()) : o;
        }, d.pointRadius = function(p) {
          return arguments.length ? (t = typeof p == "function" ? p : (a.pointRadius(+p), +p), d) : t;
        };
        function f() {
          return l = null, d;
        }
        return d.projection(e.geo.albersUsa()).context(null);
      };
      function Th(t) {
        var n = bc(function(o, i) {
          return t([o * St, i * St]);
        });
        return function(o) {
          return yc(n(o));
        };
      }
      e.geo.transform = function(t) {
        return {
          stream: function(n) {
            var o = new _c(n);
            for (var i in t) o[i] = t[i];
            return o;
          }
        };
      };
      function _c(t) {
        this.stream = t;
      }
      _c.prototype = {
        point: function(t, n) {
          this.stream.point(t, n);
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
      function vc(t, n) {
        return {
          point: n,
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
      e.geo.projection = hr, e.geo.projectionMutator = Ys;
      function hr(t) {
        return Ys(function() {
          return t;
        })();
      }
      function Ys(t) {
        var n, o, i, a = bc(function(j, at) {
          return j = n(j, at), [j[0] * l + C, O - j[1] * l];
        }), l = 150, d = 480, f = 250, p = 0, m = 0, g = 0, v = 0, y = 0, C, O, E = uc, k = jt, M = null, I = null, T;
        function N(j) {
          return j = i(j[0] * F, j[1] * F), [j[0] * l + C, O - j[1] * l];
        }
        function X(j) {
          return j = i.invert((j[0] - C) / l, (O - j[1]) / l), j && [j[0] * St, j[1] * St];
        }
        N.stream = function(j) {
          return T && (T.valid = !1), T = yc(E(o, a(k(j)))), T.valid = !0, T;
        }, N.clipAngle = function(j) {
          return arguments.length ? (E = j == null ? (M = j, uc) : Eh((M = +j) * F), V()) : M;
        }, N.clipExtent = function(j) {
          return arguments.length ? (I = j, k = j ? dc(j[0][0], j[0][1], j[1][0], j[1][1]) : jt, V()) : I;
        }, N.scale = function(j) {
          return arguments.length ? (l = +j, Y()) : l;
        }, N.translate = function(j) {
          return arguments.length ? (d = +j[0], f = +j[1], Y()) : [d, f];
        }, N.center = function(j) {
          return arguments.length ? (p = j[0] % 360 * F, m = j[1] % 360 * F, Y()) : [p * St, m * St];
        }, N.rotate = function(j) {
          return arguments.length ? (g = j[0] % 360 * F, v = j[1] % 360 * F, y = j.length > 2 ? j[2] % 360 * F : 0, Y()) : [g * St, v * St, y * St];
        }, e.rebind(N, a, "precision");
        function Y() {
          i = ic(o = Ks(g, v, y), n);
          var j = n(p, m);
          return C = d - j[0] * l, O = f + j[1] * l, V();
        }
        function V() {
          return T && (T.valid = !1, T = null), N;
        }
        return function() {
          return n = t.apply(this, arguments), N.invert = n.invert && X, Y();
        };
      }
      function yc(t) {
        return vc(t, function(n, o) {
          t.point(n * F, o * F);
        });
      }
      function Mo(t, n) {
        return [t, n];
      }
      (e.geo.equirectangular = function() {
        return hr(Mo);
      }).raw = Mo.invert = Mo, e.geo.rotation = function(t) {
        t = Ks(t[0] % 360 * F, t[1] * F, t.length > 2 ? t[2] * F : 0);
        function n(o) {
          return o = t(o[0] * F, o[1] * F), o[0] *= St, o[1] *= St, o;
        }
        return n.invert = function(o) {
          return o = t.invert(o[0] * F, o[1] * F), o[0] *= St, o[1] *= St, o;
        }, n;
      };
      function wc(t, n) {
        return [t > qt ? t - H : t < -qt ? t + H : t, n];
      }
      wc.invert = Mo;
      function Ks(t, n, o) {
        return t ? n || o ? ic(Sc(t), kc(n, o)) : Sc(t) : n || o ? kc(n, o) : wc;
      }
      function Ec(t) {
        return function(n, o) {
          return n += t, [n > qt ? n - H : n < -qt ? n + H : n, o];
        };
      }
      function Sc(t) {
        var n = Ec(t);
        return n.invert = Ec(-t), n;
      }
      function kc(t, n) {
        var o = Math.cos(t), i = Math.sin(t), a = Math.cos(n), l = Math.sin(n);
        function d(f, p) {
          var m = Math.cos(p), g = Math.cos(f) * m, v = Math.sin(f) * m, y = Math.sin(p), C = y * o + g * i;
          return [Math.atan2(v * a - C * l, g * o - y * i), se(C * a + v * l)];
        }
        return d.invert = function(f, p) {
          var m = Math.cos(p), g = Math.cos(f) * m, v = Math.sin(f) * m, y = Math.sin(p), C = y * a - v * l;
          return [Math.atan2(v * a + y * l, g * o + C * i), se(C * o - g * i)];
        }, d;
      }
      e.geo.circle = function() {
        var t = [0, 0], n, o = 6, i;
        function a() {
          var l = typeof t == "function" ? t.apply(this, arguments) : t, d = Ks(-l[0] * F, -l[1] * F, 0).invert, f = [];
          return i(null, null, 1, {
            point: function(p, m) {
              f.push(p = d(p, m)), p[0] *= St, p[1] *= St;
            }
          }), {
            type: "Polygon",
            coordinates: [f]
          };
        }
        return a.origin = function(l) {
          return arguments.length ? (t = l, a) : t;
        }, a.angle = function(l) {
          return arguments.length ? (i = Xs((n = +l) * F, o * F), a) : n;
        }, a.precision = function(l) {
          return arguments.length ? (i = Xs(n * F, (o = +l) * F), a) : o;
        }, a.angle(90);
      };
      function Xs(t, n) {
        var o = Math.cos(t), i = Math.sin(t);
        return function(a, l, d, f) {
          var p = d * n;
          a != null ? (a = xc(o, a), l = xc(o, l), (d > 0 ? a < l : a > l) && (a += d * H)) : (a = t + d * H, l = t - 0.5 * p);
          for (var m, g = a; d > 0 ? g > l : g < l; g -= p)
            f.point((m = vi([o, -i * Math.cos(g), -i * Math.sin(g)]))[0], m[1]);
        };
      }
      function xc(t, n) {
        var o = Ar(n);
        o[0] -= t, _i(o);
        var i = ae(-o[1]);
        return ((-o[2] < 0 ? -i : i) + 2 * Math.PI - At) % (2 * Math.PI);
      }
      e.geo.distance = function(t, n) {
        var o = (n[0] - t[0]) * F, i = t[1] * F, a = n[1] * F, l = Math.sin(o), d = Math.cos(o), f = Math.sin(i), p = Math.cos(i), m = Math.sin(a), g = Math.cos(a), v;
        return Math.atan2(Math.sqrt((v = g * l) * v + (v = p * m - f * g * d) * v), f * m + p * g * d);
      }, e.geo.graticule = function() {
        var t, n, o, i, a, l, d, f, p = 10, m = p, g = 90, v = 360, y, C, O, E, k = 2.5;
        function M() {
          return {
            type: "MultiLineString",
            coordinates: I()
          };
        }
        function I() {
          return e.range(Math.ceil(i / g) * g, o, g).map(O).concat(e.range(Math.ceil(f / v) * v, d, v).map(E)).concat(e.range(Math.ceil(n / p) * p, t, p).filter(function(T) {
            return L(T % g) > At;
          }).map(y)).concat(e.range(Math.ceil(l / m) * m, a, m).filter(function(T) {
            return L(T % v) > At;
          }).map(C));
        }
        return M.lines = function() {
          return I().map(function(T) {
            return {
              type: "LineString",
              coordinates: T
            };
          });
        }, M.outline = function() {
          return {
            type: "Polygon",
            coordinates: [O(i).concat(E(d).slice(1), O(o).reverse().slice(1), E(f).reverse().slice(1))]
          };
        }, M.extent = function(T) {
          return arguments.length ? M.majorExtent(T).minorExtent(T) : M.minorExtent();
        }, M.majorExtent = function(T) {
          return arguments.length ? (i = +T[0][0], o = +T[1][0], f = +T[0][1], d = +T[1][1], i > o && (T = i, i = o, o = T), f > d && (T = f, f = d, d = T), M.precision(k)) : [[i, f], [o, d]];
        }, M.minorExtent = function(T) {
          return arguments.length ? (n = +T[0][0], t = +T[1][0], l = +T[0][1], a = +T[1][1], n > t && (T = n, n = t, t = T), l > a && (T = l, l = a, a = T), M.precision(k)) : [[n, l], [t, a]];
        }, M.step = function(T) {
          return arguments.length ? M.majorStep(T).minorStep(T) : M.minorStep();
        }, M.majorStep = function(T) {
          return arguments.length ? (g = +T[0], v = +T[1], M) : [g, v];
        }, M.minorStep = function(T) {
          return arguments.length ? (p = +T[0], m = +T[1], M) : [p, m];
        }, M.precision = function(T) {
          return arguments.length ? (k = +T, y = Cc(l, a, 90), C = Mc(n, t, k), O = Cc(f, d, 90), E = Mc(i, o, k), M) : k;
        }, M.majorExtent([[-180, -90 + At], [180, 90 - At]]).minorExtent([[-180, -80 - At], [180, 80 + At]]);
      };
      function Cc(t, n, o) {
        var i = e.range(t, n - At, o).concat(n);
        return function(a) {
          return i.map(function(l) {
            return [a, l];
          });
        };
      }
      function Mc(t, n, o) {
        var i = e.range(t, n - At, o).concat(n);
        return function(a) {
          return i.map(function(l) {
            return [l, a];
          });
        };
      }
      function Gs(t) {
        return t.source;
      }
      function Js(t) {
        return t.target;
      }
      e.geo.greatArc = function() {
        var t = Gs, n, o = Js, i;
        function a() {
          return {
            type: "LineString",
            coordinates: [n || t.apply(this, arguments), i || o.apply(this, arguments)]
          };
        }
        return a.distance = function() {
          return e.geo.distance(n || t.apply(this, arguments), i || o.apply(this, arguments));
        }, a.source = function(l) {
          return arguments.length ? (t = l, n = typeof l == "function" ? null : l, a) : t;
        }, a.target = function(l) {
          return arguments.length ? (o = l, i = typeof l == "function" ? null : l, a) : o;
        }, a.precision = function() {
          return arguments.length ? a : 0;
        }, a;
      }, e.geo.interpolate = function(t, n) {
        return Rh(t[0] * F, t[1] * F, n[0] * F, n[1] * F);
      };
      function Rh(t, n, o, i) {
        var a = Math.cos(n), l = Math.sin(n), d = Math.cos(i), f = Math.sin(i), p = a * Math.cos(t), m = a * Math.sin(t), g = d * Math.cos(o), v = d * Math.sin(o), y = 2 * Math.asin(Math.sqrt(nn(i - n) + a * d * nn(o - t))), C = 1 / Math.sin(y), O = y ? function(E) {
          var k = Math.sin(E *= y) * C, M = Math.sin(y - E) * C, I = M * p + k * g, T = M * m + k * v, N = M * l + k * f;
          return [Math.atan2(T, I) * St, Math.atan2(N, Math.sqrt(I * I + T * T)) * St];
        } : function() {
          return [t * St, n * St];
        };
        return O.distance = y, O;
      }
      e.geo.length = function(t) {
        return Qs = 0, e.geo.stream(t, no), Qs;
      };
      var Qs, no = {
        sphere: Jt,
        point: Jt,
        lineStart: Nh,
        lineEnd: Jt,
        polygonStart: Jt,
        polygonEnd: Jt
      };
      function Nh() {
        var t, n, o;
        no.point = function(a, l) {
          t = a * F, n = Math.sin(l *= F), o = Math.cos(l), no.point = i;
        }, no.lineEnd = function() {
          no.point = no.lineEnd = Jt;
        };
        function i(a, l) {
          var d = Math.sin(l *= F), f = Math.cos(l), p = L((a *= F) - t), m = Math.cos(p);
          Qs += Math.atan2(Math.sqrt((p = f * Math.sin(p)) * p + (p = o * d - n * f * m) * p), n * d + o * f * m), t = a, n = d, o = f;
        }
      }
      function Ao(t, n) {
        function o(i, a) {
          var l = Math.cos(i), d = Math.cos(a), f = t(l * d);
          return [f * d * Math.sin(i), f * Math.sin(a)];
        }
        return o.invert = function(i, a) {
          var l = Math.sqrt(i * i + a * a), d = n(l), f = Math.sin(d), p = Math.cos(d);
          return [Math.atan2(i * f, l * p), Math.asin(l && a * f / l)];
        }, o;
      }
      var Ac = Ao(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (e.geo.azimuthalEqualArea = function() {
        return hr(Ac);
      }).raw = Ac;
      var Tc = Ao(function(t) {
        var n = Math.acos(t);
        return n && n / Math.sin(n);
      }, jt);
      (e.geo.azimuthalEquidistant = function() {
        return hr(Tc);
      }).raw = Tc;
      function Rc(t, n) {
        var o = Math.cos(t), i = function(f) {
          return Math.tan(qt / 4 + f / 2);
        }, a = t === n ? Math.sin(t) : Math.log(o / Math.cos(n)) / Math.log(i(n) / i(t)), l = o * Math.pow(i(t), a) / a;
        if (!a) return Ai;
        function d(f, p) {
          l > 0 ? p < -J + At && (p = -J + At) : p > J - At && (p = J - At);
          var m = l / Math.pow(i(p), a);
          return [m * Math.sin(a * f), l - m * Math.cos(a * f)];
        }
        return d.invert = function(f, p) {
          var m = l - p, g = Dt(a) * Math.sqrt(f * f + m * m);
          return [Math.atan2(f, m) / a, 2 * Math.atan(Math.pow(l / g, 1 / a)) - J];
        }, d;
      }
      (e.geo.conicConformal = function() {
        return Hs(Rc);
      }).raw = Rc;
      function Nc(t, n) {
        var o = Math.cos(t), i = t === n ? Math.sin(t) : (o - Math.cos(n)) / (n - t), a = o / i + t;
        if (L(i) < At) return Mo;
        function l(d, f) {
          var p = a - f;
          return [p * Math.sin(i * d), a - p * Math.cos(i * d)];
        }
        return l.invert = function(d, f) {
          var p = a - f;
          return [Math.atan2(d, p) / i, a - Dt(i) * Math.sqrt(d * d + p * p)];
        }, l;
      }
      (e.geo.conicEquidistant = function() {
        return Hs(Nc);
      }).raw = Nc;
      var Pc = Ao(function(t) {
        return 1 / t;
      }, Math.atan);
      (e.geo.gnomonic = function() {
        return hr(Pc);
      }).raw = Pc;
      function Ai(t, n) {
        return [t, Math.log(Math.tan(qt / 4 + n / 2))];
      }
      Ai.invert = function(t, n) {
        return [t, 2 * Math.atan(Math.exp(n)) - J];
      };
      function Oc(t) {
        var n = hr(t), o = n.scale, i = n.translate, a = n.clipExtent, l;
        return n.scale = function() {
          var d = o.apply(n, arguments);
          return d === n ? l ? n.clipExtent(null) : n : d;
        }, n.translate = function() {
          var d = i.apply(n, arguments);
          return d === n ? l ? n.clipExtent(null) : n : d;
        }, n.clipExtent = function(d) {
          var f = a.apply(n, arguments);
          if (f === n) {
            if (l = d == null) {
              var p = qt * o(), m = i();
              a([[m[0] - p, m[1] - p], [m[0] + p, m[1] + p]]);
            }
          } else l && (f = null);
          return f;
        }, n.clipExtent(null);
      }
      (e.geo.mercator = function() {
        return Oc(Ai);
      }).raw = Ai;
      var Ic = Ao(function() {
        return 1;
      }, Math.asin);
      (e.geo.orthographic = function() {
        return hr(Ic);
      }).raw = Ic;
      var Lc = Ao(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (e.geo.stereographic = function() {
        return hr(Lc);
      }).raw = Lc;
      function Zs(t, n) {
        return [Math.log(Math.tan(qt / 4 + n / 2)), -t];
      }
      Zs.invert = function(t, n) {
        return [-n, 2 * Math.atan(Math.exp(t)) - J];
      }, (e.geo.transverseMercator = function() {
        var t = Oc(Zs), n = t.center, o = t.rotate;
        return t.center = function(i) {
          return i ? n([-i[1], i[0]]) : (i = n(), [i[1], -i[0]]);
        }, t.rotate = function(i) {
          return i ? o([i[0], i[1], i.length > 2 ? i[2] + 90 : 90]) : (i = o(), [i[0], i[1], i[2] - 90]);
        }, o([0, 0, 90]);
      }).raw = Zs, e.geom = {};
      function ro(t) {
        return t[0];
      }
      function To(t) {
        return t[1];
      }
      e.geom.hull = function(t) {
        var n = ro, o = To;
        if (arguments.length) return i(t);
        function i(a) {
          if (a.length < 3) return [];
          var l = de(n), d = de(o), f, p = a.length, m = [], g = [];
          for (f = 0; f < p; f++)
            m.push([+l.call(this, a[f], f), +d.call(this, a[f], f), f]);
          for (m.sort(Ph), f = 0; f < p; f++) g.push([m[f][0], -m[f][1]]);
          var v = Dc(m), y = Dc(g), C = y[0] === v[0], O = y[y.length - 1] === v[v.length - 1], E = [];
          for (f = v.length - 1; f >= 0; --f) E.push(a[m[v[f]][2]]);
          for (f = +C; f < y.length - O; ++f) E.push(a[m[y[f]][2]]);
          return E;
        }
        return i.x = function(a) {
          return arguments.length ? (n = a, i) : n;
        }, i.y = function(a) {
          return arguments.length ? (o = a, i) : o;
        }, i;
      };
      function Dc(t) {
        for (var n = t.length, o = [0, 1], i = 2, a = 2; a < n; a++) {
          for (; i > 1 && Ut(t[o[i - 2]], t[o[i - 1]], t[a]) <= 0; ) --i;
          o[i++] = a;
        }
        return o.slice(0, i);
      }
      function Ph(t, n) {
        return t[0] - n[0] || t[1] - n[1];
      }
      e.geom.polygon = function(t) {
        return Vt(t, Ti), t;
      };
      var Ti = e.geom.polygon.prototype = [];
      Ti.area = function() {
        for (var t = -1, n = this.length, o, i = this[n - 1], a = 0; ++t < n; )
          o = i, i = this[t], a += o[1] * i[0] - o[0] * i[1];
        return a * 0.5;
      }, Ti.centroid = function(t) {
        var n = -1, o = this.length, i = 0, a = 0, l, d = this[o - 1], f;
        for (arguments.length || (t = -1 / (6 * this.area())); ++n < o; )
          l = d, d = this[n], f = l[0] * d[1] - d[0] * l[1], i += (l[0] + d[0]) * f, a += (l[1] + d[1]) * f;
        return [i * t, a * t];
      }, Ti.clip = function(t) {
        for (var n, o = Fc(t), i = -1, a = this.length - Fc(this), l, d, f = this[a - 1], p, m, g; ++i < a; ) {
          for (n = t.slice(), t.length = 0, p = this[i], m = n[(d = n.length - o) - 1], l = -1; ++l < d; )
            g = n[l], ta(g, f, p) ? (ta(m, f, p) || t.push(ea(m, g, f, p)), t.push(g)) : ta(m, f, p) && t.push(ea(m, g, f, p)), m = g;
          o && t.push(t[0]), f = p;
        }
        return t;
      };
      function ta(t, n, o) {
        return (o[0] - n[0]) * (t[1] - n[1]) < (o[1] - n[1]) * (t[0] - n[0]);
      }
      function ea(t, n, o, i) {
        var a = t[0], l = o[0], d = n[0] - a, f = i[0] - l, p = t[1], m = o[1], g = n[1] - p, v = i[1] - m, y = (f * (p - m) - v * (a - l)) / (v * d - f * g);
        return [a + y * d, p + y * g];
      }
      function Fc(t) {
        var n = t[0], o = t[t.length - 1];
        return !(n[0] - o[0] || n[1] - o[1]);
      }
      var oo, Pr, io, $c = [], na, Ro, Uc = [];
      function Oh() {
        Pi(this), this.edge = this.site = this.circle = null;
      }
      function zc(t) {
        var n = $c.pop() || new Oh();
        return n.site = t, n;
      }
      function ra(t) {
        ao(t), io.remove(t), $c.push(t), Pi(t);
      }
      function Ih(t) {
        var n = t.circle, o = n.x, i = n.cy, a = {
          x: o,
          y: i
        }, l = t.P, d = t.N, f = [t];
        ra(t);
        for (var p = l; p.circle && L(o - p.circle.x) < At && L(i - p.circle.cy) < At; )
          l = p.P, f.unshift(p), ra(p), p = l;
        f.unshift(p), ao(p);
        for (var m = d; m.circle && L(o - m.circle.x) < At && L(i - m.circle.cy) < At; )
          d = m.N, f.push(m), ra(m), m = d;
        f.push(m), ao(m);
        var g = f.length, v;
        for (v = 1; v < g; ++v)
          m = f[v], p = f[v - 1], Ri(m.edge, p.site, m.site, a);
        p = f[0], m = f[g - 1], m.edge = No(p.site, m.site, null, a), so(p), so(m);
      }
      function Lh(t) {
        for (var n = t.x, o = t.y, i, a, l, d, f = io._; f; )
          if (l = Bc(f, o) - n, l > At) f = f.L;
          else if (d = n - Dh(f, o), d > At) {
            if (!f.R) {
              i = f;
              break;
            }
            f = f.R;
          } else {
            l > -At ? (i = f.P, a = f) : d > -At ? (i = f, a = f.N) : i = a = f;
            break;
          }
        var p = zc(t);
        if (io.insert(i, p), !(!i && !a)) {
          if (i === a) {
            ao(i), a = zc(i.site), io.insert(p, a), p.edge = a.edge = No(i.site, p.site), so(i), so(a);
            return;
          }
          if (!a) {
            p.edge = No(i.site, p.site);
            return;
          }
          ao(i), ao(a);
          var m = i.site, g = m.x, v = m.y, y = t.x - g, C = t.y - v, O = a.site, E = O.x - g, k = O.y - v, M = 2 * (y * k - C * E), I = y * y + C * C, T = E * E + k * k, N = {
            x: (k * I - C * T) / M + g,
            y: (y * T - E * I) / M + v
          };
          Ri(a.edge, m, O, N), p.edge = No(m, t, null, N), a.edge = No(t, O, null, N), so(i), so(a);
        }
      }
      function Bc(t, n) {
        var o = t.site, i = o.x, a = o.y, l = a - n;
        if (!l) return i;
        var d = t.P;
        if (!d) return -1 / 0;
        o = d.site;
        var f = o.x, p = o.y, m = p - n;
        if (!m) return f;
        var g = f - i, v = 1 / l - 1 / m, y = g / m;
        return v ? (-y + Math.sqrt(y * y - 2 * v * (g * g / (-2 * m) - p + m / 2 + a - l / 2))) / v + i : (i + f) / 2;
      }
      function Dh(t, n) {
        var o = t.N;
        if (o) return Bc(o, n);
        var i = t.site;
        return i.y === n ? i.x : 1 / 0;
      }
      function jc(t) {
        this.site = t, this.edges = [];
      }
      jc.prototype.prepare = function() {
        for (var t = this.edges, n = t.length, o; n--; )
          o = t[n].edge, (!o.b || !o.a) && t.splice(n, 1);
        return t.sort(qc), t.length;
      };
      function Fh(t) {
        for (var n = t[0][0], o = t[1][0], i = t[0][1], a = t[1][1], l, d, f, p, m = Pr, g = m.length, v, y, C, O, E, k; g--; )
          if (v = m[g], !(!v || !v.prepare()))
            for (C = v.edges, O = C.length, y = 0; y < O; )
              k = C[y].end(), f = k.x, p = k.y, E = C[++y % O].start(), l = E.x, d = E.y, (L(f - l) > At || L(p - d) > At) && (C.splice(y, 0, new Ni(Bh(v.site, k, L(f - n) < At && a - p > At ? {
                x: n,
                y: L(l - n) < At ? d : a
              } : L(p - a) < At && o - f > At ? {
                x: L(d - a) < At ? l : o,
                y: a
              } : L(f - o) < At && p - i > At ? {
                x: o,
                y: L(l - o) < At ? d : i
              } : L(p - i) < At && f - n > At ? {
                x: L(d - i) < At ? l : n,
                y: i
              } : null), v.site, null)), ++O);
      }
      function qc(t, n) {
        return n.angle - t.angle;
      }
      function $h() {
        Pi(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function so(t) {
        var n = t.P, o = t.N;
        if (!(!n || !o)) {
          var i = n.site, a = t.site, l = o.site;
          if (i !== l) {
            var d = a.x, f = a.y, p = i.x - d, m = i.y - f, g = l.x - d, k = l.y - f, v = 2 * (p * k - m * g);
            if (!(v >= -Er)) {
              var y = p * p + m * m, C = g * g + k * k, O = (k * y - m * C) / v, E = (p * C - g * y) / v, k = E + f, M = Uc.pop() || new $h();
              M.arc = t, M.site = a, M.x = O + d, M.y = k + Math.sqrt(O * O + E * E), M.cy = k, t.circle = M;
              for (var I = null, T = Ro._; T; )
                if (M.y < T.y || M.y === T.y && M.x <= T.x)
                  if (T.L) T = T.L;
                  else {
                    I = T.P;
                    break;
                  }
                else if (T.R) T = T.R;
                else {
                  I = T;
                  break;
                }
              Ro.insert(I, M), I || (na = M);
            }
          }
        }
      }
      function ao(t) {
        var n = t.circle;
        n && (n.P || (na = n.N), Ro.remove(n), Uc.push(n), Pi(n), t.circle = null);
      }
      function Uh(t) {
        for (var n = oo, o = fc(t[0][0], t[0][1], t[1][0], t[1][1]), i = n.length, a; i--; )
          a = n[i], (!zh(a, t) || !o(a) || L(a.a.x - a.b.x) < At && L(a.a.y - a.b.y) < At) && (a.a = a.b = null, n.splice(i, 1));
      }
      function zh(t, n) {
        var o = t.b;
        if (o) return !0;
        var i = t.a, a = n[0][0], l = n[1][0], d = n[0][1], f = n[1][1], p = t.l, m = t.r, g = p.x, v = p.y, y = m.x, C = m.y, O = (g + y) / 2, E = (v + C) / 2, k, M;
        if (C === v) {
          if (O < a || O >= l) return;
          if (g > y) {
            if (!i) i = {
              x: O,
              y: d
            };
            else if (i.y >= f) return;
            o = {
              x: O,
              y: f
            };
          } else {
            if (!i) i = {
              x: O,
              y: f
            };
            else if (i.y < d) return;
            o = {
              x: O,
              y: d
            };
          }
        } else if (k = (g - y) / (C - v), M = E - k * O, k < -1 || k > 1)
          if (g > y) {
            if (!i) i = {
              x: (d - M) / k,
              y: d
            };
            else if (i.y >= f) return;
            o = {
              x: (f - M) / k,
              y: f
            };
          } else {
            if (!i) i = {
              x: (f - M) / k,
              y: f
            };
            else if (i.y < d) return;
            o = {
              x: (d - M) / k,
              y: d
            };
          }
        else if (v < C) {
          if (!i) i = {
            x: a,
            y: k * a + M
          };
          else if (i.x >= l) return;
          o = {
            x: l,
            y: k * l + M
          };
        } else {
          if (!i) i = {
            x: l,
            y: k * l + M
          };
          else if (i.x < a) return;
          o = {
            x: a,
            y: k * a + M
          };
        }
        return t.a = i, t.b = o, !0;
      }
      function Hc(t, n) {
        this.l = t, this.r = n, this.a = this.b = null;
      }
      function No(t, n, o, i) {
        var a = new Hc(t, n);
        return oo.push(a), o && Ri(a, t, n, o), i && Ri(a, n, t, i), Pr[t.i].edges.push(new Ni(a, t, n)), Pr[n.i].edges.push(new Ni(a, n, t)), a;
      }
      function Bh(t, n, o) {
        var i = new Hc(t, null);
        return i.a = n, i.b = o, oo.push(i), i;
      }
      function Ri(t, n, o, i) {
        !t.a && !t.b ? (t.a = i, t.l = n, t.r = o) : t.l === o ? t.b = i : t.a = i;
      }
      function Ni(t, n, o) {
        var i = t.a, a = t.b;
        this.edge = t, this.site = n, this.angle = o ? Math.atan2(o.y - n.y, o.x - n.x) : t.l === n ? Math.atan2(a.x - i.x, i.y - a.y) : Math.atan2(i.x - a.x, a.y - i.y);
      }
      Ni.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function oa() {
        this._ = null;
      }
      function Pi(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      oa.prototype = {
        insert: function(t, n) {
          var o, i, a;
          if (t) {
            if (n.P = t, n.N = t.N, t.N && (t.N.P = n), t.N = n, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = n;
            } else
              t.R = n;
            o = t;
          } else this._ ? (t = Vc(this._), n.P = null, n.N = t, t.P = t.L = n, o = t) : (n.P = n.N = null, this._ = n, o = null);
          for (n.L = n.R = null, n.U = o, n.C = !0, t = n; o && o.C; )
            i = o.U, o === i.L ? (a = i.R, a && a.C ? (o.C = a.C = !1, i.C = !0, t = i) : (t === o.R && (Po(this, o), t = o, o = t.U), o.C = !1, i.C = !0, Oo(this, i))) : (a = i.L, a && a.C ? (o.C = a.C = !1, i.C = !0, t = i) : (t === o.L && (Oo(this, o), t = o, o = t.U), o.C = !1, i.C = !0, Po(this, i))), o = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var n = t.U, o, i = t.L, a = t.R, l, d;
          if (i ? a ? l = Vc(a) : l = i : l = a, n ? n.L === t ? n.L = l : n.R = l : this._ = l, i && a ? (d = l.C, l.C = t.C, l.L = i, i.U = l, l !== a ? (n = l.U, l.U = t.U, t = l.R, n.L = t, l.R = a, a.U = l) : (l.U = n, n = l, t = l.R)) : (d = t.C, t = l), t && (t.U = n), !d) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === n.L) {
                if (o = n.R, o.C && (o.C = !1, n.C = !0, Po(this, n), o = n.R), o.L && o.L.C || o.R && o.R.C) {
                  (!o.R || !o.R.C) && (o.L.C = !1, o.C = !0, Oo(this, o), o = n.R), o.C = n.C, n.C = o.R.C = !1, Po(this, n), t = this._;
                  break;
                }
              } else if (o = n.L, o.C && (o.C = !1, n.C = !0, Oo(this, n), o = n.L), o.L && o.L.C || o.R && o.R.C) {
                (!o.L || !o.L.C) && (o.R.C = !1, o.C = !0, Po(this, o), o = n.L), o.C = n.C, n.C = o.L.C = !1, Oo(this, n), t = this._;
                break;
              }
              o.C = !0, t = n, n = n.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function Po(t, n) {
        var o = n, i = n.R, a = o.U;
        a ? a.L === o ? a.L = i : a.R = i : t._ = i, i.U = a, o.U = i, o.R = i.L, o.R && (o.R.U = o), i.L = o;
      }
      function Oo(t, n) {
        var o = n, i = n.L, a = o.U;
        a ? a.L === o ? a.L = i : a.R = i : t._ = i, i.U = a, o.U = i, o.L = i.R, o.L && (o.L.U = o), i.R = o;
      }
      function Vc(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function ia(t, n) {
        var o = t.sort(jh).pop(), i, a, l;
        for (oo = [], Pr = new Array(t.length), io = new oa(), Ro = new oa(); ; )
          if (l = na, o && (!l || o.y < l.y || o.y === l.y && o.x < l.x))
            (o.x !== i || o.y !== a) && (Pr[o.i] = new jc(o), Lh(o), i = o.x, a = o.y), o = t.pop();
          else if (l)
            Ih(l.arc);
          else
            break;
        n && (Uh(n), Fh(n));
        var d = {
          cells: Pr,
          edges: oo
        };
        return io = Ro = oo = Pr = null, d;
      }
      function jh(t, n) {
        return n.y - t.y || n.x - t.x;
      }
      e.geom.voronoi = function(t) {
        var n = ro, o = To, i = n, a = o, l = Oi;
        if (t) return d(t);
        function d(p) {
          var m = new Array(p.length), g = l[0][0], v = l[0][1], y = l[1][0], C = l[1][1];
          return ia(f(p), l).cells.forEach(function(O, E) {
            var k = O.edges, M = O.site, I = m[E] = k.length ? k.map(function(T) {
              var N = T.start();
              return [N.x, N.y];
            }) : M.x >= g && M.x <= y && M.y >= v && M.y <= C ? [[g, C], [y, C], [y, v], [g, v]] : [];
            I.point = p[E];
          }), m;
        }
        function f(p) {
          return p.map(function(m, g) {
            return {
              x: Math.round(i(m, g) / At) * At,
              y: Math.round(a(m, g) / At) * At,
              i: g
            };
          });
        }
        return d.links = function(p) {
          return ia(f(p)).edges.filter(function(m) {
            return m.l && m.r;
          }).map(function(m) {
            return {
              source: p[m.l.i],
              target: p[m.r.i]
            };
          });
        }, d.triangles = function(p) {
          var m = [];
          return ia(f(p)).cells.forEach(function(g, v) {
            for (var y = g.site, C = g.edges.sort(qc), O = -1, E = C.length, k, M = C[E - 1].edge, I = M.l === y ? M.r : M.l; ++O < E; )
              k = I, M = C[O].edge, I = M.l === y ? M.r : M.l, v < k.i && v < I.i && qh(y, k, I) < 0 && m.push([p[v], p[k.i], p[I.i]]);
          }), m;
        }, d.x = function(p) {
          return arguments.length ? (i = de(n = p), d) : n;
        }, d.y = function(p) {
          return arguments.length ? (a = de(o = p), d) : o;
        }, d.clipExtent = function(p) {
          return arguments.length ? (l = p ?? Oi, d) : l === Oi ? null : l;
        }, d.size = function(p) {
          return arguments.length ? d.clipExtent(p && [[0, 0], p]) : l === Oi ? null : l && l[1];
        }, d;
      };
      var Oi = [[-1e6, -1e6], [1e6, 1e6]];
      function qh(t, n, o) {
        return (t.x - o.x) * (n.y - t.y) - (t.x - n.x) * (o.y - t.y);
      }
      e.geom.delaunay = function(t) {
        return e.geom.voronoi().triangles(t);
      }, e.geom.quadtree = function(t, n, o, i, a) {
        var l = ro, d = To, f;
        if (f = arguments.length)
          return l = Hh, d = Vh, f === 3 && (a = o, i = n, o = n = 0), p(t);
        function p(m) {
          var g, v = de(l), y = de(d), C, O, E, k, M, I, T, N;
          if (n != null)
            M = n, I = o, T = i, N = a;
          else if (T = N = -(M = I = 1 / 0), C = [], O = [], k = m.length, f) for (E = 0; E < k; ++E)
            g = m[E], g.x < M && (M = g.x), g.y < I && (I = g.y), g.x > T && (T = g.x), g.y > N && (N = g.y), C.push(g.x), O.push(g.y);
          else for (E = 0; E < k; ++E) {
            var X = +v(g = m[E], E), Y = +y(g, E);
            X < M && (M = X), Y < I && (I = Y), X > T && (T = X), Y > N && (N = Y), C.push(X), O.push(Y);
          }
          var V = T - M, j = N - I;
          V > j ? N = I + V : T = M + j;
          function at(yt, kt, Z, ut, bt, tt, ht, Nt) {
            if (!(isNaN(Z) || isNaN(ut)))
              if (yt.leaf) {
                var zt = yt.x, Wt = yt.y;
                if (zt != null)
                  if (L(zt - Z) + L(Wt - ut) < 0.01)
                    dt(yt, kt, Z, ut, bt, tt, ht, Nt);
                  else {
                    var oe = yt.point;
                    yt.x = yt.y = yt.point = null, dt(yt, oe, zt, Wt, bt, tt, ht, Nt), dt(yt, kt, Z, ut, bt, tt, ht, Nt);
                  }
                else
                  yt.x = Z, yt.y = ut, yt.point = kt;
              } else
                dt(yt, kt, Z, ut, bt, tt, ht, Nt);
          }
          function dt(yt, kt, Z, ut, bt, tt, ht, Nt) {
            var zt = (bt + ht) * 0.5, Wt = (tt + Nt) * 0.5, oe = Z >= zt, he = ut >= Wt, cn = he << 1 | oe;
            yt.leaf = !1, yt = yt.nodes[cn] || (yt.nodes[cn] = Wc()), oe ? bt = zt : ht = zt, he ? tt = Wt : Nt = Wt, at(yt, kt, Z, ut, bt, tt, ht, Nt);
          }
          var Mt = Wc();
          if (Mt.add = function(yt) {
            at(Mt, yt, +v(yt, ++E), +y(yt, E), M, I, T, N);
          }, Mt.visit = function(yt) {
            Io(yt, Mt, M, I, T, N);
          }, Mt.find = function(yt) {
            return Wh(Mt, yt[0], yt[1], M, I, T, N);
          }, E = -1, n == null) {
            for (; ++E < k; )
              at(Mt, m[E], C[E], O[E], M, I, T, N);
            --E;
          } else m.forEach(Mt.add);
          return C = O = m = g = null, Mt;
        }
        return p.x = function(m) {
          return arguments.length ? (l = m, p) : l;
        }, p.y = function(m) {
          return arguments.length ? (d = m, p) : d;
        }, p.extent = function(m) {
          return arguments.length ? (m == null ? n = o = i = a = null : (n = +m[0][0], o = +m[0][1], i = +m[1][0], a = +m[1][1]), p) : n == null ? null : [[n, o], [i, a]];
        }, p.size = function(m) {
          return arguments.length ? (m == null ? n = o = i = a = null : (n = o = 0, i = +m[0], a = +m[1]), p) : n == null ? null : [i - n, a - o];
        }, p;
      };
      function Hh(t) {
        return t.x;
      }
      function Vh(t) {
        return t.y;
      }
      function Wc() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Io(t, n, o, i, a, l) {
        if (!t(n, o, i, a, l)) {
          var d = (o + a) * 0.5, f = (i + l) * 0.5, p = n.nodes;
          p[0] && Io(t, p[0], o, i, d, f), p[1] && Io(t, p[1], d, i, a, f), p[2] && Io(t, p[2], o, f, d, l), p[3] && Io(t, p[3], d, f, a, l);
        }
      }
      function Wh(t, n, o, i, a, l, d) {
        var f = 1 / 0, p;
        return (function m(g, v, y, C, O) {
          if (!(v > l || y > d || C < i || O < a)) {
            if (E = g.point) {
              var E, k = n - g.x, M = o - g.y, I = k * k + M * M;
              if (I < f) {
                var T = Math.sqrt(f = I);
                i = n - T, a = o - T, l = n + T, d = o + T, p = E;
              }
            }
            for (var N = g.nodes, X = (v + C) * 0.5, Y = (y + O) * 0.5, V = n >= X, j = o >= Y, at = j << 1 | V, dt = at + 4; at < dt; ++at)
              if (g = N[at & 3]) switch (at & 3) {
                case 0:
                  m(g, v, y, X, Y);
                  break;
                case 1:
                  m(g, X, y, C, Y);
                  break;
                case 2:
                  m(g, v, Y, X, O);
                  break;
                case 3:
                  m(g, X, Y, C, O);
                  break;
              }
          }
        })(t, i, a, l, d), p;
      }
      e.interpolateRgb = sa;
      function sa(t, n) {
        t = e.rgb(t), n = e.rgb(n);
        var o = t.r, i = t.g, a = t.b, l = n.r - o, d = n.g - i, f = n.b - a;
        return function(p) {
          return "#" + Qr(Math.round(o + l * p)) + Qr(Math.round(i + d * p)) + Qr(Math.round(a + f * p));
        };
      }
      e.interpolateObject = Yc;
      function Yc(t, n) {
        var o = {}, i = {}, a;
        for (a in t)
          a in n ? o[a] = Or(t[a], n[a]) : i[a] = t[a];
        for (a in n)
          a in t || (i[a] = n[a]);
        return function(l) {
          for (a in o) i[a] = o[a](l);
          return i;
        };
      }
      e.interpolateNumber = rr;
      function rr(t, n) {
        return t = +t, n = +n, function(o) {
          return t * (1 - o) + n * o;
        };
      }
      e.interpolateString = Kc;
      function Kc(t, n) {
        var o = aa.lastIndex = la.lastIndex = 0, i, a, l, d = -1, f = [], p = [];
        for (t = t + "", n = n + ""; (i = aa.exec(t)) && (a = la.exec(n)); )
          (l = a.index) > o && (l = n.slice(o, l), f[d] ? f[d] += l : f[++d] = l), (i = i[0]) === (a = a[0]) ? f[d] ? f[d] += a : f[++d] = a : (f[++d] = null, p.push({
            i: d,
            x: rr(i, a)
          })), o = la.lastIndex;
        return o < n.length && (l = n.slice(o), f[d] ? f[d] += l : f[++d] = l), f.length < 2 ? p[0] ? (n = p[0].x, function(m) {
          return n(m) + "";
        }) : function() {
          return n;
        } : (n = p.length, function(m) {
          for (var g = 0, v; g < n; ++g) f[(v = p[g]).i] = v.x(m);
          return f.join("");
        });
      }
      var aa = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, la = new RegExp(aa.source, "g");
      e.interpolate = Or;
      function Or(t, n) {
        for (var o = e.interpolators.length, i; --o >= 0 && !(i = e.interpolators[o](t, n)); ) ;
        return i;
      }
      e.interpolators = [function(t, n) {
        var o = typeof n;
        return (o === "string" ? ri.has(n.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(n) ? sa : Kc : n instanceof xe ? sa : Array.isArray(n) ? Ii : o === "object" && isNaN(n) ? Yc : rr)(t, n);
      }], e.interpolateArray = Ii;
      function Ii(t, n) {
        var o = [], i = [], a = t.length, l = n.length, d = Math.min(t.length, n.length), f;
        for (f = 0; f < d; ++f) o.push(Or(t[f], n[f]));
        for (; f < a; ++f) i[f] = t[f];
        for (; f < l; ++f) i[f] = n[f];
        return function(p) {
          for (f = 0; f < d; ++f) i[f] = o[f](p);
          return i;
        };
      }
      var Xc = function() {
        return jt;
      }, Yh = e.map({
        linear: Xc,
        poly: Zh,
        quad: function() {
          return Gh;
        },
        cubic: function() {
          return Jh;
        },
        sin: function() {
          return tm;
        },
        exp: function() {
          return em;
        },
        circle: function() {
          return nm;
        },
        elastic: rm,
        back: om,
        bounce: function() {
          return im;
        }
      }), Kh = e.map({
        in: jt,
        out: Gc,
        "in-out": Jc,
        "out-in": function(t) {
          return Jc(Gc(t));
        }
      });
      e.ease = function(t) {
        var n = t.indexOf("-"), o = n >= 0 ? t.slice(0, n) : t, i = n >= 0 ? t.slice(n + 1) : "in";
        return o = Yh.get(o) || Xc, i = Kh.get(i) || jt, Xh(i(o.apply(null, s.call(arguments, 1))));
      };
      function Xh(t) {
        return function(n) {
          return n <= 0 ? 0 : n >= 1 ? 1 : t(n);
        };
      }
      function Gc(t) {
        return function(n) {
          return 1 - t(1 - n);
        };
      }
      function Jc(t) {
        return function(n) {
          return 0.5 * (n < 0.5 ? t(2 * n) : 2 - t(2 - 2 * n));
        };
      }
      function Gh(t) {
        return t * t;
      }
      function Jh(t) {
        return t * t * t;
      }
      function Qh(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var n = t * t, o = n * t;
        return 4 * (t < 0.5 ? o : 3 * (t - n) + o - 0.75);
      }
      function Zh(t) {
        return function(n) {
          return Math.pow(n, t);
        };
      }
      function tm(t) {
        return 1 - Math.cos(t * J);
      }
      function em(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function nm(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function rm(t, n) {
        var o;
        return arguments.length < 2 && (n = 0.45), arguments.length ? o = n / H * Math.asin(1 / t) : (t = 1, o = n / 4), function(i) {
          return 1 + t * Math.pow(2, -10 * i) * Math.sin((i - o) * H / n);
        };
      }
      function om(t) {
        return t || (t = 1.70158), function(n) {
          return n * n * ((t + 1) * n - t);
        };
      }
      function im(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      e.interpolateHcl = sm;
      function sm(t, n) {
        t = e.hcl(t), n = e.hcl(n);
        var o = t.h, i = t.c, a = t.l, l = n.h - o, d = n.c - i, f = n.l - a;
        return isNaN(d) && (d = 0, i = isNaN(i) ? n.c : i), isNaN(l) ? (l = 0, o = isNaN(o) ? n.h : o) : l > 180 ? l -= 360 : l < -180 && (l += 360), function(p) {
          return Ce(o + l * p, i + d * p, a + f * p) + "";
        };
      }
      e.interpolateHsl = am;
      function am(t, n) {
        t = e.hsl(t), n = e.hsl(n);
        var o = t.h, i = t.s, a = t.l, l = n.h - o, d = n.s - i, f = n.l - a;
        return isNaN(d) && (d = 0, i = isNaN(i) ? n.s : i), isNaN(l) ? (l = 0, o = isNaN(o) ? n.h : o) : l > 180 ? l -= 360 : l < -180 && (l += 360), function(p) {
          return kr(o + l * p, i + d * p, a + f * p) + "";
        };
      }
      e.interpolateLab = lm;
      function lm(t, n) {
        t = e.lab(t), n = e.lab(n);
        var o = t.l, i = t.a, a = t.b, l = n.l - o, d = n.a - i, f = n.b - a;
        return function(p) {
          return $l(o + l * p, i + d * p, a + f * p) + "";
        };
      }
      e.interpolateRound = Qc;
      function Qc(t, n) {
        return n -= t, function(o) {
          return Math.round(t + n * o);
        };
      }
      e.transform = function(t) {
        var n = u.createElementNS(e.ns.prefix.svg, "g");
        return (e.transform = function(o) {
          if (o != null) {
            n.setAttribute("transform", o);
            var i = n.transform.baseVal.consolidate();
          }
          return new Zc(i ? i.matrix : um);
        })(t);
      };
      function Zc(t) {
        var n = [t.a, t.b], o = [t.c, t.d], i = eu(n), a = tu(n, o), l = eu(cm(o, n, -a)) || 0;
        n[0] * o[1] < o[0] * n[1] && (n[0] *= -1, n[1] *= -1, i *= -1, a *= -1), this.rotate = (i ? Math.atan2(n[1], n[0]) : Math.atan2(-o[0], o[1])) * St, this.translate = [t.e, t.f], this.scale = [i, l], this.skew = l ? Math.atan2(a, l) * St : 0;
      }
      Zc.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function tu(t, n) {
        return t[0] * n[0] + t[1] * n[1];
      }
      function eu(t) {
        var n = Math.sqrt(tu(t, t));
        return n && (t[0] /= n, t[1] /= n), n;
      }
      function cm(t, n, o) {
        return t[0] += o * n[0], t[1] += o * n[1], t;
      }
      var um = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      e.interpolateTransform = nu;
      function lo(t) {
        return t.length ? t.pop() + "," : "";
      }
      function fm(t, n, o, i) {
        if (t[0] !== n[0] || t[1] !== n[1]) {
          var a = o.push("translate(", null, ",", null, ")");
          i.push({
            i: a - 4,
            x: rr(t[0], n[0])
          }, {
            i: a - 2,
            x: rr(t[1], n[1])
          });
        } else (n[0] || n[1]) && o.push("translate(" + n + ")");
      }
      function dm(t, n, o, i) {
        t !== n ? (t - n > 180 ? n += 360 : n - t > 180 && (t += 360), i.push({
          i: o.push(lo(o) + "rotate(", null, ")") - 2,
          x: rr(t, n)
        })) : n && o.push(lo(o) + "rotate(" + n + ")");
      }
      function pm(t, n, o, i) {
        t !== n ? i.push({
          i: o.push(lo(o) + "skewX(", null, ")") - 2,
          x: rr(t, n)
        }) : n && o.push(lo(o) + "skewX(" + n + ")");
      }
      function hm(t, n, o, i) {
        if (t[0] !== n[0] || t[1] !== n[1]) {
          var a = o.push(lo(o) + "scale(", null, ",", null, ")");
          i.push({
            i: a - 4,
            x: rr(t[0], n[0])
          }, {
            i: a - 2,
            x: rr(t[1], n[1])
          });
        } else (n[0] !== 1 || n[1] !== 1) && o.push(lo(o) + "scale(" + n + ")");
      }
      function nu(t, n) {
        var o = [], i = [];
        return t = e.transform(t), n = e.transform(n), fm(t.translate, n.translate, o, i), dm(t.rotate, n.rotate, o, i), pm(t.skew, n.skew, o, i), hm(t.scale, n.scale, o, i), t = n = null, function(a) {
          for (var l = -1, d = i.length, f; ++l < d; ) o[(f = i[l]).i] = f.x(a);
          return o.join("");
        };
      }
      function mm(t, n) {
        return n = (n -= t = +t) || 1 / n, function(o) {
          return (o - t) / n;
        };
      }
      function gm(t, n) {
        return n = (n -= t = +t) || 1 / n, function(o) {
          return Math.max(0, Math.min(1, (o - t) / n));
        };
      }
      e.layout = {}, e.layout.bundle = function() {
        return function(t) {
          for (var n = [], o = -1, i = t.length; ++o < i; ) n.push(bm(t[o]));
          return n;
        };
      };
      function bm(t) {
        for (var n = t.source, o = t.target, i = _m(n, o), a = [n]; n !== i; )
          n = n.parent, a.push(n);
        for (var l = a.length; o !== i; )
          a.splice(l, 0, o), o = o.parent;
        return a;
      }
      function ru(t) {
        for (var n = [], o = t.parent; o != null; )
          n.push(t), t = o, o = o.parent;
        return n.push(t), n;
      }
      function _m(t, n) {
        if (t === n) return t;
        for (var o = ru(t), i = ru(n), a = o.pop(), l = i.pop(), d = null; a === l; )
          d = a, a = o.pop(), l = i.pop();
        return d;
      }
      e.layout.chord = function() {
        var t = {}, n, o, i, a, l = 0, d, f, p;
        function m() {
          var v = {}, y = [], C = e.range(a), O = [], E, k, M, I, T;
          for (n = [], o = [], E = 0, I = -1; ++I < a; ) {
            for (k = 0, T = -1; ++T < a; )
              k += i[I][T];
            y.push(k), O.push(e.range(a)), E += k;
          }
          for (d && C.sort(function(Mt, yt) {
            return d(y[Mt], y[yt]);
          }), f && O.forEach(function(Mt, yt) {
            Mt.sort(function(kt, Z) {
              return f(i[yt][kt], i[yt][Z]);
            });
          }), E = (H - l * a) / E, k = 0, I = -1; ++I < a; ) {
            for (M = k, T = -1; ++T < a; ) {
              var N = C[I], X = O[N][T], Y = i[N][X], V = k, j = k += Y * E;
              v[N + "-" + X] = {
                index: N,
                subindex: X,
                startAngle: V,
                endAngle: j,
                value: Y
              };
            }
            o[N] = {
              index: N,
              startAngle: M,
              endAngle: k,
              value: y[N]
            }, k += l;
          }
          for (I = -1; ++I < a; )
            for (T = I - 1; ++T < a; ) {
              var at = v[I + "-" + T], dt = v[T + "-" + I];
              (at.value || dt.value) && n.push(at.value < dt.value ? {
                source: dt,
                target: at
              } : {
                source: at,
                target: dt
              });
            }
          p && g();
        }
        function g() {
          n.sort(function(v, y) {
            return p((v.source.value + v.target.value) / 2, (y.source.value + y.target.value) / 2);
          });
        }
        return t.matrix = function(v) {
          return arguments.length ? (a = (i = v) && i.length, n = o = null, t) : i;
        }, t.padding = function(v) {
          return arguments.length ? (l = v, n = o = null, t) : l;
        }, t.sortGroups = function(v) {
          return arguments.length ? (d = v, n = o = null, t) : d;
        }, t.sortSubgroups = function(v) {
          return arguments.length ? (f = v, n = null, t) : f;
        }, t.sortChords = function(v) {
          return arguments.length ? (p = v, n && g(), t) : p;
        }, t.chords = function() {
          return n || m(), n;
        }, t.groups = function() {
          return o || m(), o;
        }, t;
      }, e.layout.force = function() {
        var t = {}, n = e.dispatch("start", "tick", "end"), o, i = [1, 1], a, l, d = 0.9, f = Sm, p = km, m = -30, g = xm, v = 0.1, y = 0.64, C = [], O = [], E, k, M;
        function I(N) {
          return function(X, Y, V, j) {
            if (X.point !== N) {
              var at = X.cx - N.x, dt = X.cy - N.y, Mt = j - Y, yt = at * at + dt * dt;
              if (Mt * Mt / y < yt) {
                if (yt < g) {
                  var kt = X.charge / yt;
                  N.px -= at * kt, N.py -= dt * kt;
                }
                return !0;
              }
              if (X.point && yt && yt < g) {
                var kt = X.pointCharge / yt;
                N.px -= at * kt, N.py -= dt * kt;
              }
            }
            return !X.charge;
          };
        }
        t.tick = function() {
          if ((l *= 0.99) < 5e-3)
            return o = null, n.end({
              type: "end",
              alpha: l = 0
            }), !0;
          var N = C.length, X = O.length, Y, V, j, at, dt, Mt, yt, kt, Z;
          for (V = 0; V < X; ++V)
            j = O[V], at = j.source, dt = j.target, kt = dt.x - at.x, Z = dt.y - at.y, (Mt = kt * kt + Z * Z) && (Mt = l * k[V] * ((Mt = Math.sqrt(Mt)) - E[V]) / Mt, kt *= Mt, Z *= Mt, dt.x -= kt * (yt = at.weight + dt.weight ? at.weight / (at.weight + dt.weight) : 0.5), dt.y -= Z * yt, at.x += kt * (yt = 1 - yt), at.y += Z * yt);
          if ((yt = l * v) && (kt = i[0] / 2, Z = i[1] / 2, V = -1, yt))
            for (; ++V < N; )
              j = C[V], j.x += (kt - j.x) * yt, j.y += (Z - j.y) * yt;
          if (m)
            for (ou(Y = e.geom.quadtree(C), l, M), V = -1; ++V < N; )
              (j = C[V]).fixed || Y.visit(I(j));
          for (V = -1; ++V < N; )
            j = C[V], j.fixed ? (j.x = j.px, j.y = j.py) : (j.x -= (j.px - (j.px = j.x)) * d, j.y -= (j.py - (j.py = j.y)) * d);
          n.tick({
            type: "tick",
            alpha: l
          });
        }, t.nodes = function(N) {
          return arguments.length ? (C = N, t) : C;
        }, t.links = function(N) {
          return arguments.length ? (O = N, t) : O;
        }, t.size = function(N) {
          return arguments.length ? (i = N, t) : i;
        }, t.linkDistance = function(N) {
          return arguments.length ? (f = typeof N == "function" ? N : +N, t) : f;
        }, t.distance = t.linkDistance, t.linkStrength = function(N) {
          return arguments.length ? (p = typeof N == "function" ? N : +N, t) : p;
        }, t.friction = function(N) {
          return arguments.length ? (d = +N, t) : d;
        }, t.charge = function(N) {
          return arguments.length ? (m = typeof N == "function" ? N : +N, t) : m;
        }, t.chargeDistance = function(N) {
          return arguments.length ? (g = N * N, t) : Math.sqrt(g);
        }, t.gravity = function(N) {
          return arguments.length ? (v = +N, t) : v;
        }, t.theta = function(N) {
          return arguments.length ? (y = N * N, t) : Math.sqrt(y);
        }, t.alpha = function(N) {
          return arguments.length ? (N = +N, l ? N > 0 ? l = N : (o.c = null, o.t = NaN, o = null, n.end({
            type: "end",
            alpha: l = 0
          })) : N > 0 && (n.start({
            type: "start",
            alpha: l = N
          }), o = ci(t.tick)), t) : l;
        }, t.start = function() {
          var N, X = C.length, Y = O.length, V = i[0], j = i[1], at, dt;
          for (N = 0; N < X; ++N)
            (dt = C[N]).index = N, dt.weight = 0;
          for (N = 0; N < Y; ++N)
            dt = O[N], typeof dt.source == "number" && (dt.source = C[dt.source]), typeof dt.target == "number" && (dt.target = C[dt.target]), ++dt.source.weight, ++dt.target.weight;
          for (N = 0; N < X; ++N)
            dt = C[N], isNaN(dt.x) && (dt.x = Mt("x", V)), isNaN(dt.y) && (dt.y = Mt("y", j)), isNaN(dt.px) && (dt.px = dt.x), isNaN(dt.py) && (dt.py = dt.y);
          if (E = [], typeof f == "function") for (N = 0; N < Y; ++N) E[N] = +f.call(this, O[N], N);
          else for (N = 0; N < Y; ++N) E[N] = f;
          if (k = [], typeof p == "function") for (N = 0; N < Y; ++N) k[N] = +p.call(this, O[N], N);
          else for (N = 0; N < Y; ++N) k[N] = p;
          if (M = [], typeof m == "function") for (N = 0; N < X; ++N) M[N] = +m.call(this, C[N], N);
          else for (N = 0; N < X; ++N) M[N] = m;
          function Mt(yt, kt) {
            if (!at) {
              for (at = new Array(X), bt = 0; bt < X; ++bt)
                at[bt] = [];
              for (bt = 0; bt < Y; ++bt) {
                var Z = O[bt];
                at[Z.source.index].push(Z.target), at[Z.target.index].push(Z.source);
              }
            }
            for (var ut = at[N], bt = -1, tt = ut.length, ht; ++bt < tt; ) if (!isNaN(ht = ut[bt][yt])) return ht;
            return Math.random() * kt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (a || (a = e.behavior.drag().origin(jt).on("dragstart.force", vm).on("drag.force", T).on("dragend.force", ym)), !arguments.length) return a;
          this.on("mouseover.force", wm).on("mouseout.force", Em).call(a);
        };
        function T(N) {
          N.px = e.event.x, N.py = e.event.y, t.resume();
        }
        return e.rebind(t, n, "on");
      };
      function vm(t) {
        t.fixed |= 2;
      }
      function ym(t) {
        t.fixed &= -7;
      }
      function wm(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function Em(t) {
        t.fixed &= -5;
      }
      function ou(t, n, o) {
        var i = 0, a = 0;
        if (t.charge = 0, !t.leaf)
          for (var l = t.nodes, d = l.length, f = -1, p; ++f < d; )
            p = l[f], p != null && (ou(p, n, o), t.charge += p.charge, i += p.charge * p.cx, a += p.charge * p.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var m = n * o[t.point.index];
          t.charge += t.pointCharge = m, i += m * t.point.x, a += m * t.point.y;
        }
        t.cx = i / t.charge, t.cy = a / t.charge;
      }
      var Sm = 20, km = 1, xm = 1 / 0;
      e.layout.hierarchy = function() {
        var t = Am, n = Cm, o = Mm;
        function i(a) {
          var l = [a], d = [], f;
          for (a.depth = 0; (f = l.pop()) != null; )
            if (d.push(f), (m = n.call(i, f, f.depth)) && (p = m.length)) {
              for (var p, m, g; --p >= 0; )
                l.push(g = m[p]), g.parent = f, g.depth = f.depth + 1;
              o && (f.value = 0), f.children = m;
            } else
              o && (f.value = +o.call(i, f, f.depth) || 0), delete f.children;
          return Xn(a, function(v) {
            var y, C;
            t && (y = v.children) && y.sort(t), o && (C = v.parent) && (C.value += v.value);
          }), d;
        }
        return i.sort = function(a) {
          return arguments.length ? (t = a, i) : t;
        }, i.children = function(a) {
          return arguments.length ? (n = a, i) : n;
        }, i.value = function(a) {
          return arguments.length ? (o = a, i) : o;
        }, i.revalue = function(a) {
          return o && (Do(a, function(l) {
            l.children && (l.value = 0);
          }), Xn(a, function(l) {
            var d;
            l.children || (l.value = +o.call(i, l, l.depth) || 0), (d = l.parent) && (d.value += l.value);
          })), a;
        }, i;
      };
      function Lo(t, n) {
        return e.rebind(t, n, "sort", "children", "value"), t.nodes = t, t.links = Tm, t;
      }
      function Do(t, n) {
        for (var o = [t]; (t = o.pop()) != null; )
          if (n(t), (a = t.children) && (i = a.length))
            for (var i, a; --i >= 0; ) o.push(a[i]);
      }
      function Xn(t, n) {
        for (var o = [t], i = []; (t = o.pop()) != null; )
          if (i.push(t), (d = t.children) && (l = d.length))
            for (var a = -1, l, d; ++a < l; ) o.push(d[a]);
        for (; (t = i.pop()) != null; )
          n(t);
      }
      function Cm(t) {
        return t.children;
      }
      function Mm(t) {
        return t.value;
      }
      function Am(t, n) {
        return n.value - t.value;
      }
      function Tm(t) {
        return e.merge(t.map(function(n) {
          return (n.children || []).map(function(o) {
            return {
              source: n,
              target: o
            };
          });
        }));
      }
      e.layout.partition = function() {
        var t = e.layout.hierarchy(), n = [1, 1];
        function o(l, d, f, p) {
          var m = l.children;
          if (l.x = d, l.y = l.depth * p, l.dx = f, l.dy = p, m && (v = m.length)) {
            var g = -1, v, y, C;
            for (f = l.value ? f / l.value : 0; ++g < v; )
              o(y = m[g], d, C = y.value * f, p), d += C;
          }
        }
        function i(l) {
          var d = l.children, f = 0;
          if (d && (m = d.length))
            for (var p = -1, m; ++p < m; ) f = Math.max(f, i(d[p]));
          return 1 + f;
        }
        function a(l, d) {
          var f = t.call(this, l, d);
          return o(f[0], 0, n[0], n[1] / i(f[0])), f;
        }
        return a.size = function(l) {
          return arguments.length ? (n = l, a) : n;
        }, Lo(a, t);
      }, e.layout.pie = function() {
        var t = Number, n = iu, o = 0, i = H, a = 0;
        function l(d) {
          var f = d.length, p = d.map(function(I, T) {
            return +t.call(l, I, T);
          }), m = +(typeof o == "function" ? o.apply(this, arguments) : o), g = (typeof i == "function" ? i.apply(this, arguments) : i) - m, v = Math.min(Math.abs(g) / f, +(typeof a == "function" ? a.apply(this, arguments) : a)), y = v * (g < 0 ? -1 : 1), C = e.sum(p), O = C ? (g - f * y) / C : 0, E = e.range(f), k = [], M;
          return n != null && E.sort(n === iu ? function(I, T) {
            return p[T] - p[I];
          } : function(I, T) {
            return n(d[I], d[T]);
          }), E.forEach(function(I) {
            k[I] = {
              data: d[I],
              value: M = p[I],
              startAngle: m,
              endAngle: m += M * O + y,
              padAngle: v
            };
          }), k;
        }
        return l.value = function(d) {
          return arguments.length ? (t = d, l) : t;
        }, l.sort = function(d) {
          return arguments.length ? (n = d, l) : n;
        }, l.startAngle = function(d) {
          return arguments.length ? (o = d, l) : o;
        }, l.endAngle = function(d) {
          return arguments.length ? (i = d, l) : i;
        }, l.padAngle = function(d) {
          return arguments.length ? (a = d, l) : a;
        }, l;
      };
      var iu = {};
      e.layout.stack = function() {
        var t = jt, n = ca, o = ua, i = Pm, a = Rm, l = Nm;
        function d(f, p) {
          if (!(O = f.length)) return f;
          var m = f.map(function(I, T) {
            return t.call(d, I, T);
          }), g = m.map(function(I) {
            return I.map(function(T, N) {
              return [a.call(d, T, N), l.call(d, T, N)];
            });
          }), v = n.call(d, g, p);
          m = e.permute(m, v), g = e.permute(g, v);
          var y = o.call(d, g, p), C = m[0].length, O, E, k, M;
          for (k = 0; k < C; ++k)
            for (i.call(d, m[0][k], M = y[k], g[0][k][1]), E = 1; E < O; ++E)
              i.call(d, m[E][k], M += g[E - 1][k][1], g[E][k][1]);
          return f;
        }
        return d.values = function(f) {
          return arguments.length ? (t = f, d) : t;
        }, d.order = function(f) {
          return arguments.length ? (n = typeof f == "function" ? f : Om.get(f) || ca, d) : n;
        }, d.offset = function(f) {
          return arguments.length ? (o = typeof f == "function" ? f : Im.get(f) || ua, d) : o;
        }, d.x = function(f) {
          return arguments.length ? (a = f, d) : a;
        }, d.y = function(f) {
          return arguments.length ? (l = f, d) : l;
        }, d.out = function(f) {
          return arguments.length ? (i = f, d) : i;
        }, d;
      };
      function Rm(t) {
        return t.x;
      }
      function Nm(t) {
        return t.y;
      }
      function Pm(t, n, o) {
        t.y0 = n, t.y = o;
      }
      var Om = e.map({
        "inside-out": function(t) {
          var n = t.length, o, i, a = t.map(Lm), l = t.map(Dm), d = e.range(n).sort(function(v, y) {
            return a[v] - a[y];
          }), f = 0, p = 0, m = [], g = [];
          for (o = 0; o < n; ++o)
            i = d[o], f < p ? (f += l[i], m.push(i)) : (p += l[i], g.push(i));
          return g.reverse().concat(m);
        },
        reverse: function(t) {
          return e.range(t.length).reverse();
        },
        default: ca
      }), Im = e.map({
        silhouette: function(t) {
          var n = t.length, o = t[0].length, i = [], a = 0, l, d, f, p = [];
          for (d = 0; d < o; ++d) {
            for (l = 0, f = 0; l < n; l++) f += t[l][d][1];
            f > a && (a = f), i.push(f);
          }
          for (d = 0; d < o; ++d)
            p[d] = (a - i[d]) / 2;
          return p;
        },
        wiggle: function(t) {
          var n = t.length, o = t[0], i = o.length, a, l, d, f, p, m, g, v, y, C = [];
          for (C[0] = v = y = 0, l = 1; l < i; ++l) {
            for (a = 0, f = 0; a < n; ++a) f += t[a][l][1];
            for (a = 0, p = 0, g = o[l][0] - o[l - 1][0]; a < n; ++a) {
              for (d = 0, m = (t[a][l][1] - t[a][l - 1][1]) / (2 * g); d < a; ++d)
                m += (t[d][l][1] - t[d][l - 1][1]) / g;
              p += m * t[a][l][1];
            }
            C[l] = v -= f ? p / f * g : 0, v < y && (y = v);
          }
          for (l = 0; l < i; ++l) C[l] -= y;
          return C;
        },
        expand: function(t) {
          var n = t.length, o = t[0].length, i = 1 / n, a, l, d, f = [];
          for (l = 0; l < o; ++l) {
            for (a = 0, d = 0; a < n; a++) d += t[a][l][1];
            if (d) for (a = 0; a < n; a++) t[a][l][1] /= d;
            else for (a = 0; a < n; a++) t[a][l][1] = i;
          }
          for (l = 0; l < o; ++l) f[l] = 0;
          return f;
        },
        zero: ua
      });
      function ca(t) {
        return e.range(t.length);
      }
      function ua(t) {
        for (var n = -1, o = t[0].length, i = []; ++n < o; ) i[n] = 0;
        return i;
      }
      function Lm(t) {
        for (var n = 1, o = 0, i = t[0][1], a, l = t.length; n < l; ++n)
          (a = t[n][1]) > i && (o = n, i = a);
        return o;
      }
      function Dm(t) {
        return t.reduce(Fm, 0);
      }
      function Fm(t, n) {
        return t + n[1];
      }
      e.layout.histogram = function() {
        var t = !0, n = Number, o = Um, i = $m;
        function a(l, y) {
          for (var f = [], p = l.map(n, this), m = o.call(this, p, y), g = i.call(this, m, p, y), v, y = -1, C = p.length, O = g.length - 1, E = t ? 1 : 1 / C, k; ++y < O; )
            v = f[y] = [], v.dx = g[y + 1] - (v.x = g[y]), v.y = 0;
          if (O > 0)
            for (y = -1; ++y < C; )
              k = p[y], k >= m[0] && k <= m[1] && (v = f[e.bisect(g, k, 1, O) - 1], v.y += E, v.push(l[y]));
          return f;
        }
        return a.value = function(l) {
          return arguments.length ? (n = l, a) : n;
        }, a.range = function(l) {
          return arguments.length ? (o = de(l), a) : o;
        }, a.bins = function(l) {
          return arguments.length ? (i = typeof l == "number" ? function(d) {
            return su(d, l);
          } : de(l), a) : i;
        }, a.frequency = function(l) {
          return arguments.length ? (t = !!l, a) : t;
        }, a;
      };
      function $m(t, n) {
        return su(t, Math.ceil(Math.log(n.length) / Math.LN2 + 1));
      }
      function su(t, n) {
        for (var o = -1, i = +t[0], a = (t[1] - i) / n, l = []; ++o <= n; ) l[o] = a * o + i;
        return l;
      }
      function Um(t) {
        return [e.min(t), e.max(t)];
      }
      e.layout.pack = function() {
        var t = e.layout.hierarchy().sort(zm), n = 0, o = [1, 1], i;
        function a(l, d) {
          var f = t.call(this, l, d), p = f[0], m = o[0], g = o[1], v = i == null ? Math.sqrt : typeof i == "function" ? i : function() {
            return i;
          };
          if (p.x = p.y = 0, Xn(p, function(C) {
            C.r = +v(C.value);
          }), Xn(p, cu), n) {
            var y = n * (i ? 1 : Math.max(2 * p.r / m, 2 * p.r / g)) / 2;
            Xn(p, function(C) {
              C.r += y;
            }), Xn(p, cu), Xn(p, function(C) {
              C.r -= y;
            });
          }
          return uu(p, m / 2, g / 2, i ? 1 : 1 / Math.max(2 * p.r / m, 2 * p.r / g)), f;
        }
        return a.size = function(l) {
          return arguments.length ? (o = l, a) : o;
        }, a.radius = function(l) {
          return arguments.length ? (i = l == null || typeof l == "function" ? l : +l, a) : i;
        }, a.padding = function(l) {
          return arguments.length ? (n = +l, a) : n;
        }, Lo(a, t);
      };
      function zm(t, n) {
        return t.value - n.value;
      }
      function fa(t, n) {
        var o = t._pack_next;
        t._pack_next = n, n._pack_prev = t, n._pack_next = o, o._pack_prev = n;
      }
      function au(t, n) {
        t._pack_next = n, n._pack_prev = t;
      }
      function lu(t, n) {
        var o = n.x - t.x, i = n.y - t.y, a = t.r + n.r;
        return 0.999 * a * a > o * o + i * i;
      }
      function cu(t) {
        if (!(n = t.children) || !(y = n.length)) return;
        var n, o = 1 / 0, i = -1 / 0, a = 1 / 0, l = -1 / 0, d, f, p, m, g, v, y;
        function C(N) {
          o = Math.min(N.x - N.r, o), i = Math.max(N.x + N.r, i), a = Math.min(N.y - N.r, a), l = Math.max(N.y + N.r, l);
        }
        if (n.forEach(Bm), d = n[0], d.x = -d.r, d.y = 0, C(d), y > 1 && (f = n[1], f.x = f.r, f.y = 0, C(f), y > 2))
          for (p = n[2], fu(d, f, p), C(p), fa(d, p), d._pack_prev = p, fa(p, f), f = d._pack_next, m = 3; m < y; m++) {
            fu(d, f, p = n[m]);
            var O = 0, E = 1, k = 1;
            for (g = f._pack_next; g !== f; g = g._pack_next, E++)
              if (lu(g, p)) {
                O = 1;
                break;
              }
            if (O == 1)
              for (v = d._pack_prev; v !== g._pack_prev && !lu(v, p); v = v._pack_prev, k++)
                ;
            O ? (E < k || E == k && f.r < d.r ? au(d, f = g) : au(d = v, f), m--) : (fa(d, p), f = p, C(p));
          }
        var M = (o + i) / 2, I = (a + l) / 2, T = 0;
        for (m = 0; m < y; m++)
          p = n[m], p.x -= M, p.y -= I, T = Math.max(T, p.r + Math.sqrt(p.x * p.x + p.y * p.y));
        t.r = T, n.forEach(jm);
      }
      function Bm(t) {
        t._pack_next = t._pack_prev = t;
      }
      function jm(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function uu(t, n, o, i) {
        var a = t.children;
        if (t.x = n += i * t.x, t.y = o += i * t.y, t.r *= i, a)
          for (var l = -1, d = a.length; ++l < d; ) uu(a[l], n, o, i);
      }
      function fu(t, n, o) {
        var i = t.r + o.r, a = n.x - t.x, l = n.y - t.y;
        if (i && (a || l)) {
          var d = n.r + o.r, f = a * a + l * l;
          d *= d, i *= i;
          var p = 0.5 + (i - d) / (2 * f), m = Math.sqrt(Math.max(0, 2 * d * (i + f) - (i -= f) * i - d * d)) / (2 * f);
          o.x = t.x + p * a + m * l, o.y = t.y + p * l - m * a;
        } else
          o.x = t.x + i, o.y = t.y;
      }
      e.layout.tree = function() {
        var t = e.layout.hierarchy().sort(null).value(null), n = du, o = [1, 1], i = null;
        function a(g, v) {
          var y = t.call(this, g, v), C = y[0], O = l(C);
          if (Xn(O, d), O.parent.m = -O.z, Do(O, f), i) Do(C, m);
          else {
            var E = C, k = C, M = C;
            Do(C, function(X) {
              X.x < E.x && (E = X), X.x > k.x && (k = X), X.depth > M.depth && (M = X);
            });
            var I = n(E, k) / 2 - E.x, T = o[0] / (k.x + n(k, E) / 2 + I), N = o[1] / (M.depth || 1);
            Do(C, function(X) {
              X.x = (X.x + I) * T, X.y = X.depth * N;
            });
          }
          return y;
        }
        function l(g) {
          for (var v = {
            A: null,
            children: [g]
          }, y = [v], C; (C = y.pop()) != null; )
            for (var O = C.children, E, k = 0, M = O.length; k < M; ++k)
              y.push((O[k] = E = {
                _: O[k],
                parent: C,
                children: (E = O[k].children) && E.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: k
              }).a = E);
          return v.children[0];
        }
        function d(g) {
          var v = g.children, y = g.parent.children, C = g.i ? y[g.i - 1] : null;
          if (v.length) {
            Hm(g);
            var O = (v[0].z + v[v.length - 1].z) / 2;
            C ? (g.z = C.z + n(g._, C._), g.m = g.z - O) : g.z = O;
          } else C && (g.z = C.z + n(g._, C._));
          g.parent.A = p(g, C, g.parent.A || y[0]);
        }
        function f(g) {
          g._.x = g.z + g.parent.m, g.m += g.parent.m;
        }
        function p(g, v, y) {
          if (v) {
            for (var C = g, O = g, E = v, k = C.parent.children[0], M = C.m, I = O.m, T = E.m, N = k.m, X; E = pa(E), C = da(C), E && C; )
              k = da(k), O = pa(O), O.a = g, X = E.z + T - C.z - M + n(E._, C._), X > 0 && (qm(Vm(E, g, y), g, X), M += X, I += X), T += E.m, M += C.m, N += k.m, I += O.m;
            E && !pa(O) && (O.t = E, O.m += T - I), C && !da(k) && (k.t = C, k.m += M - N, y = g);
          }
          return y;
        }
        function m(g) {
          g.x *= o[0], g.y = g.depth * o[1];
        }
        return a.separation = function(g) {
          return arguments.length ? (n = g, a) : n;
        }, a.size = function(g) {
          return arguments.length ? (i = (o = g) == null ? m : null, a) : i ? null : o;
        }, a.nodeSize = function(g) {
          return arguments.length ? (i = (o = g) == null ? null : m, a) : i ? o : null;
        }, Lo(a, t);
      };
      function du(t, n) {
        return t.parent == n.parent ? 1 : 2;
      }
      function da(t) {
        var n = t.children;
        return n.length ? n[0] : t.t;
      }
      function pa(t) {
        var n = t.children, o;
        return (o = n.length) ? n[o - 1] : t.t;
      }
      function qm(t, n, o) {
        var i = o / (n.i - t.i);
        n.c -= i, n.s += o, t.c += i, n.z += o, n.m += o;
      }
      function Hm(t) {
        for (var n = 0, o = 0, i = t.children, a = i.length, l; --a >= 0; )
          l = i[a], l.z += n, l.m += n, n += l.s + (o += l.c);
      }
      function Vm(t, n, o) {
        return t.a.parent === n.parent ? t.a : o;
      }
      e.layout.cluster = function() {
        var t = e.layout.hierarchy().sort(null).value(null), n = du, o = [1, 1], i = !1;
        function a(l, d) {
          var f = t.call(this, l, d), p = f[0], m, g = 0;
          Xn(p, function(E) {
            var k = E.children;
            k && k.length ? (E.x = Ym(k), E.y = Wm(k)) : (E.x = m ? g += n(E, m) : 0, E.y = 0, m = E);
          });
          var v = pu(p), y = hu(p), C = v.x - n(v, y) / 2, O = y.x + n(y, v) / 2;
          return Xn(p, i ? function(E) {
            E.x = (E.x - p.x) * o[0], E.y = (p.y - E.y) * o[1];
          } : function(E) {
            E.x = (E.x - C) / (O - C) * o[0], E.y = (1 - (p.y ? E.y / p.y : 1)) * o[1];
          }), f;
        }
        return a.separation = function(l) {
          return arguments.length ? (n = l, a) : n;
        }, a.size = function(l) {
          return arguments.length ? (i = (o = l) == null, a) : i ? null : o;
        }, a.nodeSize = function(l) {
          return arguments.length ? (i = (o = l) != null, a) : i ? o : null;
        }, Lo(a, t);
      };
      function Wm(t) {
        return 1 + e.max(t, function(n) {
          return n.y;
        });
      }
      function Ym(t) {
        return t.reduce(function(n, o) {
          return n + o.x;
        }, 0) / t.length;
      }
      function pu(t) {
        var n = t.children;
        return n && n.length ? pu(n[0]) : t;
      }
      function hu(t) {
        var n = t.children, o;
        return n && (o = n.length) ? hu(n[o - 1]) : t;
      }
      e.layout.treemap = function() {
        var t = e.layout.hierarchy(), n = Math.round, o = [1, 1], i = null, a = ha, l = !1, d, f = "squarify", p = 0.5 * (1 + Math.sqrt(5));
        function m(E, k) {
          for (var M = -1, I = E.length, T, N; ++M < I; )
            N = (T = E[M]).value * (k < 0 ? 0 : k), T.area = isNaN(N) || N <= 0 ? 0 : N;
        }
        function g(E) {
          var k = E.children;
          if (k && k.length) {
            var M = a(E), I = [], T = k.slice(), N, X = 1 / 0, Y, V = f === "slice" ? M.dx : f === "dice" ? M.dy : f === "slice-dice" ? E.depth & 1 ? M.dy : M.dx : Math.min(M.dx, M.dy), j;
            for (m(T, M.dx * M.dy / E.value), I.area = 0; (j = T.length) > 0; )
              I.push(N = T[j - 1]), I.area += N.area, f !== "squarify" || (Y = y(I, V)) <= X ? (T.pop(), X = Y) : (I.area -= I.pop().area, C(I, V, M, !1), V = Math.min(M.dx, M.dy), I.length = I.area = 0, X = 1 / 0);
            I.length && (C(I, V, M, !0), I.length = I.area = 0), k.forEach(g);
          }
        }
        function v(E) {
          var k = E.children;
          if (k && k.length) {
            var M = a(E), I = k.slice(), T, N = [];
            for (m(I, M.dx * M.dy / E.value), N.area = 0; T = I.pop(); )
              N.push(T), N.area += T.area, T.z != null && (C(N, T.z ? M.dx : M.dy, M, !I.length), N.length = N.area = 0);
            k.forEach(v);
          }
        }
        function y(E, k) {
          for (var M = E.area, I, T = 0, N = 1 / 0, X = -1, Y = E.length; ++X < Y; )
            (I = E[X].area) && (I < N && (N = I), I > T && (T = I));
          return M *= M, k *= k, M ? Math.max(k * T * p / M, M / (k * N * p)) : 1 / 0;
        }
        function C(E, k, M, I) {
          var T = -1, N = E.length, X = M.x, Y = M.y, V = k ? n(E.area / k) : 0, j;
          if (k == M.dx) {
            for ((I || V > M.dy) && (V = M.dy); ++T < N; )
              j = E[T], j.x = X, j.y = Y, j.dy = V, X += j.dx = Math.min(M.x + M.dx - X, V ? n(j.area / V) : 0);
            j.z = !0, j.dx += M.x + M.dx - X, M.y += V, M.dy -= V;
          } else {
            for ((I || V > M.dx) && (V = M.dx); ++T < N; )
              j = E[T], j.x = X, j.y = Y, j.dx = V, Y += j.dy = Math.min(M.y + M.dy - Y, V ? n(j.area / V) : 0);
            j.z = !1, j.dy += M.y + M.dy - Y, M.x += V, M.dx -= V;
          }
        }
        function O(E) {
          var k = d || t(E), M = k[0];
          return M.x = M.y = 0, M.value ? (M.dx = o[0], M.dy = o[1]) : M.dx = M.dy = 0, d && t.revalue(M), m([M], M.dx * M.dy / M.value), (d ? v : g)(M), l && (d = k), k;
        }
        return O.size = function(E) {
          return arguments.length ? (o = E, O) : o;
        }, O.padding = function(E) {
          if (!arguments.length) return i;
          function k(T) {
            var N = E.call(O, T, T.depth);
            return N == null ? ha(T) : mu(T, typeof N == "number" ? [N, N, N, N] : N);
          }
          function M(T) {
            return mu(T, E);
          }
          var I;
          return a = (i = E) == null ? ha : (I = typeof E) == "function" ? k : (I === "number" && (E = [E, E, E, E]), M), O;
        }, O.round = function(E) {
          return arguments.length ? (n = E ? Math.round : Number, O) : n != Number;
        }, O.sticky = function(E) {
          return arguments.length ? (l = E, d = null, O) : l;
        }, O.ratio = function(E) {
          return arguments.length ? (p = E, O) : p;
        }, O.mode = function(E) {
          return arguments.length ? (f = E + "", O) : f;
        }, Lo(O, t);
      };
      function ha(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function mu(t, n) {
        var o = t.x + n[3], i = t.y + n[0], a = t.dx - n[1] - n[3], l = t.dy - n[0] - n[2];
        return a < 0 && (o += a / 2, a = 0), l < 0 && (i += l / 2, l = 0), {
          x: o,
          y: i,
          dx: a,
          dy: l
        };
      }
      e.random = {
        normal: function(t, n) {
          var o = arguments.length;
          return o < 2 && (n = 1), o < 1 && (t = 0), function() {
            var i, a, l;
            do
              i = Math.random() * 2 - 1, a = Math.random() * 2 - 1, l = i * i + a * a;
            while (!l || l > 1);
            return t + n * i * Math.sqrt(-2 * Math.log(l) / l);
          };
        },
        logNormal: function() {
          var t = e.random.normal.apply(e, arguments);
          return function() {
            return Math.exp(t());
          };
        },
        bates: function(t) {
          var n = e.random.irwinHall(t);
          return function() {
            return n() / t;
          };
        },
        irwinHall: function(t) {
          return function() {
            for (var n = 0, o = 0; o < t; o++) n += Math.random();
            return n;
          };
        }
      }, e.scale = {};
      function co(t) {
        var n = t[0], o = t[t.length - 1];
        return n < o ? [n, o] : [o, n];
      }
      function Li(t) {
        return t.rangeExtent ? t.rangeExtent() : co(t.range());
      }
      function Km(t, n, o, i) {
        var a = o(t[0], t[1]), l = i(n[0], n[1]);
        return function(d) {
          return l(a(d));
        };
      }
      function Di(t, n) {
        var o = 0, i = t.length - 1, a = t[o], l = t[i], d;
        return l < a && (d = o, o = i, i = d, d = a, a = l, l = d), t[o] = n.floor(a), t[i] = n.ceil(l), t;
      }
      function gu(t) {
        return t ? {
          floor: function(n) {
            return Math.floor(n / t) * t;
          },
          ceil: function(n) {
            return Math.ceil(n / t) * t;
          }
        } : Xm;
      }
      var Xm = {
        floor: jt,
        ceil: jt
      };
      function Gm(t, n, o, i) {
        var a = [], l = [], d = 0, f = Math.min(t.length, n.length) - 1;
        for (t[f] < t[0] && (t = t.slice().reverse(), n = n.slice().reverse()); ++d <= f; )
          a.push(o(t[d - 1], t[d])), l.push(i(n[d - 1], n[d]));
        return function(p) {
          var m = e.bisect(t, p, 1, f) - 1;
          return l[m](a[m](p));
        };
      }
      e.scale.linear = function() {
        return bu([0, 1], [0, 1], Or, !1);
      };
      function bu(t, n, o, i) {
        var a, l;
        function d() {
          var p = Math.min(t.length, n.length) > 2 ? Gm : Km, m = i ? gm : mm;
          return a = p(t, n, m, o), l = p(n, t, m, Or), f;
        }
        function f(p) {
          return a(p);
        }
        return f.invert = function(p) {
          return l(p);
        }, f.domain = function(p) {
          return arguments.length ? (t = p.map(Number), d()) : t;
        }, f.range = function(p) {
          return arguments.length ? (n = p, d()) : n;
        }, f.rangeRound = function(p) {
          return f.range(p).interpolate(Qc);
        }, f.clamp = function(p) {
          return arguments.length ? (i = p, d()) : i;
        }, f.interpolate = function(p) {
          return arguments.length ? (o = p, d()) : o;
        }, f.ticks = function(p) {
          return ga(t, p);
        }, f.tickFormat = function(p, m) {
          return ba(t, p, m);
        }, f.nice = function(p) {
          return _u(t, p), d();
        }, f.copy = function() {
          return bu(t, n, o, i);
        }, d();
      }
      function ma(t, n) {
        return e.rebind(t, n, "range", "rangeRound", "interpolate", "clamp");
      }
      function _u(t, n) {
        return Di(t, gu(uo(t, n)[2])), Di(t, gu(uo(t, n)[2])), t;
      }
      function uo(t, n) {
        n == null && (n = 10);
        var o = co(t), i = o[1] - o[0], a = Math.pow(10, Math.floor(Math.log(i / n) / Math.LN10)), l = n / i * a;
        return l <= 0.15 ? a *= 10 : l <= 0.35 ? a *= 5 : l <= 0.75 && (a *= 2), o[0] = Math.ceil(o[0] / a) * a, o[1] = Math.floor(o[1] / a) * a + a * 0.5, o[2] = a, o;
      }
      function ga(t, n) {
        return e.range.apply(e, uo(t, n));
      }
      function ba(t, n, o) {
        var i = uo(t, n);
        if (o) {
          var a = Yl.exec(o);
          if (a.shift(), a[8] === "s") {
            var l = e.formatPrefix(Math.max(L(i[0]), L(i[1])));
            return a[7] || (a[7] = "." + Fi(l.scale(i[2]))), a[8] = "f", o = e.format(a.join("")), function(d) {
              return o(l.scale(d)) + l.symbol;
            };
          }
          a[7] || (a[7] = "." + Qm(a[8], i)), o = a.join("");
        } else
          o = ",." + Fi(i[2]) + "f";
        return e.format(o);
      }
      var Jm = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Fi(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Qm(t, n) {
        var o = Fi(n[2]);
        return t in Jm ? Math.abs(o - Fi(Math.max(L(n[0]), L(n[1])))) + +(t !== "e") : o - (t === "%") * 2;
      }
      e.scale.log = function() {
        return vu(e.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function vu(t, n, o, i) {
        function a(f) {
          return (o ? Math.log(f < 0 ? 0 : f) : -Math.log(f > 0 ? 0 : -f)) / Math.log(n);
        }
        function l(f) {
          return o ? Math.pow(n, f) : -Math.pow(n, -f);
        }
        function d(f) {
          return t(a(f));
        }
        return d.invert = function(f) {
          return l(t.invert(f));
        }, d.domain = function(f) {
          return arguments.length ? (o = f[0] >= 0, t.domain((i = f.map(Number)).map(a)), d) : i;
        }, d.base = function(f) {
          return arguments.length ? (n = +f, t.domain(i.map(a)), d) : n;
        }, d.nice = function() {
          var f = Di(i.map(a), o ? Math : Zm);
          return t.domain(f), i = f.map(l), d;
        }, d.ticks = function() {
          var f = co(i), p = [], m = f[0], g = f[1], v = Math.floor(a(m)), y = Math.ceil(a(g)), C = n % 1 ? 2 : n;
          if (isFinite(y - v)) {
            if (o) {
              for (; v < y; v++) for (var O = 1; O < C; O++) p.push(l(v) * O);
              p.push(l(v));
            } else
              for (p.push(l(v)); v++ < y; ) for (var O = C - 1; O > 0; O--) p.push(l(v) * O);
            for (v = 0; p[v] < m; v++)
              ;
            for (y = p.length; p[y - 1] > g; y--)
              ;
            p = p.slice(v, y);
          }
          return p;
        }, d.tickFormat = function(f, p) {
          if (!arguments.length) return yu;
          arguments.length < 2 ? p = yu : typeof p != "function" && (p = e.format(p));
          var m = Math.max(1, n * f / d.ticks().length);
          return function(g) {
            var v = g / l(Math.round(a(g)));
            return v * n < n - 0.5 && (v *= n), v <= m ? p(g) : "";
          };
        }, d.copy = function() {
          return vu(t.copy(), n, o, i);
        }, ma(d, t);
      }
      var yu = e.format(".0e"), Zm = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      e.scale.pow = function() {
        return wu(e.scale.linear(), 1, [0, 1]);
      };
      function wu(t, n, o) {
        var i = $i(n), a = $i(1 / n);
        function l(d) {
          return t(i(d));
        }
        return l.invert = function(d) {
          return a(t.invert(d));
        }, l.domain = function(d) {
          return arguments.length ? (t.domain((o = d.map(Number)).map(i)), l) : o;
        }, l.ticks = function(d) {
          return ga(o, d);
        }, l.tickFormat = function(d, f) {
          return ba(o, d, f);
        }, l.nice = function(d) {
          return l.domain(_u(o, d));
        }, l.exponent = function(d) {
          return arguments.length ? (i = $i(n = d), a = $i(1 / n), t.domain(o.map(i)), l) : n;
        }, l.copy = function() {
          return wu(t.copy(), n, o);
        }, ma(l, t);
      }
      function $i(t) {
        return function(n) {
          return n < 0 ? -Math.pow(-n, t) : Math.pow(n, t);
        };
      }
      e.scale.sqrt = function() {
        return e.scale.pow().exponent(0.5);
      }, e.scale.ordinal = function() {
        return Eu([], {
          t: "range",
          a: [[]]
        });
      };
      function Eu(t, n) {
        var o, i, a;
        function l(f) {
          return i[((o.get(f) || (n.t === "range" ? o.set(f, t.push(f)) : NaN)) - 1) % i.length];
        }
        function d(f, p) {
          return e.range(t.length).map(function(m) {
            return f + p * m;
          });
        }
        return l.domain = function(f) {
          if (!arguments.length) return t;
          t = [], o = new ot();
          for (var p = -1, m = f.length, g; ++p < m; ) o.has(g = f[p]) || o.set(g, t.push(g));
          return l[n.t].apply(l, n.a);
        }, l.range = function(f) {
          return arguments.length ? (i = f, a = 0, n = {
            t: "range",
            a: arguments
          }, l) : i;
        }, l.rangePoints = function(f, p) {
          arguments.length < 2 && (p = 0);
          var m = f[0], g = f[1], v = t.length < 2 ? (m = (m + g) / 2, 0) : (g - m) / (t.length - 1 + p);
          return i = d(m + v * p / 2, v), a = 0, n = {
            t: "rangePoints",
            a: arguments
          }, l;
        }, l.rangeRoundPoints = function(f, p) {
          arguments.length < 2 && (p = 0);
          var m = f[0], g = f[1], v = t.length < 2 ? (m = g = Math.round((m + g) / 2), 0) : (g - m) / (t.length - 1 + p) | 0;
          return i = d(m + Math.round(v * p / 2 + (g - m - (t.length - 1 + p) * v) / 2), v), a = 0, n = {
            t: "rangeRoundPoints",
            a: arguments
          }, l;
        }, l.rangeBands = function(f, p, m) {
          arguments.length < 2 && (p = 0), arguments.length < 3 && (m = p);
          var g = f[1] < f[0], v = f[g - 0], y = f[1 - g], C = (y - v) / (t.length - p + 2 * m);
          return i = d(v + C * m, C), g && i.reverse(), a = C * (1 - p), n = {
            t: "rangeBands",
            a: arguments
          }, l;
        }, l.rangeRoundBands = function(f, p, m) {
          arguments.length < 2 && (p = 0), arguments.length < 3 && (m = p);
          var g = f[1] < f[0], v = f[g - 0], y = f[1 - g], C = Math.floor((y - v) / (t.length - p + 2 * m));
          return i = d(v + Math.round((y - v - (t.length - p) * C) / 2), C), g && i.reverse(), a = Math.round(C * (1 - p)), n = {
            t: "rangeRoundBands",
            a: arguments
          }, l;
        }, l.rangeBand = function() {
          return a;
        }, l.rangeExtent = function() {
          return co(n.a[0]);
        }, l.copy = function() {
          return Eu(t, n);
        }, l.domain(t);
      }
      e.scale.category10 = function() {
        return e.scale.ordinal().range(tg);
      }, e.scale.category20 = function() {
        return e.scale.ordinal().range(eg);
      }, e.scale.category20b = function() {
        return e.scale.ordinal().range(ng);
      }, e.scale.category20c = function() {
        return e.scale.ordinal().range(rg);
      };
      var tg = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(ei), eg = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(ei), ng = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(ei), rg = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(ei);
      e.scale.quantile = function() {
        return Su([], []);
      };
      function Su(t, n) {
        var o;
        function i() {
          var l = 0, d = n.length;
          for (o = []; ++l < d; ) o[l - 1] = e.quantile(t, l / d);
          return a;
        }
        function a(l) {
          if (!isNaN(l = +l)) return n[e.bisect(o, l)];
        }
        return a.domain = function(l) {
          return arguments.length ? (t = l.map(Q).filter(rt).sort(D), i()) : t;
        }, a.range = function(l) {
          return arguments.length ? (n = l, i()) : n;
        }, a.quantiles = function() {
          return o;
        }, a.invertExtent = function(l) {
          return l = n.indexOf(l), l < 0 ? [NaN, NaN] : [l > 0 ? o[l - 1] : t[0], l < o.length ? o[l] : t[t.length - 1]];
        }, a.copy = function() {
          return Su(t, n);
        }, i();
      }
      e.scale.quantize = function() {
        return ku(0, 1, [0, 1]);
      };
      function ku(t, n, o) {
        var i, a;
        function l(f) {
          return o[Math.max(0, Math.min(a, Math.floor(i * (f - t))))];
        }
        function d() {
          return i = o.length / (n - t), a = o.length - 1, l;
        }
        return l.domain = function(f) {
          return arguments.length ? (t = +f[0], n = +f[f.length - 1], d()) : [t, n];
        }, l.range = function(f) {
          return arguments.length ? (o = f, d()) : o;
        }, l.invertExtent = function(f) {
          return f = o.indexOf(f), f = f < 0 ? NaN : f / i + t, [f, f + 1 / i];
        }, l.copy = function() {
          return ku(t, n, o);
        }, d();
      }
      e.scale.threshold = function() {
        return xu([0.5], [0, 1]);
      };
      function xu(t, n) {
        function o(i) {
          if (i <= i) return n[e.bisect(t, i)];
        }
        return o.domain = function(i) {
          return arguments.length ? (t = i, o) : t;
        }, o.range = function(i) {
          return arguments.length ? (n = i, o) : n;
        }, o.invertExtent = function(i) {
          return i = n.indexOf(i), [t[i - 1], t[i]];
        }, o.copy = function() {
          return xu(t, n);
        }, o;
      }
      e.scale.identity = function() {
        return Cu([0, 1]);
      };
      function Cu(t) {
        function n(o) {
          return +o;
        }
        return n.invert = n, n.domain = n.range = function(o) {
          return arguments.length ? (t = o.map(n), n) : t;
        }, n.ticks = function(o) {
          return ga(t, o);
        }, n.tickFormat = function(o, i) {
          return ba(t, o, i);
        }, n.copy = function() {
          return Cu(t);
        }, n;
      }
      e.svg = {};
      function og() {
        return 0;
      }
      e.svg.arc = function() {
        var t = ig, n = sg, o = og, i = Ui, a = Mu, l = Au, d = ag;
        function f() {
          var m = Math.max(0, +t.apply(this, arguments)), g = Math.max(0, +n.apply(this, arguments)), v = a.apply(this, arguments) - J, y = l.apply(this, arguments) - J, C = Math.abs(y - v), O = v > y ? 0 : 1;
          if (g < m && (E = g, g = m, m = E), C >= pt) return p(g, O) + (m ? p(m, 1 - O) : "") + "Z";
          var E, k, M, I, T = 0, N = 0, X, Y, V, j, at, dt, Mt, yt, kt = [];
          if ((I = (+d.apply(this, arguments) || 0) / 2) && (M = i === Ui ? Math.sqrt(m * m + g * g) : +i.apply(this, arguments), O || (N *= -1), g && (N = se(M / g * Math.sin(I))), m && (T = se(M / m * Math.sin(I)))), g) {
            X = g * Math.cos(v + N), Y = g * Math.sin(v + N), V = g * Math.cos(y - N), j = g * Math.sin(y - N);
            var Z = Math.abs(y - v - 2 * N) <= qt ? 0 : 1;
            if (N && zi(X, Y, V, j) === O ^ Z) {
              var ut = (v + y) / 2;
              X = g * Math.cos(ut), Y = g * Math.sin(ut), V = j = null;
            }
          } else
            X = Y = 0;
          if (m) {
            at = m * Math.cos(y - T), dt = m * Math.sin(y - T), Mt = m * Math.cos(v + T), yt = m * Math.sin(v + T);
            var bt = Math.abs(v - y + 2 * T) <= qt ? 0 : 1;
            if (T && zi(at, dt, Mt, yt) === 1 - O ^ bt) {
              var tt = (v + y) / 2;
              at = m * Math.cos(tt), dt = m * Math.sin(tt), Mt = yt = null;
            }
          } else
            at = dt = 0;
          if (C > At && (E = Math.min(Math.abs(g - m) / 2, +o.apply(this, arguments))) > 1e-3) {
            k = m < g ^ O ? 0 : 1;
            var ht = E, Nt = E;
            if (C < qt) {
              var zt = Mt == null ? [at, dt] : V == null ? [X, Y] : ea([X, Y], [Mt, yt], [V, j], [at, dt]), Wt = X - zt[0], oe = Y - zt[1], he = V - zt[0], cn = j - zt[1], mn = 1 / Math.sin(Math.acos((Wt * he + oe * cn) / (Math.sqrt(Wt * Wt + oe * oe) * Math.sqrt(he * he + cn * cn))) / 2), un = Math.sqrt(zt[0] * zt[0] + zt[1] * zt[1]);
              Nt = Math.min(E, (m - un) / (mn - 1)), ht = Math.min(E, (g - un) / (mn + 1));
            }
            if (V != null) {
              var Sn = Bi(Mt == null ? [at, dt] : [Mt, yt], [X, Y], g, ht, O), on = Bi([V, j], [at, dt], g, ht, O);
              E === ht ? kt.push("M", Sn[0], "A", ht, ",", ht, " 0 0,", k, " ", Sn[1], "A", g, ",", g, " 0 ", 1 - O ^ zi(Sn[1][0], Sn[1][1], on[1][0], on[1][1]), ",", O, " ", on[1], "A", ht, ",", ht, " 0 0,", k, " ", on[0]) : kt.push("M", Sn[0], "A", ht, ",", ht, " 0 1,", k, " ", on[0]);
            } else
              kt.push("M", X, ",", Y);
            if (Mt != null) {
              var kn = Bi([X, Y], [Mt, yt], m, -Nt, O), Dr = Bi([at, dt], V == null ? [X, Y] : [V, j], m, -Nt, O);
              E === Nt ? kt.push("L", Dr[0], "A", Nt, ",", Nt, " 0 0,", k, " ", Dr[1], "A", m, ",", m, " 0 ", O ^ zi(Dr[1][0], Dr[1][1], kn[1][0], kn[1][1]), ",", 1 - O, " ", kn[1], "A", Nt, ",", Nt, " 0 0,", k, " ", kn[0]) : kt.push("L", Dr[0], "A", Nt, ",", Nt, " 0 0,", k, " ", kn[0]);
            } else
              kt.push("L", at, ",", dt);
          } else
            kt.push("M", X, ",", Y), V != null && kt.push("A", g, ",", g, " 0 ", Z, ",", O, " ", V, ",", j), kt.push("L", at, ",", dt), Mt != null && kt.push("A", m, ",", m, " 0 ", bt, ",", 1 - O, " ", Mt, ",", yt);
          return kt.push("Z"), kt.join("");
        }
        function p(m, g) {
          return "M0," + m + "A" + m + "," + m + " 0 1," + g + " 0," + -m + "A" + m + "," + m + " 0 1," + g + " 0," + m;
        }
        return f.innerRadius = function(m) {
          return arguments.length ? (t = de(m), f) : t;
        }, f.outerRadius = function(m) {
          return arguments.length ? (n = de(m), f) : n;
        }, f.cornerRadius = function(m) {
          return arguments.length ? (o = de(m), f) : o;
        }, f.padRadius = function(m) {
          return arguments.length ? (i = m == Ui ? Ui : de(m), f) : i;
        }, f.startAngle = function(m) {
          return arguments.length ? (a = de(m), f) : a;
        }, f.endAngle = function(m) {
          return arguments.length ? (l = de(m), f) : l;
        }, f.padAngle = function(m) {
          return arguments.length ? (d = de(m), f) : d;
        }, f.centroid = function() {
          var m = (+t.apply(this, arguments) + +n.apply(this, arguments)) / 2, g = (+a.apply(this, arguments) + +l.apply(this, arguments)) / 2 - J;
          return [Math.cos(g) * m, Math.sin(g) * m];
        }, f;
      };
      var Ui = "auto";
      function ig(t) {
        return t.innerRadius;
      }
      function sg(t) {
        return t.outerRadius;
      }
      function Mu(t) {
        return t.startAngle;
      }
      function Au(t) {
        return t.endAngle;
      }
      function ag(t) {
        return t && t.padAngle;
      }
      function zi(t, n, o, i) {
        return (t - o) * n - (n - i) * t > 0 ? 0 : 1;
      }
      function Bi(t, n, o, i, a) {
        var l = t[0] - n[0], d = t[1] - n[1], f = (a ? i : -i) / Math.sqrt(l * l + d * d), p = f * d, m = -f * l, g = t[0] + p, v = t[1] + m, y = n[0] + p, C = n[1] + m, O = (g + y) / 2, E = (v + C) / 2, k = y - g, M = C - v, I = k * k + M * M, T = o - i, N = g * C - y * v, X = (M < 0 ? -1 : 1) * Math.sqrt(Math.max(0, T * T * I - N * N)), Y = (N * M - k * X) / I, V = (-N * k - M * X) / I, j = (N * M + k * X) / I, at = (-N * k + M * X) / I, dt = Y - O, Mt = V - E, yt = j - O, kt = at - E;
        return dt * dt + Mt * Mt > yt * yt + kt * kt && (Y = j, V = at), [[Y - p, V - m], [Y * o / T, V * o / T]];
      }
      function Tu(t) {
        var n = ro, o = To, i = Co, a = jn, l = a.key, d = 0.7;
        function f(p) {
          var m = [], g = [], v = -1, y = p.length, C, O = de(n), E = de(o);
          function k() {
            m.push("M", a(t(g), d));
          }
          for (; ++v < y; )
            i.call(this, C = p[v], v) ? g.push([+O.call(this, C, v), +E.call(this, C, v)]) : g.length && (k(), g = []);
          return g.length && k(), m.length ? m.join("") : null;
        }
        return f.x = function(p) {
          return arguments.length ? (n = p, f) : n;
        }, f.y = function(p) {
          return arguments.length ? (o = p, f) : o;
        }, f.defined = function(p) {
          return arguments.length ? (i = p, f) : i;
        }, f.interpolate = function(p) {
          return arguments.length ? (typeof p == "function" ? l = a = p : l = (a = _a.get(p) || jn).key, f) : l;
        }, f.tension = function(p) {
          return arguments.length ? (d = p, f) : d;
        }, f;
      }
      e.svg.line = function() {
        return Tu(jt);
      };
      var _a = e.map({
        linear: jn,
        "linear-closed": Ru,
        step: lg,
        "step-before": va,
        "step-after": ya,
        basis: Nu,
        "basis-open": dg,
        "basis-closed": pg,
        bundle: hg,
        cardinal: fg,
        "cardinal-open": cg,
        "cardinal-closed": ug,
        monotone: bg
      });
      _a.forEach(function(t, n) {
        n.key = t, n.closed = /-closed$/.test(t);
      });
      function jn(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Ru(t) {
        return t.join("L") + "Z";
      }
      function lg(t) {
        for (var n = 0, o = t.length, i = t[0], a = [i[0], ",", i[1]]; ++n < o; ) a.push("H", (i[0] + (i = t[n])[0]) / 2, "V", i[1]);
        return o > 1 && a.push("H", i[0]), a.join("");
      }
      function va(t) {
        for (var n = 0, o = t.length, i = t[0], a = [i[0], ",", i[1]]; ++n < o; ) a.push("V", (i = t[n])[1], "H", i[0]);
        return a.join("");
      }
      function ya(t) {
        for (var n = 0, o = t.length, i = t[0], a = [i[0], ",", i[1]]; ++n < o; ) a.push("H", (i = t[n])[0], "V", i[1]);
        return a.join("");
      }
      function cg(t, n) {
        return t.length < 4 ? jn(t) : t[1] + ji(t.slice(1, -1), wa(t, n));
      }
      function ug(t, n) {
        return t.length < 3 ? Ru(t) : t[0] + ji((t.push(t[0]), t), wa([t[t.length - 2]].concat(t, [t[1]]), n));
      }
      function fg(t, n) {
        return t.length < 3 ? jn(t) : t[0] + ji(t, wa(t, n));
      }
      function ji(t, n) {
        if (n.length < 1 || t.length != n.length && t.length != n.length + 2)
          return jn(t);
        var o = t.length != n.length, i = "", a = t[0], l = t[1], d = n[0], f = d, p = 1;
        if (o && (i += "Q" + (l[0] - d[0] * 2 / 3) + "," + (l[1] - d[1] * 2 / 3) + "," + l[0] + "," + l[1], a = t[1], p = 2), n.length > 1) {
          f = n[1], l = t[p], p++, i += "C" + (a[0] + d[0]) + "," + (a[1] + d[1]) + "," + (l[0] - f[0]) + "," + (l[1] - f[1]) + "," + l[0] + "," + l[1];
          for (var m = 2; m < n.length; m++, p++)
            l = t[p], f = n[m], i += "S" + (l[0] - f[0]) + "," + (l[1] - f[1]) + "," + l[0] + "," + l[1];
        }
        if (o) {
          var g = t[p];
          i += "Q" + (l[0] + f[0] * 2 / 3) + "," + (l[1] + f[1] * 2 / 3) + "," + g[0] + "," + g[1];
        }
        return i;
      }
      function wa(t, n) {
        for (var o = [], i = (1 - n) / 2, a, l = t[0], d = t[1], f = 1, p = t.length; ++f < p; )
          a = l, l = d, d = t[f], o.push([i * (d[0] - a[0]), i * (d[1] - a[1])]);
        return o;
      }
      function Nu(t) {
        if (t.length < 3) return jn(t);
        var n = 1, o = t.length, i = t[0], a = i[0], l = i[1], d = [a, a, a, (i = t[1])[0]], f = [l, l, l, i[1]], p = [a, ",", l, "L", Pn(mr, d), ",", Pn(mr, f)];
        for (t.push(t[o - 1]); ++n <= o; )
          i = t[n], d.shift(), d.push(i[0]), f.shift(), f.push(i[1]), Ea(p, d, f);
        return t.pop(), p.push("L", i), p.join("");
      }
      function dg(t) {
        if (t.length < 4) return jn(t);
        for (var n = [], o = -1, i = t.length, a, l = [0], d = [0]; ++o < 3; )
          a = t[o], l.push(a[0]), d.push(a[1]);
        for (n.push(Pn(mr, l) + "," + Pn(mr, d)), --o; ++o < i; )
          a = t[o], l.shift(), l.push(a[0]), d.shift(), d.push(a[1]), Ea(n, l, d);
        return n.join("");
      }
      function pg(t) {
        for (var n, o = -1, i = t.length, a = i + 4, l, d = [], f = []; ++o < 4; )
          l = t[o % i], d.push(l[0]), f.push(l[1]);
        for (n = [Pn(mr, d), ",", Pn(mr, f)], --o; ++o < a; )
          l = t[o % i], d.shift(), d.push(l[0]), f.shift(), f.push(l[1]), Ea(n, d, f);
        return n.join("");
      }
      function hg(t, n) {
        var o = t.length - 1;
        if (o)
          for (var i = t[0][0], a = t[0][1], l = t[o][0] - i, d = t[o][1] - a, f = -1, p, m; ++f <= o; )
            p = t[f], m = f / o, p[0] = n * p[0] + (1 - n) * (i + m * l), p[1] = n * p[1] + (1 - n) * (a + m * d);
        return Nu(t);
      }
      function Pn(t, n) {
        return t[0] * n[0] + t[1] * n[1] + t[2] * n[2] + t[3] * n[3];
      }
      var Pu = [0, 2 / 3, 1 / 3, 0], Ou = [0, 1 / 3, 2 / 3, 0], mr = [0, 1 / 6, 2 / 3, 1 / 6];
      function Ea(t, n, o) {
        t.push("C", Pn(Pu, n), ",", Pn(Pu, o), ",", Pn(Ou, n), ",", Pn(Ou, o), ",", Pn(mr, n), ",", Pn(mr, o));
      }
      function Sa(t, n) {
        return (n[1] - t[1]) / (n[0] - t[0]);
      }
      function mg(t) {
        for (var n = 0, o = t.length - 1, i = [], a = t[0], l = t[1], d = i[0] = Sa(a, l); ++n < o; )
          i[n] = (d + (d = Sa(a = l, l = t[n + 1]))) / 2;
        return i[n] = d, i;
      }
      function gg(t) {
        for (var n = [], o, i, a, l, d = mg(t), f = -1, p = t.length - 1; ++f < p; )
          o = Sa(t[f], t[f + 1]), L(o) < At ? d[f] = d[f + 1] = 0 : (i = d[f] / o, a = d[f + 1] / o, l = i * i + a * a, l > 9 && (l = o * 3 / Math.sqrt(l), d[f] = l * i, d[f + 1] = l * a));
        for (f = -1; ++f <= p; )
          l = (t[Math.min(p, f + 1)][0] - t[Math.max(0, f - 1)][0]) / (6 * (1 + d[f] * d[f])), n.push([l || 0, d[f] * l || 0]);
        return n;
      }
      function bg(t) {
        return t.length < 3 ? jn(t) : t[0] + ji(t, gg(t));
      }
      e.svg.line.radial = function() {
        var t = Tu(Iu);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Iu(t) {
        for (var n, o = -1, i = t.length, a, l; ++o < i; )
          n = t[o], a = n[0], l = n[1] - J, n[0] = a * Math.cos(l), n[1] = a * Math.sin(l);
        return t;
      }
      function Lu(t) {
        var n = ro, o = ro, i = 0, a = To, l = Co, d = jn, f = d.key, p = d, m = "L", g = 0.7;
        function v(y) {
          var C = [], O = [], E = [], k = -1, M = y.length, I, T = de(n), N = de(i), X = n === o ? function() {
            return V;
          } : de(o), Y = i === a ? function() {
            return j;
          } : de(a), V, j;
          function at() {
            C.push("M", d(t(E), g), m, p(t(O.reverse()), g), "Z");
          }
          for (; ++k < M; )
            l.call(this, I = y[k], k) ? (O.push([V = +T.call(this, I, k), j = +N.call(this, I, k)]), E.push([+X.call(this, I, k), +Y.call(this, I, k)])) : O.length && (at(), O = [], E = []);
          return O.length && at(), C.length ? C.join("") : null;
        }
        return v.x = function(y) {
          return arguments.length ? (n = o = y, v) : o;
        }, v.x0 = function(y) {
          return arguments.length ? (n = y, v) : n;
        }, v.x1 = function(y) {
          return arguments.length ? (o = y, v) : o;
        }, v.y = function(y) {
          return arguments.length ? (i = a = y, v) : a;
        }, v.y0 = function(y) {
          return arguments.length ? (i = y, v) : i;
        }, v.y1 = function(y) {
          return arguments.length ? (a = y, v) : a;
        }, v.defined = function(y) {
          return arguments.length ? (l = y, v) : l;
        }, v.interpolate = function(y) {
          return arguments.length ? (typeof y == "function" ? f = d = y : f = (d = _a.get(y) || jn).key, p = d.reverse || d, m = d.closed ? "M" : "L", v) : f;
        }, v.tension = function(y) {
          return arguments.length ? (g = y, v) : g;
        }, v;
      }
      va.reverse = ya, ya.reverse = va, e.svg.area = function() {
        return Lu(jt);
      }, e.svg.area.radial = function() {
        var t = Lu(Iu);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, e.svg.chord = function() {
        var t = Gs, n = Js, o = _g, i = Mu, a = Au;
        function l(g, v) {
          var y = d(this, t, g, v), C = d(this, n, g, v);
          return "M" + y.p0 + p(y.r, y.p1, y.a1 - y.a0) + (f(y, C) ? m(y.r, y.p1, y.r, y.p0) : m(y.r, y.p1, C.r, C.p0) + p(C.r, C.p1, C.a1 - C.a0) + m(C.r, C.p1, y.r, y.p0)) + "Z";
        }
        function d(g, v, y, C) {
          var O = v.call(g, y, C), E = o.call(g, O, C), k = i.call(g, O, C) - J, M = a.call(g, O, C) - J;
          return {
            r: E,
            a0: k,
            a1: M,
            p0: [E * Math.cos(k), E * Math.sin(k)],
            p1: [E * Math.cos(M), E * Math.sin(M)]
          };
        }
        function f(g, v) {
          return g.a0 == v.a0 && g.a1 == v.a1;
        }
        function p(g, v, y) {
          return "A" + g + "," + g + " 0 " + +(y > qt) + ",1 " + v;
        }
        function m(g, v, y, C) {
          return "Q 0,0 " + C;
        }
        return l.radius = function(g) {
          return arguments.length ? (o = de(g), l) : o;
        }, l.source = function(g) {
          return arguments.length ? (t = de(g), l) : t;
        }, l.target = function(g) {
          return arguments.length ? (n = de(g), l) : n;
        }, l.startAngle = function(g) {
          return arguments.length ? (i = de(g), l) : i;
        }, l.endAngle = function(g) {
          return arguments.length ? (a = de(g), l) : a;
        }, l;
      };
      function _g(t) {
        return t.radius;
      }
      e.svg.diagonal = function() {
        var t = Gs, n = Js, o = Du;
        function i(a, l) {
          var d = t.call(this, a, l), f = n.call(this, a, l), p = (d.y + f.y) / 2, m = [d, {
            x: d.x,
            y: p
          }, {
            x: f.x,
            y: p
          }, f];
          return m = m.map(o), "M" + m[0] + "C" + m[1] + " " + m[2] + " " + m[3];
        }
        return i.source = function(a) {
          return arguments.length ? (t = de(a), i) : t;
        }, i.target = function(a) {
          return arguments.length ? (n = de(a), i) : n;
        }, i.projection = function(a) {
          return arguments.length ? (o = a, i) : o;
        }, i;
      };
      function Du(t) {
        return [t.x, t.y];
      }
      e.svg.diagonal.radial = function() {
        var t = e.svg.diagonal(), n = Du, o = t.projection;
        return t.projection = function(i) {
          return arguments.length ? o(vg(n = i)) : n;
        }, t;
      };
      function vg(t) {
        return function() {
          var n = t.apply(this, arguments), o = n[0], i = n[1] - J;
          return [o * Math.cos(i), o * Math.sin(i)];
        };
      }
      e.svg.symbol = function() {
        var t = wg, n = yg;
        function o(i, a) {
          return ($u.get(t.call(this, i, a)) || Fu)(n.call(this, i, a));
        }
        return o.type = function(i) {
          return arguments.length ? (t = de(i), o) : t;
        }, o.size = function(i) {
          return arguments.length ? (n = de(i), o) : n;
        }, o;
      };
      function yg() {
        return 64;
      }
      function wg() {
        return "circle";
      }
      function Fu(t) {
        var n = Math.sqrt(t / qt);
        return "M0," + n + "A" + n + "," + n + " 0 1,1 0," + -n + "A" + n + "," + n + " 0 1,1 0," + n + "Z";
      }
      var $u = e.map({
        circle: Fu,
        cross: function(t) {
          var n = Math.sqrt(t / 5) / 2;
          return "M" + -3 * n + "," + -n + "H" + -n + "V" + -3 * n + "H" + n + "V" + -n + "H" + 3 * n + "V" + n + "H" + n + "V" + 3 * n + "H" + -n + "V" + n + "H" + -3 * n + "Z";
        },
        diamond: function(t) {
          var n = Math.sqrt(t / (2 * Uu)), o = n * Uu;
          return "M0," + -n + "L" + o + ",0 0," + n + " " + -o + ",0Z";
        },
        square: function(t) {
          var n = Math.sqrt(t) / 2;
          return "M" + -n + "," + -n + "L" + n + "," + -n + " " + n + "," + n + " " + -n + "," + n + "Z";
        },
        "triangle-down": function(t) {
          var n = Math.sqrt(t / qi), o = n * qi / 2;
          return "M0," + o + "L" + n + "," + -o + " " + -n + "," + -o + "Z";
        },
        "triangle-up": function(t) {
          var n = Math.sqrt(t / qi), o = n * qi / 2;
          return "M0," + -o + "L" + n + "," + o + " " + -n + "," + o + "Z";
        }
      });
      e.svg.symbolTypes = $u.keys();
      var qi = Math.sqrt(3), Uu = Math.tan(30 * F);
      $t.transition = function(t) {
        for (var n = Ir || ++Bu, o = xa(t), i = [], a, l, d = Vi || {
          time: Date.now(),
          ease: Qh,
          delay: 0,
          duration: 250
        }, f = -1, p = this.length; ++f < p; ) {
          i.push(a = []);
          for (var m = this[f], g = -1, v = m.length; ++g < v; )
            (l = m[g]) && Wi(l, g, o, n, d), a.push(l);
        }
        return Fo(i, o, n);
      }, $t.interrupt = function(t) {
        return this.each(t == null ? Hi : zu(xa(t)));
      };
      var Hi = zu(xa());
      function zu(t) {
        return function() {
          var n, o, i;
          (n = this[t]) && (i = n[o = n.active]) && (i.timer.c = null, i.timer.t = NaN, --n.count ? delete n[o] : delete this[t], n.active += 0.5, i.event && i.event.interrupt.call(this, this.__data__, i.index));
        };
      }
      function Fo(t, n, o) {
        return Vt(t, Fe), t.namespace = n, t.id = o, t;
      }
      var Fe = [], Bu = 0, Ir, Vi;
      Fe.call = $t.call, Fe.empty = $t.empty, Fe.node = $t.node, Fe.size = $t.size, e.transition = function(t, n) {
        return t && t.transition ? Ir ? t.transition(n) : t : e.selection().transition(t);
      }, e.transition.prototype = Fe, Fe.select = function(t) {
        var n = this.id, o = this.namespace, i = [], a, l, d;
        t = te(t);
        for (var f = -1, p = this.length; ++f < p; ) {
          i.push(a = []);
          for (var m = this[f], g = -1, v = m.length; ++g < v; )
            (d = m[g]) && (l = t.call(d, d.__data__, g, f)) ? ("__data__" in d && (l.__data__ = d.__data__), Wi(l, g, o, n, d[o][n]), a.push(l)) : a.push(null);
        }
        return Fo(i, o, n);
      }, Fe.selectAll = function(t) {
        var n = this.id, o = this.namespace, i = [], a, l, d, f, p;
        t = Le(t);
        for (var m = -1, g = this.length; ++m < g; )
          for (var v = this[m], y = -1, C = v.length; ++y < C; )
            if (d = v[y]) {
              p = d[o][n], l = t.call(d, d.__data__, y, m), i.push(a = []);
              for (var O = -1, E = l.length; ++O < E; )
                (f = l[O]) && Wi(f, O, o, n, p), a.push(f);
            }
        return Fo(i, o, n);
      }, Fe.filter = function(t) {
        var n = [], o, i, a;
        typeof t != "function" && (t = Ct(t));
        for (var l = 0, d = this.length; l < d; l++) {
          n.push(o = []);
          for (var i = this[l], f = 0, p = i.length; f < p; f++)
            (a = i[f]) && t.call(a, a.__data__, f, l) && o.push(a);
        }
        return Fo(n, this.namespace, this.id);
      }, Fe.tween = function(t, n) {
        var o = this.id, i = this.namespace;
        return arguments.length < 2 ? this.node()[i][o].tween.get(t) : ee(this, n == null ? function(a) {
          a[i][o].tween.remove(t);
        } : function(a) {
          a[i][o].tween.set(t, n);
        });
      };
      function ka(t, n, o, i) {
        var a = t.id, l = t.namespace;
        return ee(t, typeof o == "function" ? function(d, f, p) {
          d[l][a].tween.set(n, i(o.call(d, d.__data__, f, p)));
        } : (o = i(o), function(d) {
          d[l][a].tween.set(n, o);
        }));
      }
      Fe.attr = function(t, n) {
        if (arguments.length < 2) {
          for (n in t) this.attr(n, t[n]);
          return this;
        }
        var o = t == "transform" ? nu : Or, i = e.ns.qualify(t);
        function a() {
          this.removeAttribute(i);
        }
        function l() {
          this.removeAttributeNS(i.space, i.local);
        }
        function d(p) {
          return p == null ? a : (p += "", function() {
            var m = this.getAttribute(i), g;
            return m !== p && (g = o(m, p), function(v) {
              this.setAttribute(i, g(v));
            });
          });
        }
        function f(p) {
          return p == null ? l : (p += "", function() {
            var m = this.getAttributeNS(i.space, i.local), g;
            return m !== p && (g = o(m, p), function(v) {
              this.setAttributeNS(i.space, i.local, g(v));
            });
          });
        }
        return ka(this, "attr." + t, n, i.local ? f : d);
      }, Fe.attrTween = function(t, n) {
        var o = e.ns.qualify(t);
        function i(l, d) {
          var f = n.call(this, l, d, this.getAttribute(o));
          return f && function(p) {
            this.setAttribute(o, f(p));
          };
        }
        function a(l, d) {
          var f = n.call(this, l, d, this.getAttributeNS(o.space, o.local));
          return f && function(p) {
            this.setAttributeNS(o.space, o.local, f(p));
          };
        }
        return this.tween("attr." + t, o.local ? a : i);
      }, Fe.style = function(t, n, o) {
        var i = arguments.length;
        if (i < 3) {
          if (typeof t != "string") {
            i < 2 && (n = "");
            for (o in t) this.style(o, t[o], n);
            return this;
          }
          o = "";
        }
        function a() {
          this.style.removeProperty(t);
        }
        function l(d) {
          return d == null ? a : (d += "", function() {
            var f = b(this).getComputedStyle(this, null).getPropertyValue(t), p;
            return f !== d && (p = Or(f, d), function(m) {
              this.style.setProperty(t, p(m), o);
            });
          });
        }
        return ka(this, "style." + t, n, l);
      }, Fe.styleTween = function(t, n, o) {
        arguments.length < 3 && (o = "");
        function i(a, l) {
          var d = n.call(this, a, l, b(this).getComputedStyle(this, null).getPropertyValue(t));
          return d && function(f) {
            this.style.setProperty(t, d(f), o);
          };
        }
        return this.tween("style." + t, i);
      }, Fe.text = function(t) {
        return ka(this, "text", t, Eg);
      };
      function Eg(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      Fe.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var n;
          this[t].count < 2 && (n = this.parentNode) && n.removeChild(this);
        });
      }, Fe.ease = function(t) {
        var n = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][n].ease : (typeof t != "function" && (t = e.ease.apply(e, arguments)), ee(this, function(i) {
          i[o][n].ease = t;
        }));
      }, Fe.delay = function(t) {
        var n = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][n].delay : ee(this, typeof t == "function" ? function(i, a, l) {
          i[o][n].delay = +t.call(i, i.__data__, a, l);
        } : (t = +t, function(i) {
          i[o][n].delay = t;
        }));
      }, Fe.duration = function(t) {
        var n = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][n].duration : ee(this, typeof t == "function" ? function(i, a, l) {
          i[o][n].duration = Math.max(1, t.call(i, i.__data__, a, l));
        } : (t = Math.max(1, t), function(i) {
          i[o][n].duration = t;
        }));
      }, Fe.each = function(t, n) {
        var o = this.id, i = this.namespace;
        if (arguments.length < 2) {
          var a = Vi, l = Ir;
          try {
            Ir = o, ee(this, function(d, f, p) {
              Vi = d[i][o], t.call(d, d.__data__, f, p);
            });
          } finally {
            Vi = a, Ir = l;
          }
        } else
          ee(this, function(d) {
            var f = d[i][o];
            (f.event || (f.event = e.dispatch("start", "end", "interrupt"))).on(t, n);
          });
        return this;
      }, Fe.transition = function() {
        for (var t = this.id, n = ++Bu, o = this.namespace, i = [], a, l, d, f, p = 0, m = this.length; p < m; p++) {
          i.push(a = []);
          for (var l = this[p], g = 0, v = l.length; g < v; g++)
            (d = l[g]) && (f = d[o][t], Wi(d, g, o, n, {
              time: f.time,
              ease: f.ease,
              delay: f.delay + f.duration,
              duration: f.duration
            })), a.push(d);
        }
        return Fo(i, o, n);
      };
      function xa(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Wi(t, n, o, i, a) {
        var l = t[o] || (t[o] = {
          active: 0,
          count: 0
        }), d = l[i], f, p, m, g, v;
        function y(E) {
          var k = d.delay;
          if (p.t = k + f, k <= E) return C(E - k);
          p.c = C;
        }
        function C(E) {
          var k = l.active, M = l[k];
          M && (M.timer.c = null, M.timer.t = NaN, --l.count, delete l[k], M.event && M.event.interrupt.call(t, t.__data__, M.index));
          for (var I in l)
            if (+I < i) {
              var T = l[I];
              T.timer.c = null, T.timer.t = NaN, --l.count, delete l[I];
            }
          p.c = O, ci(function() {
            return p.c && O(E || 1) && (p.c = null, p.t = NaN), 1;
          }, 0, f), l.active = i, d.event && d.event.start.call(t, t.__data__, n), v = [], d.tween.forEach(function(N, X) {
            (X = X.call(t, t.__data__, n)) && v.push(X);
          }), g = d.ease, m = d.duration;
        }
        function O(E) {
          for (var k = E / m, M = g(k), I = v.length; I > 0; )
            v[--I].call(t, M);
          if (k >= 1)
            return d.event && d.event.end.call(t, t.__data__, n), --l.count ? delete l[i] : delete t[o], 1;
        }
        d || (f = a.time, p = ci(y, 0, f), d = l[i] = {
          tween: new ot(),
          time: f,
          timer: p,
          delay: a.delay,
          duration: a.duration,
          ease: a.ease,
          index: n
        }, a = null, ++l.count);
      }
      e.svg.axis = function() {
        var t = e.scale.linear(), n = ju, o = 6, i = 6, a = 3, l = [10], d = null, f;
        function p(m) {
          m.each(function() {
            var g = e.select(this), v = this.__chart__ || t, y = this.__chart__ = t.copy(), C = d ?? (y.ticks ? y.ticks.apply(y, l) : y.domain()), O = f ?? (y.tickFormat ? y.tickFormat.apply(y, l) : jt), E = g.selectAll(".tick").data(C, y), k = E.enter().insert("g", ".domain").attr("class", "tick").style("opacity", At), M = e.transition(E.exit()).style("opacity", At).remove(), I = e.transition(E.order()).style("opacity", 1), T = Math.max(o, 0) + a, N, X = Li(y), Y = g.selectAll(".domain").data([0]), V = (Y.enter().append("path").attr("class", "domain"), e.transition(Y));
            k.append("line"), k.append("text");
            var j = k.select("line"), at = I.select("line"), dt = E.select("text").text(O), Mt = k.select("text"), yt = I.select("text"), kt = n === "top" || n === "left" ? -1 : 1, Z, ut, bt, tt;
            if (n === "bottom" || n === "top" ? (N = kg, Z = "x", bt = "y", ut = "x2", tt = "y2", dt.attr("dy", kt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), V.attr("d", "M" + X[0] + "," + kt * i + "V0H" + X[1] + "V" + kt * i)) : (N = xg, Z = "y", bt = "x", ut = "y2", tt = "x2", dt.attr("dy", ".32em").style("text-anchor", kt < 0 ? "end" : "start"), V.attr("d", "M" + kt * i + "," + X[0] + "H0V" + X[1] + "H" + kt * i)), j.attr(tt, kt * o), Mt.attr(bt, kt * T), at.attr(ut, 0).attr(tt, kt * o), yt.attr(Z, 0).attr(bt, kt * T), y.rangeBand) {
              var ht = y, Nt = ht.rangeBand() / 2;
              v = y = function(zt) {
                return ht(zt) + Nt;
              };
            } else v.rangeBand ? v = y : M.call(N, y, v);
            k.call(N, v, y), I.call(N, y, y);
          });
        }
        return p.scale = function(m) {
          return arguments.length ? (t = m, p) : t;
        }, p.orient = function(m) {
          return arguments.length ? (n = m in Sg ? m + "" : ju, p) : n;
        }, p.ticks = function() {
          return arguments.length ? (l = c(arguments), p) : l;
        }, p.tickValues = function(m) {
          return arguments.length ? (d = m, p) : d;
        }, p.tickFormat = function(m) {
          return arguments.length ? (f = m, p) : f;
        }, p.tickSize = function(m) {
          var g = arguments.length;
          return g ? (o = +m, i = +arguments[g - 1], p) : o;
        }, p.innerTickSize = function(m) {
          return arguments.length ? (o = +m, p) : o;
        }, p.outerTickSize = function(m) {
          return arguments.length ? (i = +m, p) : i;
        }, p.tickPadding = function(m) {
          return arguments.length ? (a = +m, p) : a;
        }, p.tickSubdivide = function() {
          return arguments.length && p;
        }, p;
      };
      var ju = "bottom", Sg = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function kg(t, n, o) {
        t.attr("transform", function(i) {
          var a = n(i);
          return "translate(" + (isFinite(a) ? a : o(i)) + ",0)";
        });
      }
      function xg(t, n, o) {
        t.attr("transform", function(i) {
          var a = n(i);
          return "translate(0," + (isFinite(a) ? a : o(i)) + ")";
        });
      }
      e.svg.brush = function() {
        var t = Ht(g, "brushstart", "brush", "brushend"), n = null, o = null, i = [0, 0], a = [0, 0], l, d, f = !0, p = !0, m = Ca[0];
        function g(E) {
          E.each(function() {
            var k = e.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", O).on("touchstart.brush", O), M = k.selectAll(".background").data([0]);
            M.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), k.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var I = k.selectAll(".resize").data(m, jt);
            I.exit().remove(), I.enter().append("g").attr("class", function(Y) {
              return "resize " + Y;
            }).style("cursor", function(Y) {
              return Cg[Y];
            }).append("rect").attr("x", function(Y) {
              return /[ew]$/.test(Y) ? -3 : null;
            }).attr("y", function(Y) {
              return /^[ns]/.test(Y) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), I.style("display", g.empty() ? "none" : null);
            var T = e.transition(k), N = e.transition(M), X;
            n && (X = Li(n), N.attr("x", X[0]).attr("width", X[1] - X[0]), y(T)), o && (X = Li(o), N.attr("y", X[0]).attr("height", X[1] - X[0]), C(T)), v(T);
          });
        }
        g.event = function(E) {
          E.each(function() {
            var k = t.of(this, arguments), M = {
              x: i,
              y: a,
              i: l,
              j: d
            }, I = this.__chart__ || M;
            this.__chart__ = M, Ir ? e.select(this).transition().each("start.brush", function() {
              l = I.i, d = I.j, i = I.x, a = I.y, k({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var T = Ii(i, M.x), N = Ii(a, M.y);
              return l = d = null, function(X) {
                i = M.x = T(X), a = M.y = N(X), k({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              l = M.i, d = M.j, k({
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
        function v(E) {
          E.selectAll(".resize").attr("transform", function(k) {
            return "translate(" + i[+/e$/.test(k)] + "," + a[+/^s/.test(k)] + ")";
          });
        }
        function y(E) {
          E.select(".extent").attr("x", i[0]), E.selectAll(".extent,.n>rect,.s>rect").attr("width", i[1] - i[0]);
        }
        function C(E) {
          E.select(".extent").attr("y", a[0]), E.selectAll(".extent,.e>rect,.w>rect").attr("height", a[1] - a[0]);
        }
        function O() {
          var E = this, k = e.select(e.event.target), M = t.of(E, arguments), I = e.select(E), T = k.datum(), N = !/^(n|s)$/.test(T) && n, X = !/^(e|w)$/.test(T) && o, Y = k.classed("extent"), V = Un(E), j, at = e.mouse(E), dt, Mt = e.select(b(E)).on("keydown.brush", Z).on("keyup.brush", ut);
          if (e.event.changedTouches ? Mt.on("touchmove.brush", bt).on("touchend.brush", ht) : Mt.on("mousemove.brush", bt).on("mouseup.brush", ht), I.interrupt().selectAll("*").interrupt(), Y)
            at[0] = i[0] - at[0], at[1] = a[0] - at[1];
          else if (T) {
            var yt = +/w$/.test(T), kt = +/^n/.test(T);
            dt = [i[1 - yt] - at[0], a[1 - kt] - at[1]], at[0] = i[yt], at[1] = a[kt];
          } else e.event.altKey && (j = at.slice());
          I.style("pointer-events", "none").selectAll(".resize").style("display", null), e.select("body").style("cursor", k.style("cursor")), M({
            type: "brushstart"
          }), bt();
          function Z() {
            e.event.keyCode == 32 && (Y || (j = null, at[0] -= i[1], at[1] -= a[1], Y = 2), Ft());
          }
          function ut() {
            e.event.keyCode == 32 && Y == 2 && (at[0] += i[1], at[1] += a[1], Y = 0, Ft());
          }
          function bt() {
            var Nt = e.mouse(E), zt = !1;
            dt && (Nt[0] += dt[0], Nt[1] += dt[1]), Y || (e.event.altKey ? (j || (j = [(i[0] + i[1]) / 2, (a[0] + a[1]) / 2]), at[0] = i[+(Nt[0] < j[0])], at[1] = a[+(Nt[1] < j[1])]) : j = null), N && tt(Nt, n, 0) && (y(I), zt = !0), X && tt(Nt, o, 1) && (C(I), zt = !0), zt && (v(I), M({
              type: "brush",
              mode: Y ? "move" : "resize"
            }));
          }
          function tt(Nt, zt, Wt) {
            var oe = Li(zt), he = oe[0], cn = oe[1], mn = at[Wt], un = Wt ? a : i, Sn = un[1] - un[0], on, kn;
            if (Y && (he -= mn, cn -= Sn + mn), on = (Wt ? p : f) ? Math.max(he, Math.min(cn, Nt[Wt])) : Nt[Wt], Y ? kn = (on += mn) + Sn : (j && (mn = Math.max(he, Math.min(cn, 2 * j[Wt] - on))), mn < on ? (kn = on, on = mn) : kn = mn), un[0] != on || un[1] != kn)
              return Wt ? d = null : l = null, un[0] = on, un[1] = kn, !0;
          }
          function ht() {
            bt(), I.style("pointer-events", "all").selectAll(".resize").style("display", g.empty() ? "none" : null), e.select("body").style("cursor", null), Mt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), V(), M({
              type: "brushend"
            });
          }
        }
        return g.x = function(E) {
          return arguments.length ? (n = E, m = Ca[!n << 1 | !o], g) : n;
        }, g.y = function(E) {
          return arguments.length ? (o = E, m = Ca[!n << 1 | !o], g) : o;
        }, g.clamp = function(E) {
          return arguments.length ? (n && o ? (f = !!E[0], p = !!E[1]) : n ? f = !!E : o && (p = !!E), g) : n && o ? [f, p] : n ? f : o ? p : null;
        }, g.extent = function(E) {
          var k, M, I, T, N;
          return arguments.length ? (n && (k = E[0], M = E[1], o && (k = k[0], M = M[0]), l = [k, M], n.invert && (k = n(k), M = n(M)), M < k && (N = k, k = M, M = N), (k != i[0] || M != i[1]) && (i = [k, M])), o && (I = E[0], T = E[1], n && (I = I[1], T = T[1]), d = [I, T], o.invert && (I = o(I), T = o(T)), T < I && (N = I, I = T, T = N), (I != a[0] || T != a[1]) && (a = [I, T])), g) : (n && (l ? (k = l[0], M = l[1]) : (k = i[0], M = i[1], n.invert && (k = n.invert(k), M = n.invert(M)), M < k && (N = k, k = M, M = N))), o && (d ? (I = d[0], T = d[1]) : (I = a[0], T = a[1], o.invert && (I = o.invert(I), T = o.invert(T)), T < I && (N = I, I = T, T = N))), n && o ? [[k, I], [M, T]] : n ? [k, M] : o && [I, T]);
        }, g.clear = function() {
          return g.empty() || (i = [0, 0], a = [0, 0], l = d = null), g;
        }, g.empty = function() {
          return !!n && i[0] == i[1] || !!o && a[0] == a[1];
        }, e.rebind(g, t, "on");
      };
      var Cg = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, Ca = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Ma = Pt.format = Ql.timeFormat, qu = Ma.utc, Hu = qu("%Y-%m-%dT%H:%M:%S.%LZ");
      Ma.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? Aa : Hu;
      function Aa(t) {
        return t.toISOString();
      }
      Aa.parse = function(t) {
        var n = new Date(t);
        return isNaN(n) ? null : n;
      }, Aa.toString = Hu.toString, Pt.second = Cr(function(t) {
        return new rn(Math.floor(t / 1e3) * 1e3);
      }, function(t, n) {
        t.setTime(t.getTime() + Math.floor(n) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Pt.seconds = Pt.second.range, Pt.seconds.utc = Pt.second.utc.range, Pt.minute = Cr(function(t) {
        return new rn(Math.floor(t / 6e4) * 6e4);
      }, function(t, n) {
        t.setTime(t.getTime() + Math.floor(n) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Pt.minutes = Pt.minute.range, Pt.minutes.utc = Pt.minute.utc.range, Pt.hour = Cr(function(t) {
        var n = t.getTimezoneOffset() / 60;
        return new rn((Math.floor(t / 36e5 - n) + n) * 36e5);
      }, function(t, n) {
        t.setTime(t.getTime() + Math.floor(n) * 36e5);
      }, function(t) {
        return t.getHours();
      }), Pt.hours = Pt.hour.range, Pt.hours.utc = Pt.hour.utc.range, Pt.month = Cr(function(t) {
        return t = Pt.day(t), t.setDate(1), t;
      }, function(t, n) {
        t.setMonth(t.getMonth() + n);
      }, function(t) {
        return t.getMonth();
      }), Pt.months = Pt.month.range, Pt.months.utc = Pt.month.utc.range;
      function Ta(t, n, o) {
        function i(l) {
          return t(l);
        }
        i.invert = function(l) {
          return Lr(t.invert(l));
        }, i.domain = function(l) {
          return arguments.length ? (t.domain(l), i) : t.domain().map(Lr);
        };
        function a(l, d) {
          var f = l[1] - l[0], p = f / d, m = e.bisect(Yi, p);
          return m == Yi.length ? [n.year, uo(l.map(function(g) {
            return g / 31536e6;
          }), d)[2]] : m ? n[p / Yi[m - 1] < Yi[m] / p ? m - 1 : m] : [Ag, uo(l, d)[2]];
        }
        return i.nice = function(l, d) {
          var f = i.domain(), p = co(f), m = l == null ? a(p, 10) : typeof l == "number" && a(p, l);
          m && (l = m[0], d = m[1]);
          function g(v) {
            return !isNaN(v) && !l.range(v, Lr(+v + 1), d).length;
          }
          return i.domain(Di(f, d > 1 ? {
            floor: function(v) {
              for (; g(v = l.floor(v)); ) v = Lr(v - 1);
              return v;
            },
            ceil: function(v) {
              for (; g(v = l.ceil(v)); ) v = Lr(+v + 1);
              return v;
            }
          } : l));
        }, i.ticks = function(l, d) {
          var f = co(i.domain()), p = l == null ? a(f, 10) : typeof l == "number" ? a(f, l) : !l.range && [{
            range: l
          }, d];
          return p && (l = p[0], d = p[1]), l.range(f[0], Lr(+f[1] + 1), d < 1 ? 1 : d);
        }, i.tickFormat = function() {
          return o;
        }, i.copy = function() {
          return Ta(t.copy(), n, o);
        }, ma(i, t);
      }
      function Lr(t) {
        return new Date(t);
      }
      var Yi = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Ra = [[Pt.second, 1], [Pt.second, 5], [Pt.second, 15], [Pt.second, 30], [Pt.minute, 1], [Pt.minute, 5], [Pt.minute, 15], [Pt.minute, 30], [Pt.hour, 1], [Pt.hour, 3], [Pt.hour, 6], [Pt.hour, 12], [Pt.day, 1], [Pt.day, 2], [Pt.week, 1], [Pt.month, 1], [Pt.month, 3], [Pt.year, 1]], Mg = Ma.multi([[".%L", function(t) {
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
      }], ["%Y", Co]]), Ag = {
        range: function(t, n, o) {
          return e.range(Math.ceil(t / o) * o, +n, o).map(Lr);
        },
        floor: jt,
        ceil: jt
      };
      Ra.year = Pt.year, Pt.scale = function() {
        return Ta(e.scale.linear(), Ra, Mg);
      };
      var Vu = Ra.map(function(t) {
        return [t[0].utc, t[1]];
      }), Tg = qu.multi([[".%L", function(t) {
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
      }], ["%Y", Co]]);
      Vu.year = Pt.year.utc, Pt.scale.utc = function() {
        return Ta(e.scale.linear(), Vu, Tg);
      }, e.text = Fs(function(t) {
        return t.responseText;
      }), e.json = function(t, n) {
        return oi(t, "application/json", Rg, n);
      };
      function Rg(t) {
        return JSON.parse(t.responseText);
      }
      e.html = function(t, n) {
        return oi(t, "text/html", Ng, n);
      };
      function Ng(t) {
        var n = u.createRange();
        return n.selectNode(u.body), n.createContextualFragment(t.responseText);
      }
      e.xml = Fs(function(t) {
        return t.responseXML;
      }), r.exports ? r.exports = e : this.d3 = e;
    }).call(globalThis);
  })(Ka)), Ka.exports;
}
var r2 = n2();
const Qe = /* @__PURE__ */ e2(r2), o2 = { class: "row mb-3" }, i2 = { class: "col" }, s2 = {
  __name: "ForecastGraph",
  setup(r) {
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = $n(), c = Be(null), u = Ne(() => {
      const W = s.buckets;
      return s.bucketChanges, W;
    }), h = s.tableRows, b = c0(Qe);
    let _ = null;
    const w = () => {
      clearTimeout(_), _ = setTimeout(() => {
        rt();
      }, 100);
    }, S = () => {
      if (!u.value || u.value.length === 0) return null;
      let W;
      if (h.includes("orderstotal3ago") || h.includes("ordersadjustment3ago") || h.includes("ordersadjustmentvalue3ago") || h.includes("ordersadjustmentvalue3ago"))
        return u.value[0].bucket;
      if (h.includes("orderstotal2ago") || h.includes("ordersadjustment2ago") || h.includes("ordersadjustmentvalue2ago") || h.includes("ordersadjustmentvalue2ago"))
        W = 2;
      else if (h.includes("orderstotal1ago") || h.includes("ordersadjustment1ago") || h.includes("ordersadjustmentvalue1ago") || h.includes("ordersadjustmentvalue1ago"))
        W = 1;
      else
        return window.currentbucket || u.value[0].bucket;
      let et = null;
      for (const G of u.value)
        if (G.bucket === (window.currentbucket || u.value[0].bucket)) {
          et = G;
          break;
        }
      if (!et) return u.value[0].bucket;
      const R = new Date(et.startdate), L = new Date(et.enddate), it = new Date(
        -365 * 24 * 3600 * 1e3 * W + Math.round(
          R.getTime() + (L.getTime() - R.getTime()) / 2
        )
      );
      for (const G of u.value) {
        const ot = new Date(G.startdate.substring(0, 10)), nt = new Date(G.enddate.substring(0, 10));
        if (it >= ot && it < nt)
          return G.bucket;
      }
      return u.value[0].bucket;
    }, A = (W) => window.grid && window.grid.formatNumber ? window.grid.formatNumber(W) : (W == null ? void 0 : W.toLocaleString()) || "", x = (W, et) => {
      b.showTooltip(W, et || Qe.event);
    }, D = (W) => {
      b.hideTooltip(W || Qe.event);
    }, Q = (W) => {
      b.moveTooltip(W || Qe.event);
    }, rt = () => {
      if (!u.value || !c.value || u.value.length === 0)
        return;
      const W = {
        top: 0,
        right: 130,
        bottom: 30,
        left: 50
      }, et = c.value.clientWidth, R = c.value.clientHeight || 400, L = et - W.left - W.right, it = R - W.top - W.bottom;
      if (L <= 0 || it <= 0) return;
      const G = S(), ot = [];
      let nt = 0, z = 0, K = !1;
      const gt = [];
      if (u.value.forEach((Ht, ce) => {
        !K && Ht.bucket === G && (z -= parseInt(ce), K = !0), K && (ot.push(Ht.bucket), nt = Math.max(Ht.bucket.length, nt), gt.push(Ht), window.currentbucket == Ht.bucket && (z += parseInt(ce)));
      }), gt.length === 0) return;
      const lt = Qe.scale.ordinal().domain(ot).rangeRoundBands([0, L], 0), ct = lt.rangeBand(), _t = Qe.scale.linear().rangeRound([it, 0]);
      Qe.select(c.value).selectAll("*").remove();
      const Rt = Qe.select(c.value).append("svg").attr("class", "graphcell").attr("width", L + W.left + W.right).attr("height", it + W.top + W.bottom).append("g").attr("transform", `translate(${W.left},${W.top})`);
      let xt = 0, It = 0;
      gt.forEach((Ht) => {
        const ce = Ht.orderstotal || 0, Vt = Ht.ordersadjustment || 0, Yt = Ht.forecasttotal || 0;
        ce + Vt > xt && (xt = ce + Vt), Yt > xt && (xt = Yt), ce < It && (It = ce), Yt < It && (It = Yt);
      }), _t.domain([It, xt]);
      const jt = _t(0);
      Rt.selectAll("g").data(gt).enter().append("g").attr("transform", (Ht) => `translate(${lt(Ht.bucket)},0)`).each(function(Ht, ce) {
        const Vt = Qe.select(this), Yt = Ht.ordersopen || 0;
        if (Yt > 0) {
          const Zt = _t(Yt);
          Vt.append("rect").attr("width", ct).attr("height", jt - Zt).attr("x", ct / 2).attr("y", Zt).style("fill", "var(--frepple-color-orders-open, #2B95EC)");
        }
        Vt.append("rect").attr("height", it).attr("width", ct).attr("fill-opacity", 0).on("mouseenter", function(Zt) {
          const Oe = ce >= z ? `<div style="text-align:center"><strong>${Zt.bucket}</strong></div>
               <table style="margin: 5px;">
                 <tr><td>${e("total orders")}</td><td style="text-align:right">${A(Zt.orderstotal || 0)}</td></tr>
                 <tr><td>${e("open orders")}</td><td style="text-align:right">${A(Zt.ordersopen || 0)}</td></tr>
                 <tr><td>${e("orders adjustment")}</td><td style="text-align:right">${Zt.ordersadjustment === null || Zt.ordersadjustment === void 0 ? "" : A(Zt.ordersadjustment)}</td></tr>
                 <tr><td>${e("forecast baseline")}</td><td style="text-align:right">${A(Zt.forecastbaseline || 0)}</td></tr>
                 <tr><td>${e("forecast override")}</td><td style="text-align:right">${!Object.prototype.hasOwnProperty.call(Zt, "forecastoverride") || Zt.forecastoverride === null || Zt.forecastoverride === void 0 ? "" : A(Zt.forecastoverride)}</td></tr>
                 <tr><td>${e("forecast total")}</td><td style="text-align:right">${A(Zt.forecasttotal || 0)}</td></tr>
                 <tr><td>${e("forecast net")}</td><td style="text-align:right">${A(Zt.forecastnet || 0)}</td></tr>
                 <tr><td>${e("forecast consumed")}</td><td style="text-align:right">${A(Zt.forecastconsumed || 0)}</td></tr>
               </table>` : `<div style="text-align:center"><strong>${Zt.bucket}</strong></div>
               <table style="margin: 5px;">
                 <tr><td>${e("total orders")}</td><td style="text-align:right">${A(Zt.orderstotal || 0)}</td></tr>
                 <tr><td>${e("open orders")}</td><td style="text-align:right">${A(Zt.ordersopen || 0)}</td></tr>
                 <tr><td>${e("orders adjustment")}</td><td style="text-align:right">${Zt.ordersadjustment === null || Zt.ordersadjustment === void 0 ? "" : A(Zt.ordersadjustment)}</td></tr>
                 <tr><td>${e("past forecast")}</td><td style="text-align:right">${A(Zt.forecasttotal || 0)}</td></tr>
               </table>`;
          x(Oe, Qe.event);
        }).on("mouseleave", function() {
          D(Qe.event);
        }).on("mousemove", function() {
          Q(Qe.event);
        });
      });
      let ue = Qe.svg.line().x((Ht) => lt(Ht.bucket) + ct / 2).y((Ht) => _t(Math.max(0, (Ht.orderstotal || 0) + (Ht.ordersadjustment || 0))));
      Rt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-orders-total, #8BBA00)").attr("d", ue(gt)), ue = Qe.svg.line().x((Ht) => lt(Ht.bucket) + ct / 2).y((Ht, ce) => _t(ce >= z && Ht.forecasttotal || 0)), Rt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-forecast, #FF0000)").attr("d", ue(gt)), ue = Qe.svg.line().x((Ht) => lt(Ht.bucket) + ct / 2).y((Ht, ce) => _t(ce < z && Ht.forecasttotal || 0)), Rt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-forecast-past, #FF7B00)").attr("d", ue(gt));
      const be = Qe.svg.axis().scale(_t).orient("left").tickFormat(Qe.format("s"));
      Rt.append("g").attr("class", "y axis").call(be);
      const fe = Math.ceil(
        gt.length / L * nt * 10
      ), Jt = [];
      gt.forEach((Ht, ce) => {
        ce % fe === 0 && Jt.push(Ht.bucket);
      });
      const Xt = Qe.svg.axis().scale(lt).tickValues(Jt).orient("bottom");
      Rt.append("g").attr("class", "x axis").attr("transform", `translate(0,${it})`).call(Xt);
      const ne = Rt.append("g"), Ft = [
        [e("open orders"), "var(--frepple-color-orders-open, #2B95EC)", 1],
        [e("total orders"), "var(--frepple-color-orders-total, #8BBA00)", 0],
        [e("forecast total"), "var(--frepple-color-forecast, #FF0000)", 5],
        [e("past forecast"), "var(--frepple-color-forecast-past, #FF7B00)", 6]
      ];
      let Se = 0;
      Ft.forEach((Ht) => {
        ne.append("rect").attr("x", L + 82).attr("width", 18).attr("height", 18).style("fill", Ht[1]).attr("transform", `translate(0,${Se * 20 + 10})`), ne.append("text").attr("x", L + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Ht[0]).attr("transform", `translate(0,${Se * 20 + 10})`), Se += 1;
      });
    };
    return jr(
      u,
      () => {
        cs(() => {
          rt();
        });
      },
      { deep: !0 }
    ), Ko(() => {
      window.addEventListener("resize", w), cs(() => {
        rt();
      });
    }), pd(() => {
      window.removeEventListener("resize", w), _ && clearTimeout(_);
    }), (W, et) => (mt(), Et("div", o2, [
      $("div", i2, [
        $("div", {
          id: "forecastgraph",
          ref_key: "graphContainer",
          ref: c,
          style: { height: "250px" },
          class: "forecast-graph-container"
        }, null, 512)
      ])
    ]));
  }
}, a2 = { class: "row mb-3" }, l2 = { class: "col" }, c2 = {
  class: "card",
  id: "forecastgrid",
  style: { "background-color": "transparent" }
}, u2 = { class: "forecast-grid-container" }, f2 = {
  class: "pull-left",
  style: { "border-top-left-radius": "6px", "border-bottom-left-radius": "6px" }
}, d2 = {
  class: "table-sm table-hover",
  id: "forecasttabletags"
}, p2 = {
  key: 0,
  style: { "white-space": "nowrap", "text-transform": "capitalize" }
}, h2 = {
  key: 1,
  style: { "white-space": "nowrap", "text-transform": "capitalize" }
}, m2 = {
  id: "forecasttable",
  name: "forecasttable",
  class: "scrollbar",
  style: { "overflow-x": "scroll", "border-top-right-radius": "6px", "border-bottom-right-radius": "6px" }
}, g2 = {
  class: "table-sm table-hover",
  id: "fforecasttable"
}, b2 = {
  class: "thead-default",
  id: "fforecasttablehead"
}, _2 = { id: "row0" }, v2 = { id: "forecasttablebody" }, y2 = ["data-index", "data-measure", "value", "tabindex", "onInput", "onFocus"], w2 = {
  key: 1,
  class: "text-center text-nowrap"
}, E2 = {
  key: 0,
  class: "red"
}, S2 = { key: 1 }, k2 = ["href"], x2 = {
  key: 3,
  class: "fa fa-warning text-danger"
}, C2 = {
  __name: "ForecastTable",
  setup(r) {
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = $n(), c = window.grid.formatNumber, u = Ne(() => s.buckets), h = s.measures, b = e("Demand outlier"), _ = Ne(() => {
      if (!u.value) return [];
      const z = s.getBucketIndexFromName(s.currentBucketName) || 0;
      return u.value.slice(z);
    }), w = Ne(() => u.value ? (s.setPreselectedBucketIndexes(), s.preselectedBucketIndexes) : []), S = (z) => z ? new Date(z).toLocaleDateString() : "", A = (z, K) => {
      const gt = h[K];
      if (!gt) return;
      const lt = s.getBucketIndexFromName(z.bucket);
      let ct, _t, Rt;
      if (gt.name.endsWith("1ago")) {
        const xt = s.getBucket(lt, 1);
        if (xt >= 0 && u.value[xt]) {
          const It = s.getBaseMeasureName(gt.name);
          ct = u.value[xt][It], _t = xt, Rt = u.value[xt].outlier;
        }
      } else if (gt.name.endsWith("2ago")) {
        const xt = s.getBucket(lt, 2);
        if (xt >= 0 && u.value[xt]) {
          const It = s.getBaseMeasureName(gt.name);
          ct = u.value[xt][It], _t = xt, Rt = u.value[xt].outlier;
        }
      } else if (gt.name.endsWith("3ago")) {
        const xt = s.getBucket(lt, 3);
        if (xt >= 0 && u.value[xt]) {
          const It = s.getBaseMeasureName(gt.name);
          ct = u.value[xt][It], _t = xt, Rt = u.value[xt].outlier;
        }
      } else
        ct = z[K], _t = lt, Rt = z.outlier;
      return { value: ct, idx: _t, outlier: Rt };
    }, x = (z, K) => {
      const gt = s.getBucketIndexFromName(z);
      s.setEditFormValues(
        "startDate",
        u.value[gt].startdate.split(" ")[0]
      ), s.setEditFormValues(
        "endDate",
        u.value[gt].enddate.split(" ")[0]
      ), s.setEditFormValues("selectedMeasure", h[K]), s.setEditFormValues("mode", "set"), s.setEditFormValues("setTo", u.value[gt][K]), s.setPreselectedBucketIndexes();
    }, D = (z, K) => {
      if (R(z.bucket, K))
        return s.bucketChanges[s.getBucketIndexFromName(z.bucket)][K];
      const gt = A(
        z,
        K,
        _.value.indexOf(z)
      );
      return (gt == null ? void 0 : gt.value) ?? null;
    }, Q = (z, K) => z == null ? "" : K.formatter === "currency" ? `${s.currency[0] || ""}${c(z, 0)}${s.currency[1] || ""}` : c(z), rt = (z) => z.includes("backlog"), W = (z, K) => A(
      z,
      K,
      _.value.indexOf(z)
    ).outlier === 1, et = (z, K) => s.editForm.selectedMeasure ? w.value.indexOf(s.getBucketIndexFromName(z)) > -1 && K === s.editForm.selectedMeasure.name : !1, R = (z, K) => {
      if (!s.editForm.selectedMeasure) return !1;
      const gt = s.getBucketIndexFromName(z).toString();
      return Object.keys(s.bucketChanges).includes(gt) && s.bucketChanges[gt][K] !== void 0;
    }, L = (z, K) => {
      var ct;
      const gt = D(K, z);
      return !gt || gt === 0 ? !1 : [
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
      ].includes((ct = h[z]) == null ? void 0 : ct.name);
    }, it = (z, K) => {
      if (!u.value) return "#";
      const gt = encodeURIComponent(s.item.Name || "All items"), lt = encodeURIComponent(s.location.Name || "All locations"), ct = encodeURIComponent(
        s.customer.Name || "Generic customer"
      );
      let _t = K.startdate.split("-"), Rt = K.enddate.split("-");
      return z.endsWith("1ago") ? (_t[0] = parseInt(_t[0]) - 1, Rt[0] = parseInt(Rt[0]) - 1) : z.endsWith("2ago") ? (_t[0] = parseInt(_t[0]) - 2, Rt[0] = parseInt(Rt[0]) - 2) : z.endsWith("3ago") && (_t[0] = parseInt(_t[0]) - 3, Rt[0] = parseInt(Rt[0]) - 3), _t = _t.join("-"), Rt = Rt.join("-"), `${window.url_prefix || ""}/forecast/demand/?noautofilter&item__name__ico=${gt}&location__name__ico=${lt}&customer__name__ico=${ct}&due__gte=${_t}&due__lt=${Rt}`;
    }, G = yl((z, K, gt) => {
      s.setEditFormValues("mode", "set"), s.setEditFormValues("setTo", gt), s.applyForecastChanges();
    }, 300), ot = (z, K, gt) => {
      const lt = gt.target.value;
      G(z, K, lt);
    };
    jr(
      () => JSON.stringify(s.bucketChanges),
      () => {
        cs(() => {
          document.querySelectorAll("input.ng-dirty").forEach((K) => {
            const gt = K.getAttribute("data-index"), lt = K.getAttribute("data-measure");
            gt && lt && s.bucketChanges[s.getBucketIndexFromName(
              _.value[gt].bucket
            )] && (K.value = s.bucketChanges[s.getBucketIndexFromName(
              _.value[gt].bucket
            )][lt] || K.value);
          });
        });
      }
    );
    const nt = (z) => {
      var gt;
      const K = (gt = z.target.closest("a")) == null ? void 0 : gt.getAttribute("href");
      K && (window.location.href = K);
    };
    return (z, K) => {
      const gt = Xo("tooltip");
      return mt(), Et("div", a2, [
        $("div", l2, [
          $("div", c2, [
            $("div", u2, [
              $("div", f2, [
                $("table", d2, [
                  K[1] || (K[1] = $("thead", { class: "thead-default" }, [
                    $("tr", null, [
                      $("th", { style: { "background-color": "var(--bs-card-cap-bg)", "border-top-left-radius": "6px" } }, "   ")
                    ])
                  ], -1)),
                  $("tbody", null, [
                    (mt(!0), Et(De, null, vn(B(s).tableRows, (lt) => (mt(), Et("tr", { key: lt }, [
                      B(h)[lt].mode_future !== "edit" ? (mt(), Et("td", p2, wt(B(h)[lt].label || lt), 1)) : (mt(), Et("td", h2, [
                        Ae(wt(B(h)[lt].label || lt) + " ", 1),
                        K[0] || (K[0] = $("input", {
                          style: { width: "0" },
                          class: "invisible"
                        }, null, -1))
                      ]))
                    ]))), 128))
                  ])
                ])
              ]),
              $("form", m2, [
                $("table", g2, [
                  $("thead", b2, [
                    $("tr", _2, [
                      (mt(!0), Et(De, null, vn(_.value, (lt, ct) => xn((mt(), Et("th", {
                        key: ct,
                        class: "text-center text-nowrap",
                        style: { "background-color": "var(--bs-card-cap-bg)" }
                      }, [
                        Ae(wt(lt.bucket), 1)
                      ])), [
                        [
                          gt,
                          `${S(lt.startdate)} - ${S(lt.enddate)}`
                        ]
                      ])), 128))
                    ])
                  ]),
                  $("tbody", v2, [
                    (mt(!0), Et(De, null, vn(B(s).tableRows, (lt, ct) => (mt(), Et("tr", { key: ct }, [
                      (mt(!0), Et(De, null, vn(_.value, (_t, Rt) => (mt(), Et("td", { key: Rt }, [
                        A(_t, lt) !== void 0 ? (mt(), Et(De, { key: 0 }, [
                          B(h)[lt].mode_future === "edit" ? (mt(), Et(De, { key: 0 }, [
                            $("input", {
                              class: sn([{
                                "edit-cell": et(_t.bucket, lt),
                                "ng-dirty": R(_t.bucket, lt)
                              }, "smallpadding"]),
                              "data-index": Rt,
                              "data-measure": B(s).getBaseMeasureName(lt),
                              type: "number",
                              value: D(_t, lt),
                              tabindex: ct,
                              onInput: (xt) => ot(_t, lt, xt),
                              onFocus: (xt) => x(_t.bucket, lt)
                            }, null, 42, y2),
                            K[2] || (K[2] = $("br", null, null, -1))
                          ], 64)) : (mt(), Et("div", w2, [
                            rt(lt) && D(_t, lt) > 0 ? (mt(), Et("span", E2, wt(Q(
                              D(_t, lt),
                              B(h)[lt]
                            )), 1)) : (mt(), Et("span", S2, wt(Q(
                              D(_t, lt),
                              B(h)[lt]
                            )), 1)),
                            L(lt, _t) ? (mt(), Et("a", {
                              key: 2,
                              href: it(lt, _t),
                              onClick: _l(nt, ["prevent", "stop"])
                            }, [...K[3] || (K[3] = [
                              $("span", { class: "ps-1 fa fa-caret-right" }, null, -1)
                            ])], 8, k2)) : Gt("", !0),
                            W(_t, lt) ? xn((mt(), Et("span", x2, null, 512)), [
                              [gt, B(b)]
                            ]) : Gt("", !0)
                          ]))
                        ], 64)) : (mt(), Et(De, { key: 1 }, [], 64))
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
}, M2 = {
  class: "row mb-3",
  "data-ng-show": "showtab=='forecast'"
}, A2 = { class: "col-12 col-lg-auto mb-3" }, T2 = { class: "col-12 col-lg-auto mb-3" }, R2 = {
  __name: "ForecastTab",
  setup(r) {
    return (e, s) => (mt(), Et("div", null, [
      Qn(s2),
      Qn(C2),
      $("div", M2, [
        $("div", A2, [
          Qn(P3)
        ]),
        $("div", T2, [
          Qn(t2)
        ])
      ])
    ]));
  }
}, N2 = {
  id: "commentsdata",
  class: "clear"
}, P2 = { class: "row" }, O2 = { class: "col" }, I2 = { style: { clear: "both" } }, L2 = ["value"], D2 = ["value"], F2 = ["value"], $2 = ["value"], U2 = ["placeholder"], z2 = { key: 0 }, B2 = ["id"], j2 = { class: "text-capitalize" }, q2 = { class: "float_right" }, H2 = {
  __name: "CommentsTab",
  setup(r) {
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = $n();
    function c() {
      return s.comments;
    }
    function u(_) {
      s.setCommentType(_);
    }
    const h = yl(() => {
      s.updateCommentContent(s.newComment);
    }, 300), b = (_) => {
      const w = _.split(" ");
      return w[0] = (w[0] === "itemlocation" ? e("item-location") : e(w[0])) + ":", w.join(" ");
    };
    return (_, w) => (mt(), Et("div", N2, [
      $("div", P2, [
        $("div", O2, [
          $("div", I2, [
            $("input", {
              type: "submit",
              role: "button",
              id: "commentitem",
              value: B(e)("new item comment"),
              onClick: w[0] || (w[0] = (S) => u("item")),
              "aria-disabled": "false",
              class: sn([B(s).commentType === "item" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, L2),
            $("input", {
              type: "submit",
              role: "button",
              id: "commentitemlocation",
              value: B(e)("new item-location comment"),
              onClick: w[1] || (w[1] = (S) => u("itemlocation")),
              "aria-disabled": "false",
              class: sn([
                B(s).commentType === "itemlocation" ? "active" : "inactive",
                "btn btn-primary text-capitalize me-1"
              ])
            }, null, 10, D2),
            $("input", {
              type: "submit",
              role: "button",
              id: "commentlocation",
              value: B(e)("new location comment"),
              onClick: w[2] || (w[2] = (S) => u("location")),
              "aria-disabled": "false",
              class: sn([B(s).commentType === "location" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, F2),
            $("input", {
              type: "submit",
              role: "button",
              id: "commentcustomer",
              value: B(e)("new customer comment"),
              onClick: w[3] || (w[3] = (S) => u("customer")),
              "aria-disabled": "false",
              class: sn([B(s).commentType === "customer" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, $2),
            xn($("textarea", {
              class: "form-control mt-2 mb-2",
              style: { resize: "vertical", width: "100%" },
              id: "newcomment",
              rows: "5",
              "onUpdate:modelValue": w[4] || (w[4] = (S) => B(s).newComment = S),
              onInput: w[5] || (w[5] = (...S) => B(h) && B(h)(...S)),
              placeholder: B(e)("Enter your comment here...")
            }, "          ", 40, U2), [
              [hd, B(s).commentType],
              [zg, B(s).newComment]
            ]),
            w[7] || (w[7] = $("br", null, null, -1)),
            c().length > 0 ? (mt(), Et("div", z2, [
              (mt(!0), Et(De, null, vn(c(), (S, A) => (mt(), Et("div", {
                id: "pastcomments" + A,
                key: A
              }, [
                w[6] || (w[6] = $("hr", null, null, -1)),
                $("h3", j2, wt(S.user) + " - " + wt(b(S.type)), 1),
                $("span", q2, wt(B(a0)(S.lastmodified)) + " " + wt(B(l0)(S.lastmodified)), 1),
                $("pre", null, wt(S.comment), 1)
              ], 8, B2))), 128))
            ])) : Gt("", !0)
          ])
        ])
      ])
    ]));
  }
}, V2 = { class: "row align-items-center" }, W2 = { class: "col-auto" }, Y2 = { class: "form-inline" }, K2 = ["disabled"], X2 = ["disabled"], G2 = { class: "col" }, J2 = { key: 0 }, Q2 = { key: 1 }, Z2 = ["href"], tw = { key: 2 }, ew = ["href"], nw = { key: 3 }, rw = ["href"], ow = {
  id: "tabs",
  class: "col-auto form-inline"
}, iw = { class: "nav nav-tabs" }, sw = { class: "tab-content mt-3 mb-3" }, aw = {
  __name: "ForcastDetails",
  setup(r) {
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = $n(), c = Ne(() => window.database);
    function u() {
      s.hasChanges && s.saveForecastChanges();
    }
    function h() {
      s.hasChanges && s.undo();
    }
    return (b, _) => {
      const w = Xo("tooltip");
      return mt(), Et("div", null, [
        $("div", V2, [
          $("div", W2, [
            $("div", Y2, [
              xn((mt(), Et("button", {
                id: "save",
                class: sn(["btn btn-primary me-1 text-capitalize", B(s).hasChanges ? "btn-danger" : ""]),
                onClick: _[0] || (_[0] = (S) => u()),
                disabled: !B(s).hasChanges
              }, [
                Ae(wt(B(e)("save")), 1)
              ], 10, K2)), [
                [w, B(e)("Save changes")]
              ]),
              xn((mt(), Et("button", {
                id: "undo",
                class: sn(["btn btn-primary text-capitalize", B(s).hasChanges ? "btn-danger" : ""]),
                onClick: _[1] || (_[1] = (S) => h()),
                disabled: !B(s).hasChanges
              }, [
                Ae(wt(B(e)("Undo")), 1)
              ], 10, X2)), [
                [w, B(e)("Undo changes")]
              ])
            ])
          ]),
          $("div", G2, [
            (mt(!0), Et(De, null, vn(B(s).currentSequence, (S, A) => (mt(), Et("h1", {
              class: "d-inline",
              key: S
            }, [
              A > 0 ? (mt(), Et("span", J2, " - ")) : Gt("", !0),
              S === "I" ? (mt(), Et("span", Q2, [
                Ae(wt(B(s).item.Name) + wt(B(s).item.Description ? " (" + B(s).item.Description + ")" : "") + " ", 1),
                $("a", {
                  href: "/" + c.value + "/detail/input/item/" + B(s).item.Name + "/",
                  "onclick.stop": ""
                }, [..._[5] || (_[5] = [
                  $("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Z2)
              ])) : Gt("", !0),
              S === "L" ? (mt(), Et("span", tw, [
                Ae(wt(B(s).location.Name) + wt(B(s).location.Description ? " (" + B(s).location.Description + ")" : "") + " ", 1),
                $("a", {
                  href: "/" + c.value + "/detail/input/location/" + B(s).location.Name + "/",
                  "onclick.stop": ""
                }, [..._[6] || (_[6] = [
                  $("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, ew)
              ])) : Gt("", !0),
              S === "C" ? (mt(), Et("span", nw, [
                Ae(wt(B(s).customer.Name) + wt(B(s).customer.Description ? " (" + B(s).customer.Description + ")" : "") + " ", 1),
                $("a", {
                  href: "/" + c.value + "/detail/input/customer/" + B(s).customer.Name + "/",
                  "onclick.stop": ""
                }, [..._[7] || (_[7] = [
                  $("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, rw)
              ])) : Gt("", !0)
            ]))), 128))
          ]),
          $("div", ow, [
            $("ul", iw, [
              $("li", {
                class: "nav-item",
                id: "attributestab",
                role: "presentation",
                onClick: _[2] || (_[2] = (S) => B(s).setShowTab("attributes"))
              }, [
                $("a", {
                  class: sn([[
                    "text-capitalize",
                    { "nav-link": !0, active: B(s).showTab === "attributes" }
                  ], "text-capitalize nav-link"])
                }, [
                  $("span", null, wt(B(e)("attributes")), 1)
                ], 2)
              ]),
              $("li", {
                class: "nav-item",
                id: "forecasttab",
                role: "presentation",
                onClick: _[3] || (_[3] = (S) => B(s).setShowTab("forecast"))
              }, [
                $("a", {
                  class: sn([[
                    "text-capitalize",
                    { "nav-link": !0, active: B(s).showTab === "forecast" }
                  ], "text-capitalize nav-link"])
                }, [
                  $("span", null, wt(B(e)("forecast")), 1)
                ], 2)
              ]),
              $("li", {
                class: "nav-item",
                id: "commentstab",
                role: "presentation",
                onClick: _[4] || (_[4] = (S) => B(s).setShowTab("comments"))
              }, [
                $("a", {
                  class: sn([[
                    "text-capitalize",
                    { "nav-link": !0, active: B(s).showTab === "comments" }
                  ], "text-capitalize nav-link"])
                }, [
                  $("span", null, wt(B(e)("comments")), 1)
                ], 2)
              ])
            ])
          ])
        ]),
        $("div", sw, [
          B(s).showTab === "attributes" ? (mt(), Ln(r3, { key: 0 })) : Gt("", !0),
          B(s).showTab === "forecast" ? (mt(), Ln(R2, { key: 1 })) : Gt("", !0),
          B(s).showTab === "comments" ? (mt(), Ln(H2, { key: 2 })) : Gt("", !0)
        ])
      ]);
    };
  }
}, lw = { class: "modal-dialog modal-dialog-centered" }, cw = { class: "modal-content" }, uw = { class: "modal-header bg-danger" }, fw = { class: "modal-title" }, dw = {
  class: "modal-body",
  style: { "max-height": "350px", overflow: "auto" }
}, pw = {
  key: 0,
  class: "mb-3"
}, hw = { class: "mb-0" }, mw = {
  key: 1,
  class: "mt-3"
}, gw = { class: "modal-footer" }, bw = {
  key: 1,
  class: "modal-backdrop fade show"
}, _w = {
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
  setup(r, { emit: e }) {
    const s = r, c = e, u = Ne({
      get: () => s.modelValue,
      set: (_) => c("update:modelValue", _)
    }), h = () => {
      u.value = !1, c("close");
    }, b = (_) => {
      _.target === _.currentTarget && h();
    };
    return (_, w) => (mt(), Et("div", null, [
      u.value ? (mt(), Et("div", {
        key: 0,
        class: "modal fade show",
        style: { display: "block", "z-index": "10000" },
        tabindex: "-1",
        role: "dialog",
        onClick: b
      }, [
        $("div", lw, [
          $("div", cw, [
            $("div", uw, [
              $("h5", fw, wt(r.title), 1),
              $("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                onClick: h
              })
            ]),
            $("div", dw, [
              r.message ? (mt(), Et("div", pw, [
                $("p", hw, wt(r.message), 1)
              ])) : Gt("", !0),
              r.details ? (mt(), Et("div", mw, wt(r.details), 1)) : Gt("", !0),
              an(_.$slots, "content")
            ]),
            $("div", gw, [
              an(_.$slots, "actions", {}, () => [
                $("button", {
                  type: "button",
                  class: "btn btn-primary",
                  onClick: h
                }, " Close ")
              ])
            ])
          ])
        ])
      ])) : Gt("", !0),
      u.value ? (mt(), Et("div", bw)) : Gt("", !0)
    ]));
  }
}, vw = { class: "row mb-3" }, yw = { class: "row mb-3" }, ww = {
  __name: "App",
  setup(r) {
    const { t: e } = Mn(), s = $n(), c = Ne({
      get: () => !!s.error && s.error.showError,
      set: (u) => {
        u || (s.error = {
          showError: !1,
          message: "",
          details: "",
          type: "error",
          title: ""
        });
      }
    });
    return (u, h) => {
      var b, _, w, S, A;
      return mt(), Et("main", null, [
        $("div", null, [
          $("div", vw, [
            Qn(q1)
          ]),
          $("div", yw, [
            Qn(aw)
          ]),
          Qn(_w, {
            modelValue: c.value,
            "onUpdate:modelValue": h[0] || (h[0] = (x) => c.value = x),
            title: ((b = B(s).error) == null ? void 0 : b.title) || B(e)("Error"),
            message: ((_ = B(s).error) == null ? void 0 : _.message) || "",
            details: ((w = B(s).error) == null ? void 0 : w.details) || "",
            type: ((S = B(s).error) == null ? void 0 : S.type) || "error",
            "show-details": !!((A = B(s).error) != null && A.details)
          }, null, 8, ["modelValue", "title", "message", "details", "type", "show-details"])
        ])
      ]);
    };
  }
}, Ew = { show: 500, hide: 100 };
function Dp(r) {
  return typeof r == "string" ? { title: r } : { ...r || {} };
}
function Fp(r, e) {
  return e.title ?? r.getAttribute("data-bs-title") ?? r.getAttribute("title") ?? "";
}
function $p(r, e) {
  if (r.hasAttribute("data-bs-delay"))
    try {
      return JSON.parse(r.getAttribute("data-bs-delay"));
    } catch {
    }
  return e.delay !== void 0 ? e.delay : { ...Ew };
}
function Up(r, e) {
  const s = Dp(e);
  return JSON.stringify([
    Fp(r, s),
    s.placement ?? r.getAttribute("data-bs-placement") ?? "top",
    s.trigger ?? "hover",
    $p(r, s),
    s.html ?? r.getAttribute("data-bs-html") ?? "false"
  ]);
}
function Sw(r, e) {
  const s = Dp(e), c = Fp(r, s);
  c && r.setAttribute("data-bs-title", c);
  const u = r.getAttribute("data-bs-html");
  return window.bootstrap.Tooltip.getOrCreateInstance(r, {
    container: "body",
    trigger: s.trigger ?? "hover",
    placement: s.placement ?? r.getAttribute("data-bs-placement") ?? "top",
    delay: $p(r, s),
    html: s.html ?? u === "true"
  });
}
function kw(r) {
  return r == null || r === !1 ? !1 : typeof r == "string" ? r !== "" : r.title !== null && r.title !== void 0 && r.title !== "";
}
function xw(r) {
  return zp(r).some(
    (e) => e.classList.contains("show") || e.getAttribute("aria-expanded") === "true"
  );
}
function ad(r, e) {
  var c;
  const s = window.bootstrap.Tooltip.getInstance(r);
  if (s && s.dispose(), r.removeAttribute("data-bs-original-title"), !kw(e)) {
    r._vTooltipSig = null;
    return;
  }
  Sw(r, e), xw(r) && ((c = window.bootstrap.Tooltip.getInstance(r)) == null || c.disable()), r._vTooltipSig = Up(r, e);
}
function zp(r) {
  var e;
  return (e = r.matches) != null && e.call(r, '[data-bs-toggle="dropdown"]') ? [r] : [...r.querySelectorAll('[data-bs-toggle="dropdown"]')];
}
function ld(r) {
  const e = zp(r);
  if (!e.length)
    return null;
  const s = () => {
    const u = window.bootstrap.Tooltip.getInstance(r);
    u && (u.hide(), u.disable());
  }, c = () => {
    var u;
    (u = window.bootstrap.Tooltip.getInstance(r)) == null || u.enable();
  };
  return e.forEach((u) => {
    u.addEventListener("show.bs.dropdown", s), u.addEventListener("hide.bs.dropdown", c);
  }), () => {
    e.forEach((u) => {
      u.removeEventListener("show.bs.dropdown", s), u.removeEventListener("hide.bs.dropdown", c);
    });
  };
}
function Xa(r) {
  typeof r._vTooltipDropdownCleanup == "function" && (r._vTooltipDropdownCleanup(), r._vTooltipDropdownCleanup = null);
}
const Cw = {
  mounted(r, e) {
    window.bootstrap && (ad(r, e.value), Xa(r), r._vTooltipDropdownCleanup = ld(r));
  },
  updated(r, e) {
    window.bootstrap && (Up(r, e.value) !== r._vTooltipSig && ad(r, e.value), Xa(r), r._vTooltipDropdownCleanup = ld(r));
  },
  unmounted(r) {
    if (Xa(r), !window.bootstrap) return;
    const e = window.bootstrap.Tooltip.getInstance(r);
    e && e.dispose(), r._vTooltipSig = null;
  }
}, Mw = { style: { "text-align": "center" } }, Ga = 150, Aw = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(r) {
    const e = Be(null);
    function s() {
      return typeof window > "u" ? 345 : Math.max(Ga, Math.min(345, window.innerHeight - 340));
    }
    function c() {
      return typeof window > "u" ? 1 / 0 : Math.max(Ga, window.innerHeight - 150);
    }
    const u = Be(s());
    let h = !1, b = 0, _ = 0;
    function w(D) {
      h = !0, b = D.clientY, _ = u.value;
      try {
        D.target.setPointerCapture(D.pointerId);
      } catch {
      }
      D.preventDefault();
    }
    function S(D) {
      if (!h) return;
      const Q = _ + (D.clientY - b);
      u.value = Math.max(Ga, Math.min(c(), Q));
    }
    function A() {
      h = !1;
    }
    function x() {
      u.value > c() && (u.value = c());
    }
    return Ko(() => {
      window.addEventListener("pointermove", S), window.addEventListener("pointerup", A), window.addEventListener("resize", x);
    }), bl(() => {
      window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", A), window.removeEventListener("resize", x);
    }), (D, Q) => (mt(), Ln(B(Hg), {
      meta: r.meta,
      origin: r.origin,
      search: r.search,
      "help-url": "user-interface/plan-analysis/supply-path-where-used.html"
    }, {
      "before-table": dn(() => [
        $("div", {
          ref_key: "graphHost",
          ref: e,
          "data-d3-path": "",
          id: "svggraph",
          style: Bo({
            clear: "both",
            height: u.value + "px",
            overflow: "hidden"
          })
        }, null, 4),
        $("div", Mw, [
          $("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: w
          }, null, 32)
        ]),
        Q[0] || (Q[0] = $("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
};
function Tw(r) {
  if (r)
    try {
      if (typeof r.matches == "function" && r.matches("#graph,[data-d3-single]"))
        return r;
      if (typeof r.querySelector == "function") {
        const e = r.querySelector("#graph,[data-d3-single]");
        if (e) return e;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function Dl() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Rw(r, e, s) {
  const c = Dl();
  let u = 0, h = 0;
  if (r && (u = r.clientWidth || 0, h = r.clientHeight || 0), (!u || !h) && c)
    try {
      !u && e && (u = c(e).width() || 0), !h && s && (h = c(s).height() || 0);
    } catch {
    }
  return { width: u, height: h };
}
function Nw(r, e) {
  if (r && typeof r.querySelector == "function") {
    const c = r.querySelector(e);
    if (c && c.clientWidth) return c.clientWidth;
    if (r.clientWidth) return r.clientWidth;
  }
  const s = Dl();
  if (s)
    try {
      const c = s(e).width();
      if (c) return c;
    } catch {
    }
  return 0;
}
function Pw({ hostEl: r, singleEl: e, single: s }) {
  if (s) return e ? [e] : [];
  const c = Dl(), u = r || (typeof document < "u" ? document : null);
  if (c && u)
    try {
      if (u === document) return c("#grid").find(".graph").toArray();
      const h = c(u).find(".graph").toArray();
      if (h.length) return h;
    } catch {
    }
  return u && typeof u.querySelectorAll == "function" ? Array.from(u.querySelectorAll(".graph")) : [];
}
function Bp(r) {
  const e = r || (typeof document < "u" ? document : null);
  if (!(!e || typeof e.querySelectorAll != "function"))
    try {
      e.querySelectorAll("svg").forEach((s) => s.remove());
    } catch {
    }
}
const Ow = {
  key: 0,
  class: "text-center mt-5"
}, Iw = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Lw = {
  __name: "PathReportView",
  setup(r) {
    function e({
      prefix: S = "",
      d3: A = null
    } = {}) {
      let x = [], D = [], Q = {}, rt = {}, W = {}, et = {}, R = 0, L = 0, it = 150, G = null, ot = null, nt = null, z = null, K = null, gt = null, lt = null, ct = null, _t = { translate: [0, 0], scale: 1 }, Rt = null, xt = null, It = null, jt = null, ue = !1;
      const be = {}, fe = {}, Jt = {};
      let Xt = null;
      function ne() {
        if (typeof document > "u" || document.getElementById("frepple-path-styles")) return;
        const H = document.createElement("style");
        H.id = "frepple-path-styles", H.textContent = `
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
`, document.head.appendChild(H);
      }
      const Ft = () => {
        var H, pt;
        if (Xt) {
          if ((H = Xt.matches) != null && H.call(Xt, "#svggraph,[data-d3-single]")) return Xt;
          const J = (pt = Xt.querySelector) == null ? void 0 : pt.call(Xt, "#svggraph,[data-d3-path]");
          return J || Xt;
        }
        return typeof document < "u" ? document.getElementById("svggraph") : null;
      };
      function Se(H) {
        return H && [
          "operation",
          "operation_alternate",
          "routing",
          "split",
          "alternate",
          "itemsupplier",
          "itemdistribution",
          "itemdistribution_alternate"
        ].includes(H.type);
      }
      function Ht(H) {
        switch (H) {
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
      function ce(H) {
        if (H === void 0 || H === "") return "";
        let pt = "";
        for (const J in H) {
          const F = Array.isArray(H[J]) ? H[J][0] : H[J];
          pt += F + `<a href="${S}/detail/input/resource/` + window.admin_escape(String(F)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
        }
        return pt;
      }
      function Vt(H) {
        return H.type === "resource" ? "resource" : H.type === "buffer" ? "buffer" : "operation";
      }
      function Yt() {
        return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
      }
      function Zt(H) {
        if (!H || !H.operation || typeof document > "u")
          return "";
        const pt = document.createElement("div");
        return pt.innerHTML = H.operation, (pt.textContent || "").trim();
      }
      function Oe() {
        const H = typeof window < "u" ? window.jQuery : null;
        if (!H) return { jq: null, grid: null, ids: [] };
        const pt = H("#grid");
        if (!pt.length) return { jq: H, grid: null, ids: [] };
        try {
          return { jq: H, grid: pt, ids: pt.jqGrid("getDataIDs") || [] };
        } catch {
          return { jq: H, grid: null, ids: [] };
        }
      }
      function Ke() {
        const H = typeof window < "u" ? window.jQuery : null;
        H && H("#grid").find(".table-success").removeClass("table-success");
      }
      function $t(H) {
        const { jq: pt, grid: J, ids: F } = Oe();
        if (!pt || !J) return;
        let St = null;
        for (const en of F) {
          const _e = Zt(J.jqGrid("getRowData", en));
          if (_e && H.indexOf(_e) >= 0) {
            const nn = J.find("#" + pt.escapeSelector(String(en)));
            nn.addClass("table-success"), St || (St = nn);
          }
        }
        if (!St) return;
        const Dt = St.closest(".ui-jqgrid-bdiv");
        if (!Dt.length) return;
        const Ut = St[0].offsetTop, ae = Dt.scrollTop(), se = Dt.height(), Ye = St.outerHeight();
        (Ut < ae || Ut + Ye > ae + se) && Dt.stop().animate({ scrollTop: Ut - se / 2 + Ye / 2 }, 200);
      }
      function te(H) {
        const pt = Yt();
        pt && (pt.textContent = H.tooltip ? H.tooltip.join(`
`) : H.name, pt.style.display = "block"), $t(H.operationNames || [H.name]);
      }
      function Le() {
        const H = Yt(), pt = typeof window < "u" ? window.jQuery : null, J = A.event;
        if (!H || !pt || !J) return;
        const F = pt(H).outerWidth(), St = pt(H).outerHeight();
        let Dt = J.clientX + 10, Ut = J.clientY - 32;
        Dt + F > window.innerWidth && (Dt = J.clientX - F - 10), Ut + St > window.innerHeight && (Ut = J.clientY - St - 8), Ut < 0 && (Ut = J.clientY + 16), H.style.left = Dt + "px", H.style.top = Ut + "px";
      }
      function He() {
        const H = Yt();
        H && (H.style.display = "none"), Ke();
      }
      function Ve(H) {
        if (!G || !lt) return;
        const pt = G.attr("viewBox");
        if (!pt) return;
        const [J, F, St, Dt] = pt.split(/[\s,]+/).map(Number), Ut = _t.scale || 1, [ae, se] = _t.translate || [0, 0], Ye = H.x * Ut + ae, en = H.y * Ut + se, _e = 60;
        if (Ye > J + _e && Ye < J + St - _e && en > F + _e && en < F + Dt - _e)
          return;
        const nn = J + St / 2 - H.x * Ut, Xe = F + Dt / 2 - H.y * Ut;
        lt.translate([nn, Xe]), _t = { translate: [nn, Xe], scale: Ut };
        const cr = "translate(" + nn + "," + Xe + ") scale(" + Ut + ")";
        for (const Sr of [ot, ct])
          Sr && Sr.transition().duration(300).attr("transform", cr);
      }
      function we(H, pt) {
        nt && nt.each(function(J) {
          if (!J || !(J.id === H.id || J.operationNames && J.operationNames.indexOf(pt) >= 0)) return;
          const St = A.select(this);
          this.style.setProperty(
            "--node-translate",
            St.attr("transform") || "translate(0,0)"
          ), St.classed("path-node-highlight", !0);
        });
      }
      function Bt() {
        nt && A.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
      }
      function P(H) {
        const pt = typeof window < "u" ? window.jQuery : null;
        if (!pt) return;
        const J = pt("#grid").jqGrid("getRowData", pt(H).attr("id")), F = Zt(J);
        if (!F || !(F in Q)) return;
        const St = x[Q[F]];
        St && (Ve(St), we(St, F));
      }
      function U(H) {
        const pt = H.currentTarget;
        It && clearTimeout(It), jt = pt, It = setTimeout(() => {
          It = null, jt === pt && P(pt);
        }, 1e3);
      }
      function st() {
        It && (clearTimeout(It), It = null), jt = null, Bt();
      }
      function Tt() {
        const H = typeof window < "u" ? window.jQuery : null;
        !H || ue || (H(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", U), H(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", st), ue = !0);
      }
      function Kt() {
        const H = typeof window < "u" ? window.jQuery : null;
        !H || !ue || (H(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), H(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), ue = !1);
      }
      function ie() {
        const H = Ft();
        if (!H) return null;
        const pt = typeof getComputedStyle == "function" ? getComputedStyle(H) : null, J = pt ? (parseFloat(pt.paddingLeft) || 0) + (parseFloat(pt.paddingRight) || 0) : 0, F = pt ? (parseFloat(pt.paddingTop) || 0) + (parseFloat(pt.paddingBottom) || 0) : 0;
        return {
          el: H,
          width: Math.max(200, (H.clientWidth || 800) - J),
          height: Math.max(150, (H.clientHeight || 400) - F)
        };
      }
      function We(H) {
        let pt = H.halfW || 52, J = H.halfH || 14;
        return (H.type === "routing" || H.type === "alternate" || H.type === "split") && H.numsuboperations > 0 && (H.type === "alternate" || H.type === "split" ? J = 13 * (2 + H.numsuboperations) : J = 13 * 1.4), [pt, J];
      }
      function Ie() {
        if (!G) return;
        const H = ie();
        if (!H) return;
        let pt = 1 / 0, J = -1 / 0, F = 1 / 0, St = -1 / 0;
        for (const _e of x) {
          if (!Jt[_e.id]) continue;
          const [nn, Xe] = We(_e);
          _e.x - nn < pt && (pt = _e.x - nn), _e.x + nn > J && (J = _e.x + nn), _e.y - Xe < F && (F = _e.y - Xe), _e.y + Xe > St && (St = _e.y + Xe);
        }
        if (!isFinite(pt) || !isFinite(F)) return;
        F -= 50;
        const Dt = 40;
        let Ut = pt - Dt, ae = F - Dt, se = J - pt + 2 * Dt, Ye = St - F + 2 * Dt;
        const en = H.width / H.height;
        if (se / Ye < en) {
          const _e = Ye * en;
          Ut -= (_e - se) / 2, se = _e;
        } else {
          const _e = se / en;
          ae -= (_e - Ye) / 2, Ye = _e;
        }
        G.attr("width", H.width).attr("height", H.height).attr("viewBox", Ut + " " + ae + " " + se + " " + Ye), H.el.scrollTop = 0, H.el.scrollLeft = 0;
      }
      function ft() {
        if (!G) return;
        const H = ie();
        H && (G.attr("width", H.width), Ie());
      }
      function Ct() {
        if (xt && (clearTimeout(xt), xt = null), !!Rt) {
          try {
            Rt.disconnect();
          } catch {
          }
          Rt = null;
        }
      }
      function ke() {
        Ct();
        const H = Ft();
        !H || typeof ResizeObserver > "u" || (Rt = new ResizeObserver(() => {
          xt && clearTimeout(xt), xt = setTimeout(() => {
            xt = null, ft();
          }, 120);
        }), Rt.observe(H));
      }
      function ee(H, pt) {
        const J = {}, F = [H];
        for (J[H] = !0; F.length; ) {
          const St = F.pop();
          for (const Dt of D) {
            const Ut = Dt.source.id, ae = Dt.target.id;
            let se = -1;
            pt ? ae === St && (se = Ut) : Ut === St && (se = ae), se >= 0 && !J[se] && (J[se] = !0, F.push(se));
          }
        }
        return J;
      }
      function yn(H) {
        const pt = {};
        for (const J of x) J.level === H && (pt[J.id] = !0);
        return pt;
      }
      function wn(H, pt) {
        let J = !0;
        for (; J; ) {
          J = !1;
          for (const F of x) {
            if (!H[F.id] || F.parent < 0) continue;
            const St = x[F.parent];
            if (!(!St || St.type !== "routing")) {
              H[St.id] || (H[St.id] = !0, J = !0);
              for (const Dt of x)
                if (Dt.parent === St.id) {
                  H[Dt.id] || (H[Dt.id] = !0, J = !0);
                  const Ut = ee(Dt.id, pt);
                  for (const ae in Ut)
                    H[ae] || (H[ae] = !0, J = !0);
                }
            }
          }
        }
        return H;
      }
      function Vn(H, pt) {
        let J = !0;
        for (; J; ) {
          J = !1;
          for (const F of x) {
            if (!H[F.id] || F.parent < 0) continue;
            const St = x[F.parent];
            if (!St || St.type !== "routing") continue;
            const Dt = ee(F.id, !0);
            for (const Ut in Dt) {
              const ae = x[parseInt(Ut)];
              ae && ae.type === "buffer" && !pt[Ut] && !H[Ut] && (H[Ut] = !0, J = !0);
            }
          }
        }
        return H;
      }
      function Xr(H, pt) {
        let J = !0;
        for (; J; ) {
          J = !1;
          for (const F of x) {
            if (!H[F.id] || !Se(F)) continue;
            const St = ee(F.id, !0);
            for (const Dt in St)
              !pt[Dt] && !H[Dt] && (H[Dt] = !0, J = !0);
          }
        }
        return H;
      }
      function wr(H, pt) {
        for (const J of x) {
          if (J.type !== "resource" || pt && pt[J.id]) continue;
          let F = !0, St = !1;
          for (const Dt of D)
            if (Dt.type === "load" && Dt.target.id === J.id && (St = !0, !H[Dt.source.id])) {
              F = !1;
              break;
            }
          St && F && (H[J.id] = !0);
        }
        return H;
      }
      function Gr(H, pt) {
        let J = !0;
        for (; J; ) {
          J = !1;
          for (const F of x) {
            if (H[F.id] || pt && pt[F.id] || !Se(F)) continue;
            let St = !1, Dt = !0;
            for (const Ut of D) {
              if (Ut.type !== "flow") continue;
              let ae = null;
              if (Ut.source.id === F.id && Ut.target.type === "buffer" ? ae = Ut.target : Ut.target.id === F.id && Ut.source.type === "buffer" && (ae = Ut.source), !!ae && (St = !0, !H[ae.id])) {
                Dt = !1;
                break;
              }
            }
            St && Dt && (H[F.id] = !0, J = !0);
          }
        }
        return H;
      }
      function ti(H, pt) {
        for (const J of x) {
          if (J.type !== "buffer" || pt[J.id]) continue;
          let F = !1, St = !0;
          for (const Dt of D)
            if (Dt.type === "flow" && Dt.target.id === J.id && Se(Dt.source) && (F = !0, !H[Dt.source.id])) {
              St = !1;
              break;
            }
          F && St && (H[J.id] = !0);
        }
        return H;
      }
      function Wn() {
        for (const F of x) Jt[F.id] = !0;
        const H = {};
        let pt = null, J = null;
        for (const F in be)
          be[F] && (pt === null || parseFloat(F) < pt) && (pt = parseFloat(F));
        for (const F in fe)
          fe[F] && (J === null || parseFloat(F) > J) && (J = parseFloat(F));
        if (pt !== null) {
          let F = {};
          const St = yn(pt);
          for (const Dt in St) H[Dt] = !0;
          for (const Dt in St) {
            const Ut = ee(parseInt(Dt), !0);
            for (const ae in Ut)
              St[ae] || (F[ae] = !0);
          }
          F = wn(F, !0), F = ti(
            F,
            H
          ), F = Gr(
            F,
            H
          ), F = wr(
            F,
            H
          );
          for (const Dt in F)
            H[Dt] || (Jt[Dt] = !1);
        }
        if (J !== null) {
          let F = {};
          const St = yn(J), Dt = {};
          for (const Ut in St) {
            H[Ut] = !0;
            const ae = ee(parseInt(Ut), !0);
            for (const se in ae) Dt[se] = !0;
          }
          for (const Ut in St) {
            const ae = ee(parseInt(Ut), !1);
            for (const se in ae)
              St[se] || (F[se] = !0);
          }
          F = wn(
            F,
            !1
          ), F = Xr(
            F,
            Dt
          ), F = Vn(
            F,
            Dt
          ), F = ti(
            F,
            H
          ), F = Gr(
            F,
            H
          ), F = wr(
            F,
            H
          );
          for (const Ut in F)
            H[Ut] || (Jt[Ut] = !1);
        }
        nt && nt.style("display", (F) => Jt[F.id] ? null : "none"), z && z.style(
          "display",
          (F) => Jt[F.source.id] && Jt[F.target.id] ? null : "none"
        ), K && (K.style("display", (F) => {
          for (const St in be)
            if (be[St] && F.level > parseFloat(St))
              return "none";
          for (const St in fe)
            if (fe[St] && F.level < parseFloat(St))
              return "none";
          return null;
        }), K.selectAll("line.level-upstream-vertical").style(
          "display",
          (F) => F.show_upstream && !be[F.level] ? null : "none"
        ), K.selectAll("line.level-downstream-vertical").style(
          "display",
          (F) => F.show_downstream && !fe[F.level] ? null : "none"
        )), At();
      }
      function Ts(H, pt) {
        const J = pt === "upstream" ? be : fe;
        if (J[H]) delete J[H];
        else {
          for (const F in J) J[F] && delete J[F];
          J[H] = !0;
        }
        Wn();
      }
      function Un(H, pt) {
        A.event.stopPropagation(), Ts(H.level, pt);
      }
      function wo(H) {
        if (H.parent >= 0 && H.suboperindex >= 0) {
          const pt = x[H.parent], J = pt && pt.halfW ? 2 * pt.halfW : 105, F = pt && pt.numsuboperations > 0 ? pt.numsuboperations : 1, St = 8, Dt = 4, Ut = (J - 2 * St) / F;
          H._subopW = Ut - 2 * Dt;
        }
        return "translate(" + H.x + " " + H.y + ")";
      }
      function Eo(H) {
        const pt = 2 * H.alpha / 10;
        nt.attr("transform", (J) => {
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
          ].includes(J.type))
            if (J.parent >= 0)
              if (J.suboperindex < 0)
                J.x = x[J.parent].x, J.y = x[J.parent].y + (J.suboperindex + x[J.parent].numsuboperations + 1) * 30 - 5;
              else {
                const F = x[J.parent], St = F && F.halfW ? 2 * F.halfW : 105, Dt = St / 2, Ut = 8;
                J.y = x[J.parent].y, J.x = x[J.parent].x - Dt + Ut + (J.suboperindex - 0.5) * (St - 2 * Ut) / x[J.parent].numsuboperations;
              }
            else
              J.x = it * (0.5 + L - J.level), J.type !== "buffer" && (J.y += (1e3 - J.y) * pt);
          else J.parent < 0 && (J.type !== "resource" && (J.x = it * (0.5 + L - J.level)), J.y += (1e3 - J.y) * pt);
          return wo(J);
        }), Rs();
      }
      function Rs() {
        z && z.attr("d", function(H) {
          const pt = H.source, J = H.target, F = (pt.x + J.x) / 2;
          return `M${pt.x},${pt.y} C${F},${pt.y} ${F},${J.y} ${J.x},${J.y}`;
        });
      }
      function At() {
        if (!K) return;
        let H = 1 / 0;
        for (const J of x) {
          let F = J.y;
          J.type === "resource" ? F = J.y - (J.halfH || 14) : (J.type === "routing" || J.type === "alternate" || J.type === "split") && J.numsuboperations && (F = J.type === "routing" ? J.y - 40 : J.y - 13), F < H && (H = F);
        }
        isFinite(H) || (H = 60);
        const pt = H - 40;
        K.attr(
          "transform",
          (J) => "translate(" + J.x + " " + pt + ")"
        );
      }
      function Er(H) {
        const pt = A, J = Ft();
        if (!pt || !J) return;
        x = [], D = [], Q = {}, rt = {}, W = {}, et = {}, R = 0, L = 0;
        for (const vt in be) delete be[vt];
        for (const vt in fe) delete fe[vt];
        const F = H && H.rows || [];
        let St = -1;
        const Dt = {};
        for (const vt of F) {
          const re = vt.operation || vt.item || vt.id;
          if (!re || re in Q && vt.type !== "purchase") continue;
          const xe = parseInt(vt.realdepth) || 0;
          et[xe] = !0, xe < R && (R = xe), xe > L && (L = xe);
          let Ge = -1;
          vt.parentoper != null && vt.parentoper in Q && (Ge = Q[vt.parentoper]);
          let ln = "operation";
          (vt.alternate === "true" || vt.alternate === !0) && (ln = "operation_alternate"), ["alternate", "routing", "split"].includes(vt.type) ? ln = vt.type : vt.type === "purchase" ? ln = "itemsupplier" : vt.type === "distribution" && (ln = vt.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
          const kr = vt.numsuboperations != null ? Math.abs(parseInt(vt.numsuboperations)) : 0;
          let ve = -1;
          if (ln === "itemsupplier" && Array.isArray(vt.buffers)) {
            const pe = vt.buffers.map((Ce) => Ce[0]).sort().join("|");
            pe && pe in Dt && (ve = Dt[pe]);
          }
          if (ve < 0)
            St += 1, ve = x.push({
              id: St,
              level: xe,
              name: re,
              operationNames: [re],
              item: vt.item || re,
              tooltip: vt.type === "purchase" ? [
                re.replace(" from ", ` from:
`) + " (" + (vt.priority || 1) + ")"
              ] : [re],
              weight: 1,
              type: ln,
              parent: Ge,
              suboperindex: vt.suboperation != null ? parseInt(vt.suboperation) : 0,
              numsuboperations: kr,
              halfW: 52,
              halfH: 13,
              y: 1e3 + St,
              charge: Ge > -1 ? 0 : -200
            }) - 1;
          else if (ln === "itemsupplier") {
            const pe = re.split(" from "), Ce = (pe.length > 1 ? pe[1] : re) + " (" + (vt.priority || 1) + ")", Ue = x[ve];
            Ue.tooltip.indexOf(Ce) < 0 && Ue.tooltip.push(Ce), Ue.operationNames.indexOf(re) < 0 && Ue.operationNames.push(re);
          }
          if (Q[re] = x[ve].id, Array.isArray(vt.blockedby))
            for (const pe of vt.blockedby)
              pe && pe[0] in Q && D.push({
                source: x[Q[pe[0]]],
                target: x[ve],
                type: "depends"
              });
          if (Array.isArray(vt.blocking))
            for (const pe of vt.blocking)
              pe && pe[0] in Q && D.push({
                source: x[ve],
                target: x[Q[pe[0]]],
                type: "depends"
              });
          if (Array.isArray(vt.resources))
            for (const pe of vt.resources) {
              const Ce = pe && pe[0];
              Ce && (Ce in rt || (St += 1, rt[Ce] = x.push({
                id: St,
                level: xe,
                name: Ce,
                weight: 1,
                type: "resource",
                parent: -1,
                suboperindex: 0,
                numsuboperations: 0,
                halfW: 34,
                halfH: 14,
                y: 900 + St,
                charge: -200
              }) - 1), D.push({
                source: x[ve],
                target: x[rt[Ce]],
                type: "load"
              }));
            }
          if (Array.isArray(vt.buffers))
            for (const pe of vt.buffers) {
              const Ce = pe && pe[0];
              if (!Ce) continue;
              const Ue = pe[1] > 0, xr = pe[2] === "infinite", Yn = Ue ? xe - 0.5 : xe + 0.5;
              if (Yn < R && (R = Yn), Yn > L && (L = Yn), Ce in W) {
                const Jr = x[W[Ce]];
                Jr.level < Yn && (Jr.level = Yn), xr && (Jr.infinite = !0), Ue ? D.push({
                  source: x[ve],
                  target: x[W[Ce]],
                  type: "flow"
                }) : D.push({
                  source: x[W[Ce]],
                  target: x[ve],
                  type: "flow"
                });
              } else
                St += 1, W[Ce] = x.push({
                  id: St,
                  level: Yn,
                  name: Ce,
                  weight: 1,
                  type: "buffer",
                  infinite: xr,
                  parent: -1,
                  suboperindex: 0,
                  numsuboperations: 0,
                  halfW: 30,
                  halfH: 10,
                  y: 1050,
                  charge: -200
                }) - 1, Ue ? D.push({
                  source: x[ve],
                  target: x[W[Ce]],
                  type: "flow"
                }) : D.push({
                  source: x[W[Ce]],
                  target: x[ve],
                  type: "flow"
                });
            }
        }
        if (!x.length) return;
        let Ut = !0, ae = 50;
        for (; Ut && ae-- > 0; ) {
          Ut = !1;
          for (const vt of D) {
            if (vt.type !== "flow" && vt.type !== "depends") continue;
            const re = vt.source, xe = vt.target;
            if (vt.type === "depends" && re.parent >= 0 && re.parent === xe.parent)
              continue;
            let Ge = re.level;
            re.parent >= 0 && x[re.parent] && (Ge = Math.max(Ge, x[re.parent].level));
            let ln = xe.level;
            if (xe.parent >= 0 && x[xe.parent] && (ln = Math.max(ln, x[xe.parent].level)), Ge > ln) continue;
            const kr = re.type === "buffer" || xe.type === "buffer" ? 0.5 : 1, ve = ln + kr;
            let pe = re;
            re.parent >= 0 && x[re.parent] && (pe = x[re.parent]), pe.level < ve && (pe.level = ve, ve > L && (L = ve), Ut = !0);
          }
        }
        const se = {};
        for (const vt of x) se[vt.level] = !0;
        const Ye = Object.keys(se).map(parseFloat).sort((vt, re) => vt - re), en = {};
        for (let vt = 0; vt < Ye.length; vt++)
          en[Ye[vt]] = vt * 0.5;
        for (const vt of x) vt.level = en[vt.level];
        const _e = {};
        for (const vt in et) {
          const re = parseFloat(vt);
          en[re] !== void 0 && (_e[en[re]] = !0);
        }
        et = _e, R = Ye.length > 0 ? 0 : R, L = Ye.length > 0 ? (Ye.length - 1) * 0.5 : L, J.innerHTML = "", ne();
        const nn = ie(), Xe = nn ? nn.width : J.clientWidth || 800, cr = 2e3;
        it = Xe / (L - R + 1), it < 500 && (it = 500);
        for (const vt of x) vt.x = it * (0.5 + L - vt.level);
        gt = pt.layout.force().charge((vt) => vt.charge || -200).linkDistance(70).size([Xe, cr]).nodes(x).links(D).start(), G = pt.select(J).append("svg").attr("width", Xe).attr("height", cr).attr("preserveAspectRatio", "xMinYMin meet"), ot = G.append("g");
        const Sr = G.append("defs"), So = (vt, re) => {
          Sr.append("marker").attr("id", vt).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", re);
        };
        So("path-arrow", "#475569"), So("path-arrow-load", "#94a3b8"), z = ot.selectAll("path.graphlink").data(D).enter().append("path").attr("class", (vt) => "graphlink " + vt.type).attr("fill", "none").attr(
          "stroke",
          (vt) => vt.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
        ).attr("stroke-width", (vt) => vt.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (vt) => vt.type === "load" ? "5,4" : null).attr(
          "marker-end",
          (vt) => vt.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
        ), nt = ot.selectAll("g.path-node").data(x).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(vt) {
          pt.event && pt.event.defaultPrevented || (window.location.href = `${S}/detail/input/${Vt(vt)}/${window.admin_escape(vt.name)}/`);
        }).on("mouseover", function(vt) {
          te(vt);
        }).on("mousemove", function() {
          Le();
        }).on("mouseout", function() {
          const vt = A.event;
          vt && vt.relatedTarget && this.contains(vt.relatedTarget) || He();
        }).call(gt.drag), nt.filter((vt) => vt.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (vt) => Ht(vt.type)), nt.filter((vt) => vt.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (vt) => Ht(vt.type)), nt.filter((vt) => vt.type !== "resource" && vt.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (vt) => Ht(vt.type)), nt.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text(
          (vt) => vt.name && vt.name.length > 16 ? vt.name.slice(0, 15) + "…" : vt.name
        ), gt.on("tick", Eo), qt(), lt = pt.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
          _t = {
            translate: [pt.event.translate[0], pt.event.translate[1]],
            scale: pt.event.scale
          };
          const vt = "translate(" + _t.translate + ") scale(" + _t.scale + ")";
          ot.attr("transform", vt), ct && ct.attr("transform", vt);
        }), G.call(lt).on("dblclick.zoom", null), Wn(), Tt(), ke(), Ie();
      }
      function qt(H) {
        const pt = [];
        for (const F in et) pt.push(parseFloat(F));
        pt.sort((F, St) => F - St);
        const J = [];
        for (let F = 0; F < pt.length; F++)
          J.push({
            level: pt[F],
            x: it * (0.5 + L - pt[F]),
            y: 900,
            show_upstream: F < pt.length - 1,
            show_downstream: F > 0
          });
        ct = G.append("svg:g"), K = ct.selectAll("g.level-control").data(J).enter().append("svg:g").attr("class", "level-control").attr("transform", (F) => "translate(" + F.x + " " + F.y + ")"), K.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (F) => F.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (F) => Un(F, "upstream")).append("svg:title").text(Qt("Collapse/expand upstream")), K.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-horizontal"
        ).attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (F) => F.show_upstream ? null : "none").on("click", (F) => Un(F, "upstream")), K.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-vertical"
        ).attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (F) => F.show_upstream ? null : "none").on("click", (F) => Un(F, "upstream")), K.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (F) => F.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (F) => Un(F, "downstream")).append("svg:title").text(Qt("Collapse/expand downstream")), K.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-horizontal"
        ).attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (F) => F.show_downstream ? null : "none").on("click", (F) => Un(F, "downstream")), K.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-vertical"
        ).attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (F) => F.show_downstream ? null : "none").on("click", (F) => Un(F, "downstream")), At();
      }
      return {
        id: "path",
        globals: { reslistfmt: ce },
        mount(H, pt) {
          if (H && (Xt = H), pt)
            try {
              Er(pt);
            } catch (J) {
              console.error("Failed to draw the supply path graph", J);
            }
        },
        update(H) {
          if (H)
            try {
              Er(H);
            } catch (pt) {
              console.error("Failed to draw the supply path graph", pt);
            }
        },
        resize: ft,
        destroy(H = null) {
          if (Kt(), Ct(), It && (clearTimeout(It), It = null), jt = null, He(), Bt(), gt && gt.stop(), G)
            try {
              G.remove();
            } catch {
            }
          try {
            Bp(H || Xt);
          } catch {
          }
          nt = null, z = null, K = null, ct = null, G = null, ot = null, _t = { translate: [0, 0], scale: 1 }, (!H || H === Xt) && (Xt = null);
        }
      };
    }
    vs(md, e);
    const { meta: s, loading: c, error: u, isNotFound: h, reload: b, origin: _, search: w } = Vg(["path"]);
    return (S, A) => (mt(), Et("div", null, [
      B(c) ? (mt(), Et("div", Ow, [...A[1] || (A[1] = [
        $("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : B(h) ? (mt(), Ln(B(Wg), { key: 1 })) : B(u) ? (mt(), Et("div", Iw, [
        Ae(wt(B(Qt)("Failed to load this report.")) + " ", 1),
        $("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: A[0] || (A[0] = _l((...x) => B(b) && B(b)(...x), ["prevent"]))
        }, wt(B(Qt)("Retry")), 1)
      ])) : B(s) ? (mt(), Ln(Aw, {
        key: 3,
        meta: B(s),
        origin: B(_),
        search: B(w)
      }, null, 8, ["meta", "origin", "search"])) : Gt("", !0)
    ]));
  }
}, Dw = {
  __name: "ProblemReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(r) {
    function e({ prefix: s = "" } = {}) {
      function c(u, h, b) {
        let _;
        if (b.entity === "material") _ = "input/buffer";
        else if (b.entity === "capacity") _ = "input/resource";
        else if (b.entity === "forecast") {
          const w = b.owner.substring(0, b.owner.lastIndexOf(" - "));
          return Xu(u) + '<a href="' + s + "/detail/forecast/forecast/" + Ku(w) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else b.entity === "demand" ? _ = "input/demand" : _ = "input/operation";
        return Xu(u) + '<a href="' + s + "/detail/" + _ + "/" + Ku(u) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: c } };
    }
    return vs(Yg, e), (s, c) => (mt(), Ln(B(vl), {
      title: r.title,
      "post-title": r.postTitle,
      "help-url": r.helpUrl
    }, {
      save_undo_buttons: dn((u) => [
        an(s.$slots, "save_undo_buttons", bn(_n(u)))
      ]),
      toolicons: dn((u) => [
        an(s.$slots, "toolicons", bn(_n(u)))
      ]),
      "toolicons-extra": dn((u) => [
        an(s.$slots, "toolicons-extra", bn(_n(u)))
      ]),
      after_table: dn((u) => [
        an(s.$slots, "after_table", bn(_n(u)))
      ]),
      "empty-message": dn((u) => [
        an(s.$slots, "empty-message", bn(_n(u)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, Fw = {
  key: 0,
  class: "text-center mt-5"
}, $w = {
  key: 1,
  class: "alert alert-warning m-3",
  role: "alert"
}, Ja = "freppledb.forecast.planning", Uw = "/static/forecast/spa/main.js", zw = "/static/forecast/editor.css", cd = {
  __name: "ForecastEditorView",
  setup(r) {
    const e = r0(), s = Kg(), c = Be(null), u = Be(!1), h = Be(null);
    let b = !1;
    function _(x) {
      return new Promise((D, Q) => {
        if (document.querySelector(
          `script[data-forecast-editor="${x}"]`
        )) {
          D();
          return;
        }
        const W = document.createElement("script");
        W.type = "module", W.src = x, W.dataset.forecastEditor = x, W.onload = () => D(), W.onerror = () => Q(new Error(`failed to load ${x}`)), document.head.appendChild(W);
      });
    }
    function w(x) {
      if (document.querySelector(`link[data-forecast-editor="${x}"]`)) return;
      const D = document.createElement("link");
      D.rel = "stylesheet", D.href = x, D.dataset.forecastEditor = x, document.head.appendChild(D);
    }
    function S(x, D) {
      window.measures = x.measures || {}, window.bucketsperyear = x.bucketsperyear || [], window.currentbucket = x.currentbucket || "", window.currentdate = x.currentdate || "", window.language = s.language, window.service_token = x.token || "", window.service_url = x.proxied ? `/svc/${s.database}/` : `${location.protocol}//${x.port}/`, t0({ preferences: D, favorites: D.favorites || {} });
    }
    async function A() {
      u.value = !0, h.value = null;
      try {
        w(zw);
        const [x] = await Promise.all([
          Gg(`${e.path}?format=json`, s, {
            headers: Jg(s, Ja)
          }),
          _(Uw)
        ]);
        Qg(s, Ja, x);
        const D = await Zg(s, Ja);
        S(x, D), x.title && s.pushCrumb(x.title, e.fullPath), await Yu("forecast:mount-request", "forecast:mounted", {
          target: c.value
        }), b = !0;
      } catch (x) {
        h.value = x, b = !1;
      } finally {
        u.value = !1;
      }
    }
    return Ko(A), bl(() => {
      b && (b = !1, Yu("forecast:unmount-request", "forecast:unmounted", {}, 2e3).catch(
        () => {
        }
      ));
    }), (x, D) => (mt(), Et(De, null, [
      Qn(B(Xg), {
        title: B(Qt)("Forecast editor"),
        "help-url": "user-interface/plan-analysis/forecast-editor.html"
      }, null, 8, ["title"]),
      $("div", null, [
        u.value ? (mt(), Et("div", Fw, [...D[0] || (D[0] = [
          $("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : h.value ? (mt(), Et("div", $w, [
          Ae(wt(B(Qt)("The forecast editor could not be loaded.")) + " ", 1),
          $("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: _l(A, ["prevent"])
          }, wt(B(Qt)("Retry")), 1)
        ])) : Gt("", !0),
        xn($("div", {
          ref_key: "host",
          ref: c
        }, null, 512), [
          [hd, !h.value]
        ])
      ])
    ], 64));
  }
}, $r = (r) => r && r.charAt(0).toUpperCase() + r.slice(1), ns = (r, e) => window.grid.formatNumber(r, e), Rn = (r) => window.admin_escape(r);
function Bw(r = "table") {
  return { mountRoot: null, currentMode: r || "table" };
}
function jw(r, e, s, c) {
  r.mountRoot = e || null, s && c(s, e);
}
function qw(r, e, s) {
  e && s(e, r.mountRoot);
}
function Hw(r, e) {
  try {
    Bp(e || r.mountRoot);
  } catch {
  }
  r.mountRoot = null;
}
function Vw(r, e) {
  r.currentMode = e || "table";
}
const Ww = {
  __name: "ForecastPivotView",
  setup(r) {
    function e({
      prefix: s = "",
      store: c = null,
      extra: u = {},
      mode: h = "table",
      d3: b = null,
      graph: _ = null
    } = {}) {
      let w = [];
      const S = Bw(h);
      let A = [], x = [], D = ["", ""];
      const Q = u && u.proxied ? `/svc/${c && c.database || "default"}/` : `${location.protocol}//${u.port}/`, rt = u.token || "";
      function W(ct, _t, Rt) {
        A = ct || [], x = _t || [], w = Rt || [];
        try {
          D = u.currency ? JSON.parse(u.currency) : ["", ""];
        } catch {
          D = ["", ""];
        }
        window.currency = D;
      }
      function et() {
        const ct = window.jQuery, _t = window.event;
        if (!_t || !_t.target) return;
        const Rt = ct(_t.target).offset().left, xt = ct("#grid_frozen").offset().left + ct("#grid_frozen").width(), It = ct("#gbox_grid").offset().left + ct("#gbox_grid").width();
        if (Rt < xt || Rt + ct(_t.target).width() > It) {
          const jt = ct(".ui-jqgrid-bdiv");
          jt.scrollLeft(jt.scrollLeft() + Rt - xt - 3);
        }
      }
      function R() {
        const ct = window.jQuery, _t = [];
        return ct(".dirty-cell").each(function() {
          const Rt = window.jQuery.jgrid.getCellIndex(ct(this).closest("td,th")), xt = ct(this).closest("tr").attr("id"), It = ct("#grid").jqGrid("getRowData", xt), jt = ct("#grid").jqGrid("getGridParam", "colModel")[Rt], ue = ct(this).attr("data-measure"), be = ct(this).attr("tabindex");
          _t.push({
            id: xt,
            item: It.item,
            location: It.location,
            customer: It.customer,
            startdate: jt.startdate,
            enddate: jt.enddate,
            [ue]: ct(this).val() ? ct(this).val() : A[x[be]].defaultvalue
          });
        }), _t;
      }
      function L(ct) {
        const _t = window.jQuery;
        _t(ct.target).addClass("dirty-cell"), window.upload.select();
      }
      function it(ct, _t) {
        const Rt = window.jQuery;
        Rt.ajax({
          url: Q + "forecast/detail/",
          data: JSON.stringify(ct),
          type: "POST",
          headers: { Authorization: "Bearer " + rt },
          contentType: "application/json",
          success: function() {
            window.upload.undo(), Rt("#save i").addClass("hidden"), Rt(".ng-dirty").removeClass("ng-dirty"), typeof _t < "u" && _t();
          },
          error: window.ajaxerror
        });
      }
      function G(ct, _t, Rt) {
        let xt = "";
        for (const It in x) {
          const jt = A[x[It]];
          if (ct[0] == 1 && jt.mode_past == "edit" || ct[1] == 1 && jt.mode_future == "edit")
            xt += '<input type="number" class="w-100 smallpadding" data-measure="' + jt.key + '" value="' + (ct[x[It]] === null ? "" : ct[x[It]]) + '" tabindex="' + It + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
          else if (ct[0] == 1 && jt.mode_past == "view" || ct[1] == 1 && jt.mode_future == "view") {
            const ue = jt.key.includes("backlog") && ct[x[It]] !== null && ct[x[It]] > 0;
            switch (ue && (xt += "<span class='red'>"), jt.formatter == "currency" ? xt += D[0] + ns(ct[x[It]], 2) + D[1] : xt += ns(ct[x[It]]), ue && (xt += "</span>"), jt.key) {
              case "orderstotal":
              case "orderstotalvalue":
                ct[x[It]] != 0 && (xt += `<a href="${s}/forecast/demand/?noautofilter&item__name__ico=` + Rn(Rt.item) + "&location__name__ico=" + Rn(Rt.location) + "&customer__name__ico=" + Rn(Rt.customer) + "&o=5a&due__gte=" + _t.colModel.startdate + "&due__lt=" + _t.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), ct[2] && (xt += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + Qt("Demand outlier") + '"></span>');
                break;
              case "ordersopen":
              case "ordersopenvalue":
                ct[x[It]] != 0 && (xt += `<a href="${s}/forecast/demand/?noautofilter&item__name__ico=` + Rn(Rt.item) + "&location__name__ico=" + Rn(Rt.location) + "&customer__name__ico=" + Rn(Rt.customer) + "&o=5a&due__gte=" + _t.colModel.startdate + "&due__lt=" + _t.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
              case "ordersplanned":
              case "ordersplannedvalue":
                ct[1] === 1 && ct[x[It]] != 0 && (xt += `<a href="${s}/data/input/deliveryorder/?noautofilter&item=` + Rn(Rt.item) + "&location=" + Rn(Rt.location) + "&cust=" + Rn(Rt.customer) + "&o=5a&enddate__gte=" + _t.colModel.startdate + "&enddate__lt=" + _t.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
              case "forecastplanned":
              case "forecastplannedvalue":
                ct[1] === 1 && ct[x[It]] != 0 && Rt.hasForecastRecord == "True" && (xt += `<a href="${s}/demandpegging/forecast/` + Rn(Rt.forecast) + "/?noautofilter&startdate=" + _t.colModel.startdate + "&enddate=" + _t.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
            }
            jt.editable && (xt += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), xt += "<br>";
          } else
            jt.editable ? xt += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : xt += '<span class="invisible">-</span><br>';
        }
        return xt;
      }
      function ot(ct, _t = null) {
        _t && (S.mountRoot = _t);
        const Rt = _t || S.mountRoot, xt = b;
        if (!xt) return;
        const It = _, jt = window.jQuery;
        jt("#curerror").html("");
        const ue = Tw(Rt), be = !!ue, fe = be ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Jt = be ? Rw(ue, "#graph", "#graph") : { width: Nw(Rt, "#grid_graph"), height: 80 }, Xt = Jt.width - fe.left - fe.right, ne = Jt.height - fe.top - fe.bottom, Ft = {};
        for (const Oe of x) Ft[A[Oe].key] = 0;
        const Se = [];
        let Ht = 0;
        for (const Oe in w)
          Se.push(w[Oe].name), Ht = Math.max(w[Oe].name.length, Ht);
        const ce = xt.scale.ordinal().domain(Se).rangeRoundBands([0, Xt], 0), Vt = ce.rangeBand();
        S.currentMode === "graph" && It && It.header && It.header(fe.left, ce);
        const Yt = xt.scale.linear().rangeRound([ne, 0]);
        Pw({ hostEl: Rt, singleEl: ue, single: be }).forEach((Oe, Ke) => {
          jt(Oe).html("");
          const $t = xt.select(Oe).append("svg").attr("class", "graphcell").attr("width", Xt + fe.left + fe.right).attr("height", ne + fe.top + fe.bottom).append("g").attr("transform", "translate(" + fe.left + "," + fe.top + ")");
          let te = 0;
          const Le = 0, He = [];
          for (const P in w) {
            const U = ct.rows[Ke][w[P].name], st = {
              forecast: ct.rows[Ke].forecast,
              bucket: P
            };
            for (const Tt in A) st[A[Tt].key] = U[Tt];
            He.push(st), st.forecastoverride > te && ("forecastoverride" in Ft || "forecastoverridevalue" in Ft) && (te = st.forecastoverride), st.forecasttotal > te && ("forecasttotal" in Ft || "forecasttotalvalue" in Ft) && (te = st.forecasttotal), st.orderstotal > te && ("orderstotal" in Ft || "orderstotalvalue" in Ft) && (te = st.orderstotal), st.ordersplanned + st.forecastplanned > te && ("ordersplanned" in Ft || "ordersplannedvalue" in Ft) && ("forecastplanned" in Ft || "forecastplannedvalue" in Ft) ? te = st.ordersplanned + st.forecastplanned : st.ordersplanned > te && ("ordersplanned" in Ft || "ordersplannedvalue" in Ft) ? te = st.ordersplanned : st.forecastplanned > te && ("forecastplanned" in Ft || "forecastplannedvalue" in Ft) && (te = st.forecastplanned), st.backlog > te && ("backlog" in Ft || "backlogvalue" in Ft) && (te = st.backlog);
          }
          Yt.domain([Le, te]);
          const Ve = Yt(0);
          $t.selectAll("g").data(He).enter().append("g").attr(
            "transform",
            (P) => "translate(" + ce(w[P.bucket].name) + ",0)"
          ).each(function(P) {
            const U = xt.select(this);
            P.ordersopen > 0 && ("ordersopen" in Ft || "ordersopenvalue" in Ft) && U.append("rect").attr("width", Vt / 2).attr("height", Ve - Yt(P.ordersopen)).attr("x", Vt / 2).attr("y", Yt(P.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), P.ordersplanned > 0 && ("ordersplanned" in Ft || "ordersplannedvalue" in Ft) && U.append("rect").attr("width", Vt / 2).attr("y", Yt(P.ordersplanned)).attr("height", Ve - Yt(P.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), P.forecastplanned > 0 && ("forecastplanned" in Ft || "forecastplannedvalue" in Ft) && U.append("rect").attr("width", Vt / 2).attr("y", Yt(P.forecastplanned + P.ordersplanned)).attr(
              "height",
              Yt(P.ordersplanned) - Yt(P.forecastplanned + P.ordersplanned)
            ).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), U.append("rect").attr("height", ne).attr("width", Vt).attr("fill-opacity", 0).on("click", function() {
              xt.event.defaultPrevented || P.orderstotal === 0 || (xt.select("#tooltip").style("display", "none"), window.location = `${s}/forecast/demand/?noautofilter&item__name__ico=` + Rn(ct.rows[Ke].item) + "&location__name__ico=" + Rn(ct.rows[Ke].location) + "&customer__name__ico=" + Rn(ct.rows[Ke].customer) + "&o=5a&due__gte=" + w[P.bucket].startdate + "&o=5a&due__lt=" + w[P.bucket].enddate, xt.event.stopPropagation());
            }).on("mouseenter", function() {
              let st = '<div style="text-align:center; font-weight:bold">' + w[P.bucket].name + "</div><table>";
              for (const Tt of x) {
                const Kt = A[Tt];
                (P.future == 1 && Kt.mode_future != "hide" || P.past == 1 && Kt.mode_past != "hide") && (Kt.formatter == "currency" ? st += "<tr><td>" + Kt.name + '</td><td style="text-align:right">' + D[0] + ns(P[Kt.key], 2) + D[1] + "</td></tr>" : st += "<tr><td>" + Kt.name + '</td><td style="text-align:right">' + ns(P[Kt.key]) + "</td></tr>");
              }
              st += "</table>", It && It.showTooltip(st, xt.event);
            }).on("mouseleave", () => It && It.hideTooltip(xt.event)).on("mousemove", () => It && It.moveTooltip(xt.event));
          });
          const we = (P, U, st) => {
            const Tt = xt.svg.line().x((Kt) => ce(w[Kt.bucket].name) + Vt / 2).y((Kt) => Yt(U(Kt)));
            $t.append("svg:path").attr("class", "graphline").attr("stroke", st).attr("d", Tt(He));
          };
          ("orderstotal" in Ft || "orderstotalvalue" in Ft) && we(
            "orderstotal",
            (P) => P.orderstotal,
            "var(--frepple-color-orders-total, #8BBA00)"
          ), ("forecasttotal" in Ft || "forecasttotalvalue" in Ft || "forecastoverride" in Ft || "forecastoverridevalue" in Ft) && (we(
            "forecasttotal",
            (P) => P.future == 1 ? P.forecasttotal : 0,
            "var(--frepple-color-forecast, #FF0000)"
          ), we(
            "forecasttotal",
            (P) => P.future != 1 ? P.forecasttotal : 0,
            "var(--frepple-color-forecast-past, #FF7B00)"
          )), ("backlog" in Ft || "backlogvalue" in Ft) && we("backlog", (P) => P.backlog, "#090808");
          const Bt = xt.svg.axis().scale(Yt).orient("left").tickFormat(xt.format("s"));
          if (!be && It && It.miniAxis)
            $t.append("g").attr("class", "miniaxis").call(It.miniAxis.bind(Bt));
          else {
            $t.append("g").attr("class", "y axis").call(Bt);
            const P = Math.ceil(w.length / Xt * Ht * 10) || 1, U = [];
            for (const We in w)
              We % P === 0 && U.push(w[We].name);
            const st = xt.svg.axis().scale(ce).tickValues(U).orient("bottom");
            $t.append("g").attr("class", "x axis").attr("transform", "translate(0," + ne + ")").call(st);
            const Tt = $t.append("g"), Kt = [
              [
                $r(Qt("open orders")),
                "var(--frepple-color-orders-open, #2B95EC)",
                "ordersopen"
              ],
              [
                $r(Qt("total orders")),
                "var(--frepple-color-orders-total, #8BBA00)",
                "orderstotal"
              ],
              [
                $r(Qt("forecast total")),
                "var(--frepple-color-forecast, #FF0000)",
                "forecasttotal"
              ],
              [
                $r(Qt("planned orders")),
                "var(--frepple-color-orders-planned, #7B5E08)",
                "ordersplanned"
              ],
              [
                $r(Qt("planned net forecast")),
                "var(--frepple-color-forecast-planned, #F6BD0F)",
                "forecastplanned"
              ],
              [
                $r(Qt("past forecast")),
                "var(--frepple-color-forecast-past, #FF7B00)",
                "forecasttotal"
              ],
              [
                $r(Qt("backlog")),
                "var(--frepple-color-backlog, #090808)",
                "backlog"
              ]
            ];
            let ie = 0;
            for (const We of Kt)
              !(We[2] in Ft) && !(We[2] + "value" in Ft) || (Tt.append("rect").attr("x", Xt + 82).attr("width", 18).attr("height", 18).style("fill", We[1]).attr("transform", "translate(0," + (ie * 20 + 10) + ")"), Tt.append("text").attr("x", Xt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(We[0]).attr("transform", "translate(0," + (ie * 20 + 10) + ")"), ie += 1);
          }
        });
      }
      function nt(ct, _t) {
        jw(S, ct, _t, ot);
      }
      function z(ct) {
        qw(S, ct, ot);
      }
      function K(ct) {
        Hw(S, ct);
      }
      function gt(ct) {
        Vw(S, ct);
      }
      function lt() {
        if (typeof window > "u" || !window.jQuery) return null;
        const ct = window.jQuery(window).height();
        return {
          width: window.jQuery(window).width() - 55,
          height: ct > 800 || ct < 580 ? 280 : ct - 520
        };
      }
      return {
        init: W,
        setMode: gt,
        crosses: G,
        mount: nt,
        update: z,
        destroy: K,
        singleSize: lt,
        installGlobals() {
          window.assureVisible = et, window.getDirtyData = R, window.onChange = L, window.saveData = it;
        }
      };
    }
    return vs(e0, e), (s, c) => (mt(), Ln(B(n0), { "help-url": "user-interface/plan-analysis/forecast-report.html" }, {
      toolicons: dn((u) => [
        an(s.$slots, "toolicons", bn(_n(u)))
      ]),
      "toolicons-extra": dn((u) => [
        an(s.$slots, "toolicons-extra", bn(_n(u)))
      ]),
      _: 3
    }));
  }
};
function Yw({ prefix: r = "" } = {}) {
  function e(b) {
    let _ = parseInt(b.color);
    if (b.inventory_item || b.leadtime) {
      if (!isNaN(_))
        return _ >= 100 && _ < 999999 ? "#008000" : _ === 0 ? "#f00" : _ === 999999 ? "white" : (_ = Math.round(_ / 100 * 255), "rgb(255," + _ + ",0)");
    } else {
      const w = Math.round(parseInt(b.delay) / 8640) / 10;
      if (parseInt(b.criticality) === 999) return "#f00";
      if (w < 0 || w === 0) return "#008000";
      if (w > 0)
        return _ > 100 || _ < 0 ? "#f00" : "rgb(255," + Math.round(_ / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function s(b) {
    return typeof b == "string" || b instanceof String ? b.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : b;
  }
  function c(b, _, w) {
    const S = window.gantt, A = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, x = window.jQuery("#jqgh_grid_operationplans").width() || 1, D = x / 1e4, Q = 1e4 / x * 0.5, rt = [], W = (w.operationplans || []).slice().sort((R, L) => {
      const it = Number(R.start_ts ?? R.startdate ?? R.x ?? 0), G = Number(L.start_ts ?? L.startdate ?? L.x ?? 0);
      if (it !== G) return it - G;
      const ot = Number(R.end_ts ?? R.enddate ?? (R.x ?? 0) + (R.w ?? 0)), nt = Number(L.end_ts ?? L.enddate ?? (L.x ?? 0) + (L.w ?? 0));
      if (ot !== nt) return ot - nt;
      const z = Number(R.x) || 0, K = Number(L.x) || 0;
      if (z !== K) return z - K;
      const gt = Number(R.w) || 0, lt = Number(L.w) || 0;
      return gt !== lt ? gt - lt : String(R.reference || "").localeCompare(String(L.reference || ""));
    }), et = [];
    for (const R of W) {
      const L = Number(R.x) || 0, it = Math.max(Number(R.w) || 0, 1), G = L + it;
      let ot = 0;
      for (; ot < rt.length; ++ot)
        if (L >= rt[ot] - Q) {
          rt[ot] = G;
          break;
        }
      ot >= rt.length && rt.push(G);
      const nt = A[R.type] || "";
      let K = `<a href="${nt ? `${r}/data/input/${nt}/?reference=${encodeURIComponent(String(R.reference || ""))}` : "#"}"><rect class="opplan" x="${L}" y="${-ot * S.rowsize}" fill="${e(R)}" width="${it}" height="${S.rowsize - 3}"`;
      R.status === "proposed" && (K += ' fill-opacity="0.5"');
      for (const [gt, lt] of Object.entries(R))
        lt != null && (gt === "w" || gt === "x" || (K += ` data-${gt}="${s(String(lt))}"`));
      K += "/></a>", et.push(K);
    }
    return et.push(
      `<line x1="${w.due}" y1="${S.rowsize}" x2="${w.due}" y2="-${rt.length * S.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), et.push(
      `<line x1="${w.current}" y1="${S.rowsize}" x2="${w.current}" y2="-${rt.length * S.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${S.rowsize * rt.length + 3}px"><g class="transformer" transform="scale(${D},1) translate(0, ${(rt.length - 1) * S.rowsize + 3})" title="${rt.length}">` + et.join(`
`) + "</g></svg>";
  }
  function u(b) {
    if (b === void 0 || b === "") return "";
    let _ = "";
    for (const w in b)
      _ += b[w] + `<a href="${r}/detail/input/resource/` + window.admin_escape(b[w]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return _;
  }
  function h() {
    const b = this, _ = (Q) => window.jQuery(b).attr("data-" + Q);
    let w = "", S = Math.round(parseFloat(parseInt(_("delay"))) / 8640) / 10;
    S < 0.1 ? S = "" + -S + " days early" : S > 0.1 ? S = "" + S + " days late" : S = "on time", _("description") && (w += Qt("description") + ": " + _("description") + "<br>"), _("batch") && (w += Qt("batch") + ": " + _("batch") + "<br>");
    const A = _("type"), x = (Q) => window.grid ? window.grid.formatNumber(Q) : Q, D = (Q) => Qt(Q) + "<br>" + (_("operation") ? _("operation") + "<br>" : "") + Qt("reference") + ": " + _("reference") + "<br>" + w + Qt("start") + ": " + _("startdate") + "<br>" + Qt("end") + ": " + _("enddate") + "<br>" + Qt("quantity") + ": " + x(parseFloat(_("quantity"))) + "<br>" + (_("required_quantity") != null ? Qt("required quantity") + ": " + x(parseFloat(_("required_quantity"))) + "<br>" : "") + Qt("criticality") + ": " + _("criticality") + "<br>" + Qt("delay") + ": " + S + "<br>" + Qt("status") + ": " + Qt(_("status")) + "<br>";
    return A === "MO" ? D("manufacturing order") : A === "WO" ? D("work order") : A === "PO" ? D("purchase order").replace(
      "<br>",
      " " + _("item") + " @ " + _("location") + "<br>" + (_("supplier") ? Qt("supplier") + ": " + _("supplier") + "<br>" : "")
    ) : A === "DO" ? D("distribution order").replace(
      "<br>",
      " " + _("item") + " @ " + _("location") + "<br>" + (_("origin") ? Qt("origin") + ": " + _("origin") + "<br>" : "")
    ) : A === "STCK" ? Qt("inventory") + "<br>" + _("item") + " @ " + _("location") + "<br>" + Qt("quantity") + ": " + x(parseFloat(_("quantity"))) + "<br>" : A === "DLVR" ? Qt("customer delivery") + "<br>" + w + _("item") + " @ " + _("location") + "<br>" + Qt("demand") + ": " + _("demand") + "<br>" + Qt("start") + ": " + _("startdate") + "<br>" + Qt("end") + ": " + _("enddate") + "<br>" + Qt("quantity") + ": " + x(parseFloat(_("quantity"))) + "<br>" + Qt("criticality") + ": " + _("criticality") + "<br>" + Qt("delay") + ": " + S + "<br>" + Qt("status") + ": " + Qt(_("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: c,
      reslistfmt: u,
      buildcolor: e,
      escapeAttribute: s,
      buildtooltip: h
    },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(b) {
      if (window.jQuery("#curerror").html(""), b.rows && b.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(Qt("This demand has not been planned"))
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
const Kw = {
  __name: "ForecastPeggingView",
  setup(r) {
    return vs(md, Yw), (e, s) => (mt(), Ln(B(vl), {
      "help-url": "user-interface/plan-analysis/demand-gantt-report.html",
      "post-title": B(Qt)("plan")
    }, {
      save_undo_buttons: dn((c) => [
        an(e.$slots, "save_undo_buttons", bn(_n(c)))
      ]),
      toolicons: dn((c) => [
        an(e.$slots, "toolicons", bn(_n(c)))
      ]),
      "toolicons-extra": dn((c) => [
        an(e.$slots, "toolicons-extra", bn(_n(c)))
      ]),
      after_table: dn((c) => [
        an(e.$slots, "after_table", bn(_n(c)))
      ]),
      _: 3
    }, 8, ["post-title"]));
  }
}, Xw = {
  __name: "ForecastGridReportView",
  setup(r) {
    return (e, s) => (mt(), Ln(B(vl), null, {
      save_undo_buttons: dn((c) => [
        an(e.$slots, "save_undo_buttons", bn(_n(c)))
      ]),
      toolicons: dn((c) => [
        an(e.$slots, "toolicons", bn(_n(c)))
      ]),
      "toolicons-extra": dn((c) => [
        an(e.$slots, "toolicons-extra", bn(_n(c)))
      ]),
      after_table: dn((c) => [
        an(e.$slots, "after_table", bn(_n(c)))
      ]),
      _: 3
    }));
  }
};
let bo = null, ml = null;
function jp(r) {
  const e = r instanceof HTMLElement ? r : document.getElementById("app");
  if (!e) throw new Error('forecast editor host "#app" not found');
  if (bo && ml === e) return bo;
  qp();
  const s = Bg(ww);
  return s.use(Hr), s.use(qg()), s.directive("tooltip", Cw), s.mount(e), bo = s, ml = e, s;
}
function qp() {
  if (bo) {
    try {
      bo.unmount();
    } catch {
    }
    bo = null, ml = null;
  }
}
function Gw(r) {
  const e = r && r.detail ? r.detail : {}, s = e.requestId;
  let c = !0, u = "";
  try {
    jp(e.target);
  } catch (h) {
    c = !1, u = h && h.message || String(h);
  }
  document.dispatchEvent(
    new CustomEvent("forecast:mounted", { detail: { requestId: s, ok: c, error: u } })
  );
}
function Jw(r) {
  const s = (r && r.detail ? r.detail : {}).requestId;
  let c = !0;
  try {
    qp();
  } catch {
    c = !1;
  }
  document.dispatchEvent(
    new CustomEvent("forecast:unmounted", { detail: { requestId: s, ok: c } })
  );
}
document.addEventListener("forecast:mount-request", Gw);
document.addEventListener("forecast:unmount-request", Jw);
const ud = () => {
  try {
    jp();
  } catch {
  }
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", ud) : ud();
const Hp = (r) => (e, s, c, u) => ({
  path: e,
  name: s,
  component: r,
  meta: { app: "forecast", reportKey: c, ...u || {} }
}), fd = Hp(Ww), Qa = Hp(Xw), Qw = [
  // The forecast report. ForecastPivotView imports the D3 pivot renderer.
  fd(
    "/forecast/",
    "forecast-overview",
    "freppledb.forecast.views.OverviewReport"
  ),
  fd(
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
    component: cd,
    meta: { app: "forecast" }
  },
  {
    path: "/forecast/editor/:item(.+)/",
    name: "forecast-editor-item",
    component: cd,
    meta: { app: "forecast" }
  },
  // Forecast master data and the demand forecast.
  Qa(
    "/data/forecast/forecast/",
    "forecast-list",
    "freppledb.forecast.views.ForecastList"
  ),
  Qa(
    "/data/forecast/measure/",
    "forecast-measure-list",
    "freppledb.forecast.views.MeasureList"
  ),
  Qa(
    "/forecast/demand/",
    "forecast-demand-list",
    "freppledb.forecast.views.OrderReport"
  ),
  // The forecast constraint report inherits output's constraint rows.
  // Output's ProblemReportView installs the probfmt globals it needs.
  {
    path: "/constraintforecast/:name(.+)/",
    name: "forecast-constraint",
    component: Dw,
    meta: {
      app: "forecast",
      reportKey: "freppledb.forecast.views.ConstraintReport"
    }
  },
  // The pegging tree of a forecast.
  {
    path: "/demandpegging/forecast/:name(.+)/",
    name: "forecast-demandpegging",
    component: Kw,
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
    component: Lw,
    meta: {
      app: "forecast",
      reportKey: "freppledb.forecast.views.UpstreamForecastPath"
    }
  }
], Zw = "forecast", tE = 300, xE = { app: Zw, order: tE, routes: Qw };
export {
  Zw as app,
  xE as default,
  jp as mountWidget,
  tE as order,
  Qw as routes,
  qp as unmountWidget
};
