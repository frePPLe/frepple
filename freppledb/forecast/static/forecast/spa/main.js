import { toValue as el, ref as je, effectScope as Pg, computed as Oe, watch as jr, isRef as Ig, shallowRef as Dg, defineComponent as _l, h as cs, getCurrentInstance as Fg, getCurrentScope as $g, onScopeDispose as hd, Fragment as Le, inject as zg, onMounted as Ki, createVNode as tr, Text as Ug, toRaw as Ke, resolveDirective as Xi, openBlock as gt, createElementBlock as wt, unref as U, normalizeStyle as Bi, createElementVNode as z, toDisplayString as vt, renderList as vn, normalizeClass as tn, withDirectives as xn, createTextVNode as Ae, createCommentVNode as Gt, onBeforeUnmount as yl, nextTick as fs, onUnmounted as pd, createBlock as Dn, withModifiers as vl, vShow as md, vModelText as Bg, renderSlot as en, withCtx as cn, provide as Es, normalizeProps as _n, guardReactiveProps as yn, createApp as jg } from "vue";
import { defineStore as qg, createPinia as Hg } from "pinia";
import { FreppleGrid as Vg, TreeCreatorKey as gd, useReportScreen as Wg, NotFound as Yg, t as bn, FormatterCreatorKey as Kg, GridReportView as wl, useSpaStore as Xg, TitleRow as Gg, apiGet as Jg, preferenceVersionHeaders as Qg, applyPreferenceEnvelope as Zg, fetchReportPreferences as t0, callWidget as Kc, publishPreferences as e0, PivotRendererKey as n0, PivotReportView as r0, defineRouteTitle as Fi } from "@spa";
import { useRoute as i0 } from "vue-router";
const o0 = (r) => r == null, s0 = (r) => r && typeof r == "object", a0 = (r) => o0(r) || Array.isArray(r) && r.length === 0 || s0(r) && Object.keys(r).length === 0 || typeof r == "string" && r.trim().length === 0, Jo = (r) => r === "" || r === null || r === void 0 ? !1 : !isNaN(parseFloat(r)) && isFinite(r), l0 = (r, e) => {
  if (!r) return "";
  const s = new Date(r);
  return moment(s).format(e || window.dateformat);
}, u0 = (r) => {
  if (!r) return "";
  const e = new Date(r);
  return moment(e).format("HH:mm:ss");
};
function El(r, e = 300) {
  let s;
  return function(...c) {
    const p = () => {
      s = null, r.apply(this, c);
    };
    clearTimeout(s), s = setTimeout(p, e), s || r.apply(this, c);
  };
}
function Xc(r) {
  return r ? String(r).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function Gc(r) {
  return String(r ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function c0(r) {
  return r ? {
    showTooltip: function(e, s) {
      let u = r.select("#tooltip");
      u.empty() && (u = r.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), u.html("" + e).style("display", "block"), this.moveTooltip(s);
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
      const u = s.pageX != null ? s.pageX : 0, c = s.pageY != null ? s.pageY : 0, p = u + 5;
      let b = c - 28;
      const _ = r.select("#tooltip");
      if (_.empty() || !_.node()) return;
      const v = window.innerWidth - _.node().offsetWidth - 20, E = window.innerHeight - _.node().offsetHeight - 20;
      if (p > v && (b = c + 5), b > E && (b = c - _.node().offsetHeight - 25), _.style("left", p + "px"), _.style("top", b + "px"), typeof s.stopPropagation == "function")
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
function bd(r, e) {
  return function() {
    return r.apply(e, arguments);
  };
}
const { toString: f0 } = Object.prototype, { getPrototypeOf: _r } = Object, { iterator: Gi, toStringTag: _d } = Symbol, ji = (({ hasOwnProperty: r }) => (e, s) => r.call(e, s))(Object.prototype), yd = (r) => typeof r == "string" && (r === "__proto__" || r === "constructor" || r === "prototype"), vd = (r, e, s) => r === Object.prototype || !s && e === null, d0 = (r) => {
  if (!Object.isExtensible(r))
    return !1;
  const e = Object.getOwnPropertyNames(r);
  return Object.getOwnPropertySymbols && e.push(...Object.getOwnPropertySymbols(r)), e.every((s) => {
    if (yd(s))
      return !1;
    const u = Object.getOwnPropertyDescriptor(r, s);
    return !!u && u.configurable && u.writable === !0;
  });
}, qi = (r, e) => {
  let s = r;
  const u = [];
  for (; s != null; ) {
    if (u.indexOf(s) !== -1)
      return !1;
    u.push(s);
    const c = _r(s);
    if (vd(s, c, s === r))
      return !1;
    if (ji(s, e))
      return !0;
    s = c;
  }
  return !1;
}, h0 = (r, e) => r != null && qi(r, e) ? r[e] : void 0, p0 = (r) => {
  if (r == null || typeof r != "object" && typeof r != "function")
    return r;
  const e = _r(r);
  if (e === null && d0(r))
    return r;
  const s = /* @__PURE__ */ Object.create(null), u = /* @__PURE__ */ Object.create(null), c = [];
  let p = r;
  for (; p != null && c.indexOf(p) === -1; ) {
    c.push(p);
    const b = p === r ? e : _r(p);
    if (vd(p, b, p === r))
      break;
    const _ = Object.getOwnPropertyNames(p);
    Object.getOwnPropertySymbols && _.push(...Object.getOwnPropertySymbols(p));
    for (const v of _)
      yd(v) || ji(u, v) || (s[v] = r[v], u[v] = !0);
    p = b;
  }
  return s;
}, Sl = /* @__PURE__ */ ((r) => (e) => {
  const s = f0.call(e);
  return r[s] || (r[s] = s.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), $n = (r) => (r = r.toLowerCase(), (e) => Sl(e) === r), Ss = (r) => (e) => typeof e === r, { isArray: Hr } = Array, Vr = Ss("undefined");
function yi(r) {
  return r !== null && !Vr(r) && r.constructor !== null && !Vr(r.constructor) && Cn(r.constructor.isBuffer) && r.constructor.isBuffer(r);
}
const wd = $n("ArrayBuffer");
function m0(r) {
  let e;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? e = ArrayBuffer.isView(r) : e = r && r.buffer && wd(r.buffer), e;
}
const g0 = Ss("string"), Cn = Ss("function"), Ed = Ss("number"), vi = (r) => r !== null && typeof r == "object", b0 = (r) => r === !0 || r === !1, os = (r) => {
  if (!vi(r))
    return !1;
  const e = _r(r);
  return (e === null || e === Object.prototype || _r(e) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !qi(r, _d) && !qi(r, Gi);
}, _0 = (r) => {
  if (!vi(r) || yi(r))
    return !1;
  try {
    return Object.keys(r).length === 0 && Object.getPrototypeOf(r) === Object.prototype;
  } catch {
    return !1;
  }
}, y0 = $n("Date"), v0 = $n("File"), w0 = (r) => !!(r && typeof r.uri < "u"), E0 = (r) => r && typeof r.getParts < "u", S0 = $n("Blob"), k0 = $n("FileList"), x0 = $n("Set"), C0 = (r) => vi(r) && Cn(r.pipe);
function M0() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Jc = M0(), Qc = typeof Jc.FormData < "u" ? Jc.FormData : void 0, A0 = (r) => {
  if (!r) return !1;
  if (Qc && r instanceof Qc) return !0;
  const e = _r(r);
  if (!e || e === Object.prototype || !Cn(r.append)) return !1;
  const s = Sl(r);
  return s === "formdata" || // detect form-data instance
  s === "object" && Cn(r.toString) && r.toString() === "[object FormData]";
}, T0 = $n("URLSearchParams"), [R0, O0, N0, L0] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map($n), P0 = (r) => r.trim ? r.trim() : r.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Ji(r, e, { allOwnKeys: s = !1 } = {}) {
  if (r === null || typeof r > "u")
    return;
  let u, c;
  if (typeof r != "object" && (r = [r]), Hr(r))
    for (u = 0, c = r.length; u < c; u++)
      e.call(null, r[u], u, r);
  else {
    if (yi(r))
      return;
    const p = s ? Object.getOwnPropertyNames(r) : Object.keys(r), b = p.length;
    let _;
    for (u = 0; u < b; u++)
      _ = p[u], e.call(null, r[_], _, r);
  }
}
function Sd(r, e) {
  if (yi(r))
    return null;
  e = e.toLowerCase();
  const s = Object.keys(r);
  let u = s.length, c;
  for (; u-- > 0; )
    if (c = s[u], e === c.toLowerCase())
      return c;
  return null;
}
const Br = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, kd = (r) => !Vr(r) && r !== Br;
function nl(...r) {
  const { caseless: e, skipUndefined: s } = kd(this) && this || {}, u = {}, c = (p, b) => {
    if (b === "__proto__" || b === "constructor" || b === "prototype")
      return;
    const _ = e && typeof b == "string" && Sd(u, b) || b, v = ji(u, _) ? u[_] : void 0;
    os(v) && os(p) ? u[_] = nl(v, p) : os(p) ? u[_] = nl({}, p) : Hr(p) ? u[_] = p.slice() : (!s || !Vr(p)) && (u[_] = p);
  };
  for (let p = 0, b = r.length; p < b; p++) {
    const _ = r[p];
    if (!_ || yi(_) || (Ji(_, c), typeof _ != "object" || Hr(_)))
      continue;
    const v = Object.getOwnPropertySymbols(_);
    for (let E = 0; E < v.length; E++) {
      const M = v[E];
      W0.call(_, M) && c(_[M], M);
    }
  }
  return u;
}
const I0 = (r, e, s, { allOwnKeys: u } = {}) => (Ji(
  e,
  (c, p) => {
    s && Cn(c) ? Object.defineProperty(r, p, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: bd(c, s),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(r, p, {
      __proto__: null,
      value: c,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: u }
), r), D0 = (r) => (r.charCodeAt(0) === 65279 && (r = r.slice(1)), r), F0 = (r, e, s, u) => {
  r.prototype = Object.create(e.prototype, u), Object.defineProperty(r.prototype, "constructor", {
    __proto__: null,
    value: r,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(r, "super", {
    __proto__: null,
    value: e.prototype
  }), s && Object.assign(r.prototype, s);
}, $0 = (r, e, s, u) => {
  let c, p, b;
  const _ = {};
  if (e = e || {}, r == null) return e;
  do {
    for (c = Object.getOwnPropertyNames(r), p = c.length; p-- > 0; )
      b = c[p], (!u || u(b, r, e)) && !_[b] && (e[b] = r[b], _[b] = !0);
    r = s !== !1 && _r(r);
  } while (r && (!s || s(r, e)) && r !== Object.prototype);
  return e;
}, z0 = (r, e, s) => {
  r = String(r), (s === void 0 || s > r.length) && (s = r.length), s -= e.length;
  const u = r.indexOf(e, s);
  return u !== -1 && u === s;
}, U0 = (r) => {
  if (!r) return null;
  if (Hr(r)) return r;
  let e = r.length;
  if (!Ed(e)) return null;
  const s = new Array(e);
  for (; e-- > 0; )
    s[e] = r[e];
  return s;
}, B0 = /* @__PURE__ */ ((r) => (e) => r && e instanceof r)(typeof Uint8Array < "u" && _r(Uint8Array)), j0 = (r, e) => {
  const u = (r && r[Gi]).call(r);
  let c;
  for (; (c = u.next()) && !c.done; ) {
    const p = c.value;
    e.call(r, p[0], p[1]);
  }
}, q0 = (r, e) => {
  let s;
  const u = [];
  for (; (s = r.exec(e)) !== null; )
    u.push(s);
  return u;
}, H0 = $n("HTMLFormElement"), V0 = (r) => r.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(s, u, c) {
  return u.toUpperCase() + c;
}), { propertyIsEnumerable: W0 } = Object.prototype, Y0 = $n("RegExp"), xd = (r, e) => {
  const s = Object.getOwnPropertyDescriptors(r), u = {};
  Ji(s, (c, p) => {
    let b;
    (b = e(c, p, r)) !== !1 && (u[p] = b || c);
  }), Object.defineProperties(r, u);
}, K0 = (r) => {
  xd(r, (e, s) => {
    if (Cn(r) && ["arguments", "caller", "callee"].includes(s))
      return !1;
    const u = r[s];
    if (Cn(u)) {
      if (e.enumerable = !1, "writable" in e) {
        e.writable = !1;
        return;
      }
      e.set || (e.set = () => {
        throw Error("Can not rewrite read-only method '" + s + "'");
      });
    }
  });
}, X0 = (r, e) => {
  const s = {}, u = (c) => {
    c.forEach((p) => {
      s[p] = !0;
    });
  };
  return Hr(r) ? u(r) : u(String(r).split(e)), s;
}, G0 = () => {
}, J0 = (r, e) => r != null && Number.isFinite(r = +r) ? r : e;
function Q0(r) {
  return !!(r && Cn(r.append) && r[_d] === "FormData" && r[Gi]);
}
const Z0 = (r) => {
  const e = /* @__PURE__ */ new WeakSet(), s = (u) => {
    if (vi(u)) {
      if (e.has(u))
        return;
      if (yi(u))
        return u;
      if (!("toJSON" in u)) {
        e.add(u);
        let c;
        if (x0(u)) {
          c = [];
          for (const p of u) {
            const b = s(p);
            !Vr(b) && c.push(b);
          }
        } else
          c = Hr(u) ? [] : {}, Ji(u, (p, b) => {
            const _ = s(p);
            !Vr(_) && (c[b] = _);
          });
        return e.delete(u), c;
      }
    }
    return u;
  };
  return s(r);
}, tb = $n("AsyncFunction"), eb = (r) => r && (vi(r) || Cn(r)) && Cn(r.then) && Cn(r.catch), Cd = ((r, e) => r ? setImmediate : e ? ((s, u) => (Br.addEventListener(
  "message",
  ({ source: c, data: p }) => {
    c === Br && p === s && u.length && u.shift()();
  },
  !1
), (c) => {
  u.push(c), Br.postMessage(s, "*");
}))(`axios@${Math.random()}`, []) : (s) => setTimeout(s))(typeof setImmediate == "function", Cn(Br.postMessage)), nb = typeof queueMicrotask < "u" ? queueMicrotask.bind(Br) : typeof process < "u" && process.nextTick || Cd, Md = (r) => r != null && Cn(r[Gi]), rb = (r) => r != null && qi(r, Gi) && Md(r), H = {
  isArray: Hr,
  isArrayBuffer: wd,
  isBuffer: yi,
  isFormData: A0,
  isArrayBufferView: m0,
  isString: g0,
  isNumber: Ed,
  isBoolean: b0,
  isObject: vi,
  isPlainObject: os,
  isEmptyObject: _0,
  isReadableStream: R0,
  isRequest: O0,
  isResponse: N0,
  isHeaders: L0,
  isUndefined: Vr,
  isDate: y0,
  isFile: v0,
  isReactNativeBlob: w0,
  isReactNative: E0,
  isBlob: S0,
  isRegExp: Y0,
  isFunction: Cn,
  isStream: C0,
  isURLSearchParams: T0,
  isTypedArray: B0,
  isFileList: k0,
  forEach: Ji,
  merge: nl,
  extend: I0,
  trim: P0,
  stripBOM: D0,
  inherits: F0,
  toFlatObject: $0,
  kindOf: Sl,
  kindOfTest: $n,
  endsWith: z0,
  toArray: U0,
  forEachEntry: j0,
  matchAll: q0,
  isHTMLForm: H0,
  hasOwnProperty: ji,
  hasOwnProp: ji,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: qi,
  getSafeProp: h0,
  toSafeFlatObject: p0,
  reduceDescriptors: xd,
  freezeMethods: K0,
  toObjectSet: X0,
  toCamelCase: V0,
  noop: G0,
  toFiniteNumber: J0,
  findKey: Sd,
  global: Br,
  isContextDefined: kd,
  isSpecCompliantForm: Q0,
  toJSONObject: Z0,
  isAsyncFn: tb,
  isThenable: eb,
  setImmediate: Cd,
  asap: nb,
  isIterable: Md,
  isSafeIterable: rb
}, ib = H.toObjectSet([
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
  let s, u, c;
  return r && r.split(`
`).forEach(function(b) {
    c = b.indexOf(":"), s = b.substring(0, c).trim().toLowerCase(), u = b.substring(c + 1).trim();
    const _ = H.hasOwnProp(e, s);
    !s || _ && H.hasOwnProp(ib, s) || (s === "set-cookie" ? _ ? e[s].push(u) : e[s] = [u] : e[s] = _ ? e[s] + ", " + u : u);
  }), e;
};
function sb(r) {
  let e = 0, s = r.length;
  for (; e < s; ) {
    const u = r.charCodeAt(e);
    if (u !== 9 && u !== 32)
      break;
    e += 1;
  }
  for (; s > e; ) {
    const u = r.charCodeAt(s - 1);
    if (u !== 9 && u !== 32)
      break;
    s -= 1;
  }
  return e === 0 && s === r.length ? r : r.slice(e, s);
}
const ab = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), lb = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function kl(r, e) {
  return H.isArray(r) ? r.map((s) => kl(s, e)) : sb(String(r).replace(e, ""));
}
const ub = (r) => kl(r, ab), cb = (r) => kl(r, lb);
function Ad(r) {
  const e = /* @__PURE__ */ Object.create(null);
  return H.forEach(r.toJSON(), (s, u) => {
    e[u] = cb(s);
  }), e;
}
const Zc = Symbol("internals");
function $i(r) {
  return r && String(r).trim().toLowerCase();
}
function ss(r) {
  return r === !1 || r == null ? r : H.isArray(r) ? r.map(ss) : ub(String(r));
}
function fb(r) {
  const e = /* @__PURE__ */ Object.create(null), s = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let u;
  for (; u = s.exec(r); )
    e[u[1]] = u[2];
  return e;
}
const db = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function La(r) {
  let e = 0, s = r.length;
  for (; e < s; ) {
    const u = r.charCodeAt(e);
    if (u !== 9 && u !== 32)
      break;
    e += 1;
  }
  for (; s > e; ) {
    const u = r.charCodeAt(s - 1);
    if (u !== 9 && u !== 32)
      break;
    s -= 1;
  }
  return e === 0 && s === r.length ? r : r.slice(e, s);
}
function hb(r) {
  const e = r.length - 1;
  if (e < 1 || r.charCodeAt(0) !== 34 || r.charCodeAt(e) !== 34)
    return r;
  let s = "";
  for (let u = 1; u < e; u++) {
    const c = r.charCodeAt(u);
    if (c === 34 || c === 92 && (u += 1, u >= e))
      return r;
    s += r[u];
  }
  return s;
}
function pb(r) {
  const e = /* @__PURE__ */ Object.create(null), s = String(r);
  let u = 0, c = !1, p = !1;
  function b(_) {
    const v = La(s.slice(u, _)), E = v.indexOf("=");
    if (E < 1)
      return;
    const M = La(v.slice(0, E));
    if (!db.test(M))
      return;
    const O = M.toLowerCase();
    if (O === "__proto__" || O === "constructor" || O === "prototype")
      return;
    const A = La(v.slice(E + 1));
    e[O] = hb(A);
  }
  for (let _ = 0; _ < s.length; _++) {
    const v = s.charCodeAt(_);
    c ? p ? p = !1 : v === 92 ? p = !0 : v === 34 && (c = !1) : v === 34 ? c = !0 : (v === 44 || v === 59) && (b(_), u = _ + 1);
  }
  return b(s.length), e;
}
const mb = (r) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(r.trim());
function Pa(r, e, s, u, c) {
  if (H.isFunction(u))
    return u.call(this, e, s);
  if (c && (e = s), !!H.isString(e)) {
    if (H.isString(u))
      return e.indexOf(u) !== -1;
    if (H.isRegExp(u))
      return u.test(e);
  }
}
function gb(r) {
  return r.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (e, s, u) => s.toUpperCase() + u);
}
function bb(r, e) {
  const s = H.toCamelCase(" " + e);
  ["get", "set", "has"].forEach((u) => {
    Object.defineProperty(r, u + s, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(c, p, b) {
        return this[u].call(this, e, c, p, b);
      },
      configurable: !0
    });
  });
}
let fn = class {
  constructor(e) {
    e && this.set(e);
  }
  set(e, s, u) {
    const c = this;
    function p(_, v, E) {
      const M = $i(v);
      if (!M)
        return;
      const O = H.findKey(c, M);
      (!O || c[O] === void 0 || E === !0 || E === void 0 && c[O] !== !1) && (c[O || v] = ss(_));
    }
    const b = (_, v) => H.forEach(_, (E, M) => p(E, M, v));
    if (H.isPlainObject(e) || e instanceof this.constructor)
      b(e, s);
    else if (H.isString(e) && (e = e.trim()) && !mb(e))
      b(ob(e), s);
    else if (H.isObject(e) && H.isSafeIterable(e)) {
      let _ = /* @__PURE__ */ Object.create(null), v, E;
      for (const M of e) {
        if (!H.isArray(M))
          throw new TypeError("Object iterator must return a key-value pair");
        E = M[0], H.hasOwnProp(_, E) ? (v = _[E], _[E] = H.isArray(v) ? [...v, M[1]] : [v, M[1]]) : _[E] = M[1];
      }
      b(_, s);
    } else
      e != null && p(s, e, u);
    return this;
  }
  get(e, s) {
    if (e = $i(e), e) {
      const u = H.findKey(this, e);
      if (u) {
        const c = this[u];
        if (!s)
          return c;
        if (s === !0)
          return fb(c);
        if (H.isFunction(s))
          return s.call(this, c, u);
        if (H.isRegExp(s))
          return s.exec(c);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(e, s) {
    if (e = $i(e), e) {
      const u = H.findKey(this, e);
      return !!(u && this[u] !== void 0 && (!s || Pa(this, this[u], u, s)));
    }
    return !1;
  }
  delete(e, s) {
    const u = this;
    let c = !1;
    function p(b) {
      if (b = $i(b), b) {
        const _ = H.findKey(u, b);
        _ && (!s || Pa(u, u[_], _, s)) && (delete u[_], c = !0);
      }
    }
    return H.isArray(e) ? e.forEach(p) : p(e), c;
  }
  clear(e) {
    const s = Object.keys(this);
    let u = s.length, c = !1;
    for (; u--; ) {
      const p = s[u];
      (!e || Pa(this, this[p], p, e, !0)) && (delete this[p], c = !0);
    }
    return c;
  }
  normalize(e) {
    const s = this, u = {};
    return H.forEach(this, (c, p) => {
      const b = H.findKey(u, p);
      if (b) {
        s[b] = ss(c), delete s[p];
        return;
      }
      const _ = e ? gb(p) : String(p).trim();
      _ !== p && delete s[p], s[_] = ss(c), u[_] = !0;
    }), this;
  }
  concat(...e) {
    return this.constructor.concat(this, ...e);
  }
  toJSON(e) {
    const s = /* @__PURE__ */ Object.create(null);
    return H.forEach(this, (u, c) => {
      u != null && u !== !1 && (s[c] = e && H.isArray(u) ? u.join(", ") : u);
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
    return H.isArray(e) ? e : e == null || e === !1 ? [] : [e];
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
    const u = new this(e);
    return s.forEach((c) => u.set(c)), u;
  }
  static accessor(e) {
    const u = (this[Zc] = this[Zc] = {
      accessors: {}
    }).accessors, c = this.prototype;
    function p(b) {
      const _ = $i(b);
      u[_] || (bb(c, b), u[_] = !0);
    }
    return H.isArray(e) ? e.forEach(p) : p(e), this;
  }
};
fn.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
H.reduceDescriptors(fn.prototype, ({ value: r }, e) => {
  let s = e[0].toUpperCase() + e.slice(1);
  return {
    get: () => r,
    set(u) {
      this[s] = u;
    }
  };
});
H.freezeMethods(fn);
const ds = "[REDACTED ****]";
function _b(r) {
  if (H.hasOwnProp(r, "toJSON"))
    return !0;
  let e = Object.getPrototypeOf(r);
  for (; e && e !== Object.prototype; ) {
    if (H.hasOwnProp(e, "toJSON"))
      return !0;
    e = Object.getPrototypeOf(e);
  }
  return !1;
}
function yb(r, e) {
  const s = new Set(e.map((p) => String(p).toLowerCase())), u = [], c = (p) => {
    if (p === null || typeof p != "object" || H.isBuffer(p)) return p;
    if (u.indexOf(p) !== -1) return;
    p instanceof fn && (p = p.toJSON()), u.push(p);
    let b;
    if (H.isArray(p))
      b = [], p.forEach((_, v) => {
        const E = c(_);
        H.isUndefined(E) || (b[v] = E);
      });
    else {
      if (!H.isPlainObject(p) && _b(p))
        return u.pop(), p;
      b = /* @__PURE__ */ Object.create(null);
      for (const [_, v] of Object.entries(p)) {
        const E = s.has(_.toLowerCase()) ? ds : c(v);
        H.isUndefined(E) || (b[_] = E);
      }
    }
    return u.pop(), b;
  };
  return c(r);
}
function tf(r) {
  try {
    return String(r);
  } catch {
    return "";
  }
}
function vb(r) {
  return r.errors.map((s) => {
    try {
      return s && s.message ? tf(s.message) : tf(s);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || r.name || "AggregateError";
}
let Nt = class Td extends Error {
  static from(e, s, u, c, p, b) {
    let _ = e.message;
    !_ && H.isArray(e.errors) && e.errors.length && (_ = vb(e));
    const v = new Td(_, s || e.code, u, c, p);
    return Object.defineProperty(v, "cause", {
      __proto__: null,
      value: e,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), v.name = e.name, e.status != null && v.status == null && (v.status = e.status), b && Object.assign(v, b), v;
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
  constructor(e, s, u, c, p) {
    super(e), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: e,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, s && (this.code = s), u && (this.config = u), c && (this.request = c), p && (this.response = p, this.status = p.status);
  }
  toJSON() {
    const e = this.config, s = e && H.hasOwnProp(e, "redact") ? e.redact : void 0, u = H.isArray(s) && s.length > 0 ? yb(e, s) : H.toJSONObject(e);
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
Nt.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
Nt.ERR_BAD_OPTION = "ERR_BAD_OPTION";
Nt.ECONNABORTED = "ECONNABORTED";
Nt.ETIMEDOUT = "ETIMEDOUT";
Nt.ECONNREFUSED = "ECONNREFUSED";
Nt.ERR_NETWORK = "ERR_NETWORK";
Nt.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
Nt.ERR_DEPRECATED = "ERR_DEPRECATED";
Nt.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
Nt.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
Nt.ERR_CANCELED = "ERR_CANCELED";
Nt.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
Nt.ERR_INVALID_URL = "ERR_INVALID_URL";
Nt.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const wb = null, Rd = 100;
function rl(r) {
  return H.isPlainObject(r) || H.isArray(r);
}
function Od(r) {
  return H.endsWith(r, "[]") ? r.slice(0, -2) : r;
}
function Ia(r, e, s) {
  return r ? r.concat(e).map(function(c, p) {
    return c = Od(c), !s && p ? "[" + c + "]" : c;
  }).join(s ? "." : "") : e;
}
function Eb(r) {
  return H.isArray(r) && !r.some(rl);
}
const Sb = H.toFlatObject(H, {}, null, function(e) {
  return /^is[A-Z]/.test(e);
});
function ks(r, e, s) {
  if (!H.isObject(r))
    throw new TypeError("target must be an object");
  e = e || new FormData();
  const u = (I, tt) => {
    const G = H.getSafeProp(s, I);
    return H.isUndefined(G) ? tt : G;
  }, c = u("metaTokens", !0), p = u("visitor") || B, b = u("dots", !1), _ = u("indexes", !1), v = u("Blob") || typeof Blob < "u" && Blob, E = u("maxDepth", Rd), M = v && H.isSpecCompliantForm(e), O = [];
  if (!H.isFunction(p))
    throw new TypeError("visitor must be a function");
  function A(I) {
    if (I === null) return "";
    if (H.isDate(I))
      return I.toISOString();
    if (H.isBoolean(I))
      return I.toString();
    if (!M && H.isBlob(I))
      throw new Nt("Blob is not supported. Use a Buffer instead.");
    if (H.isArrayBuffer(I) || H.isTypedArray(I)) {
      if (M && typeof v == "function")
        return new v([I]);
      throw new Nt(
        "Blob is not supported. Use a Buffer instead.",
        Nt.ERR_NOT_SUPPORT
      );
    }
    return I;
  }
  function J(I) {
    if (I > E)
      throw new Nt(
        "Object is too deeply nested (" + I + " levels). Max depth: " + E,
        Nt.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function it(I, tt) {
    if (E === 1 / 0)
      return JSON.stringify(I);
    const G = [];
    return JSON.stringify(I, function(rt, $) {
      if (!H.isObject($))
        return $;
      for (; G.length && G[G.length - 1] !== this; )
        G.pop();
      return G.push($), J(tt + G.length - 1), $;
    });
  }
  function B(I, tt, G) {
    let ot = I;
    if (H.isReactNative(e) && H.isReactNativeBlob(I))
      return e.append(Ia(G, tt, b), A(I)), !1;
    if (I && !G && typeof I == "object") {
      if (H.endsWith(tt, "{}"))
        tt = c ? tt : tt.slice(0, -2), I = it(I, 1);
      else if (H.isArray(I) && Eb(I) || (H.isFileList(I) || H.endsWith(tt, "[]")) && (ot = H.toArray(I)))
        return tt = Od(tt), ot.forEach(function($, Q) {
          !(H.isUndefined($) || $ === null) && e.append(
            // eslint-disable-next-line no-nested-ternary
            _ === !0 ? Ia([tt], Q, b) : _ === null ? tt : tt + "[]",
            A($)
          );
        }), !1;
    }
    return rl(I) ? !0 : (e.append(Ia(G, tt, b), A(I)), !1);
  }
  const nt = Object.assign(Sb, {
    defaultVisitor: B,
    convertValue: A,
    isVisitable: rl
  });
  function N(I, tt, G = 0) {
    if (!H.isUndefined(I)) {
      if (J(G), O.indexOf(I) !== -1)
        throw new Error("Circular reference detected in " + tt.join("."));
      O.push(I), H.forEach(I, function(rt, $) {
        (!(H.isUndefined(rt) || rt === null) && p.call(e, rt, H.isString($) ? $.trim() : $, tt, nt)) === !0 && N(rt, tt ? tt.concat($) : [$], G + 1);
      }), O.pop();
    }
  }
  if (!H.isObject(r))
    throw new TypeError("data must be an object");
  return N(r), e;
}
function ef(r) {
  const e = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
  };
  return encodeURIComponent(r).replace(/[!'()~]|%20/g, function(u) {
    return e[u];
  });
}
function xl(r, e) {
  this._pairs = [], r && ks(r, this, e);
}
const Nd = xl.prototype;
Nd.append = function(e, s) {
  this._pairs.push([e, s]);
};
Nd.toString = function(e) {
  const s = e ? (u) => e.call(this, u, ef) : ef;
  return this._pairs.map(function(c) {
    return s(c[0]) + "=" + s(c[1]);
  }, "").join("&");
};
function kb(r) {
  return encodeURIComponent(r).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Ld(r, e, s) {
  if (!e)
    return r;
  r = r || "";
  const u = H.isFunction(s) ? {
    serialize: s
  } : s, c = H.getSafeProp(u, "encode") || kb, p = H.getSafeProp(u, "serialize");
  let b;
  if (p ? b = p(e, u) : b = H.isURLSearchParams(e) ? e.toString() : new xl(e, u).toString(c), b) {
    const _ = r.indexOf("#");
    _ !== -1 && (r = r.slice(0, _)), r += (r.indexOf("?") === -1 ? "?" : "&") + b;
  }
  return r;
}
const zi = Symbol("internals");
function Pd(r) {
  return r ? r.length : 0;
}
function nf(r) {
  if (r)
    for (; r.length && r[r.length - 1] === null; )
      r.pop();
}
function Ui(r, e) {
  const s = r.handlers, u = Pd(s);
  s !== e.handlersRef ? (e.handlersRef = s, e.handlerEntries.clear()) : u !== e.handlersLength && (u ? e.handlerEntries.forEach(function(p, b) {
    s[p.index] !== p.handler && e.handlerEntries.delete(b);
  }) : e.handlerEntries.clear()), e.handlersLength = u;
}
class rf {
  constructor() {
    this.handlers = [], this[zi] = {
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
  use(e, s, u) {
    const c = {
      fulfilled: e,
      rejected: s,
      synchronous: u ? u.synchronous : !1,
      runWhen: u ? u.runWhen : null
    }, p = this[zi];
    this.handlers == null && (this.handlers = []), Ui(this, p);
    const b = p.nextId++;
    return this.handlers.push(c), p.handlerEntries.set(b, {
      handler: c,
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
  eject(e) {
    const s = this[zi];
    Ui(this, s);
    const u = s.handlerEntries.get(e);
    if (u) {
      if (s.handlerEntries.delete(e), this.handlers[u.index] !== u.handler)
        return;
      this.handlers[u.index] = null, s.iterationDepth || (nf(this.handlers), s.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], Ui(this, this[zi]));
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
    const s = this[zi];
    Ui(this, s), s.iterationDepth++;
    try {
      H.forEach(this.handlers, function(c) {
        c !== null && e(c);
      });
    } finally {
      --s.iterationDepth || (Ui(this, s), nf(this.handlers), s.handlersLength = Pd(this.handlers));
    }
  }
}
const Cl = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, xb = typeof URLSearchParams < "u" ? URLSearchParams : xl, Cb = typeof FormData < "u" ? FormData : null, Mb = typeof Blob < "u" ? Blob : null, Ab = {
  isBrowser: !0,
  classes: {
    URLSearchParams: xb,
    FormData: Cb,
    Blob: Mb
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Ml = typeof window < "u" && typeof document < "u", il = typeof navigator == "object" && navigator || void 0, Tb = Ml && (!il || ["ReactNative", "NativeScript", "NS"].indexOf(il.product) < 0), Rb = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Ob = Ml && window.location.href || "http://localhost", Nb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Ml,
  hasStandardBrowserEnv: Tb,
  hasStandardBrowserWebWorkerEnv: Rb,
  navigator: il,
  origin: Ob
}, Symbol.toStringTag, { value: "Module" })), Xe = {
  ...Nb,
  ...Ab
};
function Lb(r, e) {
  return ks(r, new Xe.classes.URLSearchParams(), {
    visitor: function(s, u, c, p) {
      return Xe.isNode && H.isBuffer(s) ? (this.append(u, s.toString("base64")), !1) : p.defaultVisitor.apply(this, arguments);
    },
    ...e
  });
}
const of = Rd;
function Id(r) {
  if (r > of)
    throw new Nt(
      "FormData field is too deeply nested (" + r + " levels). Max depth: " + of,
      Nt.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function Pb(r) {
  const e = [], s = /[^.[\]]+|\[([^.[\]]*)]/g;
  let u;
  for (; (u = s.exec(r)) !== null; )
    Id(e.length), e.push(u[0] === "[]" ? "" : u[1] || u[0]);
  return e;
}
function Ib(r) {
  const e = {}, s = Object.keys(r);
  let u;
  const c = s.length;
  let p;
  for (u = 0; u < c; u++)
    p = s[u], e[p] = r[p];
  return e;
}
function Dd(r) {
  function e(s, u, c, p) {
    Id(p);
    let b = s[p++];
    if (b === "__proto__") return !0;
    const _ = Number.isFinite(+b), v = p >= s.length;
    return b = !b && H.isArray(c) ? c.length : b, v ? (H.hasOwnProp(c, b) ? c[b] = H.isArray(c[b]) ? c[b].concat(u) : [c[b], u] : c[b] = u, !_) : ((!H.hasOwnProp(c, b) || !H.isObject(c[b])) && (c[b] = []), e(s, u, c[b], p) && H.isArray(c[b]) && (c[b] = Ib(c[b])), !_);
  }
  if (H.isFormData(r) && H.isFunction(r.entries)) {
    const s = {};
    return H.forEachEntry(r, (u, c) => {
      e(Pb(u), c, s, 0);
    }), s;
  }
  return null;
}
const Fd = Object.freeze([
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
]), hi = (r, e) => r != null && H.hasOwnProp(r, e) ? r[e] : void 0;
function Db(r, e, s) {
  if (H.isString(r))
    try {
      return (e || JSON.parse)(r), H.trim(r);
    } catch (u) {
      if (u.name !== "SyntaxError")
        throw u;
    }
  return (s || JSON.stringify)(r);
}
const Qi = {
  transitional: Cl,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(e, s) {
      const u = s.getContentType() || "", c = u.indexOf("application/json") > -1, p = H.isObject(e);
      if (p && H.isHTMLForm(e) && (e = new FormData(e)), H.isFormData(e))
        return c ? JSON.stringify(Dd(e)) : e;
      if (H.isArrayBuffer(e) || H.isBuffer(e) || H.isStream(e) || H.isFile(e) || H.isBlob(e) || H.isReadableStream(e))
        return e;
      if (H.isArrayBufferView(e))
        return e.buffer;
      if (H.isURLSearchParams(e))
        return s.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), e.toString();
      let _;
      if (p) {
        const v = hi(this, "formSerializer");
        if (u.indexOf("application/x-www-form-urlencoded") > -1)
          return Lb(e, v).toString();
        if ((_ = H.isFileList(e)) || u.indexOf("multipart/form-data") > -1) {
          const E = hi(this, "env"), M = E && E.FormData;
          return ks(
            _ ? { "files[]": e } : e,
            M && new M(),
            v
          );
        }
      }
      return p || c ? (s.setContentType("application/json", !1), Db(e)) : e;
    }
  ],
  transformResponse: [
    function(e) {
      const s = hi(this, "transitional") || Qi.transitional, u = s && s.forcedJSONParsing, c = hi(this, "responseType"), p = c === "json";
      if (H.isResponse(e) || H.isReadableStream(e))
        return e;
      if (e && H.isString(e) && (u && !c || p)) {
        const _ = !(s && s.silentJSONParsing) && p;
        try {
          return JSON.parse(e, hi(this, "parseReviver"));
        } catch (v) {
          if (_)
            throw v.name === "SyntaxError" ? Nt.from(v, Nt.ERR_BAD_RESPONSE, this, null, hi(this, "response")) : v;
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
    FormData: Xe.classes.FormData,
    Blob: Xe.classes.Blob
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
H.forEach(Fd, (r) => {
  Qi.headers[r] = {};
});
function Da(r, e) {
  const s = this || Qi, u = e || s, c = fn.from(u.headers);
  let p = u.data;
  return H.forEach(r, function(_) {
    p = _.call(s, p, c.normalize(), e ? e.status : void 0);
  }), c.normalize(), p;
}
function $d(r) {
  return !!(r && r.__CANCEL__);
}
let Zi = class extends Nt {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(e, s, u) {
    super(e ?? "canceled", Nt.ERR_CANCELED, s, u), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function zd(r, e, s) {
  const u = s.config.validateStatus;
  !s.status || !u || u(s.status) ? r(s) : e(new Nt(
    "Request failed with status code " + s.status,
    s.status >= 400 && s.status < 500 ? Nt.ERR_BAD_REQUEST : Nt.ERR_BAD_RESPONSE,
    s.config,
    s.request,
    s
  ));
}
const Fb = /[\t\n\r]/g;
function Ud(r) {
  if (typeof r != "string")
    return r;
  let e = 0;
  for (; e < r.length && r.charCodeAt(e) <= 32; )
    e++;
  return r.slice(e).replace(Fb, "");
}
function Fa(r) {
  const e = /^([-+\w]{1,25}):(?:\/\/)?/.exec(r);
  return e && e[1] || "";
}
function $b(r, e) {
  r = r || 10;
  const s = new Array(r), u = new Array(r);
  let c = 0, p = 0, b;
  return e = e !== void 0 ? e : 1e3, function(v) {
    const E = Date.now(), M = u[p];
    b || (b = E), s[c] = v, u[c] = E;
    let O = p, A = 0;
    for (; O !== c; )
      A += s[O++], O = O % r;
    if (c = (c + 1) % r, c === p && (p = (p + 1) % r), E - b < e)
      return;
    const J = M && E - M;
    return J ? Math.round(A * 1e3 / J) : void 0;
  };
}
function zb(r, e) {
  let s = 0, u = 1e3 / e, c, p;
  const b = (M, O = Date.now()) => {
    s = O, c = null, p && (clearTimeout(p), p = null), r(...M);
  };
  return [(...M) => {
    const O = Date.now(), A = O - s;
    A >= u ? b(M, O) : (c = M, p || (p = setTimeout(() => {
      p = null, b(c);
    }, u - A)));
  }, () => c && b(c), (...M) => b(M)];
}
const hs = (r, e, s = 3) => {
  let u = 0;
  const c = $b(50, 250);
  return zb((p) => {
    if (!p || !H.isNumber(p.loaded))
      return;
    const b = p.loaded, _ = p.lengthComputable ? p.total : void 0, v = Math.max(0, _ != null ? Math.min(b, _) : b), E = Math.max(0, v - u), M = c(E);
    u = Math.max(u, v);
    const O = {
      loaded: v,
      total: _,
      progress: _ ? v / _ : void 0,
      bytes: E,
      rate: M || void 0,
      estimated: M && _ ? (_ - v) / M : void 0,
      event: p,
      lengthComputable: _ != null,
      [e ? "download" : "upload"]: !0
    };
    r(O);
  }, s);
}, sf = (r, e) => {
  const s = r != null;
  return [
    (u) => e[0]({
      lengthComputable: s,
      total: r,
      loaded: u
    }),
    e[1]
  ];
}, af = (r, e = H.asap) => (...s) => e(() => r(...s)), Ub = Xe.hasStandardBrowserEnv ? /* @__PURE__ */ ((r, e) => (s) => (s = new URL(s, Xe.origin), r.protocol === s.protocol && r.host === s.host && (e || r.port === s.port)))(
  new URL(Xe.origin),
  Xe.navigator && /(msie|trident)/i.test(Xe.navigator.userAgent)
) : () => !0, Bb = Xe.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(r, e, s, u, c, p, b) {
      if (typeof document > "u") return;
      const _ = [`${r}=${encodeURIComponent(e)}`];
      H.isNumber(s) && _.push(`expires=${new Date(s).toUTCString()}`), H.isString(u) && _.push(`path=${u}`), H.isString(c) && _.push(`domain=${c}`), p === !0 && _.push("secure"), H.isString(b) && _.push(`SameSite=${b}`), document.cookie = _.join("; ");
    },
    read(r) {
      if (typeof document > "u") return null;
      const e = document.cookie.split(";");
      for (let s = 0; s < e.length; s++) {
        const u = e[s].replace(/^\s+/, ""), c = u.indexOf("=");
        if (c !== -1 && u.slice(0, c) === r)
          try {
            return decodeURIComponent(u.slice(c + 1));
          } catch {
            return u.slice(c + 1);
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
function jb(r) {
  return typeof r != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(r);
}
function qb(r, e) {
  if (!e)
    return r;
  let s = r.length;
  for (; s > 0 && r.charCodeAt(s - 1) === 47; )
    s--;
  return r.slice(0, s) + "/" + e.replace(/^\/+/, "");
}
const Hb = /^https?:(?!\/\/)/i;
function Vb(r) {
  return r && r.replace(/(^|&)([^=&]*=)?[^&]+/g, (e, s, u = "") => `${s}${u}${ds}`);
}
function Wb(r) {
  const e = r.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${ds}@`), s = e.indexOf("#"), c = (s === -1 ? e : e.slice(0, s)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${ds}`
  );
  return s === -1 ? c : `${c}#${Vb(e.slice(s + 1))}`;
}
function lf(r, e) {
  if (typeof r == "string") {
    const s = Ud(r);
    if (Hb.test(s))
      throw new Nt(
        `Invalid URL ${JSON.stringify(Wb(s))}: missing "//" after protocol`,
        Nt.ERR_INVALID_URL,
        e
      );
  }
}
function Bd(r, e, s, u) {
  lf(e, u);
  let c = !jb(e);
  return r && (c || s === !1) ? (lf(r, u), qb(r, e)) : e;
}
const uf = (r) => r instanceof fn ? { ...r } : r, Yb = (r) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(r).concat(
  Object.getOwnPropertySymbols(r).filter(
    (e) => Object.getOwnPropertyDescriptor(r, e).enumerable
  )
) : Object.keys(r);
function Wr(r, e) {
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
  function u(M, O, A, J) {
    return H.isPlainObject(M) && H.isPlainObject(O) ? H.merge.call({ caseless: J }, M, O) : H.isPlainObject(O) ? H.merge({}, O) : H.isArray(O) ? O.slice() : O;
  }
  function c(M, O, A, J) {
    if (H.isUndefined(O)) {
      if (!H.isUndefined(M))
        return u(void 0, M, A, J);
    } else return u(M, O, A, J);
  }
  function p(M, O) {
    if (!H.isUndefined(O))
      return u(void 0, O);
  }
  function b(M, O) {
    if (H.isUndefined(O)) {
      if (!H.isUndefined(M))
        return u(void 0, M);
    } else return u(void 0, O);
  }
  function _(M) {
    const O = H.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (!H.isUndefined(O))
      if (H.isPlainObject(O)) {
        if (H.hasOwnProp(O, M))
          return O[M];
      } else
        return;
    const A = H.hasOwnProp(r, "transitional") ? r.transitional : void 0;
    if (H.isPlainObject(A) && H.hasOwnProp(A, M))
      return A[M];
  }
  function v(M, O, A) {
    if (H.hasOwnProp(e, A))
      return u(M, O);
    if (H.hasOwnProp(r, A))
      return u(void 0, M);
  }
  const E = {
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
    validateStatus: v,
    headers: (M, O, A) => c(uf(M), uf(O), A, !0)
  };
  return H.forEach(Yb({ ...r, ...e }), function(O) {
    if (O === "__proto__" || O === "constructor" || O === "prototype") return;
    const A = H.hasOwnProp(E, O) ? E[O] : c, J = H.hasOwnProp(r, O) ? r[O] : void 0, it = H.hasOwnProp(e, O) ? e[O] : void 0, B = A(J, it, O);
    H.isUndefined(B) && A !== v || (s[O] = B);
  }), H.hasOwnProp(e, "validateStatus") && H.isUndefined(e.validateStatus) && _("validateStatusUndefinedResolves") === !1 && (H.hasOwnProp(r, "validateStatus") ? s.validateStatus = u(void 0, r.validateStatus) : delete s.validateStatus), s;
}
const Kb = ["content-type", "content-length"];
function Xb(r, e, s) {
  if (s !== "content-only") {
    r.set(e);
    return;
  }
  Object.entries(e || {}).forEach(([u, c]) => {
    Kb.includes(u.toLowerCase()) && r.set(u, c);
  });
}
const Gb = (r) => encodeURIComponent(r).replace(
  /%([0-9A-F]{2})/gi,
  (e, s) => String.fromCharCode(parseInt(s, 16))
);
function jd(r) {
  const e = Wr({}, r), s = (A) => H.hasOwnProp(e, A) ? e[A] : void 0, u = s("data");
  let c = s("withXSRFToken");
  const p = s("xsrfHeaderName"), b = s("xsrfCookieName");
  let _ = s("headers");
  const v = s("auth"), E = s("baseURL"), M = s("allowAbsoluteUrls"), O = s("url");
  if (e.headers = _ = fn.from(_), e.url = Ld(
    Bd(E, O, M, e),
    s("params"),
    s("paramsSerializer")
  ), v) {
    const A = H.getSafeProp(v, "username") || "", J = H.getSafeProp(v, "password") || "";
    try {
      _.set(
        "Authorization",
        "Basic " + btoa(A + ":" + (J ? Gb(J) : ""))
      );
    } catch (it) {
      throw Nt.from(it, Nt.ERR_BAD_OPTION_VALUE, r);
    }
  }
  if (H.isFormData(u)) {
    const A = H.getSafeProp(u, "getHeaders");
    Xe.hasStandardBrowserEnv || Xe.hasStandardBrowserWebWorkerEnv || H.isReactNative(u) ? _.setContentType(void 0) : H.isFunction(A) && Xb(_, A.call(u), s("formDataHeaderPolicy"));
  }
  if (Xe.hasStandardBrowserEnv && (H.isFunction(c) && (c = c(e)), c === !0 || c == null && Ub(e.url))) {
    const J = p && b && Bb.read(b);
    J && _.set(p, J);
  }
  return e;
}
const Jb = typeof XMLHttpRequest < "u", Qb = Jb && function(r) {
  return new Promise(function(s, u) {
    const c = jd(r);
    let p = c.data;
    const b = fn.from(c.headers).normalize();
    let { responseType: _, onUploadProgress: v, onDownloadProgress: E } = c, M, O, A, J, it, B;
    function nt() {
      J && J(), it && it(), c.cancelToken && c.cancelToken.unsubscribe(M), c.signal && c.signal.removeEventListener("abort", M);
    }
    let N = new XMLHttpRequest();
    N.open(c.method.toUpperCase(), c.url, !0), N.timeout = c.timeout;
    function I(G) {
      if (!N)
        return;
      if (N.status === 0 && (Fa(Ud(c.url)) || Fa(Xe.origin)) !== "file" && !(N.responseURL && N.responseURL.startsWith("file:"))) {
        u(new Nt("Request aborted", Nt.ECONNABORTED, r, N)), nt(), N = null;
        return;
      }
      try {
        G ? B && B(G) : it && it();
      } catch (Q) {
        setTimeout(() => {
          throw Q;
        });
      }
      if (!N)
        return;
      const ot = fn.from(
        "getAllResponseHeaders" in N && N.getAllResponseHeaders()
      ), $ = {
        data: !_ || _ === "text" || _ === "json" ? N.responseText : N.response,
        status: N.status,
        statusText: N.statusText,
        headers: ot,
        config: r,
        request: N
      };
      zd(
        function(dt) {
          s(dt), nt();
        },
        function(dt) {
          u(dt), nt();
        },
        $
      ), N = null;
    }
    "onloadend" in N ? N.onloadend = I : N.onreadystatechange = function() {
      !N || N.readyState !== 4 || N.status === 0 && !(N.responseURL && N.responseURL.startsWith("file:")) || setTimeout(I);
    }, N.onabort = function() {
      N && (u(new Nt("Request aborted", Nt.ECONNABORTED, r, N)), nt(), N = null);
    }, N.onerror = function(ot) {
      const rt = ot && ot.message ? ot.message : "Network Error", $ = new Nt(rt, Nt.ERR_NETWORK, r, N);
      $.event = ot || null, u($), nt(), N = null;
    }, N.ontimeout = function() {
      let ot = c.timeout ? "timeout of " + c.timeout + "ms exceeded" : "timeout exceeded";
      const rt = c.transitional || Cl;
      c.timeoutErrorMessage && (ot = c.timeoutErrorMessage), u(
        new Nt(
          ot,
          rt.clarifyTimeoutError ? Nt.ETIMEDOUT : Nt.ECONNABORTED,
          r,
          N
        )
      ), nt(), N = null;
    }, p === void 0 && b.setContentType(null), "setRequestHeader" in N && H.forEach(Ad(b), function(ot, rt) {
      N.setRequestHeader(rt, ot);
    }), H.isUndefined(c.withCredentials) || (N.withCredentials = !!c.withCredentials), _ && _ !== "json" && (N.responseType = c.responseType), E && ([A, it, B] = hs(
      E,
      !0
    ), N.addEventListener("progress", A)), v && N.upload && ([O, J] = hs(v), N.upload.addEventListener("progress", O), N.upload.addEventListener("loadend", J)), (c.cancelToken || c.signal) && (M = (G) => {
      N && (u(!G || G.type ? new Zi(null, r, N) : G), N.abort(), nt(), N = null);
    }, c.cancelToken && c.cancelToken.subscribe(M), c.signal && (c.signal.aborted ? M() : c.signal.addEventListener("abort", M)));
    const tt = Fa(c.url);
    if (tt && !Xe.protocols.includes(tt)) {
      u(
        new Nt(
          "Unsupported protocol " + tt + ":",
          Nt.ERR_BAD_REQUEST,
          r
        )
      ), nt();
      return;
    }
    N.send(p || null);
  });
}, Zb = (r, e) => {
  if (r = r ? r.filter(Boolean) : [], !e && !r.length)
    return;
  const s = new AbortController();
  let u = !1;
  const c = function(v) {
    if (!u) {
      u = !0, b();
      const E = v instanceof Error ? v : this.reason;
      s.abort(
        E instanceof Nt ? E : new Zi(E instanceof Error ? E.message : E)
      );
    }
  };
  let p = e && setTimeout(() => {
    p = null, c(new Nt(`timeout of ${e}ms exceeded`, Nt.ETIMEDOUT));
  }, e);
  const b = () => {
    r && (p && clearTimeout(p), p = null, r.forEach((v) => {
      v.unsubscribe ? v.unsubscribe(c) : v.removeEventListener("abort", c);
    }), r = null);
  };
  r.forEach((v) => {
    if (!u) {
      if (v.aborted) {
        c.call(v);
        return;
      }
      v.addEventListener("abort", c, { once: !0 });
    }
  });
  const { signal: _ } = s;
  return _.unsubscribe = () => H.asap(b), _;
}, t_ = function* (r, e) {
  let s = r.byteLength;
  if (s < e) {
    yield r;
    return;
  }
  let u = 0, c;
  for (; u < s; )
    c = u + e, yield r.slice(u, c), u = c;
}, e_ = async function* (r, e) {
  for await (const s of n_(r))
    yield* t_(s, e);
}, n_ = async function* (r) {
  if (r[Symbol.asyncIterator]) {
    yield* r;
    return;
  }
  const e = r.getReader();
  try {
    for (; ; ) {
      const { done: s, value: u } = await e.read();
      if (s)
        break;
      yield u;
    }
  } finally {
    await e.cancel();
  }
}, cf = (r, e, s, u) => {
  const c = e_(r, e);
  let p = 0, b, _ = (v) => {
    b || (b = !0, u && u(v));
  };
  return new ReadableStream(
    {
      async pull(v) {
        try {
          const { done: E, value: M } = await c.next();
          if (E) {
            _(), v.close();
            return;
          }
          let O = M.byteLength;
          if (s) {
            let A = p += O;
            s(A);
          }
          v.enqueue(new Uint8Array(M));
        } catch (E) {
          throw _(E), E;
        }
      },
      cancel(v) {
        return _(v), c.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, ff = (r) => r >= 48 && r <= 57 || r >= 65 && r <= 70 || r >= 97 && r <= 102, qd = (r, e, s) => e + 2 < s && ff(r.charCodeAt(e + 1)) && ff(r.charCodeAt(e + 2)), df = (r) => r <= 57 ? r - 48 : (r & 223) - 55, r_ = (r) => r >= 65 && r <= 90 || // A-Z
r >= 97 && r <= 122 || // a-z
r >= 48 && r <= 57 || // 0-9
r === 43 || // +
r === 47 || // /
r === 45 || // - (base64url)
r === 95, i_ = (r) => r === 9 || r === 10 || r === 12 || r === 13 || r === 32, o_ = (r) => {
  const e = Math.floor(r / 4), s = r % 4;
  return e * 3 + (s === 2 ? 1 : s === 3 ? 2 : 0);
}, s_ = (r) => {
  const e = r.length;
  let s = 0;
  return e > 0 && r.charCodeAt(e - 1) === 61 && (s++, e > 1 && r.charCodeAt(e - 2) === 61 && s++), Math.floor((e - s) * 3 / 4);
}, a_ = (r) => {
  const e = r.length;
  let s = 0, u = 0, c = !1;
  for (let p = 0; p < e; p++) {
    let b = r.charCodeAt(p);
    if (b === 37 && qd(r, p, e) && (b = df(r.charCodeAt(p + 1)) * 16 + df(r.charCodeAt(p + 2)), p += 2), !i_(b)) {
      if (b === 61) {
        u++;
        continue;
      }
      if (!r_(b) || u > 0) {
        c = !0;
        continue;
      }
      s++;
    }
  }
  return c || u > 2 || u > 0 && (s + u) % 4 !== 0 || s % 4 === 1 ? s_(r) : o_(s);
}, l_ = (r, e) => {
  if (!r || typeof r != "string" || !r.startsWith("data:")) return 0;
  const s = r.indexOf(",");
  if (s < 0) return 0;
  const u = r.slice(5, s), c = r.slice(s + 1);
  if (/;base64/i.test(u))
    return e(c);
  let b = 0;
  for (let _ = 0, v = c.length; _ < v; _++) {
    const E = c.charCodeAt(_);
    if (E === 37 && qd(c, _, v))
      b += 1, _ += 2;
    else if (E < 128)
      b += 1;
    else if (E < 2048)
      b += 2;
    else if (E >= 55296 && E <= 56319 && _ + 1 < v) {
      const M = c.charCodeAt(_ + 1);
      M >= 56320 && M <= 57343 ? (b += 4, _++) : b += 3;
    } else
      b += 3;
  }
  return b;
};
function u_(r) {
  const e = typeof r == "string" ? r.indexOf("#") : -1;
  return l_(
    e === -1 ? r : r.slice(0, e),
    a_
  );
}
const Al = "1.20.0", hf = 64 * 1024, c_ = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: Qo } = H, f_ = (r) => encodeURIComponent(r).replace(
  /%([0-9A-F]{2})/gi,
  (e, s) => String.fromCharCode(parseInt(s, 16))
), pf = (r) => {
  if (!H.isString(r))
    return r;
  try {
    return decodeURIComponent(r);
  } catch {
    return r;
  }
}, mf = (r, ...e) => {
  try {
    return !!r(...e);
  } catch {
    return !1;
  }
}, d_ = (r) => {
  const e = r.indexOf("://");
  let s = r;
  return e !== -1 && (s = s.slice(e + 3)), s.includes("@") || s.includes(":");
}, h_ = (r) => {
  const e = H.global !== void 0 && H.global !== null ? H.global : globalThis, { ReadableStream: s, TextEncoder: u } = e;
  r = H.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: e.Request,
      Response: e.Response
    },
    r
  );
  const { fetch: c, Request: p, Response: b } = r, _ = c ? Qo(c) : typeof fetch == "function", v = Qo(p), E = Qo(b);
  if (!_)
    return !1;
  const M = _ && Qo(s), O = _ && (typeof u == "function" ? /* @__PURE__ */ ((N) => (I) => N.encode(I))(new u()) : async (N) => new Uint8Array(await new p(N).arrayBuffer())), A = v && M && mf(() => {
    let N = !1;
    const I = new p(Xe.origin, {
      body: new s(),
      method: "POST",
      get duplex() {
        return N = !0, "half";
      }
    }), tt = I.headers.has("Content-Type");
    return I.body != null && I.body.cancel(), N && !tt;
  }), J = E && M && mf(() => H.isReadableStream(new b("").body)), it = {
    stream: J && ((N) => N.body)
  };
  _ && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((N) => {
    !it[N] && (it[N] = (I, tt) => {
      let G = I && I[N];
      if (G)
        return G.call(I);
      throw new Nt(
        `Response type '${N}' is not supported`,
        Nt.ERR_NOT_SUPPORT,
        tt
      );
    });
  });
  const B = async (N) => {
    if (N == null)
      return 0;
    if (H.isBlob(N))
      return N.size;
    if (H.isSpecCompliantForm(N))
      return (await new p(Xe.origin, {
        method: "POST",
        body: N
      }).arrayBuffer()).byteLength;
    if (H.isArrayBufferView(N) || H.isArrayBuffer(N))
      return N.byteLength;
    if (H.isURLSearchParams(N) && (N = N + ""), H.isString(N))
      return (await O(N)).byteLength;
  }, nt = async (N, I) => {
    const tt = H.toFiniteNumber(N.getContentLength());
    return tt ?? B(I);
  };
  return async (N) => {
    let {
      url: I,
      method: tt,
      data: G,
      signal: ot,
      cancelToken: rt,
      timeout: $,
      onDownloadProgress: Q,
      onUploadProgress: dt,
      responseType: ut,
      headers: Lt,
      withCredentials: at = "same-origin",
      fetchOptions: At,
      maxContentLength: Mt,
      maxBodyLength: Pt,
      maxRedirects: It
    } = jd(N);
    const Qt = H.isNumber(Mt) && Mt > -1, ve = H.isNumber(Pt) && Pt > -1, Se = (Kt) => H.hasOwnProp(N, Kt) ? N[Kt] : void 0;
    let Ht = c || fetch;
    ut = ut ? (ut + "").toLowerCase() : "text";
    let re = Zb(
      [ot, rt && rt.toAbortSignal()],
      $
    ), Xt = null;
    const be = re && re.unsubscribe && (() => {
      re.unsubscribe();
    });
    let jt, Wt = null;
    const ae = () => new Nt(
      "Request body larger than maxBodyLength limit",
      Nt.ERR_BAD_REQUEST,
      N,
      Xt
    );
    try {
      let Kt;
      const Jt = Se("auth");
      if (Jt) {
        const Bt = H.getSafeProp(Jt, "username") || "", D = H.getSafeProp(Jt, "password") || "";
        Kt = {
          username: Bt,
          password: D
        };
      }
      if (d_(I)) {
        const Bt = new URL(I, Xe.origin);
        if (!Kt && (Bt.username || Bt.password)) {
          const D = pf(Bt.username), F = pf(Bt.password);
          Kt = {
            username: D,
            password: F
          };
        }
        (Bt.username || Bt.password) && (Bt.username = "", Bt.password = "", I = Bt.href);
      }
      if (Kt && (Lt.delete("authorization"), Lt.set(
        "Authorization",
        "Basic " + btoa(f_((Kt.username || "") + ":" + (Kt.password || "")))
      )), Qt && typeof I == "string" && I.startsWith("data:") && u_(I) > Mt)
        throw new Nt(
          "maxContentLength size of " + Mt + " exceeded",
          Nt.ERR_BAD_RESPONSE,
          N,
          Xt
        );
      if (ve && tt !== "get" && tt !== "head") {
        const Bt = await B(G);
        if (typeof Bt == "number" && isFinite(Bt) && (jt = Bt, Bt > Pt))
          throw ae();
      }
      const Vt = ve && (H.isReadableStream(G) || H.isStream(G)), Ge = (Bt, D, F) => cf(
        Bt,
        hf,
        (pt) => {
          if (ve && pt > Pt)
            throw Wt = ae();
          D && D(pt);
        },
        F
      );
      if (A && tt !== "get" && tt !== "head" && (dt || Vt)) {
        if (jt = jt ?? await nt(Lt, G), jt !== 0 || Vt) {
          let Bt = new p(I, {
            method: "POST",
            body: G,
            duplex: "half"
          }), D;
          if (H.isFormData(G) && (D = Bt.headers.get("content-type")) && Lt.setContentType(D), Bt.body) {
            const [F, pt] = dt && sf(
              jt,
              hs(af(dt))
            ) || [];
            G = Ge(Bt.body, F, pt);
          }
        }
      } else if (Vt && !v && M && tt !== "get" && tt !== "head")
        G = Ge(G);
      else if (Vt && v && !A && tt !== "get" && tt !== "head")
        throw new Nt(
          "Stream request bodies are not supported by the current fetch implementation",
          Nt.ERR_NOT_SUPPORT,
          N,
          Xt
        );
      H.isString(at) || (at = at ? "include" : "omit");
      const $e = v && "credentials" in p.prototype;
      if (H.isFormData(G)) {
        const Bt = Lt.getContentType();
        Bt && /^multipart\/form-data/i.test(Bt) && !/boundary=/i.test(Bt) && Lt.delete("content-type");
      }
      Lt.set("User-Agent", "axios/" + Al, !1);
      const $t = At == null ? At : Object.assign(/* @__PURE__ */ Object.create(null), At);
      $t && (delete $t.body, delete $t.headers, delete $t.method, delete $t.signal, delete $t.duplex, delete $t.credentials);
      const we = Object.assign(/* @__PURE__ */ Object.create(null), $t, {
        signal: re,
        method: tt.toUpperCase(),
        headers: Ad(Lt.normalize()),
        body: G,
        duplex: "half",
        credentials: $e ? at : void 0
      });
      v && (H.forEach(c_, (Bt, D) => {
        we[D] === void 0 && (we[D] = Bt);
      }), we.signal === void 0 && (we.signal = null), we.body === void 0 && (we.body = null)), It === 0 && (we.redirect = "manual", $t && ($t.redirect = "manual")), Xt = v && new p(I, we);
      let ie = await (v ? Ht(Xt, $t) : Ht(I, we));
      const nn = fn.from(ie.headers);
      if (Qt) {
        const Bt = H.toFiniteNumber(nn.getContentLength());
        if (Bt != null && Bt > Mt)
          throw new Nt(
            "maxContentLength size of " + Mt + " exceeded",
            Nt.ERR_BAD_RESPONSE,
            N,
            Xt
          );
      }
      const Pe = J && (ut === "stream" || ut === "response");
      if (J && ie.body && (Q || Qt || Pe && be)) {
        const Bt = {};
        ["status", "statusText", "headers"].forEach((te) => {
          Bt[te] = ie[te];
        });
        const D = H.toFiniteNumber(nn.getContentLength()), [F, pt] = Q && sf(
          D,
          hs(af(Q), !0)
        ) || [];
        let St = 0;
        const Zt = (te) => {
          if (Qt && (St = te, St > Mt))
            throw new Nt(
              "maxContentLength size of " + Mt + " exceeded",
              Nt.ERR_BAD_RESPONSE,
              N,
              Xt
            );
          F && F(te);
        };
        ie = new b(
          cf(ie.body, hf, Zt, () => {
            pt && pt(), be && be();
          }),
          Bt
        );
      }
      ut = ut || "text";
      let Ce = await it[H.findKey(it, ut) || "text"](
        ie,
        N
      );
      if (Qt && !J && !Pe) {
        let Bt;
        if (Ce != null && (typeof Ce.byteLength == "number" ? Bt = Ce.byteLength : typeof Ce.size == "number" ? Bt = Ce.size : typeof Ce == "string" && (Bt = typeof u == "function" ? new u().encode(Ce).byteLength : Ce.length)), typeof Bt == "number" && Bt > Mt)
          throw new Nt(
            "maxContentLength size of " + Mt + " exceeded",
            Nt.ERR_BAD_RESPONSE,
            N,
            Xt
          );
      }
      return !Pe && be && be(), await new Promise((Bt, D) => {
        zd(Bt, D, {
          data: Ce,
          headers: fn.from(ie.headers),
          status: ie.status,
          statusText: ie.statusText,
          config: N,
          request: Xt
        });
      });
    } catch (Kt) {
      if (be && be(), re && re.aborted && re.reason instanceof Nt) {
        const Jt = re.reason;
        throw Jt.config = N, Xt && (Jt.request = Xt), Kt !== Jt && Object.defineProperty(Jt, "cause", {
          __proto__: null,
          value: Kt,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), Jt;
      }
      if (Wt)
        throw Xt && !Wt.request && (Wt.request = Xt), Wt;
      if (Kt instanceof Nt)
        throw Xt && !Kt.request && (Kt.request = Xt), Kt;
      if (Kt && Kt.name === "TypeError" && /Load failed|fetch/i.test(Kt.message)) {
        const Jt = new Nt(
          "Network Error",
          Nt.ERR_NETWORK,
          N,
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
      throw Nt.from(Kt, Kt && Kt.code, N, Xt, Kt && Kt.response);
    }
  };
}, p_ = /* @__PURE__ */ new Map(), Hd = (r) => {
  let e = r && r.env || {};
  const { fetch: s, Request: u, Response: c } = e, p = [u, c, s];
  let b = p.length, _ = b, v, E, M = p_;
  for (; _--; )
    v = p[_], E = M.get(v), E === void 0 && M.set(v, E = _ ? /* @__PURE__ */ new Map() : h_(e)), M = E;
  return E;
};
Hd();
const Tl = {
  http: wb,
  xhr: Qb,
  fetch: {
    get: Hd
  }
};
H.forEach(Tl, (r, e) => {
  if (r) {
    try {
      Object.defineProperty(r, "name", { __proto__: null, value: e });
    } catch {
    }
    Object.defineProperty(r, "adapterName", { __proto__: null, value: e });
  }
});
const gf = (r) => `- ${r}`, m_ = (r) => H.isFunction(r) || r === null || r === !1;
function g_(r, e) {
  r = H.isArray(r) ? r : [r];
  const { length: s } = r;
  let u, c;
  const p = {};
  for (let b = 0; b < s; b++) {
    u = r[b];
    let _;
    if (c = u, !m_(u) && (c = Tl[(_ = String(u)).toLowerCase()], c === void 0))
      throw new Nt(`Unknown adapter '${_}'`);
    if (c && (H.isFunction(c) || (c = c.get(e))))
      break;
    p[_ || "#" + b] = c;
  }
  if (!c) {
    const b = Object.entries(p).map(
      ([v, E]) => `adapter ${v} ` + (E === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let _ = s ? b.length > 1 ? `since :
` + b.map(gf).join(`
`) : " " + gf(b[0]) : "as no adapter specified";
    throw new Nt(
      "There is no suitable adapter to dispatch the request " + _,
      Nt.ERR_NOT_SUPPORT
    );
  }
  return c;
}
const Vd = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: g_,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Tl
};
function $a(r) {
  if (r.cancelToken && r.cancelToken.throwIfRequested(), r.signal && r.signal.aborted)
    throw new Zi(null, r);
}
function za(r) {
  const e = H.toSafeFlatObject(r);
  return $a(e), e.headers = fn.from(H.getSafeProp(e, "headers")), e.data = Da.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Vd.getAdapter(e.adapter || Qi.adapter, e)(e).then(
    function(c) {
      $a(e), e.response = c;
      try {
        c.data = Da.call(e, e.transformResponse, c);
      } finally {
        delete e.response;
      }
      return c.headers = fn.from(c.headers), c;
    },
    function(c) {
      if (!$d(c) && ($a(e), c && c.response)) {
        e.response = c.response;
        try {
          c.response.data = Da.call(
            e,
            e.transformResponse,
            c.response
          );
        } finally {
          delete e.response;
        }
        c.response.headers = fn.from(c.response.headers);
      }
      return Promise.reject(c);
    }
  );
}
const xs = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((r, e) => {
  xs[r] = function(u) {
    return typeof u === r || "a" + (e < 1 ? "n " : " ") + r;
  };
});
const bf = {};
xs.transitional = function(e, s, u) {
  function c(p, b) {
    return "[Axios v" + Al + "] Transitional option '" + p + "'" + b + (u ? ". " + u : "");
  }
  return (p, b, _) => {
    if (e === !1)
      throw new Nt(
        c(b, " has been removed" + (s ? " in " + s : "")),
        Nt.ERR_DEPRECATED
      );
    return s && !bf[b] && (bf[b] = !0, console.warn(
      c(
        b,
        " has been deprecated since v" + s + " and will be removed in the near future"
      )
    )), e ? e(p, b, _) : !0;
  };
};
xs.spelling = function(e) {
  return (s, u) => (console.warn(`${u} is likely a misspelling of ${e}`), !0);
};
function b_(r, e, s) {
  if (typeof r != "object" || r === null)
    throw new Nt("options must be an object", Nt.ERR_BAD_OPTION_VALUE);
  const u = Object.keys(r);
  let c = u.length;
  for (; c-- > 0; ) {
    const p = u[c], b = Object.prototype.hasOwnProperty.call(e, p) ? e[p] : void 0;
    if (b) {
      const _ = r[p], v = _ === void 0 || b(_, p, r);
      if (v !== !0)
        throw new Nt(
          "option " + p + " must be " + v,
          Nt.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (s !== !0)
      throw new Nt("Unknown option " + p, Nt.ERR_BAD_OPTION);
  }
}
const as = {
  assertOptions: b_,
  validators: xs
}, un = as.validators;
let qr = class {
  constructor(e) {
    this.defaults = e || {}, this.interceptors = {
      request: new rf(),
      response: new rf()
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
    } catch (u) {
      if (u instanceof Error)
        try {
          let c = {};
          Error.captureStackTrace ? Error.captureStackTrace(c) : c = new Error();
          const p = c.stack;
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
`), v = _ === -1 ? -1 : b.indexOf(`
`, _ + 1), E = v === -1 ? "" : b.slice(v + 1);
            String(u.stack).endsWith(E) || (u.stack += `
` + b);
          }
        } catch {
        }
      throw u;
    }
  }
  _request(e, s) {
    typeof e == "string" ? (s = s || {}, s.url = e) : s = e || {}, s = Wr(this.defaults, s);
    const { transitional: u, paramsSerializer: c, headers: p } = s;
    u !== void 0 && as.assertOptions(
      u,
      {
        silentJSONParsing: un.transitional(un.boolean),
        forcedJSONParsing: un.transitional(un.boolean),
        clarifyTimeoutError: un.transitional(un.boolean),
        legacyInterceptorReqResOrdering: un.transitional(un.boolean),
        advertiseZstdAcceptEncoding: un.transitional(un.boolean),
        validateStatusUndefinedResolves: un.transitional(un.boolean)
      },
      !1
    ), c != null && (H.isFunction(c) ? s.paramsSerializer = {
      serialize: c
    } : as.assertOptions(
      c,
      {
        encode: un.function,
        serialize: un.function
      },
      !0
    )), s.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? s.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : s.allowAbsoluteUrls = !0), as.assertOptions(
      s,
      {
        baseUrl: un.spelling("baseURL"),
        withXsrfToken: un.spelling("withXSRFToken")
      },
      !0
    ), s.method = (H.getSafeProp(s, "method") || H.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let b = p && H.merge(p.common, p[s.method]);
    p && H.forEach(Fd.concat("common"), (it) => {
      delete p[it];
    }), s.headers = fn.concat(b, p);
    const _ = [];
    let v = !0;
    this.interceptors.request.forEach(function(B) {
      if (typeof B.runWhen == "function" && B.runWhen(s) === !1)
        return;
      v = v && B.synchronous;
      const nt = s.transitional || Cl;
      nt && nt.legacyInterceptorReqResOrdering ? _.unshift(B.fulfilled, B.rejected) : _.push(B.fulfilled, B.rejected);
    });
    const E = [];
    this.interceptors.response.forEach(function(B) {
      E.push(B.fulfilled, B.rejected);
    });
    let M, O = 0, A;
    if (!v) {
      const it = [za.bind(this), void 0];
      for (it.unshift(..._), it.push(...E), A = it.length, M = Promise.resolve(s); O < A; )
        M = M.then(it[O++], it[O++]);
      return M;
    }
    A = _.length;
    let J = s;
    for (; O < A; ) {
      const it = _[O++], B = _[O++];
      try {
        J = it ? it(J) : J;
      } catch (nt) {
        if (!B) {
          M = Promise.reject(nt);
          break;
        }
        try {
          const N = B.call(this, nt);
          H.isThenable(N) && (M = Promise.resolve(N).then(
            () => za.call(this, J)
          ));
        } catch (N) {
          M = Promise.reject(N);
        }
        break;
      }
    }
    if (!M)
      try {
        M = za.call(this, J);
      } catch (it) {
        M = Promise.reject(it);
      }
    for (O = 0, A = E.length; O < A; )
      M = M.then(E[O++], E[O++]);
    return M;
  }
  getUri(e) {
    e = Wr(this.defaults, e);
    const s = Bd(e.baseURL, e.url, e.allowAbsoluteUrls, e);
    return Ld(s, e.params, e.paramsSerializer);
  }
};
H.forEach(["delete", "get", "head", "options"], function(e) {
  qr.prototype[e] = function(s, u) {
    return this.request(
      Wr(u || {}, {
        method: e,
        url: s,
        data: u && H.hasOwnProp(u, "data") ? u.data : void 0
      })
    );
  };
});
H.forEach(["post", "put", "patch", "query"], function(e) {
  function s(u) {
    return function(p, b, _) {
      return this.request(
        Wr(_ || {}, {
          method: e,
          headers: u ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: p,
          data: b
        })
      );
    };
  }
  qr.prototype[e] = s(), e !== "query" && (qr.prototype[e + "Form"] = s(!0));
});
let __ = class Wd {
  constructor(e) {
    if (typeof e != "function")
      throw new TypeError("executor must be a function.");
    let s;
    this.promise = new Promise(function(p) {
      s = p;
    });
    const u = this;
    this.promise.then((c) => {
      if (!u._listeners) return;
      let p = u._listeners.length;
      for (; p-- > 0; )
        u._listeners[p](c);
      u._listeners = null;
    }), this.promise.then = (c) => {
      let p;
      const b = new Promise((_) => {
        u.subscribe(_), p = _;
      }).then(c);
      return b.cancel = function() {
        u.unsubscribe(p);
      }, b;
    }, e(function(p, b, _) {
      u.reason || (u.reason = new Zi(p, b, _), s(u.reason));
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
    const e = new AbortController(), s = (u) => {
      e.abort(u);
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
      token: new Wd(function(c) {
        e = c;
      }),
      cancel: e
    };
  }
};
function y_(r) {
  return function(s) {
    return r.apply(null, s);
  };
}
function v_(r) {
  return H.isObject(r) && r.isAxiosError === !0;
}
const ls = {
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
Object.entries(ls).forEach(([r, e]) => {
  ls[e] === void 0 && (ls[e] = r);
});
function Yd(r) {
  const e = new qr(r), s = bd(qr.prototype.request, e);
  return H.extend(s, qr.prototype, e, { allOwnKeys: !0 }), H.extend(s, e, null, { allOwnKeys: !0 }), s.create = function(c) {
    return Yd(Wr(r, c));
  }, s;
}
const Fe = Yd(Qi);
Fe.Axios = qr;
Fe.CanceledError = Zi;
Fe.CancelToken = __;
Fe.isCancel = $d;
Fe.VERSION = Al;
Fe.toFormData = ks;
Fe.AxiosError = Nt;
Fe.Cancel = Fe.CanceledError;
Fe.all = function(e) {
  return Promise.all(e);
};
Fe.spread = y_;
Fe.isAxiosError = v_;
Fe.mergeConfig = Wr;
Fe.AxiosHeaders = fn;
Fe.formToJSON = (r) => Dd(H.isHTMLForm(r) ? new FormData(r) : r);
Fe.getAdapter = Vd.getAdapter;
Fe.HttpStatusCode = ls;
Fe.default = Fe;
const {
  Axios: cE,
  AxiosError: fE,
  CanceledError: dE,
  isCancel: hE,
  CancelToken: pE,
  VERSION: mE,
  all: gE,
  Cancel: bE,
  isAxiosError: _E,
  spread: yE,
  toFormData: vE,
  AxiosHeaders: wE,
  HttpStatusCode: EE,
  formToJSON: SE,
  getAdapter: kE,
  mergeConfig: xE,
  create: CE
} = Fe, Cs = Fe.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function _f() {
  const r = "csrftoken=", s = decodeURIComponent(document.cookie).split(";");
  for (let u of s)
    if (u = u.trim(), u.indexOf(r) === 0)
      return u.substring(r.length);
  return "";
}
Cs.interceptors.request.use(
  (r) => r,
  (r) => Promise.reject(r)
);
Cs.interceptors.response.use(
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
function yf(r, e = {}) {
  const s = el(r), u = je(null), c = je(null), p = je(!0), b = Cs.get(s, {
    headers: e
  }).then((_) => (c.value = _.data, p.value = !1, { loading: p, backendError: u, responseData: c })).catch((_) => (u.value = _, p.value = !1, { loading: p, backendError: u, responseData: c }));
  return {
    loading: p,
    backendError: u,
    responseData: c,
    then: (_, v) => b.then(_, v)
  };
}
function vf(r, e, s = {}) {
  const u = el(r), c = je(null), p = je(null), b = je(!0), _ = Cs.post(u, el(e), {
    headers: s
  }).then((v) => (p.value = v.data, b.value = !1, { loading: b, backendError: c, responseData: p })).catch((v) => (c.value = v, b.value = !1, { loading: b, backendError: c, responseData: p }));
  return {
    loading: b,
    backendError: c,
    responseData: p,
    then: (v, E) => _.then(v, E)
  };
}
const pi = {
  async wspost(r, e, s = {}) {
    const u = {
      Authorization: "Bearer " + window.service_token
    }, { loading: c, backendError: p, responseData: b } = await vf(
      window.service_url + r,
      e,
      { ...u, ...s }
    );
    if (p.value)
      throw new Error(p.value);
    return { loading: c, responseData: b };
  },
  async wsget(r, e = {}) {
    const s = {
      Authorization: "Bearer " + window.service_token
    }, { loading: u, backendError: c, responseData: p } = await yf(
      window.service_url + r,
      { ...s, ...e }
    );
    if (c.value)
      throw new Error(c.value);
    return { loading: u, responseData: p };
  },
  async post(r, e, s = {}) {
    const u = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": _f(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: c, backendError: p, responseData: b } = await vf(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + r,
      e,
      { ...u, ...s }
    );
    if (p.value)
      throw new Error(p.value);
    return { loading: c, responseData: b };
  },
  async get(r, e = {}) {
    const s = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": _f(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: u, backendError: c, responseData: p } = await yf(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + r,
      { ...s, ...e }
    );
    if (c.value)
      throw new Error(c.value);
    return { loading: u, responseData: p };
  }
}, Ua = (r) => r && typeof r == "object" && !Array.isArray(r), ol = (r, ...e) => {
  if (!e.length) return r;
  const s = e.shift();
  if (Ua(r) && Ua(s))
    for (const u in s)
      Ua(s[u]) ? (r[u] || Object.assign(r, { [u]: {} }), ol(r[u], s[u])) : Object.assign(r, { [u]: s[u] });
  return ol(r, ...e);
}, w_ = ol(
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
  * shared v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const ps = typeof window < "u", yr = (r, e = !1) => e ? Symbol.for(r) : Symbol(r), E_ = (r, e, s) => S_({ l: r, k: e, s }), S_ = (r) => JSON.stringify(r).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), qe = (r) => typeof r == "number" && isFinite(r), Kd = (r) => Ol(r) === "[object Date]", ms = (r) => Ol(r) === "[object RegExp]", Rl = (r) => Ne(r) && Object.keys(r).length === 0, He = Object.assign, k_ = Object.create, ge = (r = null) => k_(r);
let wf;
const Ms = () => wf || (wf = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : ge()), x_ = Object.prototype.hasOwnProperty;
function Wn(r, e) {
  return x_.call(r, e);
}
function Be(r, e) {
  const s = r[e];
  return Wn(r, e) ? s : void 0;
}
function Xd(r) {
  return Wn(Object.prototype, r);
}
const Re = Array.isArray, xe = (r) => typeof r == "function", Dt = (r) => typeof r == "string", Te = (r) => typeof r == "boolean", se = (r) => r !== null && typeof r == "object", C_ = (r) => se(r) && xe(r.then) && xe(r.catch), Gd = Object.prototype.toString, Ol = (r) => Gd.call(r), Ne = (r) => Ol(r) === "[object Object]", Jd = (r) => r == null ? "" : Re(r) || Ne(r) && r.toString === Gd ? JSON.stringify(r, null, 2) : String(r);
function Nl(r, e = "") {
  return r.reduce((s, u, c) => c === 0 ? s + u : s + e + u, "");
}
function M_(r, e) {
  typeof console < "u" && (console.warn("[intlify] " + r), e && console.warn(e.stack));
}
function As(r) {
  return r.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function A_(r) {
  return r.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Qd = /^javascript:/i, T_ = /^data:/i, R_ = /^(?:href|xlink:href|src|data|action|formaction)$/i, O_ = /^use$/i, N_ = /^(?:href|xlink:href)$/i, Zd = /&#(?:x([0-9a-f]+)|(\d+));?/gi, L_ = /&(?:Tab|NewLine);/g, P_ = /&colon;?/gi, I_ = /[\u0000-\u0020\u007f-\u009f]/g, D_ = /^on\w/i, F_ = /^srcdoc$/i, $_ = /^(?:base|animate|set|script|plaintext)$/i, z_ = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, Ba = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, ja = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, Zo = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function th(r, e, s) {
  const u = e || s;
  if (!u)
    return r;
  const c = Number.parseInt(u, e ? 16 : 10);
  return c <= 127 ? String.fromCharCode(c) : r;
}
function eh(r) {
  return r.replace(Zd, th).replace(L_, "").replace(P_, ":").replace(I_, "");
}
function U_(r) {
  return Qd.test(eh(r));
}
function B_(r) {
  const e = /url\s*\(/gi;
  let s = "", u = 0, c;
  for (; (c = e.exec(r)) !== null; ) {
    const p = c.index, b = e.lastIndex - 1;
    let _ = b + 1, v = 1, E = null;
    for (; _ < r.length; _++) {
      const A = r[_];
      if (E) {
        A === E && (E = null);
        continue;
      }
      if (A === '"' || A === "'")
        E = A;
      else if (A === "(")
        v++;
      else if (A === ")" && (v--, v === 0))
        break;
    }
    if (v !== 0)
      break;
    const M = r.slice(b + 1, _).trim(), O = M.startsWith('"') && M.endsWith('"') || M.startsWith("'") && M.endsWith("'") ? M.slice(1, -1).trim() : M;
    s += r.slice(u, p), s += U_(O) ? "url(about:blank)" : r.slice(p, _ + 1), u = _ + 1;
  }
  return s + r.slice(u);
}
function nh(r, e, s = "") {
  if (R_.test(r)) {
    const c = eh(e);
    if (Qd.test(c) || T_.test(c) && N_.test(r) && O_.test(s))
      return "about:blank";
  }
  const u = r.toLowerCase() === "style" ? B_(e) : e;
  return A_(u);
}
function zr(r) {
  return r.replace(/</g, "&lt;");
}
function j_(r, e, s, u, c) {
  let p = e;
  if (D_.test(e) ? (c.eventHandler = !0, p = `&#111;n${e.slice(2)}`) : F_.test(e) && (c.srcdoc = !0, p = `&#115;${e.slice(1)}`), s === void 0)
    return p;
  const b = u || "";
  return `${p}=${b}${nh(e, s, r)}${b}`;
}
const er = 0, Ef = 1, Sf = 2, q_ = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, H_ = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, V_ = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, W_ = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, Y_ = /^(?:foreignobject|desc|title)$/, K_ = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, rh = /^(?:mi|mo|mn|ms|mtext)$/, X_ = /^(?:text\/html|application\/xhtml\+xml)$/i;
function sl(r) {
  return r.replace(/[A-Z]+/g, (e) => e.toLowerCase());
}
function G_(r, e) {
  return !!r && r.namespace !== er && (!r.integration || rh.test(r.name) && (e === "mglyph" || e === "malignmark")) && !(r.name === "annotation-xml" && e === "svg");
}
function J_(r, e) {
  return H_.test(r) || r === "font" && (e.has("color") || e.has("face") || e.has("size"));
}
function Ll(r, e, s) {
  let u = "";
  for (let c = r.length - 1; c >= e; c--) {
    const p = r[c];
    p.namespace === er && p.name === "form" ? s[p.part] = zr(s[p.part]) : u += `</${p.name}>`;
  }
  return r.length = e, u;
}
function ih(r, e) {
  let s = r.length;
  for (; s > 0 && r[s - 1].namespace !== er && !r[s - 1].integration; )
    s--;
  return Ll(r, s, e);
}
function Q_(r, e, s, u, c, p) {
  const b = e.length + 1;
  let _ = "";
  const v = r[r.length - 1];
  if (G_(v, s)) {
    if (!J_(s, u)) {
      const E = v.namespace === Sf && s === "annotation-xml" ? nh("encoding", u.get("encoding") || "").replace(Zd, th) : "";
      if (E.includes("&")) {
        p.encoding = !0;
        return;
      }
      return c || r.push({
        name: s,
        namespace: v.namespace,
        integration: v.namespace === Ef ? Y_.test(s) : rh.test(s) || X_.test(E),
        part: b
      }), _;
    }
    _ = ih(r, e);
  }
  if (V_.test(s))
    for (let E = r.length - 1; E >= 0; E--) {
      const M = r[E];
      if (M.namespace === er ? W_.test(M.name) : M.integration)
        break;
      if (M.namespace === er && M.name === "p") {
        _ += Ll(r, E, e);
        break;
      }
    }
  if (!K_.test(s))
    return s === "svg" || s === "math" ? c || r.push({
      name: s,
      namespace: s === "svg" ? Ef : Sf,
      integration: !1,
      part: b
    }) : q_.test(s) || r.push({ name: s, namespace: er, integration: !1, part: b }), _;
}
function Z_(r, e, s) {
  let u = "";
  (s === "p" || s === "br") && (u = ih(r, e));
  let c = r.length - 1;
  for (; c >= 0 && r[c].namespace !== er && r[c].name !== s; )
    c--;
  if (!(c >= 0 && r[c].namespace !== er)) for (; c >= 0 && !(r[c].namespace === er && r[c].name === s); )
    c--;
  return c < 0 ? s === "br" || s === "p" ? u : void 0 : (u += Ll(r, c + 1, e), r.length = c, u);
}
function oh(r, e, s) {
  Ba.lastIndex = e;
  const u = Ba.exec(r);
  if (!u)
    return;
  const [, c, p] = u;
  let b = u[0];
  const _ = /* @__PURE__ */ new Map();
  let v;
  for (ja.lastIndex = Ba.lastIndex; v = ja.exec(r); ) {
    const [E, M, O, A, J, it, B, nt] = v;
    if (O) {
      const N = ja.lastIndex;
      return [
        c ? r.slice(e, N) : b + E,
        p,
        N,
        !c && M.endsWith("/"),
        _
      ];
    }
    if (J && !B)
      break;
    if (!c) {
      const N = J ? it : nt, I = sl(A);
      _.has(I) || _.set(I, N || ""), b += M + j_(p, A, N, J, s);
    }
  }
  return [b, p, -1, !1, _];
}
function ty(r, e, s) {
  for (let u = r.indexOf("</", e); u !== -1; u = r.indexOf("</", u + 2)) {
    const c = oh(r, u, {});
    if (c && c[1].toLowerCase() === s.toLowerCase())
      return c[2] === -1 ? -1 : u;
  }
  return -1;
}
function ey(r) {
  const e = {}, s = [], u = [];
  let c = 0, p;
  for (; (p = r.indexOf("<", c)) !== -1; ) {
    s.push(r.slice(c, p)), c = p + 1;
    const b = oh(r, p, e);
    if (b) {
      const [_, v, E, M, O] = b;
      if (E === -1) {
        e.unclosed = !0, s.push(zr(r.slice(p))), c = r.length;
        break;
      }
      if (c = E, _[1] === "/") {
        const A = Z_(u, s, sl(v));
        A === void 0 ? e.closed = !0 : (A && (e.closed = !0), s.push(A + _));
      } else if ($_.test(v))
        e.element = !0, s.push(zr(_));
      else {
        let A = "", J = _, it = M;
        if (z_.test(v)) {
          const nt = ty(r, E, v);
          if (nt === -1) {
            e.unclosed = !0, s.push(zr(_));
            continue;
          }
          A = zr(r.slice(E, nt)), c = nt, M && (e.selfClosing = !0, J = _.replace(/\/+>$/, ">"), it = !1);
        }
        const B = Q_(u, s, sl(v), O, it, e);
        B === void 0 ? (e.closed = !0, s.push(zr(_) + A)) : s.push(B, J + A);
      }
      continue;
    }
    if (Zo.lastIndex = p, Zo.test(r)) {
      s.push(r.slice(p, Zo.lastIndex)), c = Zo.lastIndex;
      continue;
    }
    r.startsWith("<!--", p) && (e.unclosed = !0), s.push("&lt;");
  }
  s.push(r.slice(c));
  for (let b = u.length - 1; b >= 0; b--) {
    const _ = u[b];
    e.closed = !0, _.namespace === er && _.name === "form" ? s[_.part] = zr(s[_.part]) : s.push(`</${_.name}>`);
  }
  return s.join("");
}
const kf = (r) => !se(r) || Re(r);
function us(r, e) {
  if (kf(r) || kf(e) || e === Object.prototype)
    throw new Error("Invalid value");
  const s = [{ src: r, des: e }];
  for (; s.length; ) {
    const { src: u, des: c } = s.pop();
    Object.keys(u).forEach((p) => {
      if (p === "__proto__")
        return;
      const b = u[p];
      if (Re(b)) {
        const _ = [];
        _.length = b.length, c[p] = _, s.push({ src: b, des: _ });
      } else se(b) ? ((!se(c[p]) || Re(c[p])) && (c[p] = ge()), s.push({ src: b, des: c[p] })) : c[p] = b;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function ny(r, e, s) {
  return { line: r, column: e, offset: s };
}
function al(r, e, s) {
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
}, ry = 17;
function Ts(r, e, s = {}) {
  const { domain: u, messages: c, args: p } = s, b = r, _ = new SyntaxError(String(b));
  return _.code = r, e && (_.location = e), _.domain = u, _;
}
function iy(r) {
  throw r;
}
const sr = " ", oy = "\r", gn = `
`, sy = "\u2028", ay = "\u2029";
function ly(r) {
  const e = r;
  let s = 0, u = 1, c = 1, p = 0;
  const b = ($) => e[$] === oy && e[$ + 1] === gn, _ = ($) => e[$] === gn, v = ($) => e[$] === ay, E = ($) => e[$] === sy, M = ($) => b($) || _($) || v($) || E($), O = () => s, A = () => u, J = () => c, it = () => p, B = ($) => b($) || v($) || E($) ? gn : e[$], nt = () => B(s), N = () => B(s + p);
  function I() {
    return p = 0, M(s) && (u++, c = 0), b(s) && s++, s++, c++, e[s];
  }
  function tt() {
    return b(s + p) && p++, p++, e[s + p];
  }
  function G() {
    s = 0, u = 1, c = 1, p = 0;
  }
  function ot($ = 0) {
    p = $;
  }
  function rt() {
    const $ = s + p;
    for (; $ !== s; )
      I();
    p = 0;
  }
  return {
    index: O,
    line: A,
    column: J,
    peekOffset: it,
    charAt: B,
    currentChar: nt,
    currentPeek: N,
    next: I,
    peek: tt,
    reset: G,
    resetPeek: ot,
    skipToPeek: rt
  };
}
const ar = void 0, xf = "	", Cf = "'", uy = "tokenizer";
function cy(r, e = {}) {
  const s = e.location !== !1, u = ly(r), c = () => u.index(), p = () => ny(u.line(), u.column(), u.index()), b = p(), _ = c(), v = {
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
  }, E = () => v, { onError: M } = e;
  function O(D, F, pt, ...St) {
    const Zt = E();
    if (F.column += pt, F.offset += pt, M) {
      const te = s ? al(Zt.startLoc, F) : null, Je = Ts(D, te, {
        domain: uy,
        args: St
      });
      M(Je);
    }
  }
  function A(D, F, pt) {
    D.endLoc = p(), D.currentType = F;
    const St = { type: F };
    return s && (St.loc = al(D.startLoc, D.endLoc)), pt != null && (St.value = pt), St;
  }
  const J = (D) => A(
    D,
    13
    /* TokenTypes.EOF */
  );
  function it(D, F) {
    return D.currentChar() === F ? (D.next(), F) : (O(me.EXPECTED_TOKEN, p(), 0, F), "");
  }
  function B(D) {
    let F = "";
    for (; D.currentPeek() === sr || D.currentPeek() === gn; )
      F += D.currentPeek(), D.peek();
    return F;
  }
  function nt(D) {
    const F = B(D);
    return D.skipToPeek(), F;
  }
  function N(D) {
    if (D === ar)
      return !1;
    const F = D.charCodeAt(0);
    return F >= 97 && F <= 122 || // a-z
    F >= 65 && F <= 90 || // A-Z
    F === 95;
  }
  function I(D) {
    if (D === ar)
      return !1;
    const F = D.charCodeAt(0);
    return F >= 48 && F <= 57;
  }
  function tt(D, F) {
    const { currentType: pt } = F;
    if (pt !== 2)
      return !1;
    B(D);
    const St = N(D.currentPeek());
    return D.resetPeek(), St;
  }
  function G(D, F) {
    const { currentType: pt } = F;
    if (pt !== 2)
      return !1;
    B(D);
    const St = D.currentPeek() === "-" ? D.peek() : D.currentPeek(), Zt = I(St);
    return D.resetPeek(), Zt;
  }
  function ot(D, F) {
    const { currentType: pt } = F;
    if (pt !== 2)
      return !1;
    B(D);
    const St = D.currentPeek() === Cf;
    return D.resetPeek(), St;
  }
  function rt(D, F) {
    const { currentType: pt } = F;
    if (pt !== 7)
      return !1;
    B(D);
    const St = D.currentPeek() === ".";
    return D.resetPeek(), St;
  }
  function $(D, F) {
    const { currentType: pt } = F;
    if (pt !== 8)
      return !1;
    B(D);
    const St = N(D.currentPeek());
    return D.resetPeek(), St;
  }
  function Q(D, F) {
    const { currentType: pt } = F;
    if (!(pt === 7 || pt === 11))
      return !1;
    B(D);
    const St = D.currentPeek() === ":";
    return D.resetPeek(), St;
  }
  function dt(D, F) {
    const { currentType: pt } = F;
    if (pt !== 9)
      return !1;
    const Zt = (() => {
      for (; D.currentPeek() === gn; )
        D.peek();
      const te = D.currentPeek();
      return te === "{" ? N(D.peek()) : te === "@" || te === "|" || te === ":" || te === "." || te === sr || !te ? !1 : Lt(D, !1);
    })();
    return D.resetPeek(), Zt;
  }
  function ut(D) {
    B(D);
    const F = D.currentPeek() === "|";
    return D.resetPeek(), F;
  }
  function Lt(D, F = !0) {
    let pt = !1, St = D.currentPeek();
    for (; St === sr || St === gn; )
      pt = !0, D.peek(), St = D.currentPeek();
    let Zt = !0;
    return St === "{" || St === "@" || !St ? Zt = pt : St === "|" && (Zt = !pt), F && D.resetPeek(), Zt;
  }
  function at(D, F) {
    const pt = D.currentChar();
    return pt === ar ? ar : F(pt) ? (D.next(), pt) : null;
  }
  function At(D) {
    const F = D.charCodeAt(0);
    return F >= 97 && F <= 122 || // a-z
    F >= 65 && F <= 90 || // A-Z
    F >= 48 && F <= 57 || // 0-9
    F === 95 || // _
    F === 36;
  }
  function Mt(D) {
    return at(D, At);
  }
  function Pt(D) {
    const F = D.charCodeAt(0);
    return F >= 97 && F <= 122 || // a-z
    F >= 65 && F <= 90 || // A-Z
    F >= 48 && F <= 57 || // 0-9
    F === 95 || // _
    F === 36 || // $
    F === 45;
  }
  function It(D) {
    return at(D, Pt);
  }
  function Qt(D) {
    const F = D.charCodeAt(0);
    return F >= 48 && F <= 57;
  }
  function ve(D) {
    return at(D, Qt);
  }
  function Se(D) {
    const F = D.charCodeAt(0);
    return F >= 48 && F <= 57 || // 0-9
    F >= 65 && F <= 70 || // A-F
    F >= 97 && F <= 102;
  }
  function Ht(D) {
    return at(D, Se);
  }
  function re(D) {
    let F = "", pt = "";
    for (; F = ve(D); )
      pt += F;
    return pt;
  }
  function Xt(D) {
    let F = "";
    for (; ; ) {
      const pt = D.currentChar();
      if (pt === "\\") {
        const St = D.peek();
        St === "{" || St === "}" || St === "@" || St === "|" || St === "\\" ? (F += pt + St, D.next(), D.next()) : (D.resetPeek(), F += pt, D.next());
      } else {
        if (pt === "{" || pt === "}" || pt === "@" || pt === "|" || !pt)
          break;
        if (pt === sr || pt === gn)
          if (Lt(D)) {
            let St = pt;
            do
              F += St, D.next(), St = D.currentChar();
            while (St === sr || St === gn);
          } else {
            if (ut(D))
              break;
            F += pt, D.next();
          }
        else
          F += pt, D.next();
      }
    }
    return F;
  }
  function be(D) {
    nt(D);
    let F = "", pt = "";
    for (; F = It(D); )
      pt += F;
    const St = D.currentChar();
    if (St && St !== "}" && St !== ar && St !== sr && St !== gn && St !== "　") {
      const Zt = Ge(D);
      return O(me.INVALID_TOKEN_IN_PLACEHOLDER, p(), 0, pt + Zt), pt + Zt;
    }
    return D.currentChar() === ar && O(me.UNTERMINATED_CLOSING_BRACE, p(), 0), pt;
  }
  function jt(D) {
    nt(D);
    let F = "";
    return D.currentChar() === "-" ? (D.next(), F += `-${re(D)}`) : F += re(D), D.currentChar() === ar && O(me.UNTERMINATED_CLOSING_BRACE, p(), 0), F;
  }
  function Wt(D) {
    return D !== Cf && D !== gn;
  }
  function ae(D) {
    nt(D), it(D, "'");
    let F = "", pt = "";
    for (; F = at(D, Wt); )
      F === "\\" ? pt += Kt(D) : pt += F;
    const St = D.currentChar();
    return St === gn || St === ar ? (O(me.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, p(), 0), St === gn && (D.next(), it(D, "'")), pt) : (it(D, "'"), pt);
  }
  function Kt(D) {
    const F = D.currentChar();
    switch (F) {
      case "\\":
      case "'":
        return D.next(), `\\${F}`;
      case "u":
        return Jt(D, F, 4);
      case "U":
        return Jt(D, F, 6);
      default:
        return O(me.UNKNOWN_ESCAPE_SEQUENCE, p(), 0, F), "";
    }
  }
  function Jt(D, F, pt) {
    it(D, F);
    let St = "";
    for (let Zt = 0; Zt < pt; Zt++) {
      const te = Ht(D);
      if (!te) {
        O(me.INVALID_UNICODE_ESCAPE_SEQUENCE, p(), 0, `\\${F}${St}${D.currentChar()}`);
        break;
      }
      St += te;
    }
    return `\\${F}${St}`;
  }
  function Vt(D) {
    return D !== "{" && D !== "}" && D !== sr && D !== gn;
  }
  function Ge(D) {
    nt(D);
    let F = "", pt = "";
    for (; F = at(D, Vt); )
      pt += F;
    return pt;
  }
  function $e(D) {
    let F = "", pt = "";
    for (; F = Mt(D); )
      pt += F;
    return pt;
  }
  function $t(D) {
    return !(D === "{" || D === "@" || D === "|" || D === "(" || D === ")" || D === sr || D === xf || D === gn);
  }
  function we(D) {
    for (; D.currentChar() === xf; )
      D.next();
    let F = "", pt;
    for (; (pt = D.currentChar()) && $t(pt); )
      F += pt, D.next();
    return F;
  }
  function ie(D) {
    nt(D);
    const F = it(
      D,
      "|"
      /* TokenChars.Pipe */
    );
    return nt(D), F;
  }
  function nn(D, F) {
    let pt = null;
    switch (D.currentChar()) {
      case "{":
        return F.braceNest >= 1 && O(me.NOT_ALLOW_NEST_PLACEHOLDER, p(), 0), D.next(), pt = A(
          F,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), nt(D), F.braceNest++, pt;
      case "}":
        return F.braceNest > 0 && F.currentType === 2 && O(me.EMPTY_PLACEHOLDER, p(), 0), D.next(), pt = A(
          F,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), F.braceNest--, F.braceNest > 0 && nt(D), F.inLinked && F.braceNest === 0 && (F.inLinked = !1), pt;
      case "@":
        return F.braceNest > 0 && O(me.UNTERMINATED_CLOSING_BRACE, p(), 0), pt = Pe(D, F) || J(F), F.braceNest = 0, pt;
      default: {
        let Zt = !0, te = !0, Je = !0;
        if (ut(D))
          return F.braceNest > 0 && O(me.UNTERMINATED_CLOSING_BRACE, p(), 0), pt = A(F, 1, ie(D)), F.braceNest = 0, F.inLinked = !1, pt;
        if (F.braceNest > 0 && (F.currentType === 4 || F.currentType === 5 || F.currentType === 6))
          return O(me.UNTERMINATED_CLOSING_BRACE, p(), 0), F.braceNest = 0, Ce(D, F);
        if (Zt = tt(D, F))
          return pt = A(F, 4, be(D)), nt(D), pt;
        if (te = G(D, F))
          return pt = A(F, 5, jt(D)), nt(D), pt;
        if (Je = ot(D, F))
          return pt = A(F, 6, ae(D)), nt(D), pt;
        if (!Zt && !te && !Je)
          return pt = A(F, 12, Ge(D)), O(me.INVALID_TOKEN_IN_PLACEHOLDER, p(), 0, pt.value), nt(D), pt;
        break;
      }
    }
    return pt;
  }
  function Pe(D, F) {
    const { currentType: pt } = F;
    let St = null;
    const Zt = D.currentChar();
    switch ((pt === 7 || pt === 8 || pt === 11 || pt === 9) && (Zt === gn || Zt === sr) && O(me.INVALID_LINKED_FORMAT, p(), 0), Zt) {
      case "@":
        return D.next(), St = A(
          F,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), F.inLinked = !0, St;
      case ".":
        return nt(D), D.next(), A(
          F,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return nt(D), D.next(), A(
          F,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return ut(D) ? (St = A(F, 1, ie(D)), F.braceNest = 0, F.inLinked = !1, St) : rt(D, F) || Q(D, F) ? (nt(D), Pe(D, F)) : $(D, F) ? (nt(D), A(F, 11, $e(D))) : dt(D, F) ? (nt(D), Zt === "{" ? nn(D, F) || St : A(F, 10, we(D))) : (pt === 7 && O(me.INVALID_LINKED_FORMAT, p(), 0), F.braceNest = 0, F.inLinked = !1, Ce(D, F));
    }
  }
  function Ce(D, F) {
    let pt = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (F.braceNest > 0)
      return nn(D, F) || J(F);
    if (F.inLinked)
      return Pe(D, F) || J(F);
    switch (D.currentChar()) {
      case "{":
        return nn(D, F) || J(F);
      case "}":
        return O(me.UNBALANCED_CLOSING_BRACE, p(), 0), D.next(), A(
          F,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Pe(D, F) || J(F);
      default: {
        if (ut(D))
          return pt = A(F, 1, ie(D)), F.braceNest = 0, F.inLinked = !1, pt;
        if (Lt(D))
          return A(F, 0, Xt(D));
        break;
      }
    }
    return pt;
  }
  function Bt() {
    const { currentType: D, offset: F, startLoc: pt, endLoc: St } = v;
    return v.lastType = D, v.lastOffset = F, v.lastStartLoc = pt, v.lastEndLoc = St, v.offset = c(), v.startLoc = p(), u.currentChar() === ar ? A(
      v,
      13
      /* TokenTypes.EOF */
    ) : Ce(u, v);
  }
  return {
    nextToken: Bt,
    currentOffset: c,
    currentPosition: p,
    context: E
  };
}
const fy = "parser", dy = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, hy = /\\([\\@{}|])/g;
function py(r, e) {
  return e;
}
function my(r, e, s) {
  switch (r) {
    case "\\\\":
      return "\\";
    // eslint-disable-next-line no-useless-escape
    case "\\'":
      return "'";
    default: {
      const u = parseInt(e || s, 16);
      return u <= 55295 || u >= 57344 ? String.fromCodePoint(u) : "�";
    }
  }
}
function gy(r = {}) {
  const e = r.location !== !1, { onError: s } = r;
  function u(N, I, tt, G, ...ot) {
    const rt = N.currentPosition();
    if (rt.offset += G, rt.column += G, s) {
      const $ = e ? al(tt, rt) : null, Q = Ts(I, $, {
        domain: fy,
        args: ot
      });
      s(Q);
    }
  }
  function c(N, I, tt) {
    const G = { type: N };
    return e && (G.start = I, G.end = I, G.loc = { start: tt, end: tt }), G;
  }
  function p(N, I, tt, G) {
    e && (N.end = I, N.loc && (N.loc.end = tt));
  }
  function b(N, I) {
    const tt = N.context(), G = c(3, tt.offset, tt.startLoc);
    return G.value = I.replace(hy, py), p(G, N.currentOffset(), N.currentPosition()), G;
  }
  function _(N, I) {
    const tt = N.context(), { lastOffset: G, lastStartLoc: ot } = tt, rt = c(5, G, ot);
    return rt.index = parseInt(I, 10), N.nextToken(), p(rt, N.currentOffset(), N.currentPosition()), rt;
  }
  function v(N, I) {
    const tt = N.context(), { lastOffset: G, lastStartLoc: ot } = tt, rt = c(4, G, ot);
    return rt.key = I, N.nextToken(), p(rt, N.currentOffset(), N.currentPosition()), rt;
  }
  function E(N, I) {
    const tt = N.context(), { lastOffset: G, lastStartLoc: ot } = tt, rt = c(9, G, ot);
    return rt.value = I.replace(dy, my), N.nextToken(), p(rt, N.currentOffset(), N.currentPosition()), rt;
  }
  function M(N) {
    const I = N.nextToken(), tt = N.context(), { lastOffset: G, lastStartLoc: ot } = tt, rt = c(8, G, ot);
    return I.type !== 11 ? (u(N, me.UNEXPECTED_EMPTY_LINKED_MODIFIER, tt.lastStartLoc, 0), rt.value = "", p(rt, G, ot), {
      nextConsumeToken: I,
      node: rt
    }) : (I.value == null && u(N, me.UNEXPECTED_LEXICAL_ANALYSIS, tt.lastStartLoc, 0, Zn(I)), rt.value = I.value || "", p(rt, N.currentOffset(), N.currentPosition()), {
      node: rt
    });
  }
  function O(N, I) {
    const tt = N.context(), G = c(7, tt.offset, tt.startLoc);
    return G.value = I, p(G, N.currentOffset(), N.currentPosition()), G;
  }
  function A(N) {
    const I = N.context(), tt = c(6, I.offset, I.startLoc);
    let G = N.nextToken();
    if (G.type === 8) {
      const ot = M(N);
      tt.modifier = ot.node, G = ot.nextConsumeToken || N.nextToken();
    }
    switch (G.type !== 9 && u(N, me.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, Zn(G)), G = N.nextToken(), G.type === 2 && (G = N.nextToken()), G.type) {
      case 10:
        G.value == null && u(N, me.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, Zn(G)), tt.key = O(N, G.value || "");
        break;
      case 4:
        G.value == null && u(N, me.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, Zn(G)), tt.key = v(N, G.value || "");
        break;
      case 5:
        G.value == null && u(N, me.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, Zn(G)), tt.key = _(N, G.value || "");
        break;
      case 6:
        G.value == null && u(N, me.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, Zn(G)), tt.key = E(N, G.value || "");
        break;
      default: {
        u(N, me.UNEXPECTED_EMPTY_LINKED_KEY, I.lastStartLoc, 0);
        const ot = N.context(), rt = c(7, ot.offset, ot.startLoc);
        return rt.value = "", p(rt, ot.offset, ot.startLoc), tt.key = rt, p(tt, ot.offset, ot.startLoc), {
          nextConsumeToken: G,
          node: tt
        };
      }
    }
    return p(tt, N.currentOffset(), N.currentPosition()), {
      node: tt
    };
  }
  function J(N) {
    const I = N.context(), tt = I.currentType === 1 ? N.currentOffset() : I.offset, G = I.currentType === 1 ? I.endLoc : I.startLoc, ot = c(2, tt, G);
    ot.items = [];
    let rt = null;
    do {
      const dt = rt || N.nextToken();
      switch (rt = null, dt.type) {
        case 0:
          dt.value == null && u(N, me.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, Zn(dt)), ot.items.push(b(N, dt.value || ""));
          break;
        case 5:
          dt.value == null && u(N, me.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, Zn(dt)), ot.items.push(_(N, dt.value || ""));
          break;
        case 4:
          dt.value == null && u(N, me.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, Zn(dt)), ot.items.push(v(N, dt.value || ""));
          break;
        case 6:
          dt.value == null && u(N, me.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, Zn(dt)), ot.items.push(E(N, dt.value || ""));
          break;
        case 7: {
          const ut = A(N);
          ot.items.push(ut.node), rt = ut.nextConsumeToken || null;
          break;
        }
      }
    } while (I.currentType !== 13 && I.currentType !== 1);
    const $ = I.currentType === 1 ? I.lastOffset : N.currentOffset(), Q = I.currentType === 1 ? I.lastEndLoc : N.currentPosition();
    return p(ot, $, Q), ot;
  }
  function it(N, I, tt, G) {
    const ot = N.context();
    let rt = G.items.length === 0;
    const $ = c(1, I, tt);
    $.cases = [], $.cases.push(G);
    do {
      const Q = J(N);
      rt || (rt = Q.items.length === 0), $.cases.push(Q);
    } while (ot.currentType !== 13);
    return rt && u(N, me.MUST_HAVE_MESSAGES_IN_PLURAL, tt, 0), p($, N.currentOffset(), N.currentPosition()), $;
  }
  function B(N) {
    const I = N.context(), { offset: tt, startLoc: G } = I, ot = J(N);
    return I.currentType === 13 ? ot : it(N, tt, G, ot);
  }
  function nt(N) {
    const I = cy(N, He({}, r)), tt = I.context(), G = c(0, tt.offset, tt.startLoc);
    return e && G.loc && (G.loc.source = N), G.body = B(I), r.onCacheKey && (G.cacheKey = r.onCacheKey(N)), tt.currentType !== 13 && u(I, me.UNEXPECTED_LEXICAL_ANALYSIS, tt.lastStartLoc, 0, N[tt.offset] || ""), p(G, I.currentOffset(), I.currentPosition()), G;
  }
  return { parse: nt };
}
function Zn(r) {
  if (r.type === 13)
    return "EOF";
  const e = (r.value || "").replace(/\r?\n/gu, "\\n");
  return e.length > 10 ? e.slice(0, 9) + "…" : e;
}
function by(r, e = {}) {
  const s = {
    ast: r,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => s, helper: (p) => (s.helpers.add(p), p) };
}
function Mf(r, e) {
  for (let s = 0; s < r.length; s++)
    Pl(r[s], e);
}
function Pl(r, e) {
  switch (r.type) {
    case 1:
      Mf(r.cases, e), e.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      Mf(r.items, e);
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
function _y(r, e = {}) {
  const s = by(r);
  s.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), r.body && Pl(r.body, s);
  const u = s.context();
  r.helpers = Array.from(u.helpers);
}
function yy(r) {
  const e = r.body;
  return e.type === 2 ? Af(e) : e.cases.forEach((s) => Af(s)), r;
}
function Af(r) {
  if (r.items.length === 1) {
    const e = r.items[0];
    (e.type === 3 || e.type === 9) && (r.static = e.value, delete e.value);
  } else {
    const e = [];
    for (let s = 0; s < r.items.length; s++) {
      const u = r.items[s];
      if (!(u.type === 3 || u.type === 9) || u.value == null)
        break;
      e.push(u.value);
    }
    if (e.length === r.items.length) {
      r.static = Nl(e);
      for (let s = 0; s < r.items.length; s++) {
        const u = r.items[s];
        (u.type === 3 || u.type === 9) && delete u.value;
      }
    }
  }
}
function mi(r) {
  switch (r.t = r.type, r.type) {
    case 0: {
      const e = r;
      mi(e.body), e.b = e.body, delete e.body;
      break;
    }
    case 1: {
      const e = r, s = e.cases;
      for (let u = 0; u < s.length; u++)
        mi(s[u]);
      e.c = s, delete e.cases;
      break;
    }
    case 2: {
      const e = r, s = e.items;
      for (let u = 0; u < s.length; u++)
        mi(s[u]);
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
      mi(e.key), e.k = e.key, delete e.key, e.modifier && (mi(e.modifier), e.m = e.modifier, delete e.modifier);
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
function vy(r, e) {
  const { filename: s, breakLineCode: u, needIndent: c } = e, p = e.location !== !1, b = {
    filename: s,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: u,
    needIndent: c,
    indentLevel: 0
  };
  p && r.loc && (b.source = r.loc.source);
  const _ = () => b;
  function v(B, nt) {
    b.code += B;
  }
  function E(B, nt = !0) {
    const N = nt ? u : "";
    v(c ? N + "  ".repeat(B) : N);
  }
  function M(B = !0) {
    const nt = ++b.indentLevel;
    B && E(nt);
  }
  function O(B = !0) {
    const nt = --b.indentLevel;
    B && E(nt);
  }
  function A() {
    E(b.indentLevel);
  }
  return {
    context: _,
    push: v,
    indent: M,
    deindent: O,
    newline: A,
    helper: (B) => `_${B}`,
    needIndent: () => b.needIndent
  };
}
function wy(r, e) {
  const { helper: s } = r;
  r.push(`${s(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), _i(r, e.key), e.modifier ? (r.push(", "), _i(r, e.modifier), r.push(", _type")) : r.push(", undefined, _type"), r.push(")");
}
function Ey(r, e) {
  const { helper: s, needIndent: u } = r;
  r.push(`${s(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), r.indent(u());
  const c = e.items.length;
  for (let p = 0; p < c && (_i(r, e.items[p]), p !== c - 1); p++)
    r.push(", ");
  r.deindent(u()), r.push("])");
}
function Sy(r, e) {
  const { helper: s, needIndent: u } = r;
  if (e.cases.length > 1) {
    r.push(`${s(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), r.indent(u());
    const c = e.cases.length;
    for (let p = 0; p < c && (_i(r, e.cases[p]), p !== c - 1); p++)
      r.push(", ");
    r.deindent(u()), r.push("])");
  }
}
function ky(r, e) {
  e.body ? _i(r, e.body) : r.push("null");
}
function _i(r, e) {
  const { helper: s } = r;
  switch (e.type) {
    case 0:
      ky(r, e);
      break;
    case 1:
      Sy(r, e);
      break;
    case 2:
      Ey(r, e);
      break;
    case 6:
      wy(r, e);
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
const xy = (r, e = {}) => {
  const s = Dt(e.mode) ? e.mode : "normal", u = Dt(e.filename) ? e.filename : "message.intl";
  e.sourceMap;
  const c = e.breakLineCode != null ? e.breakLineCode : s === "arrow" ? ";" : `
`, p = e.needIndent ? e.needIndent : s !== "arrow", b = r.helpers || [], _ = vy(r, {
    filename: u,
    breakLineCode: c,
    needIndent: p
  });
  _.push(s === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), _.indent(p), b.length > 0 && (_.push(`const { ${Nl(b.map((M) => `${M}: _${M}`), ", ")} } = ctx`), _.newline()), _.push("return "), _i(_, r), _.deindent(p), _.push("}"), delete r.helpers;
  const { code: v, map: E } = _.context();
  return {
    ast: r,
    code: v,
    map: E ? E.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function Cy(r, e = {}) {
  const s = He({}, e), u = !!s.jit, c = !!s.minify, p = s.optimize == null ? !0 : s.optimize, _ = gy(s).parse(r);
  return u ? (p && yy(_), c && mi(_), { ast: _, code: "" }) : (_y(_, s), xy(_, s));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function My() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Ms().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function Yr(r) {
  return se(r) && Rs(r) === 0 && (Wn(r, "b") || Wn(r, "body"));
}
const sh = ["b", "body"];
function ah(r) {
  return vr(r, sh);
}
const lh = ["c", "cases"];
function Ay(r) {
  return vr(r, lh, []);
}
const uh = ["s", "static"];
function ch(r) {
  return vr(r, uh);
}
const fh = ["i", "items"];
function Ty(r) {
  return vr(r, fh, []);
}
const dh = ["t", "type"];
function Rs(r) {
  return vr(r, dh);
}
const hh = ["v", "value"];
function ts(r, e) {
  const s = vr(r, hh);
  if (s != null)
    return s;
  throw Hi(e);
}
const ph = ["m", "modifier"];
function Ry(r) {
  return vr(r, ph);
}
const mh = ["k", "key"];
function Oy(r) {
  const e = vr(r, mh);
  if (e)
    return e;
  throw Hi(
    6
    /* NodeTypes.Linked */
  );
}
function vr(r, e, s) {
  for (let u = 0; u < e.length; u++) {
    const c = e[u];
    if (Wn(r, c) && r[c] != null)
      return r[c];
  }
  return s;
}
const gh = [
  ...sh,
  ...lh,
  ...uh,
  ...fh,
  ...mh,
  ...ph,
  ...hh,
  ...dh,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function Hi(r) {
  return new Error(`unhandled node type: ${r}`);
}
function qa(r) {
  return (s) => Ny(s, r);
}
function Ny(r, e) {
  const s = ah(e);
  if (s == null)
    throw Hi(
      0
      /* NodeTypes.Resource */
    );
  if (Rs(s) === 1) {
    const p = Ay(s);
    return r.plural(p.reduce((b, _) => [
      ...b,
      Tf(r, _)
    ], []));
  } else
    return Tf(r, s);
}
function Tf(r, e) {
  const s = ch(e);
  if (s != null)
    return r.type === "text" ? s : r.normalize([s]);
  {
    const u = Ty(e).reduce((c, p) => [...c, ll(r, p)], []);
    return r.normalize(u);
  }
}
function ll(r, e) {
  const s = Rs(e);
  switch (s) {
    case 3:
      return ts(e, s);
    case 9:
      return ts(e, s);
    case 4: {
      const u = e;
      if (Wn(u, "k") && u.k)
        return r.interpolate(r.named(u.k));
      if (Wn(u, "key") && u.key)
        return r.interpolate(r.named(u.key));
      throw Hi(s);
    }
    case 5: {
      const u = e;
      if (Wn(u, "i") && qe(u.i))
        return r.interpolate(r.list(u.i));
      if (Wn(u, "index") && qe(u.index))
        return r.interpolate(r.list(u.index));
      throw Hi(s);
    }
    case 6: {
      const u = e, c = Ry(u), p = Oy(u);
      return r.linked(ll(r, p), c ? ll(r, c) : void 0, r.type);
    }
    case 7:
      return ts(e, s);
    case 8:
      return ts(e, s);
    default:
      throw new Error(`unhandled node on format message part: ${s}`);
  }
}
const bh = /* @__PURE__ */ Symbol("__staticMessage");
let Rf = ge(), Of = /* @__PURE__ */ new Map(), Ha = /* @__PURE__ */ new Map(), Nf = [], es = 0;
const Ly = 1e4, Py = 256;
function Lf(r, e) {
  const s = ah(e);
  if (s != null && Rs(s) !== 1) {
    const u = ch(s);
    Dt(u) && (r[bh] = u);
  }
  return r;
}
function Iy(r, e = {}) {
  let s = !1;
  const u = e.onError || iy;
  return e.onError = (c) => {
    s = !0, u(c);
  }, { ...Cy(r, e), detectError: s };
}
// @__NO_SIDE_EFFECTS__
function Dy(r, e) {
  if (Dt(r)) {
    Te(e.warnHtmlMessage) && e.warnHtmlMessage;
    const s = e.key === r, c = (s ? Ha : Of).get(r);
    if (c)
      return c;
    const { ast: p, detectError: b } = Iy(r, {
      ...e,
      location: !1,
      jit: !0
    }), _ = qa(p);
    if (!b) {
      const v = Lf(_, p);
      if (!s)
        Of.set(r, v);
      else if (r.length <= Py) {
        const E = Nf[es];
        E !== void 0 && Ha.delete(E), Ha.set(r, v), Nf[es] = r, es = (es + 1) % Ly;
      }
    }
    return _;
  } else {
    if (!Yr(r))
      return (() => r);
    const s = r.cacheKey;
    if (s) {
      const u = Rf[s];
      return u || (Rf[s] = Lf(qa(r), r));
    } else
      return qa(r);
  }
}
let Vi = null;
function Fy(r) {
  Vi = r;
}
function $y(r, e, s) {
  Vi && Vi.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: r,
    version: e,
    meta: s
  });
}
const zy = /* @__PURE__ */ Uy("function:translate");
function Uy(r) {
  return (e) => Vi && Vi.emit(r, e);
}
const lr = {
  INVALID_ARGUMENT: ry,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, By = 24;
function ur(r) {
  return Ts(r, null, void 0);
}
function Il(r, e) {
  return e.locale != null ? If(e.locale) : If(r.locale);
}
const Pf = /* @__PURE__ */ new WeakMap();
function If(r) {
  if (Dt(r))
    return r;
  if (xe(r)) {
    const e = r.resolvedOnce ? Pf.get(r) : void 0;
    if (e != null)
      return e;
    if (r.constructor.name === "Function") {
      const s = r();
      if (C_(s))
        throw ur(lr.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return r.resolvedOnce && Pf.set(r, s), s;
    } else
      throw ur(lr.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw ur(lr.NOT_SUPPORT_LOCALE_TYPE);
}
function jy(r, e, s) {
  return [.../* @__PURE__ */ new Set([
    s,
    ...Re(e) ? e : se(e) ? Object.keys(e).filter((u) => u !== "default") : Dt(e) ? [e] : [s]
  ])];
}
function qy(r, e, s) {
  const u = Dt(s) ? s : gs, c = r;
  let p;
  se(e) ? (c.__localeChainObjectCache || (c.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), p = c.__localeChainObjectCache.get(e), p || (p = /* @__PURE__ */ new Map(), c.__localeChainObjectCache.set(e, p))) : (c.__localeChainCache || (c.__localeChainCache = /* @__PURE__ */ new Map()), p = c.__localeChainCache.get(e), p || (p = /* @__PURE__ */ new Map(), c.__localeChainCache.set(e, p)));
  const b = p.get(u);
  if (b)
    return b;
  const _ = [];
  let v = [s];
  for (; Re(v); )
    v = Df(_, v, e);
  const E = Re(e) || !Ne(e) ? e : e.default ? e.default : null;
  return v = Dt(E) ? [E] : E, Re(v) && Df(_, v, !1), p.set(u, _), _;
}
function Df(r, e, s) {
  let u = !0;
  for (let c = 0; c < e.length && Te(u); c++) {
    const p = e[c];
    Dt(p) && (u = Hy(r, e[c], s));
  }
  return u;
}
function Hy(r, e, s) {
  let u;
  const c = e.split("-");
  do {
    const p = c.join("-");
    u = Vy(r, p, s), c.splice(-1, 1);
  } while (c.length && u === !0);
  return u;
}
function Vy(r, e, s) {
  let u = !1;
  if (!r.includes(e) && (u = !0, e)) {
    u = e[e.length - 1] !== "!";
    const c = e.replace(/!/g, "");
    r.push(c), (Re(s) || Ne(s)) && s[c] && (u = s[c]);
  }
  return u;
}
const Ff = /* @__PURE__ */ new Set(gh), wr = [];
wr[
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
wr[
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
wr[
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
wr[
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
wr[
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
wr[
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
wr[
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
const Wy = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function Yy(r) {
  return Wy.test(r);
}
function Ky(r) {
  const e = r.charCodeAt(0), s = r.charCodeAt(r.length - 1);
  return e === s && (e === 34 || e === 39) ? r.slice(1, -1) : r;
}
function Xy(r) {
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
function Gy(r) {
  const e = r.trim();
  return r.charAt(0) === "0" && isNaN(parseInt(r)) ? !1 : Yy(e) ? Ky(e) : "*" + e;
}
function Jy(r) {
  const e = [];
  let s = -1, u = 0, c = 0, p, b, _, v, E, M, O, A = 0;
  const J = [];
  J[
    0
    /* Actions.APPEND */
  ] = () => {
    b === void 0 ? b = _ : b += _;
  }, J[
    1
    /* Actions.PUSH */
  ] = () => {
    b !== void 0 && (e.push(b), b = void 0);
  }, J[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    J[
      0
      /* Actions.APPEND */
    ](), c++;
  }, J[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (c > 0)
      c--, u = 4, J[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (c = 0, b === void 0 || (b = Gy(b), b === !1))
        return !1;
      J[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function it() {
    const B = r[s + 1];
    if (u === 5 && B === "'" || u === 6 && B === '"')
      return s++, _ = "\\" + B, J[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; u !== null; ) {
    if (s++, p = r[s], p === "\\" && it())
      continue;
    if (v = Xy(p), O = wr[u], E = O[v] || O.l || 8, E === 8)
      return;
    const B = u;
    if (u = E[0], u === 3 && B !== 3 && (A = s), E[1] !== void 0 && (M = J[E[1]], M)) {
      if (_ = p, M() === !1)
        return;
      E[1] === 1 && B === 3 && (e[e.length - 1] = r.slice(A, s));
    }
    if (u === 7)
      return e;
  }
}
const Va = /* @__PURE__ */ new Map(), Qy = 1e4, Zy = 1e3, $f = [];
let ns = 0;
function tv(r, e) {
  return se(r) ? Be(r, e) : null;
}
function ev(r, e) {
  if (!se(r))
    return null;
  let s = Va.get(e);
  if (!s) {
    const v = Jy(e);
    if (v && (s = { keys: v, ast: v.some((E) => Ff.has(E)) }, e.length <= Zy)) {
      const E = $f[ns];
      E !== void 0 && Va.delete(E), Va.set(e, s), $f[ns] = e, ns = (ns + 1) % Qy;
    }
  }
  if (!s)
    return null;
  const { keys: u, ast: c } = s, p = u.length;
  let b = r, _ = 0;
  for (; _ < p; ) {
    const v = u[_];
    if (c && Ff.has(v) && Yr(b) || !se(b))
      return null;
    const E = Be(b, v);
    if (E === void 0 || xe(b))
      return null;
    b = E, _++;
  }
  return b;
}
const nv = "11.4.27", Os = -1, gs = "en-US", bs = "", zf = (r) => `${r.charAt(0).toLocaleUpperCase()}${r.substr(1)}`;
function rv() {
  return {
    upper: (r, e) => e === "text" && Dt(r) ? r.toUpperCase() : e === "vnode" && se(r) && "__v_isVNode" in r ? r.children.toUpperCase() : r,
    lower: (r, e) => e === "text" && Dt(r) ? r.toLowerCase() : e === "vnode" && se(r) && "__v_isVNode" in r ? r.children.toLowerCase() : r,
    capitalize: (r, e) => e === "text" && Dt(r) ? zf(r) : e === "vnode" && se(r) && "__v_isVNode" in r ? zf(r.children) : r
  };
}
let _h;
function iv(r) {
  _h = r;
}
let yh;
function ov(r) {
  yh = r;
}
let vh;
function sv(r) {
  vh = r;
}
let wh = null;
const av = /* @__NO_SIDE_EFFECTS__ */ (r) => {
  wh = r;
}, lv = /* @__NO_SIDE_EFFECTS__ */ () => wh;
let Eh = null;
const Uf = (r) => {
  Eh = r;
}, uv = () => Eh;
let Bf = 0;
function cv(r = {}) {
  const e = xe(r.onWarn) ? r.onWarn : M_, s = Dt(r.version) ? r.version : nv, u = Dt(r.locale) || xe(r.locale) ? r.locale : gs, c = xe(u) ? gs : u, p = Re(r.fallbackLocale) || Ne(r.fallbackLocale) || Dt(r.fallbackLocale) || r.fallbackLocale === !1 ? r.fallbackLocale : c, b = Ne(r.messages) ? r.messages : Wa(c), _ = Ne(r.datetimeFormats) ? r.datetimeFormats : Wa(c), v = Ne(r.numberFormats) ? r.numberFormats : Wa(c), E = He(ge(), r.modifiers, rv()), M = r.pluralRules || ge(), O = xe(r.missing) ? r.missing : null, A = Te(r.missingWarn) || ms(r.missingWarn) ? r.missingWarn : !0, J = Te(r.fallbackWarn) || ms(r.fallbackWarn) ? r.fallbackWarn : !0, it = !!r.fallbackFormat, B = !!r.unresolving, nt = xe(r.postTranslation) ? r.postTranslation : null, N = Ne(r.processor) ? r.processor : null, I = Te(r.warnHtmlMessage) ? r.warnHtmlMessage : !0, tt = !!r.escapeParameter, G = xe(r.messageCompiler) ? r.messageCompiler : _h, ot = xe(r.messageResolver) ? r.messageResolver : yh || tv, rt = xe(r.localeFallbacker) ? r.localeFallbacker : vh || jy, $ = se(r.fallbackContext) ? r.fallbackContext : void 0, Q = r, dt = se(Q.__datetimeFormatters) ? Q.__datetimeFormatters : /* @__PURE__ */ new Map(), ut = se(Q.__numberFormatters) ? Q.__numberFormatters : /* @__PURE__ */ new Map(), Lt = se(Q.__meta) ? Q.__meta : {};
  Bf++;
  const at = {
    version: s,
    cid: Bf,
    locale: u,
    fallbackLocale: p,
    messages: b,
    modifiers: E,
    pluralRules: M,
    missing: O,
    missingWarn: A,
    fallbackWarn: J,
    fallbackFormat: it,
    unresolving: B,
    postTranslation: nt,
    processor: N,
    warnHtmlMessage: I,
    escapeParameter: tt,
    messageCompiler: G,
    messageResolver: ot,
    localeFallbacker: rt,
    fallbackContext: $,
    onWarn: e,
    __meta: Lt
  };
  return at.datetimeFormats = _, at.numberFormats = v, at.__datetimeFormatters = dt, at.__numberFormatters = ut, __INTLIFY_PROD_DEVTOOLS__ && $y(at, s, Lt), at;
}
const Wa = (r) => ({ [r]: ge() });
function Sh(r, e, s, u, c) {
  const { missing: p, onWarn: b } = r;
  if (p !== null) {
    const _ = p(r, s, e, c);
    return Dt(_) ? _ : e;
  } else
    return e;
}
function jf(r, e) {
  var u, c;
  const s = r;
  se(e) ? (u = s.__localeChainObjectCache) == null || u.delete(e) : (c = s.__localeChainCache) == null || c.delete(e);
}
function rs(r, e, s) {
  jf(r, s), r.fallbackContext && jf(r.fallbackContext, s), r.localeFallbacker(r, s, e);
}
function fv(r, e) {
  return r === e ? !1 : r.split("-")[0] === e.split("-")[0];
}
function dv(r, e) {
  const s = e.indexOf(r);
  if (s === -1)
    return !1;
  for (let u = s + 1; u < e.length; u++)
    if (fv(r, e[u]))
      return !0;
  return !1;
}
function kh(r, e, s, u, c, p, b) {
  const { fallbackLocale: _, localeFallbacker: v, onWarn: E } = r, M = v(
    r,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    _,
    s
  );
  for (let O = 0; O < M.length; O++) {
    const A = M[O], J = Be(Be(u, A) || {}, e);
    if (Ne(J) && Dt(A))
      return A;
    Sh(r, e, A, c, b);
  }
  return null;
}
function xh(r, e, s) {
  let u = `${r}__${e}`;
  return Ne(s) && !Rl(s) && (u = `${u}__${JSON.stringify(s)}`), u;
}
function Ch(r, e, s) {
  for (const u in s) {
    const c = `${e}__${u}`;
    for (const p of r.keys())
      (p === c || p.startsWith(`${c}__`)) && r.delete(p);
  }
}
function Mh(r, e, s, u) {
  const [, c, p, b] = r;
  let _ = s;
  return Dt(c) ? e.key = c : Ne(c) && Object.keys(c).forEach((v) => {
    u.includes(v) ? _[v] = c[v] : e[v] = c[v];
  }), Dt(p) ? e.locale = p : Ne(p) && (_ = p), Ne(b) && (_ = b), _;
}
function qf(r, ...e) {
  const { datetimeFormats: s, unresolving: u, onWarn: c } = r, { __datetimeFormatters: p } = r;
  if (!Dt(e[0]) && !Kd(e[0]) && !qe(e[0]))
    return bs;
  const [b, _, v, E] = ul(...e), M = Te(v.missingWarn) ? v.missingWarn : r.missingWarn, O = Te(v.fallbackWarn) ? v.fallbackWarn : r.fallbackWarn, A = !!v.part, J = Il(r, v);
  if (!Dt(b) || b === "") {
    const I = new Intl.DateTimeFormat(J.replace(/!/g, ""), E);
    return A ? I.formatToParts(_) : I.format(_);
  }
  const it = kh(r, b, J, s, M, O, "datetime format");
  if (!Dt(it))
    return u ? Os : b;
  const B = s[it][b], nt = xh(it, b, E);
  let N = p.get(nt);
  return N || (N = new Intl.DateTimeFormat(it, He({}, B, E)), p.set(nt, N)), A ? N.formatToParts(_) : N.format(_);
}
const Ah = [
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
function ul(...r) {
  const [e] = r, s = ge(), u = ge();
  let c;
  if (Dt(e)) {
    const b = e.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!b)
      throw ur(lr.INVALID_ISO_DATE_ARGUMENT);
    const _ = b[3] ? b[3].trim().startsWith("T") ? `${b[1].trim()}${b[3].trim()}` : `${b[1].trim()}T${b[3].trim()}` : b[1].trim();
    c = new Date(_);
    try {
      c.toISOString();
    } catch {
      throw ur(lr.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (Kd(e)) {
    if (isNaN(e.getTime()))
      throw ur(lr.INVALID_DATE_ARGUMENT);
    c = e;
  } else if (qe(e))
    c = e;
  else
    throw ur(lr.INVALID_ARGUMENT);
  const p = Mh(r, s, u, Ah);
  return [s.key || "", c, s, p];
}
function Hf(r, e, s) {
  Ch(r.__datetimeFormatters, e, s);
}
function Vf(r, ...e) {
  const { numberFormats: s, unresolving: u, onWarn: c } = r, { __numberFormatters: p } = r;
  if (!qe(e[0]))
    return bs;
  const [b, _, v, E] = cl(...e), M = Te(v.missingWarn) ? v.missingWarn : r.missingWarn, O = Te(v.fallbackWarn) ? v.fallbackWarn : r.fallbackWarn, A = !!v.part, J = Il(r, v);
  if (!Dt(b) || b === "") {
    const I = new Intl.NumberFormat(J.replace(/!/g, ""), E);
    return A ? I.formatToParts(_) : I.format(_);
  }
  const it = kh(r, b, J, s, M, O, "number format");
  if (!Dt(it))
    return u ? Os : b;
  const B = s[it][b], nt = xh(it, b, E);
  let N = p.get(nt);
  return N || (N = new Intl.NumberFormat(it, He({}, B, E)), p.set(nt, N)), A ? N.formatToParts(_) : N.format(_);
}
const Th = [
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
function cl(...r) {
  const [e] = r, s = ge(), u = ge();
  if (!qe(e))
    throw ur(lr.INVALID_ARGUMENT);
  const c = e, p = Mh(r, s, u, Th);
  return [s.key || "", c, s, p];
}
function Wf(r, e, s) {
  Ch(r.__numberFormatters, e, s);
}
const hv = (r) => r, pv = (r) => "", mv = "text", gv = (r) => r.length === 0 ? "" : Nl(r), bv = Jd;
function Ya(r, e) {
  return r = Math.abs(r), e === 2 ? r === 1 ? 0 : 1 : Math.min(r, 2);
}
function _v(r) {
  var s, u;
  const e = qe(r.pluralIndex) ? r.pluralIndex : -1;
  return qe((s = r.named) == null ? void 0 : s.count) ? r.named.count : qe((u = r.named) == null ? void 0 : u.n) ? r.named.n : e;
}
function yv(r) {
  const e = ge();
  for (const s of Object.keys(r)) {
    const u = r[s];
    e[s] = Dt(u) ? As(u) : u;
  }
  return e;
}
function vv(r = {}) {
  var tt, G, ot;
  const e = r.locale, s = _v(r), u = Dt(e) && r.pluralRules && xe(Be(r.pluralRules, e)) ? r.pluralRules[e] : Ya, c = u === Ya ? void 0 : Ya, p = (rt) => rt[u(s, rt.length, c)], b = r.list || [], _ = (rt) => b[rt], v = r.named || ge(), E = qe(r.pluralIndex), M = r.escapeNamed ? yv(v) : null, O = (rt) => {
    let $;
    return M && rt in M ? $ = M[rt] : ($ = Xd(rt) ? Be(v, rt) : v[rt], M && Dt($) && ($ = As($))), E && !$ && (rt === "count" || rt === "n") ? r.pluralIndex : $;
  };
  function A(rt, $) {
    const Q = xe(r.messages) ? r.messages(rt, !!$) : se(r.messages) ? r.messages[rt] : !1;
    return Q || (r.parent ? r.parent.message(rt) : pv);
  }
  const J = (rt) => r.modifiers ? Be(r.modifiers, rt) : hv, it = xe((tt = r.processor) == null ? void 0 : tt.normalize) ? r.processor.normalize : gv, B = xe((G = r.processor) == null ? void 0 : G.interpolate) ? r.processor.interpolate : bv, nt = Dt((ot = r.processor) == null ? void 0 : ot.type) ? r.processor.type : mv, I = {
    list: _,
    named: O,
    plural: p,
    linked: (rt, ...$) => {
      const [Q, dt] = $;
      let ut = "text", Lt = "";
      $.length === 1 ? se(Q) ? (Lt = Q.modifier || Lt, ut = Q.type || ut) : Dt(Q) && (Lt = Q || Lt) : $.length === 2 && (Dt(Q) && (Lt = Q || Lt), Dt(dt) && (ut = dt || ut));
      const at = A(rt, !0)(I), At = at === "" || at === void 0 ? rt : at, Mt = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        ut === "vnode" && Re(At) && Lt ? At[0] : At
      );
      if (!Lt)
        return Mt;
      const Pt = J(Lt);
      return xe(Pt) ? Pt(Mt, ut) : Mt;
    },
    message: A,
    type: nt,
    interpolate: B,
    normalize: it,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: He(ge(), b, M || v, E ? { count: O("count"), n: O("n") } : {})
  };
  return I;
}
const Yf = () => "", wv = Object.freeze(ge()), cr = (r) => xe(r), Wi = (r) => Dt(r) || Yr(r) || cr(r);
function Kf(r, ...e) {
  const { fallbackFormat: s, postTranslation: u, unresolving: c, messageCompiler: p, fallbackLocale: b, messages: _ } = r, [v, E] = dl(...e), M = Te(E.missingWarn) ? E.missingWarn : r.missingWarn, O = Te(E.fallbackWarn) ? E.fallbackWarn : r.fallbackWarn, A = Te(E.escapeParameter) ? E.escapeParameter : r.escapeParameter, J = !!E.resolvedMessage, it = Dt(E.default) ? E.default : (Te(E.default) ? E.default : s) ? p ? v : () => v : null, B = it != null && (Dt(it) || xe(it)), nt = Il(r, E);
  A && Ev(E);
  let [N, I, tt] = J ? [v, nt, Be(_, nt) || ge()] : fl(r, v, nt, b, O, M), G = N, ot = v;
  if (!J && !Wi(G) && B && (G = it, ot = G), !J && (!Wi(G) || !Dt(I)))
    return c ? Os : v;
  let rt = !1;
  const $ = () => {
    rt = !0;
  }, Q = cr(G) ? G : Rh(r, v, I, G, ot, $);
  if (rt)
    return G;
  const dt = r.processor == null ? Q[bh] : void 0, ut = dt === void 0 ? vv(Tv(r, I, tt, E, A)) : void 0, Lt = xv(r, Q, ut, dt);
  let at = u ? u(Lt, v) : Lt;
  if (A && Dt(at) && (at = ey(at)), __INTLIFY_PROD_DEVTOOLS__) {
    const At = {
      timestamp: Date.now(),
      key: Dt(v) ? v : cr(G) ? G.key : "",
      locale: I || (cr(G) ? G.locale : ""),
      format: Dt(G) ? G : cr(G) ? G.source : "",
      message: at
    };
    At.meta = He({}, r.__meta, /* @__PURE__ */ lv() || {}), zy(At);
  }
  return at;
}
function Ev(r) {
  Re(r.list) && (r.list = r.list.map((e) => Dt(e) ? As(e) : e));
}
function Sv(r) {
  return Dt(r) ? r : As(Jd(r));
}
function kv(r, e) {
  return !e || xe(r == null ? void 0 : r.interpolate) ? r : He({}, r, {
    interpolate: Sv
  });
}
function fl(r, e, s, u, c, p) {
  const { messages: b, onWarn: _, messageResolver: v, localeFallbacker: E } = r, M = E(r, u, s);
  let O = ge(), A, J = null;
  const it = "translate";
  for (let B = 0; B < M.length && (A = M[B], O = Be(b, A) || ge(), (J = v(O, e)) === null && (J = Be(O, e)), !Wi(J)); B++)
    if (!dv(A, M)) {
      const nt = Sh(
        r,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        e,
        A,
        p,
        it
      );
      nt !== e && (J = nt);
    }
  return [J, A, O];
}
function Rh(r, e, s, u, c, p) {
  const { messageCompiler: b, warnHtmlMessage: _ } = r;
  if (cr(u)) {
    const E = u;
    return E.locale = E.locale || s, E.key = E.key || e, E;
  }
  if (b == null) {
    const E = (() => u);
    return E.locale = s, E.key = e, E;
  }
  const v = b(u, Mv(r, s, c, u, _, p));
  return v.locale = s, v.key = e, v.source = u, v;
}
function xv(r, e, s, u) {
  return s ? e(s) : u;
}
function Cv(r) {
  const e = Object.getPrototypeOf(r);
  return e === Object.prototype || e === null;
}
function dl(...r) {
  const [e, s, u] = r;
  if (!Dt(e) && !qe(e) && !cr(e) && !Yr(e))
    throw ur(lr.INVALID_ARGUMENT);
  const c = qe(e) ? String(e) : (cr(e), e);
  if (s === void 0 && u === void 0)
    return [c, wv];
  const p = ge();
  return qe(s) ? p.plural = s : Dt(s) ? p.default = s : Ne(s) && !(Rl(s) && Cv(s)) ? p.named = s : Re(s) && (p.list = s), qe(u) ? p.plural = u : Dt(u) ? p.default = u : Ne(u) && He(p, u), [c, p];
}
function Mv(r, e, s, u, c, p) {
  return {
    locale: e,
    key: s,
    warnHtmlMessage: c,
    onError: (b) => {
      throw p && p(b), b;
    },
    onCacheKey: (b) => E_(e, s, b)
  };
}
function Av(r, e, s, u, c) {
  const { messages: p, messageResolver: b, localeFallbacker: _ } = r, v = _(r, u, s);
  for (let E = 0; E < v.length; E++) {
    const M = Be(p, v[E]);
    if (M == null)
      continue;
    let O = M === c ? null : b(M, e);
    if (O === null && (O = Be(M, e)), Wi(O))
      return O;
  }
  return null;
}
function Tv(r, e, s, u, c) {
  const { modifiers: p, pluralRules: b, messageResolver: _, fallbackLocale: v, fallbackContext: E } = r, M = Te(u.fallbackWarn) ? u.fallbackWarn : r.fallbackWarn, O = Te(u.missingWarn) ? u.missingWarn : r.missingWarn, J = {
    locale: e,
    modifiers: p,
    pluralRules: b,
    messages: (B, nt) => {
      let N = _(s, B);
      if (N == null && nt && E && Av(r, B, e, v, s) != null && (N = fl(r, B, e, v, M, O)[0]), N == null && (E || nt)) {
        const [I, , tt] = fl(
          E || r,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          B,
          e,
          v,
          M,
          O
        );
        N = I ?? _(tt, B);
      }
      if (Dt(N) || Yr(N)) {
        let I = !1;
        const G = Rh(r, B, e, N, B, () => {
          I = !0;
        });
        return I ? Yf : G;
      } else return cr(N) ? N : Yf;
    }
  }, it = kv(r.processor, c);
  return it && (J.processor = it), u.list && (J.list = u.list), u.named && (J.named = u.named, c && (J.escapeNamed = !0)), qe(u.plural) && (J.pluralIndex = u.plural), J;
}
My();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const Rv = "11.4.27";
function Ov() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Ms().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const Nn = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: By,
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
function Fn(r, ...e) {
  return Ts(r, null, void 0);
}
const hl = /* @__PURE__ */ yr("__translateVNode"), pl = /* @__PURE__ */ yr("__datetimeParts"), ml = /* @__PURE__ */ yr("__numberParts"), Nv = yr("__setPluralRules"), Lv = /* @__PURE__ */ yr("__injectWithOption"), gi = /* @__PURE__ */ yr("__dispose");
let Oh = null;
{
  const r = Ms().__VUE_INSTANCE_SETTERS__;
  Re(r) && r.push((e) => {
    Oh = e;
  });
}
function Ur(r) {
  return !!Xd(r);
}
function Yi(r) {
  if (!se(r) || Yr(r))
    return r;
  for (const e in r)
    if (Wn(r, e))
      if (!e.includes("."))
        se(r[e]) && Yi(r[e]);
      else {
        const s = e.split("."), u = s.length - 1;
        let c = r, p = !1;
        for (let _ = 0; _ < u; _++) {
          if (s[_] === "__proto__")
            throw new Error(`unsafe key: ${s[_]}`);
          if (s[_] in c || (c[s[_]] = ge()), !se(c[s[_]])) {
            p = !0;
            break;
          }
          if (Yr(c[s[_]]) && gh.includes(s[_ + 1])) {
            p = !0;
            break;
          }
          c = c[s[_]];
        }
        p || (c[s[u]] = r[e], delete r[e]);
        const b = c[s[u]];
        se(b) && Yi(b);
      }
  return r;
}
function Nh(r, e) {
  const { messages: s, __i18n: u, messageResolver: c, flatJson: p } = e, b = Ne(s) ? s : Re(u) ? ge() : { [r]: ge() };
  if (Re(u) && u.forEach((_) => {
    if ("locale" in _ && "resource" in _) {
      const { locale: v, resource: E } = _;
      if (v) {
        if (Ur(v))
          return;
        b[v] = Be(b, v) || ge(), us(E, b[v]);
      } else
        us(E, b);
    } else
      Dt(_) && us(JSON.parse(_), b);
  }), c == null && p)
    for (const _ in b)
      Wn(b, _) && Yi(b[_]);
  return b;
}
function Lh(r) {
  return r.type;
}
function Pv(r, e, s) {
  let u = se(e.messages) ? e.messages : ge();
  "__i18nGlobal" in s && (u = Nh(r.locale.value, {
    messages: u,
    __i18n: s.__i18nGlobal
  }));
  const c = Object.keys(u);
  c.length && c.forEach((p) => {
    r.mergeLocaleMessage(p, u[p]);
  });
  {
    if (se(e.datetimeFormats)) {
      const p = Object.keys(e.datetimeFormats);
      p.length && p.forEach((b) => {
        r.mergeDateTimeFormat(b, e.datetimeFormats[b]);
      });
    }
    if (se(e.numberFormats)) {
      const p = Object.keys(e.numberFormats);
      p.length && p.forEach((b) => {
        r.mergeNumberFormat(b, e.numberFormats[b]);
      });
    }
  }
}
function Xf(r) {
  return tr(Ug, null, r, 0);
}
function Dl() {
  return Oh ?? Fg();
}
function Ph(r) {
  return r.scope;
}
function Iv(r, e) {
  const s = Ph(r);
  s.active ? s.run(() => hd(e)) : e();
}
const Gf = "__INTLIFY_META__", Jf = () => [], Dv = () => !1;
let Qf = 0;
function Zf(r) {
  return ((e, s, u, c) => r(s, u, Dl() || void 0, c));
}
const Fv = /* @__NO_SIDE_EFFECTS__ */ () => {
  const r = Dl();
  let e = null;
  return r && (e = Lh(r)[Gf]) ? { [Gf]: e } : null;
};
function gl(r = {}) {
  const { __root: e, __injectWithOption: s } = r, u = e === void 0, c = r.flatJson, p = ps ? je : Dg;
  let b = Te(r.inheritLocale) ? r.inheritLocale : !0;
  const _ = p(
    // prettier-ignore
    e && b ? e.locale.value : Dt(r.locale) ? r.locale : gs
  ), v = p(
    // prettier-ignore
    e && b ? e.fallbackLocale.value : Dt(r.fallbackLocale) || Re(r.fallbackLocale) || Ne(r.fallbackLocale) || r.fallbackLocale === !1 ? r.fallbackLocale : _.value
  ), E = p(Nh(_.value, r)), M = p(Ne(r.datetimeFormats) ? r.datetimeFormats : { [_.value]: {} }), O = p(Ne(r.numberFormats) ? r.numberFormats : { [_.value]: {} });
  let A = e ? e.missingWarn : Te(r.missingWarn) || ms(r.missingWarn) ? r.missingWarn : !0, J = e ? e.fallbackWarn : Te(r.fallbackWarn) || ms(r.fallbackWarn) ? r.fallbackWarn : !0, it = e ? e.fallbackRoot : Te(r.fallbackRoot) ? r.fallbackRoot : !0, B = !!r.fallbackFormat, nt = xe(r.missing) ? r.missing : null, N = xe(r.missing) ? Zf(r.missing) : null, I = xe(r.postTranslation) ? r.postTranslation : null, tt = e ? e.warnHtmlMessage : Te(r.warnHtmlMessage) ? r.warnHtmlMessage : !0, G = !!r.escapeParameter;
  const ot = e ? e.modifiers : Ne(r.modifiers) ? r.modifiers : {};
  let rt = r.pluralRules || e && e.pluralRules, $;
  $ = (() => {
    u && Uf(null);
    const ft = {
      version: Rv,
      locale: _.value,
      fallbackLocale: v.value,
      messages: E.value,
      modifiers: ot,
      pluralRules: rt,
      missing: N === null ? void 0 : N,
      missingWarn: A,
      fallbackWarn: J,
      fallbackFormat: B,
      unresolving: !0,
      postTranslation: I === null ? void 0 : I,
      warnHtmlMessage: tt,
      escapeParameter: G,
      messageResolver: r.messageResolver,
      messageCompiler: r.messageCompiler,
      __meta: { framework: "vue" }
    };
    ft.datetimeFormats = M.value, ft.numberFormats = O.value;
    const kt = cv(ft);
    return u && Uf(kt), kt;
  })(), rs($, _.value, v.value);
  function dt() {
    return [
      _.value,
      v.value,
      E.value,
      M.value,
      O.value
    ];
  }
  const ut = Oe({
    get: () => _.value,
    set: (ft) => {
      $.locale = ft, _.value = ft;
    }
  });
  function Lt(ft) {
    u || ($.fallbackContext = uv());
    try {
      return ft();
    } finally {
      u || ($.fallbackContext = void 0);
    }
  }
  function at(ft) {
    Lt(() => rs($, _.value, ft));
  }
  const At = Oe({
    get: () => v.value,
    set: (ft) => {
      v.value = ft, $.fallbackLocale = v.value, at(v.value);
    }
  }), Mt = Oe(() => E.value), Pt = /* @__PURE__ */ Oe(() => M.value), It = /* @__PURE__ */ Oe(() => O.value);
  function Qt() {
    return xe(I) ? I : null;
  }
  function ve(ft) {
    I = ft, $.postTranslation = ft;
  }
  function Se() {
    return nt;
  }
  function Ht(ft) {
    N = xe(ft) ? Zf(ft) : null, nt = xe(ft) ? ft : null, $.missing = N;
  }
  const re = (ft, kt, ke, ue, Ve, wn) => {
    dt();
    let Un;
    try {
      __INTLIFY_PROD_DEVTOOLS__, Un = Lt(() => ft($));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (ke !== "translate exists" && // for not `te` (e.g `t`)
    qe(Un) && Un === Os || ke === "translate exists" && !Un) {
      const [Kr, Xr, Gr] = kt();
      return e && it ? ue(e) : Ve(Kr);
    } else {
      if (wn(Un))
        return Un;
      throw Fn(Nn.UNEXPECTED_RETURN_TYPE);
    }
  };
  function Xt(...ft) {
    return re((kt) => Reflect.apply(Kf, null, [kt, ...ft]), () => dl(...ft), "translate", (kt) => Reflect.apply(kt.t, kt, [...ft]), (kt) => kt, (kt) => Dt(kt));
  }
  function be(...ft) {
    const [kt, ke, ue] = ft;
    if (ue && !se(ue))
      throw Fn(Nn.INVALID_ARGUMENT);
    return Xt(kt, ke, He({ resolvedMessage: !0 }, ue || {}));
  }
  function jt(...ft) {
    return re((kt) => Reflect.apply(qf, null, [kt, ...ft]), () => ul(...ft), "datetime format", (kt) => Reflect.apply(kt.d, kt, [...ft]), () => bs, (kt) => Dt(kt) || Re(kt));
  }
  function Wt(...ft) {
    return re((kt) => Reflect.apply(Vf, null, [kt, ...ft]), () => cl(...ft), "number format", (kt) => Reflect.apply(kt.n, kt, [...ft]), () => bs, (kt) => Dt(kt) || Re(kt));
  }
  function ae(ft) {
    return ft.map((kt) => Dt(kt) || qe(kt) || Te(kt) ? Xf(String(kt)) : kt);
  }
  const Jt = {
    normalize: ae,
    interpolate: (ft) => ft,
    type: "vnode"
  };
  function Vt(...ft) {
    return re((kt) => {
      let ke;
      const ue = kt;
      try {
        ue.processor = Jt, ke = Reflect.apply(Kf, null, [ue, ...ft]);
      } finally {
        ue.processor = null;
      }
      return ke;
    }, () => dl(...ft), "translate", (kt) => kt[hl](...ft), (kt) => [Xf(kt)], (kt) => Re(kt));
  }
  function Ge(...ft) {
    return re((kt) => Reflect.apply(Vf, null, [kt, ...ft]), () => cl(...ft), "number format", (kt) => kt[ml](...ft), Jf, (kt) => Dt(kt) || Re(kt));
  }
  function $e(...ft) {
    return re((kt) => Reflect.apply(qf, null, [kt, ...ft]), () => ul(...ft), "datetime format", (kt) => kt[pl](...ft), Jf, (kt) => Dt(kt) || Re(kt));
  }
  function $t(ft) {
    rt = ft, $.pluralRules = rt;
  }
  function we(ft, kt) {
    const ke = Ce(ft), ue = $.messageResolver(ke, kt);
    return ue === null ? Be(ke, kt) : ue;
  }
  function ie(ft, kt) {
    return re(() => {
      if (!ft)
        return !1;
      const ke = Dt(kt) ? kt : _.value, ue = Dt(kt) ? [ke] : $.localeFallbacker($, v.value, ke);
      for (let Ve = 0; Ve < ue.length; Ve++)
        if (Wi(we(ue[Ve], ft)))
          return !0;
      return !1;
    }, () => [ft], "translate exists", (ke) => Reflect.apply(ke.te, ke, [ft, kt]), Dv, (ke) => Te(ke));
  }
  function nn(ft) {
    let kt = null;
    const ke = $.localeFallbacker($, v.value, _.value);
    for (let ue = 0; ue < ke.length; ue++) {
      const Ve = we(ke[ue], ft);
      if (Ve != null) {
        kt = Ve;
        break;
      }
    }
    return kt;
  }
  function Pe(ft) {
    const kt = nn(ft);
    return kt ?? (e && it ? e.tm(ft) || {} : {});
  }
  function Ce(ft) {
    return Be(E.value, ft) || {};
  }
  function Bt(ft, kt) {
    Ur(ft) || (c && Yi(kt), E.value[ft] = kt, $.messages = E.value);
  }
  function D(ft, kt) {
    Ur(ft) || (E.value[ft] = Be(E.value, ft) || {}, c && Yi(kt), us(kt, E.value[ft]), $.messages = E.value);
  }
  function F(ft) {
    return Be(M.value, ft) || {};
  }
  function pt(ft, kt) {
    Ur(ft) || (M.value[ft] = kt, $.datetimeFormats = M.value, Hf($, ft, kt));
  }
  function St(ft, kt) {
    Ur(ft) || (M.value[ft] = He(Be(M.value, ft) || {}, kt), $.datetimeFormats = M.value, Hf($, ft, kt));
  }
  function Zt(ft) {
    return Be(O.value, ft) || {};
  }
  function te(ft, kt) {
    Ur(ft) || (O.value[ft] = kt, $.numberFormats = O.value, Wf($, ft, kt));
  }
  function Je(ft, kt) {
    Ur(ft) || (O.value[ft] = He(Be(O.value, ft) || {}, kt), $.numberFormats = O.value, Wf($, ft, kt));
  }
  Qf++, jr(v, () => at(v.value), { deep: !0, flush: "sync" }), e && ps && (jr(e.locale, (ft) => {
    b && (_.value = ft, $.locale = ft, rs($, _.value, v.value));
  }), jr(e.fallbackLocale, (ft) => {
    b && (v.value = ft, $.fallbackLocale = v.value, rs($, _.value, v.value));
  }));
  const fe = {
    id: Qf,
    locale: ut,
    fallbackLocale: At,
    get inheritLocale() {
      return b;
    },
    set inheritLocale(ft) {
      b = ft, ft && e && (ut.value = e.locale.value, At.value = e.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(E.value).sort();
    },
    messages: Mt,
    get modifiers() {
      return ot;
    },
    get pluralRules() {
      return rt || {};
    },
    get isGlobal() {
      return u;
    },
    get missingWarn() {
      return A;
    },
    set missingWarn(ft) {
      A = ft, $.missingWarn = A;
    },
    get fallbackWarn() {
      return J;
    },
    set fallbackWarn(ft) {
      J = ft, $.fallbackWarn = J;
    },
    get fallbackRoot() {
      return it;
    },
    set fallbackRoot(ft) {
      it = ft;
    },
    get fallbackFormat() {
      return B;
    },
    set fallbackFormat(ft) {
      B = ft, $.fallbackFormat = B;
    },
    get warnHtmlMessage() {
      return tt;
    },
    set warnHtmlMessage(ft) {
      tt = ft, $.warnHtmlMessage = ft;
    },
    get escapeParameter() {
      return G;
    },
    set escapeParameter(ft) {
      G = ft, $.escapeParameter = ft;
    },
    t: Xt,
    getLocaleMessage: Ce,
    setLocaleMessage: Bt,
    mergeLocaleMessage: D,
    getPostTranslationHandler: Qt,
    setPostTranslationHandler: ve,
    getMissingHandler: Se,
    setMissingHandler: Ht,
    [Nv]: $t
  };
  return fe.datetimeFormats = Pt, fe.numberFormats = It, fe.rt = be, fe.te = ie, fe.tm = Pe, fe.d = jt, fe.n = Wt, fe.getDateTimeFormat = F, fe.setDateTimeFormat = pt, fe.mergeDateTimeFormat = St, fe.getNumberFormat = Zt, fe.setNumberFormat = te, fe.mergeNumberFormat = Je, fe[Lv] = s, fe[hl] = Vt, fe[pl] = $e, fe[ml] = Ge, fe;
}
const Fl = {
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
function $v({ slots: r }, e) {
  return e.length === 1 && e[0] === "default" ? (r.default ? r.default() : []).reduce((u, c) => [
    ...u,
    // prettier-ignore
    ...c.type === Le ? c.children : [c]
  ], []) : e.reduce((s, u) => {
    const c = r[u];
    return c && (s[u] = c()), s;
  }, ge());
}
function Ih() {
  return Le;
}
const zv = /* @__PURE__ */ _l({
  /* eslint-disable */
  name: "i18n-t",
  props: He({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (r) => qe(r) || !isNaN(r)
    }
  }, Fl),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(r, e) {
    const { slots: s, attrs: u } = e, c = r.i18n || Mn({
      useScope: r.scope,
      __useComponent: !0
    });
    return () => {
      const p = () => {
        const v = Object.keys(s).filter((O) => O[0] !== "_"), E = ge();
        r.locale && (E.locale = r.locale), r.plural !== void 0 && (E.plural = Dt(r.plural) ? +r.plural : r.plural);
        const M = $v(e, v);
        return c[hl](r.keypath, M, E);
      }, b = He(ge(), u), _ = Dt(r.tag) || se(r.tag) ? r.tag : Ih();
      return se(_) ? cs(_, b, { default: p }) : cs(_, b, p());
    };
  }
}), td = zv;
function Uv(r) {
  return Re(r) && !Dt(r[0]);
}
function Dh(r, e, s, u) {
  const { slots: c, attrs: p } = e;
  return () => {
    const b = () => {
      const E = { part: !0 };
      let M = ge();
      r.locale && (E.locale = r.locale), Dt(r.format) ? E.key = r.format : se(r.format) && (Dt(r.format.key) && (E.key = r.format.key), M = Object.keys(r.format).reduce((J, it) => s.includes(it) ? He(ge(), J, { [it]: r.format[it] }) : J, ge()));
      const O = u(r.value, E, M);
      let A = [E.key];
      return Re(O) ? A = O.map((J, it) => {
        const B = c[J.type], nt = B ? B({ [J.type]: J.value, index: it, parts: O }) : [J.value];
        return Uv(nt) && (nt[0].key = `${J.type}-${it}`), nt;
      }) : Dt(O) && (A = [O]), A;
    }, _ = He(ge(), p), v = Dt(r.tag) || se(r.tag) ? r.tag : Ih();
    return se(v) ? cs(v, _, { default: b }) : cs(v, _, b());
  };
}
const Bv = /* @__PURE__ */ _l({
  /* eslint-disable */
  name: "i18n-n",
  props: He({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, Fl),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(r, e) {
    const s = r.i18n || Mn({
      useScope: r.scope,
      __useComponent: !0
    });
    return Dh(r, e, Th, (...u) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      s[ml](...u)
    ));
  }
}), ed = Bv;
function jv(r, e) {
  const s = r;
  if (r.mode === "composition")
    return s.__getInstance(e) || r.global;
  {
    const u = s.__getInstance(e);
    return u != null ? u.__composer : r.global.__composer;
  }
}
function qv(r) {
  const e = (b) => {
    const { instance: _, value: v } = b;
    if (!_ || !_.$)
      throw Fn(Nn.UNEXPECTED_ERROR);
    const E = jv(r, _.$), M = nd(v);
    return [
      Reflect.apply(E.t, E, [...rd(M)]),
      E
    ];
  };
  return {
    created: (b, _) => {
      const [v, E] = e(_);
      if (ps) {
        const M = Ph(_.instance.$);
        M.active && (b.__i18nWatcher = M.run(() => jr(E.locale, () => {
          _.instance && _.instance.$forceUpdate();
        })));
      }
      b.__composer = E, b.textContent = v;
    },
    unmounted: (b) => {
      ps && b.__i18nWatcher && (b.__i18nWatcher(), b.__i18nWatcher = void 0, delete b.__i18nWatcher), b.__composer && (b.__composer = void 0, delete b.__composer);
    },
    beforeUpdate: (b, { value: _ }) => {
      if (b.__composer) {
        const v = b.__composer, E = nd(_);
        b.textContent = Reflect.apply(v.t, v, [
          ...rd(E)
        ]);
      }
    },
    getSSRProps: (b) => {
      const [_] = e(b);
      return { textContent: _ };
    }
  };
}
function nd(r) {
  if (Dt(r))
    return { path: r };
  if (Ne(r)) {
    if (!("path" in r))
      throw Fn(Nn.REQUIRED_VALUE, "path");
    return r;
  } else
    throw Fn(Nn.INVALID_VALUE);
}
function rd(r) {
  const { path: e, locale: s, args: u, choice: c, plural: p } = r, b = {}, _ = u || {};
  return Dt(s) && (b.locale = s), qe(c) && (b.plural = c), qe(p) && (b.plural = p), [e, _, b];
}
function Hv(r, e, ...s) {
  const u = Ne(s[0]) ? s[0] : {};
  (Te(u.globalInstall) ? u.globalInstall : !0) && ([td.name, "I18nT"].forEach((p) => r.component(p, td)), [ed.name, "I18nN"].forEach((p) => r.component(p, ed)), [sd.name, "I18nD"].forEach((p) => r.component(p, sd))), r.directive("t", qv(e));
}
const Vv = /* @__PURE__ */ yr("global-vue-i18n");
function Wv(r = {}) {
  const e = Te(r.globalInjection) ? r.globalInjection : !0, s = /* @__PURE__ */ new Map(), [u, c] = Yv(r), p = /* @__PURE__ */ yr("");
  function b(M) {
    return s.get(M) || null;
  }
  function _(M, O) {
    s.set(M, O);
  }
  function v(M) {
    s.delete(M);
  }
  const E = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(M, ...O) {
      if (M.__VUE_I18N_SYMBOL__ = p, M.provide(M.__VUE_I18N_SYMBOL__, E), Ne(O[0])) {
        const it = O[0];
        E.__composerExtend = it.__composerExtend, E.__vueI18nExtend = it.__vueI18nExtend;
      }
      let A = null;
      e && (A = t1(M, E.global)), Hv(M, E, ...O);
      const J = M.unmount;
      M.unmount = () => {
        A && A(), E.dispose(), J();
      };
    },
    // global accessor
    get global() {
      return c;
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
    __deleteInstance: v
  };
  return E;
}
function Mn(r = {}) {
  const e = Dl();
  if (e == null)
    throw Fn(Nn.MUST_BE_CALL_SETUP_TOP);
  if (!e.isCE && e.appContext.app != null && !e.appContext.app.__VUE_I18N_SYMBOL__)
    throw Fn(Nn.NOT_INSTALLED);
  const s = Kv(e), u = Gv(s), c = Lh(e), p = Xv(r, c);
  if (p === "global")
    return Pv(u, r, c), u;
  if (p === "parent") {
    let v = id(s, e, r.__useComponent);
    return v == null && (v = u), v;
  }
  if (p === "isolated") {
    if (s.mode !== "composition")
      throw Fn(Nn.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const v = s, E = He({}, r), M = id(s, e);
    E.__root = M || u;
    const O = gl(E);
    return v.__composerExtend && (O[gi] = v.__composerExtend(O)), $g() && hd(() => {
      const J = O[gi];
      J && (J(), delete O[gi]);
    }), O;
  }
  const b = s;
  let _ = b.__getInstance(e);
  if (_ == null) {
    const v = He({}, r);
    "__i18n" in c && (v.__i18n = c.__i18n), u && (v.__root = u), _ = gl(v), b.__composerExtend && (_[gi] = b.__composerExtend(_)), b.__setInstance(e, _), Qv(b, e, _);
  }
  return _;
}
function Yv(r, e) {
  const s = Pg(), u = s.run(() => gl(r));
  if (u == null)
    throw Fn(Nn.UNEXPECTED_ERROR);
  return [s, u];
}
function Kv(r) {
  const e = zg(r.isCE ? Vv : r.appContext.app.__VUE_I18N_SYMBOL__);
  if (!e)
    throw Fn(r.isCE ? Nn.NOT_INSTALLED_WITH_PROVIDE : Nn.UNEXPECTED_ERROR);
  return e;
}
function Xv(r, e) {
  return Rl(r) ? "__i18n" in e ? "local" : "global" : r.useScope ? r.useScope : "local";
}
function Gv(r) {
  return r.mode === "composition" ? r.global : r.global.__composer;
}
function id(r, e, s = !1) {
  let u = null;
  const c = e.root;
  let p = Jv(e, s);
  for (; p != null; ) {
    const b = r;
    if (r.mode === "composition" && (u = b.__getInstance(p)), u != null || c === p)
      break;
    p = p.parent;
  }
  return u;
}
function Jv(r, e = !1) {
  return r == null ? null : e && r.vnode.ctx || r.parent;
}
function Qv(r, e, s) {
  Ki(() => {
  }, e), Iv(e, () => {
    const u = s;
    r.__deleteInstance(e);
    const c = u[gi];
    c && (c(), delete u[gi]);
  });
}
const Zv = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], od = ["t", "rt", "d", "n", "tm", "te"];
function t1(r, e) {
  const s = /* @__PURE__ */ Object.create(null);
  return Zv.forEach((c) => {
    const p = Object.getOwnPropertyDescriptor(e, c);
    if (!p)
      throw Fn(Nn.UNEXPECTED_ERROR);
    const b = Ig(p.value) ? {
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
    Object.defineProperty(s, c, b);
  }), r.config.globalProperties.$i18n = s, od.forEach((c) => {
    const p = Object.getOwnPropertyDescriptor(e, c);
    if (!p || !p.value)
      throw Fn(Nn.UNEXPECTED_ERROR);
    Object.defineProperty(r.config.globalProperties, `$${c}`, p);
  }), () => {
    delete r.config.globalProperties.$i18n, od.forEach((c) => {
      delete r.config.globalProperties[`$${c}`];
    });
  };
}
const e1 = /* @__PURE__ */ _l({
  /* eslint-disable */
  name: "i18n-d",
  props: He({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, Fl),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(r, e) {
    const s = r.i18n || Mn({
      useScope: r.scope,
      __useComponent: !0
    });
    return Dh(r, e, Ah, (...u) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      s[pl](...u)
    ));
  }
}), sd = e1;
Ov();
iv(Dy);
ov(ev);
sv(qy);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const r = Ms();
  r.__INTLIFY__ = !0, Fy(r.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
function n1(r) {
  return Wv({
    globalInjection: !0,
    locale: document.documentElement.lang,
    fallbackLocale: "en",
    messages: r,
    missingWarn: !1,
    fallbackWarn: !1
  });
}
const _s = n1(w_), Ka = {
  Name: ""
};
class ys {
  constructor(e = {}) {
    Object.assign(this, Ka), Object.assign(this, e);
  }
  // Get only the required properties
  getRequiredProperties() {
    const { name: e, description: s, category: u, subcategory: c } = this;
    return { name: e, description: s, category: u, subcategory: c };
  }
  // Get all custom/optional properties (everything except the required ones)
  getCustomProperties() {
    const e = {}, s = Object.keys(Ka);
    for (const [u, c] of Object.entries(this))
      s.includes(u) || (e[u] = c);
    return e;
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Item instance from API data
  static fromJSON(e) {
    return new ys(e);
  }
  // Clone the item with all its properties
  clone() {
    return new ys({ ...this });
  }
  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(Ka).every(
      (e) => this[e] !== void 0 && this[e] !== null
    );
  }
  // Update properties while preserving existing ones
  update(e = []) {
    return Object.assign(this, Object.fromEntries(e)), this;
  }
}
const Xa = {
  Name: ""
};
class vs {
  constructor(e = {}) {
    Object.assign(this, Xa), Object.assign(this, e);
  }
  // Get only the required properties
  getRequiredProperties() {
    const { name: e, description: s, category: u, subcategory: c } = this;
    return { name: e, description: s, category: u, subcategory: c };
  }
  // Get all custom/optional properties (everything except the required ones)
  getCustomProperties() {
    const e = {}, s = Object.keys(Xa);
    for (const [u, c] of Object.entries(this))
      s.includes(u) || (e[u] = c);
    return e;
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Location instance from API data
  static fromJSON(e) {
    return new vs(e);
  }
  // Clone the item with all its properties
  clone() {
    return new vs({ ...this });
  }
  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(Xa).every(
      (e) => this[e] !== void 0 && this[e] !== null
    );
  }
  // Update properties while preserving existing ones
  update(e = []) {
    return Object.assign(this, Object.fromEntries(e)), this;
  }
}
const r1 = {
  Name: ""
};
class ws {
  constructor(e = {}) {
    Object.assign(this, r1), a0(e) || Object.assign(this, e);
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Customer instance from API data
  static fromJSON(e) {
    return new ws(e);
  }
  // Clone the item with all its properties
  clone() {
    return new ws({ ...this });
  }
  // Update properties while preserving existing ones
  update(e = []) {
    return Object.assign(this, Object.fromEntries(e)), this;
  }
}
const Rn = {
  async getItemtree(r, e = null, s = null, u = null) {
    let c = "";
    return e && (c += "&item=" + window.admin_escape(e)), s && (c += "&location=" + window.admin_escape(s)), u && (c += "&customer=" + window.admin_escape(u)), pi.get("forecast/itemtree/?measure=" + r + c);
  },
  async getLocationtree(r, e = null, s = null, u = null) {
    let c = "";
    return e && (c += "&item=" + window.admin_escape(e)), s && (c += "&location=" + window.admin_escape(s)), u && (c += "&customer=" + window.admin_escape(u)), pi.get("forecast/locationtree/?measure=" + r + c);
  },
  async getCustomertree(r, e = null, s = null, u = null) {
    let c = "";
    return e && (c += "&item=" + window.admin_escape(e)), s && (c += "&location=" + window.admin_escape(s)), u && (c += "&customer=" + window.admin_escape(u)), pi.get("forecast/customertree/?measure=" + r + c);
  },
  async getForecastDetails(r, e = null, s = null, u = null) {
    let c = "";
    return e && (c += "&item=" + window.admin_escape(e)), s && (c += "&location=" + window.admin_escape(s)), u && (c += "&customer=" + window.admin_escape(u)), pi.get("forecast/detail/?measure=" + r + c);
  },
  async postForecastDetails(r) {
    return pi.wspost("forecast/detail/", r);
  },
  async savePreferences(r) {
    return pi.post("settings/", r);
  }
}, _e = _s.global.t, zn = qg("forecasts", {
  state: () => ({
    item: new ys(),
    location: new vs(),
    customer: new ws(),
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
      return Ke(this.itemTree).length > 0 ? (e.values = [
        {
          bucketname: this.treeBuckets[0],
          value: Ke(this.itemTree).map((s) => s.values[0].value).reduce((s, u) => u = s + u)
        },
        {
          bucketname: this.treeBuckets[1],
          value: Ke(this.itemTree).map((s) => s.values[1].value).reduce((s, u) => u = s + u)
        },
        {
          bucketname: this.treeBuckets[2],
          value: Ke(this.itemTree).map((s) => s.values[2].value).reduce((s, u) => u = s + u)
        }
      ], e.children = !0) : Ke(this.locationTree).length > 0 ? e.values = Ke(this.locationTree)[0].values : Ke(this.customerTree).length > 0 && (e.values = Ke(this.customerTree)[0].values), e;
    },
    // fetch trees and forecast details in parallel
    async loadForecasts(r = null, e = null, s = null) {
      this.loading = !0, this.error = null;
      try {
        const [u, c, p, b] = await Promise.all([
          Rn.getItemtree(
            this.currentMeasure,
            r,
            e,
            s
          ),
          Rn.getLocationtree(
            this.currentMeasure,
            r,
            e,
            s
          ),
          Rn.getCustomertree(
            this.currentMeasure,
            r,
            e,
            s
          ),
          Rn.getForecastDetails(
            this.currentMeasure,
            r,
            e,
            s
          )
        ]);
        return this.processItemTree(u), this.processLocationTree(c), this.processCustomerTree(p), this.processForecastDetails(b), { itemResult: u, locationResult: c, customerResult: p, detailsResult: b };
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
      const { loading: e, backendError: s, responseData: u } = r;
      if (this.loading = e, s)
        throw this.setError({
          title: _e("Error"),
          message: _e("API Error"),
          details: "",
          type: "error"
        }), new Error(s.value.message || _e("API Error"));
      if (u.value) {
        const c = Ke(u.value);
        if (c.length === 0) {
          this.itemTree = c;
          return;
        }
        this.treeBuckets = c[0].values.map((p) => p.bucketname), c[0].lvl === 0 && (this.item.Name = c[0].item, c[0].children && (this.treeExpansion.item[0].add(c[0].item), c[0].expanded = 1)), this.itemTree = c;
      }
    },
    // Extract processing logic for location tree
    processLocationTree(r) {
      const { loading: e, backendError: s, responseData: u } = r;
      if (this.loading = e, s)
        throw this.setError({
          title: _e("Error"),
          message: _e("API Error"),
          details: "",
          type: "error"
        }), new Error(s.value.message || _e("API Error"));
      if (u.value) {
        const c = Ke(u.value);
        c.length > 0 && (this.treeBuckets = c[0].values.map((p) => p.bucketname)), c[0] && c[0].lvl === 0 && (this.location.Name = c[0].location, c[0].children && (this.treeExpansion.location[0].add(c[0].location), c[0].expanded = 1)), this.locationTree = c;
      }
    },
    // Extract processing logic for customer tree
    processCustomerTree(r) {
      const { loading: e, backendError: s, responseData: u } = r;
      if (this.loading = e, s)
        throw this.setError({
          title: _e("Error"),
          message: _e("API Error"),
          details: "",
          type: "error"
        }), new Error(s.value.message || _e("API Error"));
      if (u.value) {
        const c = Ke(u.value);
        c.length > 0 && (this.treeBuckets = c[0].values.map((p) => p.bucketname)), c[0] && c[0].lvl === 0 && (this.customer.Name = c[0].customer, c[0].children && (this.treeExpansion.customer[0].add(c[0].customer), c[0].expanded = 1)), this.customerTree = c;
      }
    },
    // Extract processing logic for forecast details
    processForecastDetails(r) {
      const { loading: e, backendError: s, responseData: u } = r;
      this.loading = e;
      const c = _s.global.t;
      if (s)
        throw this.setError({
          title: c("Error"),
          message: c("API Error"),
          details: "",
          type: "error"
        }), new Error(s.value.message || c("API Error"));
      if (u.value) {
        const p = Ke(u.value);
        if (this.item.update(p.attributes.item), this.itemTree[0] && this.itemTree[0].item === this.item.Name) {
          const b = p.attributes.item.find(
            (_) => [c("Description").toLowerCase(), "description"].includes(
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
    async setItemLocationCustomer(r, e, s, u, c = !1) {
      let p = [];
      const b = e.Name;
      this[r].Name = b, this[r].Description = e.Description;
      const _ = this.currentSequence.split("").map((O) => O === "I" ? "item" : O === "L" ? "location" : "customer");
      let v = !1;
      const E = { item: null, location: null, customer: null }, M = { item: null, location: null, customer: null };
      for (let O of _) {
        if (v) {
          const A = _.slice(_.indexOf(O));
          if (A.length > 0) {
            const J = A.map((B) => {
              switch (B) {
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
            }), it = await Promise.all(J);
            for (let B = 0; B < A.length; B++) {
              const nt = A[B];
              nt === "item" ? this.processItemTree(it[B]) : nt === "location" ? this.processLocationTree(it[B]) : nt === "customer" && this.processCustomerTree(it[B]);
            }
            v = !1;
          }
        }
        E[O] = this[O].Name, O === r ? (v = !0, M[O] = b) : M[O] = this[O].Name;
      }
      if (!c) {
        this.treeExpansion[r][u].delete(b), await this.getForecastDetails(
          M.item,
          M.location,
          M.customer
        );
        return;
      }
      if (s) {
        let O = 0;
        switch (r) {
          case "item": {
            O = this.itemTree.findIndex((A) => A.item === b) + 1, p = await this.getItemtree(
              M.item,
              M.location,
              M.customer
            ), this.itemTree.splice(O, 0, ...p), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.item,
              u
            ) || (this.treeExpansion.item[u] = /* @__PURE__ */ new Set()), this.treeExpansion.item[u].add(b);
            break;
          }
          case "location":
            O = this.locationTree.findIndex((A) => A.location === b) + 1, p = await this.getLocationtree(
              M.item,
              M.location,
              M.customer
            ), this.locationTree.splice(O, 0, ...p), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.location,
              u
            ) || (this.treeExpansion.location[u] = /* @__PURE__ */ new Set()), this.treeExpansion.location[u].add(b);
            break;
          case "customer":
            O = this.customerTree.findIndex((A) => A.customer === b) + 1, p = await this.getCustomertree(
              M.item,
              M.location,
              M.customer
            ), this.customerTree.splice(O, 0, ...p), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.customer,
              u
            ) || (this.treeExpansion.customer[u] = /* @__PURE__ */ new Set()), this.treeExpansion.customer[u].add(b);
            break;
        }
      }
      await this.getForecastDetails(
        M.item,
        M.location,
        M.customer
      ), await this.savePreferences();
    },
    async getItemtree(r = null, e = null, s = null) {
      this.loading = !0, this.error = null;
      try {
        const u = await Rn.getItemtree(
          this.currentMeasure,
          r,
          e,
          s
        ), { loading: c, backendError: p, responseData: b } = u;
        if (this.loading = c, p)
          throw this.setError({
            title: _e("Error"),
            message: _e("API Error"),
            details: "",
            type: "error"
          }), new Error(p.value.message || _e("API Error"));
        if (b.value) {
          const _ = Ke(b.value);
          return _.length === 0 || (this.treeBuckets = _[0].values.map((v) => v.bucketname), _[0].lvl === 0 && (this.item.Name = _[0].item, _[0].children && (this.treeExpansion.item[0].add(_[0].item), _[0].expanded = 1))), _;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (u) {
        throw console.error("API Error:", u), this.error = u.message, u;
      } finally {
        this.loading = !1;
      }
    },
    async getLocationtree(r = null, e = null, s = null) {
      this.error = null;
      try {
        const u = await Rn.getLocationtree(
          this.currentMeasure,
          r,
          e,
          s
        ), { loading: c, backendError: p, responseData: b } = u;
        if (this.loading = c, p)
          throw this.setError({
            title: _e("Error"),
            message: _e("API Error"),
            details: "",
            type: "error"
          }), new Error(p.value.message || _e("API Error"));
        if (b.value) {
          const _ = Ke(b.value);
          return _.length > 0 && (this.treeBuckets = _[0].values.map((v) => v.bucketname)), _[0].lvl === 0 && (this.location.Name = _[0].location, _[0].children && (this.treeExpansion.location[0].add(_[0].location), _[0].expanded = 1)), _;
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
    async getCustomertree(r = null, e = null, s = null) {
      this.error = null;
      try {
        const u = await Rn.getCustomertree(
          this.currentMeasure,
          r,
          e,
          s
        ), { loading: c, backendError: p, responseData: b } = u;
        if (this.loading = c, p)
          throw this.setError({
            title: _e("Error"),
            message: _e("API Error"),
            details: "",
            type: "error"
          }), new Error(p.value.message || _e("API Error"));
        if (b.value) {
          const _ = Ke(b.value);
          return _.length > 0 && (this.treeBuckets = _[0].values.map((v) => v.bucketname)), _[0].lvl === 0 && (this.customer.Name = _[0].customer, _[0].children && (this.treeExpansion.customer[0].add(_[0].customer), _[0].expanded = 1)), _;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (u) {
        throw console.error("API Error:", u), this.error = u.message, u;
      } finally {
        this.loading = !1;
      }
    },
    async getForecastDetails(r = null, e = null, s = null) {
      this.error = null;
      const u = _s.global.t;
      try {
        const c = await Rn.getForecastDetails(
          this.currentMeasure,
          r,
          e,
          s
        ), { loading: p, backendError: b, responseData: _ } = c;
        if (this.loading = p, b)
          throw this.setError({
            title: u("Error"),
            message: u("API Error"),
            details: "",
            type: "error"
          }), new Error(b.value.message || u("API Error"));
        if (_.value) {
          const v = Ke(_.value);
          if (this.item.update(v.attributes.item), this.itemTree[0].item === this.item.Name) {
            const E = v.attributes.item.find(
              (M) => [u("Description").toLowerCase(), "description"].includes(
                M[0].toLowerCase()
              )
            );
            E && (this.itemTree[0].description = E[1]);
          }
          return this.location.update(v.attributes.location), this.customer.update(v.attributes.customer), this.comments = v.comments, this.buckets = v.forecast, this.forecastAttributes.forecastmethod = v.attributes.forecast.forecastmethod, this.forecastAttributes.oldForecastmethod = v.attributes.forecast.forecastmethod, this.forecastAttributes.forecast_out_method = v.attributes.forecast.forecast_out_method, this.forecastAttributes.forecast_out_smape = v.attributes.forecast.forecast_out_smape, this.currency.length = 0, this.currency.push(...v.attributes.currency), v;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (c) {
        throw console.error("API Error:", c), this.error = c.message, c;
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
        ), u = /* @__PURE__ */ new Date(
          this.buckets[e].enddate.replace(" ", "T") + "Z"
        ), c = new Date(this.editForm.startDate), p = new Date(this.editForm.endDate);
        if (s.getTime() < p.getTime() && u.getTime() > c.getTime() && r.push(parseInt(e)), s > p) break;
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
      const s = this.buckets[r], u = new Date(s.startdate), c = new Date(s.enddate), p = new Date(
        Math.round(
          u.getTime() + (c.getTime() - u.getTime()) / 2
        ) - 365 * 24 * 3600 * 1e3 * e
      );
      for (const [b, _] of this.buckets.entries()) {
        const v = new Date(_.startdate), E = new Date(_.enddate);
        if (p >= v && p < E)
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
        const u = this.getBucket(r, 1);
        if (u >= 0 && this.buckets[u]) {
          const c = this.getBaseMeasureName(e);
          u in this.bucketChanges ? this.bucketChanges[u][c] = s : this.bucketChanges[u] = {
            bucket: this.buckets[u].bucket,
            [c]: s
          };
        }
      } else if (e.endsWith("2ago")) {
        const u = this.getBucket(r, 2);
        if (u >= 0 && this.buckets[u]) {
          const c = this.getBaseMeasureName(e);
          u in this.bucketChanges ? this.bucketChanges[u][c] = s : this.bucketChanges[u] = {
            bucket: this.buckets[u].bucket,
            [c]: s
          };
        }
      } else if (e.endsWith("3ago")) {
        const u = this.getBucket(r, 3);
        if (u >= 0 && this.buckets[u]) {
          const c = this.getBaseMeasureName(e);
          u in this.bucketChanges ? this.bucketChanges[u][c] = s : this.bucketChanges[u] = {
            bucket: this.buckets[u].bucket,
            [c]: s
          };
        }
      }
    },
    applyForecastChanges: function() {
      const r = this.editForm.selectedMeasure.name, e = r === "forecastoverride" ? "forecasttotal" : r, s = this.editForm.selectedMeasure.discrete;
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
              e,
              s ? Math.round(
                parseInt(this.buckets[u][e]) + this.editForm.increaseBy
              ) : parseFloat(this.buckets[u][e]) + this.editForm.increaseBy
            ), r === "forecastoverride" && this.logChange(
              u,
              "forecastoverride",
              this.buckets[u][e]
            );
            break;
          }
          case "increasePercent": {
            const c = 1 + this.editForm.increaseByPercent / 100;
            this.logChange(
              u,
              e,
              s ? Math.round(this.buckets[u][e] * c) : this.buckets[u][e] * c
            ), r === "forecastoverride" && this.logChange(
              u,
              "forecastoverride",
              this.buckets[u][e]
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
      var u, c;
      this.loading = !0, this.clearError();
      let e = Object.values(Ke(this.bucketChanges));
      e.forEach((p) => {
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
        buckets: e,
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
        const p = await Rn.postForecastDetails(s), { loading: b, backendError: _, responseData: v } = p;
        if (this.loading = b, _)
          throw this.setError({
            title: _e("API Error"),
            message: _e("Error in forecast changes"),
            details: "",
            type: "error"
          }), new Error(
            _.value.message || "API Error in forecast changes"
          );
        v.value ? await this.undo() : console.warn("Forecast changes not saved");
      } catch (p) {
        this.setError({
          title: _e("Error"),
          message: _e("Unable to apply forecast changes"),
          details: ((c = (u = p.response) == null ? void 0 : u.data) == null ? void 0 : c.message) || p.message,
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
        const s = await Rn.savePreferences({
          "freppledb.forecast.planning": this.preferences
        }), { loading: u, backendError: c, responseData: p } = s;
        if (this.loading = u, c)
          throw new Error(c.value.message || _e("API Error"));
        p.value || console.warn("Preferences not saved");
      } catch (s) {
        this.setError({
          title: _e("Error"),
          message: _e("Unable to save preferences"),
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
}), i1 = ["id"], o1 = { class: "card-header" }, s1 = {
  class: "card-title text-capitalize mb-0",
  translate: ""
}, a1 = {
  class: "card-body ps-0 pe-0 pt-2 pb-2 scrollbar",
  style: { overflow: "auto" }
}, l1 = { class: "" }, u1 = ["id"], c1 = { class: "d-flex w-100" }, f1 = { class: "w-100 d-flex justify-content-end text-start" }, d1 = ["onClick"], h1 = {
  key: 0,
  class: "ms-auto d-flex justify-content-end text-start"
}, p1 = {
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
    }), s = zn(), u = r, c = Oe(
      () => u.panelid === "I" ? s.itemTree : u.panelid === "L" ? s.locationTree : s.customerTree
    ), p = u.panelid === "I" ? "item" : u.panelid === "L" ? "location" : "customer", b = Oe(() => s.dataRowHeight || 240);
    function _(E, M) {
      s.setItemLocationCustomer(
        E,
        {
          Name: c.value[M][E],
          Description: c.value[M].description
        },
        c.value[M].children,
        c.value[M].lvl,
        c.value[M].expanded === 0
      ), c.value[M].children && v(M);
    }
    function v(E) {
      c.value[E].expanded = c.value[E].expanded === 1 ? 0 : 1;
      const M = c.value[E].expanded === 1;
      let O = 0;
      for (let A = E + 1; A < c.value.length && !(c.value[A].lvl < c.value[E].lvl + 1); A++)
        c.value[A].lvl > c.value[E].lvl + 1 && M || (M ? c.value[A].visible = M : O++);
      O > 0 && c.value.splice(E + 1, O);
    }
    return (E, M) => {
      const O = Xi("tooltip");
      return gt(), wt("div", {
        class: "card",
        style: Bi([{ height: b.value - 31 + "px" }, { "min-height": "100px", "max-height": "50vh" }]),
        id: U(p) + "panel"
      }, [
        z("div", o1, [
          z("h5", s1, [
            z("span", null, vt(U(e)(U(p))), 1)
          ])
        ]),
        z("div", a1, [
          z("div", l1, [
            z("div", {
              id: U(p) + "table"
            }, [
              z("div", c1, [
                z("div", f1, [
                  (gt(!0), wt(Le, null, vn(U(s).treeBuckets, (A) => (gt(), wt("span", {
                    key: A,
                    class: "numbervalues"
                  }, [
                    z("strong", null, [
                      z("small", null, vt(A), 1)
                    ])
                  ]))), 128))
                ])
              ]),
              (gt(!0), wt(Le, null, vn(c.value, (A, J) => (gt(), wt("div", {
                key: A[U(p)],
                class: tn([A[U(p)] === U(s)[U(p)].Name ? "bg-light" : "", "d-flex evtitemrow"]),
                onClick: (it) => _(U(p), J)
              }, [
                xn((gt(), wt("div", {
                  class: "overflow-hidden text-nowrap me-3",
                  style: Bi("padding-left: " + A.lvl * 13 + "px")
                }, [
                  M[0] || (M[0] = Ae("  ", -1)),
                  A.children && A.visible ? (gt(), wt("span", {
                    key: 0,
                    class: tn(["fa", A.expanded === 1 ? "fa-caret-down" : "fa-caret-right"])
                  }, null, 2)) : Gt("", !0),
                  Ae(" " + vt(A.visible ? A[U(p)] : "") + " ", 1),
                  U(s).showDescription && A.description ? (gt(), wt(Le, { key: 1 }, [
                    Ae("  - " + vt(A.description), 1)
                  ], 64)) : Gt("", !0)
                ], 4)), [
                  [O, A.description]
                ]),
                A.visible ? (gt(), wt("div", h1, [
                  (gt(!0), wt(Le, null, vn(A.values, (it) => (gt(), wt("span", {
                    key: it.bucketname,
                    class: "numbervalues"
                  }, vt(it.value), 1))), 128))
                ])) : Gt("", !0)
              ], 10, d1))), 128))
            ], 8, u1)
          ])
        ])
      ], 12, i1);
    };
  }
}, m1 = {
  __name: "CustomizeGrid",
  props: {
    show: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["close"],
  setup(r, { expose: e, emit: s }) {
    const { t: u } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), c = zn(), p = r, b = s, _ = Oe(() => Object.values(c.measures).filter(
      (rt) => !c.tableRows.includes(rt.name)
    ).sort((rt, $) => rt.label.localeCompare($.label))), v = Oe(() => c.tableRows.map((ot) => {
      var rt;
      return {
        name: ot,
        label: ((rt = c.measures[ot]) == null ? void 0 : rt.label) || ot
      };
    })), E = () => {
      const ot = document.getElementById("popup");
      ot && (ot.innerHTML = J(), window.showModal("popup"), fs(() => {
        it(), B();
      }));
    }, M = () => {
      window.hideModal("popup"), b("close");
    };
    let O = null, A = null;
    const J = () => `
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
      (ot) => `<li class="list-group-item" style="cursor: move; border: 0px;" data-value="${ot.name}">${ot.label}</li>`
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
                    ${v.value.map(
      (ot) => `<li class="list-group-item" style="cursor: move;; border: 0px;" data-value="${ot.name}">${ot.label}</li>`
    ).join("")}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div class="row mt-3">
            <div class="col-12">
              <input class="form-check-input" type="checkbox" id="showdescription" ${c.showDescription ? "checked" : ""}>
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
  `, it = () => {
      const ot = document.getElementById("selected-measures"), rt = document.getElementById("available-measures");
      ot && rt && window.Sortable && (O && O.destroy(), A && A.destroy(), O = window.Sortable.create(ot, {
        group: {
          name: "measures",
          put: ["available-measures"]
        },
        animation: 100,
        onAdd: () => nt(),
        onSort: () => nt()
      }), A = window.Sortable.create(rt, {
        group: {
          name: "available-measures",
          put: ["measures"]
        },
        animation: 100,
        onAdd: () => nt()
      }));
    }, B = () => {
      const ot = document.getElementById("customize-close");
      ot && ot.addEventListener("click", M);
      const rt = document.getElementById("cancelCustbutton");
      rt && rt.addEventListener("click", M);
      const $ = document.getElementById("resetCustbutton");
      $ && $.addEventListener("click", I);
      const Q = document.getElementById("okCustbutton");
      Q && Q.addEventListener("click", tt);
      const dt = document.getElementById("showdescription");
      dt && dt.addEventListener("change", N);
    }, nt = () => {
      const ot = document.getElementById("selected-measures");
      if (ot) {
        const rt = [];
        ot.querySelectorAll("li").forEach(($) => {
          const Q = $.getAttribute("data-value");
          Q && rt.push(Q);
        }), c.tableRows = rt;
      }
    }, N = (ot) => {
      c.showDescription = ot.target.checked, c.preferences.showdescription = ot.target.checked;
    }, I = () => {
      const ot = [];
      Object.keys(c.measures).forEach((rt) => {
        const $ = c.measures[rt];
        $.initially_hidden !== !0 && ($.mode_future !== "hidden" || $.mode_past !== "hidden") && ot.push(rt);
      }), c.tableRows = ot, c.showDescription = event.target.checked, G(() => {
        window.location.reload();
      });
    }, tt = () => {
      nt(), G(() => {
        window.location.reload();
      });
    }, G = (ot) => {
      c.savePreferences().then(() => {
        M(), ot && ot();
      }).catch(() => {
        M(), ot && ot();
      });
    };
    return jr(
      () => p.show,
      (ot) => {
        ot && E();
      }
    ), yl(() => {
      O && O.destroy(), A && A.destroy();
    }), e({
      showModal: E
    }), () => {
    };
  }
}, g1 = { class: "row mb-1" }, b1 = { class: "col-auto" }, _1 = { class: "dropdown d-inline w-auto" }, y1 = { class: "d-inline-block" }, v1 = {
  id: "selectseq",
  class: "form-control d-inline w-auto dropdown-toggle text-capitalize",
  name: "sequence",
  type: "button",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, w1 = { class: "dropdown-menu" }, E1 = { key: 0 }, S1 = { key: 1 }, k1 = { key: 2 }, x1 = { key: 3 }, C1 = { key: 4 }, M1 = { key: 5 }, A1 = { key: 6 }, T1 = { key: 7 }, R1 = { key: 8 }, O1 = { key: 9 }, N1 = { class: "dropdown d-inline w-auto" }, L1 = { class: "d-inline-block" }, P1 = ["value"], I1 = { class: "dropdown-menu" }, D1 = ["onClick"], F1 = {
  id: "toolicons",
  class: "col-auto ms-auto hor-align-right ver-align-middle"
}, $1 = {
  class: "d-inline-block",
  "data-bs-placement": "top"
}, z1 = {
  class: "dropdown-menu dropdown-menu-end",
  id: "favoritelist"
}, U1 = ["onClick"], B1 = { style: { float: "right" } }, j1 = ["onClick"], q1 = { class: "dropdown-item d-flex" }, H1 = { class: "row" }, V1 = {
  __name: "ForecastSelection",
  setup(r) {
    var rt;
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn(), u = { I: "item", L: "location", C: "customer" }, c = { I: e("item"), L: e("location"), C: e("customer") }, p = je(null), b = je(null), _ = je(!1), v = je(null), E = Oe(() => s.currentMeasure === null ? (s.setCurrentMeasure(s.preferences.measure || "nodata", !1), s.preferences.measure || "nodata") : s.currentMeasure), M = Oe(() => s.currentSequence === null ? (s.setCurrentSequence(s.preferences.sequence || "ILC", !1), s.preferences.sequence || "ILC") : s.currentSequence), O = je(
      Object.keys(((rt = s.preferences) == null ? void 0 : rt.favorites) ?? {}) || []
    ), A = Oe(() => s.dataRowHeight === null ? (s.setCurrentHeight(s.preferences.height || 240), s.preferences.height || 240) : s.dataRowHeight), J = Oe(() => Object.values(s.measures).sort(($, Q) => $.label.localeCompare(Q.label))), it = window.location.pathname.split("/editor/")[1] === "", B = () => window.grid.showBucket(), nt = () => {
      typeof window.url_prefix < "u" && (window.url = window.url_prefix + "/forecast/"), window.import_show("", void 0, !0);
    }, N = ($) => {
      $.preventDefault(), v.value && v.value.showModal();
    }, I = () => {
      "favorites" in s.preferences || (s.preferences.favorites = {});
      const $ = document.querySelector("#favoritename").value;
      $ !== "" && (s.preferences.favorites[$] = {
        measure: s.currentMeasure,
        sequence: s.currentSequence,
        rows: Ke(s.tableRows)
      }, s.savePreferences(), O.value.includes($) || O.value.push($));
    }, tt = ($) => {
      if (!($ in s.preferences.favorites)) return;
      const Q = s.preferences.favorites[$].measure, dt = s.preferences.favorites[$].sequence, ut = s.preferences.favorites[$].rows;
      s.setCurrentMeasure(Q), s.setCurrentSequence(dt), s.tableRows = ut;
    }, G = ($) => {
      delete s.preferences.favorites[$], s.savePreferences(), O.value = O.value.filter((Q) => Q !== $);
    }, ot = ($) => {
      if (!p.value) return;
      _.value = !0;
      const Q = $.clientY, dt = A.value, ut = (at) => {
        if (!_.value) return;
        const At = at.clientY - Q, Mt = dt + At, Pt = 150, It = window.innerHeight * 0.8;
        Mt >= Pt && Mt <= It && s.setCurrentHeight(Mt);
      }, Lt = () => {
        _.value = !1, document.removeEventListener("mousemove", ut), document.removeEventListener("mouseup", Lt), document.body.style.userSelect = "", document.body.style.cursor = "", s.savePreferences();
      };
      document.addEventListener("mousemove", ut), document.addEventListener("mouseup", Lt), document.body.style.userSelect = "none", document.body.style.cursor = "ns-resize", $.preventDefault();
    };
    return pd(() => {
      document.body.style.userSelect = "", document.body.style.cursor = "";
    }), ($, Q) => {
      const dt = Xi("tooltip");
      return gt(), wt("div", null, [
        z("div", g1, [
          z("div", b1, [
            z("div", _1, [
              xn((gt(), wt("span", y1, [
                z("button", v1, [
                  Ae(vt(c[M.value[0]]) + vt(M.value.length > 1 ? "," : "") + " " + vt(c[M.value[1]]) + vt(M.value.length > 2 ? "," : "") + " " + vt(c[M.value[2]]) + "  ", 1),
                  Q[17] || (Q[17] = z("span", { class: "caret" }, null, -1))
                ]),
                z("ul", w1, [
                  z("li", null, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[0] || (Q[0] = (ut) => U(s).setCurrentSequence("ILC"))
                    }, vt(U(e)(u.I)) + ", " + vt(U(e)(u.L)) + ", " + vt(U(e)(u.C)), 1)
                  ]),
                  it ? (gt(), wt("li", E1, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[1] || (Q[1] = (ut) => U(s).setCurrentSequence("LIC"))
                    }, vt(U(e)(u.L)) + ", " + vt(U(e)(u.I)) + ", " + vt(U(e)(u.C)), 1)
                  ])) : Gt("", !0),
                  it ? (gt(), wt("li", S1, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[2] || (Q[2] = (ut) => U(s).setCurrentSequence("CLI"))
                    }, vt(U(e)(u.C)) + ", " + vt(U(e)(u.L)) + ", " + vt(U(e)(u.I)), 1)
                  ])) : Gt("", !0),
                  z("li", null, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[3] || (Q[3] = (ut) => U(s).setCurrentSequence("ICL"))
                    }, vt(U(e)(u.I)) + ", " + vt(U(e)(u.C)) + ", " + vt(U(e)(u.L)), 1)
                  ]),
                  it ? (gt(), wt("li", k1, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[4] || (Q[4] = (ut) => U(s).setCurrentSequence("LCI"))
                    }, vt(U(e)(u.L)) + ", " + vt(U(e)(u.C)) + ", " + vt(U(e)(u.I)), 1)
                  ])) : Gt("", !0),
                  it ? (gt(), wt("li", x1, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[5] || (Q[5] = (ut) => U(s).setCurrentSequence("CIL"))
                    }, vt(U(e)(u.C)) + ", " + vt(U(e)(u.I)) + ", " + vt(U(e)(u.L)), 1)
                  ])) : Gt("", !0),
                  z("li", null, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[6] || (Q[6] = (ut) => U(s).setCurrentSequence("IL"))
                    }, vt(U(e)(u.I)) + ", " + vt(U(e)(u.L)), 1)
                  ]),
                  it ? (gt(), wt("li", C1, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[7] || (Q[7] = (ut) => U(s).setCurrentSequence("LI"))
                    }, vt(U(e)(u.L)) + ", " + vt(U(e)(u.I)), 1)
                  ])) : Gt("", !0),
                  z("li", null, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[8] || (Q[8] = (ut) => U(s).setCurrentSequence("IC"))
                    }, vt(U(e)(u.I)) + ", " + vt(U(e)(u.C)), 1)
                  ]),
                  it ? (gt(), wt("li", M1, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[9] || (Q[9] = (ut) => U(s).setCurrentSequence("CI"))
                    }, vt(U(e)(u.C)) + ", " + vt(U(e)(u.I)), 1)
                  ])) : Gt("", !0),
                  it ? (gt(), wt("li", A1, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[10] || (Q[10] = (ut) => U(s).setCurrentSequence("LC"))
                    }, vt(U(e)(u.L)) + ", " + vt(U(e)(u.C)), 1)
                  ])) : Gt("", !0),
                  it ? (gt(), wt("li", T1, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[11] || (Q[11] = (ut) => U(s).setCurrentSequence("CL"))
                    }, vt(U(e)(u.C)) + ", " + vt(U(e)(u.L)), 1)
                  ])) : Gt("", !0),
                  z("li", null, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[12] || (Q[12] = (ut) => U(s).setCurrentSequence("I"))
                    }, vt(U(e)(u.I)), 1)
                  ]),
                  it ? (gt(), wt("li", R1, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[13] || (Q[13] = (ut) => U(s).setCurrentSequence("L"))
                    }, vt(U(e)(u.L)), 1)
                  ])) : Gt("", !0),
                  it ? (gt(), wt("li", O1, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Q[14] || (Q[14] = (ut) => U(s).setCurrentSequence("C"))
                    }, vt(U(e)(u.C)), 1)
                  ])) : Gt("", !0)
                ])
              ])), [
                [dt, U(e)("Select panel sequence")]
              ])
            ]),
            Q[19] || (Q[19] = Ae("    ", -1)),
            z("div", N1, [
              xn((gt(), wt("span", L1, [
                z("button", {
                  id: "selectmeasure",
                  class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
                  name: "measure",
                  value: $.measure,
                  type: "button",
                  "data-bs-toggle": "dropdown",
                  "aria-expanded": "false"
                }, [
                  Ae(vt(U(e)(U(s).measures[E.value].label)) + "  ", 1),
                  Q[18] || (Q[18] = z("span", { class: "caret" }, null, -1))
                ], 8, P1),
                z("ul", I1, [
                  (gt(!0), wt(Le, null, vn(J.value, (ut) => (gt(), wt("li", {
                    key: ut.name
                  }, [
                    ut.computed ? Gt("", !0) : (gt(), wt("a", {
                      key: 0,
                      href: "#",
                      class: "dropdown-item text-capitalize",
                      onClick: (Lt) => U(s).setCurrentMeasure(ut.name)
                    }, vt(U(e)(ut.label)), 9, D1))
                  ]))), 128))
                ])
              ])), [
                [dt, U(e)("Select panel measure")]
              ])
            ])
          ]),
          z("div", F1, [
            z("div", null, [
              xn((gt(), wt("button", {
                type: "button",
                class: "btn btn-sm btn-primary me-1",
                onClick: B,
                "data-bs-placement": "top"
              }, [...Q[20] || (Q[20] = [
                z("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [dt, U(e)("set time horizon")]
              ]),
              xn((gt(), wt("span", $1, [
                Q[21] || (Q[21] = z("button", {
                  type: "button",
                  class: "btn btn-sm btn-primary me-1",
                  "data-bs-toggle": "dropdown",
                  "aria-haspopup": "true",
                  "aria-expanded": "false"
                }, [
                  z("span", { class: "fa fa-star" })
                ], -1)),
                z("ul", z1, [
                  (gt(!0), wt(Le, null, vn(O.value, (ut) => (gt(), wt("li", { key: ut }, [
                    z("a", {
                      class: "dropdown-item",
                      onClick: (Lt) => tt(ut)
                    }, [
                      Ae(vt(ut) + " ", 1),
                      z("div", B1, [
                        z("span", {
                          class: "fa fa-trash-o",
                          onClick: (Lt) => G(ut)
                        }, null, 8, j1)
                      ])
                    ], 8, U1)
                  ]))), 128)),
                  z("li", null, [
                    z("a", q1, [
                      z("button", {
                        id: "favoritesave",
                        onClick: Q[15] || (Q[15] = (ut) => I()),
                        type: "button",
                        class: "flex-fill btn btn-primary btn-sm me-1 text-capitalize aaa"
                      }, vt(U(e)("save")), 1),
                      z("input", {
                        class: "form-control form-control-sm",
                        id: "favoritename",
                        onInput: Q[16] || (Q[16] = (...ut) => $.checkFavorite && $.checkFavorite(...ut)),
                        type: "text",
                        size: "15"
                      }, null, 32)
                    ])
                  ])
                ])
              ])), [
                [dt, U(e)("Bookmark your favorite report configurations")]
              ]),
              xn((gt(), wt("button", {
                type: "button",
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: nt,
                "data-bs-placement": "top"
              }, [...Q[22] || (Q[22] = [
                z("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [dt, U(e)("Import CSV or Excel file")]
              ]),
              xn((gt(), wt("button", {
                type: "button",
                class: "btn btn-sm btn-primary me-1",
                onClick: N,
                "data-bs-placement": "top"
              }, [...Q[23] || (Q[23] = [
                z("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [dt, U(e)("Customize")]
              ])
            ])
          ])
        ]),
        M.value && E.value && A.value ? (gt(), wt("div", {
          key: 0,
          class: "row resizable",
          id: "data-row",
          style: Bi([{ "max-height": "50vh", "min-height": "150px" }, { height: A.value - 31 + "px" }]),
          ref_key: "resizableContainer",
          ref: p
        }, [
          (gt(!0), wt(Le, null, vn(M.value, (ut) => (gt(), wt("div", {
            class: tn({
              "col-sm-12": M.value.length === 1,
              "col-sm-6": M.value.length === 2,
              "col-sm-4": M.value.length === 3
            }),
            key: ut
          }, [
            z("div", null, [
              ut ? (gt(), Dn(p1, {
                key: 0,
                panelid: ut
              }, null, 8, ["panelid"])) : Gt("", !0)
            ])
          ], 2))), 128))
        ], 4)) : Gt("", !0),
        z("div", H1, [
          z("div", {
            id: "resize-handle",
            ref_key: "resizeHandle",
            ref: b,
            class: "fa fa-bars handle col",
            style: { display: "block", "text-align": "center", clear: "both", "touch-action": "none" },
            onMousedown: ot
          }, null, 544)
        ]),
        tr(m1, {
          ref_key: "customizeGridRef",
          ref: v
        }, null, 512)
      ]);
    };
  }
}, W1 = { class: "card" }, Y1 = { class: "card-header" }, K1 = {
  class: "card-title text-capitalize mb-0",
  translate: ""
}, X1 = { class: "" }, G1 = { class: "card-body" }, J1 = { class: "table-responsive" }, Q1 = { class: "table table-borderless table-sm table-hover" }, Z1 = {
  key: 0,
  style: { width: "100px", "white-space": "nowrap" }
}, t3 = { key: 1 }, e3 = {
  key: 2,
  style: { width: "100px", "white-space": "nowrap" }
}, n3 = { key: 3 }, r3 = {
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
    }), u = zn(), c = r, p = c.panelid === "I" ? "item" : c.panelid === "L" ? "location" : "customer";
    return (b, _) => (gt(), wt("div", W1, [
      z("div", Y1, [
        z("h5", K1, [
          z("span", X1, vt(U(e)(U(p))), 1)
        ])
      ]),
      z("div", G1, [
        z("div", J1, [
          z("table", Q1, [
            z("tbody", null, [
              (gt(!0), wt(Le, null, vn(U(u)[U(p)], (v, E) => (gt(), wt("tr", { key: E }, [
                E === "Name" && (U(s) === "en" || U(s) === "de") ? (gt(), wt("td", Z1, vt(E) + ": ", 1)) : Gt("", !0),
                E === "Name" && (U(s) === "en" || U(s) === "de") ? (gt(), wt("td", t3, vt(v), 1)) : Gt("", !0),
                E !== "Name" ? (gt(), wt("td", e3, vt(E) + ": ", 1)) : Gt("", !0),
                E !== "Name" ? (gt(), wt("td", n3, vt(v), 1)) : Gt("", !0)
              ]))), 128))
            ])
          ])
        ])
      ])
    ]));
  }
}, i3 = { class: "attributes-tab row" }, o3 = {
  __name: "AttributesTab",
  setup(r) {
    const e = zn(), s = Oe(() => e.currentSequence);
    return (u, c) => (gt(), wt("div", i3, [
      (gt(!0), wt(Le, null, vn(s.value, (p) => (gt(), wt("div", {
        class: "col-sm-4",
        key: p
      }, [
        z("div", null, [
          p ? (gt(), Dn(r3, {
            key: 0,
            panelid: p
          }, null, 8, ["panelid"])) : Gt("", !0)
        ])
      ]))), 128))
    ]));
  }
}, s3 = { class: "card" }, a3 = { class: "card-header" }, l3 = { class: "card-title text-capitalize mb-0" }, u3 = { class: "" }, c3 = { class: "card-body" }, f3 = { style: { "vertical-align": "top", padding: "15px" } }, d3 = ["disabled"], h3 = { class: "" }, p3 = { class: "mb-3 pristine valid" }, m3 = {
  class: "dropdown",
  style: { display: "inline-block" }
}, g3 = {
  type: "button",
  class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
  "data-bs-toggle": "dropdown",
  id: "editmeasure",
  name: "editmeasure",
  "aria-haspopup": "true",
  "aria-expanded": "false",
  style: { "min-width": "200px" }
}, b3 = {
  class: "dropdown-menu",
  "aria-labelledby": "editmeasure"
}, _3 = ["onClick"], y3 = { class: "ng-binding ng-scope" }, v3 = ["value"], w3 = ["value", "min"], E3 = { class: "radio mb-3" }, S3 = ["checked", "value"], k3 = ["value"], x3 = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, C3 = {
  key: 0,
  class: "radio mb-3"
}, M3 = ["checked"], A3 = ["value"], T3 = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, R3 = {
  key: 1,
  class: "radio mb-3"
}, O3 = ["checked"], N3 = ["value"], L3 = {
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
    }), s = zn();
    let u = je(!1);
    const c = je({
      setTo: "",
      increaseBy: "",
      increaseByPercent: ""
    }), p = Oe(() => Object.values(s.measures).filter((B) => B.editable).sort((B, nt) => B.label.localeCompare(nt.label)));
    Ki(() => {
      var B;
      p.value.length > 0 && !((B = s.editForm.selectedMeasure) != null && B.label) && (s.editForm.selectedMeasure = p.value[0]), s.editForm.mode = "set";
    });
    function b(B, nt) {
      return Jo(nt) ? (c.value[B] = "", !0) : (c.value[B] = "Please enter a valid number", !1);
    }
    function _(B) {
      s.setEditFormValues("selectedMeasure", B), it();
    }
    function v(B) {
      s.setEditFormValues("startDate", B.target.value), it();
    }
    function E(B) {
      s.setEditFormValues("endDate", B.target.value), it();
    }
    function M(B) {
      s.setEditFormValues("mode", B), it();
    }
    const O = El((B, nt) => {
      var N, I;
      nt !== "" && (((N = s.editForm.selectedMeasure) == null ? void 0 : N.formatter) === "number" || ((I = s.editForm.selectedMeasure) == null ? void 0 : I.formatter) === "currency" ? (b(B, nt), s.setEditFormValues(B, parseFloat(nt))) : s.setEditFormValues(B, nt), it());
    }, 300);
    function A(B, nt) {
      O(B, nt);
    }
    function J() {
      s.applyForecastChanges();
    }
    function it() {
      var N;
      if (((N = s.editForm.selectedMeasure) == null ? void 0 : N.label) === void 0) {
        u.value = !1;
        return;
      }
      let B = !1;
      switch (s.editForm.mode) {
        case "set":
          B = Jo(s.editForm.setTo) && parseFloat(s.editForm.setTo) >= 0;
          break;
        case "increase":
          B = Jo(s.editForm.increaseBy);
          break;
        case "increasePercent":
          B = Jo(s.editForm.increaseByPercent);
          break;
        default:
          B = !1;
          break;
      }
      const nt = Object.values(c.value).some(
        (I) => I !== ""
      );
      u.value = B && !nt, s.preselectedBucketIndexes.value = s.getBucketIndexesFromFormDates();
    }
    return (B, nt) => {
      var N, I, tt, G, ot;
      return gt(), wt("div", s3, [
        z("div", a3, [
          z("h5", l3, [
            z("span", u3, vt(U(e)("edit")), 1)
          ])
        ]),
        z("div", c3, [
          z("table", null, [
            z("tbody", null, [
              z("tr", null, [
                z("td", f3, [
                  z("button", {
                    id: "applyedit",
                    type: "submit",
                    onClick: nt[0] || (nt[0] = (rt) => J()),
                    class: "btn btn-primary",
                    disabled: !U(u)
                  }, [
                    z("span", h3, vt(U(e)("Apply")), 1)
                  ], 8, d3)
                ]),
                z("td", null, [
                  z("form", p3, [
                    Ae(vt(U(e)("Update")) + " ", 1),
                    z("div", m3, [
                      z("button", g3, [
                        Ae(vt(((N = U(s).editForm.selectedMeasure) == null ? void 0 : N.label) || U(e)("select measure")) + "  ", 1),
                        nt[10] || (nt[10] = z("span", { class: "caret" }, null, -1))
                      ]),
                      z("ul", b3, [
                        (gt(!0), wt(Le, null, vn(p.value, (rt) => (gt(), wt("li", {
                          key: rt.label
                        }, [
                          z("a", {
                            class: "dropdown-item",
                            onClick: ($) => _(rt),
                            href: "#"
                          }, [
                            z("span", y3, vt(rt.label), 1)
                          ], 8, _3)
                        ]))), 128))
                      ])
                    ]),
                    Ae("  " + vt(U(e)("from")) + "  ", 1),
                    z("input", {
                      id: "editstartdate",
                      type: "date",
                      class: "form-control d-inline w-auto pristine untouched valid not-empty",
                      value: U(s).editForm.startDate,
                      onInput: v
                    }, null, 40, v3),
                    Ae("  " + vt(U(e)("till")) + "  ", 1),
                    z("input", {
                      id: "editenddate",
                      type: "date",
                      class: "form-control d-inline w-auto pristine untouched valid not-empty",
                      value: U(s).editForm.endDate,
                      onInput: E,
                      min: U(s).editForm.startDate
                    }, null, 40, w3)
                  ]),
                  z("div", E3, [
                    z("label", null, [
                      z("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: U(s).editForm.mode === "set",
                        onChange: nt[1] || (nt[1] = (rt) => M("set")),
                        name: "optradio",
                        value: B.set
                      }, null, 40, S3),
                      Ae(" " + vt(U(e)("Set to")) + " ", 1),
                      z("input", {
                        id: "editset",
                        type: "text",
                        class: tn(["form-control d-inline pristine untouched valid empty", { "is-invalid": c.value.setTo }]),
                        value: U(s).editForm.setTo,
                        onInput: nt[2] || (nt[2] = (rt) => A("setTo", rt.target.value)),
                        onFocus: nt[3] || (nt[3] = (rt) => M("set")),
                        style: { width: "8rem" }
                      }, null, 42, k3)
                    ]),
                    c.value.setTo ? (gt(), wt("div", x3, vt(c.value.setTo), 1)) : Gt("", !0)
                  ]),
                  ((I = U(s).editForm.selectedMeasure) == null ? void 0 : I.formatter) == "number" || ((tt = U(s).editForm.selectedMeasure) == null ? void 0 : tt.formatter) == "currency" ? (gt(), wt("div", C3, [
                    z("label", null, [
                      z("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: U(s).editForm.mode === "increase",
                        onChange: nt[4] || (nt[4] = (rt) => M("increase")),
                        name: "optradio",
                        value: "increase"
                      }, null, 40, M3),
                      Ae(" " + vt(U(e)("Increase by")) + " ", 1),
                      z("input", {
                        type: "text",
                        class: tn(["form-control d-inline pristine untouched valid empty", { "is-invalid": c.value.increaseBy }]),
                        value: U(s).editForm.increaseBy,
                        onInput: nt[5] || (nt[5] = (rt) => A("increaseBy", rt.target.value)),
                        onFocus: nt[6] || (nt[6] = (rt) => M("increase")),
                        style: { width: "8rem" }
                      }, null, 42, A3)
                    ]),
                    c.value.increaseBy ? (gt(), wt("div", T3, vt(c.value.increaseBy), 1)) : Gt("", !0)
                  ])) : Gt("", !0),
                  ((G = U(s).editForm.selectedMeasure) == null ? void 0 : G.formatter) == "number" || ((ot = U(s).editForm.selectedMeasure) == null ? void 0 : ot.formatter) == "currency" ? (gt(), wt("div", R3, [
                    z("label", null, [
                      z("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: U(s).editForm.mode === "increasePercent",
                        onChange: nt[7] || (nt[7] = (rt) => M("increasePercent")),
                        name: "optradio",
                        value: "increasePercent"
                      }, null, 40, O3),
                      Ae(" " + vt(U(e)("Increase by")) + " ", 1),
                      z("input", {
                        type: "text",
                        class: tn(["form-control d-inline pristine untouched valid empty", {
                          "is-invalid": c.value.increaseByPercent
                        }]),
                        value: U(s).editForm.increaseByPercent,
                        onInput: nt[8] || (nt[8] = (rt) => A("increaseByPercent", rt.target.value)),
                        onFocus: nt[9] || (nt[9] = (rt) => M("increasePercent")),
                        style: { width: "3rem" }
                      }, null, 42, N3),
                      nt[11] || (nt[11] = Ae(" % ", -1))
                    ]),
                    c.value.increaseByPercent ? (gt(), wt("div", L3, vt(c.value.increaseByPercent), 1)) : Gt("", !0)
                  ])) : Gt("", !0)
                ])
              ])
            ])
          ])
        ])
      ]);
    };
  }
}, I3 = { class: "card" }, D3 = { class: "card-header" }, F3 = {
  class: "card-title mb-0 text-capitalize",
  "data-translate": ""
}, $3 = { class: "card-body" }, z3 = { class: "table table-borderless" }, U3 = { style: { "white-space": "nowrap" } }, B3 = {
  key: 0,
  class: "dropdown d-inline w-auto"
}, j3 = { class: "d-inline-block" }, q3 = {
  class: "dropdown-item text-capitalize",
  id: "automatic",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, H3 = {
  class: "dropdown-item text-capitalize",
  id: "constant",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, V3 = {
  class: "dropdown-item text-capitalize",
  id: "trend",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, W3 = {
  class: "dropdown-item text-capitalize",
  id: "seasonal",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, Y3 = {
  class: "dropdown-item text-capitalize",
  id: "intermittent",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, K3 = {
  class: "dropdown-item text-capitalize",
  id: "movingaverage",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, X3 = {
  class: "dropdown-item text-capitalize",
  id: "manual",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, G3 = { key: 0 }, J3 = {
  translate: "",
  style: { "white-space": "nowrap" }
}, Q3 = { class: "ng-binding" }, Z3 = { key: 1 }, tw = {
  translate: "",
  style: { "white-space": "nowrap" }
}, ew = { class: "ng-binding" }, nw = {
  __name: "ForecastParametersCard",
  setup(r) {
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn(), u = Oe(() => s.forecastAttributes);
    let c = Oe(
      () => u.value.oldForecastmethod !== u.value.forecastmethod
    );
    return (p, b) => {
      const _ = Xi("tooltip");
      return gt(), wt("div", I3, [
        z("div", D3, [
          z("h5", F3, [
            z("span", null, vt(U(e)("parameters")), 1)
          ])
        ]),
        z("div", $3, [
          z("table", z3, [
            z("tbody", null, [
              z("tr", null, [
                z("td", U3, [
                  z("span", null, vt(U(e)("Forecast method")), 1)
                ]),
                z("td", null, [
                  u.value.forecastmethod ? (gt(), wt("div", B3, [
                    xn((gt(), wt("span", j3, [
                      z("button", {
                        style: Bi(
                          U(c) ? "background-color: #ff5252 !important; box-shadow: none !important;" : ""
                        ),
                        class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
                        name: "forecastmethod",
                        id: "forecastmethodbutton",
                        "aria-expanded": "false",
                        type: "button",
                        "data-bs-toggle": "dropdown",
                        "data-bs-auto-close": "true"
                      }, vt(U(e)(u.value.forecastmethod)) + "   ", 5),
                      z("ul", {
                        class: tn([
                          u.value.forecastmethod === "aggregate" ? "d-none" : "",
                          "dropdown-menu"
                        ]),
                        "aria-labelledby": "forecastmethodbutton"
                      }, [
                        z("li", {
                          onClick: b[0] || (b[0] = (v) => U(s).setForecastMethod("automatic"))
                        }, [
                          z("a", q3, [
                            z("span", null, vt(U(e)("Automatic")), 1)
                          ])
                        ]),
                        z("li", {
                          onClick: b[1] || (b[1] = (v) => U(s).setForecastMethod("constant"))
                        }, [
                          z("a", H3, [
                            z("span", null, vt(U(e)("Constant")), 1)
                          ])
                        ]),
                        z("li", {
                          onClick: b[2] || (b[2] = (v) => U(s).setForecastMethod("trend"))
                        }, [
                          z("a", V3, [
                            z("span", null, vt(U(e)("Trend")), 1)
                          ])
                        ]),
                        z("li", {
                          onClick: b[3] || (b[3] = (v) => U(s).setForecastMethod("seasonal"))
                        }, [
                          z("a", W3, [
                            z("span", null, vt(U(e)("Seasonal")), 1)
                          ])
                        ]),
                        z("li", {
                          onClick: b[4] || (b[4] = (v) => U(s).setForecastMethod("intermittent"))
                        }, [
                          z("a", Y3, [
                            z("span", null, vt(U(e)("Intermittent")), 1)
                          ])
                        ]),
                        z("li", {
                          onClick: b[5] || (b[5] = (v) => U(s).setForecastMethod("moving average"))
                        }, [
                          z("a", K3, [
                            z("span", null, vt(U(e)("Moving average")), 1)
                          ])
                        ]),
                        z("li", {
                          onClick: b[6] || (b[6] = (v) => U(s).setForecastMethod("manual"))
                        }, [
                          z("a", X3, [
                            z("span", null, vt(U(e)("Manual")), 1)
                          ])
                        ])
                      ], 2)
                    ])), [
                      [
                        _,
                        U(e)(
                          "Select forecast method, only possible at single item/location/customer level"
                        )
                      ]
                    ])
                  ])) : Gt("", !0)
                ])
              ]),
              u.value.forecastmethod !== "aggregate" ? (gt(), wt("tr", G3, [
                z("td", J3, [
                  z("span", null, vt(U(e)("Selected forecast method")), 1)
                ]),
                z("td", Q3, vt(U(e)(u.value.forecast_out_method)), 1)
              ])) : Gt("", !0),
              u.value.forecastmethod !== "aggregate" ? (gt(), wt("tr", Z3, [
                z("td", tw, [
                  z("span", null, vt(U(e)("Estimated forecast error")), 1)
                ]),
                z("td", ew, vt(U(e)(u.value.forecast_out_smape)) + " % ", 1)
              ])) : Gt("", !0)
            ])
          ])
        ])
      ]);
    };
  }
};
function rw(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Ga = { exports: {} }, ad;
function iw() {
  return ad || (ad = 1, (function(r) {
    (function() {
      var e = {
        version: "3.5.17"
      }, s = [].slice, u = function(t) {
        return s.call(t);
      }, c = this.document;
      function p(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function b(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (c)
        try {
          u(c.documentElement.childNodes)[0].nodeType;
        } catch {
          u = function(n) {
            for (var i = n.length, o = new Array(i); i--; ) o[i] = n[i];
            return o;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), c)
        try {
          c.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var _ = this.Element.prototype, v = _.setAttribute, E = _.setAttributeNS, M = this.CSSStyleDeclaration.prototype, O = M.setProperty;
          _.setAttribute = function(n, i) {
            v.call(this, n, i + "");
          }, _.setAttributeNS = function(n, i, o) {
            E.call(this, n, i, o + "");
          }, M.setProperty = function(n, i, o) {
            O.call(this, n, i + "", o);
          };
        }
      e.ascending = A;
      function A(t, n) {
        return t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
      }
      e.descending = function(t, n) {
        return n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
      }, e.min = function(t, n) {
        var i = -1, o = t.length, a, l;
        if (arguments.length === 1) {
          for (; ++i < o; ) if ((l = t[i]) != null && l >= l) {
            a = l;
            break;
          }
          for (; ++i < o; ) (l = t[i]) != null && a > l && (a = l);
        } else {
          for (; ++i < o; ) if ((l = n.call(t, t[i], i)) != null && l >= l) {
            a = l;
            break;
          }
          for (; ++i < o; ) (l = n.call(t, t[i], i)) != null && a > l && (a = l);
        }
        return a;
      }, e.max = function(t, n) {
        var i = -1, o = t.length, a, l;
        if (arguments.length === 1) {
          for (; ++i < o; ) if ((l = t[i]) != null && l >= l) {
            a = l;
            break;
          }
          for (; ++i < o; ) (l = t[i]) != null && l > a && (a = l);
        } else {
          for (; ++i < o; ) if ((l = n.call(t, t[i], i)) != null && l >= l) {
            a = l;
            break;
          }
          for (; ++i < o; ) (l = n.call(t, t[i], i)) != null && l > a && (a = l);
        }
        return a;
      }, e.extent = function(t, n) {
        var i = -1, o = t.length, a, l, d;
        if (arguments.length === 1) {
          for (; ++i < o; ) if ((l = t[i]) != null && l >= l) {
            a = d = l;
            break;
          }
          for (; ++i < o; ) (l = t[i]) != null && (a > l && (a = l), d < l && (d = l));
        } else {
          for (; ++i < o; ) if ((l = n.call(t, t[i], i)) != null && l >= l) {
            a = d = l;
            break;
          }
          for (; ++i < o; ) (l = n.call(t, t[i], i)) != null && (a > l && (a = l), d < l && (d = l));
        }
        return [a, d];
      };
      function J(t) {
        return t === null ? NaN : +t;
      }
      function it(t) {
        return !isNaN(t);
      }
      e.sum = function(t, n) {
        var i = 0, o = t.length, a, l = -1;
        if (arguments.length === 1)
          for (; ++l < o; ) it(a = +t[l]) && (i += a);
        else
          for (; ++l < o; ) it(a = +n.call(t, t[l], l)) && (i += a);
        return i;
      }, e.mean = function(t, n) {
        var i = 0, o = t.length, a, l = -1, d = o;
        if (arguments.length === 1)
          for (; ++l < o; ) it(a = J(t[l])) ? i += a : --d;
        else
          for (; ++l < o; ) it(a = J(n.call(t, t[l], l))) ? i += a : --d;
        if (d) return i / d;
      }, e.quantile = function(t, n) {
        var i = (t.length - 1) * n + 1, o = Math.floor(i), a = +t[o - 1], l = i - o;
        return l ? a + l * (t[o] - a) : a;
      }, e.median = function(t, n) {
        var i = [], o = t.length, a, l = -1;
        if (arguments.length === 1)
          for (; ++l < o; ) it(a = J(t[l])) && i.push(a);
        else
          for (; ++l < o; ) it(a = J(n.call(t, t[l], l))) && i.push(a);
        if (i.length) return e.quantile(i.sort(A), 0.5);
      }, e.variance = function(t, n) {
        var i = t.length, o = 0, a, l, d = 0, f = -1, h = 0;
        if (arguments.length === 1)
          for (; ++f < i; )
            it(a = J(t[f])) && (l = a - o, o += l / ++h, d += l * (a - o));
        else
          for (; ++f < i; )
            it(a = J(n.call(t, t[f], f))) && (l = a - o, o += l / ++h, d += l * (a - o));
        if (h > 1) return d / (h - 1);
      }, e.deviation = function() {
        var t = e.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function B(t) {
        return {
          left: function(n, i, o, a) {
            for (arguments.length < 3 && (o = 0), arguments.length < 4 && (a = n.length); o < a; ) {
              var l = o + a >>> 1;
              t(n[l], i) < 0 ? o = l + 1 : a = l;
            }
            return o;
          },
          right: function(n, i, o, a) {
            for (arguments.length < 3 && (o = 0), arguments.length < 4 && (a = n.length); o < a; ) {
              var l = o + a >>> 1;
              t(n[l], i) > 0 ? a = l : o = l + 1;
            }
            return o;
          }
        };
      }
      var nt = B(A);
      e.bisectLeft = nt.left, e.bisect = e.bisectRight = nt.right, e.bisector = function(t) {
        return B(t.length === 1 ? function(n, i) {
          return A(t(n), i);
        } : t);
      }, e.shuffle = function(t, n, i) {
        (o = arguments.length) < 3 && (i = t.length, o < 2 && (n = 0));
        for (var o = i - n, a, l; o; )
          l = Math.random() * o-- | 0, a = t[o + n], t[o + n] = t[l + n], t[l + n] = a;
        return t;
      }, e.permute = function(t, n) {
        for (var i = n.length, o = new Array(i); i--; ) o[i] = t[n[i]];
        return o;
      }, e.pairs = function(t) {
        for (var n = 0, i = t.length - 1, o = t[0], a = new Array(i < 0 ? 0 : i); n < i; ) a[n] = [o, o = t[++n]];
        return a;
      }, e.transpose = function(t) {
        if (!(l = t.length)) return [];
        for (var n = -1, i = e.min(t, N), o = new Array(i); ++n < i; )
          for (var a = -1, l, d = o[n] = new Array(l); ++a < l; )
            d[a] = t[a][n];
        return o;
      };
      function N(t) {
        return t.length;
      }
      e.zip = function() {
        return e.transpose(arguments);
      }, e.keys = function(t) {
        var n = [];
        for (var i in t) n.push(i);
        return n;
      }, e.values = function(t) {
        var n = [];
        for (var i in t) n.push(t[i]);
        return n;
      }, e.entries = function(t) {
        var n = [];
        for (var i in t) n.push({
          key: i,
          value: t[i]
        });
        return n;
      }, e.merge = function(t) {
        for (var n = t.length, i, o = -1, a = 0, l, d; ++o < n; ) a += t[o].length;
        for (l = new Array(a); --n >= 0; )
          for (d = t[n], i = d.length; --i >= 0; )
            l[--a] = d[i];
        return l;
      };
      var I = Math.abs;
      e.range = function(t, n, i) {
        if (arguments.length < 3 && (i = 1, arguments.length < 2 && (n = t, t = 0)), (n - t) / i === 1 / 0) throw new Error("infinite range");
        var o = [], a = tt(I(i)), l = -1, d;
        if (t *= a, n *= a, i *= a, i < 0) for (; (d = t + i * ++l) > n; ) o.push(d / a);
        else for (; (d = t + i * ++l) < n; ) o.push(d / a);
        return o;
      };
      function tt(t) {
        for (var n = 1; t * n % 1; ) n *= 10;
        return n;
      }
      function G(t, n) {
        for (var i in n)
          Object.defineProperty(t.prototype, i, {
            value: n[i],
            enumerable: !1
          });
      }
      e.map = function(t, n) {
        var i = new ot();
        if (t instanceof ot)
          t.forEach(function(f, h) {
            i.set(f, h);
          });
        else if (Array.isArray(t)) {
          var o = -1, a = t.length, l;
          if (arguments.length === 1) for (; ++o < a; ) i.set(o, t[o]);
          else for (; ++o < a; ) i.set(n.call(t, l = t[o], o), l);
        } else
          for (var d in t) i.set(d, t[d]);
        return i;
      };
      function ot() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var rt = "__proto__", $ = "\0";
      G(ot, {
        has: ut,
        get: function(t) {
          return this._[Q(t)];
        },
        set: function(t, n) {
          return this._[Q(t)] = n;
        },
        remove: Lt,
        keys: at,
        values: function() {
          var t = [];
          for (var n in this._) t.push(this._[n]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var n in this._) t.push({
            key: dt(n),
            value: this._[n]
          });
          return t;
        },
        size: At,
        empty: Mt,
        forEach: function(t) {
          for (var n in this._) t.call(this, dt(n), this._[n]);
        }
      });
      function Q(t) {
        return (t += "") === rt || t[0] === $ ? $ + t : t;
      }
      function dt(t) {
        return (t += "")[0] === $ ? t.slice(1) : t;
      }
      function ut(t) {
        return Q(t) in this._;
      }
      function Lt(t) {
        return (t = Q(t)) in this._ && delete this._[t];
      }
      function at() {
        var t = [];
        for (var n in this._) t.push(dt(n));
        return t;
      }
      function At() {
        var t = 0;
        for (var n in this._) ++t;
        return t;
      }
      function Mt() {
        for (var t in this._) return !1;
        return !0;
      }
      e.nest = function() {
        var t = {}, n = [], i = [], o, a;
        function l(f, h, m) {
          if (m >= n.length) return a ? a.call(t, h) : o ? h.sort(o) : h;
          for (var g = -1, y = h.length, w = n[m++], x, L, S, k = new ot(), C; ++g < y; )
            (C = k.get(x = w(L = h[g]))) ? C.push(L) : k.set(x, [L]);
          return f ? (L = f(), S = function(P, T) {
            L.set(P, l(f, T, m));
          }) : (L = {}, S = function(P, T) {
            L[P] = l(f, T, m);
          }), k.forEach(S), L;
        }
        function d(f, h) {
          if (h >= n.length) return f;
          var m = [], g = i[h++];
          return f.forEach(function(y, w) {
            m.push({
              key: y,
              values: d(w, h)
            });
          }), g ? m.sort(function(y, w) {
            return g(y.key, w.key);
          }) : m;
        }
        return t.map = function(f, h) {
          return l(h, f, 0);
        }, t.entries = function(f) {
          return d(l(e.map, f, 0), 0);
        }, t.key = function(f) {
          return n.push(f), t;
        }, t.sortKeys = function(f) {
          return i[n.length - 1] = f, t;
        }, t.sortValues = function(f) {
          return o = f, t;
        }, t.rollup = function(f) {
          return a = f, t;
        }, t;
      }, e.set = function(t) {
        var n = new Pt();
        if (t) for (var i = 0, o = t.length; i < o; ++i) n.add(t[i]);
        return n;
      };
      function Pt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      G(Pt, {
        has: ut,
        add: function(t) {
          return this._[Q(t += "")] = !0, t;
        },
        remove: Lt,
        values: at,
        size: At,
        empty: Mt,
        forEach: function(t) {
          for (var n in this._) t.call(this, dt(n));
        }
      }), e.behavior = {};
      function It(t) {
        return t;
      }
      e.rebind = function(t, n) {
        for (var i = 1, o = arguments.length, a; ++i < o; ) t[a = arguments[i]] = Qt(t, n, n[a]);
        return t;
      };
      function Qt(t, n, i) {
        return function() {
          var o = i.apply(n, arguments);
          return o === n ? t : o;
        };
      }
      function ve(t, n) {
        if (n in t) return n;
        n = n.charAt(0).toUpperCase() + n.slice(1);
        for (var i = 0, o = Se.length; i < o; ++i) {
          var a = Se[i] + n;
          if (a in t) return a;
        }
      }
      var Se = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function Ht() {
      }
      e.dispatch = function() {
        for (var t = new re(), n = -1, i = arguments.length; ++n < i; ) t[arguments[n]] = Xt(t);
        return t;
      };
      function re() {
      }
      re.prototype.on = function(t, n) {
        var i = t.indexOf("."), o = "";
        if (i >= 0 && (o = t.slice(i + 1), t = t.slice(0, i)), t) return arguments.length < 2 ? this[t].on(o) : this[t].on(o, n);
        if (arguments.length === 2) {
          if (n == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(o, null);
          return this;
        }
      };
      function Xt(t) {
        var n = [], i = new ot();
        function o() {
          for (var a = n, l = -1, d = a.length, f; ++l < d; ) (f = a[l].on) && f.apply(this, arguments);
          return t;
        }
        return o.on = function(a, l) {
          var d = i.get(a), f;
          return arguments.length < 2 ? d && d.on : (d && (d.on = null, n = n.slice(0, f = n.indexOf(d)).concat(n.slice(f + 1)), i.remove(a)), l && n.push(i.set(a, {
            on: l
          })), t);
        }, o;
      }
      e.event = null;
      function be() {
        e.event.preventDefault();
      }
      function jt() {
        for (var t = e.event, n; n = t.sourceEvent; ) t = n;
        return t;
      }
      function Wt(t) {
        for (var n = new re(), i = 0, o = arguments.length; ++i < o; ) n[arguments[i]] = Xt(n);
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
        return t.replace(ae, "\\$&");
      };
      var ae = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, Kt = {}.__proto__ ? function(t, n) {
        t.__proto__ = n;
      } : function(t, n) {
        for (var i in n) t[i] = n[i];
      };
      function Jt(t) {
        return Kt(t, $t), t;
      }
      var Vt = function(t, n) {
        return n.querySelector(t);
      }, Ge = function(t, n) {
        return n.querySelectorAll(t);
      }, $e = function(t, n) {
        var i = t.matches || t[ve(t, "matchesSelector")];
        return $e = function(o, a) {
          return i.call(o, a);
        }, $e(t, n);
      };
      typeof Sizzle == "function" && (Vt = function(t, n) {
        return Sizzle(t, n)[0] || null;
      }, Ge = Sizzle, $e = Sizzle.matchesSelector), e.selection = function() {
        return e.select(c.documentElement);
      };
      var $t = e.selection.prototype = [];
      $t.select = function(t) {
        var n = [], i, o, a, l;
        t = we(t);
        for (var d = -1, f = this.length; ++d < f; ) {
          n.push(i = []), i.parentNode = (a = this[d]).parentNode;
          for (var h = -1, m = a.length; ++h < m; )
            (l = a[h]) ? (i.push(o = t.call(l, l.__data__, h, d)), o && "__data__" in l && (o.__data__ = l.__data__)) : i.push(null);
        }
        return Jt(n);
      };
      function we(t) {
        return typeof t == "function" ? t : function() {
          return Vt(t, this);
        };
      }
      $t.selectAll = function(t) {
        var n = [], i, o;
        t = ie(t);
        for (var a = -1, l = this.length; ++a < l; )
          for (var d = this[a], f = -1, h = d.length; ++f < h; )
            (o = d[f]) && (n.push(i = u(t.call(o, o.__data__, f, a))), i.parentNode = o);
        return Jt(n);
      };
      function ie(t) {
        return typeof t == "function" ? t : function() {
          return Ge(t, this);
        };
      }
      var nn = "http://www.w3.org/1999/xhtml", Pe = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: nn,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      e.ns = {
        prefix: Pe,
        qualify: function(t) {
          var n = t.indexOf(":"), i = t;
          return n >= 0 && (i = t.slice(0, n)) !== "xmlns" && (t = t.slice(n + 1)), Pe.hasOwnProperty(i) ? {
            space: Pe[i],
            local: t
          } : t;
        }
      }, $t.attr = function(t, n) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var i = this.node();
            return t = e.ns.qualify(t), t.local ? i.getAttributeNS(t.space, t.local) : i.getAttribute(t);
          }
          for (n in t) this.each(Ce(n, t[n]));
          return this;
        }
        return this.each(Ce(t, n));
      };
      function Ce(t, n) {
        t = e.ns.qualify(t);
        function i() {
          this.removeAttribute(t);
        }
        function o() {
          this.removeAttributeNS(t.space, t.local);
        }
        function a() {
          this.setAttribute(t, n);
        }
        function l() {
          this.setAttributeNS(t.space, t.local, n);
        }
        function d() {
          var h = n.apply(this, arguments);
          h == null ? this.removeAttribute(t) : this.setAttribute(t, h);
        }
        function f() {
          var h = n.apply(this, arguments);
          h == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, h);
        }
        return n == null ? t.local ? o : i : typeof n == "function" ? t.local ? f : d : t.local ? l : a;
      }
      function Bt(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      $t.classed = function(t, n) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var i = this.node(), o = (t = F(t)).length, a = -1;
            if (n = i.classList) {
              for (; ++a < o; ) if (!n.contains(t[a])) return !1;
            } else
              for (n = i.getAttribute("class"); ++a < o; ) if (!D(t[a]).test(n)) return !1;
            return !0;
          }
          for (n in t) this.each(pt(n, t[n]));
          return this;
        }
        return this.each(pt(t, n));
      };
      function D(t) {
        return new RegExp("(?:^|\\s+)" + e.requote(t) + "(?:\\s+|$)", "g");
      }
      function F(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function pt(t, n) {
        t = F(t).map(St);
        var i = t.length;
        function o() {
          for (var l = -1; ++l < i; ) t[l](this, n);
        }
        function a() {
          for (var l = -1, d = n.apply(this, arguments); ++l < i; ) t[l](this, d);
        }
        return typeof n == "function" ? a : o;
      }
      function St(t) {
        var n = D(t);
        return function(i, o) {
          if (a = i.classList) return o ? a.add(t) : a.remove(t);
          var a = i.getAttribute("class") || "";
          o ? (n.lastIndex = 0, n.test(a) || i.setAttribute("class", Bt(a + " " + t))) : i.setAttribute("class", Bt(a.replace(n, " ")));
        };
      }
      $t.style = function(t, n, i) {
        var o = arguments.length;
        if (o < 3) {
          if (typeof t != "string") {
            o < 2 && (n = "");
            for (i in t) this.each(Zt(i, t[i], n));
            return this;
          }
          if (o < 2) {
            var a = this.node();
            return b(a).getComputedStyle(a, null).getPropertyValue(t);
          }
          i = "";
        }
        return this.each(Zt(t, n, i));
      };
      function Zt(t, n, i) {
        function o() {
          this.style.removeProperty(t);
        }
        function a() {
          this.style.setProperty(t, n, i);
        }
        function l() {
          var d = n.apply(this, arguments);
          d == null ? this.style.removeProperty(t) : this.style.setProperty(t, d, i);
        }
        return n == null ? o : typeof n == "function" ? l : a;
      }
      $t.property = function(t, n) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (n in t) this.each(te(n, t[n]));
          return this;
        }
        return this.each(te(t, n));
      };
      function te(t, n) {
        function i() {
          delete this[t];
        }
        function o() {
          this[t] = n;
        }
        function a() {
          var l = n.apply(this, arguments);
          l == null ? delete this[t] : this[t] = l;
        }
        return n == null ? i : typeof n == "function" ? a : o;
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
        return t = Je(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function Je(t) {
        function n() {
          var o = this.ownerDocument, a = this.namespaceURI;
          return a === nn && o.documentElement.namespaceURI === nn ? o.createElement(t) : o.createElementNS(a, t);
        }
        function i() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = e.ns.qualify(t)).local ? i : n;
      }
      $t.insert = function(t, n) {
        return t = Je(t), n = we(n), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), n.apply(this, arguments) || null);
        });
      }, $t.remove = function() {
        return this.each(fe);
      };
      function fe() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      $t.data = function(t, n) {
        var i = -1, o = this.length, a, l;
        if (!arguments.length) {
          for (t = new Array(o = (a = this[0]).length); ++i < o; )
            (l = a[i]) && (t[i] = l.__data__);
          return t;
        }
        function d(g, y) {
          var w, x = g.length, L = y.length, S = Math.min(x, L), k = new Array(L), C = new Array(L), P = new Array(x), T, R;
          if (n) {
            var X = new ot(), K = new Array(x), V;
            for (w = -1; ++w < x; )
              (T = g[w]) && (X.has(V = n.call(T, T.__data__, w)) ? P[w] = T : X.set(V, T), K[w] = V);
            for (w = -1; ++w < L; )
              (T = X.get(V = n.call(y, R = y[w], w))) ? T !== !0 && (k[w] = T, T.__data__ = R) : C[w] = ft(R), X.set(V, !0);
            for (w = -1; ++w < x; )
              w in K && X.get(K[w]) !== !0 && (P[w] = g[w]);
          } else {
            for (w = -1; ++w < S; )
              T = g[w], R = y[w], T ? (T.__data__ = R, k[w] = T) : C[w] = ft(R);
            for (; w < L; ++w)
              C[w] = ft(y[w]);
            for (; w < x; ++w)
              P[w] = g[w];
          }
          C.update = k, C.parentNode = k.parentNode = P.parentNode = g.parentNode, f.push(C), h.push(k), m.push(P);
        }
        var f = Ve([]), h = Jt([]), m = Jt([]);
        if (typeof t == "function")
          for (; ++i < o; )
            d(a = this[i], t.call(a, a.parentNode.__data__, i));
        else
          for (; ++i < o; )
            d(a = this[i], t);
        return h.enter = function() {
          return f;
        }, h.exit = function() {
          return m;
        }, h;
      };
      function ft(t) {
        return {
          __data__: t
        };
      }
      $t.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, $t.filter = function(t) {
        var n = [], i, o, a;
        typeof t != "function" && (t = kt(t));
        for (var l = 0, d = this.length; l < d; l++) {
          n.push(i = []), i.parentNode = (o = this[l]).parentNode;
          for (var f = 0, h = o.length; f < h; f++)
            (a = o[f]) && t.call(a, a.__data__, f, l) && i.push(a);
        }
        return Jt(n);
      };
      function kt(t) {
        return function() {
          return $e(this, t);
        };
      }
      $t.order = function() {
        for (var t = -1, n = this.length; ++t < n; )
          for (var i = this[t], o = i.length - 1, a = i[o], l; --o >= 0; )
            (l = i[o]) && (a && a !== l.nextSibling && a.parentNode.insertBefore(l, a), a = l);
        return this;
      }, $t.sort = function(t) {
        t = ke.apply(this, arguments);
        for (var n = -1, i = this.length; ++n < i; ) this[n].sort(t);
        return this.order();
      };
      function ke(t) {
        return arguments.length || (t = A), function(n, i) {
          return n && i ? t(n.__data__, i.__data__) : !n - !i;
        };
      }
      $t.each = function(t) {
        return ue(this, function(n, i, o) {
          t.call(n, n.__data__, i, o);
        });
      };
      function ue(t, n) {
        for (var i = 0, o = t.length; i < o; i++)
          for (var a = t[i], l = 0, d = a.length, f; l < d; l++)
            (f = a[l]) && n(f, l, i);
        return t;
      }
      $t.call = function(t) {
        var n = u(arguments);
        return t.apply(n[0] = this, n), this;
      }, $t.empty = function() {
        return !this.node();
      }, $t.node = function() {
        for (var t = 0, n = this.length; t < n; t++)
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
      function Ve(t) {
        return Kt(t, wn), t;
      }
      var wn = [];
      e.selection.enter = Ve, e.selection.enter.prototype = wn, wn.append = $t.append, wn.empty = $t.empty, wn.node = $t.node, wn.call = $t.call, wn.size = $t.size, wn.select = function(t) {
        for (var n = [], i, o, a, l, d, f = -1, h = this.length; ++f < h; ) {
          a = (l = this[f]).update, n.push(i = []), i.parentNode = l.parentNode;
          for (var m = -1, g = l.length; ++m < g; )
            (d = l[m]) ? (i.push(a[m] = o = t.call(l.parentNode, d.__data__, m, f)), o.__data__ = d.__data__) : i.push(null);
        }
        return Jt(n);
      }, wn.insert = function(t, n) {
        return arguments.length < 2 && (n = Un(this)), $t.insert.call(this, t, n);
      };
      function Un(t) {
        var n, i;
        return function(o, a, l) {
          var d = t[l].update, f = d.length, h;
          for (l != i && (i = l, n = 0), a >= n && (n = a + 1); !(h = d[n]) && ++n < f; ) ;
          return h;
        };
      }
      e.select = function(t) {
        var n;
        return typeof t == "string" ? (n = [Vt(t, c)], n.parentNode = c.documentElement) : (n = [t], n.parentNode = p(t)), Jt([n]);
      }, e.selectAll = function(t) {
        var n;
        return typeof t == "string" ? (n = u(Ge(t, c)), n.parentNode = c.documentElement) : (n = u(t), n.parentNode = null), Jt([n]);
      }, $t.on = function(t, n, i) {
        var o = arguments.length;
        if (o < 3) {
          if (typeof t != "string") {
            o < 2 && (n = !1);
            for (i in t) this.each(Kr(i, t[i], n));
            return this;
          }
          if (o < 2) return (o = this.node()["__on" + t]) && o._;
          i = !1;
        }
        return this.each(Kr(t, n, i));
      };
      function Kr(t, n, i) {
        var o = "__on" + t, a = t.indexOf("."), l = Gr;
        a > 0 && (t = t.slice(0, a));
        var d = Xr.get(t);
        d && (t = d, l = to);
        function f() {
          var g = this[o];
          g && (this.removeEventListener(t, g, g.$), delete this[o]);
        }
        function h() {
          var g = l(n, u(arguments));
          f.call(this), this.addEventListener(t, this[o] = g, g.$ = i), g._ = n;
        }
        function m() {
          var g = new RegExp("^__on([^.]+)" + e.requote(t) + "$"), y;
          for (var w in this)
            if (y = w.match(g)) {
              var x = this[w];
              this.removeEventListener(y[1], x, x.$), delete this[w];
            }
        }
        return a ? n ? h : f : n ? Ht : m;
      }
      var Xr = e.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      c && Xr.forEach(function(t) {
        "on" + t in c && Xr.remove(t);
      });
      function Gr(t, n) {
        return function(i) {
          var o = e.event;
          e.event = i, n[0] = this.__data__;
          try {
            t.apply(this, n);
          } finally {
            e.event = o;
          }
        };
      }
      function to(t, n) {
        var i = Gr(t, n);
        return function(o) {
          var a = this, l = o.relatedTarget;
          (!l || l !== a && !(l.compareDocumentPosition(a) & 8)) && i.call(a, o);
        };
      }
      var Yn, eo = 0;
      function Jr(t) {
        var n = ".dragsuppress-" + ++eo, i = "click" + n, o = e.select(b(t)).on("touchmove" + n, be).on("dragstart" + n, be).on("selectstart" + n, be);
        if (Yn == null && (Yn = "onselectstart" in t ? !1 : ve(t.style, "userSelect")), Yn) {
          var a = p(t).style, l = a[Yn];
          a[Yn] = "none";
        }
        return function(d) {
          if (o.on(n, null), Yn && (a[Yn] = l), d) {
            var f = function() {
              o.on(i, null);
            };
            o.on(i, function() {
              be(), f();
            }, !0), setTimeout(f, 0);
          }
        };
      }
      e.mouse = function(t) {
        return wi(t, jt());
      };
      var Kn = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function wi(t, n) {
        n.changedTouches && (n = n.changedTouches[0]);
        var i = t.ownerSVGElement || t;
        if (i.createSVGPoint) {
          var o = i.createSVGPoint();
          if (Kn < 0) {
            var a = b(t);
            if (a.scrollX || a.scrollY) {
              i = e.select("body").append("svg").style({
                position: "absolute",
                top: 0,
                left: 0,
                margin: 0,
                padding: 0,
                border: "none"
              }, "important");
              var l = i[0][0].getScreenCTM();
              Kn = !(l.f || l.e), i.remove();
            }
          }
          return Kn ? (o.x = n.pageX, o.y = n.pageY) : (o.x = n.clientX, o.y = n.clientY), o = o.matrixTransform(t.getScreenCTM().inverse()), [o.x, o.y];
        }
        var d = t.getBoundingClientRect();
        return [n.clientX - d.left - t.clientLeft, n.clientY - d.top - t.clientTop];
      }
      e.touch = function(t, n, i) {
        if (arguments.length < 3 && (i = n, n = jt().changedTouches), n) {
          for (var o = 0, a = n.length, l; o < a; ++o)
            if ((l = n[o]).identifier === i)
              return wi(t, l);
        }
      }, e.behavior.drag = function() {
        var t = Wt(a, "drag", "dragstart", "dragend"), n = null, i = l(Ht, e.mouse, b, "mousemove", "mouseup"), o = l(Ns, e.touch, It, "touchmove", "touchend");
        function a() {
          this.on("mousedown.drag", i).on("touchstart.drag", o);
        }
        function l(d, f, h, m, g) {
          return function() {
            var y = this, w = e.event.target.correspondingElement || e.event.target, x = y.parentNode, L = t.of(y, arguments), S = 0, k = d(), C = ".drag" + (k == null ? "" : "-" + k), P, T = e.select(h(w)).on(m + C, K).on(g + C, V), R = Jr(w), X = f(x, k);
            n ? (P = n.apply(y, arguments), P = [P.x - X[0], P.y - X[1]]) : P = [0, 0], L({
              type: "dragstart"
            });
            function K() {
              var q = f(x, k), lt, ht;
              q && (lt = q[0] - X[0], ht = q[1] - X[1], S |= lt | ht, X = q, L({
                type: "drag",
                x: q[0] + P[0],
                y: q[1] + P[1],
                dx: lt,
                dy: ht
              }));
            }
            function V() {
              f(x, k) && (T.on(m + C, null).on(g + C, null), R(S), L({
                type: "dragend"
              }));
            }
          };
        }
        return a.origin = function(d) {
          return arguments.length ? (n = d, a) : n;
        }, e.rebind(a, t, "on");
      };
      function Ns() {
        return e.event.changedTouches[0].identifier;
      }
      e.touches = function(t, n) {
        return arguments.length < 2 && (n = jt().touches), n ? u(n).map(function(i) {
          var o = wi(t, i);
          return o.identifier = i.identifier, o;
        }) : [];
      };
      var Ct = 1e-6, Er = Ct * Ct, qt = Math.PI, dn = 2 * qt, Y = dn - Ct, st = qt / 2, j = qt / 180, W = 180 / qt;
      function Tt(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function Ft(t, n, i) {
        return (n[0] - t[0]) * (i[1] - t[1]) - (n[1] - t[1]) * (i[0] - t[0]);
      }
      function zt(t) {
        return t > 1 ? 0 : t < -1 ? qt : Math.acos(t);
      }
      function ee(t) {
        return t > 1 ? st : t < -1 ? -st : Math.asin(t);
      }
      function Ee(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function ze(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function rn(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function de(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var Ue = Math.SQRT2, on = 2, Sr = 4;
      e.interpolateZoom = function(t, n) {
        var i = t[0], o = t[1], a = t[2], l = n[0], d = n[1], f = n[2], h = l - i, m = d - o, g = h * h + m * m, y, w;
        if (g < Er)
          w = Math.log(f / a) / Ue, y = function(P) {
            return [i + P * h, o + P * m, a * Math.exp(Ue * P * w)];
          };
        else {
          var x = Math.sqrt(g), L = (f * f - a * a + Sr * g) / (2 * a * on * x), S = (f * f - a * a - Sr * g) / (2 * f * on * x), k = Math.log(Math.sqrt(L * L + 1) - L), C = Math.log(Math.sqrt(S * S + 1) - S);
          w = (C - k) / Ue, y = function(P) {
            var T = P * w, R = ze(k), X = a / (on * x) * (R * rn(Ue * T + k) - Ee(k));
            return [i + X * h, o + X * m, a * R / ze(Ue * T + k)];
          };
        }
        return y.duration = w * 1e3, y;
      }, e.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, n, i, o, a = [960, 500], l = kr, d = 250, f = 0, h = "mousedown.zoom", m = "mousemove.zoom", g = "mouseup.zoom", y, w = "touchstart.zoom", x, L = Wt(T, "zoomstart", "zoom", "zoomend"), S, k, C, P;
        _t || (_t = "onwheel" in c ? (xr = function() {
          return -e.event.deltaY * (e.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in c ? (xr = function() {
          return e.event.wheelDelta;
        }, "mousewheel") : (xr = function() {
          return -e.event.detail;
        }, "MozMousePixelScroll"));
        function T(et) {
          et.on(h, Et).on(_t + ".zoom", ct).on("dblclick.zoom", bt).on(w, Z);
        }
        T.event = function(et) {
          et.each(function() {
            var mt = L.of(this, arguments), Rt = t;
            Pr ? e.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, ht(mt);
            }).tween("zoom:zoom", function() {
              var Ut = a[0], Yt = a[1], oe = i ? i[0] : Ut / 2, pe = i ? i[1] : Yt / 2, an = e.interpolateZoom([(oe - t.x) / t.k, (pe - t.y) / t.k, Ut / t.k], [(oe - Rt.x) / Rt.k, (pe - Rt.y) / Rt.k, Ut / Rt.k]);
              return function(mn) {
                var ln = an(mn), Sn = Ut / ln[2];
                this.__chart__ = t = {
                  x: oe - ln[0] * Sn,
                  y: pe - ln[1] * Sn,
                  k: Sn
                }, xt(mt);
              };
            }).each("interrupt.zoom", function() {
              yt(mt);
            }).each("end.zoom", function() {
              yt(mt);
            }) : (this.__chart__ = t, ht(mt), xt(mt), yt(mt));
          });
        }, T.translate = function(et) {
          return arguments.length ? (t = {
            x: +et[0],
            y: +et[1],
            k: t.k
          }, lt(), T) : [t.x, t.y];
        }, T.scale = function(et) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, K(+et), lt(), T) : t.k;
        }, T.scaleExtent = function(et) {
          return arguments.length ? (l = et == null ? kr : [+et[0], +et[1]], T) : l;
        }, T.center = function(et) {
          return arguments.length ? (o = et && [+et[0], +et[1]], T) : o;
        }, T.size = function(et) {
          return arguments.length ? (a = et && [+et[0], +et[1]], T) : a;
        }, T.duration = function(et) {
          return arguments.length ? (d = +et, T) : d;
        }, T.x = function(et) {
          return arguments.length ? (k = et, S = et.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, T) : k;
        }, T.y = function(et) {
          return arguments.length ? (P = et, C = et.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, T) : P;
        };
        function R(et) {
          return [(et[0] - t.x) / t.k, (et[1] - t.y) / t.k];
        }
        function X(et) {
          return [et[0] * t.k + t.x, et[1] * t.k + t.y];
        }
        function K(et) {
          t.k = Math.max(l[0], Math.min(l[1], et));
        }
        function V(et, mt) {
          mt = X(mt), t.x += et[0] - mt[0], t.y += et[1] - mt[1];
        }
        function q(et, mt, Rt, Ut) {
          et.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, K(Math.pow(2, Ut)), V(i = mt, Rt), et = e.select(et), d > 0 && (et = et.transition().duration(d)), et.call(T.event);
        }
        function lt() {
          k && k.domain(S.range().map(function(et) {
            return (et - t.x) / t.k;
          }).map(S.invert)), P && P.domain(C.range().map(function(et) {
            return (et - t.y) / t.k;
          }).map(C.invert));
        }
        function ht(et) {
          f++ || et({
            type: "zoomstart"
          });
        }
        function xt(et) {
          lt(), et({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function yt(et) {
          --f || (et({
            type: "zoomend"
          }), i = null);
        }
        function Et() {
          var et = this, mt = L.of(et, arguments), Rt = 0, Ut = e.select(b(et)).on(m, pe).on(g, an), Yt = R(e.mouse(et)), oe = Jr(et);
          Wo.call(et), ht(mt);
          function pe() {
            Rt = 1, V(e.mouse(et), Yt), xt(mt);
          }
          function an() {
            Ut.on(m, null).on(g, null), oe(Rt), yt(mt);
          }
        }
        function Z() {
          var et = this, mt = L.of(et, arguments), Rt = {}, Ut = 0, Yt, oe = ".zoom-" + e.event.changedTouches[0].identifier, pe = "touchmove" + oe, an = "touchend" + oe, mn = [], ln = e.select(et), Sn = Jr(et);
          kn(), ht(mt), ln.on(h, null).on(w, kn);
          function Ze() {
            var Vn = e.touches(et);
            return Yt = t.k, Vn.forEach(function(We) {
              We.identifier in Rt && (Rt[We.identifier] = R(We));
            }), Vn;
          }
          function kn() {
            var Vn = e.event.target;
            e.select(Vn).on(pe, Dr).on(an, Lg), mn.push(Vn);
            for (var We = e.event.changedTouches, Pn = 0, Qn = We.length; Pn < Qn; ++Pn)
              Rt[We[Pn].identifier] = null;
            var In = Ze(), di = Date.now();
            if (In.length === 1) {
              if (di - x < 500) {
                var Fr = In[0];
                q(et, Fr, Rt[Fr.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), be();
              }
              x = di;
            } else if (In.length > 1) {
              var Fr = In[0], br = In[1], Go = Fr[0] - br[0], Yc = Fr[1] - br[1];
              Ut = Go * Go + Yc * Yc;
            }
          }
          function Dr() {
            var Vn = e.touches(et), We, Pn, Qn, In;
            Wo.call(et);
            for (var di = 0, Fr = Vn.length; di < Fr; ++di, In = null)
              if (Qn = Vn[di], In = Rt[Qn.identifier]) {
                if (Pn) break;
                We = Qn, Pn = In;
              }
            if (In) {
              var br = (br = Qn[0] - We[0]) * br + (br = Qn[1] - We[1]) * br, Go = Ut && Math.sqrt(br / Ut);
              We = [(We[0] + Qn[0]) / 2, (We[1] + Qn[1]) / 2], Pn = [(Pn[0] + In[0]) / 2, (Pn[1] + In[1]) / 2], K(Go * Yt);
            }
            x = null, V(We, Pn), xt(mt);
          }
          function Lg() {
            if (e.event.touches.length) {
              for (var Vn = e.event.changedTouches, We = 0, Pn = Vn.length; We < Pn; ++We)
                delete Rt[Vn[We].identifier];
              for (var Qn in Rt)
                return void Ze();
            }
            e.selectAll(mn).on(oe, null), ln.on(h, Et).on(w, Z), Sn(), yt(mt);
          }
        }
        function ct() {
          var et = L.of(this, arguments);
          y ? clearTimeout(y) : (Wo.call(this), n = R(i = o || e.mouse(this)), ht(et)), y = setTimeout(function() {
            y = null, yt(et);
          }, 50), be(), K(Math.pow(2, xr() * 2e-3) * t.k), V(i, n), xt(et);
        }
        function bt() {
          var et = e.mouse(this), mt = Math.log(t.k) / Math.LN2;
          q(this, et, R(et), e.event.shiftKey ? Math.ceil(mt) - 1 : Math.floor(mt) + 1);
        }
        return e.rebind(T, L, "on");
      };
      var kr = [0, 1 / 0], xr, _t;
      e.color = ne;
      function ne() {
      }
      ne.prototype.toString = function() {
        return this.rgb() + "";
      }, e.hsl = ye;
      function ye(t, n, i) {
        return this instanceof ye ? (this.h = +t, this.s = +n, void (this.l = +i)) : arguments.length < 2 ? t instanceof ye ? new ye(t.h, t.s, t.l) : jl("" + t, ql, ye) : new ye(t, n, i);
      }
      var Bn = ye.prototype = new ne();
      Bn.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new ye(this.h, this.s, this.l / t);
      }, Bn.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new ye(this.h, this.s, t * this.l);
      }, Bn.rgb = function() {
        return sn(this.h, this.s, this.l);
      };
      function sn(t, n, i) {
        var o, a;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, n = isNaN(n) || n < 0 ? 0 : n > 1 ? 1 : n, i = i < 0 ? 0 : i > 1 ? 1 : i, a = i <= 0.5 ? i * (1 + n) : i + n - i * n, o = 2 * i - a;
        function l(f) {
          return f > 360 ? f -= 360 : f < 0 && (f += 360), f < 60 ? o + (a - o) * f / 60 : f < 180 ? a : f < 240 ? o + (a - o) * (240 - f) / 60 : o;
        }
        function d(f) {
          return Math.round(l(f) * 255);
        }
        return new En(d(t + 120), d(t), d(t - 120));
      }
      e.hcl = hn;
      function hn(t, n, i) {
        return this instanceof hn ? (this.h = +t, this.c = +n, void (this.l = +i)) : arguments.length < 2 ? t instanceof hn ? new hn(t.h, t.c, t.l) : t instanceof le ? Ul(t.l, t.a, t.b) : Ul((t = Hl((t = e.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new hn(t, n, i);
      }
      var Ie = hn.prototype = new ne();
      Ie.brighter = function(t) {
        return new hn(this.h, this.c, Math.min(100, this.l + An * (arguments.length ? t : 1)));
      }, Ie.darker = function(t) {
        return new hn(this.h, this.c, Math.max(0, this.l - An * (arguments.length ? t : 1)));
      }, Ie.rgb = function() {
        return he(this.h, this.c, this.l).rgb();
      };
      function he(t, n, i) {
        return isNaN(t) && (t = 0), isNaN(n) && (n = 0), new le(i, Math.cos(t *= j) * n, Math.sin(t) * n);
      }
      e.lab = le;
      function le(t, n, i) {
        return this instanceof le ? (this.l = +t, this.a = +n, void (this.b = +i)) : arguments.length < 2 ? t instanceof le ? new le(t.l, t.a, t.b) : t instanceof hn ? he(t.h, t.c, t.l) : Hl((t = En(t)).r, t.g, t.b) : new le(t, n, i);
      }
      var An = 18, Ei = 0.95047, Xn = 1, Qr = 1.08883, Ls = le.prototype = new ne();
      Ls.brighter = function(t) {
        return new le(Math.min(100, this.l + An * (arguments.length ? t : 1)), this.a, this.b);
      }, Ls.darker = function(t) {
        return new le(Math.max(0, this.l - An * (arguments.length ? t : 1)), this.a, this.b);
      }, Ls.rgb = function() {
        return zl(this.l, this.a, this.b);
      };
      function zl(t, n, i) {
        var o = (t + 16) / 116, a = o + n / 500, l = o - i / 200;
        return a = Ps(a) * Ei, o = Ps(o) * Xn, l = Ps(l) * Qr, new En(Ds(3.2404542 * a - 1.5371385 * o - 0.4985314 * l), Ds(-0.969266 * a + 1.8760108 * o + 0.041556 * l), Ds(0.0556434 * a - 0.2040259 * o + 1.0572252 * l));
      }
      function Ul(t, n, i) {
        return t > 0 ? new hn(Math.atan2(i, n) * W, Math.sqrt(n * n + i * i), t) : new hn(NaN, NaN, t);
      }
      function Ps(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function Is(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function Ds(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      e.rgb = En;
      function En(t, n, i) {
        return this instanceof En ? (this.r = ~~t, this.g = ~~n, void (this.b = ~~i)) : arguments.length < 2 ? t instanceof En ? new En(t.r, t.g, t.b) : jl("" + t, En, sn) : new En(t, n, i);
      }
      function Bl(t) {
        return new En(t >> 16, t >> 8 & 255, t & 255);
      }
      function no(t) {
        return Bl(t) + "";
      }
      var ro = En.prototype = new ne();
      ro.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var n = this.r, i = this.g, o = this.b, a = 30;
        return !n && !i && !o ? new En(a, a, a) : (n && n < a && (n = a), i && i < a && (i = a), o && o < a && (o = a), new En(Math.min(255, n / t), Math.min(255, i / t), Math.min(255, o / t)));
      }, ro.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new En(t * this.r, t * this.g, t * this.b);
      }, ro.hsl = function() {
        return ql(this.r, this.g, this.b);
      }, ro.toString = function() {
        return "#" + Zr(this.r) + Zr(this.g) + Zr(this.b);
      };
      function Zr(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function jl(t, n, i) {
        var o = 0, a = 0, l = 0, d, f, h;
        if (d = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), d)
          switch (f = d[2].split(","), d[1]) {
            case "hsl":
              return i(parseFloat(f[0]), parseFloat(f[1]) / 100, parseFloat(f[2]) / 100);
            case "rgb":
              return n($s(f[0]), $s(f[1]), $s(f[2]));
          }
        return (h = io.get(t)) ? n(h.r, h.g, h.b) : (t != null && t.charAt(0) === "#" && !isNaN(h = parseInt(t.slice(1), 16)) && (t.length === 4 ? (o = (h & 3840) >> 4, o = o >> 4 | o, a = h & 240, a = a >> 4 | a, l = h & 15, l = l << 4 | l) : t.length === 7 && (o = (h & 16711680) >> 16, a = (h & 65280) >> 8, l = h & 255)), n(o, a, l));
      }
      function ql(t, n, i) {
        var o = Math.min(t /= 255, n /= 255, i /= 255), a = Math.max(t, n, i), l = a - o, d, f, h = (a + o) / 2;
        return l ? (f = h < 0.5 ? l / (a + o) : l / (2 - a - o), t == a ? d = (n - i) / l + (n < i ? 6 : 0) : n == a ? d = (i - t) / l + 2 : d = (t - n) / l + 4, d *= 60) : (d = NaN, f = h > 0 && h < 1 ? 0 : d), new ye(d, f, h);
      }
      function Hl(t, n, i) {
        t = Fs(t), n = Fs(n), i = Fs(i);
        var o = Is((0.4124564 * t + 0.3575761 * n + 0.1804375 * i) / Ei), a = Is((0.2126729 * t + 0.7151522 * n + 0.072175 * i) / Xn), l = Is((0.0193339 * t + 0.119192 * n + 0.9503041 * i) / Qr);
        return le(116 * a - 16, 500 * (o - a), 200 * (a - l));
      }
      function Fs(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function $s(t) {
        var n = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(n * 2.55) : n;
      }
      var io = e.map({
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
      io.forEach(function(t, n) {
        io.set(t, Bl(n));
      });
      function ce(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      e.functor = ce, e.xhr = zs(It);
      function zs(t) {
        return function(n, i, o) {
          return arguments.length === 2 && typeof i == "function" && (o = i, i = null), oo(n, i, t, o);
        };
      }
      function oo(t, n, i, o) {
        var a = {}, l = e.dispatch("beforesend", "progress", "load", "error"), d = {}, f = new XMLHttpRequest(), h = null;
        this.XDomainRequest && !("withCredentials" in f) && /^(http(s)?:)?\/\//.test(t) && (f = new XDomainRequest()), "onload" in f ? f.onload = f.onerror = m : f.onreadystatechange = function() {
          f.readyState > 3 && m();
        };
        function m() {
          var g = f.status, y;
          if (!g && Yh(f) || g >= 200 && g < 300 || g === 304) {
            try {
              y = i.call(a, f);
            } catch (w) {
              l.error.call(a, w);
              return;
            }
            l.load.call(a, y);
          } else
            l.error.call(a, f);
        }
        return f.onprogress = function(g) {
          var y = e.event;
          e.event = g;
          try {
            l.progress.call(a, f);
          } finally {
            e.event = y;
          }
        }, a.header = function(g, y) {
          return g = (g + "").toLowerCase(), arguments.length < 2 ? d[g] : (y == null ? delete d[g] : d[g] = y + "", a);
        }, a.mimeType = function(g) {
          return arguments.length ? (n = g == null ? null : g + "", a) : n;
        }, a.responseType = function(g) {
          return arguments.length ? (h = g, a) : h;
        }, a.response = function(g) {
          return i = g, a;
        }, ["get", "post"].forEach(function(g) {
          a[g] = function() {
            return a.send.apply(a, [g].concat(u(arguments)));
          };
        }), a.send = function(g, y, w) {
          if (arguments.length === 2 && typeof y == "function" && (w = y, y = null), f.open(g, t, !0), n != null && !("accept" in d) && (d.accept = n + ",*/*"), f.setRequestHeader) for (var x in d) f.setRequestHeader(x, d[x]);
          return n != null && f.overrideMimeType && f.overrideMimeType(n), h != null && (f.responseType = h), w != null && a.on("error", w).on("load", function(L) {
            w(null, L);
          }), l.beforesend.call(a, f), f.send(y ?? null), a;
        }, a.abort = function() {
          return f.abort(), a;
        }, e.rebind(a, l, "on"), o == null ? a : a.get(Wh(o));
      }
      function Wh(t) {
        return t.length === 1 ? function(n, i) {
          t(n == null ? i : null);
        } : t;
      }
      function Yh(t) {
        var n = t.responseType;
        return n && n !== "text" ? t.response : t.responseText;
      }
      e.dsv = function(t, n) {
        var i = new RegExp('["' + t + `
]`), o = t.charCodeAt(0);
        function a(m, g, y) {
          arguments.length < 3 && (y = g, g = null);
          var w = oo(m, n, g == null ? l : d(g), y);
          return w.row = function(x) {
            return arguments.length ? w.response((g = x) == null ? l : d(x)) : g;
          }, w;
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
          return a.parseRows(m, function(w, x) {
            if (y) return y(w, x - 1);
            var L = new Function("d", "return {" + w.map(function(S, k) {
              return JSON.stringify(S) + ": d[" + k + "]";
            }).join(",") + "}");
            y = g ? function(S, k) {
              return g(L(S), k);
            } : L;
          });
        }, a.parseRows = function(m, g) {
          var y = {}, w = {}, x = [], L = m.length, S = 0, k = 0, C, P;
          function T() {
            if (S >= L) return w;
            if (P) return P = !1, y;
            var X = S;
            if (m.charCodeAt(X) === 34) {
              for (var K = X; K++ < L; )
                if (m.charCodeAt(K) === 34) {
                  if (m.charCodeAt(K + 1) !== 34) break;
                  ++K;
                }
              S = K + 2;
              var V = m.charCodeAt(K + 1);
              return V === 13 ? (P = !0, m.charCodeAt(K + 2) === 10 && ++S) : V === 10 && (P = !0), m.slice(X + 1, K).replace(/""/g, '"');
            }
            for (; S < L; ) {
              var V = m.charCodeAt(S++), q = 1;
              if (V === 10) P = !0;
              else if (V === 13)
                P = !0, m.charCodeAt(S) === 10 && (++S, ++q);
              else if (V !== o) continue;
              return m.slice(X, S - q);
            }
            return m.slice(X);
          }
          for (; (C = T()) !== w; ) {
            for (var R = []; C !== y && C !== w; )
              R.push(C), C = T();
            g && (R = g(R, k++)) == null || x.push(R);
          }
          return x;
        }, a.format = function(m) {
          if (Array.isArray(m[0])) return a.formatRows(m);
          var g = new Pt(), y = [];
          return m.forEach(function(w) {
            for (var x in w)
              g.has(x) || y.push(g.add(x));
          }), [y.map(h).join(t)].concat(m.map(function(w) {
            return y.map(function(x) {
              return h(w[x]);
            }).join(t);
          })).join(`
`);
        }, a.formatRows = function(m) {
          return m.map(f).join(`
`);
        };
        function f(m) {
          return m.map(h).join(t);
        }
        function h(m) {
          return i.test(m) ? '"' + m.replace(/\"/g, '""') + '"' : m;
        }
        return a;
      }, e.csv = e.dsv(",", "text/csv"), e.tsv = e.dsv("	", "text/tab-separated-values");
      var so, ao, lo, uo, Vl = this[ve(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      e.timer = function() {
        co.apply(this, arguments);
      };
      function co(t, n, i) {
        var o = arguments.length;
        o < 2 && (n = 0), o < 3 && (i = Date.now());
        var a = i + n, l = {
          c: t,
          t: a,
          n: null
        };
        return ao ? ao.n = l : so = l, ao = l, lo || (uo = clearTimeout(uo), lo = 1, Vl(Us)), l;
      }
      function Us() {
        var t = Wl(), n = Yl() - t;
        n > 24 ? (isFinite(n) && (clearTimeout(uo), uo = setTimeout(Us, n)), lo = 0) : (lo = 1, Vl(Us));
      }
      e.timer.flush = function() {
        Wl(), Yl();
      };
      function Wl() {
        for (var t = Date.now(), n = so; n; )
          t >= n.t && n.c(t - n.t) && (n.c = null), n = n.n;
        return t;
      }
      function Yl() {
        for (var t, n = so, i = 1 / 0; n; )
          n.c ? (n.t < i && (i = n.t), n = (t = n).n) : n = t ? t.n = n.n : so = n.n;
        return ao = t, i;
      }
      function Bs(t, n) {
        return n - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      e.round = function(t, n) {
        return n ? Math.round(t * (n = Math.pow(10, n))) / n : Math.round(t);
      };
      var Kh = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Xh);
      e.formatPrefix = function(t, n) {
        var i = 0;
        return (t = +t) && (t < 0 && (t *= -1), n && (t = e.round(t, Bs(t, n))), i = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), i = Math.max(-24, Math.min(24, Math.floor((i - 1) / 3) * 3))), Kh[8 + i / 3];
      };
      function Xh(t, n) {
        var i = Math.pow(10, I(8 - n) * 3);
        return {
          scale: n > 8 ? function(o) {
            return o / i;
          } : function(o) {
            return o * i;
          },
          symbol: t
        };
      }
      function Gh(t) {
        var n = t.decimal, i = t.thousands, o = t.grouping, a = t.currency, l = o && i ? function(d, f) {
          for (var h = d.length, m = [], g = 0, y = o[0], w = 0; h > 0 && y > 0 && (w + y + 1 > f && (y = Math.max(1, f - w)), m.push(d.substring(h -= y, h + y)), !((w += y + 1) > f)); )
            y = o[g = (g + 1) % o.length];
          return m.reverse().join(i);
        } : It;
        return function(d) {
          var f = Kl.exec(d), h = f[1] || " ", m = f[2] || ">", g = f[3] || "-", y = f[4] || "", w = f[5], x = +f[6], L = f[7], S = f[8], k = f[9], C = 1, P = "", T = "", R = !1, X = !0;
          switch (S && (S = +S.substring(1)), (w || h === "0" && m === "=") && (w = h = "0", m = "="), k) {
            case "n":
              L = !0, k = "g";
              break;
            case "%":
              C = 100, T = "%", k = "f";
              break;
            case "p":
              C = 100, T = "%", k = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              y === "#" && (P = "0" + k.toLowerCase());
            case "c":
              X = !1;
            case "d":
              R = !0, S = 0;
              break;
            case "s":
              C = -1, k = "r";
              break;
          }
          y === "$" && (P = a[0], T = a[1]), k == "r" && !S && (k = "g"), S != null && (k == "g" ? S = Math.max(1, Math.min(21, S)) : (k == "e" || k == "f") && (S = Math.max(0, Math.min(20, S)))), k = Jh.get(k) || Qh;
          var K = w && L;
          return function(V) {
            var q = T;
            if (R && V % 1) return "";
            var lt = V < 0 || V === 0 && 1 / V < 0 ? (V = -V, "-") : g === "-" ? "" : g;
            if (C < 0) {
              var ht = e.formatPrefix(V, S);
              V = ht.scale(V), q = ht.symbol + T;
            } else
              V *= C;
            V = k(V, S);
            var xt = V.lastIndexOf("."), yt, Et;
            if (xt < 0) {
              var Z = X ? V.lastIndexOf("e") : -1;
              Z < 0 ? (yt = V, Et = "") : (yt = V.substring(0, Z), Et = V.substring(Z));
            } else
              yt = V.substring(0, xt), Et = n + V.substring(xt + 1);
            !w && L && (yt = l(yt, 1 / 0));
            var ct = P.length + yt.length + Et.length + (K ? 0 : lt.length), bt = ct < x ? new Array(ct = x - ct + 1).join(h) : "";
            return K && (yt = l(bt + yt, bt.length ? x - Et.length : 1 / 0)), lt += P, V = yt + Et, (m === "<" ? lt + V + bt : m === ">" ? bt + lt + V : m === "^" ? bt.substring(0, ct >>= 1) + lt + V + bt.substring(ct) : lt + (K ? V : bt + V)) + q;
          };
        };
      }
      var Kl = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Jh = e.map({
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
          return (t = e.round(t, Bs(t, n))).toFixed(Math.max(0, Math.min(20, Bs(t * (1 + 1e-15), n))));
        }
      });
      function Qh(t) {
        return t + "";
      }
      var Ot = e.time = {}, Qe = Date;
      function nr() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      nr.prototype = {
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
          rr.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          rr.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          rr.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          rr.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          rr.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          rr.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          rr.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          rr.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          rr.setTime.apply(this._, arguments);
        }
      };
      var rr = Date.prototype;
      function Cr(t, n, i) {
        function o(m) {
          var g = t(m), y = l(g, 1);
          return m - g < y - m ? g : y;
        }
        function a(m) {
          return n(m = t(new Qe(m - 1)), 1), m;
        }
        function l(m, g) {
          return n(m = new Qe(+m), g), m;
        }
        function d(m, g, y) {
          var w = a(m), x = [];
          if (y > 1)
            for (; w < g; )
              i(w) % y || x.push(/* @__PURE__ */ new Date(+w)), n(w, 1);
          else
            for (; w < g; ) x.push(/* @__PURE__ */ new Date(+w)), n(w, 1);
          return x;
        }
        function f(m, g, y) {
          try {
            Qe = nr;
            var w = new nr();
            return w._ = m, d(w, g, y);
          } finally {
            Qe = Date;
          }
        }
        t.floor = t, t.round = o, t.ceil = a, t.offset = l, t.range = d;
        var h = t.utc = fo(t);
        return h.floor = h, h.round = fo(o), h.ceil = fo(a), h.offset = fo(l), h.range = f, t;
      }
      function fo(t) {
        return function(n, i) {
          try {
            Qe = nr;
            var o = new nr();
            return o._ = n, t(o, i)._;
          } finally {
            Qe = Date;
          }
        };
      }
      Ot.year = Cr(function(t) {
        return t = Ot.day(t), t.setMonth(0, 1), t;
      }, function(t, n) {
        t.setFullYear(t.getFullYear() + n);
      }, function(t) {
        return t.getFullYear();
      }), Ot.years = Ot.year.range, Ot.years.utc = Ot.year.utc.range, Ot.day = Cr(function(t) {
        var n = new Qe(2e3, 0);
        return n.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), n;
      }, function(t, n) {
        t.setDate(t.getDate() + n);
      }, function(t) {
        return t.getDate() - 1;
      }), Ot.days = Ot.day.range, Ot.days.utc = Ot.day.utc.range, Ot.dayOfYear = function(t) {
        var n = Ot.year(t);
        return Math.floor((t - n - (t.getTimezoneOffset() - n.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, n) {
        n = 7 - n;
        var i = Ot[t] = Cr(function(o) {
          return (o = Ot.day(o)).setDate(o.getDate() - (o.getDay() + n) % 7), o;
        }, function(o, a) {
          o.setDate(o.getDate() + Math.floor(a) * 7);
        }, function(o) {
          var a = Ot.year(o).getDay();
          return Math.floor((Ot.dayOfYear(o) + (a + n) % 7) / 7) - (a !== n);
        });
        Ot[t + "s"] = i.range, Ot[t + "s"].utc = i.utc.range, Ot[t + "OfYear"] = function(o) {
          var a = Ot.year(o).getDay();
          return Math.floor((Ot.dayOfYear(o) + (a + n) % 7) / 7);
        };
      }), Ot.week = Ot.sunday, Ot.weeks = Ot.sunday.range, Ot.weeks.utc = Ot.sunday.utc.range, Ot.weekOfYear = Ot.sundayOfYear;
      function Zh(t) {
        var n = t.dateTime, i = t.date, o = t.time, a = t.periods, l = t.days, d = t.shortDays, f = t.months, h = t.shortMonths;
        function m(Z) {
          var ct = Z.length;
          function bt(et) {
            for (var mt = [], Rt = -1, Ut = 0, Yt, oe, pe; ++Rt < ct; )
              Z.charCodeAt(Rt) === 37 && (mt.push(Z.slice(Ut, Rt)), (oe = Xl[Yt = Z.charAt(++Rt)]) != null && (Yt = Z.charAt(++Rt)), (pe = R[Yt]) && (Yt = pe(et, oe ?? (Yt === "e" ? " " : "0"))), mt.push(Yt), Ut = Rt + 1);
            return mt.push(Z.slice(Ut, Rt)), mt.join("");
          }
          return bt.parse = function(et) {
            var mt = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, Rt = g(mt, Z, et, 0);
            if (Rt != et.length) return null;
            "p" in mt && (mt.H = mt.H % 12 + mt.p * 12);
            var Ut = mt.Z != null && Qe !== nr, Yt = new (Ut ? nr : Qe)();
            return "j" in mt ? Yt.setFullYear(mt.y, 0, mt.j) : "W" in mt || "U" in mt ? ("w" in mt || (mt.w = "W" in mt ? 1 : 0), Yt.setFullYear(mt.y, 0, 1), Yt.setFullYear(mt.y, 0, "W" in mt ? (mt.w + 6) % 7 + mt.W * 7 - (Yt.getDay() + 5) % 7 : mt.w + mt.U * 7 - (Yt.getDay() + 6) % 7)) : Yt.setFullYear(mt.y, mt.m, mt.d), Yt.setHours(mt.H + (mt.Z / 100 | 0), mt.M + mt.Z % 100, mt.S, mt.L), Ut ? Yt._ : Yt;
          }, bt.toString = function() {
            return Z;
          }, bt;
        }
        function g(Z, ct, bt, et) {
          for (var mt, Rt, Ut, Yt = 0, oe = ct.length, pe = bt.length; Yt < oe; ) {
            if (et >= pe) return -1;
            if (mt = ct.charCodeAt(Yt++), mt === 37) {
              if (Ut = ct.charAt(Yt++), Rt = X[Ut in Xl ? ct.charAt(Yt++) : Ut], !Rt || (et = Rt(Z, bt, et)) < 0) return -1;
            } else if (mt != bt.charCodeAt(et++))
              return -1;
          }
          return et;
        }
        m.utc = function(Z) {
          var ct = m(Z);
          function bt(et) {
            try {
              Qe = nr;
              var mt = new Qe();
              return mt._ = et, ct(mt);
            } finally {
              Qe = Date;
            }
          }
          return bt.parse = function(et) {
            try {
              Qe = nr;
              var mt = ct.parse(et);
              return mt && mt._;
            } finally {
              Qe = Date;
            }
          }, bt.toString = ct.toString, bt;
        }, m.multi = m.utc.multi = pp;
        var y = e.map(), w = ho(l), x = po(l), L = ho(d), S = po(d), k = ho(f), C = po(f), P = ho(h), T = po(h);
        a.forEach(function(Z, ct) {
          y.set(Z.toLowerCase(), ct);
        });
        var R = {
          a: function(Z) {
            return d[Z.getDay()];
          },
          A: function(Z) {
            return l[Z.getDay()];
          },
          b: function(Z) {
            return h[Z.getMonth()];
          },
          B: function(Z) {
            return f[Z.getMonth()];
          },
          c: m(n),
          d: function(Z, ct) {
            return pn(Z.getDate(), ct, 2);
          },
          e: function(Z, ct) {
            return pn(Z.getDate(), ct, 2);
          },
          H: function(Z, ct) {
            return pn(Z.getHours(), ct, 2);
          },
          I: function(Z, ct) {
            return pn(Z.getHours() % 12 || 12, ct, 2);
          },
          j: function(Z, ct) {
            return pn(1 + Ot.dayOfYear(Z), ct, 3);
          },
          L: function(Z, ct) {
            return pn(Z.getMilliseconds(), ct, 3);
          },
          m: function(Z, ct) {
            return pn(Z.getMonth() + 1, ct, 2);
          },
          M: function(Z, ct) {
            return pn(Z.getMinutes(), ct, 2);
          },
          p: function(Z) {
            return a[+(Z.getHours() >= 12)];
          },
          S: function(Z, ct) {
            return pn(Z.getSeconds(), ct, 2);
          },
          U: function(Z, ct) {
            return pn(Ot.sundayOfYear(Z), ct, 2);
          },
          w: function(Z) {
            return Z.getDay();
          },
          W: function(Z, ct) {
            return pn(Ot.mondayOfYear(Z), ct, 2);
          },
          x: m(i),
          X: m(o),
          y: function(Z, ct) {
            return pn(Z.getFullYear() % 100, ct, 2);
          },
          Y: function(Z, ct) {
            return pn(Z.getFullYear() % 1e4, ct, 4);
          },
          Z: dp,
          "%": function() {
            return "%";
          }
        }, X = {
          a: K,
          A: V,
          b: q,
          B: lt,
          c: ht,
          d: Jl,
          e: Jl,
          H: Ql,
          I: Ql,
          j: lp,
          L: fp,
          m: ap,
          M: up,
          p: Et,
          S: cp,
          U: ep,
          w: tp,
          W: np,
          x: xt,
          X: yt,
          y: ip,
          Y: rp,
          Z: op,
          "%": hp
        };
        function K(Z, ct, bt) {
          L.lastIndex = 0;
          var et = L.exec(ct.slice(bt));
          return et ? (Z.w = S.get(et[0].toLowerCase()), bt + et[0].length) : -1;
        }
        function V(Z, ct, bt) {
          w.lastIndex = 0;
          var et = w.exec(ct.slice(bt));
          return et ? (Z.w = x.get(et[0].toLowerCase()), bt + et[0].length) : -1;
        }
        function q(Z, ct, bt) {
          P.lastIndex = 0;
          var et = P.exec(ct.slice(bt));
          return et ? (Z.m = T.get(et[0].toLowerCase()), bt + et[0].length) : -1;
        }
        function lt(Z, ct, bt) {
          k.lastIndex = 0;
          var et = k.exec(ct.slice(bt));
          return et ? (Z.m = C.get(et[0].toLowerCase()), bt + et[0].length) : -1;
        }
        function ht(Z, ct, bt) {
          return g(Z, R.c.toString(), ct, bt);
        }
        function xt(Z, ct, bt) {
          return g(Z, R.x.toString(), ct, bt);
        }
        function yt(Z, ct, bt) {
          return g(Z, R.X.toString(), ct, bt);
        }
        function Et(Z, ct, bt) {
          var et = y.get(ct.slice(bt, bt += 2).toLowerCase());
          return et == null ? -1 : (Z.p = et, bt);
        }
        return m;
      }
      var Xl = {
        "-": "",
        _: " ",
        0: "0"
      }, Me = /^\s*\d+/, Gl = /^%/;
      function pn(t, n, i) {
        var o = t < 0 ? "-" : "", a = (o ? -t : t) + "", l = a.length;
        return o + (l < i ? new Array(i - l + 1).join(n) + a : a);
      }
      function ho(t) {
        return new RegExp("^(?:" + t.map(e.requote).join("|") + ")", "i");
      }
      function po(t) {
        for (var n = new ot(), i = -1, o = t.length; ++i < o; ) n.set(t[i].toLowerCase(), i);
        return n;
      }
      function tp(t, n, i) {
        Me.lastIndex = 0;
        var o = Me.exec(n.slice(i, i + 1));
        return o ? (t.w = +o[0], i + o[0].length) : -1;
      }
      function ep(t, n, i) {
        Me.lastIndex = 0;
        var o = Me.exec(n.slice(i));
        return o ? (t.U = +o[0], i + o[0].length) : -1;
      }
      function np(t, n, i) {
        Me.lastIndex = 0;
        var o = Me.exec(n.slice(i));
        return o ? (t.W = +o[0], i + o[0].length) : -1;
      }
      function rp(t, n, i) {
        Me.lastIndex = 0;
        var o = Me.exec(n.slice(i, i + 4));
        return o ? (t.y = +o[0], i + o[0].length) : -1;
      }
      function ip(t, n, i) {
        Me.lastIndex = 0;
        var o = Me.exec(n.slice(i, i + 2));
        return o ? (t.y = sp(+o[0]), i + o[0].length) : -1;
      }
      function op(t, n, i) {
        return /^[+-]\d{4}$/.test(n = n.slice(i, i + 5)) ? (t.Z = -n, i + 5) : -1;
      }
      function sp(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function ap(t, n, i) {
        Me.lastIndex = 0;
        var o = Me.exec(n.slice(i, i + 2));
        return o ? (t.m = o[0] - 1, i + o[0].length) : -1;
      }
      function Jl(t, n, i) {
        Me.lastIndex = 0;
        var o = Me.exec(n.slice(i, i + 2));
        return o ? (t.d = +o[0], i + o[0].length) : -1;
      }
      function lp(t, n, i) {
        Me.lastIndex = 0;
        var o = Me.exec(n.slice(i, i + 3));
        return o ? (t.j = +o[0], i + o[0].length) : -1;
      }
      function Ql(t, n, i) {
        Me.lastIndex = 0;
        var o = Me.exec(n.slice(i, i + 2));
        return o ? (t.H = +o[0], i + o[0].length) : -1;
      }
      function up(t, n, i) {
        Me.lastIndex = 0;
        var o = Me.exec(n.slice(i, i + 2));
        return o ? (t.M = +o[0], i + o[0].length) : -1;
      }
      function cp(t, n, i) {
        Me.lastIndex = 0;
        var o = Me.exec(n.slice(i, i + 2));
        return o ? (t.S = +o[0], i + o[0].length) : -1;
      }
      function fp(t, n, i) {
        Me.lastIndex = 0;
        var o = Me.exec(n.slice(i, i + 3));
        return o ? (t.L = +o[0], i + o[0].length) : -1;
      }
      function dp(t) {
        var n = t.getTimezoneOffset(), i = n > 0 ? "-" : "+", o = I(n) / 60 | 0, a = I(n) % 60;
        return i + pn(o, "0", 2) + pn(a, "0", 2);
      }
      function hp(t, n, i) {
        Gl.lastIndex = 0;
        var o = Gl.exec(n.slice(i, i + 1));
        return o ? i + o[0].length : -1;
      }
      function pp(t) {
        for (var n = t.length, i = -1; ++i < n; ) t[i][0] = this(t[i][0]);
        return function(o) {
          for (var a = 0, l = t[a]; !l[1](o); ) l = t[++a];
          return l[0](o);
        };
      }
      e.locale = function(t) {
        return {
          numberFormat: Gh(t),
          timeFormat: Zh(t)
        };
      };
      var Zl = e.locale({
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
      e.format = Zl.numberFormat, e.geo = {};
      function js() {
      }
      js.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          tu(t, this.t, mo), tu(mo.s, this.s, this), this.s ? this.t += mo.t : this.s = mo.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var mo = new js();
      function tu(t, n, i) {
        var o = i.s = t + n, a = o - t, l = o - a;
        i.t = t - l + (n - a);
      }
      e.geo.stream = function(t, n) {
        t && eu.hasOwnProperty(t.type) ? eu[t.type](t, n) : go(t, n);
      };
      function go(t, n) {
        t && nu.hasOwnProperty(t.type) && nu[t.type](t, n);
      }
      var eu = {
        Feature: function(t, n) {
          go(t.geometry, n);
        },
        FeatureCollection: function(t, n) {
          for (var i = t.features, o = -1, a = i.length; ++o < a; ) go(i[o].geometry, n);
        }
      }, nu = {
        Sphere: function(t, n) {
          n.sphere();
        },
        Point: function(t, n) {
          t = t.coordinates, n.point(t[0], t[1], t[2]);
        },
        MultiPoint: function(t, n) {
          for (var i = t.coordinates, o = -1, a = i.length; ++o < a; ) t = i[o], n.point(t[0], t[1], t[2]);
        },
        LineString: function(t, n) {
          qs(t.coordinates, n, 0);
        },
        MultiLineString: function(t, n) {
          for (var i = t.coordinates, o = -1, a = i.length; ++o < a; ) qs(i[o], n, 0);
        },
        Polygon: function(t, n) {
          ru(t.coordinates, n);
        },
        MultiPolygon: function(t, n) {
          for (var i = t.coordinates, o = -1, a = i.length; ++o < a; ) ru(i[o], n);
        },
        GeometryCollection: function(t, n) {
          for (var i = t.geometries, o = -1, a = i.length; ++o < a; ) go(i[o], n);
        }
      };
      function qs(t, n, i) {
        var o = -1, a = t.length - i, l;
        for (n.lineStart(); ++o < a; ) l = t[o], n.point(l[0], l[1], l[2]);
        n.lineEnd();
      }
      function ru(t, n) {
        var i = -1, o = t.length;
        for (n.polygonStart(); ++i < o; ) qs(t[i], n, 1);
        n.polygonEnd();
      }
      e.geo.area = function(t) {
        return bo = 0, e.geo.stream(t, Tn), bo;
      };
      var bo, Mr = new js(), Tn = {
        sphere: function() {
          bo += 4 * qt;
        },
        point: Ht,
        lineStart: Ht,
        lineEnd: Ht,
        polygonStart: function() {
          Mr.reset(), Tn.lineStart = mp;
        },
        polygonEnd: function() {
          var t = 2 * Mr;
          bo += t < 0 ? 4 * qt + t : t, Tn.lineStart = Tn.lineEnd = Tn.point = Ht;
        }
      };
      function mp() {
        var t, n, i, o, a;
        Tn.point = function(d, f) {
          Tn.point = l, i = (t = d) * j, o = Math.cos(f = (n = f) * j / 2 + qt / 4), a = Math.sin(f);
        };
        function l(d, f) {
          d *= j, f = f * j / 2 + qt / 4;
          var h = d - i, m = h >= 0 ? 1 : -1, g = m * h, y = Math.cos(f), w = Math.sin(f), x = a * w, L = o * y + x * Math.cos(g), S = x * m * Math.sin(g);
          Mr.add(Math.atan2(S, L)), i = d, o = y, a = w;
        }
        Tn.lineEnd = function() {
          l(t, n);
        };
      }
      function Ar(t) {
        var n = t[0], i = t[1], o = Math.cos(i);
        return [o * Math.cos(n), o * Math.sin(n), Math.sin(i)];
      }
      function _o(t, n) {
        return t[0] * n[0] + t[1] * n[1] + t[2] * n[2];
      }
      function ti(t, n) {
        return [t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]];
      }
      function Hs(t, n) {
        t[0] += n[0], t[1] += n[1], t[2] += n[2];
      }
      function yo(t, n) {
        return [t[0] * n, t[1] * n, t[2] * n];
      }
      function vo(t) {
        var n = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= n, t[1] /= n, t[2] /= n;
      }
      function wo(t) {
        return [Math.atan2(t[1], t[0]), ee(t[2])];
      }
      function Eo(t, n) {
        return I(t[0] - n[0]) < Ct && I(t[1] - n[1]) < Ct;
      }
      e.geo.bounds = /* @__PURE__ */ (function() {
        var t, n, i, o, a, l, d, f, h, m, g, y = {
          point: w,
          lineStart: L,
          lineEnd: S,
          polygonStart: function() {
            y.point = k, y.lineStart = C, y.lineEnd = P, h = 0, Tn.polygonStart();
          },
          polygonEnd: function() {
            Tn.polygonEnd(), y.point = w, y.lineStart = L, y.lineEnd = S, Mr < 0 ? (t = -(i = 180), n = -(o = 90)) : h > Ct ? o = 90 : h < -Ct && (n = -90), g[0] = t, g[1] = i;
          }
        };
        function w(K, V) {
          m.push(g = [t = K, i = K]), V < n && (n = V), V > o && (o = V);
        }
        function x(K, V) {
          var q = Ar([K * j, V * j]);
          if (f) {
            var lt = ti(f, q), ht = [lt[1], -lt[0], 0], xt = ti(ht, lt);
            vo(xt), xt = wo(xt);
            var yt = K - a, Et = yt > 0 ? 1 : -1, Z = xt[0] * W * Et, ct = I(yt) > 180;
            if (ct ^ (Et * a < Z && Z < Et * K)) {
              var bt = xt[1] * W;
              bt > o && (o = bt);
            } else if (Z = (Z + 360) % 360 - 180, ct ^ (Et * a < Z && Z < Et * K)) {
              var bt = -xt[1] * W;
              bt < n && (n = bt);
            } else
              V < n && (n = V), V > o && (o = V);
            ct ? K < a ? T(t, K) > T(t, i) && (i = K) : T(K, i) > T(t, i) && (t = K) : i >= t ? (K < t && (t = K), K > i && (i = K)) : K > a ? T(t, K) > T(t, i) && (i = K) : T(K, i) > T(t, i) && (t = K);
          } else
            w(K, V);
          f = q, a = K;
        }
        function L() {
          y.point = x;
        }
        function S() {
          g[0] = t, g[1] = i, y.point = w, f = null;
        }
        function k(K, V) {
          if (f) {
            var q = K - a;
            h += I(q) > 180 ? q + (q > 0 ? 360 : -360) : q;
          } else l = K, d = V;
          Tn.point(K, V), x(K, V);
        }
        function C() {
          Tn.lineStart();
        }
        function P() {
          k(l, d), Tn.lineEnd(), I(h) > Ct && (t = -(i = 180)), g[0] = t, g[1] = i, f = null;
        }
        function T(K, V) {
          return (V -= K) < 0 ? V + 360 : V;
        }
        function R(K, V) {
          return K[0] - V[0];
        }
        function X(K, V) {
          return V[0] <= V[1] ? V[0] <= K && K <= V[1] : K < V[0] || V[1] < K;
        }
        return function(K) {
          o = i = -(t = n = 1 / 0), m = [], e.geo.stream(K, y);
          var V = m.length;
          if (V) {
            m.sort(R);
            for (var q = 1, lt = m[0], ht, xt = [lt]; q < V; ++q)
              ht = m[q], X(ht[0], lt) || X(ht[1], lt) ? (T(lt[0], ht[1]) > T(lt[0], lt[1]) && (lt[1] = ht[1]), T(ht[0], lt[1]) > T(lt[0], lt[1]) && (lt[0] = ht[0])) : xt.push(lt = ht);
            for (var yt = -1 / 0, Et, V = xt.length - 1, q = 0, lt = xt[V], ht; q <= V; lt = ht, ++q)
              ht = xt[q], (Et = T(lt[1], ht[0])) > yt && (yt = Et, t = ht[0], i = lt[1]);
          }
          return m = g = null, t === 1 / 0 || n === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, n], [i, o]];
        };
      })(), e.geo.centroid = function(t) {
        Si = So = Tr = Rr = ir = fr = dr = Gn = ei = ni = hr = 0, e.geo.stream(t, jn);
        var n = ei, i = ni, o = hr, a = n * n + i * i + o * o;
        return a < Er && (n = fr, i = dr, o = Gn, So < Ct && (n = Tr, i = Rr, o = ir), a = n * n + i * i + o * o, a < Er) ? [NaN, NaN] : [Math.atan2(i, n) * W, ee(o / Math.sqrt(a)) * W];
      };
      var Si, So, Tr, Rr, ir, fr, dr, Gn, ei, ni, hr, jn = {
        sphere: Ht,
        point: Vs,
        lineStart: iu,
        lineEnd: ou,
        polygonStart: function() {
          jn.lineStart = gp;
        },
        polygonEnd: function() {
          jn.lineStart = iu;
        }
      };
      function Vs(t, n) {
        t *= j;
        var i = Math.cos(n *= j);
        ki(i * Math.cos(t), i * Math.sin(t), Math.sin(n));
      }
      function ki(t, n, i) {
        ++Si, Tr += (t - Tr) / Si, Rr += (n - Rr) / Si, ir += (i - ir) / Si;
      }
      function iu() {
        var t, n, i;
        jn.point = function(a, l) {
          a *= j;
          var d = Math.cos(l *= j);
          t = d * Math.cos(a), n = d * Math.sin(a), i = Math.sin(l), jn.point = o, ki(t, n, i);
        };
        function o(a, l) {
          a *= j;
          var d = Math.cos(l *= j), f = d * Math.cos(a), h = d * Math.sin(a), m = Math.sin(l), g = Math.atan2(Math.sqrt((g = n * m - i * h) * g + (g = i * f - t * m) * g + (g = t * h - n * f) * g), t * f + n * h + i * m);
          So += g, fr += g * (t + (t = f)), dr += g * (n + (n = h)), Gn += g * (i + (i = m)), ki(t, n, i);
        }
      }
      function ou() {
        jn.point = Vs;
      }
      function gp() {
        var t, n, i, o, a;
        jn.point = function(d, f) {
          t = d, n = f, jn.point = l, d *= j;
          var h = Math.cos(f *= j);
          i = h * Math.cos(d), o = h * Math.sin(d), a = Math.sin(f), ki(i, o, a);
        }, jn.lineEnd = function() {
          l(t, n), jn.lineEnd = ou, jn.point = Vs;
        };
        function l(d, f) {
          d *= j;
          var h = Math.cos(f *= j), m = h * Math.cos(d), g = h * Math.sin(d), y = Math.sin(f), w = o * y - a * g, x = a * m - i * y, L = i * g - o * m, S = Math.sqrt(w * w + x * x + L * L), k = i * m + o * g + a * y, C = S && -zt(k) / S, P = Math.atan2(S, k);
          ei += C * w, ni += C * x, hr += C * L, So += P, fr += P * (i + (i = m)), dr += P * (o + (o = g)), Gn += P * (a + (a = y)), ki(i, o, a);
        }
      }
      function su(t, n) {
        function i(o, a) {
          return o = t(o, a), n(o[0], o[1]);
        }
        return t.invert && n.invert && (i.invert = function(o, a) {
          return o = n.invert(o, a), o && t.invert(o[0], o[1]);
        }), i;
      }
      function xi() {
        return !0;
      }
      function au(t, n, i, o, a) {
        var l = [], d = [];
        if (t.forEach(function(S) {
          if (!((k = S.length - 1) <= 0)) {
            var k, C = S[0], P = S[k];
            if (Eo(C, P)) {
              a.lineStart();
              for (var T = 0; T < k; ++T) a.point((C = S[T])[0], C[1]);
              a.lineEnd();
              return;
            }
            var R = new ko(C, S, null, !0), X = new ko(C, null, R, !1);
            R.o = X, l.push(R), d.push(X), R = new ko(P, S, null, !1), X = new ko(P, null, R, !0), R.o = X, l.push(R), d.push(X);
          }
        }), d.sort(n), lu(l), lu(d), !!l.length) {
          for (var f = 0, h = i, m = d.length; f < m; ++f)
            d[f].e = h = !h;
          for (var g = l[0], y, w; ; ) {
            for (var x = g, L = !0; x.v; ) if ((x = x.n) === g) return;
            y = x.z, a.lineStart();
            do {
              if (x.v = x.o.v = !0, x.e) {
                if (L)
                  for (var f = 0, m = y.length; f < m; ++f) a.point((w = y[f])[0], w[1]);
                else
                  o(x.x, x.n.x, 1, a);
                x = x.n;
              } else {
                if (L) {
                  y = x.p.z;
                  for (var f = y.length - 1; f >= 0; --f) a.point((w = y[f])[0], w[1]);
                } else
                  o(x.x, x.p.x, -1, a);
                x = x.p;
              }
              x = x.o, y = x.z, L = !L;
            } while (!x.v);
            a.lineEnd();
          }
        }
      }
      function lu(t) {
        if (n = t.length) {
          for (var n, i = 0, o = t[0], a; ++i < n; )
            o.n = a = t[i], a.p = o, o = a;
          o.n = a = t[0], a.p = o;
        }
      }
      function ko(t, n, i, o) {
        this.x = t, this.z = n, this.o = i, this.e = o, this.v = !1, this.n = this.p = null;
      }
      function uu(t, n, i, o) {
        return function(a, l) {
          var d = n(l), f = a.invert(o[0], o[1]), h = {
            point: m,
            lineStart: y,
            lineEnd: w,
            polygonStart: function() {
              h.point = T, h.lineStart = R, h.lineEnd = X, x = [], C = [];
            },
            polygonEnd: function() {
              h.point = m, h.lineStart = y, h.lineEnd = w, x = e.merge(x);
              var K = Ep(f, C);
              x.length ? (k || (l.polygonStart(), k = !0), au(x, _p, K, i, l)) : K && (k || (l.polygonStart(), k = !0), l.lineStart(), i(null, null, 1, l), l.lineEnd()), k && (l.polygonEnd(), k = !1), x = C = null;
            },
            sphere: function() {
              l.polygonStart(), l.lineStart(), i(null, null, 1, l), l.lineEnd(), l.polygonEnd();
            }
          };
          function m(K, V) {
            var q = a(K, V);
            t(K = q[0], V = q[1]) && l.point(K, V);
          }
          function g(K, V) {
            var q = a(K, V);
            d.point(q[0], q[1]);
          }
          function y() {
            h.point = g, d.lineStart();
          }
          function w() {
            h.point = m, d.lineEnd();
          }
          var x, L = cu(), S = n(L), k = !1, C, P;
          function T(K, V) {
            P.push([K, V]);
            var q = a(K, V);
            S.point(q[0], q[1]);
          }
          function R() {
            S.lineStart(), P = [];
          }
          function X() {
            T(P[0][0], P[0][1]), S.lineEnd();
            var K = S.clean(), V = L.buffer(), q, lt = V.length;
            if (P.pop(), C.push(P), P = null, !!lt) {
              if (K & 1) {
                q = V[0];
                var lt = q.length - 1, ht = -1, xt;
                if (lt > 0) {
                  for (k || (l.polygonStart(), k = !0), l.lineStart(); ++ht < lt; ) l.point((xt = q[ht])[0], xt[1]);
                  l.lineEnd();
                }
                return;
              }
              lt > 1 && K & 2 && V.push(V.pop().concat(V.shift())), x.push(V.filter(bp));
            }
          }
          return h;
        };
      }
      function bp(t) {
        return t.length > 1;
      }
      function cu() {
        var t = [], n;
        return {
          lineStart: function() {
            t.push(n = []);
          },
          point: function(i, o) {
            n.push([i, o]);
          },
          lineEnd: Ht,
          buffer: function() {
            var i = t;
            return t = [], n = null, i;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function _p(t, n) {
        return ((t = t.x)[0] < 0 ? t[1] - st - Ct : st - t[1]) - ((n = n.x)[0] < 0 ? n[1] - st - Ct : st - n[1]);
      }
      var fu = uu(xi, yp, wp, [-qt, -qt / 2]);
      function yp(t) {
        var n = NaN, i = NaN, o = NaN, a;
        return {
          lineStart: function() {
            t.lineStart(), a = 1;
          },
          point: function(l, d) {
            var f = l > 0 ? qt : -qt, h = I(l - n);
            I(h - qt) < Ct ? (t.point(n, i = (i + d) / 2 > 0 ? st : -st), t.point(o, i), t.lineEnd(), t.lineStart(), t.point(f, i), t.point(l, i), a = 0) : o !== f && h >= qt && (I(n - o) < Ct && (n -= o * Ct), I(l - f) < Ct && (l -= f * Ct), i = vp(n, i, l, d), t.point(o, i), t.lineEnd(), t.lineStart(), t.point(f, i), a = 0), t.point(n = l, i = d), o = f;
          },
          lineEnd: function() {
            t.lineEnd(), n = i = NaN;
          },
          clean: function() {
            return 2 - a;
          }
        };
      }
      function vp(t, n, i, o) {
        var a, l, d = Math.sin(t - i);
        return I(d) > Ct ? Math.atan((Math.sin(n) * (l = Math.cos(o)) * Math.sin(i) - Math.sin(o) * (a = Math.cos(n)) * Math.sin(t)) / (a * l * d)) : (n + o) / 2;
      }
      function wp(t, n, i, o) {
        var a;
        if (t == null)
          a = i * st, o.point(-qt, a), o.point(0, a), o.point(qt, a), o.point(qt, 0), o.point(qt, -a), o.point(0, -a), o.point(-qt, -a), o.point(-qt, 0), o.point(-qt, a);
        else if (I(t[0] - n[0]) > Ct) {
          var l = t[0] < n[0] ? qt : -qt;
          a = i * l / 2, o.point(-l, a), o.point(0, a), o.point(l, a);
        } else
          o.point(n[0], n[1]);
      }
      function Ep(t, n) {
        var i = t[0], o = t[1], a = [Math.sin(i), -Math.cos(i), 0], l = 0, d = 0;
        Mr.reset();
        for (var f = 0, h = n.length; f < h; ++f) {
          var m = n[f], g = m.length;
          if (g)
            for (var y = m[0], w = y[0], x = y[1] / 2 + qt / 4, L = Math.sin(x), S = Math.cos(x), k = 1; ; ) {
              k === g && (k = 0), t = m[k];
              var C = t[0], P = t[1] / 2 + qt / 4, T = Math.sin(P), R = Math.cos(P), X = C - w, K = X >= 0 ? 1 : -1, V = K * X, q = V > qt, lt = L * T;
              if (Mr.add(Math.atan2(lt * K * Math.sin(V), S * R + lt * Math.cos(V))), l += q ? X + K * dn : X, q ^ w >= i ^ C >= i) {
                var ht = ti(Ar(y), Ar(t));
                vo(ht);
                var xt = ti(a, ht);
                vo(xt);
                var yt = (q ^ X >= 0 ? -1 : 1) * ee(xt[2]);
                (o > yt || o === yt && (ht[0] || ht[1])) && (d += q ^ X >= 0 ? 1 : -1);
              }
              if (!k++) break;
              w = C, L = T, S = R, y = t;
            }
        }
        return (l < -Ct || l < Ct && Mr < -Ct) ^ d & 1;
      }
      function Sp(t) {
        var n = Math.cos(t), i = n > 0, o = I(n) > Ct, a = Js(t, 6 * j);
        return uu(l, d, a, i ? [0, -t] : [-qt, t - qt]);
        function l(m, g) {
          return Math.cos(m) * Math.cos(g) > n;
        }
        function d(m) {
          var g, y, w, x, L;
          return {
            lineStart: function() {
              x = w = !1, L = 1;
            },
            point: function(S, k) {
              var C = [S, k], P, T = l(S, k), R = i ? T ? 0 : h(S, k) : T ? h(S + (S < 0 ? qt : -qt), k) : 0;
              if (!g && (x = w = T) && m.lineStart(), T !== w && (P = f(g, C), (Eo(g, P) || Eo(C, P)) && (C[0] += Ct, C[1] += Ct, T = l(C[0], C[1]))), T !== w)
                L = 0, T ? (m.lineStart(), P = f(C, g), m.point(P[0], P[1])) : (P = f(g, C), m.point(P[0], P[1]), m.lineEnd()), g = P;
              else if (o && g && i ^ T) {
                var X;
                !(R & y) && (X = f(C, g, !0)) && (L = 0, i ? (m.lineStart(), m.point(X[0][0], X[0][1]), m.point(X[1][0], X[1][1]), m.lineEnd()) : (m.point(X[1][0], X[1][1]), m.lineEnd(), m.lineStart(), m.point(X[0][0], X[0][1])));
              }
              T && (!g || !Eo(g, C)) && m.point(C[0], C[1]), g = C, w = T, y = R;
            },
            lineEnd: function() {
              w && m.lineEnd(), g = null;
            },
            clean: function() {
              return L | (x && w) << 1;
            }
          };
        }
        function f(m, g, y) {
          var w = Ar(m), x = Ar(g), L = [1, 0, 0], S = ti(w, x), k = _o(S, S), C = S[0], P = k - C * C;
          if (!P) return !y && m;
          var T = n * k / P, R = -n * C / P, X = ti(L, S), K = yo(L, T), V = yo(S, R);
          Hs(K, V);
          var q = X, lt = _o(K, q), ht = _o(q, q), xt = lt * lt - ht * (_o(K, K) - 1);
          if (!(xt < 0)) {
            var yt = Math.sqrt(xt), Et = yo(q, (-lt - yt) / ht);
            if (Hs(Et, K), Et = wo(Et), !y) return Et;
            var Z = m[0], ct = g[0], bt = m[1], et = g[1], mt;
            ct < Z && (mt = Z, Z = ct, ct = mt);
            var Rt = ct - Z, Ut = I(Rt - qt) < Ct, Yt = Ut || Rt < Ct;
            if (!Ut && et < bt && (mt = bt, bt = et, et = mt), Yt ? Ut ? bt + et > 0 ^ Et[1] < (I(Et[0] - Z) < Ct ? bt : et) : bt <= Et[1] && Et[1] <= et : Rt > qt ^ (Z <= Et[0] && Et[0] <= ct)) {
              var oe = yo(q, (-lt + yt) / ht);
              return Hs(oe, K), [Et, wo(oe)];
            }
          }
        }
        function h(m, g) {
          var y = i ? t : qt - t, w = 0;
          return m < -y ? w |= 1 : m > y && (w |= 2), g < -y ? w |= 4 : g > y && (w |= 8), w;
        }
      }
      function du(t, n, i, o) {
        return function(a) {
          var l = a.a, d = a.b, f = l.x, h = l.y, m = d.x, g = d.y, y = 0, w = 1, x = m - f, L = g - h, S;
          if (S = t - f, !(!x && S > 0)) {
            if (S /= x, x < 0) {
              if (S < y) return;
              S < w && (w = S);
            } else if (x > 0) {
              if (S > w) return;
              S > y && (y = S);
            }
            if (S = i - f, !(!x && S < 0)) {
              if (S /= x, x < 0) {
                if (S > w) return;
                S > y && (y = S);
              } else if (x > 0) {
                if (S < y) return;
                S < w && (w = S);
              }
              if (S = n - h, !(!L && S > 0)) {
                if (S /= L, L < 0) {
                  if (S < y) return;
                  S < w && (w = S);
                } else if (L > 0) {
                  if (S > w) return;
                  S > y && (y = S);
                }
                if (S = o - h, !(!L && S < 0)) {
                  if (S /= L, L < 0) {
                    if (S > w) return;
                    S > y && (y = S);
                  } else if (L > 0) {
                    if (S < y) return;
                    S < w && (w = S);
                  }
                  return y > 0 && (a.a = {
                    x: f + y * x,
                    y: h + y * L
                  }), w < 1 && (a.b = {
                    x: f + w * x,
                    y: h + w * L
                  }), a;
                }
              }
            }
          }
        };
      }
      var xo = 1e9;
      e.geo.clipExtent = function() {
        var t, n, i, o, a, l, d = {
          stream: function(f) {
            return a && (a.valid = !1), a = l(f), a.valid = !0, a;
          },
          extent: function(f) {
            return arguments.length ? (l = hu(t = +f[0][0], n = +f[0][1], i = +f[1][0], o = +f[1][1]), a && (a.valid = !1, a = null), d) : [[t, n], [i, o]];
          }
        };
        return d.extent([[0, 0], [960, 500]]);
      };
      function hu(t, n, i, o) {
        return function(f) {
          var h = f, m = cu(), g = du(t, n, i, o), y, w, x, L = {
            point: P,
            lineStart: xt,
            lineEnd: yt,
            polygonStart: function() {
              f = m, y = [], w = [], ht = !0;
            },
            polygonEnd: function() {
              f = h, y = e.merge(y);
              var Z = S([t, o]), ct = ht && Z, bt = y.length;
              (ct || bt) && (f.polygonStart(), ct && (f.lineStart(), k(null, null, 1, f), f.lineEnd()), bt && au(y, l, Z, k, f), f.polygonEnd()), y = w = x = null;
            }
          };
          function S(Z) {
            for (var ct = 0, bt = w.length, et = Z[1], mt = 0; mt < bt; ++mt)
              for (var Rt = 1, Ut = w[mt], Yt = Ut.length, oe = Ut[0], pe; Rt < Yt; ++Rt)
                pe = Ut[Rt], oe[1] <= et ? pe[1] > et && Ft(oe, pe, Z) > 0 && ++ct : pe[1] <= et && Ft(oe, pe, Z) < 0 && --ct, oe = pe;
            return ct !== 0;
          }
          function k(Z, ct, bt, et) {
            var mt = 0, Rt = 0;
            if (Z == null || (mt = a(Z, bt)) !== (Rt = a(ct, bt)) || d(Z, ct) < 0 ^ bt > 0)
              do
                et.point(mt === 0 || mt === 3 ? t : i, mt > 1 ? o : n);
              while ((mt = (mt + bt + 4) % 4) !== Rt);
            else
              et.point(ct[0], ct[1]);
          }
          function C(Z, ct) {
            return t <= Z && Z <= i && n <= ct && ct <= o;
          }
          function P(Z, ct) {
            C(Z, ct) && f.point(Z, ct);
          }
          var T, R, X, K, V, q, lt, ht;
          function xt() {
            L.point = Et, w && w.push(x = []), lt = !0, q = !1, K = V = NaN;
          }
          function yt() {
            y && (Et(T, R), X && q && m.rejoin(), y.push(m.buffer())), L.point = P, q && f.lineEnd();
          }
          function Et(Z, ct) {
            Z = Math.max(-xo, Math.min(xo, Z)), ct = Math.max(-xo, Math.min(xo, ct));
            var bt = C(Z, ct);
            if (w && x.push([Z, ct]), lt)
              T = Z, R = ct, X = bt, lt = !1, bt && (f.lineStart(), f.point(Z, ct));
            else if (bt && q) f.point(Z, ct);
            else {
              var et = {
                a: {
                  x: K,
                  y: V
                },
                b: {
                  x: Z,
                  y: ct
                }
              };
              g(et) ? (q || (f.lineStart(), f.point(et.a.x, et.a.y)), f.point(et.b.x, et.b.y), bt || f.lineEnd(), ht = !1) : bt && (f.lineStart(), f.point(Z, ct), ht = !1);
            }
            K = Z, V = ct, q = bt;
          }
          return L;
        };
        function a(f, h) {
          return I(f[0] - t) < Ct ? h > 0 ? 0 : 3 : I(f[0] - i) < Ct ? h > 0 ? 2 : 1 : I(f[1] - n) < Ct ? h > 0 ? 1 : 0 : h > 0 ? 3 : 2;
        }
        function l(f, h) {
          return d(f.x, h.x);
        }
        function d(f, h) {
          var m = a(f, 1), g = a(h, 1);
          return m !== g ? m - g : m === 0 ? h[1] - f[1] : m === 1 ? f[0] - h[0] : m === 2 ? f[1] - h[1] : h[0] - f[0];
        }
      }
      function Ws(t) {
        var n = 0, i = qt / 3, o = Xs(t), a = o(n, i);
        return a.parallels = function(l) {
          return arguments.length ? o(n = l[0] * qt / 180, i = l[1] * qt / 180) : [n / qt * 180, i / qt * 180];
        }, a;
      }
      function pu(t, n) {
        var i = Math.sin(t), o = (i + Math.sin(n)) / 2, a = 1 + i * (2 * o - i), l = Math.sqrt(a) / o;
        function d(f, h) {
          var m = Math.sqrt(a - 2 * o * Math.sin(h)) / o;
          return [m * Math.sin(f *= o), l - m * Math.cos(f)];
        }
        return d.invert = function(f, h) {
          var m = l - h;
          return [Math.atan2(f, m) / o, ee((a - (f * f + m * m) * o * o) / (2 * o))];
        }, d;
      }
      (e.geo.conicEqualArea = function() {
        return Ws(pu);
      }).raw = pu, e.geo.albers = function() {
        return e.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, e.geo.albersUsa = function() {
        var t = e.geo.albers(), n = e.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), i = e.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), o, a = {
          point: function(m, g) {
            o = [m, g];
          }
        }, l, d, f;
        function h(m) {
          var g = m[0], y = m[1];
          return o = null, l(g, y), o || (d(g, y), o) || f(g, y), o;
        }
        return h.invert = function(m) {
          var g = t.scale(), y = t.translate(), w = (m[0] - y[0]) / g, x = (m[1] - y[1]) / g;
          return (x >= 0.12 && x < 0.234 && w >= -0.425 && w < -0.214 ? n : x >= 0.166 && x < 0.234 && w >= -0.214 && w < -0.115 ? i : t).invert(m);
        }, h.stream = function(m) {
          var g = t.stream(m), y = n.stream(m), w = i.stream(m);
          return {
            point: function(x, L) {
              g.point(x, L), y.point(x, L), w.point(x, L);
            },
            sphere: function() {
              g.sphere(), y.sphere(), w.sphere();
            },
            lineStart: function() {
              g.lineStart(), y.lineStart(), w.lineStart();
            },
            lineEnd: function() {
              g.lineEnd(), y.lineEnd(), w.lineEnd();
            },
            polygonStart: function() {
              g.polygonStart(), y.polygonStart(), w.polygonStart();
            },
            polygonEnd: function() {
              g.polygonEnd(), y.polygonEnd(), w.polygonEnd();
            }
          };
        }, h.precision = function(m) {
          return arguments.length ? (t.precision(m), n.precision(m), i.precision(m), h) : t.precision();
        }, h.scale = function(m) {
          return arguments.length ? (t.scale(m), n.scale(m * 0.35), i.scale(m), h.translate(t.translate())) : t.scale();
        }, h.translate = function(m) {
          if (!arguments.length) return t.translate();
          var g = t.scale(), y = +m[0], w = +m[1];
          return l = t.translate(m).clipExtent([[y - 0.455 * g, w - 0.238 * g], [y + 0.455 * g, w + 0.238 * g]]).stream(a).point, d = n.translate([y - 0.307 * g, w + 0.201 * g]).clipExtent([[y - 0.425 * g + Ct, w + 0.12 * g + Ct], [y - 0.214 * g - Ct, w + 0.234 * g - Ct]]).stream(a).point, f = i.translate([y - 0.205 * g, w + 0.212 * g]).clipExtent([[y - 0.214 * g + Ct, w + 0.166 * g + Ct], [y - 0.115 * g - Ct, w + 0.234 * g - Ct]]).stream(a).point, h;
        }, h.scale(1070);
      };
      var Ys, Ks, pr = {
        point: Ht,
        lineStart: Ht,
        lineEnd: Ht,
        polygonStart: function() {
          Ks = 0, pr.lineStart = kp;
        },
        polygonEnd: function() {
          pr.lineStart = pr.lineEnd = pr.point = Ht, Ys += I(Ks / 2);
        }
      };
      function kp() {
        var t, n, i, o;
        pr.point = function(l, d) {
          pr.point = a, t = i = l, n = o = d;
        };
        function a(l, d) {
          Ks += o * l - i * d, i = l, o = d;
        }
        pr.lineEnd = function() {
          a(t, n);
        };
      }
      var Co, Mo, Ao, To, xp = {
        point: Cp,
        lineStart: Ht,
        lineEnd: Ht,
        polygonStart: Ht,
        polygonEnd: Ht
      };
      function Cp(t, n) {
        t < Co && (Co = t), t > Ao && (Ao = t), n < Mo && (Mo = n), n > To && (To = n);
      }
      function Mp() {
        var t = mu(4.5), n = [], i = {
          point: o,
          lineStart: function() {
            i.point = a;
          },
          lineEnd: d,
          polygonStart: function() {
            i.lineEnd = f;
          },
          polygonEnd: function() {
            i.lineEnd = d, i.point = o;
          },
          pointRadius: function(h) {
            return t = mu(h), i;
          },
          result: function() {
            if (n.length) {
              var h = n.join("");
              return n = [], h;
            }
          }
        };
        function o(h, m) {
          n.push("M", h, ",", m, t);
        }
        function a(h, m) {
          n.push("M", h, ",", m), i.point = l;
        }
        function l(h, m) {
          n.push("L", h, ",", m);
        }
        function d() {
          i.point = o;
        }
        function f() {
          n.push("Z");
        }
        return i;
      }
      function mu(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var qn = {
        point: Or,
        lineStart: gu,
        lineEnd: bu,
        polygonStart: function() {
          qn.lineStart = Ap;
        },
        polygonEnd: function() {
          qn.point = Or, qn.lineStart = gu, qn.lineEnd = bu;
        }
      };
      function Or(t, n) {
        Tr += t, Rr += n, ++ir;
      }
      function gu() {
        var t, n;
        qn.point = function(o, a) {
          qn.point = i, Or(t = o, n = a);
        };
        function i(o, a) {
          var l = o - t, d = a - n, f = Math.sqrt(l * l + d * d);
          fr += f * (t + o) / 2, dr += f * (n + a) / 2, Gn += f, Or(t = o, n = a);
        }
      }
      function bu() {
        qn.point = Or;
      }
      function Ap() {
        var t, n, i, o;
        qn.point = function(l, d) {
          qn.point = a, Or(t = i = l, n = o = d);
        };
        function a(l, d) {
          var f = l - i, h = d - o, m = Math.sqrt(f * f + h * h);
          fr += m * (i + l) / 2, dr += m * (o + d) / 2, Gn += m, m = o * l - i * d, ei += m * (i + l), ni += m * (o + d), hr += m * 3, Or(i = l, o = d);
        }
        qn.lineEnd = function() {
          a(t, n);
        };
      }
      function Tp(t) {
        var n = 4.5, i = {
          point: o,
          lineStart: function() {
            i.point = a;
          },
          lineEnd: d,
          polygonStart: function() {
            i.lineEnd = f;
          },
          polygonEnd: function() {
            i.lineEnd = d, i.point = o;
          },
          pointRadius: function(h) {
            return n = h, i;
          },
          result: Ht
        };
        function o(h, m) {
          t.moveTo(h + n, m), t.arc(h, m, n, 0, dn);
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
        function f() {
          t.closePath();
        }
        return i;
      }
      function _u(t) {
        var n = 0.5, i = Math.cos(30 * j), o = 16;
        function a(h) {
          return (o ? d : l)(h);
        }
        function l(h) {
          return vu(h, function(m, g) {
            m = t(m, g), h.point(m[0], m[1]);
          });
        }
        function d(h) {
          var m, g, y, w, x, L, S, k, C, P, T, R, X = {
            point: K,
            lineStart: V,
            lineEnd: lt,
            polygonStart: function() {
              h.polygonStart(), X.lineStart = ht;
            },
            polygonEnd: function() {
              h.polygonEnd(), X.lineStart = V;
            }
          };
          function K(Et, Z) {
            Et = t(Et, Z), h.point(Et[0], Et[1]);
          }
          function V() {
            k = NaN, X.point = q, h.lineStart();
          }
          function q(Et, Z) {
            var ct = Ar([Et, Z]), bt = t(Et, Z);
            f(k, C, S, P, T, R, k = bt[0], C = bt[1], S = Et, P = ct[0], T = ct[1], R = ct[2], o, h), h.point(k, C);
          }
          function lt() {
            X.point = K, h.lineEnd();
          }
          function ht() {
            V(), X.point = xt, X.lineEnd = yt;
          }
          function xt(Et, Z) {
            q(m = Et, Z), g = k, y = C, w = P, x = T, L = R, X.point = q;
          }
          function yt() {
            f(k, C, S, P, T, R, g, y, m, w, x, L, o, h), X.lineEnd = lt, lt();
          }
          return X;
        }
        function f(h, m, g, y, w, x, L, S, k, C, P, T, R, X) {
          var K = L - h, V = S - m, q = K * K + V * V;
          if (q > 4 * n && R--) {
            var lt = y + C, ht = w + P, xt = x + T, yt = Math.sqrt(lt * lt + ht * ht + xt * xt), Et = Math.asin(xt /= yt), Z = I(I(xt) - 1) < Ct || I(g - k) < Ct ? (g + k) / 2 : Math.atan2(ht, lt), ct = t(Z, Et), bt = ct[0], et = ct[1], mt = bt - h, Rt = et - m, Ut = V * mt - K * Rt;
            (Ut * Ut / q > n || I((K * mt + V * Rt) / q - 0.5) > 0.3 || y * C + w * P + x * T < i) && (f(h, m, g, y, w, x, bt, et, Z, lt /= yt, ht /= yt, xt, R, X), X.point(bt, et), f(bt, et, Z, lt, ht, xt, L, S, k, C, P, T, R, X));
          }
        }
        return a.precision = function(h) {
          return arguments.length ? (o = (n = h * h) > 0 && 16, a) : Math.sqrt(n);
        }, a;
      }
      e.geo.path = function() {
        var t = 4.5, n, i, o, a, l;
        function d(h) {
          return h && (typeof t == "function" && a.pointRadius(+t.apply(this, arguments)), (!l || !l.valid) && (l = o(a)), e.geo.stream(h, l)), a.result();
        }
        d.area = function(h) {
          return Ys = 0, e.geo.stream(h, o(pr)), Ys;
        }, d.centroid = function(h) {
          return Tr = Rr = ir = fr = dr = Gn = ei = ni = hr = 0, e.geo.stream(h, o(qn)), hr ? [ei / hr, ni / hr] : Gn ? [fr / Gn, dr / Gn] : ir ? [Tr / ir, Rr / ir] : [NaN, NaN];
        }, d.bounds = function(h) {
          return Ao = To = -(Co = Mo = 1 / 0), e.geo.stream(h, o(xp)), [[Co, Mo], [Ao, To]];
        }, d.projection = function(h) {
          return arguments.length ? (o = (n = h) ? h.stream || Rp(h) : It, f()) : n;
        }, d.context = function(h) {
          return arguments.length ? (a = (i = h) == null ? new Mp() : new Tp(h), typeof t != "function" && a.pointRadius(t), f()) : i;
        }, d.pointRadius = function(h) {
          return arguments.length ? (t = typeof h == "function" ? h : (a.pointRadius(+h), +h), d) : t;
        };
        function f() {
          return l = null, d;
        }
        return d.projection(e.geo.albersUsa()).context(null);
      };
      function Rp(t) {
        var n = _u(function(i, o) {
          return t([i * W, o * W]);
        });
        return function(i) {
          return wu(n(i));
        };
      }
      e.geo.transform = function(t) {
        return {
          stream: function(n) {
            var i = new yu(n);
            for (var o in t) i[o] = t[o];
            return i;
          }
        };
      };
      function yu(t) {
        this.stream = t;
      }
      yu.prototype = {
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
      function vu(t, n) {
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
      e.geo.projection = mr, e.geo.projectionMutator = Xs;
      function mr(t) {
        return Xs(function() {
          return t;
        })();
      }
      function Xs(t) {
        var n, i, o, a = _u(function(q, lt) {
          return q = n(q, lt), [q[0] * l + x, L - q[1] * l];
        }), l = 150, d = 480, f = 250, h = 0, m = 0, g = 0, y = 0, w = 0, x, L, S = fu, k = It, C = null, P = null, T;
        function R(q) {
          return q = o(q[0] * j, q[1] * j), [q[0] * l + x, L - q[1] * l];
        }
        function X(q) {
          return q = o.invert((q[0] - x) / l, (L - q[1]) / l), q && [q[0] * W, q[1] * W];
        }
        R.stream = function(q) {
          return T && (T.valid = !1), T = wu(S(i, a(k(q)))), T.valid = !0, T;
        }, R.clipAngle = function(q) {
          return arguments.length ? (S = q == null ? (C = q, fu) : Sp((C = +q) * j), V()) : C;
        }, R.clipExtent = function(q) {
          return arguments.length ? (P = q, k = q ? hu(q[0][0], q[0][1], q[1][0], q[1][1]) : It, V()) : P;
        }, R.scale = function(q) {
          return arguments.length ? (l = +q, K()) : l;
        }, R.translate = function(q) {
          return arguments.length ? (d = +q[0], f = +q[1], K()) : [d, f];
        }, R.center = function(q) {
          return arguments.length ? (h = q[0] % 360 * j, m = q[1] % 360 * j, K()) : [h * W, m * W];
        }, R.rotate = function(q) {
          return arguments.length ? (g = q[0] % 360 * j, y = q[1] % 360 * j, w = q.length > 2 ? q[2] % 360 * j : 0, K()) : [g * W, y * W, w * W];
        }, e.rebind(R, a, "precision");
        function K() {
          o = su(i = Gs(g, y, w), n);
          var q = n(h, m);
          return x = d - q[0] * l, L = f + q[1] * l, V();
        }
        function V() {
          return T && (T.valid = !1, T = null), R;
        }
        return function() {
          return n = t.apply(this, arguments), R.invert = n.invert && X, K();
        };
      }
      function wu(t) {
        return vu(t, function(n, i) {
          t.point(n * j, i * j);
        });
      }
      function Ci(t, n) {
        return [t, n];
      }
      (e.geo.equirectangular = function() {
        return mr(Ci);
      }).raw = Ci.invert = Ci, e.geo.rotation = function(t) {
        t = Gs(t[0] % 360 * j, t[1] * j, t.length > 2 ? t[2] * j : 0);
        function n(i) {
          return i = t(i[0] * j, i[1] * j), i[0] *= W, i[1] *= W, i;
        }
        return n.invert = function(i) {
          return i = t.invert(i[0] * j, i[1] * j), i[0] *= W, i[1] *= W, i;
        }, n;
      };
      function Eu(t, n) {
        return [t > qt ? t - dn : t < -qt ? t + dn : t, n];
      }
      Eu.invert = Ci;
      function Gs(t, n, i) {
        return t ? n || i ? su(ku(t), xu(n, i)) : ku(t) : n || i ? xu(n, i) : Eu;
      }
      function Su(t) {
        return function(n, i) {
          return n += t, [n > qt ? n - dn : n < -qt ? n + dn : n, i];
        };
      }
      function ku(t) {
        var n = Su(t);
        return n.invert = Su(-t), n;
      }
      function xu(t, n) {
        var i = Math.cos(t), o = Math.sin(t), a = Math.cos(n), l = Math.sin(n);
        function d(f, h) {
          var m = Math.cos(h), g = Math.cos(f) * m, y = Math.sin(f) * m, w = Math.sin(h), x = w * i + g * o;
          return [Math.atan2(y * a - x * l, g * i - w * o), ee(x * a + y * l)];
        }
        return d.invert = function(f, h) {
          var m = Math.cos(h), g = Math.cos(f) * m, y = Math.sin(f) * m, w = Math.sin(h), x = w * a - y * l;
          return [Math.atan2(y * a + w * l, g * i + x * o), ee(x * i - g * o)];
        }, d;
      }
      e.geo.circle = function() {
        var t = [0, 0], n, i = 6, o;
        function a() {
          var l = typeof t == "function" ? t.apply(this, arguments) : t, d = Gs(-l[0] * j, -l[1] * j, 0).invert, f = [];
          return o(null, null, 1, {
            point: function(h, m) {
              f.push(h = d(h, m)), h[0] *= W, h[1] *= W;
            }
          }), {
            type: "Polygon",
            coordinates: [f]
          };
        }
        return a.origin = function(l) {
          return arguments.length ? (t = l, a) : t;
        }, a.angle = function(l) {
          return arguments.length ? (o = Js((n = +l) * j, i * j), a) : n;
        }, a.precision = function(l) {
          return arguments.length ? (o = Js(n * j, (i = +l) * j), a) : i;
        }, a.angle(90);
      };
      function Js(t, n) {
        var i = Math.cos(t), o = Math.sin(t);
        return function(a, l, d, f) {
          var h = d * n;
          a != null ? (a = Cu(i, a), l = Cu(i, l), (d > 0 ? a < l : a > l) && (a += d * dn)) : (a = t + d * dn, l = t - 0.5 * h);
          for (var m, g = a; d > 0 ? g > l : g < l; g -= h)
            f.point((m = wo([i, -o * Math.cos(g), -o * Math.sin(g)]))[0], m[1]);
        };
      }
      function Cu(t, n) {
        var i = Ar(n);
        i[0] -= t, vo(i);
        var o = zt(-i[1]);
        return ((-i[2] < 0 ? -o : o) + 2 * Math.PI - Ct) % (2 * Math.PI);
      }
      e.geo.distance = function(t, n) {
        var i = (n[0] - t[0]) * j, o = t[1] * j, a = n[1] * j, l = Math.sin(i), d = Math.cos(i), f = Math.sin(o), h = Math.cos(o), m = Math.sin(a), g = Math.cos(a), y;
        return Math.atan2(Math.sqrt((y = g * l) * y + (y = h * m - f * g * d) * y), f * m + h * g * d);
      }, e.geo.graticule = function() {
        var t, n, i, o, a, l, d, f, h = 10, m = h, g = 90, y = 360, w, x, L, S, k = 2.5;
        function C() {
          return {
            type: "MultiLineString",
            coordinates: P()
          };
        }
        function P() {
          return e.range(Math.ceil(o / g) * g, i, g).map(L).concat(e.range(Math.ceil(f / y) * y, d, y).map(S)).concat(e.range(Math.ceil(n / h) * h, t, h).filter(function(T) {
            return I(T % g) > Ct;
          }).map(w)).concat(e.range(Math.ceil(l / m) * m, a, m).filter(function(T) {
            return I(T % y) > Ct;
          }).map(x));
        }
        return C.lines = function() {
          return P().map(function(T) {
            return {
              type: "LineString",
              coordinates: T
            };
          });
        }, C.outline = function() {
          return {
            type: "Polygon",
            coordinates: [L(o).concat(S(d).slice(1), L(i).reverse().slice(1), S(f).reverse().slice(1))]
          };
        }, C.extent = function(T) {
          return arguments.length ? C.majorExtent(T).minorExtent(T) : C.minorExtent();
        }, C.majorExtent = function(T) {
          return arguments.length ? (o = +T[0][0], i = +T[1][0], f = +T[0][1], d = +T[1][1], o > i && (T = o, o = i, i = T), f > d && (T = f, f = d, d = T), C.precision(k)) : [[o, f], [i, d]];
        }, C.minorExtent = function(T) {
          return arguments.length ? (n = +T[0][0], t = +T[1][0], l = +T[0][1], a = +T[1][1], n > t && (T = n, n = t, t = T), l > a && (T = l, l = a, a = T), C.precision(k)) : [[n, l], [t, a]];
        }, C.step = function(T) {
          return arguments.length ? C.majorStep(T).minorStep(T) : C.minorStep();
        }, C.majorStep = function(T) {
          return arguments.length ? (g = +T[0], y = +T[1], C) : [g, y];
        }, C.minorStep = function(T) {
          return arguments.length ? (h = +T[0], m = +T[1], C) : [h, m];
        }, C.precision = function(T) {
          return arguments.length ? (k = +T, w = Mu(l, a, 90), x = Au(n, t, k), L = Mu(f, d, 90), S = Au(o, i, k), C) : k;
        }, C.majorExtent([[-180, -90 + Ct], [180, 90 - Ct]]).minorExtent([[-180, -80 - Ct], [180, 80 + Ct]]);
      };
      function Mu(t, n, i) {
        var o = e.range(t, n - Ct, i).concat(n);
        return function(a) {
          return o.map(function(l) {
            return [a, l];
          });
        };
      }
      function Au(t, n, i) {
        var o = e.range(t, n - Ct, i).concat(n);
        return function(a) {
          return o.map(function(l) {
            return [l, a];
          });
        };
      }
      function Qs(t) {
        return t.source;
      }
      function Zs(t) {
        return t.target;
      }
      e.geo.greatArc = function() {
        var t = Qs, n, i = Zs, o;
        function a() {
          return {
            type: "LineString",
            coordinates: [n || t.apply(this, arguments), o || i.apply(this, arguments)]
          };
        }
        return a.distance = function() {
          return e.geo.distance(n || t.apply(this, arguments), o || i.apply(this, arguments));
        }, a.source = function(l) {
          return arguments.length ? (t = l, n = typeof l == "function" ? null : l, a) : t;
        }, a.target = function(l) {
          return arguments.length ? (i = l, o = typeof l == "function" ? null : l, a) : i;
        }, a.precision = function() {
          return arguments.length ? a : 0;
        }, a;
      }, e.geo.interpolate = function(t, n) {
        return Op(t[0] * j, t[1] * j, n[0] * j, n[1] * j);
      };
      function Op(t, n, i, o) {
        var a = Math.cos(n), l = Math.sin(n), d = Math.cos(o), f = Math.sin(o), h = a * Math.cos(t), m = a * Math.sin(t), g = d * Math.cos(i), y = d * Math.sin(i), w = 2 * Math.asin(Math.sqrt(de(o - n) + a * d * de(i - t))), x = 1 / Math.sin(w), L = w ? function(S) {
          var k = Math.sin(S *= w) * x, C = Math.sin(w - S) * x, P = C * h + k * g, T = C * m + k * y, R = C * l + k * f;
          return [Math.atan2(T, P) * W, Math.atan2(R, Math.sqrt(P * P + T * T)) * W];
        } : function() {
          return [t * W, n * W];
        };
        return L.distance = w, L;
      }
      e.geo.length = function(t) {
        return ta = 0, e.geo.stream(t, ri), ta;
      };
      var ta, ri = {
        sphere: Ht,
        point: Ht,
        lineStart: Np,
        lineEnd: Ht,
        polygonStart: Ht,
        polygonEnd: Ht
      };
      function Np() {
        var t, n, i;
        ri.point = function(a, l) {
          t = a * j, n = Math.sin(l *= j), i = Math.cos(l), ri.point = o;
        }, ri.lineEnd = function() {
          ri.point = ri.lineEnd = Ht;
        };
        function o(a, l) {
          var d = Math.sin(l *= j), f = Math.cos(l), h = I((a *= j) - t), m = Math.cos(h);
          ta += Math.atan2(Math.sqrt((h = f * Math.sin(h)) * h + (h = i * d - n * f * m) * h), n * d + i * f * m), t = a, n = d, i = f;
        }
      }
      function Mi(t, n) {
        function i(o, a) {
          var l = Math.cos(o), d = Math.cos(a), f = t(l * d);
          return [f * d * Math.sin(o), f * Math.sin(a)];
        }
        return i.invert = function(o, a) {
          var l = Math.sqrt(o * o + a * a), d = n(l), f = Math.sin(d), h = Math.cos(d);
          return [Math.atan2(o * f, l * h), Math.asin(l && a * f / l)];
        }, i;
      }
      var Tu = Mi(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (e.geo.azimuthalEqualArea = function() {
        return mr(Tu);
      }).raw = Tu;
      var Ru = Mi(function(t) {
        var n = Math.acos(t);
        return n && n / Math.sin(n);
      }, It);
      (e.geo.azimuthalEquidistant = function() {
        return mr(Ru);
      }).raw = Ru;
      function Ou(t, n) {
        var i = Math.cos(t), o = function(f) {
          return Math.tan(qt / 4 + f / 2);
        }, a = t === n ? Math.sin(t) : Math.log(i / Math.cos(n)) / Math.log(o(n) / o(t)), l = i * Math.pow(o(t), a) / a;
        if (!a) return Ro;
        function d(f, h) {
          l > 0 ? h < -st + Ct && (h = -st + Ct) : h > st - Ct && (h = st - Ct);
          var m = l / Math.pow(o(h), a);
          return [m * Math.sin(a * f), l - m * Math.cos(a * f)];
        }
        return d.invert = function(f, h) {
          var m = l - h, g = Tt(a) * Math.sqrt(f * f + m * m);
          return [Math.atan2(f, m) / a, 2 * Math.atan(Math.pow(l / g, 1 / a)) - st];
        }, d;
      }
      (e.geo.conicConformal = function() {
        return Ws(Ou);
      }).raw = Ou;
      function Nu(t, n) {
        var i = Math.cos(t), o = t === n ? Math.sin(t) : (i - Math.cos(n)) / (n - t), a = i / o + t;
        if (I(o) < Ct) return Ci;
        function l(d, f) {
          var h = a - f;
          return [h * Math.sin(o * d), a - h * Math.cos(o * d)];
        }
        return l.invert = function(d, f) {
          var h = a - f;
          return [Math.atan2(d, h) / o, a - Tt(o) * Math.sqrt(d * d + h * h)];
        }, l;
      }
      (e.geo.conicEquidistant = function() {
        return Ws(Nu);
      }).raw = Nu;
      var Lu = Mi(function(t) {
        return 1 / t;
      }, Math.atan);
      (e.geo.gnomonic = function() {
        return mr(Lu);
      }).raw = Lu;
      function Ro(t, n) {
        return [t, Math.log(Math.tan(qt / 4 + n / 2))];
      }
      Ro.invert = function(t, n) {
        return [t, 2 * Math.atan(Math.exp(n)) - st];
      };
      function Pu(t) {
        var n = mr(t), i = n.scale, o = n.translate, a = n.clipExtent, l;
        return n.scale = function() {
          var d = i.apply(n, arguments);
          return d === n ? l ? n.clipExtent(null) : n : d;
        }, n.translate = function() {
          var d = o.apply(n, arguments);
          return d === n ? l ? n.clipExtent(null) : n : d;
        }, n.clipExtent = function(d) {
          var f = a.apply(n, arguments);
          if (f === n) {
            if (l = d == null) {
              var h = qt * i(), m = o();
              a([[m[0] - h, m[1] - h], [m[0] + h, m[1] + h]]);
            }
          } else l && (f = null);
          return f;
        }, n.clipExtent(null);
      }
      (e.geo.mercator = function() {
        return Pu(Ro);
      }).raw = Ro;
      var Iu = Mi(function() {
        return 1;
      }, Math.asin);
      (e.geo.orthographic = function() {
        return mr(Iu);
      }).raw = Iu;
      var Du = Mi(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (e.geo.stereographic = function() {
        return mr(Du);
      }).raw = Du;
      function ea(t, n) {
        return [Math.log(Math.tan(qt / 4 + n / 2)), -t];
      }
      ea.invert = function(t, n) {
        return [-n, 2 * Math.atan(Math.exp(t)) - st];
      }, (e.geo.transverseMercator = function() {
        var t = Pu(ea), n = t.center, i = t.rotate;
        return t.center = function(o) {
          return o ? n([-o[1], o[0]]) : (o = n(), [o[1], -o[0]]);
        }, t.rotate = function(o) {
          return o ? i([o[0], o[1], o.length > 2 ? o[2] + 90 : 90]) : (o = i(), [o[0], o[1], o[2] - 90]);
        }, i([0, 0, 90]);
      }).raw = ea, e.geom = {};
      function ii(t) {
        return t[0];
      }
      function Ai(t) {
        return t[1];
      }
      e.geom.hull = function(t) {
        var n = ii, i = Ai;
        if (arguments.length) return o(t);
        function o(a) {
          if (a.length < 3) return [];
          var l = ce(n), d = ce(i), f, h = a.length, m = [], g = [];
          for (f = 0; f < h; f++)
            m.push([+l.call(this, a[f], f), +d.call(this, a[f], f), f]);
          for (m.sort(Lp), f = 0; f < h; f++) g.push([m[f][0], -m[f][1]]);
          var y = Fu(m), w = Fu(g), x = w[0] === y[0], L = w[w.length - 1] === y[y.length - 1], S = [];
          for (f = y.length - 1; f >= 0; --f) S.push(a[m[y[f]][2]]);
          for (f = +x; f < w.length - L; ++f) S.push(a[m[w[f]][2]]);
          return S;
        }
        return o.x = function(a) {
          return arguments.length ? (n = a, o) : n;
        }, o.y = function(a) {
          return arguments.length ? (i = a, o) : i;
        }, o;
      };
      function Fu(t) {
        for (var n = t.length, i = [0, 1], o = 2, a = 2; a < n; a++) {
          for (; o > 1 && Ft(t[i[o - 2]], t[i[o - 1]], t[a]) <= 0; ) --o;
          i[o++] = a;
        }
        return i.slice(0, o);
      }
      function Lp(t, n) {
        return t[0] - n[0] || t[1] - n[1];
      }
      e.geom.polygon = function(t) {
        return Kt(t, Oo), t;
      };
      var Oo = e.geom.polygon.prototype = [];
      Oo.area = function() {
        for (var t = -1, n = this.length, i, o = this[n - 1], a = 0; ++t < n; )
          i = o, o = this[t], a += i[1] * o[0] - i[0] * o[1];
        return a * 0.5;
      }, Oo.centroid = function(t) {
        var n = -1, i = this.length, o = 0, a = 0, l, d = this[i - 1], f;
        for (arguments.length || (t = -1 / (6 * this.area())); ++n < i; )
          l = d, d = this[n], f = l[0] * d[1] - d[0] * l[1], o += (l[0] + d[0]) * f, a += (l[1] + d[1]) * f;
        return [o * t, a * t];
      }, Oo.clip = function(t) {
        for (var n, i = $u(t), o = -1, a = this.length - $u(this), l, d, f = this[a - 1], h, m, g; ++o < a; ) {
          for (n = t.slice(), t.length = 0, h = this[o], m = n[(d = n.length - i) - 1], l = -1; ++l < d; )
            g = n[l], na(g, f, h) ? (na(m, f, h) || t.push(ra(m, g, f, h)), t.push(g)) : na(m, f, h) && t.push(ra(m, g, f, h)), m = g;
          i && t.push(t[0]), f = h;
        }
        return t;
      };
      function na(t, n, i) {
        return (i[0] - n[0]) * (t[1] - n[1]) < (i[1] - n[1]) * (t[0] - n[0]);
      }
      function ra(t, n, i, o) {
        var a = t[0], l = i[0], d = n[0] - a, f = o[0] - l, h = t[1], m = i[1], g = n[1] - h, y = o[1] - m, w = (f * (h - m) - y * (a - l)) / (y * d - f * g);
        return [a + w * d, h + w * g];
      }
      function $u(t) {
        var n = t[0], i = t[t.length - 1];
        return !(n[0] - i[0] || n[1] - i[1]);
      }
      var oi, Nr, si, zu = [], ia, Ti, Uu = [];
      function Pp() {
        Po(this), this.edge = this.site = this.circle = null;
      }
      function Bu(t) {
        var n = zu.pop() || new Pp();
        return n.site = t, n;
      }
      function oa(t) {
        li(t), si.remove(t), zu.push(t), Po(t);
      }
      function Ip(t) {
        var n = t.circle, i = n.x, o = n.cy, a = {
          x: i,
          y: o
        }, l = t.P, d = t.N, f = [t];
        oa(t);
        for (var h = l; h.circle && I(i - h.circle.x) < Ct && I(o - h.circle.cy) < Ct; )
          l = h.P, f.unshift(h), oa(h), h = l;
        f.unshift(h), li(h);
        for (var m = d; m.circle && I(i - m.circle.x) < Ct && I(o - m.circle.cy) < Ct; )
          d = m.N, f.push(m), oa(m), m = d;
        f.push(m), li(m);
        var g = f.length, y;
        for (y = 1; y < g; ++y)
          m = f[y], h = f[y - 1], No(m.edge, h.site, m.site, a);
        h = f[0], m = f[g - 1], m.edge = Ri(h.site, m.site, null, a), ai(h), ai(m);
      }
      function Dp(t) {
        for (var n = t.x, i = t.y, o, a, l, d, f = si._; f; )
          if (l = ju(f, i) - n, l > Ct) f = f.L;
          else if (d = n - Fp(f, i), d > Ct) {
            if (!f.R) {
              o = f;
              break;
            }
            f = f.R;
          } else {
            l > -Ct ? (o = f.P, a = f) : d > -Ct ? (o = f, a = f.N) : o = a = f;
            break;
          }
        var h = Bu(t);
        if (si.insert(o, h), !(!o && !a)) {
          if (o === a) {
            li(o), a = Bu(o.site), si.insert(h, a), h.edge = a.edge = Ri(o.site, h.site), ai(o), ai(a);
            return;
          }
          if (!a) {
            h.edge = Ri(o.site, h.site);
            return;
          }
          li(o), li(a);
          var m = o.site, g = m.x, y = m.y, w = t.x - g, x = t.y - y, L = a.site, S = L.x - g, k = L.y - y, C = 2 * (w * k - x * S), P = w * w + x * x, T = S * S + k * k, R = {
            x: (k * P - x * T) / C + g,
            y: (w * T - S * P) / C + y
          };
          No(a.edge, m, L, R), h.edge = Ri(m, t, null, R), a.edge = Ri(t, L, null, R), ai(o), ai(a);
        }
      }
      function ju(t, n) {
        var i = t.site, o = i.x, a = i.y, l = a - n;
        if (!l) return o;
        var d = t.P;
        if (!d) return -1 / 0;
        i = d.site;
        var f = i.x, h = i.y, m = h - n;
        if (!m) return f;
        var g = f - o, y = 1 / l - 1 / m, w = g / m;
        return y ? (-w + Math.sqrt(w * w - 2 * y * (g * g / (-2 * m) - h + m / 2 + a - l / 2))) / y + o : (o + f) / 2;
      }
      function Fp(t, n) {
        var i = t.N;
        if (i) return ju(i, n);
        var o = t.site;
        return o.y === n ? o.x : 1 / 0;
      }
      function qu(t) {
        this.site = t, this.edges = [];
      }
      qu.prototype.prepare = function() {
        for (var t = this.edges, n = t.length, i; n--; )
          i = t[n].edge, (!i.b || !i.a) && t.splice(n, 1);
        return t.sort(Hu), t.length;
      };
      function $p(t) {
        for (var n = t[0][0], i = t[1][0], o = t[0][1], a = t[1][1], l, d, f, h, m = Nr, g = m.length, y, w, x, L, S, k; g--; )
          if (y = m[g], !(!y || !y.prepare()))
            for (x = y.edges, L = x.length, w = 0; w < L; )
              k = x[w].end(), f = k.x, h = k.y, S = x[++w % L].start(), l = S.x, d = S.y, (I(f - l) > Ct || I(h - d) > Ct) && (x.splice(w, 0, new Lo(jp(y.site, k, I(f - n) < Ct && a - h > Ct ? {
                x: n,
                y: I(l - n) < Ct ? d : a
              } : I(h - a) < Ct && i - f > Ct ? {
                x: I(d - a) < Ct ? l : i,
                y: a
              } : I(f - i) < Ct && h - o > Ct ? {
                x: i,
                y: I(l - i) < Ct ? d : o
              } : I(h - o) < Ct && f - n > Ct ? {
                x: I(d - o) < Ct ? l : n,
                y: o
              } : null), y.site, null)), ++L);
      }
      function Hu(t, n) {
        return n.angle - t.angle;
      }
      function zp() {
        Po(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function ai(t) {
        var n = t.P, i = t.N;
        if (!(!n || !i)) {
          var o = n.site, a = t.site, l = i.site;
          if (o !== l) {
            var d = a.x, f = a.y, h = o.x - d, m = o.y - f, g = l.x - d, k = l.y - f, y = 2 * (h * k - m * g);
            if (!(y >= -Er)) {
              var w = h * h + m * m, x = g * g + k * k, L = (k * w - m * x) / y, S = (h * x - g * w) / y, k = S + f, C = Uu.pop() || new zp();
              C.arc = t, C.site = a, C.x = L + d, C.y = k + Math.sqrt(L * L + S * S), C.cy = k, t.circle = C;
              for (var P = null, T = Ti._; T; )
                if (C.y < T.y || C.y === T.y && C.x <= T.x)
                  if (T.L) T = T.L;
                  else {
                    P = T.P;
                    break;
                  }
                else if (T.R) T = T.R;
                else {
                  P = T;
                  break;
                }
              Ti.insert(P, C), P || (ia = C);
            }
          }
        }
      }
      function li(t) {
        var n = t.circle;
        n && (n.P || (ia = n.N), Ti.remove(n), Uu.push(n), Po(n), t.circle = null);
      }
      function Up(t) {
        for (var n = oi, i = du(t[0][0], t[0][1], t[1][0], t[1][1]), o = n.length, a; o--; )
          a = n[o], (!Bp(a, t) || !i(a) || I(a.a.x - a.b.x) < Ct && I(a.a.y - a.b.y) < Ct) && (a.a = a.b = null, n.splice(o, 1));
      }
      function Bp(t, n) {
        var i = t.b;
        if (i) return !0;
        var o = t.a, a = n[0][0], l = n[1][0], d = n[0][1], f = n[1][1], h = t.l, m = t.r, g = h.x, y = h.y, w = m.x, x = m.y, L = (g + w) / 2, S = (y + x) / 2, k, C;
        if (x === y) {
          if (L < a || L >= l) return;
          if (g > w) {
            if (!o) o = {
              x: L,
              y: d
            };
            else if (o.y >= f) return;
            i = {
              x: L,
              y: f
            };
          } else {
            if (!o) o = {
              x: L,
              y: f
            };
            else if (o.y < d) return;
            i = {
              x: L,
              y: d
            };
          }
        } else if (k = (g - w) / (x - y), C = S - k * L, k < -1 || k > 1)
          if (g > w) {
            if (!o) o = {
              x: (d - C) / k,
              y: d
            };
            else if (o.y >= f) return;
            i = {
              x: (f - C) / k,
              y: f
            };
          } else {
            if (!o) o = {
              x: (f - C) / k,
              y: f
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
      function Vu(t, n) {
        this.l = t, this.r = n, this.a = this.b = null;
      }
      function Ri(t, n, i, o) {
        var a = new Vu(t, n);
        return oi.push(a), i && No(a, t, n, i), o && No(a, n, t, o), Nr[t.i].edges.push(new Lo(a, t, n)), Nr[n.i].edges.push(new Lo(a, n, t)), a;
      }
      function jp(t, n, i) {
        var o = new Vu(t, null);
        return o.a = n, o.b = i, oi.push(o), o;
      }
      function No(t, n, i, o) {
        !t.a && !t.b ? (t.a = o, t.l = n, t.r = i) : t.l === i ? t.b = o : t.a = o;
      }
      function Lo(t, n, i) {
        var o = t.a, a = t.b;
        this.edge = t, this.site = n, this.angle = i ? Math.atan2(i.y - n.y, i.x - n.x) : t.l === n ? Math.atan2(a.x - o.x, o.y - a.y) : Math.atan2(o.x - a.x, a.y - o.y);
      }
      Lo.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function sa() {
        this._ = null;
      }
      function Po(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      sa.prototype = {
        insert: function(t, n) {
          var i, o, a;
          if (t) {
            if (n.P = t, n.N = t.N, t.N && (t.N.P = n), t.N = n, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = n;
            } else
              t.R = n;
            i = t;
          } else this._ ? (t = Wu(this._), n.P = null, n.N = t, t.P = t.L = n, i = t) : (n.P = n.N = null, this._ = n, i = null);
          for (n.L = n.R = null, n.U = i, n.C = !0, t = n; i && i.C; )
            o = i.U, i === o.L ? (a = o.R, a && a.C ? (i.C = a.C = !1, o.C = !0, t = o) : (t === i.R && (Oi(this, i), t = i, i = t.U), i.C = !1, o.C = !0, Ni(this, o))) : (a = o.L, a && a.C ? (i.C = a.C = !1, o.C = !0, t = o) : (t === i.L && (Ni(this, i), t = i, i = t.U), i.C = !1, o.C = !0, Oi(this, o))), i = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var n = t.U, i, o = t.L, a = t.R, l, d;
          if (o ? a ? l = Wu(a) : l = o : l = a, n ? n.L === t ? n.L = l : n.R = l : this._ = l, o && a ? (d = l.C, l.C = t.C, l.L = o, o.U = l, l !== a ? (n = l.U, l.U = t.U, t = l.R, n.L = t, l.R = a, a.U = l) : (l.U = n, n = l, t = l.R)) : (d = t.C, t = l), t && (t.U = n), !d) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === n.L) {
                if (i = n.R, i.C && (i.C = !1, n.C = !0, Oi(this, n), i = n.R), i.L && i.L.C || i.R && i.R.C) {
                  (!i.R || !i.R.C) && (i.L.C = !1, i.C = !0, Ni(this, i), i = n.R), i.C = n.C, n.C = i.R.C = !1, Oi(this, n), t = this._;
                  break;
                }
              } else if (i = n.L, i.C && (i.C = !1, n.C = !0, Ni(this, n), i = n.L), i.L && i.L.C || i.R && i.R.C) {
                (!i.L || !i.L.C) && (i.R.C = !1, i.C = !0, Oi(this, i), i = n.L), i.C = n.C, n.C = i.L.C = !1, Ni(this, n), t = this._;
                break;
              }
              i.C = !0, t = n, n = n.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function Oi(t, n) {
        var i = n, o = n.R, a = i.U;
        a ? a.L === i ? a.L = o : a.R = o : t._ = o, o.U = a, i.U = o, i.R = o.L, i.R && (i.R.U = i), o.L = i;
      }
      function Ni(t, n) {
        var i = n, o = n.L, a = i.U;
        a ? a.L === i ? a.L = o : a.R = o : t._ = o, o.U = a, i.U = o, i.L = o.R, i.L && (i.L.U = i), o.R = i;
      }
      function Wu(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function aa(t, n) {
        var i = t.sort(qp).pop(), o, a, l;
        for (oi = [], Nr = new Array(t.length), si = new sa(), Ti = new sa(); ; )
          if (l = ia, i && (!l || i.y < l.y || i.y === l.y && i.x < l.x))
            (i.x !== o || i.y !== a) && (Nr[i.i] = new qu(i), Dp(i), o = i.x, a = i.y), i = t.pop();
          else if (l)
            Ip(l.arc);
          else
            break;
        n && (Up(n), $p(n));
        var d = {
          cells: Nr,
          edges: oi
        };
        return si = Ti = oi = Nr = null, d;
      }
      function qp(t, n) {
        return n.y - t.y || n.x - t.x;
      }
      e.geom.voronoi = function(t) {
        var n = ii, i = Ai, o = n, a = i, l = Io;
        if (t) return d(t);
        function d(h) {
          var m = new Array(h.length), g = l[0][0], y = l[0][1], w = l[1][0], x = l[1][1];
          return aa(f(h), l).cells.forEach(function(L, S) {
            var k = L.edges, C = L.site, P = m[S] = k.length ? k.map(function(T) {
              var R = T.start();
              return [R.x, R.y];
            }) : C.x >= g && C.x <= w && C.y >= y && C.y <= x ? [[g, x], [w, x], [w, y], [g, y]] : [];
            P.point = h[S];
          }), m;
        }
        function f(h) {
          return h.map(function(m, g) {
            return {
              x: Math.round(o(m, g) / Ct) * Ct,
              y: Math.round(a(m, g) / Ct) * Ct,
              i: g
            };
          });
        }
        return d.links = function(h) {
          return aa(f(h)).edges.filter(function(m) {
            return m.l && m.r;
          }).map(function(m) {
            return {
              source: h[m.l.i],
              target: h[m.r.i]
            };
          });
        }, d.triangles = function(h) {
          var m = [];
          return aa(f(h)).cells.forEach(function(g, y) {
            for (var w = g.site, x = g.edges.sort(Hu), L = -1, S = x.length, k, C = x[S - 1].edge, P = C.l === w ? C.r : C.l; ++L < S; )
              k = P, C = x[L].edge, P = C.l === w ? C.r : C.l, y < k.i && y < P.i && Hp(w, k, P) < 0 && m.push([h[y], h[k.i], h[P.i]]);
          }), m;
        }, d.x = function(h) {
          return arguments.length ? (o = ce(n = h), d) : n;
        }, d.y = function(h) {
          return arguments.length ? (a = ce(i = h), d) : i;
        }, d.clipExtent = function(h) {
          return arguments.length ? (l = h ?? Io, d) : l === Io ? null : l;
        }, d.size = function(h) {
          return arguments.length ? d.clipExtent(h && [[0, 0], h]) : l === Io ? null : l && l[1];
        }, d;
      };
      var Io = [[-1e6, -1e6], [1e6, 1e6]];
      function Hp(t, n, i) {
        return (t.x - i.x) * (n.y - t.y) - (t.x - n.x) * (i.y - t.y);
      }
      e.geom.delaunay = function(t) {
        return e.geom.voronoi().triangles(t);
      }, e.geom.quadtree = function(t, n, i, o, a) {
        var l = ii, d = Ai, f;
        if (f = arguments.length)
          return l = Vp, d = Wp, f === 3 && (a = i, o = n, i = n = 0), h(t);
        function h(m) {
          var g, y = ce(l), w = ce(d), x, L, S, k, C, P, T, R;
          if (n != null)
            C = n, P = i, T = o, R = a;
          else if (T = R = -(C = P = 1 / 0), x = [], L = [], k = m.length, f) for (S = 0; S < k; ++S)
            g = m[S], g.x < C && (C = g.x), g.y < P && (P = g.y), g.x > T && (T = g.x), g.y > R && (R = g.y), x.push(g.x), L.push(g.y);
          else for (S = 0; S < k; ++S) {
            var X = +y(g = m[S], S), K = +w(g, S);
            X < C && (C = X), K < P && (P = K), X > T && (T = X), K > R && (R = K), x.push(X), L.push(K);
          }
          var V = T - C, q = R - P;
          V > q ? R = P + V : T = C + q;
          function lt(yt, Et, Z, ct, bt, et, mt, Rt) {
            if (!(isNaN(Z) || isNaN(ct)))
              if (yt.leaf) {
                var Ut = yt.x, Yt = yt.y;
                if (Ut != null)
                  if (I(Ut - Z) + I(Yt - ct) < 0.01)
                    ht(yt, Et, Z, ct, bt, et, mt, Rt);
                  else {
                    var oe = yt.point;
                    yt.x = yt.y = yt.point = null, ht(yt, oe, Ut, Yt, bt, et, mt, Rt), ht(yt, Et, Z, ct, bt, et, mt, Rt);
                  }
                else
                  yt.x = Z, yt.y = ct, yt.point = Et;
              } else
                ht(yt, Et, Z, ct, bt, et, mt, Rt);
          }
          function ht(yt, Et, Z, ct, bt, et, mt, Rt) {
            var Ut = (bt + mt) * 0.5, Yt = (et + Rt) * 0.5, oe = Z >= Ut, pe = ct >= Yt, an = pe << 1 | oe;
            yt.leaf = !1, yt = yt.nodes[an] || (yt.nodes[an] = Yu()), oe ? bt = Ut : mt = Ut, pe ? et = Yt : Rt = Yt, lt(yt, Et, Z, ct, bt, et, mt, Rt);
          }
          var xt = Yu();
          if (xt.add = function(yt) {
            lt(xt, yt, +y(yt, ++S), +w(yt, S), C, P, T, R);
          }, xt.visit = function(yt) {
            Li(yt, xt, C, P, T, R);
          }, xt.find = function(yt) {
            return Yp(xt, yt[0], yt[1], C, P, T, R);
          }, S = -1, n == null) {
            for (; ++S < k; )
              lt(xt, m[S], x[S], L[S], C, P, T, R);
            --S;
          } else m.forEach(xt.add);
          return x = L = m = g = null, xt;
        }
        return h.x = function(m) {
          return arguments.length ? (l = m, h) : l;
        }, h.y = function(m) {
          return arguments.length ? (d = m, h) : d;
        }, h.extent = function(m) {
          return arguments.length ? (m == null ? n = i = o = a = null : (n = +m[0][0], i = +m[0][1], o = +m[1][0], a = +m[1][1]), h) : n == null ? null : [[n, i], [o, a]];
        }, h.size = function(m) {
          return arguments.length ? (m == null ? n = i = o = a = null : (n = i = 0, o = +m[0], a = +m[1]), h) : n == null ? null : [o - n, a - i];
        }, h;
      };
      function Vp(t) {
        return t.x;
      }
      function Wp(t) {
        return t.y;
      }
      function Yu() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Li(t, n, i, o, a, l) {
        if (!t(n, i, o, a, l)) {
          var d = (i + a) * 0.5, f = (o + l) * 0.5, h = n.nodes;
          h[0] && Li(t, h[0], i, o, d, f), h[1] && Li(t, h[1], d, o, a, f), h[2] && Li(t, h[2], i, f, d, l), h[3] && Li(t, h[3], d, f, a, l);
        }
      }
      function Yp(t, n, i, o, a, l, d) {
        var f = 1 / 0, h;
        return (function m(g, y, w, x, L) {
          if (!(y > l || w > d || x < o || L < a)) {
            if (S = g.point) {
              var S, k = n - g.x, C = i - g.y, P = k * k + C * C;
              if (P < f) {
                var T = Math.sqrt(f = P);
                o = n - T, a = i - T, l = n + T, d = i + T, h = S;
              }
            }
            for (var R = g.nodes, X = (y + x) * 0.5, K = (w + L) * 0.5, V = n >= X, q = i >= K, lt = q << 1 | V, ht = lt + 4; lt < ht; ++lt)
              if (g = R[lt & 3]) switch (lt & 3) {
                case 0:
                  m(g, y, w, X, K);
                  break;
                case 1:
                  m(g, X, w, x, K);
                  break;
                case 2:
                  m(g, y, K, X, L);
                  break;
                case 3:
                  m(g, X, K, x, L);
                  break;
              }
          }
        })(t, o, a, l, d), h;
      }
      e.interpolateRgb = la;
      function la(t, n) {
        t = e.rgb(t), n = e.rgb(n);
        var i = t.r, o = t.g, a = t.b, l = n.r - i, d = n.g - o, f = n.b - a;
        return function(h) {
          return "#" + Zr(Math.round(i + l * h)) + Zr(Math.round(o + d * h)) + Zr(Math.round(a + f * h));
        };
      }
      e.interpolateObject = Ku;
      function Ku(t, n) {
        var i = {}, o = {}, a;
        for (a in t)
          a in n ? i[a] = Lr(t[a], n[a]) : o[a] = t[a];
        for (a in n)
          a in t || (o[a] = n[a]);
        return function(l) {
          for (a in i) o[a] = i[a](l);
          return o;
        };
      }
      e.interpolateNumber = or;
      function or(t, n) {
        return t = +t, n = +n, function(i) {
          return t * (1 - i) + n * i;
        };
      }
      e.interpolateString = Xu;
      function Xu(t, n) {
        var i = ua.lastIndex = ca.lastIndex = 0, o, a, l, d = -1, f = [], h = [];
        for (t = t + "", n = n + ""; (o = ua.exec(t)) && (a = ca.exec(n)); )
          (l = a.index) > i && (l = n.slice(i, l), f[d] ? f[d] += l : f[++d] = l), (o = o[0]) === (a = a[0]) ? f[d] ? f[d] += a : f[++d] = a : (f[++d] = null, h.push({
            i: d,
            x: or(o, a)
          })), i = ca.lastIndex;
        return i < n.length && (l = n.slice(i), f[d] ? f[d] += l : f[++d] = l), f.length < 2 ? h[0] ? (n = h[0].x, function(m) {
          return n(m) + "";
        }) : function() {
          return n;
        } : (n = h.length, function(m) {
          for (var g = 0, y; g < n; ++g) f[(y = h[g]).i] = y.x(m);
          return f.join("");
        });
      }
      var ua = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, ca = new RegExp(ua.source, "g");
      e.interpolate = Lr;
      function Lr(t, n) {
        for (var i = e.interpolators.length, o; --i >= 0 && !(o = e.interpolators[i](t, n)); ) ;
        return o;
      }
      e.interpolators = [function(t, n) {
        var i = typeof n;
        return (i === "string" ? io.has(n.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(n) ? la : Xu : n instanceof ne ? la : Array.isArray(n) ? Do : i === "object" && isNaN(n) ? Ku : or)(t, n);
      }], e.interpolateArray = Do;
      function Do(t, n) {
        var i = [], o = [], a = t.length, l = n.length, d = Math.min(t.length, n.length), f;
        for (f = 0; f < d; ++f) i.push(Lr(t[f], n[f]));
        for (; f < a; ++f) o[f] = t[f];
        for (; f < l; ++f) o[f] = n[f];
        return function(h) {
          for (f = 0; f < d; ++f) o[f] = i[f](h);
          return o;
        };
      }
      var Gu = function() {
        return It;
      }, Kp = e.map({
        linear: Gu,
        poly: tm,
        quad: function() {
          return Jp;
        },
        cubic: function() {
          return Qp;
        },
        sin: function() {
          return em;
        },
        exp: function() {
          return nm;
        },
        circle: function() {
          return rm;
        },
        elastic: im,
        back: om,
        bounce: function() {
          return sm;
        }
      }), Xp = e.map({
        in: It,
        out: Ju,
        "in-out": Qu,
        "out-in": function(t) {
          return Qu(Ju(t));
        }
      });
      e.ease = function(t) {
        var n = t.indexOf("-"), i = n >= 0 ? t.slice(0, n) : t, o = n >= 0 ? t.slice(n + 1) : "in";
        return i = Kp.get(i) || Gu, o = Xp.get(o) || It, Gp(o(i.apply(null, s.call(arguments, 1))));
      };
      function Gp(t) {
        return function(n) {
          return n <= 0 ? 0 : n >= 1 ? 1 : t(n);
        };
      }
      function Ju(t) {
        return function(n) {
          return 1 - t(1 - n);
        };
      }
      function Qu(t) {
        return function(n) {
          return 0.5 * (n < 0.5 ? t(2 * n) : 2 - t(2 - 2 * n));
        };
      }
      function Jp(t) {
        return t * t;
      }
      function Qp(t) {
        return t * t * t;
      }
      function Zp(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var n = t * t, i = n * t;
        return 4 * (t < 0.5 ? i : 3 * (t - n) + i - 0.75);
      }
      function tm(t) {
        return function(n) {
          return Math.pow(n, t);
        };
      }
      function em(t) {
        return 1 - Math.cos(t * st);
      }
      function nm(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function rm(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function im(t, n) {
        var i;
        return arguments.length < 2 && (n = 0.45), arguments.length ? i = n / dn * Math.asin(1 / t) : (t = 1, i = n / 4), function(o) {
          return 1 + t * Math.pow(2, -10 * o) * Math.sin((o - i) * dn / n);
        };
      }
      function om(t) {
        return t || (t = 1.70158), function(n) {
          return n * n * ((t + 1) * n - t);
        };
      }
      function sm(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      e.interpolateHcl = am;
      function am(t, n) {
        t = e.hcl(t), n = e.hcl(n);
        var i = t.h, o = t.c, a = t.l, l = n.h - i, d = n.c - o, f = n.l - a;
        return isNaN(d) && (d = 0, o = isNaN(o) ? n.c : o), isNaN(l) ? (l = 0, i = isNaN(i) ? n.h : i) : l > 180 ? l -= 360 : l < -180 && (l += 360), function(h) {
          return he(i + l * h, o + d * h, a + f * h) + "";
        };
      }
      e.interpolateHsl = lm;
      function lm(t, n) {
        t = e.hsl(t), n = e.hsl(n);
        var i = t.h, o = t.s, a = t.l, l = n.h - i, d = n.s - o, f = n.l - a;
        return isNaN(d) && (d = 0, o = isNaN(o) ? n.s : o), isNaN(l) ? (l = 0, i = isNaN(i) ? n.h : i) : l > 180 ? l -= 360 : l < -180 && (l += 360), function(h) {
          return sn(i + l * h, o + d * h, a + f * h) + "";
        };
      }
      e.interpolateLab = um;
      function um(t, n) {
        t = e.lab(t), n = e.lab(n);
        var i = t.l, o = t.a, a = t.b, l = n.l - i, d = n.a - o, f = n.b - a;
        return function(h) {
          return zl(i + l * h, o + d * h, a + f * h) + "";
        };
      }
      e.interpolateRound = Zu;
      function Zu(t, n) {
        return n -= t, function(i) {
          return Math.round(t + n * i);
        };
      }
      e.transform = function(t) {
        var n = c.createElementNS(e.ns.prefix.svg, "g");
        return (e.transform = function(i) {
          if (i != null) {
            n.setAttribute("transform", i);
            var o = n.transform.baseVal.consolidate();
          }
          return new tc(o ? o.matrix : fm);
        })(t);
      };
      function tc(t) {
        var n = [t.a, t.b], i = [t.c, t.d], o = nc(n), a = ec(n, i), l = nc(cm(i, n, -a)) || 0;
        n[0] * i[1] < i[0] * n[1] && (n[0] *= -1, n[1] *= -1, o *= -1, a *= -1), this.rotate = (o ? Math.atan2(n[1], n[0]) : Math.atan2(-i[0], i[1])) * W, this.translate = [t.e, t.f], this.scale = [o, l], this.skew = l ? Math.atan2(a, l) * W : 0;
      }
      tc.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function ec(t, n) {
        return t[0] * n[0] + t[1] * n[1];
      }
      function nc(t) {
        var n = Math.sqrt(ec(t, t));
        return n && (t[0] /= n, t[1] /= n), n;
      }
      function cm(t, n, i) {
        return t[0] += i * n[0], t[1] += i * n[1], t;
      }
      var fm = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      e.interpolateTransform = rc;
      function ui(t) {
        return t.length ? t.pop() + "," : "";
      }
      function dm(t, n, i, o) {
        if (t[0] !== n[0] || t[1] !== n[1]) {
          var a = i.push("translate(", null, ",", null, ")");
          o.push({
            i: a - 4,
            x: or(t[0], n[0])
          }, {
            i: a - 2,
            x: or(t[1], n[1])
          });
        } else (n[0] || n[1]) && i.push("translate(" + n + ")");
      }
      function hm(t, n, i, o) {
        t !== n ? (t - n > 180 ? n += 360 : n - t > 180 && (t += 360), o.push({
          i: i.push(ui(i) + "rotate(", null, ")") - 2,
          x: or(t, n)
        })) : n && i.push(ui(i) + "rotate(" + n + ")");
      }
      function pm(t, n, i, o) {
        t !== n ? o.push({
          i: i.push(ui(i) + "skewX(", null, ")") - 2,
          x: or(t, n)
        }) : n && i.push(ui(i) + "skewX(" + n + ")");
      }
      function mm(t, n, i, o) {
        if (t[0] !== n[0] || t[1] !== n[1]) {
          var a = i.push(ui(i) + "scale(", null, ",", null, ")");
          o.push({
            i: a - 4,
            x: or(t[0], n[0])
          }, {
            i: a - 2,
            x: or(t[1], n[1])
          });
        } else (n[0] !== 1 || n[1] !== 1) && i.push(ui(i) + "scale(" + n + ")");
      }
      function rc(t, n) {
        var i = [], o = [];
        return t = e.transform(t), n = e.transform(n), dm(t.translate, n.translate, i, o), hm(t.rotate, n.rotate, i, o), pm(t.skew, n.skew, i, o), mm(t.scale, n.scale, i, o), t = n = null, function(a) {
          for (var l = -1, d = o.length, f; ++l < d; ) i[(f = o[l]).i] = f.x(a);
          return i.join("");
        };
      }
      function gm(t, n) {
        return n = (n -= t = +t) || 1 / n, function(i) {
          return (i - t) / n;
        };
      }
      function bm(t, n) {
        return n = (n -= t = +t) || 1 / n, function(i) {
          return Math.max(0, Math.min(1, (i - t) / n));
        };
      }
      e.layout = {}, e.layout.bundle = function() {
        return function(t) {
          for (var n = [], i = -1, o = t.length; ++i < o; ) n.push(_m(t[i]));
          return n;
        };
      };
      function _m(t) {
        for (var n = t.source, i = t.target, o = ym(n, i), a = [n]; n !== o; )
          n = n.parent, a.push(n);
        for (var l = a.length; i !== o; )
          a.splice(l, 0, i), i = i.parent;
        return a;
      }
      function ic(t) {
        for (var n = [], i = t.parent; i != null; )
          n.push(t), t = i, i = i.parent;
        return n.push(t), n;
      }
      function ym(t, n) {
        if (t === n) return t;
        for (var i = ic(t), o = ic(n), a = i.pop(), l = o.pop(), d = null; a === l; )
          d = a, a = i.pop(), l = o.pop();
        return d;
      }
      e.layout.chord = function() {
        var t = {}, n, i, o, a, l = 0, d, f, h;
        function m() {
          var y = {}, w = [], x = e.range(a), L = [], S, k, C, P, T;
          for (n = [], i = [], S = 0, P = -1; ++P < a; ) {
            for (k = 0, T = -1; ++T < a; )
              k += o[P][T];
            w.push(k), L.push(e.range(a)), S += k;
          }
          for (d && x.sort(function(xt, yt) {
            return d(w[xt], w[yt]);
          }), f && L.forEach(function(xt, yt) {
            xt.sort(function(Et, Z) {
              return f(o[yt][Et], o[yt][Z]);
            });
          }), S = (dn - l * a) / S, k = 0, P = -1; ++P < a; ) {
            for (C = k, T = -1; ++T < a; ) {
              var R = x[P], X = L[R][T], K = o[R][X], V = k, q = k += K * S;
              y[R + "-" + X] = {
                index: R,
                subindex: X,
                startAngle: V,
                endAngle: q,
                value: K
              };
            }
            i[R] = {
              index: R,
              startAngle: C,
              endAngle: k,
              value: w[R]
            }, k += l;
          }
          for (P = -1; ++P < a; )
            for (T = P - 1; ++T < a; ) {
              var lt = y[P + "-" + T], ht = y[T + "-" + P];
              (lt.value || ht.value) && n.push(lt.value < ht.value ? {
                source: ht,
                target: lt
              } : {
                source: lt,
                target: ht
              });
            }
          h && g();
        }
        function g() {
          n.sort(function(y, w) {
            return h((y.source.value + y.target.value) / 2, (w.source.value + w.target.value) / 2);
          });
        }
        return t.matrix = function(y) {
          return arguments.length ? (a = (o = y) && o.length, n = i = null, t) : o;
        }, t.padding = function(y) {
          return arguments.length ? (l = y, n = i = null, t) : l;
        }, t.sortGroups = function(y) {
          return arguments.length ? (d = y, n = i = null, t) : d;
        }, t.sortSubgroups = function(y) {
          return arguments.length ? (f = y, n = null, t) : f;
        }, t.sortChords = function(y) {
          return arguments.length ? (h = y, n && g(), t) : h;
        }, t.chords = function() {
          return n || m(), n;
        }, t.groups = function() {
          return i || m(), i;
        }, t;
      }, e.layout.force = function() {
        var t = {}, n = e.dispatch("start", "tick", "end"), i, o = [1, 1], a, l, d = 0.9, f = km, h = xm, m = -30, g = Cm, y = 0.1, w = 0.64, x = [], L = [], S, k, C;
        function P(R) {
          return function(X, K, V, q) {
            if (X.point !== R) {
              var lt = X.cx - R.x, ht = X.cy - R.y, xt = q - K, yt = lt * lt + ht * ht;
              if (xt * xt / w < yt) {
                if (yt < g) {
                  var Et = X.charge / yt;
                  R.px -= lt * Et, R.py -= ht * Et;
                }
                return !0;
              }
              if (X.point && yt && yt < g) {
                var Et = X.pointCharge / yt;
                R.px -= lt * Et, R.py -= ht * Et;
              }
            }
            return !X.charge;
          };
        }
        t.tick = function() {
          if ((l *= 0.99) < 5e-3)
            return i = null, n.end({
              type: "end",
              alpha: l = 0
            }), !0;
          var R = x.length, X = L.length, K, V, q, lt, ht, xt, yt, Et, Z;
          for (V = 0; V < X; ++V)
            q = L[V], lt = q.source, ht = q.target, Et = ht.x - lt.x, Z = ht.y - lt.y, (xt = Et * Et + Z * Z) && (xt = l * k[V] * ((xt = Math.sqrt(xt)) - S[V]) / xt, Et *= xt, Z *= xt, ht.x -= Et * (yt = lt.weight + ht.weight ? lt.weight / (lt.weight + ht.weight) : 0.5), ht.y -= Z * yt, lt.x += Et * (yt = 1 - yt), lt.y += Z * yt);
          if ((yt = l * y) && (Et = o[0] / 2, Z = o[1] / 2, V = -1, yt))
            for (; ++V < R; )
              q = x[V], q.x += (Et - q.x) * yt, q.y += (Z - q.y) * yt;
          if (m)
            for (oc(K = e.geom.quadtree(x), l, C), V = -1; ++V < R; )
              (q = x[V]).fixed || K.visit(P(q));
          for (V = -1; ++V < R; )
            q = x[V], q.fixed ? (q.x = q.px, q.y = q.py) : (q.x -= (q.px - (q.px = q.x)) * d, q.y -= (q.py - (q.py = q.y)) * d);
          n.tick({
            type: "tick",
            alpha: l
          });
        }, t.nodes = function(R) {
          return arguments.length ? (x = R, t) : x;
        }, t.links = function(R) {
          return arguments.length ? (L = R, t) : L;
        }, t.size = function(R) {
          return arguments.length ? (o = R, t) : o;
        }, t.linkDistance = function(R) {
          return arguments.length ? (f = typeof R == "function" ? R : +R, t) : f;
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
          return arguments.length ? (w = R * R, t) : Math.sqrt(w);
        }, t.alpha = function(R) {
          return arguments.length ? (R = +R, l ? R > 0 ? l = R : (i.c = null, i.t = NaN, i = null, n.end({
            type: "end",
            alpha: l = 0
          })) : R > 0 && (n.start({
            type: "start",
            alpha: l = R
          }), i = co(t.tick)), t) : l;
        }, t.start = function() {
          var R, X = x.length, K = L.length, V = o[0], q = o[1], lt, ht;
          for (R = 0; R < X; ++R)
            (ht = x[R]).index = R, ht.weight = 0;
          for (R = 0; R < K; ++R)
            ht = L[R], typeof ht.source == "number" && (ht.source = x[ht.source]), typeof ht.target == "number" && (ht.target = x[ht.target]), ++ht.source.weight, ++ht.target.weight;
          for (R = 0; R < X; ++R)
            ht = x[R], isNaN(ht.x) && (ht.x = xt("x", V)), isNaN(ht.y) && (ht.y = xt("y", q)), isNaN(ht.px) && (ht.px = ht.x), isNaN(ht.py) && (ht.py = ht.y);
          if (S = [], typeof f == "function") for (R = 0; R < K; ++R) S[R] = +f.call(this, L[R], R);
          else for (R = 0; R < K; ++R) S[R] = f;
          if (k = [], typeof h == "function") for (R = 0; R < K; ++R) k[R] = +h.call(this, L[R], R);
          else for (R = 0; R < K; ++R) k[R] = h;
          if (C = [], typeof m == "function") for (R = 0; R < X; ++R) C[R] = +m.call(this, x[R], R);
          else for (R = 0; R < X; ++R) C[R] = m;
          function xt(yt, Et) {
            if (!lt) {
              for (lt = new Array(X), bt = 0; bt < X; ++bt)
                lt[bt] = [];
              for (bt = 0; bt < K; ++bt) {
                var Z = L[bt];
                lt[Z.source.index].push(Z.target), lt[Z.target.index].push(Z.source);
              }
            }
            for (var ct = lt[R], bt = -1, et = ct.length, mt; ++bt < et; ) if (!isNaN(mt = ct[bt][yt])) return mt;
            return Math.random() * Et;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (a || (a = e.behavior.drag().origin(It).on("dragstart.force", vm).on("drag.force", T).on("dragend.force", wm)), !arguments.length) return a;
          this.on("mouseover.force", Em).on("mouseout.force", Sm).call(a);
        };
        function T(R) {
          R.px = e.event.x, R.py = e.event.y, t.resume();
        }
        return e.rebind(t, n, "on");
      };
      function vm(t) {
        t.fixed |= 2;
      }
      function wm(t) {
        t.fixed &= -7;
      }
      function Em(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function Sm(t) {
        t.fixed &= -5;
      }
      function oc(t, n, i) {
        var o = 0, a = 0;
        if (t.charge = 0, !t.leaf)
          for (var l = t.nodes, d = l.length, f = -1, h; ++f < d; )
            h = l[f], h != null && (oc(h, n, i), t.charge += h.charge, o += h.charge * h.cx, a += h.charge * h.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var m = n * i[t.point.index];
          t.charge += t.pointCharge = m, o += m * t.point.x, a += m * t.point.y;
        }
        t.cx = o / t.charge, t.cy = a / t.charge;
      }
      var km = 20, xm = 1, Cm = 1 / 0;
      e.layout.hierarchy = function() {
        var t = Tm, n = Mm, i = Am;
        function o(a) {
          var l = [a], d = [], f;
          for (a.depth = 0; (f = l.pop()) != null; )
            if (d.push(f), (m = n.call(o, f, f.depth)) && (h = m.length)) {
              for (var h, m, g; --h >= 0; )
                l.push(g = m[h]), g.parent = f, g.depth = f.depth + 1;
              i && (f.value = 0), f.children = m;
            } else
              i && (f.value = +i.call(o, f, f.depth) || 0), delete f.children;
          return Jn(a, function(y) {
            var w, x;
            t && (w = y.children) && w.sort(t), i && (x = y.parent) && (x.value += y.value);
          }), d;
        }
        return o.sort = function(a) {
          return arguments.length ? (t = a, o) : t;
        }, o.children = function(a) {
          return arguments.length ? (n = a, o) : n;
        }, o.value = function(a) {
          return arguments.length ? (i = a, o) : i;
        }, o.revalue = function(a) {
          return i && (Ii(a, function(l) {
            l.children && (l.value = 0);
          }), Jn(a, function(l) {
            var d;
            l.children || (l.value = +i.call(o, l, l.depth) || 0), (d = l.parent) && (d.value += l.value);
          })), a;
        }, o;
      };
      function Pi(t, n) {
        return e.rebind(t, n, "sort", "children", "value"), t.nodes = t, t.links = Rm, t;
      }
      function Ii(t, n) {
        for (var i = [t]; (t = i.pop()) != null; )
          if (n(t), (a = t.children) && (o = a.length))
            for (var o, a; --o >= 0; ) i.push(a[o]);
      }
      function Jn(t, n) {
        for (var i = [t], o = []; (t = i.pop()) != null; )
          if (o.push(t), (d = t.children) && (l = d.length))
            for (var a = -1, l, d; ++a < l; ) i.push(d[a]);
        for (; (t = o.pop()) != null; )
          n(t);
      }
      function Mm(t) {
        return t.children;
      }
      function Am(t) {
        return t.value;
      }
      function Tm(t, n) {
        return n.value - t.value;
      }
      function Rm(t) {
        return e.merge(t.map(function(n) {
          return (n.children || []).map(function(i) {
            return {
              source: n,
              target: i
            };
          });
        }));
      }
      e.layout.partition = function() {
        var t = e.layout.hierarchy(), n = [1, 1];
        function i(l, d, f, h) {
          var m = l.children;
          if (l.x = d, l.y = l.depth * h, l.dx = f, l.dy = h, m && (y = m.length)) {
            var g = -1, y, w, x;
            for (f = l.value ? f / l.value : 0; ++g < y; )
              i(w = m[g], d, x = w.value * f, h), d += x;
          }
        }
        function o(l) {
          var d = l.children, f = 0;
          if (d && (m = d.length))
            for (var h = -1, m; ++h < m; ) f = Math.max(f, o(d[h]));
          return 1 + f;
        }
        function a(l, d) {
          var f = t.call(this, l, d);
          return i(f[0], 0, n[0], n[1] / o(f[0])), f;
        }
        return a.size = function(l) {
          return arguments.length ? (n = l, a) : n;
        }, Pi(a, t);
      }, e.layout.pie = function() {
        var t = Number, n = sc, i = 0, o = dn, a = 0;
        function l(d) {
          var f = d.length, h = d.map(function(P, T) {
            return +t.call(l, P, T);
          }), m = +(typeof i == "function" ? i.apply(this, arguments) : i), g = (typeof o == "function" ? o.apply(this, arguments) : o) - m, y = Math.min(Math.abs(g) / f, +(typeof a == "function" ? a.apply(this, arguments) : a)), w = y * (g < 0 ? -1 : 1), x = e.sum(h), L = x ? (g - f * w) / x : 0, S = e.range(f), k = [], C;
          return n != null && S.sort(n === sc ? function(P, T) {
            return h[T] - h[P];
          } : function(P, T) {
            return n(d[P], d[T]);
          }), S.forEach(function(P) {
            k[P] = {
              data: d[P],
              value: C = h[P],
              startAngle: m,
              endAngle: m += C * L + w,
              padAngle: y
            };
          }), k;
        }
        return l.value = function(d) {
          return arguments.length ? (t = d, l) : t;
        }, l.sort = function(d) {
          return arguments.length ? (n = d, l) : n;
        }, l.startAngle = function(d) {
          return arguments.length ? (i = d, l) : i;
        }, l.endAngle = function(d) {
          return arguments.length ? (o = d, l) : o;
        }, l.padAngle = function(d) {
          return arguments.length ? (a = d, l) : a;
        }, l;
      };
      var sc = {};
      e.layout.stack = function() {
        var t = It, n = fa, i = da, o = Lm, a = Om, l = Nm;
        function d(f, h) {
          if (!(L = f.length)) return f;
          var m = f.map(function(P, T) {
            return t.call(d, P, T);
          }), g = m.map(function(P) {
            return P.map(function(T, R) {
              return [a.call(d, T, R), l.call(d, T, R)];
            });
          }), y = n.call(d, g, h);
          m = e.permute(m, y), g = e.permute(g, y);
          var w = i.call(d, g, h), x = m[0].length, L, S, k, C;
          for (k = 0; k < x; ++k)
            for (o.call(d, m[0][k], C = w[k], g[0][k][1]), S = 1; S < L; ++S)
              o.call(d, m[S][k], C += g[S - 1][k][1], g[S][k][1]);
          return f;
        }
        return d.values = function(f) {
          return arguments.length ? (t = f, d) : t;
        }, d.order = function(f) {
          return arguments.length ? (n = typeof f == "function" ? f : Pm.get(f) || fa, d) : n;
        }, d.offset = function(f) {
          return arguments.length ? (i = typeof f == "function" ? f : Im.get(f) || da, d) : i;
        }, d.x = function(f) {
          return arguments.length ? (a = f, d) : a;
        }, d.y = function(f) {
          return arguments.length ? (l = f, d) : l;
        }, d.out = function(f) {
          return arguments.length ? (o = f, d) : o;
        }, d;
      };
      function Om(t) {
        return t.x;
      }
      function Nm(t) {
        return t.y;
      }
      function Lm(t, n, i) {
        t.y0 = n, t.y = i;
      }
      var Pm = e.map({
        "inside-out": function(t) {
          var n = t.length, i, o, a = t.map(Dm), l = t.map(Fm), d = e.range(n).sort(function(y, w) {
            return a[y] - a[w];
          }), f = 0, h = 0, m = [], g = [];
          for (i = 0; i < n; ++i)
            o = d[i], f < h ? (f += l[o], m.push(o)) : (h += l[o], g.push(o));
          return g.reverse().concat(m);
        },
        reverse: function(t) {
          return e.range(t.length).reverse();
        },
        default: fa
      }), Im = e.map({
        silhouette: function(t) {
          var n = t.length, i = t[0].length, o = [], a = 0, l, d, f, h = [];
          for (d = 0; d < i; ++d) {
            for (l = 0, f = 0; l < n; l++) f += t[l][d][1];
            f > a && (a = f), o.push(f);
          }
          for (d = 0; d < i; ++d)
            h[d] = (a - o[d]) / 2;
          return h;
        },
        wiggle: function(t) {
          var n = t.length, i = t[0], o = i.length, a, l, d, f, h, m, g, y, w, x = [];
          for (x[0] = y = w = 0, l = 1; l < o; ++l) {
            for (a = 0, f = 0; a < n; ++a) f += t[a][l][1];
            for (a = 0, h = 0, g = i[l][0] - i[l - 1][0]; a < n; ++a) {
              for (d = 0, m = (t[a][l][1] - t[a][l - 1][1]) / (2 * g); d < a; ++d)
                m += (t[d][l][1] - t[d][l - 1][1]) / g;
              h += m * t[a][l][1];
            }
            x[l] = y -= f ? h / f * g : 0, y < w && (w = y);
          }
          for (l = 0; l < o; ++l) x[l] -= w;
          return x;
        },
        expand: function(t) {
          var n = t.length, i = t[0].length, o = 1 / n, a, l, d, f = [];
          for (l = 0; l < i; ++l) {
            for (a = 0, d = 0; a < n; a++) d += t[a][l][1];
            if (d) for (a = 0; a < n; a++) t[a][l][1] /= d;
            else for (a = 0; a < n; a++) t[a][l][1] = o;
          }
          for (l = 0; l < i; ++l) f[l] = 0;
          return f;
        },
        zero: da
      });
      function fa(t) {
        return e.range(t.length);
      }
      function da(t) {
        for (var n = -1, i = t[0].length, o = []; ++n < i; ) o[n] = 0;
        return o;
      }
      function Dm(t) {
        for (var n = 1, i = 0, o = t[0][1], a, l = t.length; n < l; ++n)
          (a = t[n][1]) > o && (i = n, o = a);
        return i;
      }
      function Fm(t) {
        return t.reduce($m, 0);
      }
      function $m(t, n) {
        return t + n[1];
      }
      e.layout.histogram = function() {
        var t = !0, n = Number, i = Um, o = zm;
        function a(l, w) {
          for (var f = [], h = l.map(n, this), m = i.call(this, h, w), g = o.call(this, m, h, w), y, w = -1, x = h.length, L = g.length - 1, S = t ? 1 : 1 / x, k; ++w < L; )
            y = f[w] = [], y.dx = g[w + 1] - (y.x = g[w]), y.y = 0;
          if (L > 0)
            for (w = -1; ++w < x; )
              k = h[w], k >= m[0] && k <= m[1] && (y = f[e.bisect(g, k, 1, L) - 1], y.y += S, y.push(l[w]));
          return f;
        }
        return a.value = function(l) {
          return arguments.length ? (n = l, a) : n;
        }, a.range = function(l) {
          return arguments.length ? (i = ce(l), a) : i;
        }, a.bins = function(l) {
          return arguments.length ? (o = typeof l == "number" ? function(d) {
            return ac(d, l);
          } : ce(l), a) : o;
        }, a.frequency = function(l) {
          return arguments.length ? (t = !!l, a) : t;
        }, a;
      };
      function zm(t, n) {
        return ac(t, Math.ceil(Math.log(n.length) / Math.LN2 + 1));
      }
      function ac(t, n) {
        for (var i = -1, o = +t[0], a = (t[1] - o) / n, l = []; ++i <= n; ) l[i] = a * i + o;
        return l;
      }
      function Um(t) {
        return [e.min(t), e.max(t)];
      }
      e.layout.pack = function() {
        var t = e.layout.hierarchy().sort(Bm), n = 0, i = [1, 1], o;
        function a(l, d) {
          var f = t.call(this, l, d), h = f[0], m = i[0], g = i[1], y = o == null ? Math.sqrt : typeof o == "function" ? o : function() {
            return o;
          };
          if (h.x = h.y = 0, Jn(h, function(x) {
            x.r = +y(x.value);
          }), Jn(h, cc), n) {
            var w = n * (o ? 1 : Math.max(2 * h.r / m, 2 * h.r / g)) / 2;
            Jn(h, function(x) {
              x.r += w;
            }), Jn(h, cc), Jn(h, function(x) {
              x.r -= w;
            });
          }
          return fc(h, m / 2, g / 2, o ? 1 : 1 / Math.max(2 * h.r / m, 2 * h.r / g)), f;
        }
        return a.size = function(l) {
          return arguments.length ? (i = l, a) : i;
        }, a.radius = function(l) {
          return arguments.length ? (o = l == null || typeof l == "function" ? l : +l, a) : o;
        }, a.padding = function(l) {
          return arguments.length ? (n = +l, a) : n;
        }, Pi(a, t);
      };
      function Bm(t, n) {
        return t.value - n.value;
      }
      function ha(t, n) {
        var i = t._pack_next;
        t._pack_next = n, n._pack_prev = t, n._pack_next = i, i._pack_prev = n;
      }
      function lc(t, n) {
        t._pack_next = n, n._pack_prev = t;
      }
      function uc(t, n) {
        var i = n.x - t.x, o = n.y - t.y, a = t.r + n.r;
        return 0.999 * a * a > i * i + o * o;
      }
      function cc(t) {
        if (!(n = t.children) || !(w = n.length)) return;
        var n, i = 1 / 0, o = -1 / 0, a = 1 / 0, l = -1 / 0, d, f, h, m, g, y, w;
        function x(R) {
          i = Math.min(R.x - R.r, i), o = Math.max(R.x + R.r, o), a = Math.min(R.y - R.r, a), l = Math.max(R.y + R.r, l);
        }
        if (n.forEach(jm), d = n[0], d.x = -d.r, d.y = 0, x(d), w > 1 && (f = n[1], f.x = f.r, f.y = 0, x(f), w > 2))
          for (h = n[2], dc(d, f, h), x(h), ha(d, h), d._pack_prev = h, ha(h, f), f = d._pack_next, m = 3; m < w; m++) {
            dc(d, f, h = n[m]);
            var L = 0, S = 1, k = 1;
            for (g = f._pack_next; g !== f; g = g._pack_next, S++)
              if (uc(g, h)) {
                L = 1;
                break;
              }
            if (L == 1)
              for (y = d._pack_prev; y !== g._pack_prev && !uc(y, h); y = y._pack_prev, k++)
                ;
            L ? (S < k || S == k && f.r < d.r ? lc(d, f = g) : lc(d = y, f), m--) : (ha(d, h), f = h, x(h));
          }
        var C = (i + o) / 2, P = (a + l) / 2, T = 0;
        for (m = 0; m < w; m++)
          h = n[m], h.x -= C, h.y -= P, T = Math.max(T, h.r + Math.sqrt(h.x * h.x + h.y * h.y));
        t.r = T, n.forEach(qm);
      }
      function jm(t) {
        t._pack_next = t._pack_prev = t;
      }
      function qm(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function fc(t, n, i, o) {
        var a = t.children;
        if (t.x = n += o * t.x, t.y = i += o * t.y, t.r *= o, a)
          for (var l = -1, d = a.length; ++l < d; ) fc(a[l], n, i, o);
      }
      function dc(t, n, i) {
        var o = t.r + i.r, a = n.x - t.x, l = n.y - t.y;
        if (o && (a || l)) {
          var d = n.r + i.r, f = a * a + l * l;
          d *= d, o *= o;
          var h = 0.5 + (o - d) / (2 * f), m = Math.sqrt(Math.max(0, 2 * d * (o + f) - (o -= f) * o - d * d)) / (2 * f);
          i.x = t.x + h * a + m * l, i.y = t.y + h * l - m * a;
        } else
          i.x = t.x + o, i.y = t.y;
      }
      e.layout.tree = function() {
        var t = e.layout.hierarchy().sort(null).value(null), n = hc, i = [1, 1], o = null;
        function a(g, y) {
          var w = t.call(this, g, y), x = w[0], L = l(x);
          if (Jn(L, d), L.parent.m = -L.z, Ii(L, f), o) Ii(x, m);
          else {
            var S = x, k = x, C = x;
            Ii(x, function(X) {
              X.x < S.x && (S = X), X.x > k.x && (k = X), X.depth > C.depth && (C = X);
            });
            var P = n(S, k) / 2 - S.x, T = i[0] / (k.x + n(k, S) / 2 + P), R = i[1] / (C.depth || 1);
            Ii(x, function(X) {
              X.x = (X.x + P) * T, X.y = X.depth * R;
            });
          }
          return w;
        }
        function l(g) {
          for (var y = {
            A: null,
            children: [g]
          }, w = [y], x; (x = w.pop()) != null; )
            for (var L = x.children, S, k = 0, C = L.length; k < C; ++k)
              w.push((L[k] = S = {
                _: L[k],
                parent: x,
                children: (S = L[k].children) && S.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: k
              }).a = S);
          return y.children[0];
        }
        function d(g) {
          var y = g.children, w = g.parent.children, x = g.i ? w[g.i - 1] : null;
          if (y.length) {
            Vm(g);
            var L = (y[0].z + y[y.length - 1].z) / 2;
            x ? (g.z = x.z + n(g._, x._), g.m = g.z - L) : g.z = L;
          } else x && (g.z = x.z + n(g._, x._));
          g.parent.A = h(g, x, g.parent.A || w[0]);
        }
        function f(g) {
          g._.x = g.z + g.parent.m, g.m += g.parent.m;
        }
        function h(g, y, w) {
          if (y) {
            for (var x = g, L = g, S = y, k = x.parent.children[0], C = x.m, P = L.m, T = S.m, R = k.m, X; S = ma(S), x = pa(x), S && x; )
              k = pa(k), L = ma(L), L.a = g, X = S.z + T - x.z - C + n(S._, x._), X > 0 && (Hm(Wm(S, g, w), g, X), C += X, P += X), T += S.m, C += x.m, R += k.m, P += L.m;
            S && !ma(L) && (L.t = S, L.m += T - P), x && !pa(k) && (k.t = x, k.m += C - R, w = g);
          }
          return w;
        }
        function m(g) {
          g.x *= i[0], g.y = g.depth * i[1];
        }
        return a.separation = function(g) {
          return arguments.length ? (n = g, a) : n;
        }, a.size = function(g) {
          return arguments.length ? (o = (i = g) == null ? m : null, a) : o ? null : i;
        }, a.nodeSize = function(g) {
          return arguments.length ? (o = (i = g) == null ? null : m, a) : o ? i : null;
        }, Pi(a, t);
      };
      function hc(t, n) {
        return t.parent == n.parent ? 1 : 2;
      }
      function pa(t) {
        var n = t.children;
        return n.length ? n[0] : t.t;
      }
      function ma(t) {
        var n = t.children, i;
        return (i = n.length) ? n[i - 1] : t.t;
      }
      function Hm(t, n, i) {
        var o = i / (n.i - t.i);
        n.c -= o, n.s += i, t.c += o, n.z += i, n.m += i;
      }
      function Vm(t) {
        for (var n = 0, i = 0, o = t.children, a = o.length, l; --a >= 0; )
          l = o[a], l.z += n, l.m += n, n += l.s + (i += l.c);
      }
      function Wm(t, n, i) {
        return t.a.parent === n.parent ? t.a : i;
      }
      e.layout.cluster = function() {
        var t = e.layout.hierarchy().sort(null).value(null), n = hc, i = [1, 1], o = !1;
        function a(l, d) {
          var f = t.call(this, l, d), h = f[0], m, g = 0;
          Jn(h, function(S) {
            var k = S.children;
            k && k.length ? (S.x = Km(k), S.y = Ym(k)) : (S.x = m ? g += n(S, m) : 0, S.y = 0, m = S);
          });
          var y = pc(h), w = mc(h), x = y.x - n(y, w) / 2, L = w.x + n(w, y) / 2;
          return Jn(h, o ? function(S) {
            S.x = (S.x - h.x) * i[0], S.y = (h.y - S.y) * i[1];
          } : function(S) {
            S.x = (S.x - x) / (L - x) * i[0], S.y = (1 - (h.y ? S.y / h.y : 1)) * i[1];
          }), f;
        }
        return a.separation = function(l) {
          return arguments.length ? (n = l, a) : n;
        }, a.size = function(l) {
          return arguments.length ? (o = (i = l) == null, a) : o ? null : i;
        }, a.nodeSize = function(l) {
          return arguments.length ? (o = (i = l) != null, a) : o ? i : null;
        }, Pi(a, t);
      };
      function Ym(t) {
        return 1 + e.max(t, function(n) {
          return n.y;
        });
      }
      function Km(t) {
        return t.reduce(function(n, i) {
          return n + i.x;
        }, 0) / t.length;
      }
      function pc(t) {
        var n = t.children;
        return n && n.length ? pc(n[0]) : t;
      }
      function mc(t) {
        var n = t.children, i;
        return n && (i = n.length) ? mc(n[i - 1]) : t;
      }
      e.layout.treemap = function() {
        var t = e.layout.hierarchy(), n = Math.round, i = [1, 1], o = null, a = ga, l = !1, d, f = "squarify", h = 0.5 * (1 + Math.sqrt(5));
        function m(S, k) {
          for (var C = -1, P = S.length, T, R; ++C < P; )
            R = (T = S[C]).value * (k < 0 ? 0 : k), T.area = isNaN(R) || R <= 0 ? 0 : R;
        }
        function g(S) {
          var k = S.children;
          if (k && k.length) {
            var C = a(S), P = [], T = k.slice(), R, X = 1 / 0, K, V = f === "slice" ? C.dx : f === "dice" ? C.dy : f === "slice-dice" ? S.depth & 1 ? C.dy : C.dx : Math.min(C.dx, C.dy), q;
            for (m(T, C.dx * C.dy / S.value), P.area = 0; (q = T.length) > 0; )
              P.push(R = T[q - 1]), P.area += R.area, f !== "squarify" || (K = w(P, V)) <= X ? (T.pop(), X = K) : (P.area -= P.pop().area, x(P, V, C, !1), V = Math.min(C.dx, C.dy), P.length = P.area = 0, X = 1 / 0);
            P.length && (x(P, V, C, !0), P.length = P.area = 0), k.forEach(g);
          }
        }
        function y(S) {
          var k = S.children;
          if (k && k.length) {
            var C = a(S), P = k.slice(), T, R = [];
            for (m(P, C.dx * C.dy / S.value), R.area = 0; T = P.pop(); )
              R.push(T), R.area += T.area, T.z != null && (x(R, T.z ? C.dx : C.dy, C, !P.length), R.length = R.area = 0);
            k.forEach(y);
          }
        }
        function w(S, k) {
          for (var C = S.area, P, T = 0, R = 1 / 0, X = -1, K = S.length; ++X < K; )
            (P = S[X].area) && (P < R && (R = P), P > T && (T = P));
          return C *= C, k *= k, C ? Math.max(k * T * h / C, C / (k * R * h)) : 1 / 0;
        }
        function x(S, k, C, P) {
          var T = -1, R = S.length, X = C.x, K = C.y, V = k ? n(S.area / k) : 0, q;
          if (k == C.dx) {
            for ((P || V > C.dy) && (V = C.dy); ++T < R; )
              q = S[T], q.x = X, q.y = K, q.dy = V, X += q.dx = Math.min(C.x + C.dx - X, V ? n(q.area / V) : 0);
            q.z = !0, q.dx += C.x + C.dx - X, C.y += V, C.dy -= V;
          } else {
            for ((P || V > C.dx) && (V = C.dx); ++T < R; )
              q = S[T], q.x = X, q.y = K, q.dx = V, K += q.dy = Math.min(C.y + C.dy - K, V ? n(q.area / V) : 0);
            q.z = !1, q.dy += C.y + C.dy - K, C.x += V, C.dx -= V;
          }
        }
        function L(S) {
          var k = d || t(S), C = k[0];
          return C.x = C.y = 0, C.value ? (C.dx = i[0], C.dy = i[1]) : C.dx = C.dy = 0, d && t.revalue(C), m([C], C.dx * C.dy / C.value), (d ? y : g)(C), l && (d = k), k;
        }
        return L.size = function(S) {
          return arguments.length ? (i = S, L) : i;
        }, L.padding = function(S) {
          if (!arguments.length) return o;
          function k(T) {
            var R = S.call(L, T, T.depth);
            return R == null ? ga(T) : gc(T, typeof R == "number" ? [R, R, R, R] : R);
          }
          function C(T) {
            return gc(T, S);
          }
          var P;
          return a = (o = S) == null ? ga : (P = typeof S) == "function" ? k : (P === "number" && (S = [S, S, S, S]), C), L;
        }, L.round = function(S) {
          return arguments.length ? (n = S ? Math.round : Number, L) : n != Number;
        }, L.sticky = function(S) {
          return arguments.length ? (l = S, d = null, L) : l;
        }, L.ratio = function(S) {
          return arguments.length ? (h = S, L) : h;
        }, L.mode = function(S) {
          return arguments.length ? (f = S + "", L) : f;
        }, Pi(L, t);
      };
      function ga(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function gc(t, n) {
        var i = t.x + n[3], o = t.y + n[0], a = t.dx - n[1] - n[3], l = t.dy - n[0] - n[2];
        return a < 0 && (i += a / 2, a = 0), l < 0 && (o += l / 2, l = 0), {
          x: i,
          y: o,
          dx: a,
          dy: l
        };
      }
      e.random = {
        normal: function(t, n) {
          var i = arguments.length;
          return i < 2 && (n = 1), i < 1 && (t = 0), function() {
            var o, a, l;
            do
              o = Math.random() * 2 - 1, a = Math.random() * 2 - 1, l = o * o + a * a;
            while (!l || l > 1);
            return t + n * o * Math.sqrt(-2 * Math.log(l) / l);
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
            for (var n = 0, i = 0; i < t; i++) n += Math.random();
            return n;
          };
        }
      }, e.scale = {};
      function ci(t) {
        var n = t[0], i = t[t.length - 1];
        return n < i ? [n, i] : [i, n];
      }
      function Fo(t) {
        return t.rangeExtent ? t.rangeExtent() : ci(t.range());
      }
      function Xm(t, n, i, o) {
        var a = i(t[0], t[1]), l = o(n[0], n[1]);
        return function(d) {
          return l(a(d));
        };
      }
      function $o(t, n) {
        var i = 0, o = t.length - 1, a = t[i], l = t[o], d;
        return l < a && (d = i, i = o, o = d, d = a, a = l, l = d), t[i] = n.floor(a), t[o] = n.ceil(l), t;
      }
      function bc(t) {
        return t ? {
          floor: function(n) {
            return Math.floor(n / t) * t;
          },
          ceil: function(n) {
            return Math.ceil(n / t) * t;
          }
        } : Gm;
      }
      var Gm = {
        floor: It,
        ceil: It
      };
      function Jm(t, n, i, o) {
        var a = [], l = [], d = 0, f = Math.min(t.length, n.length) - 1;
        for (t[f] < t[0] && (t = t.slice().reverse(), n = n.slice().reverse()); ++d <= f; )
          a.push(i(t[d - 1], t[d])), l.push(o(n[d - 1], n[d]));
        return function(h) {
          var m = e.bisect(t, h, 1, f) - 1;
          return l[m](a[m](h));
        };
      }
      e.scale.linear = function() {
        return _c([0, 1], [0, 1], Lr, !1);
      };
      function _c(t, n, i, o) {
        var a, l;
        function d() {
          var h = Math.min(t.length, n.length) > 2 ? Jm : Xm, m = o ? bm : gm;
          return a = h(t, n, m, i), l = h(n, t, m, Lr), f;
        }
        function f(h) {
          return a(h);
        }
        return f.invert = function(h) {
          return l(h);
        }, f.domain = function(h) {
          return arguments.length ? (t = h.map(Number), d()) : t;
        }, f.range = function(h) {
          return arguments.length ? (n = h, d()) : n;
        }, f.rangeRound = function(h) {
          return f.range(h).interpolate(Zu);
        }, f.clamp = function(h) {
          return arguments.length ? (o = h, d()) : o;
        }, f.interpolate = function(h) {
          return arguments.length ? (i = h, d()) : i;
        }, f.ticks = function(h) {
          return _a(t, h);
        }, f.tickFormat = function(h, m) {
          return ya(t, h, m);
        }, f.nice = function(h) {
          return yc(t, h), d();
        }, f.copy = function() {
          return _c(t, n, i, o);
        }, d();
      }
      function ba(t, n) {
        return e.rebind(t, n, "range", "rangeRound", "interpolate", "clamp");
      }
      function yc(t, n) {
        return $o(t, bc(fi(t, n)[2])), $o(t, bc(fi(t, n)[2])), t;
      }
      function fi(t, n) {
        n == null && (n = 10);
        var i = ci(t), o = i[1] - i[0], a = Math.pow(10, Math.floor(Math.log(o / n) / Math.LN10)), l = n / o * a;
        return l <= 0.15 ? a *= 10 : l <= 0.35 ? a *= 5 : l <= 0.75 && (a *= 2), i[0] = Math.ceil(i[0] / a) * a, i[1] = Math.floor(i[1] / a) * a + a * 0.5, i[2] = a, i;
      }
      function _a(t, n) {
        return e.range.apply(e, fi(t, n));
      }
      function ya(t, n, i) {
        var o = fi(t, n);
        if (i) {
          var a = Kl.exec(i);
          if (a.shift(), a[8] === "s") {
            var l = e.formatPrefix(Math.max(I(o[0]), I(o[1])));
            return a[7] || (a[7] = "." + zo(l.scale(o[2]))), a[8] = "f", i = e.format(a.join("")), function(d) {
              return i(l.scale(d)) + l.symbol;
            };
          }
          a[7] || (a[7] = "." + Zm(a[8], o)), i = a.join("");
        } else
          i = ",." + zo(o[2]) + "f";
        return e.format(i);
      }
      var Qm = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function zo(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Zm(t, n) {
        var i = zo(n[2]);
        return t in Qm ? Math.abs(i - zo(Math.max(I(n[0]), I(n[1])))) + +(t !== "e") : i - (t === "%") * 2;
      }
      e.scale.log = function() {
        return vc(e.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function vc(t, n, i, o) {
        function a(f) {
          return (i ? Math.log(f < 0 ? 0 : f) : -Math.log(f > 0 ? 0 : -f)) / Math.log(n);
        }
        function l(f) {
          return i ? Math.pow(n, f) : -Math.pow(n, -f);
        }
        function d(f) {
          return t(a(f));
        }
        return d.invert = function(f) {
          return l(t.invert(f));
        }, d.domain = function(f) {
          return arguments.length ? (i = f[0] >= 0, t.domain((o = f.map(Number)).map(a)), d) : o;
        }, d.base = function(f) {
          return arguments.length ? (n = +f, t.domain(o.map(a)), d) : n;
        }, d.nice = function() {
          var f = $o(o.map(a), i ? Math : tg);
          return t.domain(f), o = f.map(l), d;
        }, d.ticks = function() {
          var f = ci(o), h = [], m = f[0], g = f[1], y = Math.floor(a(m)), w = Math.ceil(a(g)), x = n % 1 ? 2 : n;
          if (isFinite(w - y)) {
            if (i) {
              for (; y < w; y++) for (var L = 1; L < x; L++) h.push(l(y) * L);
              h.push(l(y));
            } else
              for (h.push(l(y)); y++ < w; ) for (var L = x - 1; L > 0; L--) h.push(l(y) * L);
            for (y = 0; h[y] < m; y++)
              ;
            for (w = h.length; h[w - 1] > g; w--)
              ;
            h = h.slice(y, w);
          }
          return h;
        }, d.tickFormat = function(f, h) {
          if (!arguments.length) return wc;
          arguments.length < 2 ? h = wc : typeof h != "function" && (h = e.format(h));
          var m = Math.max(1, n * f / d.ticks().length);
          return function(g) {
            var y = g / l(Math.round(a(g)));
            return y * n < n - 0.5 && (y *= n), y <= m ? h(g) : "";
          };
        }, d.copy = function() {
          return vc(t.copy(), n, i, o);
        }, ba(d, t);
      }
      var wc = e.format(".0e"), tg = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      e.scale.pow = function() {
        return Ec(e.scale.linear(), 1, [0, 1]);
      };
      function Ec(t, n, i) {
        var o = Uo(n), a = Uo(1 / n);
        function l(d) {
          return t(o(d));
        }
        return l.invert = function(d) {
          return a(t.invert(d));
        }, l.domain = function(d) {
          return arguments.length ? (t.domain((i = d.map(Number)).map(o)), l) : i;
        }, l.ticks = function(d) {
          return _a(i, d);
        }, l.tickFormat = function(d, f) {
          return ya(i, d, f);
        }, l.nice = function(d) {
          return l.domain(yc(i, d));
        }, l.exponent = function(d) {
          return arguments.length ? (o = Uo(n = d), a = Uo(1 / n), t.domain(i.map(o)), l) : n;
        }, l.copy = function() {
          return Ec(t.copy(), n, i);
        }, ba(l, t);
      }
      function Uo(t) {
        return function(n) {
          return n < 0 ? -Math.pow(-n, t) : Math.pow(n, t);
        };
      }
      e.scale.sqrt = function() {
        return e.scale.pow().exponent(0.5);
      }, e.scale.ordinal = function() {
        return Sc([], {
          t: "range",
          a: [[]]
        });
      };
      function Sc(t, n) {
        var i, o, a;
        function l(f) {
          return o[((i.get(f) || (n.t === "range" ? i.set(f, t.push(f)) : NaN)) - 1) % o.length];
        }
        function d(f, h) {
          return e.range(t.length).map(function(m) {
            return f + h * m;
          });
        }
        return l.domain = function(f) {
          if (!arguments.length) return t;
          t = [], i = new ot();
          for (var h = -1, m = f.length, g; ++h < m; ) i.has(g = f[h]) || i.set(g, t.push(g));
          return l[n.t].apply(l, n.a);
        }, l.range = function(f) {
          return arguments.length ? (o = f, a = 0, n = {
            t: "range",
            a: arguments
          }, l) : o;
        }, l.rangePoints = function(f, h) {
          arguments.length < 2 && (h = 0);
          var m = f[0], g = f[1], y = t.length < 2 ? (m = (m + g) / 2, 0) : (g - m) / (t.length - 1 + h);
          return o = d(m + y * h / 2, y), a = 0, n = {
            t: "rangePoints",
            a: arguments
          }, l;
        }, l.rangeRoundPoints = function(f, h) {
          arguments.length < 2 && (h = 0);
          var m = f[0], g = f[1], y = t.length < 2 ? (m = g = Math.round((m + g) / 2), 0) : (g - m) / (t.length - 1 + h) | 0;
          return o = d(m + Math.round(y * h / 2 + (g - m - (t.length - 1 + h) * y) / 2), y), a = 0, n = {
            t: "rangeRoundPoints",
            a: arguments
          }, l;
        }, l.rangeBands = function(f, h, m) {
          arguments.length < 2 && (h = 0), arguments.length < 3 && (m = h);
          var g = f[1] < f[0], y = f[g - 0], w = f[1 - g], x = (w - y) / (t.length - h + 2 * m);
          return o = d(y + x * m, x), g && o.reverse(), a = x * (1 - h), n = {
            t: "rangeBands",
            a: arguments
          }, l;
        }, l.rangeRoundBands = function(f, h, m) {
          arguments.length < 2 && (h = 0), arguments.length < 3 && (m = h);
          var g = f[1] < f[0], y = f[g - 0], w = f[1 - g], x = Math.floor((w - y) / (t.length - h + 2 * m));
          return o = d(y + Math.round((w - y - (t.length - h) * x) / 2), x), g && o.reverse(), a = Math.round(x * (1 - h)), n = {
            t: "rangeRoundBands",
            a: arguments
          }, l;
        }, l.rangeBand = function() {
          return a;
        }, l.rangeExtent = function() {
          return ci(n.a[0]);
        }, l.copy = function() {
          return Sc(t, n);
        }, l.domain(t);
      }
      e.scale.category10 = function() {
        return e.scale.ordinal().range(eg);
      }, e.scale.category20 = function() {
        return e.scale.ordinal().range(ng);
      }, e.scale.category20b = function() {
        return e.scale.ordinal().range(rg);
      }, e.scale.category20c = function() {
        return e.scale.ordinal().range(ig);
      };
      var eg = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(no), ng = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(no), rg = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(no), ig = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(no);
      e.scale.quantile = function() {
        return kc([], []);
      };
      function kc(t, n) {
        var i;
        function o() {
          var l = 0, d = n.length;
          for (i = []; ++l < d; ) i[l - 1] = e.quantile(t, l / d);
          return a;
        }
        function a(l) {
          if (!isNaN(l = +l)) return n[e.bisect(i, l)];
        }
        return a.domain = function(l) {
          return arguments.length ? (t = l.map(J).filter(it).sort(A), o()) : t;
        }, a.range = function(l) {
          return arguments.length ? (n = l, o()) : n;
        }, a.quantiles = function() {
          return i;
        }, a.invertExtent = function(l) {
          return l = n.indexOf(l), l < 0 ? [NaN, NaN] : [l > 0 ? i[l - 1] : t[0], l < i.length ? i[l] : t[t.length - 1]];
        }, a.copy = function() {
          return kc(t, n);
        }, o();
      }
      e.scale.quantize = function() {
        return xc(0, 1, [0, 1]);
      };
      function xc(t, n, i) {
        var o, a;
        function l(f) {
          return i[Math.max(0, Math.min(a, Math.floor(o * (f - t))))];
        }
        function d() {
          return o = i.length / (n - t), a = i.length - 1, l;
        }
        return l.domain = function(f) {
          return arguments.length ? (t = +f[0], n = +f[f.length - 1], d()) : [t, n];
        }, l.range = function(f) {
          return arguments.length ? (i = f, d()) : i;
        }, l.invertExtent = function(f) {
          return f = i.indexOf(f), f = f < 0 ? NaN : f / o + t, [f, f + 1 / o];
        }, l.copy = function() {
          return xc(t, n, i);
        }, d();
      }
      e.scale.threshold = function() {
        return Cc([0.5], [0, 1]);
      };
      function Cc(t, n) {
        function i(o) {
          if (o <= o) return n[e.bisect(t, o)];
        }
        return i.domain = function(o) {
          return arguments.length ? (t = o, i) : t;
        }, i.range = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.invertExtent = function(o) {
          return o = n.indexOf(o), [t[o - 1], t[o]];
        }, i.copy = function() {
          return Cc(t, n);
        }, i;
      }
      e.scale.identity = function() {
        return Mc([0, 1]);
      };
      function Mc(t) {
        function n(i) {
          return +i;
        }
        return n.invert = n, n.domain = n.range = function(i) {
          return arguments.length ? (t = i.map(n), n) : t;
        }, n.ticks = function(i) {
          return _a(t, i);
        }, n.tickFormat = function(i, o) {
          return ya(t, i, o);
        }, n.copy = function() {
          return Mc(t);
        }, n;
      }
      e.svg = {};
      function og() {
        return 0;
      }
      e.svg.arc = function() {
        var t = sg, n = ag, i = og, o = Bo, a = Ac, l = Tc, d = lg;
        function f() {
          var m = Math.max(0, +t.apply(this, arguments)), g = Math.max(0, +n.apply(this, arguments)), y = a.apply(this, arguments) - st, w = l.apply(this, arguments) - st, x = Math.abs(w - y), L = y > w ? 0 : 1;
          if (g < m && (S = g, g = m, m = S), x >= Y) return h(g, L) + (m ? h(m, 1 - L) : "") + "Z";
          var S, k, C, P, T = 0, R = 0, X, K, V, q, lt, ht, xt, yt, Et = [];
          if ((P = (+d.apply(this, arguments) || 0) / 2) && (C = o === Bo ? Math.sqrt(m * m + g * g) : +o.apply(this, arguments), L || (R *= -1), g && (R = ee(C / g * Math.sin(P))), m && (T = ee(C / m * Math.sin(P)))), g) {
            X = g * Math.cos(y + R), K = g * Math.sin(y + R), V = g * Math.cos(w - R), q = g * Math.sin(w - R);
            var Z = Math.abs(w - y - 2 * R) <= qt ? 0 : 1;
            if (R && jo(X, K, V, q) === L ^ Z) {
              var ct = (y + w) / 2;
              X = g * Math.cos(ct), K = g * Math.sin(ct), V = q = null;
            }
          } else
            X = K = 0;
          if (m) {
            lt = m * Math.cos(w - T), ht = m * Math.sin(w - T), xt = m * Math.cos(y + T), yt = m * Math.sin(y + T);
            var bt = Math.abs(y - w + 2 * T) <= qt ? 0 : 1;
            if (T && jo(lt, ht, xt, yt) === 1 - L ^ bt) {
              var et = (y + w) / 2;
              lt = m * Math.cos(et), ht = m * Math.sin(et), xt = yt = null;
            }
          } else
            lt = ht = 0;
          if (x > Ct && (S = Math.min(Math.abs(g - m) / 2, +i.apply(this, arguments))) > 1e-3) {
            k = m < g ^ L ? 0 : 1;
            var mt = S, Rt = S;
            if (x < qt) {
              var Ut = xt == null ? [lt, ht] : V == null ? [X, K] : ra([X, K], [xt, yt], [V, q], [lt, ht]), Yt = X - Ut[0], oe = K - Ut[1], pe = V - Ut[0], an = q - Ut[1], mn = 1 / Math.sin(Math.acos((Yt * pe + oe * an) / (Math.sqrt(Yt * Yt + oe * oe) * Math.sqrt(pe * pe + an * an))) / 2), ln = Math.sqrt(Ut[0] * Ut[0] + Ut[1] * Ut[1]);
              Rt = Math.min(S, (m - ln) / (mn - 1)), mt = Math.min(S, (g - ln) / (mn + 1));
            }
            if (V != null) {
              var Sn = qo(xt == null ? [lt, ht] : [xt, yt], [X, K], g, mt, L), Ze = qo([V, q], [lt, ht], g, mt, L);
              S === mt ? Et.push("M", Sn[0], "A", mt, ",", mt, " 0 0,", k, " ", Sn[1], "A", g, ",", g, " 0 ", 1 - L ^ jo(Sn[1][0], Sn[1][1], Ze[1][0], Ze[1][1]), ",", L, " ", Ze[1], "A", mt, ",", mt, " 0 0,", k, " ", Ze[0]) : Et.push("M", Sn[0], "A", mt, ",", mt, " 0 1,", k, " ", Ze[0]);
            } else
              Et.push("M", X, ",", K);
            if (xt != null) {
              var kn = qo([X, K], [xt, yt], m, -Rt, L), Dr = qo([lt, ht], V == null ? [X, K] : [V, q], m, -Rt, L);
              S === Rt ? Et.push("L", Dr[0], "A", Rt, ",", Rt, " 0 0,", k, " ", Dr[1], "A", m, ",", m, " 0 ", L ^ jo(Dr[1][0], Dr[1][1], kn[1][0], kn[1][1]), ",", 1 - L, " ", kn[1], "A", Rt, ",", Rt, " 0 0,", k, " ", kn[0]) : Et.push("L", Dr[0], "A", Rt, ",", Rt, " 0 0,", k, " ", kn[0]);
            } else
              Et.push("L", lt, ",", ht);
          } else
            Et.push("M", X, ",", K), V != null && Et.push("A", g, ",", g, " 0 ", Z, ",", L, " ", V, ",", q), Et.push("L", lt, ",", ht), xt != null && Et.push("A", m, ",", m, " 0 ", bt, ",", 1 - L, " ", xt, ",", yt);
          return Et.push("Z"), Et.join("");
        }
        function h(m, g) {
          return "M0," + m + "A" + m + "," + m + " 0 1," + g + " 0," + -m + "A" + m + "," + m + " 0 1," + g + " 0," + m;
        }
        return f.innerRadius = function(m) {
          return arguments.length ? (t = ce(m), f) : t;
        }, f.outerRadius = function(m) {
          return arguments.length ? (n = ce(m), f) : n;
        }, f.cornerRadius = function(m) {
          return arguments.length ? (i = ce(m), f) : i;
        }, f.padRadius = function(m) {
          return arguments.length ? (o = m == Bo ? Bo : ce(m), f) : o;
        }, f.startAngle = function(m) {
          return arguments.length ? (a = ce(m), f) : a;
        }, f.endAngle = function(m) {
          return arguments.length ? (l = ce(m), f) : l;
        }, f.padAngle = function(m) {
          return arguments.length ? (d = ce(m), f) : d;
        }, f.centroid = function() {
          var m = (+t.apply(this, arguments) + +n.apply(this, arguments)) / 2, g = (+a.apply(this, arguments) + +l.apply(this, arguments)) / 2 - st;
          return [Math.cos(g) * m, Math.sin(g) * m];
        }, f;
      };
      var Bo = "auto";
      function sg(t) {
        return t.innerRadius;
      }
      function ag(t) {
        return t.outerRadius;
      }
      function Ac(t) {
        return t.startAngle;
      }
      function Tc(t) {
        return t.endAngle;
      }
      function lg(t) {
        return t && t.padAngle;
      }
      function jo(t, n, i, o) {
        return (t - i) * n - (n - o) * t > 0 ? 0 : 1;
      }
      function qo(t, n, i, o, a) {
        var l = t[0] - n[0], d = t[1] - n[1], f = (a ? o : -o) / Math.sqrt(l * l + d * d), h = f * d, m = -f * l, g = t[0] + h, y = t[1] + m, w = n[0] + h, x = n[1] + m, L = (g + w) / 2, S = (y + x) / 2, k = w - g, C = x - y, P = k * k + C * C, T = i - o, R = g * x - w * y, X = (C < 0 ? -1 : 1) * Math.sqrt(Math.max(0, T * T * P - R * R)), K = (R * C - k * X) / P, V = (-R * k - C * X) / P, q = (R * C + k * X) / P, lt = (-R * k + C * X) / P, ht = K - L, xt = V - S, yt = q - L, Et = lt - S;
        return ht * ht + xt * xt > yt * yt + Et * Et && (K = q, V = lt), [[K - h, V - m], [K * i / T, V * i / T]];
      }
      function Rc(t) {
        var n = ii, i = Ai, o = xi, a = Hn, l = a.key, d = 0.7;
        function f(h) {
          var m = [], g = [], y = -1, w = h.length, x, L = ce(n), S = ce(i);
          function k() {
            m.push("M", a(t(g), d));
          }
          for (; ++y < w; )
            o.call(this, x = h[y], y) ? g.push([+L.call(this, x, y), +S.call(this, x, y)]) : g.length && (k(), g = []);
          return g.length && k(), m.length ? m.join("") : null;
        }
        return f.x = function(h) {
          return arguments.length ? (n = h, f) : n;
        }, f.y = function(h) {
          return arguments.length ? (i = h, f) : i;
        }, f.defined = function(h) {
          return arguments.length ? (o = h, f) : o;
        }, f.interpolate = function(h) {
          return arguments.length ? (typeof h == "function" ? l = a = h : l = (a = va.get(h) || Hn).key, f) : l;
        }, f.tension = function(h) {
          return arguments.length ? (d = h, f) : d;
        }, f;
      }
      e.svg.line = function() {
        return Rc(It);
      };
      var va = e.map({
        linear: Hn,
        "linear-closed": Oc,
        step: ug,
        "step-before": wa,
        "step-after": Ea,
        basis: Nc,
        "basis-open": hg,
        "basis-closed": pg,
        bundle: mg,
        cardinal: dg,
        "cardinal-open": cg,
        "cardinal-closed": fg,
        monotone: _g
      });
      va.forEach(function(t, n) {
        n.key = t, n.closed = /-closed$/.test(t);
      });
      function Hn(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Oc(t) {
        return t.join("L") + "Z";
      }
      function ug(t) {
        for (var n = 0, i = t.length, o = t[0], a = [o[0], ",", o[1]]; ++n < i; ) a.push("H", (o[0] + (o = t[n])[0]) / 2, "V", o[1]);
        return i > 1 && a.push("H", o[0]), a.join("");
      }
      function wa(t) {
        for (var n = 0, i = t.length, o = t[0], a = [o[0], ",", o[1]]; ++n < i; ) a.push("V", (o = t[n])[1], "H", o[0]);
        return a.join("");
      }
      function Ea(t) {
        for (var n = 0, i = t.length, o = t[0], a = [o[0], ",", o[1]]; ++n < i; ) a.push("H", (o = t[n])[0], "V", o[1]);
        return a.join("");
      }
      function cg(t, n) {
        return t.length < 4 ? Hn(t) : t[1] + Ho(t.slice(1, -1), Sa(t, n));
      }
      function fg(t, n) {
        return t.length < 3 ? Oc(t) : t[0] + Ho((t.push(t[0]), t), Sa([t[t.length - 2]].concat(t, [t[1]]), n));
      }
      function dg(t, n) {
        return t.length < 3 ? Hn(t) : t[0] + Ho(t, Sa(t, n));
      }
      function Ho(t, n) {
        if (n.length < 1 || t.length != n.length && t.length != n.length + 2)
          return Hn(t);
        var i = t.length != n.length, o = "", a = t[0], l = t[1], d = n[0], f = d, h = 1;
        if (i && (o += "Q" + (l[0] - d[0] * 2 / 3) + "," + (l[1] - d[1] * 2 / 3) + "," + l[0] + "," + l[1], a = t[1], h = 2), n.length > 1) {
          f = n[1], l = t[h], h++, o += "C" + (a[0] + d[0]) + "," + (a[1] + d[1]) + "," + (l[0] - f[0]) + "," + (l[1] - f[1]) + "," + l[0] + "," + l[1];
          for (var m = 2; m < n.length; m++, h++)
            l = t[h], f = n[m], o += "S" + (l[0] - f[0]) + "," + (l[1] - f[1]) + "," + l[0] + "," + l[1];
        }
        if (i) {
          var g = t[h];
          o += "Q" + (l[0] + f[0] * 2 / 3) + "," + (l[1] + f[1] * 2 / 3) + "," + g[0] + "," + g[1];
        }
        return o;
      }
      function Sa(t, n) {
        for (var i = [], o = (1 - n) / 2, a, l = t[0], d = t[1], f = 1, h = t.length; ++f < h; )
          a = l, l = d, d = t[f], i.push([o * (d[0] - a[0]), o * (d[1] - a[1])]);
        return i;
      }
      function Nc(t) {
        if (t.length < 3) return Hn(t);
        var n = 1, i = t.length, o = t[0], a = o[0], l = o[1], d = [a, a, a, (o = t[1])[0]], f = [l, l, l, o[1]], h = [a, ",", l, "L", Ln(gr, d), ",", Ln(gr, f)];
        for (t.push(t[i - 1]); ++n <= i; )
          o = t[n], d.shift(), d.push(o[0]), f.shift(), f.push(o[1]), ka(h, d, f);
        return t.pop(), h.push("L", o), h.join("");
      }
      function hg(t) {
        if (t.length < 4) return Hn(t);
        for (var n = [], i = -1, o = t.length, a, l = [0], d = [0]; ++i < 3; )
          a = t[i], l.push(a[0]), d.push(a[1]);
        for (n.push(Ln(gr, l) + "," + Ln(gr, d)), --i; ++i < o; )
          a = t[i], l.shift(), l.push(a[0]), d.shift(), d.push(a[1]), ka(n, l, d);
        return n.join("");
      }
      function pg(t) {
        for (var n, i = -1, o = t.length, a = o + 4, l, d = [], f = []; ++i < 4; )
          l = t[i % o], d.push(l[0]), f.push(l[1]);
        for (n = [Ln(gr, d), ",", Ln(gr, f)], --i; ++i < a; )
          l = t[i % o], d.shift(), d.push(l[0]), f.shift(), f.push(l[1]), ka(n, d, f);
        return n.join("");
      }
      function mg(t, n) {
        var i = t.length - 1;
        if (i)
          for (var o = t[0][0], a = t[0][1], l = t[i][0] - o, d = t[i][1] - a, f = -1, h, m; ++f <= i; )
            h = t[f], m = f / i, h[0] = n * h[0] + (1 - n) * (o + m * l), h[1] = n * h[1] + (1 - n) * (a + m * d);
        return Nc(t);
      }
      function Ln(t, n) {
        return t[0] * n[0] + t[1] * n[1] + t[2] * n[2] + t[3] * n[3];
      }
      var Lc = [0, 2 / 3, 1 / 3, 0], Pc = [0, 1 / 3, 2 / 3, 0], gr = [0, 1 / 6, 2 / 3, 1 / 6];
      function ka(t, n, i) {
        t.push("C", Ln(Lc, n), ",", Ln(Lc, i), ",", Ln(Pc, n), ",", Ln(Pc, i), ",", Ln(gr, n), ",", Ln(gr, i));
      }
      function xa(t, n) {
        return (n[1] - t[1]) / (n[0] - t[0]);
      }
      function gg(t) {
        for (var n = 0, i = t.length - 1, o = [], a = t[0], l = t[1], d = o[0] = xa(a, l); ++n < i; )
          o[n] = (d + (d = xa(a = l, l = t[n + 1]))) / 2;
        return o[n] = d, o;
      }
      function bg(t) {
        for (var n = [], i, o, a, l, d = gg(t), f = -1, h = t.length - 1; ++f < h; )
          i = xa(t[f], t[f + 1]), I(i) < Ct ? d[f] = d[f + 1] = 0 : (o = d[f] / i, a = d[f + 1] / i, l = o * o + a * a, l > 9 && (l = i * 3 / Math.sqrt(l), d[f] = l * o, d[f + 1] = l * a));
        for (f = -1; ++f <= h; )
          l = (t[Math.min(h, f + 1)][0] - t[Math.max(0, f - 1)][0]) / (6 * (1 + d[f] * d[f])), n.push([l || 0, d[f] * l || 0]);
        return n;
      }
      function _g(t) {
        return t.length < 3 ? Hn(t) : t[0] + Ho(t, bg(t));
      }
      e.svg.line.radial = function() {
        var t = Rc(Ic);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Ic(t) {
        for (var n, i = -1, o = t.length, a, l; ++i < o; )
          n = t[i], a = n[0], l = n[1] - st, n[0] = a * Math.cos(l), n[1] = a * Math.sin(l);
        return t;
      }
      function Dc(t) {
        var n = ii, i = ii, o = 0, a = Ai, l = xi, d = Hn, f = d.key, h = d, m = "L", g = 0.7;
        function y(w) {
          var x = [], L = [], S = [], k = -1, C = w.length, P, T = ce(n), R = ce(o), X = n === i ? function() {
            return V;
          } : ce(i), K = o === a ? function() {
            return q;
          } : ce(a), V, q;
          function lt() {
            x.push("M", d(t(S), g), m, h(t(L.reverse()), g), "Z");
          }
          for (; ++k < C; )
            l.call(this, P = w[k], k) ? (L.push([V = +T.call(this, P, k), q = +R.call(this, P, k)]), S.push([+X.call(this, P, k), +K.call(this, P, k)])) : L.length && (lt(), L = [], S = []);
          return L.length && lt(), x.length ? x.join("") : null;
        }
        return y.x = function(w) {
          return arguments.length ? (n = i = w, y) : i;
        }, y.x0 = function(w) {
          return arguments.length ? (n = w, y) : n;
        }, y.x1 = function(w) {
          return arguments.length ? (i = w, y) : i;
        }, y.y = function(w) {
          return arguments.length ? (o = a = w, y) : a;
        }, y.y0 = function(w) {
          return arguments.length ? (o = w, y) : o;
        }, y.y1 = function(w) {
          return arguments.length ? (a = w, y) : a;
        }, y.defined = function(w) {
          return arguments.length ? (l = w, y) : l;
        }, y.interpolate = function(w) {
          return arguments.length ? (typeof w == "function" ? f = d = w : f = (d = va.get(w) || Hn).key, h = d.reverse || d, m = d.closed ? "M" : "L", y) : f;
        }, y.tension = function(w) {
          return arguments.length ? (g = w, y) : g;
        }, y;
      }
      wa.reverse = Ea, Ea.reverse = wa, e.svg.area = function() {
        return Dc(It);
      }, e.svg.area.radial = function() {
        var t = Dc(Ic);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, e.svg.chord = function() {
        var t = Qs, n = Zs, i = yg, o = Ac, a = Tc;
        function l(g, y) {
          var w = d(this, t, g, y), x = d(this, n, g, y);
          return "M" + w.p0 + h(w.r, w.p1, w.a1 - w.a0) + (f(w, x) ? m(w.r, w.p1, w.r, w.p0) : m(w.r, w.p1, x.r, x.p0) + h(x.r, x.p1, x.a1 - x.a0) + m(x.r, x.p1, w.r, w.p0)) + "Z";
        }
        function d(g, y, w, x) {
          var L = y.call(g, w, x), S = i.call(g, L, x), k = o.call(g, L, x) - st, C = a.call(g, L, x) - st;
          return {
            r: S,
            a0: k,
            a1: C,
            p0: [S * Math.cos(k), S * Math.sin(k)],
            p1: [S * Math.cos(C), S * Math.sin(C)]
          };
        }
        function f(g, y) {
          return g.a0 == y.a0 && g.a1 == y.a1;
        }
        function h(g, y, w) {
          return "A" + g + "," + g + " 0 " + +(w > qt) + ",1 " + y;
        }
        function m(g, y, w, x) {
          return "Q 0,0 " + x;
        }
        return l.radius = function(g) {
          return arguments.length ? (i = ce(g), l) : i;
        }, l.source = function(g) {
          return arguments.length ? (t = ce(g), l) : t;
        }, l.target = function(g) {
          return arguments.length ? (n = ce(g), l) : n;
        }, l.startAngle = function(g) {
          return arguments.length ? (o = ce(g), l) : o;
        }, l.endAngle = function(g) {
          return arguments.length ? (a = ce(g), l) : a;
        }, l;
      };
      function yg(t) {
        return t.radius;
      }
      e.svg.diagonal = function() {
        var t = Qs, n = Zs, i = Fc;
        function o(a, l) {
          var d = t.call(this, a, l), f = n.call(this, a, l), h = (d.y + f.y) / 2, m = [d, {
            x: d.x,
            y: h
          }, {
            x: f.x,
            y: h
          }, f];
          return m = m.map(i), "M" + m[0] + "C" + m[1] + " " + m[2] + " " + m[3];
        }
        return o.source = function(a) {
          return arguments.length ? (t = ce(a), o) : t;
        }, o.target = function(a) {
          return arguments.length ? (n = ce(a), o) : n;
        }, o.projection = function(a) {
          return arguments.length ? (i = a, o) : i;
        }, o;
      };
      function Fc(t) {
        return [t.x, t.y];
      }
      e.svg.diagonal.radial = function() {
        var t = e.svg.diagonal(), n = Fc, i = t.projection;
        return t.projection = function(o) {
          return arguments.length ? i(vg(n = o)) : n;
        }, t;
      };
      function vg(t) {
        return function() {
          var n = t.apply(this, arguments), i = n[0], o = n[1] - st;
          return [i * Math.cos(o), i * Math.sin(o)];
        };
      }
      e.svg.symbol = function() {
        var t = Eg, n = wg;
        function i(o, a) {
          return (zc.get(t.call(this, o, a)) || $c)(n.call(this, o, a));
        }
        return i.type = function(o) {
          return arguments.length ? (t = ce(o), i) : t;
        }, i.size = function(o) {
          return arguments.length ? (n = ce(o), i) : n;
        }, i;
      };
      function wg() {
        return 64;
      }
      function Eg() {
        return "circle";
      }
      function $c(t) {
        var n = Math.sqrt(t / qt);
        return "M0," + n + "A" + n + "," + n + " 0 1,1 0," + -n + "A" + n + "," + n + " 0 1,1 0," + n + "Z";
      }
      var zc = e.map({
        circle: $c,
        cross: function(t) {
          var n = Math.sqrt(t / 5) / 2;
          return "M" + -3 * n + "," + -n + "H" + -n + "V" + -3 * n + "H" + n + "V" + -n + "H" + 3 * n + "V" + n + "H" + n + "V" + 3 * n + "H" + -n + "V" + n + "H" + -3 * n + "Z";
        },
        diamond: function(t) {
          var n = Math.sqrt(t / (2 * Uc)), i = n * Uc;
          return "M0," + -n + "L" + i + ",0 0," + n + " " + -i + ",0Z";
        },
        square: function(t) {
          var n = Math.sqrt(t) / 2;
          return "M" + -n + "," + -n + "L" + n + "," + -n + " " + n + "," + n + " " + -n + "," + n + "Z";
        },
        "triangle-down": function(t) {
          var n = Math.sqrt(t / Vo), i = n * Vo / 2;
          return "M0," + i + "L" + n + "," + -i + " " + -n + "," + -i + "Z";
        },
        "triangle-up": function(t) {
          var n = Math.sqrt(t / Vo), i = n * Vo / 2;
          return "M0," + -i + "L" + n + "," + i + " " + -n + "," + i + "Z";
        }
      });
      e.svg.symbolTypes = zc.keys();
      var Vo = Math.sqrt(3), Uc = Math.tan(30 * j);
      $t.transition = function(t) {
        for (var n = Pr || ++jc, i = Ma(t), o = [], a, l, d = Yo || {
          time: Date.now(),
          ease: Zp,
          delay: 0,
          duration: 250
        }, f = -1, h = this.length; ++f < h; ) {
          o.push(a = []);
          for (var m = this[f], g = -1, y = m.length; ++g < y; )
            (l = m[g]) && Ko(l, g, i, n, d), a.push(l);
        }
        return Di(o, i, n);
      }, $t.interrupt = function(t) {
        return this.each(t == null ? Wo : Bc(Ma(t)));
      };
      var Wo = Bc(Ma());
      function Bc(t) {
        return function() {
          var n, i, o;
          (n = this[t]) && (o = n[i = n.active]) && (o.timer.c = null, o.timer.t = NaN, --n.count ? delete n[i] : delete this[t], n.active += 0.5, o.event && o.event.interrupt.call(this, this.__data__, o.index));
        };
      }
      function Di(t, n, i) {
        return Kt(t, De), t.namespace = n, t.id = i, t;
      }
      var De = [], jc = 0, Pr, Yo;
      De.call = $t.call, De.empty = $t.empty, De.node = $t.node, De.size = $t.size, e.transition = function(t, n) {
        return t && t.transition ? Pr ? t.transition(n) : t : e.selection().transition(t);
      }, e.transition.prototype = De, De.select = function(t) {
        var n = this.id, i = this.namespace, o = [], a, l, d;
        t = we(t);
        for (var f = -1, h = this.length; ++f < h; ) {
          o.push(a = []);
          for (var m = this[f], g = -1, y = m.length; ++g < y; )
            (d = m[g]) && (l = t.call(d, d.__data__, g, f)) ? ("__data__" in d && (l.__data__ = d.__data__), Ko(l, g, i, n, d[i][n]), a.push(l)) : a.push(null);
        }
        return Di(o, i, n);
      }, De.selectAll = function(t) {
        var n = this.id, i = this.namespace, o = [], a, l, d, f, h;
        t = ie(t);
        for (var m = -1, g = this.length; ++m < g; )
          for (var y = this[m], w = -1, x = y.length; ++w < x; )
            if (d = y[w]) {
              h = d[i][n], l = t.call(d, d.__data__, w, m), o.push(a = []);
              for (var L = -1, S = l.length; ++L < S; )
                (f = l[L]) && Ko(f, L, i, n, h), a.push(f);
            }
        return Di(o, i, n);
      }, De.filter = function(t) {
        var n = [], i, o, a;
        typeof t != "function" && (t = kt(t));
        for (var l = 0, d = this.length; l < d; l++) {
          n.push(i = []);
          for (var o = this[l], f = 0, h = o.length; f < h; f++)
            (a = o[f]) && t.call(a, a.__data__, f, l) && i.push(a);
        }
        return Di(n, this.namespace, this.id);
      }, De.tween = function(t, n) {
        var i = this.id, o = this.namespace;
        return arguments.length < 2 ? this.node()[o][i].tween.get(t) : ue(this, n == null ? function(a) {
          a[o][i].tween.remove(t);
        } : function(a) {
          a[o][i].tween.set(t, n);
        });
      };
      function Ca(t, n, i, o) {
        var a = t.id, l = t.namespace;
        return ue(t, typeof i == "function" ? function(d, f, h) {
          d[l][a].tween.set(n, o(i.call(d, d.__data__, f, h)));
        } : (i = o(i), function(d) {
          d[l][a].tween.set(n, i);
        }));
      }
      De.attr = function(t, n) {
        if (arguments.length < 2) {
          for (n in t) this.attr(n, t[n]);
          return this;
        }
        var i = t == "transform" ? rc : Lr, o = e.ns.qualify(t);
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
        function f(h) {
          return h == null ? l : (h += "", function() {
            var m = this.getAttributeNS(o.space, o.local), g;
            return m !== h && (g = i(m, h), function(y) {
              this.setAttributeNS(o.space, o.local, g(y));
            });
          });
        }
        return Ca(this, "attr." + t, n, o.local ? f : d);
      }, De.attrTween = function(t, n) {
        var i = e.ns.qualify(t);
        function o(l, d) {
          var f = n.call(this, l, d, this.getAttribute(i));
          return f && function(h) {
            this.setAttribute(i, f(h));
          };
        }
        function a(l, d) {
          var f = n.call(this, l, d, this.getAttributeNS(i.space, i.local));
          return f && function(h) {
            this.setAttributeNS(i.space, i.local, f(h));
          };
        }
        return this.tween("attr." + t, i.local ? a : o);
      }, De.style = function(t, n, i) {
        var o = arguments.length;
        if (o < 3) {
          if (typeof t != "string") {
            o < 2 && (n = "");
            for (i in t) this.style(i, t[i], n);
            return this;
          }
          i = "";
        }
        function a() {
          this.style.removeProperty(t);
        }
        function l(d) {
          return d == null ? a : (d += "", function() {
            var f = b(this).getComputedStyle(this, null).getPropertyValue(t), h;
            return f !== d && (h = Lr(f, d), function(m) {
              this.style.setProperty(t, h(m), i);
            });
          });
        }
        return Ca(this, "style." + t, n, l);
      }, De.styleTween = function(t, n, i) {
        arguments.length < 3 && (i = "");
        function o(a, l) {
          var d = n.call(this, a, l, b(this).getComputedStyle(this, null).getPropertyValue(t));
          return d && function(f) {
            this.style.setProperty(t, d(f), i);
          };
        }
        return this.tween("style." + t, o);
      }, De.text = function(t) {
        return Ca(this, "text", t, Sg);
      };
      function Sg(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      De.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var n;
          this[t].count < 2 && (n = this.parentNode) && n.removeChild(this);
        });
      }, De.ease = function(t) {
        var n = this.id, i = this.namespace;
        return arguments.length < 1 ? this.node()[i][n].ease : (typeof t != "function" && (t = e.ease.apply(e, arguments)), ue(this, function(o) {
          o[i][n].ease = t;
        }));
      }, De.delay = function(t) {
        var n = this.id, i = this.namespace;
        return arguments.length < 1 ? this.node()[i][n].delay : ue(this, typeof t == "function" ? function(o, a, l) {
          o[i][n].delay = +t.call(o, o.__data__, a, l);
        } : (t = +t, function(o) {
          o[i][n].delay = t;
        }));
      }, De.duration = function(t) {
        var n = this.id, i = this.namespace;
        return arguments.length < 1 ? this.node()[i][n].duration : ue(this, typeof t == "function" ? function(o, a, l) {
          o[i][n].duration = Math.max(1, t.call(o, o.__data__, a, l));
        } : (t = Math.max(1, t), function(o) {
          o[i][n].duration = t;
        }));
      }, De.each = function(t, n) {
        var i = this.id, o = this.namespace;
        if (arguments.length < 2) {
          var a = Yo, l = Pr;
          try {
            Pr = i, ue(this, function(d, f, h) {
              Yo = d[o][i], t.call(d, d.__data__, f, h);
            });
          } finally {
            Yo = a, Pr = l;
          }
        } else
          ue(this, function(d) {
            var f = d[o][i];
            (f.event || (f.event = e.dispatch("start", "end", "interrupt"))).on(t, n);
          });
        return this;
      }, De.transition = function() {
        for (var t = this.id, n = ++jc, i = this.namespace, o = [], a, l, d, f, h = 0, m = this.length; h < m; h++) {
          o.push(a = []);
          for (var l = this[h], g = 0, y = l.length; g < y; g++)
            (d = l[g]) && (f = d[i][t], Ko(d, g, i, n, {
              time: f.time,
              ease: f.ease,
              delay: f.delay + f.duration,
              duration: f.duration
            })), a.push(d);
        }
        return Di(o, i, n);
      };
      function Ma(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Ko(t, n, i, o, a) {
        var l = t[i] || (t[i] = {
          active: 0,
          count: 0
        }), d = l[o], f, h, m, g, y;
        function w(S) {
          var k = d.delay;
          if (h.t = k + f, k <= S) return x(S - k);
          h.c = x;
        }
        function x(S) {
          var k = l.active, C = l[k];
          C && (C.timer.c = null, C.timer.t = NaN, --l.count, delete l[k], C.event && C.event.interrupt.call(t, t.__data__, C.index));
          for (var P in l)
            if (+P < o) {
              var T = l[P];
              T.timer.c = null, T.timer.t = NaN, --l.count, delete l[P];
            }
          h.c = L, co(function() {
            return h.c && L(S || 1) && (h.c = null, h.t = NaN), 1;
          }, 0, f), l.active = o, d.event && d.event.start.call(t, t.__data__, n), y = [], d.tween.forEach(function(R, X) {
            (X = X.call(t, t.__data__, n)) && y.push(X);
          }), g = d.ease, m = d.duration;
        }
        function L(S) {
          for (var k = S / m, C = g(k), P = y.length; P > 0; )
            y[--P].call(t, C);
          if (k >= 1)
            return d.event && d.event.end.call(t, t.__data__, n), --l.count ? delete l[o] : delete t[i], 1;
        }
        d || (f = a.time, h = co(w, 0, f), d = l[o] = {
          tween: new ot(),
          time: f,
          timer: h,
          delay: a.delay,
          duration: a.duration,
          ease: a.ease,
          index: n
        }, a = null, ++l.count);
      }
      e.svg.axis = function() {
        var t = e.scale.linear(), n = qc, i = 6, o = 6, a = 3, l = [10], d = null, f;
        function h(m) {
          m.each(function() {
            var g = e.select(this), y = this.__chart__ || t, w = this.__chart__ = t.copy(), x = d ?? (w.ticks ? w.ticks.apply(w, l) : w.domain()), L = f ?? (w.tickFormat ? w.tickFormat.apply(w, l) : It), S = g.selectAll(".tick").data(x, w), k = S.enter().insert("g", ".domain").attr("class", "tick").style("opacity", Ct), C = e.transition(S.exit()).style("opacity", Ct).remove(), P = e.transition(S.order()).style("opacity", 1), T = Math.max(i, 0) + a, R, X = Fo(w), K = g.selectAll(".domain").data([0]), V = (K.enter().append("path").attr("class", "domain"), e.transition(K));
            k.append("line"), k.append("text");
            var q = k.select("line"), lt = P.select("line"), ht = S.select("text").text(L), xt = k.select("text"), yt = P.select("text"), Et = n === "top" || n === "left" ? -1 : 1, Z, ct, bt, et;
            if (n === "bottom" || n === "top" ? (R = xg, Z = "x", bt = "y", ct = "x2", et = "y2", ht.attr("dy", Et < 0 ? "0em" : ".71em").style("text-anchor", "middle"), V.attr("d", "M" + X[0] + "," + Et * o + "V0H" + X[1] + "V" + Et * o)) : (R = Cg, Z = "y", bt = "x", ct = "y2", et = "x2", ht.attr("dy", ".32em").style("text-anchor", Et < 0 ? "end" : "start"), V.attr("d", "M" + Et * o + "," + X[0] + "H0V" + X[1] + "H" + Et * o)), q.attr(et, Et * i), xt.attr(bt, Et * T), lt.attr(ct, 0).attr(et, Et * i), yt.attr(Z, 0).attr(bt, Et * T), w.rangeBand) {
              var mt = w, Rt = mt.rangeBand() / 2;
              y = w = function(Ut) {
                return mt(Ut) + Rt;
              };
            } else y.rangeBand ? y = w : C.call(R, w, y);
            k.call(R, y, w), P.call(R, w, w);
          });
        }
        return h.scale = function(m) {
          return arguments.length ? (t = m, h) : t;
        }, h.orient = function(m) {
          return arguments.length ? (n = m in kg ? m + "" : qc, h) : n;
        }, h.ticks = function() {
          return arguments.length ? (l = u(arguments), h) : l;
        }, h.tickValues = function(m) {
          return arguments.length ? (d = m, h) : d;
        }, h.tickFormat = function(m) {
          return arguments.length ? (f = m, h) : f;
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
      var qc = "bottom", kg = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function xg(t, n, i) {
        t.attr("transform", function(o) {
          var a = n(o);
          return "translate(" + (isFinite(a) ? a : i(o)) + ",0)";
        });
      }
      function Cg(t, n, i) {
        t.attr("transform", function(o) {
          var a = n(o);
          return "translate(0," + (isFinite(a) ? a : i(o)) + ")";
        });
      }
      e.svg.brush = function() {
        var t = Wt(g, "brushstart", "brush", "brushend"), n = null, i = null, o = [0, 0], a = [0, 0], l, d, f = !0, h = !0, m = Aa[0];
        function g(S) {
          S.each(function() {
            var k = e.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", L).on("touchstart.brush", L), C = k.selectAll(".background").data([0]);
            C.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), k.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var P = k.selectAll(".resize").data(m, It);
            P.exit().remove(), P.enter().append("g").attr("class", function(K) {
              return "resize " + K;
            }).style("cursor", function(K) {
              return Mg[K];
            }).append("rect").attr("x", function(K) {
              return /[ew]$/.test(K) ? -3 : null;
            }).attr("y", function(K) {
              return /^[ns]/.test(K) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), P.style("display", g.empty() ? "none" : null);
            var T = e.transition(k), R = e.transition(C), X;
            n && (X = Fo(n), R.attr("x", X[0]).attr("width", X[1] - X[0]), w(T)), i && (X = Fo(i), R.attr("y", X[0]).attr("height", X[1] - X[0]), x(T)), y(T);
          });
        }
        g.event = function(S) {
          S.each(function() {
            var k = t.of(this, arguments), C = {
              x: o,
              y: a,
              i: l,
              j: d
            }, P = this.__chart__ || C;
            this.__chart__ = C, Pr ? e.select(this).transition().each("start.brush", function() {
              l = P.i, d = P.j, o = P.x, a = P.y, k({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var T = Do(o, C.x), R = Do(a, C.y);
              return l = d = null, function(X) {
                o = C.x = T(X), a = C.y = R(X), k({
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
        function y(S) {
          S.selectAll(".resize").attr("transform", function(k) {
            return "translate(" + o[+/e$/.test(k)] + "," + a[+/^s/.test(k)] + ")";
          });
        }
        function w(S) {
          S.select(".extent").attr("x", o[0]), S.selectAll(".extent,.n>rect,.s>rect").attr("width", o[1] - o[0]);
        }
        function x(S) {
          S.select(".extent").attr("y", a[0]), S.selectAll(".extent,.e>rect,.w>rect").attr("height", a[1] - a[0]);
        }
        function L() {
          var S = this, k = e.select(e.event.target), C = t.of(S, arguments), P = e.select(S), T = k.datum(), R = !/^(n|s)$/.test(T) && n, X = !/^(e|w)$/.test(T) && i, K = k.classed("extent"), V = Jr(S), q, lt = e.mouse(S), ht, xt = e.select(b(S)).on("keydown.brush", Z).on("keyup.brush", ct);
          if (e.event.changedTouches ? xt.on("touchmove.brush", bt).on("touchend.brush", mt) : xt.on("mousemove.brush", bt).on("mouseup.brush", mt), P.interrupt().selectAll("*").interrupt(), K)
            lt[0] = o[0] - lt[0], lt[1] = a[0] - lt[1];
          else if (T) {
            var yt = +/w$/.test(T), Et = +/^n/.test(T);
            ht = [o[1 - yt] - lt[0], a[1 - Et] - lt[1]], lt[0] = o[yt], lt[1] = a[Et];
          } else e.event.altKey && (q = lt.slice());
          P.style("pointer-events", "none").selectAll(".resize").style("display", null), e.select("body").style("cursor", k.style("cursor")), C({
            type: "brushstart"
          }), bt();
          function Z() {
            e.event.keyCode == 32 && (K || (q = null, lt[0] -= o[1], lt[1] -= a[1], K = 2), be());
          }
          function ct() {
            e.event.keyCode == 32 && K == 2 && (lt[0] += o[1], lt[1] += a[1], K = 0, be());
          }
          function bt() {
            var Rt = e.mouse(S), Ut = !1;
            ht && (Rt[0] += ht[0], Rt[1] += ht[1]), K || (e.event.altKey ? (q || (q = [(o[0] + o[1]) / 2, (a[0] + a[1]) / 2]), lt[0] = o[+(Rt[0] < q[0])], lt[1] = a[+(Rt[1] < q[1])]) : q = null), R && et(Rt, n, 0) && (w(P), Ut = !0), X && et(Rt, i, 1) && (x(P), Ut = !0), Ut && (y(P), C({
              type: "brush",
              mode: K ? "move" : "resize"
            }));
          }
          function et(Rt, Ut, Yt) {
            var oe = Fo(Ut), pe = oe[0], an = oe[1], mn = lt[Yt], ln = Yt ? a : o, Sn = ln[1] - ln[0], Ze, kn;
            if (K && (pe -= mn, an -= Sn + mn), Ze = (Yt ? h : f) ? Math.max(pe, Math.min(an, Rt[Yt])) : Rt[Yt], K ? kn = (Ze += mn) + Sn : (q && (mn = Math.max(pe, Math.min(an, 2 * q[Yt] - Ze))), mn < Ze ? (kn = Ze, Ze = mn) : kn = mn), ln[0] != Ze || ln[1] != kn)
              return Yt ? d = null : l = null, ln[0] = Ze, ln[1] = kn, !0;
          }
          function mt() {
            bt(), P.style("pointer-events", "all").selectAll(".resize").style("display", g.empty() ? "none" : null), e.select("body").style("cursor", null), xt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), V(), C({
              type: "brushend"
            });
          }
        }
        return g.x = function(S) {
          return arguments.length ? (n = S, m = Aa[!n << 1 | !i], g) : n;
        }, g.y = function(S) {
          return arguments.length ? (i = S, m = Aa[!n << 1 | !i], g) : i;
        }, g.clamp = function(S) {
          return arguments.length ? (n && i ? (f = !!S[0], h = !!S[1]) : n ? f = !!S : i && (h = !!S), g) : n && i ? [f, h] : n ? f : i ? h : null;
        }, g.extent = function(S) {
          var k, C, P, T, R;
          return arguments.length ? (n && (k = S[0], C = S[1], i && (k = k[0], C = C[0]), l = [k, C], n.invert && (k = n(k), C = n(C)), C < k && (R = k, k = C, C = R), (k != o[0] || C != o[1]) && (o = [k, C])), i && (P = S[0], T = S[1], n && (P = P[1], T = T[1]), d = [P, T], i.invert && (P = i(P), T = i(T)), T < P && (R = P, P = T, T = R), (P != a[0] || T != a[1]) && (a = [P, T])), g) : (n && (l ? (k = l[0], C = l[1]) : (k = o[0], C = o[1], n.invert && (k = n.invert(k), C = n.invert(C)), C < k && (R = k, k = C, C = R))), i && (d ? (P = d[0], T = d[1]) : (P = a[0], T = a[1], i.invert && (P = i.invert(P), T = i.invert(T)), T < P && (R = P, P = T, T = R))), n && i ? [[k, P], [C, T]] : n ? [k, C] : i && [P, T]);
        }, g.clear = function() {
          return g.empty() || (o = [0, 0], a = [0, 0], l = d = null), g;
        }, g.empty = function() {
          return !!n && o[0] == o[1] || !!i && a[0] == a[1];
        }, e.rebind(g, t, "on");
      };
      var Mg = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, Aa = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Ta = Ot.format = Zl.timeFormat, Hc = Ta.utc, Vc = Hc("%Y-%m-%dT%H:%M:%S.%LZ");
      Ta.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? Ra : Vc;
      function Ra(t) {
        return t.toISOString();
      }
      Ra.parse = function(t) {
        var n = new Date(t);
        return isNaN(n) ? null : n;
      }, Ra.toString = Vc.toString, Ot.second = Cr(function(t) {
        return new Qe(Math.floor(t / 1e3) * 1e3);
      }, function(t, n) {
        t.setTime(t.getTime() + Math.floor(n) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Ot.seconds = Ot.second.range, Ot.seconds.utc = Ot.second.utc.range, Ot.minute = Cr(function(t) {
        return new Qe(Math.floor(t / 6e4) * 6e4);
      }, function(t, n) {
        t.setTime(t.getTime() + Math.floor(n) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Ot.minutes = Ot.minute.range, Ot.minutes.utc = Ot.minute.utc.range, Ot.hour = Cr(function(t) {
        var n = t.getTimezoneOffset() / 60;
        return new Qe((Math.floor(t / 36e5 - n) + n) * 36e5);
      }, function(t, n) {
        t.setTime(t.getTime() + Math.floor(n) * 36e5);
      }, function(t) {
        return t.getHours();
      }), Ot.hours = Ot.hour.range, Ot.hours.utc = Ot.hour.utc.range, Ot.month = Cr(function(t) {
        return t = Ot.day(t), t.setDate(1), t;
      }, function(t, n) {
        t.setMonth(t.getMonth() + n);
      }, function(t) {
        return t.getMonth();
      }), Ot.months = Ot.month.range, Ot.months.utc = Ot.month.utc.range;
      function Oa(t, n, i) {
        function o(l) {
          return t(l);
        }
        o.invert = function(l) {
          return Ir(t.invert(l));
        }, o.domain = function(l) {
          return arguments.length ? (t.domain(l), o) : t.domain().map(Ir);
        };
        function a(l, d) {
          var f = l[1] - l[0], h = f / d, m = e.bisect(Xo, h);
          return m == Xo.length ? [n.year, fi(l.map(function(g) {
            return g / 31536e6;
          }), d)[2]] : m ? n[h / Xo[m - 1] < Xo[m] / h ? m - 1 : m] : [Tg, fi(l, d)[2]];
        }
        return o.nice = function(l, d) {
          var f = o.domain(), h = ci(f), m = l == null ? a(h, 10) : typeof l == "number" && a(h, l);
          m && (l = m[0], d = m[1]);
          function g(y) {
            return !isNaN(y) && !l.range(y, Ir(+y + 1), d).length;
          }
          return o.domain($o(f, d > 1 ? {
            floor: function(y) {
              for (; g(y = l.floor(y)); ) y = Ir(y - 1);
              return y;
            },
            ceil: function(y) {
              for (; g(y = l.ceil(y)); ) y = Ir(+y + 1);
              return y;
            }
          } : l));
        }, o.ticks = function(l, d) {
          var f = ci(o.domain()), h = l == null ? a(f, 10) : typeof l == "number" ? a(f, l) : !l.range && [{
            range: l
          }, d];
          return h && (l = h[0], d = h[1]), l.range(f[0], Ir(+f[1] + 1), d < 1 ? 1 : d);
        }, o.tickFormat = function() {
          return i;
        }, o.copy = function() {
          return Oa(t.copy(), n, i);
        }, ba(o, t);
      }
      function Ir(t) {
        return new Date(t);
      }
      var Xo = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Na = [[Ot.second, 1], [Ot.second, 5], [Ot.second, 15], [Ot.second, 30], [Ot.minute, 1], [Ot.minute, 5], [Ot.minute, 15], [Ot.minute, 30], [Ot.hour, 1], [Ot.hour, 3], [Ot.hour, 6], [Ot.hour, 12], [Ot.day, 1], [Ot.day, 2], [Ot.week, 1], [Ot.month, 1], [Ot.month, 3], [Ot.year, 1]], Ag = Ta.multi([[".%L", function(t) {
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
      }], ["%Y", xi]]), Tg = {
        range: function(t, n, i) {
          return e.range(Math.ceil(t / i) * i, +n, i).map(Ir);
        },
        floor: It,
        ceil: It
      };
      Na.year = Ot.year, Ot.scale = function() {
        return Oa(e.scale.linear(), Na, Ag);
      };
      var Wc = Na.map(function(t) {
        return [t[0].utc, t[1]];
      }), Rg = Hc.multi([[".%L", function(t) {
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
      }], ["%Y", xi]]);
      Wc.year = Ot.year.utc, Ot.scale.utc = function() {
        return Oa(e.scale.linear(), Wc, Rg);
      }, e.text = zs(function(t) {
        return t.responseText;
      }), e.json = function(t, n) {
        return oo(t, "application/json", Og, n);
      };
      function Og(t) {
        return JSON.parse(t.responseText);
      }
      e.html = function(t, n) {
        return oo(t, "text/html", Ng, n);
      };
      function Ng(t) {
        var n = c.createRange();
        return n.selectNode(c.body), n.createContextualFragment(t.responseText);
      }
      e.xml = zs(function(t) {
        return t.responseXML;
      }), r.exports ? r.exports = e : this.d3 = e;
    }).call(globalThis);
  })(Ga)), Ga.exports;
}
var ow = iw();
const Ye = /* @__PURE__ */ rw(ow), sw = { class: "row mb-3" }, aw = { class: "col" }, lw = {
  __name: "ForecastGraph",
  setup(r) {
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn(), u = je(null), c = Oe(() => {
      const B = s.buckets;
      return s.bucketChanges, B;
    }), p = s.tableRows, b = c0(Ye);
    let _ = null;
    const v = () => {
      clearTimeout(_), _ = setTimeout(() => {
        it();
      }, 100);
    }, E = () => {
      if (!c.value || c.value.length === 0) return null;
      let B;
      if (p.includes("orderstotal3ago") || p.includes("ordersadjustment3ago") || p.includes("ordersadjustmentvalue3ago") || p.includes("ordersadjustmentvalue3ago"))
        return c.value[0].bucket;
      if (p.includes("orderstotal2ago") || p.includes("ordersadjustment2ago") || p.includes("ordersadjustmentvalue2ago") || p.includes("ordersadjustmentvalue2ago"))
        B = 2;
      else if (p.includes("orderstotal1ago") || p.includes("ordersadjustment1ago") || p.includes("ordersadjustmentvalue1ago") || p.includes("ordersadjustmentvalue1ago"))
        B = 1;
      else
        return window.currentbucket || c.value[0].bucket;
      let nt = null;
      for (const G of c.value)
        if (G.bucket === (window.currentbucket || c.value[0].bucket)) {
          nt = G;
          break;
        }
      if (!nt) return c.value[0].bucket;
      const N = new Date(nt.startdate), I = new Date(nt.enddate), tt = new Date(
        -365 * 24 * 3600 * 1e3 * B + Math.round(
          N.getTime() + (I.getTime() - N.getTime()) / 2
        )
      );
      for (const G of c.value) {
        const ot = new Date(G.startdate.substring(0, 10)), rt = new Date(G.enddate.substring(0, 10));
        if (tt >= ot && tt < rt)
          return G.bucket;
      }
      return c.value[0].bucket;
    }, M = (B) => window.grid && window.grid.formatNumber ? window.grid.formatNumber(B) : (B == null ? void 0 : B.toLocaleString()) || "", O = (B, nt) => {
      b.showTooltip(B, nt || Ye.event);
    }, A = (B) => {
      b.hideTooltip(B || Ye.event);
    }, J = (B) => {
      b.moveTooltip(B || Ye.event);
    }, it = () => {
      if (!c.value || !u.value || c.value.length === 0)
        return;
      const B = {
        top: 0,
        right: 130,
        bottom: 30,
        left: 50
      }, nt = u.value.clientWidth, N = u.value.clientHeight || 400, I = nt - B.left - B.right, tt = N - B.top - B.bottom;
      if (I <= 0 || tt <= 0) return;
      const G = E(), ot = [];
      let rt = 0, $ = 0, Q = !1;
      const dt = [];
      if (c.value.forEach((Wt, ae) => {
        !Q && Wt.bucket === G && ($ -= parseInt(ae), Q = !0), Q && (ot.push(Wt.bucket), rt = Math.max(Wt.bucket.length, rt), dt.push(Wt), window.currentbucket == Wt.bucket && ($ += parseInt(ae)));
      }), dt.length === 0) return;
      const ut = Ye.scale.ordinal().domain(ot).rangeRoundBands([0, I], 0), Lt = ut.rangeBand(), at = Ye.scale.linear().rangeRound([tt, 0]);
      Ye.select(u.value).selectAll("*").remove();
      const At = Ye.select(u.value).append("svg").attr("class", "graphcell").attr("width", I + B.left + B.right).attr("height", tt + B.top + B.bottom).append("g").attr("transform", `translate(${B.left},${B.top})`);
      let Mt = 0, Pt = 0;
      dt.forEach((Wt) => {
        const ae = Wt.orderstotal || 0, Kt = Wt.ordersadjustment || 0, Jt = Wt.forecasttotal || 0;
        ae + Kt > Mt && (Mt = ae + Kt), Jt > Mt && (Mt = Jt), ae < Pt && (Pt = ae), Jt < Pt && (Pt = Jt);
      }), at.domain([Pt, Mt]);
      const It = at(0);
      At.selectAll("g").data(dt).enter().append("g").attr("transform", (Wt) => `translate(${ut(Wt.bucket)},0)`).each(function(Wt, ae) {
        const Kt = Ye.select(this), Jt = Wt.ordersopen || 0;
        if (Jt > 0) {
          const Vt = at(Jt);
          Kt.append("rect").attr("width", Lt).attr("height", It - Vt).attr("x", Lt / 2).attr("y", Vt).style("fill", "var(--frepple-color-orders-open, #2B95EC)");
        }
        Kt.append("rect").attr("height", tt).attr("width", Lt).attr("fill-opacity", 0).on("mouseenter", function(Vt) {
          const Ge = ae >= $ ? `<div style="text-align:center"><strong>${Vt.bucket}</strong></div>
               <table style="margin: 5px;">
                 <tr><td>${e("total orders")}</td><td style="text-align:right">${M(Vt.orderstotal || 0)}</td></tr>
                 <tr><td>${e("open orders")}</td><td style="text-align:right">${M(Vt.ordersopen || 0)}</td></tr>
                 <tr><td>${e("orders adjustment")}</td><td style="text-align:right">${Vt.ordersadjustment === null || Vt.ordersadjustment === void 0 ? "" : M(Vt.ordersadjustment)}</td></tr>
                 <tr><td>${e("forecast baseline")}</td><td style="text-align:right">${M(Vt.forecastbaseline || 0)}</td></tr>
                 <tr><td>${e("forecast override")}</td><td style="text-align:right">${!Object.prototype.hasOwnProperty.call(Vt, "forecastoverride") || Vt.forecastoverride === null || Vt.forecastoverride === void 0 ? "" : M(Vt.forecastoverride)}</td></tr>
                 <tr><td>${e("forecast total")}</td><td style="text-align:right">${M(Vt.forecasttotal || 0)}</td></tr>
                 <tr><td>${e("forecast net")}</td><td style="text-align:right">${M(Vt.forecastnet || 0)}</td></tr>
                 <tr><td>${e("forecast consumed")}</td><td style="text-align:right">${M(Vt.forecastconsumed || 0)}</td></tr>
               </table>` : `<div style="text-align:center"><strong>${Vt.bucket}</strong></div>
               <table style="margin: 5px;">
                 <tr><td>${e("total orders")}</td><td style="text-align:right">${M(Vt.orderstotal || 0)}</td></tr>
                 <tr><td>${e("open orders")}</td><td style="text-align:right">${M(Vt.ordersopen || 0)}</td></tr>
                 <tr><td>${e("orders adjustment")}</td><td style="text-align:right">${Vt.ordersadjustment === null || Vt.ordersadjustment === void 0 ? "" : M(Vt.ordersadjustment)}</td></tr>
                 <tr><td>${e("past forecast")}</td><td style="text-align:right">${M(Vt.forecasttotal || 0)}</td></tr>
               </table>`;
          O(Ge, Ye.event);
        }).on("mouseleave", function() {
          A(Ye.event);
        }).on("mousemove", function() {
          J(Ye.event);
        });
      });
      let Qt = Ye.svg.line().x((Wt) => ut(Wt.bucket) + Lt / 2).y((Wt) => at(Math.max(0, (Wt.orderstotal || 0) + (Wt.ordersadjustment || 0))));
      At.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-orders-total, #8BBA00)").attr("d", Qt(dt)), Qt = Ye.svg.line().x((Wt) => ut(Wt.bucket) + Lt / 2).y((Wt, ae) => at(ae >= $ && Wt.forecasttotal || 0)), At.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-forecast, #FF0000)").attr("d", Qt(dt)), Qt = Ye.svg.line().x((Wt) => ut(Wt.bucket) + Lt / 2).y((Wt, ae) => at(ae < $ && Wt.forecasttotal || 0)), At.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-forecast-past, #FF7B00)").attr("d", Qt(dt));
      const ve = Ye.svg.axis().scale(at).orient("left").tickFormat(Ye.format("s"));
      At.append("g").attr("class", "y axis").call(ve);
      const Se = Math.ceil(
        dt.length / I * rt * 10
      ), Ht = [];
      dt.forEach((Wt, ae) => {
        ae % Se === 0 && Ht.push(Wt.bucket);
      });
      const re = Ye.svg.axis().scale(ut).tickValues(Ht).orient("bottom");
      At.append("g").attr("class", "x axis").attr("transform", `translate(0,${tt})`).call(re);
      const Xt = At.append("g"), be = [
        [e("open orders"), "var(--frepple-color-orders-open, #2B95EC)", 1],
        [e("total orders"), "var(--frepple-color-orders-total, #8BBA00)", 0],
        [e("forecast total"), "var(--frepple-color-forecast, #FF0000)", 5],
        [e("past forecast"), "var(--frepple-color-forecast-past, #FF7B00)", 6]
      ];
      let jt = 0;
      be.forEach((Wt) => {
        Xt.append("rect").attr("x", I + 82).attr("width", 18).attr("height", 18).style("fill", Wt[1]).attr("transform", `translate(0,${jt * 20 + 10})`), Xt.append("text").attr("x", I + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Wt[0]).attr("transform", `translate(0,${jt * 20 + 10})`), jt += 1;
      });
    };
    return jr(
      c,
      () => {
        fs(() => {
          it();
        });
      },
      { deep: !0 }
    ), Ki(() => {
      window.addEventListener("resize", v), fs(() => {
        it();
      });
    }), pd(() => {
      window.removeEventListener("resize", v), _ && clearTimeout(_);
    }), (B, nt) => (gt(), wt("div", sw, [
      z("div", aw, [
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
}, uw = { class: "row mb-3" }, cw = { class: "col" }, fw = {
  class: "card",
  id: "forecastgrid",
  style: { "background-color": "transparent" }
}, dw = { class: "forecast-grid-container" }, hw = {
  class: "pull-left",
  style: { "border-top-left-radius": "6px", "border-bottom-left-radius": "6px" }
}, pw = {
  class: "table-sm table-hover",
  id: "forecasttabletags"
}, mw = {
  key: 0,
  style: { "white-space": "nowrap", "text-transform": "capitalize" }
}, gw = {
  key: 1,
  style: { "white-space": "nowrap", "text-transform": "capitalize" }
}, bw = {
  id: "forecasttable",
  name: "forecasttable",
  class: "scrollbar",
  style: { "overflow-x": "scroll", "border-top-right-radius": "6px", "border-bottom-right-radius": "6px" }
}, _w = {
  class: "table-sm table-hover",
  id: "fforecasttable"
}, yw = {
  class: "thead-default",
  id: "fforecasttablehead"
}, vw = { id: "row0" }, ww = { id: "forecasttablebody" }, Ew = ["data-index", "data-measure", "value", "tabindex", "onInput", "onFocus"], Sw = {
  key: 1,
  class: "text-center text-nowrap"
}, kw = {
  key: 0,
  class: "red"
}, xw = { key: 1 }, Cw = ["href"], Mw = {
  key: 3,
  class: "fa fa-warning text-danger"
}, Aw = {
  __name: "ForecastTable",
  setup(r) {
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn(), u = window.grid.formatNumber, c = Oe(() => s.buckets), p = s.measures, b = e("Demand outlier"), _ = Oe(() => {
      if (!c.value) return [];
      const $ = s.getBucketIndexFromName(s.currentBucketName) || 0;
      return c.value.slice($);
    }), v = Oe(() => c.value ? (s.setPreselectedBucketIndexes(), s.preselectedBucketIndexes) : []), E = ($) => $ ? new Date($).toLocaleDateString() : "", M = ($, Q) => {
      const dt = p[Q];
      if (!dt) return;
      const ut = s.getBucketIndexFromName($.bucket);
      let Lt, at, At;
      if (dt.name.endsWith("1ago")) {
        const Mt = s.getBucket(ut, 1);
        if (Mt >= 0 && c.value[Mt]) {
          const Pt = s.getBaseMeasureName(dt.name);
          Lt = c.value[Mt][Pt], at = Mt, At = c.value[Mt].outlier;
        }
      } else if (dt.name.endsWith("2ago")) {
        const Mt = s.getBucket(ut, 2);
        if (Mt >= 0 && c.value[Mt]) {
          const Pt = s.getBaseMeasureName(dt.name);
          Lt = c.value[Mt][Pt], at = Mt, At = c.value[Mt].outlier;
        }
      } else if (dt.name.endsWith("3ago")) {
        const Mt = s.getBucket(ut, 3);
        if (Mt >= 0 && c.value[Mt]) {
          const Pt = s.getBaseMeasureName(dt.name);
          Lt = c.value[Mt][Pt], at = Mt, At = c.value[Mt].outlier;
        }
      } else
        Lt = $[Q], at = ut, At = $.outlier;
      return { value: Lt, idx: at, outlier: At };
    }, O = ($, Q) => {
      const dt = s.getBucketIndexFromName($);
      s.setEditFormValues(
        "startDate",
        c.value[dt].startdate.split(" ")[0]
      ), s.setEditFormValues(
        "endDate",
        c.value[dt].enddate.split(" ")[0]
      ), s.setEditFormValues("selectedMeasure", p[Q]), s.setEditFormValues("mode", "set"), s.setEditFormValues("setTo", c.value[dt][Q]), s.setPreselectedBucketIndexes();
    }, A = ($, Q) => {
      if (N($.bucket, Q))
        return s.bucketChanges[s.getBucketIndexFromName($.bucket)][Q];
      const dt = M(
        $,
        Q,
        _.value.indexOf($)
      );
      return (dt == null ? void 0 : dt.value) ?? null;
    }, J = ($, Q) => $ == null ? "" : Q.formatter === "currency" ? `${s.currency[0] || ""}${u($, 0)}${s.currency[1] || ""}` : u($), it = ($) => $.includes("backlog"), B = ($, Q) => M(
      $,
      Q,
      _.value.indexOf($)
    ).outlier === 1, nt = ($, Q) => s.editForm.selectedMeasure ? v.value.indexOf(s.getBucketIndexFromName($)) > -1 && Q === s.editForm.selectedMeasure.name : !1, N = ($, Q) => {
      if (!s.editForm.selectedMeasure) return !1;
      const dt = s.getBucketIndexFromName($).toString();
      return Object.keys(s.bucketChanges).includes(dt) && s.bucketChanges[dt][Q] !== void 0;
    }, I = ($, Q) => {
      var Lt;
      const dt = A(Q, $);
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
      ].includes((Lt = p[$]) == null ? void 0 : Lt.name);
    }, tt = ($, Q) => {
      if (!c.value) return "#";
      const dt = encodeURIComponent(s.item.Name || "All items"), ut = encodeURIComponent(s.location.Name || "All locations"), Lt = encodeURIComponent(
        s.customer.Name || "Generic customer"
      );
      let at = Q.startdate.split("-"), At = Q.enddate.split("-");
      return $.endsWith("1ago") ? (at[0] = parseInt(at[0]) - 1, At[0] = parseInt(At[0]) - 1) : $.endsWith("2ago") ? (at[0] = parseInt(at[0]) - 2, At[0] = parseInt(At[0]) - 2) : $.endsWith("3ago") && (at[0] = parseInt(at[0]) - 3, At[0] = parseInt(At[0]) - 3), at = at.join("-"), At = At.join("-"), `${window.url_prefix || ""}/forecast/demand/?noautofilter&item__name__ico=${dt}&location__name__ico=${ut}&customer__name__ico=${Lt}&due__gte=${at}&due__lt=${At}`;
    }, G = El(($, Q, dt) => {
      s.setEditFormValues("mode", "set"), s.setEditFormValues("setTo", dt), s.applyForecastChanges();
    }, 300), ot = ($, Q, dt) => {
      const ut = dt.target.value;
      G($, Q, ut);
    };
    jr(
      () => JSON.stringify(s.bucketChanges),
      () => {
        fs(() => {
          document.querySelectorAll("input.ng-dirty").forEach((Q) => {
            const dt = Q.getAttribute("data-index"), ut = Q.getAttribute("data-measure");
            dt && ut && s.bucketChanges[s.getBucketIndexFromName(
              _.value[dt].bucket
            )] && (Q.value = s.bucketChanges[s.getBucketIndexFromName(
              _.value[dt].bucket
            )][ut] || Q.value);
          });
        });
      }
    );
    const rt = ($) => {
      var dt;
      const Q = (dt = $.target.closest("a")) == null ? void 0 : dt.getAttribute("href");
      Q && (window.location.href = Q);
    };
    return ($, Q) => {
      const dt = Xi("tooltip");
      return gt(), wt("div", uw, [
        z("div", cw, [
          z("div", fw, [
            z("div", dw, [
              z("div", hw, [
                z("table", pw, [
                  Q[1] || (Q[1] = z("thead", { class: "thead-default" }, [
                    z("tr", null, [
                      z("th", { style: { "background-color": "var(--bs-card-cap-bg)", "border-top-left-radius": "6px" } }, "   ")
                    ])
                  ], -1)),
                  z("tbody", null, [
                    (gt(!0), wt(Le, null, vn(U(s).tableRows, (ut) => (gt(), wt("tr", { key: ut }, [
                      U(p)[ut].mode_future !== "edit" ? (gt(), wt("td", mw, vt(U(p)[ut].label || ut), 1)) : (gt(), wt("td", gw, [
                        Ae(vt(U(p)[ut].label || ut) + " ", 1),
                        Q[0] || (Q[0] = z("input", {
                          style: { width: "0" },
                          class: "invisible"
                        }, null, -1))
                      ]))
                    ]))), 128))
                  ])
                ])
              ]),
              z("form", bw, [
                z("table", _w, [
                  z("thead", yw, [
                    z("tr", vw, [
                      (gt(!0), wt(Le, null, vn(_.value, (ut, Lt) => xn((gt(), wt("th", {
                        key: Lt,
                        class: "text-center text-nowrap",
                        style: { "background-color": "var(--bs-card-cap-bg)" }
                      }, [
                        Ae(vt(ut.bucket), 1)
                      ])), [
                        [
                          dt,
                          `${E(ut.startdate)} - ${E(ut.enddate)}`
                        ]
                      ])), 128))
                    ])
                  ]),
                  z("tbody", ww, [
                    (gt(!0), wt(Le, null, vn(U(s).tableRows, (ut, Lt) => (gt(), wt("tr", { key: Lt }, [
                      (gt(!0), wt(Le, null, vn(_.value, (at, At) => (gt(), wt("td", { key: At }, [
                        M(at, ut) !== void 0 ? (gt(), wt(Le, { key: 0 }, [
                          U(p)[ut].mode_future === "edit" ? (gt(), wt(Le, { key: 0 }, [
                            z("input", {
                              class: tn([{
                                "edit-cell": nt(at.bucket, ut),
                                "ng-dirty": N(at.bucket, ut)
                              }, "smallpadding"]),
                              "data-index": At,
                              "data-measure": U(s).getBaseMeasureName(ut),
                              type: "number",
                              value: A(at, ut),
                              tabindex: Lt,
                              onInput: (Mt) => ot(at, ut, Mt),
                              onFocus: (Mt) => O(at.bucket, ut)
                            }, null, 42, Ew),
                            Q[2] || (Q[2] = z("br", null, null, -1))
                          ], 64)) : (gt(), wt("div", Sw, [
                            it(ut) && A(at, ut) > 0 ? (gt(), wt("span", kw, vt(J(
                              A(at, ut),
                              U(p)[ut]
                            )), 1)) : (gt(), wt("span", xw, vt(J(
                              A(at, ut),
                              U(p)[ut]
                            )), 1)),
                            I(ut, at) ? (gt(), wt("a", {
                              key: 2,
                              href: tt(ut, at),
                              onClick: vl(rt, ["prevent", "stop"])
                            }, [...Q[3] || (Q[3] = [
                              z("span", { class: "ps-1 fa fa-caret-right" }, null, -1)
                            ])], 8, Cw)) : Gt("", !0),
                            B(at, ut) ? xn((gt(), wt("span", Mw, null, 512)), [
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
}, Tw = {
  class: "row mb-3",
  "data-ng-show": "showtab=='forecast'"
}, Rw = { class: "col-12 col-lg-auto mb-3" }, Ow = { class: "col-12 col-lg-auto mb-3" }, Nw = {
  __name: "ForecastTab",
  setup(r) {
    return (e, s) => (gt(), wt("div", null, [
      tr(lw),
      tr(Aw),
      z("div", Tw, [
        z("div", Rw, [
          tr(P3)
        ]),
        z("div", Ow, [
          tr(nw)
        ])
      ])
    ]));
  }
}, Lw = {
  id: "commentsdata",
  class: "clear"
}, Pw = { class: "row" }, Iw = { class: "col" }, Dw = { style: { clear: "both" } }, Fw = ["value"], $w = ["value"], zw = ["value"], Uw = ["value"], Bw = ["placeholder"], jw = { key: 0 }, qw = ["id"], Hw = { class: "text-capitalize" }, Vw = { class: "float_right" }, Ww = {
  __name: "CommentsTab",
  setup(r) {
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn();
    function u() {
      return s.comments;
    }
    function c(_) {
      s.setCommentType(_);
    }
    const p = El(() => {
      s.updateCommentContent(s.newComment);
    }, 300), b = (_) => {
      const v = _.split(" ");
      return v[0] = (v[0] === "itemlocation" ? e("item-location") : e(v[0])) + ":", v.join(" ");
    };
    return (_, v) => (gt(), wt("div", Lw, [
      z("div", Pw, [
        z("div", Iw, [
          z("div", Dw, [
            z("input", {
              type: "submit",
              role: "button",
              id: "commentitem",
              value: U(e)("new item comment"),
              onClick: v[0] || (v[0] = (E) => c("item")),
              "aria-disabled": "false",
              class: tn([U(s).commentType === "item" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, Fw),
            z("input", {
              type: "submit",
              role: "button",
              id: "commentitemlocation",
              value: U(e)("new item-location comment"),
              onClick: v[1] || (v[1] = (E) => c("itemlocation")),
              "aria-disabled": "false",
              class: tn([
                U(s).commentType === "itemlocation" ? "active" : "inactive",
                "btn btn-primary text-capitalize me-1"
              ])
            }, null, 10, $w),
            z("input", {
              type: "submit",
              role: "button",
              id: "commentlocation",
              value: U(e)("new location comment"),
              onClick: v[2] || (v[2] = (E) => c("location")),
              "aria-disabled": "false",
              class: tn([U(s).commentType === "location" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, zw),
            z("input", {
              type: "submit",
              role: "button",
              id: "commentcustomer",
              value: U(e)("new customer comment"),
              onClick: v[3] || (v[3] = (E) => c("customer")),
              "aria-disabled": "false",
              class: tn([U(s).commentType === "customer" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, Uw),
            xn(z("textarea", {
              class: "form-control mt-2 mb-2",
              style: { resize: "vertical", width: "100%" },
              id: "newcomment",
              rows: "5",
              "onUpdate:modelValue": v[4] || (v[4] = (E) => U(s).newComment = E),
              onInput: v[5] || (v[5] = (...E) => U(p) && U(p)(...E)),
              placeholder: U(e)("Enter your comment here...")
            }, "          ", 40, Bw), [
              [md, U(s).commentType],
              [Bg, U(s).newComment]
            ]),
            v[7] || (v[7] = z("br", null, null, -1)),
            u().length > 0 ? (gt(), wt("div", jw, [
              (gt(!0), wt(Le, null, vn(u(), (E, M) => (gt(), wt("div", {
                id: "pastcomments" + M,
                key: M
              }, [
                v[6] || (v[6] = z("hr", null, null, -1)),
                z("h3", Hw, vt(E.user) + " - " + vt(b(E.type)), 1),
                z("span", Vw, vt(U(l0)(E.lastmodified)) + " " + vt(U(u0)(E.lastmodified)), 1),
                z("pre", null, vt(E.comment), 1)
              ], 8, qw))), 128))
            ])) : Gt("", !0)
          ])
        ])
      ])
    ]));
  }
}, Yw = { class: "row align-items-center" }, Kw = { class: "col-auto" }, Xw = { class: "form-inline" }, Gw = ["disabled"], Jw = ["disabled"], Qw = { class: "col" }, Zw = { key: 0 }, t2 = { key: 1 }, e2 = ["href"], n2 = { key: 2 }, r2 = ["href"], i2 = { key: 3 }, o2 = ["href"], s2 = {
  id: "tabs",
  class: "col-auto form-inline"
}, a2 = { class: "nav nav-tabs" }, l2 = { class: "tab-content mt-3 mb-3" }, u2 = {
  __name: "ForcastDetails",
  setup(r) {
    const { t: e } = Mn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn(), u = Oe(() => window.database);
    function c() {
      s.hasChanges && s.saveForecastChanges();
    }
    function p() {
      s.hasChanges && s.undo();
    }
    return (b, _) => {
      const v = Xi("tooltip");
      return gt(), wt("div", null, [
        z("div", Yw, [
          z("div", Kw, [
            z("div", Xw, [
              xn((gt(), wt("button", {
                id: "save",
                class: tn(["btn btn-primary me-1 text-capitalize", U(s).hasChanges ? "btn-danger" : ""]),
                onClick: _[0] || (_[0] = (E) => c()),
                disabled: !U(s).hasChanges
              }, [
                Ae(vt(U(e)("save")), 1)
              ], 10, Gw)), [
                [v, U(e)("Save changes")]
              ]),
              xn((gt(), wt("button", {
                id: "undo",
                class: tn(["btn btn-primary text-capitalize", U(s).hasChanges ? "btn-danger" : ""]),
                onClick: _[1] || (_[1] = (E) => p()),
                disabled: !U(s).hasChanges
              }, [
                Ae(vt(U(e)("Undo")), 1)
              ], 10, Jw)), [
                [v, U(e)("Undo changes")]
              ])
            ])
          ]),
          z("div", Qw, [
            (gt(!0), wt(Le, null, vn(U(s).currentSequence, (E, M) => (gt(), wt("h1", {
              class: "d-inline",
              key: E
            }, [
              M > 0 ? (gt(), wt("span", Zw, " - ")) : Gt("", !0),
              E === "I" ? (gt(), wt("span", t2, [
                Ae(vt(U(s).item.Name) + vt(U(s).item.Description ? " (" + U(s).item.Description + ")" : "") + " ", 1),
                z("a", {
                  href: "/" + u.value + "/detail/input/item/" + U(s).item.Name + "/",
                  "onclick.stop": ""
                }, [..._[5] || (_[5] = [
                  z("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, e2)
              ])) : Gt("", !0),
              E === "L" ? (gt(), wt("span", n2, [
                Ae(vt(U(s).location.Name) + vt(U(s).location.Description ? " (" + U(s).location.Description + ")" : "") + " ", 1),
                z("a", {
                  href: "/" + u.value + "/detail/input/location/" + U(s).location.Name + "/",
                  "onclick.stop": ""
                }, [..._[6] || (_[6] = [
                  z("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, r2)
              ])) : Gt("", !0),
              E === "C" ? (gt(), wt("span", i2, [
                Ae(vt(U(s).customer.Name) + vt(U(s).customer.Description ? " (" + U(s).customer.Description + ")" : "") + " ", 1),
                z("a", {
                  href: "/" + u.value + "/detail/input/customer/" + U(s).customer.Name + "/",
                  "onclick.stop": ""
                }, [..._[7] || (_[7] = [
                  z("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, o2)
              ])) : Gt("", !0)
            ]))), 128))
          ]),
          z("div", s2, [
            z("ul", a2, [
              z("li", {
                class: "nav-item",
                id: "attributestab",
                role: "presentation",
                onClick: _[2] || (_[2] = (E) => U(s).setShowTab("attributes"))
              }, [
                z("a", {
                  class: tn([[
                    "text-capitalize",
                    { "nav-link": !0, active: U(s).showTab === "attributes" }
                  ], "text-capitalize nav-link"])
                }, [
                  z("span", null, vt(U(e)("attributes")), 1)
                ], 2)
              ]),
              z("li", {
                class: "nav-item",
                id: "forecasttab",
                role: "presentation",
                onClick: _[3] || (_[3] = (E) => U(s).setShowTab("forecast"))
              }, [
                z("a", {
                  class: tn([[
                    "text-capitalize",
                    { "nav-link": !0, active: U(s).showTab === "forecast" }
                  ], "text-capitalize nav-link"])
                }, [
                  z("span", null, vt(U(e)("forecast")), 1)
                ], 2)
              ]),
              z("li", {
                class: "nav-item",
                id: "commentstab",
                role: "presentation",
                onClick: _[4] || (_[4] = (E) => U(s).setShowTab("comments"))
              }, [
                z("a", {
                  class: tn([[
                    "text-capitalize",
                    { "nav-link": !0, active: U(s).showTab === "comments" }
                  ], "text-capitalize nav-link"])
                }, [
                  z("span", null, vt(U(e)("comments")), 1)
                ], 2)
              ])
            ])
          ])
        ]),
        z("div", l2, [
          U(s).showTab === "attributes" ? (gt(), Dn(o3, { key: 0 })) : Gt("", !0),
          U(s).showTab === "forecast" ? (gt(), Dn(Nw, { key: 1 })) : Gt("", !0),
          U(s).showTab === "comments" ? (gt(), Dn(Ww, { key: 2 })) : Gt("", !0)
        ])
      ]);
    };
  }
}, c2 = { class: "modal-dialog modal-dialog-centered" }, f2 = { class: "modal-content" }, d2 = { class: "modal-header bg-danger" }, h2 = { class: "modal-title" }, p2 = {
  class: "modal-body",
  style: { "max-height": "350px", overflow: "auto" }
}, m2 = {
  key: 0,
  class: "mb-3"
}, g2 = { class: "mb-0" }, b2 = {
  key: 1,
  class: "mt-3"
}, _2 = { class: "modal-footer" }, y2 = {
  key: 1,
  class: "modal-backdrop fade show"
}, v2 = {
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
    const s = r, u = e, c = Oe({
      get: () => s.modelValue,
      set: (_) => u("update:modelValue", _)
    }), p = () => {
      c.value = !1, u("close");
    }, b = (_) => {
      _.target === _.currentTarget && p();
    };
    return (_, v) => (gt(), wt("div", null, [
      c.value ? (gt(), wt("div", {
        key: 0,
        class: "modal fade show",
        style: { display: "block", "z-index": "10000" },
        tabindex: "-1",
        role: "dialog",
        onClick: b
      }, [
        z("div", c2, [
          z("div", f2, [
            z("div", d2, [
              z("h5", h2, vt(r.title), 1),
              z("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                onClick: p
              })
            ]),
            z("div", p2, [
              r.message ? (gt(), wt("div", m2, [
                z("p", g2, vt(r.message), 1)
              ])) : Gt("", !0),
              r.details ? (gt(), wt("div", b2, vt(r.details), 1)) : Gt("", !0),
              en(_.$slots, "content")
            ]),
            z("div", _2, [
              en(_.$slots, "actions", {}, () => [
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
      c.value ? (gt(), wt("div", y2)) : Gt("", !0)
    ]));
  }
}, w2 = { class: "row mb-3" }, E2 = { class: "row mb-3" }, S2 = {
  __name: "App",
  setup(r) {
    const { t: e } = Mn(), s = zn(), u = Oe({
      get: () => !!s.error && s.error.showError,
      set: (c) => {
        c || (s.error = {
          showError: !1,
          message: "",
          details: "",
          type: "error",
          title: ""
        });
      }
    });
    return (c, p) => {
      var b, _, v, E, M;
      return gt(), wt("main", null, [
        z("div", null, [
          z("div", w2, [
            tr(V1)
          ]),
          z("div", E2, [
            tr(u2)
          ]),
          tr(v2, {
            modelValue: u.value,
            "onUpdate:modelValue": p[0] || (p[0] = (O) => u.value = O),
            title: ((b = U(s).error) == null ? void 0 : b.title) || U(e)("Error"),
            message: ((_ = U(s).error) == null ? void 0 : _.message) || "",
            details: ((v = U(s).error) == null ? void 0 : v.details) || "",
            type: ((E = U(s).error) == null ? void 0 : E.type) || "error",
            "show-details": !!((M = U(s).error) != null && M.details)
          }, null, 8, ["modelValue", "title", "message", "details", "type", "show-details"])
        ])
      ]);
    };
  }
}, k2 = { show: 500, hide: 100 };
function Fh(r) {
  return typeof r == "string" ? { title: r } : { ...r || {} };
}
function $h(r, e) {
  return e.title ?? r.getAttribute("data-bs-title") ?? r.getAttribute("title") ?? "";
}
function zh(r, e) {
  if (r.hasAttribute("data-bs-delay"))
    try {
      return JSON.parse(r.getAttribute("data-bs-delay"));
    } catch {
    }
  return e.delay !== void 0 ? e.delay : { ...k2 };
}
function Uh(r, e) {
  const s = Fh(e);
  return JSON.stringify([
    $h(r, s),
    s.placement ?? r.getAttribute("data-bs-placement") ?? "top",
    s.trigger ?? "hover",
    zh(r, s),
    s.html ?? r.getAttribute("data-bs-html") ?? "false"
  ]);
}
function x2(r, e) {
  const s = Fh(e), u = $h(r, s);
  u && r.setAttribute("data-bs-title", u);
  const c = r.getAttribute("data-bs-html");
  return window.bootstrap.Tooltip.getOrCreateInstance(r, {
    container: "body",
    trigger: s.trigger ?? "hover",
    placement: s.placement ?? r.getAttribute("data-bs-placement") ?? "top",
    delay: zh(r, s),
    html: s.html ?? c === "true"
  });
}
function C2(r) {
  return r == null || r === !1 ? !1 : typeof r == "string" ? r !== "" : r.title !== null && r.title !== void 0 && r.title !== "";
}
function M2(r) {
  return Bh(r).some(
    (e) => e.classList.contains("show") || e.getAttribute("aria-expanded") === "true"
  );
}
function ld(r, e) {
  var u;
  const s = window.bootstrap.Tooltip.getInstance(r);
  if (s && s.dispose(), r.removeAttribute("data-bs-original-title"), !C2(e)) {
    r._vTooltipSig = null;
    return;
  }
  x2(r, e), M2(r) && ((u = window.bootstrap.Tooltip.getInstance(r)) == null || u.disable()), r._vTooltipSig = Uh(r, e);
}
function Bh(r) {
  var e;
  return (e = r.matches) != null && e.call(r, '[data-bs-toggle="dropdown"]') ? [r] : [...r.querySelectorAll('[data-bs-toggle="dropdown"]')];
}
function ud(r) {
  const e = Bh(r);
  if (!e.length)
    return null;
  const s = () => {
    const c = window.bootstrap.Tooltip.getInstance(r);
    c && (c.hide(), c.disable());
  }, u = () => {
    var c;
    (c = window.bootstrap.Tooltip.getInstance(r)) == null || c.enable();
  };
  return e.forEach((c) => {
    c.addEventListener("show.bs.dropdown", s), c.addEventListener("hide.bs.dropdown", u);
  }), () => {
    e.forEach((c) => {
      c.removeEventListener("show.bs.dropdown", s), c.removeEventListener("hide.bs.dropdown", u);
    });
  };
}
function Ja(r) {
  typeof r._vTooltipDropdownCleanup == "function" && (r._vTooltipDropdownCleanup(), r._vTooltipDropdownCleanup = null);
}
const A2 = {
  mounted(r, e) {
    window.bootstrap && (ld(r, e.value), Ja(r), r._vTooltipDropdownCleanup = ud(r));
  },
  updated(r, e) {
    window.bootstrap && (Uh(r, e.value) !== r._vTooltipSig && ld(r, e.value), Ja(r), r._vTooltipDropdownCleanup = ud(r));
  },
  unmounted(r) {
    if (Ja(r), !window.bootstrap) return;
    const e = window.bootstrap.Tooltip.getInstance(r);
    e && e.dispose(), r._vTooltipSig = null;
  }
}, T2 = { style: { "text-align": "center" } }, Qa = 150, R2 = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(r) {
    const e = je(null);
    function s() {
      return typeof window > "u" ? 345 : Math.max(Qa, Math.min(345, window.innerHeight - 340));
    }
    function u() {
      return typeof window > "u" ? 1 / 0 : Math.max(Qa, window.innerHeight - 150);
    }
    const c = je(s());
    let p = !1, b = 0, _ = 0;
    function v(A) {
      p = !0, b = A.clientY, _ = c.value;
      try {
        A.target.setPointerCapture(A.pointerId);
      } catch {
      }
      A.preventDefault();
    }
    function E(A) {
      if (!p) return;
      const J = _ + (A.clientY - b);
      c.value = Math.max(Qa, Math.min(u(), J));
    }
    function M() {
      p = !1;
    }
    function O() {
      c.value > u() && (c.value = u());
    }
    return Ki(() => {
      window.addEventListener("pointermove", E), window.addEventListener("pointerup", M), window.addEventListener("resize", O);
    }), yl(() => {
      window.removeEventListener("pointermove", E), window.removeEventListener("pointerup", M), window.removeEventListener("resize", O);
    }), (A, J) => (gt(), Dn(U(Vg), {
      meta: r.meta,
      origin: r.origin,
      search: r.search,
      "help-url": "user-interface/plan-analysis/supply-path-where-used.html"
    }, {
      "before-table": cn(() => [
        z("div", {
          ref_key: "graphHost",
          ref: e,
          "data-d3-path": "",
          id: "svggraph",
          style: Bi({
            clear: "both",
            height: c.value + "px",
            overflow: "hidden"
          })
        }, null, 4),
        z("div", T2, [
          z("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: v
          }, null, 32)
        ]),
        J[0] || (J[0] = z("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
};
function O2(r) {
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
function $l() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function N2(r, e, s) {
  const u = $l();
  let c = 0, p = 0;
  if (r && (c = r.clientWidth || 0, p = r.clientHeight || 0), (!c || !p) && u)
    try {
      !c && e && (c = u(e).width() || 0), !p && s && (p = u(s).height() || 0);
    } catch {
    }
  return { width: c, height: p };
}
function L2(r, e) {
  if (r && typeof r.querySelector == "function") {
    const u = r.querySelector(e);
    if (u && u.clientWidth) return u.clientWidth;
    if (r.clientWidth) return r.clientWidth;
  }
  const s = $l();
  if (s)
    try {
      const u = s(e).width();
      if (u) return u;
    } catch {
    }
  return 0;
}
function P2({ hostEl: r, singleEl: e, single: s }) {
  if (s) return e ? [e] : [];
  const u = $l(), c = r || (typeof document < "u" ? document : null);
  if (u && c)
    try {
      if (c === document) return u("#grid").find(".graph").toArray();
      const p = u(c).find(".graph").toArray();
      if (p.length) return p;
    } catch {
    }
  return c && typeof c.querySelectorAll == "function" ? Array.from(c.querySelectorAll(".graph")) : [];
}
function jh(r) {
  const e = r || (typeof document < "u" ? document : null);
  if (!(!e || typeof e.querySelectorAll != "function"))
    try {
      e.querySelectorAll("svg").forEach((s) => s.remove());
    } catch {
    }
}
const I2 = {
  key: 0,
  class: "text-center mt-5"
}, D2 = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, F2 = {
  __name: "PathReportView",
  setup(r) {
    function e({
      prefix: E = "",
      t: M = (A) => A,
      d3: O = null
    } = {}) {
      let A = [], J = [], it = {}, B = {}, nt = {}, N = {}, I = 0, tt = 0, G = 150, ot = null, rt = null, $ = null, Q = null, dt = null, ut = null, Lt = null, at = null, At = { translate: [0, 0], scale: 1 }, Mt = null, Pt = null, It = null, Qt = null, ve = !1;
      const Se = {}, Ht = {}, re = {};
      let Xt = null;
      function be() {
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
          const j = (st = Xt.querySelector) == null ? void 0 : st.call(Xt, "#svggraph,[data-d3-path]");
          return j || Xt;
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
        for (const j in Y) {
          const W = Array.isArray(Y[j]) ? Y[j][0] : Y[j];
          st += W + `<a href="${E}/detail/input/resource/` + window.admin_escape(String(W)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
        }
        return st;
      }
      function Jt(Y) {
        return Y.type === "resource" ? "resource" : Y.type === "buffer" ? "buffer" : "operation";
      }
      function Vt() {
        return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
      }
      function Ge(Y) {
        if (!Y || !Y.operation || typeof document > "u")
          return "";
        const st = document.createElement("div");
        return st.innerHTML = Y.operation, (st.textContent || "").trim();
      }
      function $e() {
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
      function we(Y) {
        const { jq: st, grid: j, ids: W } = $e();
        if (!st || !j) return;
        let Tt = null;
        for (const rn of W) {
          const de = Ge(j.jqGrid("getRowData", rn));
          if (de && Y.indexOf(de) >= 0) {
            const Ue = j.find("#" + st.escapeSelector(String(rn)));
            Ue.addClass("table-success"), Tt || (Tt = Ue);
          }
        }
        if (!Tt) return;
        const Ft = Tt.closest(".ui-jqgrid-bdiv");
        if (!Ft.length) return;
        const zt = Tt[0].offsetTop, ee = Ft.scrollTop(), Ee = Ft.height(), ze = Tt.outerHeight();
        (zt < ee || zt + ze > ee + Ee) && Ft.stop().animate({ scrollTop: zt - Ee / 2 + ze / 2 }, 200);
      }
      function ie(Y) {
        const st = Vt();
        st && (st.textContent = Y.tooltip ? Y.tooltip.join(`
`) : Y.name, st.style.display = "block"), we(Y.operationNames || [Y.name]);
      }
      function nn() {
        const Y = Vt(), st = typeof window < "u" ? window.jQuery : null, j = O.event;
        if (!Y || !st || !j) return;
        const W = st(Y).outerWidth(), Tt = st(Y).outerHeight();
        let Ft = j.clientX + 10, zt = j.clientY - 32;
        Ft + W > window.innerWidth && (Ft = j.clientX - W - 10), zt + Tt > window.innerHeight && (zt = j.clientY - Tt - 8), zt < 0 && (zt = j.clientY + 16), Y.style.left = Ft + "px", Y.style.top = zt + "px";
      }
      function Pe() {
        const Y = Vt();
        Y && (Y.style.display = "none"), $t();
      }
      function Ce(Y) {
        if (!ot || !Lt) return;
        const st = ot.attr("viewBox");
        if (!st) return;
        const [j, W, Tt, Ft] = st.split(/[\s,]+/).map(Number), zt = At.scale || 1, [ee, Ee] = At.translate || [0, 0], ze = Y.x * zt + ee, rn = Y.y * zt + Ee, de = 60;
        if (ze > j + de && ze < j + Tt - de && rn > W + de && rn < W + Ft - de)
          return;
        const Ue = j + Tt / 2 - Y.x * zt, on = W + Ft / 2 - Y.y * zt;
        Lt.translate([Ue, on]), At = { translate: [Ue, on], scale: zt };
        const Sr = "translate(" + Ue + "," + on + ") scale(" + zt + ")";
        for (const kr of [rt, at])
          kr && kr.transition().duration(300).attr("transform", Sr);
      }
      function Bt(Y, st) {
        $ && $.each(function(j) {
          if (!j || !(j.id === Y.id || j.operationNames && j.operationNames.indexOf(st) >= 0)) return;
          const Tt = O.select(this);
          this.style.setProperty(
            "--node-translate",
            Tt.attr("transform") || "translate(0,0)"
          ), Tt.classed("path-node-highlight", !0);
        });
      }
      function D() {
        $ && O.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
      }
      function F(Y) {
        const st = typeof window < "u" ? window.jQuery : null;
        if (!st) return;
        const j = st("#grid").jqGrid("getRowData", st(Y).attr("id")), W = Ge(j);
        if (!W || !(W in it)) return;
        const Tt = A[it[W]];
        Tt && (Ce(Tt), Bt(Tt, W));
      }
      function pt(Y) {
        const st = Y.currentTarget;
        It && clearTimeout(It), Qt = st, It = setTimeout(() => {
          It = null, Qt === st && F(st);
        }, 1e3);
      }
      function St() {
        It && (clearTimeout(It), It = null), Qt = null, D();
      }
      function Zt() {
        const Y = typeof window < "u" ? window.jQuery : null;
        !Y || ve || (Y(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", pt), Y(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", St), ve = !0);
      }
      function te() {
        const Y = typeof window < "u" ? window.jQuery : null;
        !Y || !ve || (Y(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), Y(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), ve = !1);
      }
      function Je() {
        const Y = jt();
        if (!Y) return null;
        const st = typeof getComputedStyle == "function" ? getComputedStyle(Y) : null, j = st ? (parseFloat(st.paddingLeft) || 0) + (parseFloat(st.paddingRight) || 0) : 0, W = st ? (parseFloat(st.paddingTop) || 0) + (parseFloat(st.paddingBottom) || 0) : 0;
        return {
          el: Y,
          width: Math.max(200, (Y.clientWidth || 800) - j),
          height: Math.max(150, (Y.clientHeight || 400) - W)
        };
      }
      function fe(Y) {
        let st = Y.halfW || 52, j = Y.halfH || 14;
        return (Y.type === "routing" || Y.type === "alternate" || Y.type === "split") && Y.numsuboperations > 0 && (Y.type === "alternate" || Y.type === "split" ? j = 13 * (2 + Y.numsuboperations) : j = 13 * 1.4), [st, j];
      }
      function ft() {
        if (!ot) return;
        const Y = Je();
        if (!Y) return;
        let st = 1 / 0, j = -1 / 0, W = 1 / 0, Tt = -1 / 0;
        for (const de of A) {
          if (!re[de.id]) continue;
          const [Ue, on] = fe(de);
          de.x - Ue < st && (st = de.x - Ue), de.x + Ue > j && (j = de.x + Ue), de.y - on < W && (W = de.y - on), de.y + on > Tt && (Tt = de.y + on);
        }
        if (!isFinite(st) || !isFinite(W)) return;
        W -= 50;
        const Ft = 40;
        let zt = st - Ft, ee = W - Ft, Ee = j - st + 2 * Ft, ze = Tt - W + 2 * Ft;
        const rn = Y.width / Y.height;
        if (Ee / ze < rn) {
          const de = ze * rn;
          zt -= (de - Ee) / 2, Ee = de;
        } else {
          const de = Ee / rn;
          ee -= (de - ze) / 2, ze = de;
        }
        ot.attr("width", Y.width).attr("height", Y.height).attr("viewBox", zt + " " + ee + " " + Ee + " " + ze), Y.el.scrollTop = 0, Y.el.scrollLeft = 0;
      }
      function kt() {
        if (!ot) return;
        const Y = Je();
        Y && (ot.attr("width", Y.width), ft());
      }
      function ke() {
        if (Pt && (clearTimeout(Pt), Pt = null), !!Mt) {
          try {
            Mt.disconnect();
          } catch {
          }
          Mt = null;
        }
      }
      function ue() {
        ke();
        const Y = jt();
        !Y || typeof ResizeObserver > "u" || (Mt = new ResizeObserver(() => {
          Pt && clearTimeout(Pt), Pt = setTimeout(() => {
            Pt = null, kt();
          }, 120);
        }), Mt.observe(Y));
      }
      function Ve(Y, st) {
        const j = {}, W = [Y];
        for (j[Y] = !0; W.length; ) {
          const Tt = W.pop();
          for (const Ft of J) {
            const zt = Ft.source.id, ee = Ft.target.id;
            let Ee = -1;
            st ? ee === Tt && (Ee = zt) : zt === Tt && (Ee = ee), Ee >= 0 && !j[Ee] && (j[Ee] = !0, W.push(Ee));
          }
        }
        return j;
      }
      function wn(Y) {
        const st = {};
        for (const j of A) j.level === Y && (st[j.id] = !0);
        return st;
      }
      function Un(Y, st) {
        let j = !0;
        for (; j; ) {
          j = !1;
          for (const W of A) {
            if (!Y[W.id] || W.parent < 0) continue;
            const Tt = A[W.parent];
            if (!(!Tt || Tt.type !== "routing")) {
              Y[Tt.id] || (Y[Tt.id] = !0, j = !0);
              for (const Ft of A)
                if (Ft.parent === Tt.id) {
                  Y[Ft.id] || (Y[Ft.id] = !0, j = !0);
                  const zt = Ve(Ft.id, st);
                  for (const ee in zt)
                    Y[ee] || (Y[ee] = !0, j = !0);
                }
            }
          }
        }
        return Y;
      }
      function Kr(Y, st) {
        let j = !0;
        for (; j; ) {
          j = !1;
          for (const W of A) {
            if (!Y[W.id] || W.parent < 0) continue;
            const Tt = A[W.parent];
            if (!Tt || Tt.type !== "routing") continue;
            const Ft = Ve(W.id, !0);
            for (const zt in Ft) {
              const ee = A[parseInt(zt)];
              ee && ee.type === "buffer" && !st[zt] && !Y[zt] && (Y[zt] = !0, j = !0);
            }
          }
        }
        return Y;
      }
      function Xr(Y, st) {
        let j = !0;
        for (; j; ) {
          j = !1;
          for (const W of A) {
            if (!Y[W.id] || !Wt(W)) continue;
            const Tt = Ve(W.id, !0);
            for (const Ft in Tt)
              !st[Ft] && !Y[Ft] && (Y[Ft] = !0, j = !0);
          }
        }
        return Y;
      }
      function Gr(Y, st) {
        for (const j of A) {
          if (j.type !== "resource" || st && st[j.id]) continue;
          let W = !0, Tt = !1;
          for (const Ft of J)
            if (Ft.type === "load" && Ft.target.id === j.id && (Tt = !0, !Y[Ft.source.id])) {
              W = !1;
              break;
            }
          Tt && W && (Y[j.id] = !0);
        }
        return Y;
      }
      function to(Y, st) {
        let j = !0;
        for (; j; ) {
          j = !1;
          for (const W of A) {
            if (Y[W.id] || st && st[W.id] || !Wt(W)) continue;
            let Tt = !1, Ft = !0;
            for (const zt of J) {
              if (zt.type !== "flow") continue;
              let ee = null;
              if (zt.source.id === W.id && zt.target.type === "buffer" ? ee = zt.target : zt.target.id === W.id && zt.source.type === "buffer" && (ee = zt.source), !!ee && (Tt = !0, !Y[ee.id])) {
                Ft = !1;
                break;
              }
            }
            Tt && Ft && (Y[W.id] = !0, j = !0);
          }
        }
        return Y;
      }
      function Yn(Y, st) {
        for (const j of A) {
          if (j.type !== "buffer" || st[j.id]) continue;
          let W = !1, Tt = !0;
          for (const Ft of J)
            if (Ft.type === "flow" && Ft.target.id === j.id && Wt(Ft.source) && (W = !0, !Y[Ft.source.id])) {
              Tt = !1;
              break;
            }
          W && Tt && (Y[j.id] = !0);
        }
        return Y;
      }
      function eo() {
        for (const W of A) re[W.id] = !0;
        const Y = {};
        let st = null, j = null;
        for (const W in Se)
          Se[W] && (st === null || parseFloat(W) < st) && (st = parseFloat(W));
        for (const W in Ht)
          Ht[W] && (j === null || parseFloat(W) > j) && (j = parseFloat(W));
        if (st !== null) {
          let W = {};
          const Tt = wn(st);
          for (const Ft in Tt) Y[Ft] = !0;
          for (const Ft in Tt) {
            const zt = Ve(parseInt(Ft), !0);
            for (const ee in zt)
              Tt[ee] || (W[ee] = !0);
          }
          W = Un(W, !0), W = Yn(
            W,
            Y
          ), W = to(
            W,
            Y
          ), W = Gr(
            W,
            Y
          );
          for (const Ft in W)
            Y[Ft] || (re[Ft] = !1);
        }
        if (j !== null) {
          let W = {};
          const Tt = wn(j), Ft = {};
          for (const zt in Tt) {
            Y[zt] = !0;
            const ee = Ve(parseInt(zt), !0);
            for (const Ee in ee) Ft[Ee] = !0;
          }
          for (const zt in Tt) {
            const ee = Ve(parseInt(zt), !1);
            for (const Ee in ee)
              Tt[Ee] || (W[Ee] = !0);
          }
          W = Un(
            W,
            !1
          ), W = Xr(
            W,
            Ft
          ), W = Kr(
            W,
            Ft
          ), W = Yn(
            W,
            Y
          ), W = to(
            W,
            Y
          ), W = Gr(
            W,
            Y
          );
          for (const zt in W)
            Y[zt] || (re[zt] = !1);
        }
        $ && $.style("display", (W) => re[W.id] ? null : "none"), Q && Q.style(
          "display",
          (W) => re[W.source.id] && re[W.target.id] ? null : "none"
        ), dt && (dt.style("display", (W) => {
          for (const Tt in Se)
            if (Se[Tt] && W.level > parseFloat(Tt))
              return "none";
          for (const Tt in Ht)
            if (Ht[Tt] && W.level < parseFloat(Tt))
              return "none";
          return null;
        }), dt.selectAll("line.level-upstream-vertical").style(
          "display",
          (W) => W.show_upstream && !Se[W.level] ? null : "none"
        ), dt.selectAll("line.level-downstream-vertical").style(
          "display",
          (W) => W.show_downstream && !Ht[W.level] ? null : "none"
        )), Er();
      }
      function Jr(Y, st) {
        const j = st === "upstream" ? Se : Ht;
        if (j[Y]) delete j[Y];
        else {
          for (const W in j) j[W] && delete j[W];
          j[Y] = !0;
        }
        eo();
      }
      function Kn(Y, st) {
        O.event.stopPropagation(), Jr(Y.level, st);
      }
      function wi(Y) {
        if (Y.parent >= 0 && Y.suboperindex >= 0) {
          const st = A[Y.parent], j = st && st.halfW ? 2 * st.halfW : 105, W = st && st.numsuboperations > 0 ? st.numsuboperations : 1, Tt = 8, Ft = 4, zt = (j - 2 * Tt) / W;
          Y._subopW = zt - 2 * Ft;
        }
        return "translate(" + Y.x + " " + Y.y + ")";
      }
      function Ns(Y) {
        const st = 2 * Y.alpha / 10;
        $.attr("transform", (j) => {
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
          ].includes(j.type))
            if (j.parent >= 0)
              if (j.suboperindex < 0)
                j.x = A[j.parent].x, j.y = A[j.parent].y + (j.suboperindex + A[j.parent].numsuboperations + 1) * 30 - 5;
              else {
                const W = A[j.parent], Tt = W && W.halfW ? 2 * W.halfW : 105, Ft = Tt / 2, zt = 8;
                j.y = A[j.parent].y, j.x = A[j.parent].x - Ft + zt + (j.suboperindex - 0.5) * (Tt - 2 * zt) / A[j.parent].numsuboperations;
              }
            else
              j.x = G * (0.5 + tt - j.level), j.type !== "buffer" && (j.y += (1e3 - j.y) * st);
          else j.parent < 0 && (j.type !== "resource" && (j.x = G * (0.5 + tt - j.level)), j.y += (1e3 - j.y) * st);
          return wi(j);
        }), Ct();
      }
      function Ct() {
        Q && Q.attr("d", function(Y) {
          const st = Y.source, j = Y.target, W = (st.x + j.x) / 2;
          return `M${st.x},${st.y} C${W},${st.y} ${W},${j.y} ${j.x},${j.y}`;
        });
      }
      function Er() {
        if (!dt) return;
        let Y = 1 / 0;
        for (const j of A) {
          let W = j.y;
          j.type === "resource" ? W = j.y - (j.halfH || 14) : (j.type === "routing" || j.type === "alternate" || j.type === "split") && j.numsuboperations && (W = j.type === "routing" ? j.y - 40 : j.y - 13), W < Y && (Y = W);
        }
        isFinite(Y) || (Y = 60);
        const st = Y - 40;
        dt.attr(
          "transform",
          (j) => "translate(" + j.x + " " + st + ")"
        );
      }
      function qt(Y) {
        const st = O, j = jt();
        if (!st || !j) return;
        A = [], J = [], it = {}, B = {}, nt = {}, N = {}, I = 0, tt = 0;
        for (const _t in Se) delete Se[_t];
        for (const _t in Ht) delete Ht[_t];
        const W = Y && Y.rows || [];
        let Tt = -1;
        const Ft = {};
        for (const _t of W) {
          const ne = _t.operation || _t.item || _t.id;
          if (!ne || ne in it && _t.type !== "purchase") continue;
          const ye = parseInt(_t.realdepth) || 0;
          N[ye] = !0, ye < I && (I = ye), ye > tt && (tt = ye);
          let Bn = -1;
          _t.parentoper != null && _t.parentoper in it && (Bn = it[_t.parentoper]);
          let sn = "operation";
          (_t.alternate === "true" || _t.alternate === !0) && (sn = "operation_alternate"), ["alternate", "routing", "split"].includes(_t.type) ? sn = _t.type : _t.type === "purchase" ? sn = "itemsupplier" : _t.type === "distribution" && (sn = _t.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
          const hn = _t.numsuboperations != null ? Math.abs(parseInt(_t.numsuboperations)) : 0;
          let Ie = -1;
          if (sn === "itemsupplier" && Array.isArray(_t.buffers)) {
            const he = _t.buffers.map((le) => le[0]).sort().join("|");
            he && he in Ft && (Ie = Ft[he]);
          }
          if (Ie < 0)
            Tt += 1, Ie = A.push({
              id: Tt,
              level: ye,
              name: ne,
              operationNames: [ne],
              item: _t.item || ne,
              tooltip: _t.type === "purchase" ? [
                ne.replace(" from ", ` from:
`) + " (" + (_t.priority || 1) + ")"
              ] : [ne],
              weight: 1,
              type: sn,
              parent: Bn,
              suboperindex: _t.suboperation != null ? parseInt(_t.suboperation) : 0,
              numsuboperations: hn,
              halfW: 52,
              halfH: 13,
              y: 1e3 + Tt,
              charge: Bn > -1 ? 0 : -200
            }) - 1;
          else if (sn === "itemsupplier") {
            const he = ne.split(" from "), le = (he.length > 1 ? he[1] : ne) + " (" + (_t.priority || 1) + ")", An = A[Ie];
            An.tooltip.indexOf(le) < 0 && An.tooltip.push(le), An.operationNames.indexOf(ne) < 0 && An.operationNames.push(ne);
          }
          if (it[ne] = A[Ie].id, Array.isArray(_t.blockedby))
            for (const he of _t.blockedby)
              he && he[0] in it && J.push({
                source: A[it[he[0]]],
                target: A[Ie],
                type: "depends"
              });
          if (Array.isArray(_t.blocking))
            for (const he of _t.blocking)
              he && he[0] in it && J.push({
                source: A[Ie],
                target: A[it[he[0]]],
                type: "depends"
              });
          if (Array.isArray(_t.resources))
            for (const he of _t.resources) {
              const le = he && he[0];
              le && (le in B || (Tt += 1, B[le] = A.push({
                id: Tt,
                level: ye,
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
              }) - 1), J.push({
                source: A[Ie],
                target: A[B[le]],
                type: "load"
              }));
            }
          if (Array.isArray(_t.buffers))
            for (const he of _t.buffers) {
              const le = he && he[0];
              if (!le) continue;
              const An = he[1] > 0, Ei = he[2] === "infinite", Xn = An ? ye - 0.5 : ye + 0.5;
              if (Xn < I && (I = Xn), Xn > tt && (tt = Xn), le in nt) {
                const Qr = A[nt[le]];
                Qr.level < Xn && (Qr.level = Xn), Ei && (Qr.infinite = !0), An ? J.push({
                  source: A[Ie],
                  target: A[nt[le]],
                  type: "flow"
                }) : J.push({
                  source: A[nt[le]],
                  target: A[Ie],
                  type: "flow"
                });
              } else
                Tt += 1, nt[le] = A.push({
                  id: Tt,
                  level: Xn,
                  name: le,
                  weight: 1,
                  type: "buffer",
                  infinite: Ei,
                  parent: -1,
                  suboperindex: 0,
                  numsuboperations: 0,
                  halfW: 30,
                  halfH: 10,
                  y: 1050,
                  charge: -200
                }) - 1, An ? J.push({
                  source: A[Ie],
                  target: A[nt[le]],
                  type: "flow"
                }) : J.push({
                  source: A[nt[le]],
                  target: A[Ie],
                  type: "flow"
                });
            }
        }
        if (!A.length) return;
        let zt = !0, ee = 50;
        for (; zt && ee-- > 0; ) {
          zt = !1;
          for (const _t of J) {
            if (_t.type !== "flow" && _t.type !== "depends") continue;
            const ne = _t.source, ye = _t.target;
            if (_t.type === "depends" && ne.parent >= 0 && ne.parent === ye.parent)
              continue;
            let Bn = ne.level;
            ne.parent >= 0 && A[ne.parent] && (Bn = Math.max(Bn, A[ne.parent].level));
            let sn = ye.level;
            if (ye.parent >= 0 && A[ye.parent] && (sn = Math.max(sn, A[ye.parent].level)), Bn > sn) continue;
            const hn = ne.type === "buffer" || ye.type === "buffer" ? 0.5 : 1, Ie = sn + hn;
            let he = ne;
            ne.parent >= 0 && A[ne.parent] && (he = A[ne.parent]), he.level < Ie && (he.level = Ie, Ie > tt && (tt = Ie), zt = !0);
          }
        }
        const Ee = {};
        for (const _t of A) Ee[_t.level] = !0;
        const ze = Object.keys(Ee).map(parseFloat).sort((_t, ne) => _t - ne), rn = {};
        for (let _t = 0; _t < ze.length; _t++)
          rn[ze[_t]] = _t * 0.5;
        for (const _t of A) _t.level = rn[_t.level];
        const de = {};
        for (const _t in N) {
          const ne = parseFloat(_t);
          rn[ne] !== void 0 && (de[rn[ne]] = !0);
        }
        N = de, I = ze.length > 0 ? 0 : I, tt = ze.length > 0 ? (ze.length - 1) * 0.5 : tt, j.innerHTML = "", be();
        const Ue = Je(), on = Ue ? Ue.width : j.clientWidth || 800, Sr = 2e3;
        G = on / (tt - I + 1), G < 500 && (G = 500);
        for (const _t of A) _t.x = G * (0.5 + tt - _t.level);
        ut = st.layout.force().charge((_t) => _t.charge || -200).linkDistance(70).size([on, Sr]).nodes(A).links(J).start(), ot = st.select(j).append("svg").attr("width", on).attr("height", Sr).attr("preserveAspectRatio", "xMinYMin meet"), rt = ot.append("g");
        const kr = ot.append("defs"), xr = (_t, ne) => {
          kr.append("marker").attr("id", _t).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", ne);
        };
        xr("path-arrow", "#475569"), xr("path-arrow-load", "#94a3b8"), Q = rt.selectAll("path.graphlink").data(J).enter().append("path").attr("class", (_t) => "graphlink " + _t.type).attr("fill", "none").attr(
          "stroke",
          (_t) => _t.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
        ).attr("stroke-width", (_t) => _t.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (_t) => _t.type === "load" ? "5,4" : null).attr(
          "marker-end",
          (_t) => _t.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
        ), $ = rt.selectAll("g.path-node").data(A).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(_t) {
          st.event && st.event.defaultPrevented || (window.location.href = `${E}/detail/input/${Jt(_t)}/${window.admin_escape(_t.name)}/`);
        }).on("mouseover", function(_t) {
          ie(_t);
        }).on("mousemove", function() {
          nn();
        }).on("mouseout", function() {
          const _t = O.event;
          _t && _t.relatedTarget && this.contains(_t.relatedTarget) || Pe();
        }).call(ut.drag), $.filter((_t) => _t.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (_t) => ae(_t.type)), $.filter((_t) => _t.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (_t) => ae(_t.type)), $.filter((_t) => _t.type !== "resource" && _t.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (_t) => ae(_t.type)), $.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text(
          (_t) => _t.name && _t.name.length > 16 ? _t.name.slice(0, 15) + "…" : _t.name
        ), ut.on("tick", Ns), dn(), Lt = st.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
          At = {
            translate: [st.event.translate[0], st.event.translate[1]],
            scale: st.event.scale
          };
          const _t = "translate(" + At.translate + ") scale(" + At.scale + ")";
          rt.attr("transform", _t), at && at.attr("transform", _t);
        }), ot.call(Lt).on("dblclick.zoom", null), eo(), Zt(), ue(), ft();
      }
      function dn(Y) {
        const st = [];
        for (const W in N) st.push(parseFloat(W));
        st.sort((W, Tt) => W - Tt);
        const j = [];
        for (let W = 0; W < st.length; W++)
          j.push({
            level: st[W],
            x: G * (0.5 + tt - st[W]),
            y: 900,
            show_upstream: W < st.length - 1,
            show_downstream: W > 0
          });
        at = ot.append("svg:g"), dt = at.selectAll("g.level-control").data(j).enter().append("svg:g").attr("class", "level-control").attr("transform", (W) => "translate(" + W.x + " " + W.y + ")"), dt.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (W) => W.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (W) => Kn(W, "upstream")).append("svg:title").text(M("Collapse/expand upstream")), dt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-horizontal"
        ).attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (W) => W.show_upstream ? null : "none").on("click", (W) => Kn(W, "upstream")), dt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-vertical"
        ).attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (W) => W.show_upstream ? null : "none").on("click", (W) => Kn(W, "upstream")), dt.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (W) => W.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (W) => Kn(W, "downstream")).append("svg:title").text(M("Collapse/expand downstream")), dt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-horizontal"
        ).attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (W) => W.show_downstream ? null : "none").on("click", (W) => Kn(W, "downstream")), dt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-vertical"
        ).attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (W) => W.show_downstream ? null : "none").on("click", (W) => Kn(W, "downstream")), Er();
      }
      return {
        id: "path",
        globals: { reslistfmt: Kt },
        mount(Y, st) {
          if (Y && (Xt = Y), st)
            try {
              qt(st);
            } catch (j) {
              console.error("Failed to draw the supply path graph", j);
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
        resize: kt,
        destroy(Y = null) {
          if (te(), ke(), It && (clearTimeout(It), It = null), Qt = null, Pe(), D(), ut && ut.stop(), ot)
            try {
              ot.remove();
            } catch {
            }
          try {
            jh(Y || Xt);
          } catch {
          }
          $ = null, Q = null, dt = null, at = null, ot = null, rt = null, At = { translate: [0, 0], scale: 1 }, (!Y || Y === Xt) && (Xt = null);
        }
      };
    }
    Es(gd, e);
    const { meta: s, loading: u, error: c, isNotFound: p, reload: b, origin: _, search: v } = Wg(["path"]);
    return (E, M) => (gt(), wt("div", null, [
      U(u) ? (gt(), wt("div", I2, [...M[1] || (M[1] = [
        z("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : U(p) ? (gt(), Dn(U(Yg), { key: 1 })) : U(c) ? (gt(), wt("div", D2, [
        Ae(vt(U(bn)("Failed to load this report.")) + " ", 1),
        z("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: M[0] || (M[0] = vl((...O) => U(b) && U(b)(...O), ["prevent"]))
        }, vt(U(bn)("Retry")), 1)
      ])) : U(s) ? (gt(), Dn(R2, {
        key: 3,
        meta: U(s),
        origin: U(_),
        search: U(v)
      }, null, 8, ["meta", "origin", "search"])) : Gt("", !0)
    ]));
  }
}, $2 = {
  __name: "ProblemReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(r) {
    function e({ prefix: s = "" } = {}) {
      function u(c, p, b) {
        let _;
        if (b.entity === "material") _ = "input/buffer";
        else if (b.entity === "capacity") _ = "input/resource";
        else if (b.entity === "forecast") {
          const v = b.owner.substring(0, b.owner.lastIndexOf(" - "));
          return Gc(c) + '<a href="' + s + "/detail/forecast/forecast/" + Xc(v) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else b.entity === "demand" ? _ = "input/demand" : _ = "input/operation";
        return Gc(c) + '<a href="' + s + "/detail/" + _ + "/" + Xc(c) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: u } };
    }
    return Es(Kg, e), (s, u) => (gt(), Dn(U(wl), {
      title: r.title,
      "post-title": r.postTitle,
      "help-url": r.helpUrl
    }, {
      save_undo_buttons: cn((c) => [
        en(s.$slots, "save_undo_buttons", _n(yn(c)))
      ]),
      toolicons: cn((c) => [
        en(s.$slots, "toolicons", _n(yn(c)))
      ]),
      "toolicons-extra": cn((c) => [
        en(s.$slots, "toolicons-extra", _n(yn(c)))
      ]),
      after_table: cn((c) => [
        en(s.$slots, "after_table", _n(yn(c)))
      ]),
      "empty-message": cn((c) => [
        en(s.$slots, "empty-message", _n(yn(c)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, z2 = {
  key: 0,
  class: "text-center mt-5"
}, U2 = {
  key: 1,
  class: "alert alert-warning m-3",
  role: "alert"
}, Za = "freppledb.forecast.planning", B2 = "/static/forecast/spa/main.js", j2 = "/static/forecast/editor.css", cd = {
  __name: "ForecastEditorView",
  setup(r) {
    const e = i0(), s = Xg(), u = je(null), c = je(!1), p = je(null);
    let b = !1;
    function _(O) {
      return new Promise((A, J) => {
        if (document.querySelector(
          `script[data-forecast-editor="${O}"]`
        )) {
          A();
          return;
        }
        const B = document.createElement("script");
        B.type = "module", B.src = O, B.dataset.forecastEditor = O, B.onload = () => A(), B.onerror = () => J(new Error(`failed to load ${O}`)), document.head.appendChild(B);
      });
    }
    function v(O) {
      if (document.querySelector(`link[data-forecast-editor="${O}"]`)) return;
      const A = document.createElement("link");
      A.rel = "stylesheet", A.href = O, A.dataset.forecastEditor = O, document.head.appendChild(A);
    }
    function E(O, A) {
      window.measures = O.measures || {}, window.bucketsperyear = O.bucketsperyear || [], window.currentbucket = O.currentbucket || "", window.currentdate = O.currentdate || "", window.language = s.language, window.service_token = O.token || "", window.service_url = O.proxied ? `/svc/${s.database}/` : `${location.protocol}//${O.port}/`, e0({ preferences: A, favorites: A.favorites || {} });
    }
    async function M() {
      c.value = !0, p.value = null;
      try {
        v(j2);
        const [O] = await Promise.all([
          Jg(`${e.path}?format=json`, s, {
            headers: Qg(s, Za)
          }),
          _(B2)
        ]);
        Zg(s, Za, O);
        const A = await t0(s, Za);
        E(O, A), O.title && s.pushCrumb(O.title, e.fullPath), await Kc("forecast:mount-request", "forecast:mounted", {
          target: u.value
        }), b = !0;
      } catch (O) {
        p.value = O, b = !1;
      } finally {
        c.value = !1;
      }
    }
    return Ki(M), yl(() => {
      b && (b = !1, Kc("forecast:unmount-request", "forecast:unmounted", {}, 2e3).catch(
        () => {
        }
      ));
    }), (O, A) => (gt(), wt(Le, null, [
      tr(U(Gg), {
        title: U(bn)("Forecast editor"),
        "help-url": "user-interface/plan-analysis/forecast-editor.html"
      }, null, 8, ["title"]),
      z("div", null, [
        c.value ? (gt(), wt("div", z2, [...A[0] || (A[0] = [
          z("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : p.value ? (gt(), wt("div", U2, [
          Ae(vt(U(bn)("The forecast editor could not be loaded.")) + " ", 1),
          z("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: vl(M, ["prevent"])
          }, vt(U(bn)("Retry")), 1)
        ])) : Gt("", !0),
        xn(z("div", {
          ref_key: "host",
          ref: u
        }, null, 512), [
          [md, !p.value]
        ])
      ])
    ], 64));
  }
}, $r = (r) => r && r.charAt(0).toUpperCase() + r.slice(1), is = (r, e) => window.grid.formatNumber(r, e), On = (r) => window.admin_escape(r);
function q2(r = "table") {
  return { mountRoot: null, currentMode: r || "table" };
}
function H2(r, e, s, u) {
  r.mountRoot = e || null, s && u(s, e);
}
function V2(r, e, s) {
  e && s(e, r.mountRoot);
}
function W2(r, e) {
  try {
    jh(e || r.mountRoot);
  } catch {
  }
  r.mountRoot = null;
}
function Y2(r, e) {
  r.currentMode = e || "table";
}
const K2 = {
  __name: "ForecastPivotView",
  setup(r) {
    function e({
      prefix: s = "",
      t: u = (E) => E,
      store: c = null,
      extra: p = {},
      mode: b = "table",
      d3: _ = null,
      graph: v = null
    } = {}) {
      let E = [];
      const M = q2(b);
      let O = [], A = [], J = ["", ""];
      const it = p && p.proxied ? `/svc/${c && c.database || "default"}/` : `${location.protocol}//${p.port}/`, B = p.token || "";
      function nt(at, At, Mt) {
        O = at || [], A = At || [], E = Mt || [];
        try {
          J = p.currency ? JSON.parse(p.currency) : ["", ""];
        } catch {
          J = ["", ""];
        }
        window.currency = J;
      }
      function N() {
        const at = window.jQuery, At = window.event;
        if (!At || !At.target) return;
        const Mt = at(At.target).offset().left, Pt = at("#grid_frozen").offset().left + at("#grid_frozen").width(), It = at("#gbox_grid").offset().left + at("#gbox_grid").width();
        if (Mt < Pt || Mt + at(At.target).width() > It) {
          const Qt = at(".ui-jqgrid-bdiv");
          Qt.scrollLeft(Qt.scrollLeft() + Mt - Pt - 3);
        }
      }
      function I() {
        const at = window.jQuery, At = [];
        return at(".dirty-cell").each(function() {
          const Mt = window.jQuery.jgrid.getCellIndex(at(this).closest("td,th")), Pt = at(this).closest("tr").attr("id"), It = at("#grid").jqGrid("getRowData", Pt), Qt = at("#grid").jqGrid("getGridParam", "colModel")[Mt], ve = at(this).attr("data-measure"), Se = at(this).attr("tabindex");
          At.push({
            id: Pt,
            item: It.item,
            location: It.location,
            customer: It.customer,
            startdate: Qt.startdate,
            enddate: Qt.enddate,
            [ve]: at(this).val() ? at(this).val() : O[A[Se]].defaultvalue
          });
        }), At;
      }
      function tt(at) {
        const At = window.jQuery;
        At(at.target).addClass("dirty-cell"), window.upload.select();
      }
      function G(at, At) {
        const Mt = window.jQuery;
        Mt.ajax({
          url: it + "forecast/detail/",
          data: JSON.stringify(at),
          type: "POST",
          headers: { Authorization: "Bearer " + B },
          contentType: "application/json",
          success: function() {
            window.upload.undo(), Mt("#save i").addClass("hidden"), Mt(".ng-dirty").removeClass("ng-dirty"), typeof At < "u" && At();
          },
          error: window.ajaxerror
        });
      }
      function ot(at, At, Mt) {
        let Pt = "";
        for (const It in A) {
          const Qt = O[A[It]];
          if (at[0] == 1 && Qt.mode_past == "edit" || at[1] == 1 && Qt.mode_future == "edit")
            Pt += '<input type="number" class="w-100 smallpadding" data-measure="' + Qt.key + '" value="' + (at[A[It]] === null ? "" : at[A[It]]) + '" tabindex="' + It + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
          else if (at[0] == 1 && Qt.mode_past == "view" || at[1] == 1 && Qt.mode_future == "view") {
            const ve = Qt.key.includes("backlog") && at[A[It]] !== null && at[A[It]] > 0;
            switch (ve && (Pt += "<span class='red'>"), Qt.formatter == "currency" ? Pt += J[0] + is(at[A[It]], 2) + J[1] : Pt += is(at[A[It]]), ve && (Pt += "</span>"), Qt.key) {
              case "orderstotal":
              case "orderstotalvalue":
                at[A[It]] != 0 && (Pt += `<a href="${s}/forecast/demand/?noautofilter&item__name__ico=` + On(Mt.item) + "&location__name__ico=" + On(Mt.location) + "&customer__name__ico=" + On(Mt.customer) + "&o=5a&due__gte=" + At.colModel.startdate + "&due__lt=" + At.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), at[2] && (Pt += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + u("Demand outlier") + '"></span>');
                break;
              case "ordersopen":
              case "ordersopenvalue":
                at[A[It]] != 0 && (Pt += `<a href="${s}/forecast/demand/?noautofilter&item__name__ico=` + On(Mt.item) + "&location__name__ico=" + On(Mt.location) + "&customer__name__ico=" + On(Mt.customer) + "&o=5a&due__gte=" + At.colModel.startdate + "&due__lt=" + At.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
              case "ordersplanned":
              case "ordersplannedvalue":
                at[1] === 1 && at[A[It]] != 0 && (Pt += `<a href="${s}/data/input/deliveryorder/?noautofilter&item=` + On(Mt.item) + "&location=" + On(Mt.location) + "&cust=" + On(Mt.customer) + "&o=5a&enddate__gte=" + At.colModel.startdate + "&enddate__lt=" + At.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
              case "forecastplanned":
              case "forecastplannedvalue":
                at[1] === 1 && at[A[It]] != 0 && Mt.hasForecastRecord == "True" && (Pt += `<a href="${s}/demandpegging/forecast/` + On(Mt.forecast) + "/?noautofilter&startdate=" + At.colModel.startdate + "&enddate=" + At.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
            }
            Qt.editable && (Pt += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), Pt += "<br>";
          } else
            Qt.editable ? Pt += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : Pt += '<span class="invisible">-</span><br>';
        }
        return Pt;
      }
      function rt(at, At = null) {
        At && (M.mountRoot = At);
        const Mt = At || M.mountRoot, Pt = _;
        if (!Pt) return;
        const It = v, Qt = window.jQuery;
        Qt("#curerror").html("");
        const ve = O2(Mt), Se = !!ve, Ht = Se ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, re = Se ? N2(ve, "#graph", "#graph") : { width: L2(Mt, "#grid_graph"), height: 80 }, Xt = re.width - Ht.left - Ht.right, be = re.height - Ht.top - Ht.bottom, jt = {};
        for (const $e of A) jt[O[$e].key] = 0;
        const Wt = [];
        let ae = 0;
        for (const $e in E)
          Wt.push(E[$e].name), ae = Math.max(E[$e].name.length, ae);
        const Kt = Pt.scale.ordinal().domain(Wt).rangeRoundBands([0, Xt], 0), Jt = Kt.rangeBand();
        M.currentMode === "graph" && It && It.header && It.header(Ht.left, Kt);
        const Vt = Pt.scale.linear().rangeRound([be, 0]);
        P2({ hostEl: Mt, singleEl: ve, single: Se }).forEach(($e, $t) => {
          Qt($e).html("");
          const we = Pt.select($e).append("svg").attr("class", "graphcell").attr("width", Xt + Ht.left + Ht.right).attr("height", be + Ht.top + Ht.bottom).append("g").attr("transform", "translate(" + Ht.left + "," + Ht.top + ")");
          let ie = 0;
          const nn = 0, Pe = [];
          for (const F in E) {
            const pt = at.rows[$t][E[F].name], St = {
              forecast: at.rows[$t].forecast,
              bucket: F
            };
            for (const Zt in O) St[O[Zt].key] = pt[Zt];
            Pe.push(St), St.forecastoverride > ie && ("forecastoverride" in jt || "forecastoverridevalue" in jt) && (ie = St.forecastoverride), St.forecasttotal > ie && ("forecasttotal" in jt || "forecasttotalvalue" in jt) && (ie = St.forecasttotal), St.orderstotal > ie && ("orderstotal" in jt || "orderstotalvalue" in jt) && (ie = St.orderstotal), St.ordersplanned + St.forecastplanned > ie && ("ordersplanned" in jt || "ordersplannedvalue" in jt) && ("forecastplanned" in jt || "forecastplannedvalue" in jt) ? ie = St.ordersplanned + St.forecastplanned : St.ordersplanned > ie && ("ordersplanned" in jt || "ordersplannedvalue" in jt) ? ie = St.ordersplanned : St.forecastplanned > ie && ("forecastplanned" in jt || "forecastplannedvalue" in jt) && (ie = St.forecastplanned), St.backlog > ie && ("backlog" in jt || "backlogvalue" in jt) && (ie = St.backlog);
          }
          Vt.domain([nn, ie]);
          const Ce = Vt(0);
          we.selectAll("g").data(Pe).enter().append("g").attr(
            "transform",
            (F) => "translate(" + Kt(E[F.bucket].name) + ",0)"
          ).each(function(F) {
            const pt = Pt.select(this);
            F.ordersopen > 0 && ("ordersopen" in jt || "ordersopenvalue" in jt) && pt.append("rect").attr("width", Jt / 2).attr("height", Ce - Vt(F.ordersopen)).attr("x", Jt / 2).attr("y", Vt(F.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), F.ordersplanned > 0 && ("ordersplanned" in jt || "ordersplannedvalue" in jt) && pt.append("rect").attr("width", Jt / 2).attr("y", Vt(F.ordersplanned)).attr("height", Ce - Vt(F.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), F.forecastplanned > 0 && ("forecastplanned" in jt || "forecastplannedvalue" in jt) && pt.append("rect").attr("width", Jt / 2).attr("y", Vt(F.forecastplanned + F.ordersplanned)).attr(
              "height",
              Vt(F.ordersplanned) - Vt(F.forecastplanned + F.ordersplanned)
            ).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), pt.append("rect").attr("height", be).attr("width", Jt).attr("fill-opacity", 0).on("click", function() {
              Pt.event.defaultPrevented || F.orderstotal === 0 || (Pt.select("#tooltip").style("display", "none"), window.location = `${s}/forecast/demand/?noautofilter&item__name__ico=` + On(at.rows[$t].item) + "&location__name__ico=" + On(at.rows[$t].location) + "&customer__name__ico=" + On(at.rows[$t].customer) + "&o=5a&due__gte=" + E[F.bucket].startdate + "&o=5a&due__lt=" + E[F.bucket].enddate, Pt.event.stopPropagation());
            }).on("mouseenter", function() {
              let St = '<div style="text-align:center; font-weight:bold">' + E[F.bucket].name + "</div><table>";
              for (const Zt of A) {
                const te = O[Zt];
                (F.future == 1 && te.mode_future != "hide" || F.past == 1 && te.mode_past != "hide") && (te.formatter == "currency" ? St += "<tr><td>" + te.name + '</td><td style="text-align:right">' + J[0] + is(F[te.key], 2) + J[1] + "</td></tr>" : St += "<tr><td>" + te.name + '</td><td style="text-align:right">' + is(F[te.key]) + "</td></tr>");
              }
              St += "</table>", It && It.showTooltip(St, Pt.event);
            }).on("mouseleave", () => It && It.hideTooltip(Pt.event)).on("mousemove", () => It && It.moveTooltip(Pt.event));
          });
          const Bt = (F, pt, St) => {
            const Zt = Pt.svg.line().x((te) => Kt(E[te.bucket].name) + Jt / 2).y((te) => Vt(pt(te)));
            we.append("svg:path").attr("class", "graphline").attr("stroke", St).attr("d", Zt(Pe));
          };
          ("orderstotal" in jt || "orderstotalvalue" in jt) && Bt(
            "orderstotal",
            (F) => F.orderstotal,
            "var(--frepple-color-orders-total, #8BBA00)"
          ), ("forecasttotal" in jt || "forecasttotalvalue" in jt || "forecastoverride" in jt || "forecastoverridevalue" in jt) && (Bt(
            "forecasttotal",
            (F) => F.future == 1 ? F.forecasttotal : 0,
            "var(--frepple-color-forecast, #FF0000)"
          ), Bt(
            "forecasttotal",
            (F) => F.future != 1 ? F.forecasttotal : 0,
            "var(--frepple-color-forecast-past, #FF7B00)"
          )), ("backlog" in jt || "backlogvalue" in jt) && Bt("backlog", (F) => F.backlog, "#090808");
          const D = Pt.svg.axis().scale(Vt).orient("left").tickFormat(Pt.format("s"));
          if (!Se && It && It.miniAxis)
            we.append("g").attr("class", "miniaxis").call(It.miniAxis.bind(D));
          else {
            we.append("g").attr("class", "y axis").call(D);
            const F = Math.ceil(E.length / Xt * ae * 10) || 1, pt = [];
            for (const fe in E)
              fe % F === 0 && pt.push(E[fe].name);
            const St = Pt.svg.axis().scale(Kt).tickValues(pt).orient("bottom");
            we.append("g").attr("class", "x axis").attr("transform", "translate(0," + be + ")").call(St);
            const Zt = we.append("g"), te = [
              [
                $r(u("open orders")),
                "var(--frepple-color-orders-open, #2B95EC)",
                "ordersopen"
              ],
              [
                $r(u("total orders")),
                "var(--frepple-color-orders-total, #8BBA00)",
                "orderstotal"
              ],
              [
                $r(u("forecast total")),
                "var(--frepple-color-forecast, #FF0000)",
                "forecasttotal"
              ],
              [
                $r(u("planned orders")),
                "var(--frepple-color-orders-planned, #7B5E08)",
                "ordersplanned"
              ],
              [
                $r(u("planned net forecast")),
                "var(--frepple-color-forecast-planned, #F6BD0F)",
                "forecastplanned"
              ],
              [
                $r(u("past forecast")),
                "var(--frepple-color-forecast-past, #FF7B00)",
                "forecasttotal"
              ],
              [
                $r(u("backlog")),
                "var(--frepple-color-backlog, #090808)",
                "backlog"
              ]
            ];
            let Je = 0;
            for (const fe of te)
              !(fe[2] in jt) && !(fe[2] + "value" in jt) || (Zt.append("rect").attr("x", Xt + 82).attr("width", 18).attr("height", 18).style("fill", fe[1]).attr("transform", "translate(0," + (Je * 20 + 10) + ")"), Zt.append("text").attr("x", Xt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(fe[0]).attr("transform", "translate(0," + (Je * 20 + 10) + ")"), Je += 1);
          }
        });
      }
      function $(at, At) {
        H2(M, at, At, rt);
      }
      function Q(at) {
        V2(M, at, rt);
      }
      function dt(at) {
        W2(M, at);
      }
      function ut(at) {
        Y2(M, at);
      }
      function Lt() {
        if (typeof window > "u" || !window.jQuery) return null;
        const at = window.jQuery(window).height();
        return {
          width: window.jQuery(window).width() - 55,
          height: at > 800 || at < 580 ? 280 : at - 520
        };
      }
      return {
        init: nt,
        setMode: ut,
        crosses: ot,
        mount: $,
        update: Q,
        destroy: dt,
        singleSize: Lt,
        installGlobals() {
          window.assureVisible = N, window.getDirtyData = I, window.onChange = tt, window.saveData = G;
        }
      };
    }
    return Es(n0, e), (s, u) => (gt(), Dn(U(r0), { "help-url": "user-interface/plan-analysis/forecast-report.html" }, {
      toolicons: cn((c) => [
        en(s.$slots, "toolicons", _n(yn(c)))
      ]),
      "toolicons-extra": cn((c) => [
        en(s.$slots, "toolicons-extra", _n(yn(c)))
      ]),
      _: 3
    }));
  }
};
function X2({ prefix: r = "", t: e = (s) => s } = {}) {
  function s(_) {
    let v = parseInt(_.color);
    if (_.inventory_item || _.leadtime) {
      if (!isNaN(v))
        return v >= 100 && v < 999999 ? "#008000" : v === 0 ? "#f00" : v === 999999 ? "white" : (v = Math.round(v / 100 * 255), "rgb(255," + v + ",0)");
    } else {
      const E = Math.round(parseInt(_.delay) / 8640) / 10;
      if (parseInt(_.criticality) === 999) return "#f00";
      if (E < 0 || E === 0) return "#008000";
      if (E > 0)
        return v > 100 || v < 0 ? "#f00" : "rgb(255," + Math.round(v / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function u(_) {
    return typeof _ == "string" || _ instanceof String ? _.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : _;
  }
  function c(_, v, E) {
    const M = window.gantt, O = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, A = window.jQuery("#jqgh_grid_operationplans").width() || 1, J = A / 1e4, it = 1e4 / A * 0.5, B = [], nt = (E.operationplans || []).slice().sort((I, tt) => {
      const G = Number(I.start_ts ?? I.startdate ?? I.x ?? 0), ot = Number(tt.start_ts ?? tt.startdate ?? tt.x ?? 0);
      if (G !== ot) return G - ot;
      const rt = Number(I.end_ts ?? I.enddate ?? (I.x ?? 0) + (I.w ?? 0)), $ = Number(tt.end_ts ?? tt.enddate ?? (tt.x ?? 0) + (tt.w ?? 0));
      if (rt !== $) return rt - $;
      const Q = Number(I.x) || 0, dt = Number(tt.x) || 0;
      if (Q !== dt) return Q - dt;
      const ut = Number(I.w) || 0, Lt = Number(tt.w) || 0;
      return ut !== Lt ? ut - Lt : String(I.reference || "").localeCompare(String(tt.reference || ""));
    }), N = [];
    for (const I of nt) {
      const tt = Number(I.x) || 0, G = Math.max(Number(I.w) || 0, 1), ot = tt + G;
      let rt = 0;
      for (; rt < B.length; ++rt)
        if (tt >= B[rt] - it) {
          B[rt] = ot;
          break;
        }
      rt >= B.length && B.push(ot);
      const $ = O[I.type] || "";
      let dt = `<a href="${$ ? `${r}/data/input/${$}/?reference=${encodeURIComponent(String(I.reference || ""))}` : "#"}"><rect class="opplan" x="${tt}" y="${-rt * M.rowsize}" fill="${s(I)}" width="${G}" height="${M.rowsize - 3}"`;
      I.status === "proposed" && (dt += ' fill-opacity="0.5"');
      for (const [ut, Lt] of Object.entries(I))
        Lt != null && (ut === "w" || ut === "x" || (dt += ` data-${ut}="${u(String(Lt))}"`));
      dt += "/></a>", N.push(dt);
    }
    return N.push(
      `<line x1="${E.due}" y1="${M.rowsize}" x2="${E.due}" y2="-${B.length * M.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), N.push(
      `<line x1="${E.current}" y1="${M.rowsize}" x2="${E.current}" y2="-${B.length * M.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${M.rowsize * B.length + 3}px"><g class="transformer" transform="scale(${J},1) translate(0, ${(B.length - 1) * M.rowsize + 3})" title="${B.length}">` + N.join(`
`) + "</g></svg>";
  }
  function p(_) {
    if (_ === void 0 || _ === "") return "";
    let v = "";
    for (const E in _)
      v += _[E] + `<a href="${r}/detail/input/resource/` + window.admin_escape(_[E]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return v;
  }
  function b() {
    const _ = this, v = (B) => window.jQuery(_).attr("data-" + B), E = window.gettext || ((B) => B);
    let M = "", O = Math.round(parseFloat(parseInt(v("delay"))) / 8640) / 10;
    O < 0.1 ? O = "" + -O + " days early" : O > 0.1 ? O = "" + O + " days late" : O = "on time", v("description") && (M += E("description") + ": " + v("description") + "<br>"), v("batch") && (M += E("batch") + ": " + v("batch") + "<br>");
    const A = v("type"), J = (B) => window.grid ? window.grid.formatNumber(B) : B, it = (B) => E(B) + "<br>" + (v("operation") ? v("operation") + "<br>" : "") + E("reference") + ": " + v("reference") + "<br>" + M + E("start") + ": " + v("startdate") + "<br>" + E("end") + ": " + v("enddate") + "<br>" + E("quantity") + ": " + J(parseFloat(v("quantity"))) + "<br>" + (v("required_quantity") != null ? E("required quantity") + ": " + J(parseFloat(v("required_quantity"))) + "<br>" : "") + E("criticality") + ": " + v("criticality") + "<br>" + E("delay") + ": " + O + "<br>" + E("status") + ": " + E(v("status")) + "<br>";
    return A === "MO" ? it("manufacturing order") : A === "WO" ? it("work order") : A === "PO" ? it("purchase order").replace(
      "<br>",
      " " + v("item") + " @ " + v("location") + "<br>" + (v("supplier") ? E("supplier") + ": " + v("supplier") + "<br>" : "")
    ) : A === "DO" ? it("distribution order").replace(
      "<br>",
      " " + v("item") + " @ " + v("location") + "<br>" + (v("origin") ? E("origin") + ": " + v("origin") + "<br>" : "")
    ) : A === "STCK" ? E("inventory") + "<br>" + v("item") + " @ " + v("location") + "<br>" + E("quantity") + ": " + J(parseFloat(v("quantity"))) + "<br>" : A === "DLVR" ? E("customer delivery") + "<br>" + M + v("item") + " @ " + v("location") + "<br>" + E("demand") + ": " + v("demand") + "<br>" + E("start") + ": " + v("startdate") + "<br>" + E("end") + ": " + v("enddate") + "<br>" + E("quantity") + ": " + J(parseFloat(v("quantity"))) + "<br>" + E("criticality") + ": " + v("criticality") + "<br>" + E("delay") + ": " + O + "<br>" + E("status") + ": " + E(v("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: c,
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
          window.jQuery('<h2 style="padding:30px">').text(e("This demand has not been planned"))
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
const G2 = {
  __name: "ForecastPeggingView",
  setup(r) {
    return Es(gd, X2), (e, s) => (gt(), Dn(U(wl), {
      "help-url": "user-interface/plan-analysis/demand-gantt-report.html",
      "post-title": U(bn)("plan")
    }, {
      save_undo_buttons: cn((u) => [
        en(e.$slots, "save_undo_buttons", _n(yn(u)))
      ]),
      toolicons: cn((u) => [
        en(e.$slots, "toolicons", _n(yn(u)))
      ]),
      "toolicons-extra": cn((u) => [
        en(e.$slots, "toolicons-extra", _n(yn(u)))
      ]),
      after_table: cn((u) => [
        en(e.$slots, "after_table", _n(yn(u)))
      ]),
      _: 3
    }, 8, ["post-title"]));
  }
}, J2 = {
  __name: "ForecastGridReportView",
  setup(r) {
    return (e, s) => (gt(), Dn(U(wl), null, {
      save_undo_buttons: cn((u) => [
        en(e.$slots, "save_undo_buttons", _n(yn(u)))
      ]),
      toolicons: cn((u) => [
        en(e.$slots, "toolicons", _n(yn(u)))
      ]),
      "toolicons-extra": cn((u) => [
        en(e.$slots, "toolicons-extra", _n(yn(u)))
      ]),
      after_table: cn((u) => [
        en(e.$slots, "after_table", _n(yn(u)))
      ]),
      _: 3
    }));
  }
};
let bi = null, bl = null;
function qh(r) {
  const e = r instanceof HTMLElement ? r : document.getElementById("app");
  if (!e) throw new Error('forecast editor host "#app" not found');
  if (bi && bl === e) return bi;
  Hh();
  const s = jg(S2);
  return s.use(_s), s.use(Hg()), s.directive("tooltip", A2), s.mount(e), bi = s, bl = e, s;
}
function Hh() {
  if (bi) {
    try {
      bi.unmount();
    } catch {
    }
    bi = null, bl = null;
  }
}
function Q2(r) {
  const e = r && r.detail ? r.detail : {}, s = e.requestId;
  let u = !0, c = "";
  try {
    qh(e.target);
  } catch (p) {
    u = !1, c = p && p.message || String(p);
  }
  document.dispatchEvent(
    new CustomEvent("forecast:mounted", { detail: { requestId: s, ok: u, error: c } })
  );
}
function Z2(r) {
  const s = (r && r.detail ? r.detail : {}).requestId;
  let u = !0;
  try {
    Hh();
  } catch {
    u = !1;
  }
  document.dispatchEvent(
    new CustomEvent("forecast:unmounted", { detail: { requestId: s, ok: u } })
  );
}
document.addEventListener("forecast:mount-request", Q2);
document.addEventListener("forecast:unmount-request", Z2);
const fd = () => {
  try {
    qh();
  } catch {
  }
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fd) : fd();
const Vh = (r) => (e, s, u, c) => ({
  path: e,
  name: s,
  component: r,
  meta: { app: "forecast", reportKey: u, ...c || {} }
}), dd = Vh(K2), tl = Vh(J2), tE = [
  // The forecast report. ForecastPivotView imports the D3 pivot renderer.
  dd(
    "/forecast/",
    "forecast-overview",
    "freppledb.forecast.views.OverviewReport"
  ),
  dd(
    "/forecast/:name(.+)/",
    "forecast-overview-detail",
    "freppledb.forecast.views.OverviewReport",
    {
      // Legacy: generic "<title> for <entity>" (report.py context).
      title: Fi("forecast report", (r, { params: e }) => {
        const s = e && e.name ? String(e.name) : "";
        return s ? `${bn(r)} for ${s}` : bn(r);
      })
    }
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
  tl(
    "/data/forecast/forecast/",
    "forecast-list",
    "freppledb.forecast.views.ForecastList"
  ),
  tl(
    "/data/forecast/measure/",
    "forecast-measure-list",
    "freppledb.forecast.views.MeasureList"
  ),
  tl(
    "/forecast/demand/",
    "forecast-demand-list",
    "freppledb.forecast.views.OrderReport",
    {
      // Legacy OrderReport.extra_context: "sales orders - <forecast>" or
      // "sales orders[ - <item> @ <location>][ @ <customer>]".
      title: Fi("sales orders", (r, { query: e }) => {
        const s = bn(r), u = e || {}, c = (E) => {
          for (const M of Object.keys(u))
            if (M === E || M.startsWith(E)) {
              const O = u[M], A = Array.isArray(O) ? O[0] : O;
              if (A != null && String(A) !== "")
                return String(A);
            }
          return null;
        };
        if (u.forecast !== void 0 && u.forecast !== null && String(u.forecast) !== "")
          return `${s} - ${Array.isArray(u.forecast) ? u.forecast[0] : u.forecast}`;
        const p = c("item"), b = c("location"), _ = c("customer");
        let v = "";
        return p && b ? v = ` - ${p} @ ${b}` : p ? v = ` - ${p}` : b && (v = ` - ${b}`), _ && (v += ` @ ${_}`), s + v;
      })
    }
  ),
  // The forecast constraint report inherits output's constraint rows.
  // Output's ProblemReportView installs the probfmt globals it needs.
  {
    path: "/constraintforecast/:name(.+)/",
    name: "forecast-constraint",
    component: $2,
    meta: {
      app: "forecast",
      reportKey: "freppledb.forecast.views.ConstraintReport",
      // Legacy constraint.BaseReport.extra_context: "<verbose_name> <name>".
      title: Fi("forecast", (r, { params: e }) => {
        const s = e && e.name ? String(e.name) : "";
        return s ? `${bn(r)} ${s}` : bn(r);
      })
    }
  },
  // The pegging tree of a forecast.
  {
    path: "/demandpegging/forecast/:name(.+)/",
    name: "forecast-demandpegging",
    component: G2,
    meta: {
      app: "forecast",
      reportKey: "freppledb.forecast.views.PeggingReport",
      // Legacy pegging ReportByDemand.extra_context: "<verbose_name> <name>".
      title: Fi("demand", (r, { params: e }) => {
        const s = e && e.name ? String(e.name) : "";
        return s ? `${bn(r)} ${s}` : bn(r);
      })
    }
  },
  // The supply path of a forecast. Owned by the input app, which owns the
  // tree renderer; the forecast app reuses the view for its supply path.
  {
    path: "/supplypath/forecast/:name(.+)/",
    name: "forecast-supplypath",
    component: F2,
    meta: {
      app: "forecast",
      reportKey: "freppledb.forecast.views.UpstreamForecastPath",
      title: Fi("forecast", (r, { params: e }) => {
        const s = e && e.name ? String(e.name) : "";
        return s ? `${bn(r)} ${s}` : bn(r);
      })
    }
  }
], eE = "forecast", nE = 300, ME = { app: eE, order: nE, routes: tE };
export {
  eE as app,
  ME as default,
  qh as mountWidget,
  nE as order,
  tE as routes,
  Hh as unmountWidget
};
