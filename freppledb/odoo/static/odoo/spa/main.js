import { effectScope as Rr, computed as fe, watch as je, isRef as Dr, ref as wr, shallowRef as Mr, defineComponent as Ut, h as Ye, getCurrentInstance as Fr, getCurrentScope as Ur, onScopeDispose as xn, Fragment as Wt, inject as Wr, onMounted as xr, createVNode as Vr, Text as $r, resolveDirective as jr, withDirectives as Hr, openBlock as mt, createElementBlock as _t, createStaticVNode as Yr, createElementVNode as pt, unref as Kr, createCommentVNode as qt, createTextVNode as Xr, markRaw as Gr } from "vue";
import { useSpaStore as Vn } from "@spa";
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
const gt = (e) => e && typeof e == "object" && !Array.isArray(e), It = (e, ...t) => {
  if (!t.length) return e;
  const n = t.shift();
  if (gt(e) && gt(n))
    for (const r in n)
      gt(n[r]) ? (e[r] || Object.assign(e, { [r]: {} }), It(e[r], n[r])) : Object.assign(e, { [r]: n[r] });
  return It(e, ...t);
}, Br = It(
  {},
  { de: {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { es: {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { fr: {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { he: {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { hr: {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { it: {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { ja: {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { nl: {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { "pt-br": {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { pt: {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { ru: {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { uk: {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { "zh-hans": {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } },
  { "zh-hant": {
    "Odoo connection<br>for company %s<br>to database %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odoo connection<br>for company %s<br>to database %s" } },
    "No odoo connection configured yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No odoo connection configured yet" } }
  } }
);
/*!
  * shared v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const Ke = typeof window < "u", de = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), qr = (e, t, n) => Jr({ l: e, k: t, s: n }), Jr = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), X = (e) => typeof e == "number" && isFinite(e), $n = (e) => Vt(e) === "[object Date]", Xe = (e) => Vt(e) === "[object RegExp]", xt = (e) => $(e) && Object.keys(e).length === 0, G = Object.assign, Qr = Object.create, w = (e = null) => Qr(e);
let Jt;
const qe = () => Jt || (Jt = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : w()), Zr = Object.prototype.hasOwnProperty;
function te(e, t) {
  return Zr.call(e, t);
}
function K(e, t) {
  const n = e[t];
  return te(e, t) ? n : void 0;
}
function jn(e) {
  return te(Object.prototype, e);
}
const V = Array.isArray, F = (e) => typeof e == "function", C = (e) => typeof e == "string", x = (e) => typeof e == "boolean", A = (e) => e !== null && typeof e == "object", zr = (e) => A(e) && F(e.then) && F(e.catch), Hn = Object.prototype.toString, Vt = (e) => Hn.call(e), $ = (e) => Vt(e) === "[object Object]", Yn = (e) => e == null ? "" : V(e) || $(e) && e.toString === Hn ? JSON.stringify(e, null, 2) : String(e);
function $t(e, t = "") {
  return e.reduce((n, r, a) => a === 0 ? n + r : n + t + r, "");
}
function eo(e, t) {
  typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
function Je(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function to(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Kn = /^javascript:/i, no = /^data:/i, ro = /^(?:href|xlink:href|src|data|action|formaction)$/i, oo = /^use$/i, ao = /^(?:href|xlink:href)$/i, Xn = /&#(?:x([0-9a-f]+)|(\d+));?/gi, so = /&(?:Tab|NewLine);/g, co = /&colon;?/gi, lo = /[\u0000-\u0020\u007f-\u009f]/g, io = /^on\w/i, uo = /^srcdoc$/i, fo = /^(?:base|animate|set|script|plaintext)$/i, mo = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, bt = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, ht = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, Ue = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function Gn(e, t, n) {
  const r = t || n;
  if (!r)
    return e;
  const a = Number.parseInt(r, t ? 16 : 10);
  return a <= 127 ? String.fromCharCode(a) : e;
}
function Bn(e) {
  return e.replace(Xn, Gn).replace(so, "").replace(co, ":").replace(lo, "");
}
function _o(e) {
  return Kn.test(Bn(e));
}
function po(e) {
  const t = /url\s*\(/gi;
  let n = "", r = 0, a;
  for (; (a = t.exec(e)) !== null; ) {
    const o = a.index, c = t.lastIndex - 1;
    let l = c + 1, u = 1, f = null;
    for (; l < e.length; l++) {
      const y = e[l];
      if (f) {
        y === f && (f = null);
        continue;
      }
      if (y === '"' || y === "'")
        f = y;
      else if (y === "(")
        u++;
      else if (y === ")" && (u--, u === 0))
        break;
    }
    if (u !== 0)
      break;
    const p = e.slice(c + 1, l).trim(), h = p.startsWith('"') && p.endsWith('"') || p.startsWith("'") && p.endsWith("'") ? p.slice(1, -1).trim() : p;
    n += e.slice(r, o), n += _o(h) ? "url(about:blank)" : e.slice(o, l + 1), r = l + 1;
  }
  return n + e.slice(r);
}
function qn(e, t, n = "") {
  if (ro.test(e)) {
    const a = Bn(t);
    if (Kn.test(a) || no.test(a) && ao.test(e) && oo.test(n))
      return "about:blank";
  }
  const r = e.toLowerCase() === "style" ? po(t) : t;
  return to(r);
}
function ge(e) {
  return e.replace(/</g, "&lt;");
}
function go(e, t, n, r, a) {
  let o = t;
  if (io.test(t) ? (a.eventHandler = !0, o = `&#111;n${t.slice(2)}`) : uo.test(t) && (a.srcdoc = !0, o = `&#115;${t.slice(1)}`), n === void 0)
    return o;
  const c = r || "";
  return `${o}=${c}${qn(t, n, e)}${c}`;
}
const oe = 0, Qt = 1, Zt = 2, bo = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, ho = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, Eo = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, Lo = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, yo = /^(?:foreignobject|desc|title)$/, No = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, Jn = /^(?:mi|mo|mn|ms|mtext)$/, Oo = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Ct(e) {
  return e.replace(/[A-Z]+/g, (t) => t.toLowerCase());
}
function To(e, t) {
  return !!e && e.namespace !== oe && (!e.integration || Jn.test(e.name) && (t === "mglyph" || t === "malignmark")) && !(e.name === "annotation-xml" && t === "svg");
}
function Io(e, t) {
  return ho.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
}
function jt(e, t, n) {
  let r = "";
  for (let a = e.length - 1; a >= t; a--) {
    const o = e[a];
    o.namespace === oe && o.name === "form" ? n[o.part] = ge(n[o.part]) : r += `</${o.name}>`;
  }
  return e.length = t, r;
}
function Qn(e, t) {
  let n = e.length;
  for (; n > 0 && e[n - 1].namespace !== oe && !e[n - 1].integration; )
    n--;
  return jt(e, n, t);
}
function Co(e, t, n, r, a, o) {
  const c = t.length + 1;
  let l = "";
  const u = e[e.length - 1];
  if (To(u, n)) {
    if (!Io(n, r)) {
      const f = u.namespace === Zt && n === "annotation-xml" ? qn("encoding", r.get("encoding") || "").replace(Xn, Gn) : "";
      if (f.includes("&")) {
        o.encoding = !0;
        return;
      }
      return a || e.push({
        name: n,
        namespace: u.namespace,
        integration: u.namespace === Qt ? yo.test(n) : Jn.test(n) || Oo.test(f),
        part: c
      }), l;
    }
    l = Qn(e, t);
  }
  if (Eo.test(n))
    for (let f = e.length - 1; f >= 0; f--) {
      const p = e[f];
      if (p.namespace === oe ? Lo.test(p.name) : p.integration)
        break;
      if (p.namespace === oe && p.name === "p") {
        l += jt(e, f, t);
        break;
      }
    }
  if (!No.test(n))
    return n === "svg" || n === "math" ? a || e.push({
      name: n,
      namespace: n === "svg" ? Qt : Zt,
      integration: !1,
      part: c
    }) : bo.test(n) || e.push({ name: n, namespace: oe, integration: !1, part: c }), l;
}
function So(e, t, n) {
  let r = "";
  (n === "p" || n === "br") && (r = Qn(e, t));
  let a = e.length - 1;
  for (; a >= 0 && e[a].namespace !== oe && e[a].name !== n; )
    a--;
  if (!(a >= 0 && e[a].namespace !== oe)) for (; a >= 0 && !(e[a].namespace === oe && e[a].name === n); )
    a--;
  return a < 0 ? n === "br" || n === "p" ? r : void 0 : (r += jt(e, a + 1, t), e.length = a, r);
}
function Zn(e, t, n) {
  bt.lastIndex = t;
  const r = bt.exec(e);
  if (!r)
    return;
  const [, a, o] = r;
  let c = r[0];
  const l = /* @__PURE__ */ new Map();
  let u;
  for (ht.lastIndex = bt.lastIndex; u = ht.exec(e); ) {
    const [f, p, h, y, N, P, T, v] = u;
    if (h) {
      const d = ht.lastIndex;
      return [
        a ? e.slice(t, d) : c + f,
        o,
        d,
        !a && p.endsWith("/"),
        l
      ];
    }
    if (N && !T)
      break;
    if (!a) {
      const d = N ? P : v, g = Ct(y);
      l.has(g) || l.set(g, d || ""), c += p + go(o, y, d, N, n);
    }
  }
  return [c, o, -1, !1, l];
}
function vo(e, t, n) {
  for (let r = e.indexOf("</", t); r !== -1; r = e.indexOf("</", r + 2)) {
    const a = Zn(e, r, {});
    if (a && a[1].toLowerCase() === n.toLowerCase())
      return a[2] === -1 ? -1 : r;
  }
  return -1;
}
function Po(e) {
  const t = {}, n = [], r = [];
  let a = 0, o;
  for (; (o = e.indexOf("<", a)) !== -1; ) {
    n.push(e.slice(a, o)), a = o + 1;
    const c = Zn(e, o, t);
    if (c) {
      const [l, u, f, p, h] = c;
      if (f === -1) {
        t.unclosed = !0, n.push(ge(e.slice(o))), a = e.length;
        break;
      }
      if (a = f, l[1] === "/") {
        const y = So(r, n, Ct(u));
        y === void 0 ? t.closed = !0 : (y && (t.closed = !0), n.push(y + l));
      } else if (fo.test(u))
        t.element = !0, n.push(ge(l));
      else {
        let y = "", N = l, P = p;
        if (mo.test(u)) {
          const v = vo(e, f, u);
          if (v === -1) {
            t.unclosed = !0, n.push(ge(l));
            continue;
          }
          y = ge(e.slice(f, v)), a = v, p && (t.selfClosing = !0, N = l.replace(/\/+>$/, ">"), P = !1);
        }
        const T = Co(r, n, Ct(u), h, P, t);
        T === void 0 ? (t.closed = !0, n.push(ge(l) + y)) : n.push(T, N + y);
      }
      continue;
    }
    if (Ue.lastIndex = o, Ue.test(e)) {
      n.push(e.slice(o, Ue.lastIndex)), a = Ue.lastIndex;
      continue;
    }
    e.startsWith("<!--", o) && (t.unclosed = !0), n.push("&lt;");
  }
  n.push(e.slice(a));
  for (let c = r.length - 1; c >= 0; c--) {
    const l = r[c];
    t.closed = !0, l.namespace === oe && l.name === "form" ? n[l.part] = ge(n[l.part]) : n.push(`</${l.name}>`);
  }
  return n.join("");
}
const zt = (e) => !A(e) || V(e);
function He(e, t) {
  if (zt(e) || zt(t) || t === Object.prototype)
    throw new Error("Invalid value");
  const n = [{ src: e, des: t }];
  for (; n.length; ) {
    const { src: r, des: a } = n.pop();
    Object.keys(r).forEach((o) => {
      if (o === "__proto__")
        return;
      const c = r[o];
      if (V(c)) {
        const l = [];
        l.length = c.length, a[o] = l, n.push({ src: c, des: l });
      } else A(c) ? ((!A(a[o]) || V(a[o])) && (a[o] = w()), n.push({ src: c, des: a[o] })) : a[o] = c;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function ko(e, t, n) {
  return { line: e, column: t, offset: n };
}
function St(e, t, n) {
  return { start: e, end: t };
}
const D = {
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
}, Ao = 17;
function Qe(e, t, n = {}) {
  const { domain: r, messages: a, args: o } = n, c = e, l = new SyntaxError(String(c));
  return l.code = e, t && (l.location = t), l.domain = r, l;
}
function Ro(e) {
  throw e;
}
const ae = " ", Do = "\r", Q = `
`, wo = "\u2028", Mo = "\u2029";
function Fo(e) {
  const t = e;
  let n = 0, r = 1, a = 1, o = 0;
  const c = (L) => t[L] === Do && t[L + 1] === Q, l = (L) => t[L] === Q, u = (L) => t[L] === Mo, f = (L) => t[L] === wo, p = (L) => c(L) || l(L) || u(L) || f(L), h = () => n, y = () => r, N = () => a, P = () => o, T = (L) => c(L) || u(L) || f(L) ? Q : t[L], v = () => T(n), d = () => T(n + o);
  function g() {
    return o = 0, p(n) && (r++, a = 0), c(n) && n++, n++, a++, t[n];
  }
  function S() {
    return c(n + o) && o++, o++, t[n + o];
  }
  function b() {
    n = 0, r = 1, a = 1, o = 0;
  }
  function k(L = 0) {
    o = L;
  }
  function O() {
    const L = n + o;
    for (; L !== n; )
      g();
    o = 0;
  }
  return {
    index: h,
    line: y,
    column: N,
    peekOffset: P,
    charAt: T,
    currentChar: v,
    currentPeek: d,
    next: g,
    peek: S,
    reset: b,
    resetPeek: k,
    skipToPeek: O
  };
}
const se = void 0, en = "	", tn = "'", Uo = "tokenizer";
function Wo(e, t = {}) {
  const n = t.location !== !1, r = Fo(e), a = () => r.index(), o = () => ko(r.line(), r.column(), r.index()), c = o(), l = a(), u = {
    currentType: 13,
    offset: l,
    startLoc: c,
    endLoc: c,
    lastType: 13,
    lastOffset: l,
    lastStartLoc: c,
    lastEndLoc: c,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, f = () => u, { onError: p } = t;
  function h(s, i, _, ...I) {
    const W = f();
    if (i.column += _, i.offset += _, p) {
      const J = n ? St(W.startLoc, i) : null, Ne = Qe(s, J, {
        domain: Uo,
        args: I
      });
      p(Ne);
    }
  }
  function y(s, i, _) {
    s.endLoc = o(), s.currentType = i;
    const I = { type: i };
    return n && (I.loc = St(s.startLoc, s.endLoc)), _ != null && (I.value = _), I;
  }
  const N = (s) => y(
    s,
    13
    /* TokenTypes.EOF */
  );
  function P(s, i) {
    return s.currentChar() === i ? (s.next(), i) : (h(D.EXPECTED_TOKEN, o(), 0, i), "");
  }
  function T(s) {
    let i = "";
    for (; s.currentPeek() === ae || s.currentPeek() === Q; )
      i += s.currentPeek(), s.peek();
    return i;
  }
  function v(s) {
    const i = T(s);
    return s.skipToPeek(), i;
  }
  function d(s) {
    if (s === se)
      return !1;
    const i = s.charCodeAt(0);
    return i >= 97 && i <= 122 || // a-z
    i >= 65 && i <= 90 || // A-Z
    i === 95;
  }
  function g(s) {
    if (s === se)
      return !1;
    const i = s.charCodeAt(0);
    return i >= 48 && i <= 57;
  }
  function S(s, i) {
    const { currentType: _ } = i;
    if (_ !== 2)
      return !1;
    T(s);
    const I = d(s.currentPeek());
    return s.resetPeek(), I;
  }
  function b(s, i) {
    const { currentType: _ } = i;
    if (_ !== 2)
      return !1;
    T(s);
    const I = s.currentPeek() === "-" ? s.peek() : s.currentPeek(), W = g(I);
    return s.resetPeek(), W;
  }
  function k(s, i) {
    const { currentType: _ } = i;
    if (_ !== 2)
      return !1;
    T(s);
    const I = s.currentPeek() === tn;
    return s.resetPeek(), I;
  }
  function O(s, i) {
    const { currentType: _ } = i;
    if (_ !== 7)
      return !1;
    T(s);
    const I = s.currentPeek() === ".";
    return s.resetPeek(), I;
  }
  function L(s, i) {
    const { currentType: _ } = i;
    if (_ !== 8)
      return !1;
    T(s);
    const I = d(s.currentPeek());
    return s.resetPeek(), I;
  }
  function R(s, i) {
    const { currentType: _ } = i;
    if (!(_ === 7 || _ === 11))
      return !1;
    T(s);
    const I = s.currentPeek() === ":";
    return s.resetPeek(), I;
  }
  function U(s, i) {
    const { currentType: _ } = i;
    if (_ !== 9)
      return !1;
    const W = (() => {
      for (; s.currentPeek() === Q; )
        s.peek();
      const J = s.currentPeek();
      return J === "{" ? d(s.peek()) : J === "@" || J === "|" || J === ":" || J === "." || J === ae || !J ? !1 : j(s, !1);
    })();
    return s.resetPeek(), W;
  }
  function H(s) {
    T(s);
    const i = s.currentPeek() === "|";
    return s.resetPeek(), i;
  }
  function j(s, i = !0) {
    let _ = !1, I = s.currentPeek();
    for (; I === ae || I === Q; )
      _ = !0, s.peek(), I = s.currentPeek();
    let W = !0;
    return I === "{" || I === "@" || !I ? W = _ : I === "|" && (W = !_), i && s.resetPeek(), W;
  }
  function M(s, i) {
    const _ = s.currentChar();
    return _ === se ? se : i(_) ? (s.next(), _) : null;
  }
  function ee(s) {
    const i = s.charCodeAt(0);
    return i >= 97 && i <= 122 || // a-z
    i >= 65 && i <= 90 || // A-Z
    i >= 48 && i <= 57 || // 0-9
    i === 95 || // _
    i === 36;
  }
  function pe(s) {
    return M(s, ee);
  }
  function Ee(s) {
    const i = s.charCodeAt(0);
    return i >= 97 && i <= 122 || // a-z
    i >= 65 && i <= 90 || // A-Z
    i >= 48 && i <= 57 || // 0-9
    i === 95 || // _
    i === 36 || // $
    i === 45;
  }
  function et(s) {
    return M(s, Ee);
  }
  function tt(s) {
    const i = s.charCodeAt(0);
    return i >= 48 && i <= 57;
  }
  function nt(s) {
    return M(s, tt);
  }
  function rt(s) {
    const i = s.charCodeAt(0);
    return i >= 48 && i <= 57 || // 0-9
    i >= 65 && i <= 70 || // A-F
    i >= 97 && i <= 102;
  }
  function ot(s) {
    return M(s, rt);
  }
  function ne(s) {
    let i = "", _ = "";
    for (; i = nt(s); )
      _ += i;
    return _;
  }
  function De(s) {
    let i = "";
    for (; ; ) {
      const _ = s.currentChar();
      if (_ === "\\") {
        const I = s.peek();
        I === "{" || I === "}" || I === "@" || I === "|" || I === "\\" ? (i += _ + I, s.next(), s.next()) : (s.resetPeek(), i += _, s.next());
      } else {
        if (_ === "{" || _ === "}" || _ === "@" || _ === "|" || !_)
          break;
        if (_ === ae || _ === Q)
          if (j(s)) {
            let I = _;
            do
              i += I, s.next(), I = s.currentChar();
            while (I === ae || I === Q);
          } else {
            if (H(s))
              break;
            i += _, s.next();
          }
        else
          i += _, s.next();
      }
    }
    return i;
  }
  function at(s) {
    v(s);
    let i = "", _ = "";
    for (; i = et(s); )
      _ += i;
    const I = s.currentChar();
    if (I && I !== "}" && I !== se && I !== ae && I !== Q && I !== "　") {
      const W = Me(s);
      return h(D.INVALID_TOKEN_IN_PLACEHOLDER, o(), 0, _ + W), _ + W;
    }
    return s.currentChar() === se && h(D.UNTERMINATED_CLOSING_BRACE, o(), 0), _;
  }
  function st(s) {
    v(s);
    let i = "";
    return s.currentChar() === "-" ? (s.next(), i += `-${ne(s)}`) : i += ne(s), s.currentChar() === se && h(D.UNTERMINATED_CLOSING_BRACE, o(), 0), i;
  }
  function ct(s) {
    return s !== tn && s !== Q;
  }
  function lt(s) {
    v(s), P(s, "'");
    let i = "", _ = "";
    for (; i = M(s, ct); )
      i === "\\" ? _ += Bt(s) : _ += i;
    const I = s.currentChar();
    return I === Q || I === se ? (h(D.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, o(), 0), I === Q && (s.next(), P(s, "'")), _) : (P(s, "'"), _);
  }
  function Bt(s) {
    const i = s.currentChar();
    switch (i) {
      case "\\":
      case "'":
        return s.next(), `\\${i}`;
      case "u":
        return we(s, i, 4);
      case "U":
        return we(s, i, 6);
      default:
        return h(D.UNKNOWN_ESCAPE_SEQUENCE, o(), 0, i), "";
    }
  }
  function we(s, i, _) {
    P(s, i);
    let I = "";
    for (let W = 0; W < _; W++) {
      const J = ot(s);
      if (!J) {
        h(D.INVALID_UNICODE_ESCAPE_SEQUENCE, o(), 0, `\\${i}${I}${s.currentChar()}`);
        break;
      }
      I += J;
    }
    return `\\${i}${I}`;
  }
  function it(s) {
    return s !== "{" && s !== "}" && s !== ae && s !== Q;
  }
  function Me(s) {
    v(s);
    let i = "", _ = "";
    for (; i = M(s, it); )
      _ += i;
    return _;
  }
  function ut(s) {
    let i = "", _ = "";
    for (; i = pe(s); )
      _ += i;
    return _;
  }
  function ft(s) {
    return !(s === "{" || s === "@" || s === "|" || s === "(" || s === ")" || s === ae || s === en || s === Q);
  }
  function Fe(s) {
    for (; s.currentChar() === en; )
      s.next();
    let i = "", _;
    for (; (_ = s.currentChar()) && ft(_); )
      i += _, s.next();
    return i;
  }
  function Se(s) {
    v(s);
    const i = P(
      s,
      "|"
      /* TokenChars.Pipe */
    );
    return v(s), i;
  }
  function ve(s, i) {
    let _ = null;
    switch (s.currentChar()) {
      case "{":
        return i.braceNest >= 1 && h(D.NOT_ALLOW_NEST_PLACEHOLDER, o(), 0), s.next(), _ = y(
          i,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), v(s), i.braceNest++, _;
      case "}":
        return i.braceNest > 0 && i.currentType === 2 && h(D.EMPTY_PLACEHOLDER, o(), 0), s.next(), _ = y(
          i,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), i.braceNest--, i.braceNest > 0 && v(s), i.inLinked && i.braceNest === 0 && (i.inLinked = !1), _;
      case "@":
        return i.braceNest > 0 && h(D.UNTERMINATED_CLOSING_BRACE, o(), 0), _ = Le(s, i) || N(i), i.braceNest = 0, _;
      default: {
        let W = !0, J = !0, Ne = !0;
        if (H(s))
          return i.braceNest > 0 && h(D.UNTERMINATED_CLOSING_BRACE, o(), 0), _ = y(i, 1, Se(s)), i.braceNest = 0, i.inLinked = !1, _;
        if (i.braceNest > 0 && (i.currentType === 4 || i.currentType === 5 || i.currentType === 6))
          return h(D.UNTERMINATED_CLOSING_BRACE, o(), 0), i.braceNest = 0, ye(s, i);
        if (W = S(s, i))
          return _ = y(i, 4, at(s)), v(s), _;
        if (J = b(s, i))
          return _ = y(i, 5, st(s)), v(s), _;
        if (Ne = k(s, i))
          return _ = y(i, 6, lt(s)), v(s), _;
        if (!W && !J && !Ne)
          return _ = y(i, 12, Me(s)), h(D.INVALID_TOKEN_IN_PLACEHOLDER, o(), 0, _.value), v(s), _;
        break;
      }
    }
    return _;
  }
  function Le(s, i) {
    const { currentType: _ } = i;
    let I = null;
    const W = s.currentChar();
    switch ((_ === 7 || _ === 8 || _ === 11 || _ === 9) && (W === Q || W === ae) && h(D.INVALID_LINKED_FORMAT, o(), 0), W) {
      case "@":
        return s.next(), I = y(
          i,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), i.inLinked = !0, I;
      case ".":
        return v(s), s.next(), y(
          i,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return v(s), s.next(), y(
          i,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return H(s) ? (I = y(i, 1, Se(s)), i.braceNest = 0, i.inLinked = !1, I) : O(s, i) || R(s, i) ? (v(s), Le(s, i)) : L(s, i) ? (v(s), y(i, 11, ut(s))) : U(s, i) ? (v(s), W === "{" ? ve(s, i) || I : y(i, 10, Fe(s))) : (_ === 7 && h(D.INVALID_LINKED_FORMAT, o(), 0), i.braceNest = 0, i.inLinked = !1, ye(s, i));
    }
  }
  function ye(s, i) {
    let _ = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (i.braceNest > 0)
      return ve(s, i) || N(i);
    if (i.inLinked)
      return Le(s, i) || N(i);
    switch (s.currentChar()) {
      case "{":
        return ve(s, i) || N(i);
      case "}":
        return h(D.UNBALANCED_CLOSING_BRACE, o(), 0), s.next(), y(
          i,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Le(s, i) || N(i);
      default: {
        if (H(s))
          return _ = y(i, 1, Se(s)), i.braceNest = 0, i.inLinked = !1, _;
        if (j(s))
          return y(i, 0, De(s));
        break;
      }
    }
    return _;
  }
  function dt() {
    const { currentType: s, offset: i, startLoc: _, endLoc: I } = u;
    return u.lastType = s, u.lastOffset = i, u.lastStartLoc = _, u.lastEndLoc = I, u.offset = a(), u.startLoc = o(), r.currentChar() === se ? y(
      u,
      13
      /* TokenTypes.EOF */
    ) : ye(r, u);
  }
  return {
    nextToken: dt,
    currentOffset: a,
    currentPosition: o,
    context: f
  };
}
const xo = "parser", Vo = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, $o = /\\([\\@{}|])/g;
function jo(e, t) {
  return t;
}
function Ho(e, t, n) {
  switch (e) {
    case "\\\\":
      return "\\";
    // eslint-disable-next-line no-useless-escape
    case "\\'":
      return "'";
    default: {
      const r = parseInt(t || n, 16);
      return r <= 55295 || r >= 57344 ? String.fromCodePoint(r) : "�";
    }
  }
}
function Yo(e = {}) {
  const t = e.location !== !1, { onError: n } = e;
  function r(d, g, S, b, ...k) {
    const O = d.currentPosition();
    if (O.offset += b, O.column += b, n) {
      const L = t ? St(S, O) : null, R = Qe(g, L, {
        domain: xo,
        args: k
      });
      n(R);
    }
  }
  function a(d, g, S) {
    const b = { type: d };
    return t && (b.start = g, b.end = g, b.loc = { start: S, end: S }), b;
  }
  function o(d, g, S, b) {
    t && (d.end = g, d.loc && (d.loc.end = S));
  }
  function c(d, g) {
    const S = d.context(), b = a(3, S.offset, S.startLoc);
    return b.value = g.replace($o, jo), o(b, d.currentOffset(), d.currentPosition()), b;
  }
  function l(d, g) {
    const S = d.context(), { lastOffset: b, lastStartLoc: k } = S, O = a(5, b, k);
    return O.index = parseInt(g, 10), d.nextToken(), o(O, d.currentOffset(), d.currentPosition()), O;
  }
  function u(d, g) {
    const S = d.context(), { lastOffset: b, lastStartLoc: k } = S, O = a(4, b, k);
    return O.key = g, d.nextToken(), o(O, d.currentOffset(), d.currentPosition()), O;
  }
  function f(d, g) {
    const S = d.context(), { lastOffset: b, lastStartLoc: k } = S, O = a(9, b, k);
    return O.value = g.replace(Vo, Ho), d.nextToken(), o(O, d.currentOffset(), d.currentPosition()), O;
  }
  function p(d) {
    const g = d.nextToken(), S = d.context(), { lastOffset: b, lastStartLoc: k } = S, O = a(8, b, k);
    return g.type !== 11 ? (r(d, D.UNEXPECTED_EMPTY_LINKED_MODIFIER, S.lastStartLoc, 0), O.value = "", o(O, b, k), {
      nextConsumeToken: g,
      node: O
    }) : (g.value == null && r(d, D.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, re(g)), O.value = g.value || "", o(O, d.currentOffset(), d.currentPosition()), {
      node: O
    });
  }
  function h(d, g) {
    const S = d.context(), b = a(7, S.offset, S.startLoc);
    return b.value = g, o(b, d.currentOffset(), d.currentPosition()), b;
  }
  function y(d) {
    const g = d.context(), S = a(6, g.offset, g.startLoc);
    let b = d.nextToken();
    if (b.type === 8) {
      const k = p(d);
      S.modifier = k.node, b = k.nextConsumeToken || d.nextToken();
    }
    switch (b.type !== 9 && r(d, D.UNEXPECTED_LEXICAL_ANALYSIS, g.lastStartLoc, 0, re(b)), b = d.nextToken(), b.type === 2 && (b = d.nextToken()), b.type) {
      case 10:
        b.value == null && r(d, D.UNEXPECTED_LEXICAL_ANALYSIS, g.lastStartLoc, 0, re(b)), S.key = h(d, b.value || "");
        break;
      case 4:
        b.value == null && r(d, D.UNEXPECTED_LEXICAL_ANALYSIS, g.lastStartLoc, 0, re(b)), S.key = u(d, b.value || "");
        break;
      case 5:
        b.value == null && r(d, D.UNEXPECTED_LEXICAL_ANALYSIS, g.lastStartLoc, 0, re(b)), S.key = l(d, b.value || "");
        break;
      case 6:
        b.value == null && r(d, D.UNEXPECTED_LEXICAL_ANALYSIS, g.lastStartLoc, 0, re(b)), S.key = f(d, b.value || "");
        break;
      default: {
        r(d, D.UNEXPECTED_EMPTY_LINKED_KEY, g.lastStartLoc, 0);
        const k = d.context(), O = a(7, k.offset, k.startLoc);
        return O.value = "", o(O, k.offset, k.startLoc), S.key = O, o(S, k.offset, k.startLoc), {
          nextConsumeToken: b,
          node: S
        };
      }
    }
    return o(S, d.currentOffset(), d.currentPosition()), {
      node: S
    };
  }
  function N(d) {
    const g = d.context(), S = g.currentType === 1 ? d.currentOffset() : g.offset, b = g.currentType === 1 ? g.endLoc : g.startLoc, k = a(2, S, b);
    k.items = [];
    let O = null;
    do {
      const U = O || d.nextToken();
      switch (O = null, U.type) {
        case 0:
          U.value == null && r(d, D.UNEXPECTED_LEXICAL_ANALYSIS, g.lastStartLoc, 0, re(U)), k.items.push(c(d, U.value || ""));
          break;
        case 5:
          U.value == null && r(d, D.UNEXPECTED_LEXICAL_ANALYSIS, g.lastStartLoc, 0, re(U)), k.items.push(l(d, U.value || ""));
          break;
        case 4:
          U.value == null && r(d, D.UNEXPECTED_LEXICAL_ANALYSIS, g.lastStartLoc, 0, re(U)), k.items.push(u(d, U.value || ""));
          break;
        case 6:
          U.value == null && r(d, D.UNEXPECTED_LEXICAL_ANALYSIS, g.lastStartLoc, 0, re(U)), k.items.push(f(d, U.value || ""));
          break;
        case 7: {
          const H = y(d);
          k.items.push(H.node), O = H.nextConsumeToken || null;
          break;
        }
      }
    } while (g.currentType !== 13 && g.currentType !== 1);
    const L = g.currentType === 1 ? g.lastOffset : d.currentOffset(), R = g.currentType === 1 ? g.lastEndLoc : d.currentPosition();
    return o(k, L, R), k;
  }
  function P(d, g, S, b) {
    const k = d.context();
    let O = b.items.length === 0;
    const L = a(1, g, S);
    L.cases = [], L.cases.push(b);
    do {
      const R = N(d);
      O || (O = R.items.length === 0), L.cases.push(R);
    } while (k.currentType !== 13);
    return O && r(d, D.MUST_HAVE_MESSAGES_IN_PLURAL, S, 0), o(L, d.currentOffset(), d.currentPosition()), L;
  }
  function T(d) {
    const g = d.context(), { offset: S, startLoc: b } = g, k = N(d);
    return g.currentType === 13 ? k : P(d, S, b, k);
  }
  function v(d) {
    const g = Wo(d, G({}, e)), S = g.context(), b = a(0, S.offset, S.startLoc);
    return t && b.loc && (b.loc.source = d), b.body = T(g), e.onCacheKey && (b.cacheKey = e.onCacheKey(d)), S.currentType !== 13 && r(g, D.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, d[S.offset] || ""), o(b, g.currentOffset(), g.currentPosition()), b;
  }
  return { parse: v };
}
function re(e) {
  if (e.type === 13)
    return "EOF";
  const t = (e.value || "").replace(/\r?\n/gu, "\\n");
  return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function Ko(e, t = {}) {
  const n = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => n, helper: (o) => (n.helpers.add(o), o) };
}
function nn(e, t) {
  for (let n = 0; n < e.length; n++)
    Ht(e[n], t);
}
function Ht(e, t) {
  switch (e.type) {
    case 1:
      nn(e.cases, t), t.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      nn(e.items, t);
      break;
    case 6: {
      Ht(e.key, t), t.helper(
        "linked"
        /* HelperNameMap.LINKED */
      ), t.helper(
        "type"
        /* HelperNameMap.TYPE */
      );
      break;
    }
    case 5:
      t.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), t.helper(
        "list"
        /* HelperNameMap.LIST */
      );
      break;
    case 4:
      t.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), t.helper(
        "named"
        /* HelperNameMap.NAMED */
      );
      break;
  }
}
function Xo(e, t = {}) {
  const n = Ko(e);
  n.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && Ht(e.body, n);
  const r = n.context();
  e.helpers = Array.from(r.helpers);
}
function Go(e) {
  const t = e.body;
  return t.type === 2 ? rn(t) : t.cases.forEach((n) => rn(n)), e;
}
function rn(e) {
  if (e.items.length === 1) {
    const t = e.items[0];
    (t.type === 3 || t.type === 9) && (e.static = t.value, delete t.value);
  } else {
    const t = [];
    for (let n = 0; n < e.items.length; n++) {
      const r = e.items[n];
      if (!(r.type === 3 || r.type === 9) || r.value == null)
        break;
      t.push(r.value);
    }
    if (t.length === e.items.length) {
      e.static = $t(t);
      for (let n = 0; n < e.items.length; n++) {
        const r = e.items[n];
        (r.type === 3 || r.type === 9) && delete r.value;
      }
    }
  }
}
function Te(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const t = e;
      Te(t.body), t.b = t.body, delete t.body;
      break;
    }
    case 1: {
      const t = e, n = t.cases;
      for (let r = 0; r < n.length; r++)
        Te(n[r]);
      t.c = n, delete t.cases;
      break;
    }
    case 2: {
      const t = e, n = t.items;
      for (let r = 0; r < n.length; r++)
        Te(n[r]);
      t.i = n, delete t.items, t.static && (t.s = t.static, delete t.static);
      break;
    }
    case 3:
    case 9:
    case 8:
    case 7: {
      const t = e;
      t.value && (t.v = t.value, delete t.value);
      break;
    }
    case 6: {
      const t = e;
      Te(t.key), t.k = t.key, delete t.key, t.modifier && (Te(t.modifier), t.m = t.modifier, delete t.modifier);
      break;
    }
    case 5: {
      const t = e;
      t.i = t.index, delete t.index;
      break;
    }
    case 4: {
      const t = e;
      t.k = t.key, delete t.key;
      break;
    }
  }
  delete e.type;
}
function Bo(e, t) {
  const { filename: n, breakLineCode: r, needIndent: a } = t, o = t.location !== !1, c = {
    filename: n,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: r,
    needIndent: a,
    indentLevel: 0
  };
  o && e.loc && (c.source = e.loc.source);
  const l = () => c;
  function u(T, v) {
    c.code += T;
  }
  function f(T, v = !0) {
    const d = v ? r : "";
    u(a ? d + "  ".repeat(T) : d);
  }
  function p(T = !0) {
    const v = ++c.indentLevel;
    T && f(v);
  }
  function h(T = !0) {
    const v = --c.indentLevel;
    T && f(v);
  }
  function y() {
    f(c.indentLevel);
  }
  return {
    context: l,
    push: u,
    indent: p,
    deindent: h,
    newline: y,
    helper: (T) => `_${T}`,
    needIndent: () => c.needIndent
  };
}
function qo(e, t) {
  const { helper: n } = e;
  e.push(`${n(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), Ce(e, t.key), t.modifier ? (e.push(", "), Ce(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function Jo(e, t) {
  const { helper: n, needIndent: r } = e;
  e.push(`${n(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(r());
  const a = t.items.length;
  for (let o = 0; o < a && (Ce(e, t.items[o]), o !== a - 1); o++)
    e.push(", ");
  e.deindent(r()), e.push("])");
}
function Qo(e, t) {
  const { helper: n, needIndent: r } = e;
  if (t.cases.length > 1) {
    e.push(`${n(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(r());
    const a = t.cases.length;
    for (let o = 0; o < a && (Ce(e, t.cases[o]), o !== a - 1); o++)
      e.push(", ");
    e.deindent(r()), e.push("])");
  }
}
function Zo(e, t) {
  t.body ? Ce(e, t.body) : e.push("null");
}
function Ce(e, t) {
  const { helper: n } = e;
  switch (t.type) {
    case 0:
      Zo(e, t);
      break;
    case 1:
      Qo(e, t);
      break;
    case 2:
      Jo(e, t);
      break;
    case 6:
      qo(e, t);
      break;
    case 8:
      e.push(JSON.stringify(t.value), t);
      break;
    case 7:
      e.push(JSON.stringify(t.value), t);
      break;
    case 5:
      e.push(`${n(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${n(
        "list"
        /* HelperNameMap.LIST */
      )}(${t.index}))`, t);
      break;
    case 4:
      e.push(`${n(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${n(
        "named"
        /* HelperNameMap.NAMED */
      )}(${JSON.stringify(t.key)}))`, t);
      break;
    case 9:
      e.push(JSON.stringify(t.value), t);
      break;
    case 3:
      e.push(JSON.stringify(t.value), t);
      break;
  }
}
const zo = (e, t = {}) => {
  const n = C(t.mode) ? t.mode : "normal", r = C(t.filename) ? t.filename : "message.intl";
  t.sourceMap;
  const a = t.breakLineCode != null ? t.breakLineCode : n === "arrow" ? ";" : `
`, o = t.needIndent ? t.needIndent : n !== "arrow", c = e.helpers || [], l = Bo(e, {
    filename: r,
    breakLineCode: a,
    needIndent: o
  });
  l.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), l.indent(o), c.length > 0 && (l.push(`const { ${$t(c.map((p) => `${p}: _${p}`), ", ")} } = ctx`), l.newline()), l.push("return "), Ce(l, e), l.deindent(o), l.push("}"), delete e.helpers;
  const { code: u, map: f } = l.context();
  return {
    ast: e,
    code: u,
    map: f ? f.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function ea(e, t = {}) {
  const n = G({}, t), r = !!n.jit, a = !!n.minify, o = n.optimize == null ? !0 : n.optimize, l = Yo(n).parse(e);
  return r ? (o && Go(l), a && Te(l), { ast: l, code: "" }) : (Xo(l, n), zo(l, n));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function ta() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (qe().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function he(e) {
  return A(e) && Ze(e) === 0 && (te(e, "b") || te(e, "body"));
}
const zn = ["b", "body"];
function er(e) {
  return me(e, zn);
}
const tr = ["c", "cases"];
function na(e) {
  return me(e, tr, []);
}
const nr = ["s", "static"];
function rr(e) {
  return me(e, nr);
}
const or = ["i", "items"];
function ra(e) {
  return me(e, or, []);
}
const ar = ["t", "type"];
function Ze(e) {
  return me(e, ar);
}
const sr = ["v", "value"];
function We(e, t) {
  const n = me(e, sr);
  if (n != null)
    return n;
  throw Pe(t);
}
const cr = ["m", "modifier"];
function oa(e) {
  return me(e, cr);
}
const lr = ["k", "key"];
function aa(e) {
  const t = me(e, lr);
  if (t)
    return t;
  throw Pe(
    6
    /* NodeTypes.Linked */
  );
}
function me(e, t, n) {
  for (let r = 0; r < t.length; r++) {
    const a = t[r];
    if (te(e, a) && e[a] != null)
      return e[a];
  }
  return n;
}
const ir = [
  ...zn,
  ...tr,
  ...nr,
  ...or,
  ...lr,
  ...cr,
  ...sr,
  ...ar,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function Pe(e) {
  return new Error(`unhandled node type: ${e}`);
}
function Et(e) {
  return (n) => sa(n, e);
}
function sa(e, t) {
  const n = er(t);
  if (n == null)
    throw Pe(
      0
      /* NodeTypes.Resource */
    );
  if (Ze(n) === 1) {
    const o = na(n);
    return e.plural(o.reduce((c, l) => [
      ...c,
      on(e, l)
    ], []));
  } else
    return on(e, n);
}
function on(e, t) {
  const n = rr(t);
  if (n != null)
    return e.type === "text" ? n : e.normalize([n]);
  {
    const r = ra(t).reduce((a, o) => [...a, vt(e, o)], []);
    return e.normalize(r);
  }
}
function vt(e, t) {
  const n = Ze(t);
  switch (n) {
    case 3:
      return We(t, n);
    case 9:
      return We(t, n);
    case 4: {
      const r = t;
      if (te(r, "k") && r.k)
        return e.interpolate(e.named(r.k));
      if (te(r, "key") && r.key)
        return e.interpolate(e.named(r.key));
      throw Pe(n);
    }
    case 5: {
      const r = t;
      if (te(r, "i") && X(r.i))
        return e.interpolate(e.list(r.i));
      if (te(r, "index") && X(r.index))
        return e.interpolate(e.list(r.index));
      throw Pe(n);
    }
    case 6: {
      const r = t, a = oa(r), o = aa(r);
      return e.linked(vt(e, o), a ? vt(e, a) : void 0, e.type);
    }
    case 7:
      return We(t, n);
    case 8:
      return We(t, n);
    default:
      throw new Error(`unhandled node on format message part: ${n}`);
  }
}
const ur = /* @__PURE__ */ Symbol("__staticMessage");
let an = w(), sn = /* @__PURE__ */ new Map(), Lt = /* @__PURE__ */ new Map(), cn = [], xe = 0;
const ca = 1e4, la = 256;
function ln(e, t) {
  const n = er(t);
  if (n != null && Ze(n) !== 1) {
    const r = rr(n);
    C(r) && (e[ur] = r);
  }
  return e;
}
function ia(e, t = {}) {
  let n = !1;
  const r = t.onError || Ro;
  return t.onError = (a) => {
    n = !0, r(a);
  }, { ...ea(e, t), detectError: n };
}
// @__NO_SIDE_EFFECTS__
function ua(e, t) {
  if (C(e)) {
    x(t.warnHtmlMessage) && t.warnHtmlMessage;
    const n = t.key === e, a = (n ? Lt : sn).get(e);
    if (a)
      return a;
    const { ast: o, detectError: c } = ia(e, {
      ...t,
      location: !1,
      jit: !0
    }), l = Et(o);
    if (!c) {
      const u = ln(l, o);
      if (!n)
        sn.set(e, u);
      else if (e.length <= la) {
        const f = cn[xe];
        f !== void 0 && Lt.delete(f), Lt.set(e, u), cn[xe] = e, xe = (xe + 1) % ca;
      }
    }
    return l;
  } else {
    if (!he(e))
      return (() => e);
    const n = e.cacheKey;
    if (n) {
      const r = an[n];
      return r || (an[n] = ln(Et(e), e));
    } else
      return Et(e);
  }
}
let ke = null;
function fa(e) {
  ke = e;
}
function da(e, t, n) {
  ke && ke.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: t,
    meta: n
  });
}
const ma = /* @__PURE__ */ _a("function:translate");
function _a(e) {
  return (t) => ke && ke.emit(e, t);
}
const ce = {
  INVALID_ARGUMENT: Ao,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, pa = 24;
function le(e) {
  return Qe(e, null, void 0);
}
function Yt(e, t) {
  return t.locale != null ? fn(t.locale) : fn(e.locale);
}
const un = /* @__PURE__ */ new WeakMap();
function fn(e) {
  if (C(e))
    return e;
  if (F(e)) {
    const t = e.resolvedOnce ? un.get(e) : void 0;
    if (t != null)
      return t;
    if (e.constructor.name === "Function") {
      const n = e();
      if (zr(n))
        throw le(ce.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return e.resolvedOnce && un.set(e, n), n;
    } else
      throw le(ce.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw le(ce.NOT_SUPPORT_LOCALE_TYPE);
}
function ga(e, t, n) {
  return [.../* @__PURE__ */ new Set([
    n,
    ...V(t) ? t : A(t) ? Object.keys(t).filter((r) => r !== "default") : C(t) ? [t] : [n]
  ])];
}
function ba(e, t, n) {
  const r = C(n) ? n : Ge, a = e;
  let o;
  A(t) ? (a.__localeChainObjectCache || (a.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), o = a.__localeChainObjectCache.get(t), o || (o = /* @__PURE__ */ new Map(), a.__localeChainObjectCache.set(t, o))) : (a.__localeChainCache || (a.__localeChainCache = /* @__PURE__ */ new Map()), o = a.__localeChainCache.get(t), o || (o = /* @__PURE__ */ new Map(), a.__localeChainCache.set(t, o)));
  const c = o.get(r);
  if (c)
    return c;
  const l = [];
  let u = [n];
  for (; V(u); )
    u = dn(l, u, t);
  const f = V(t) || !$(t) ? t : t.default ? t.default : null;
  return u = C(f) ? [f] : f, V(u) && dn(l, u, !1), o.set(r, l), l;
}
function dn(e, t, n) {
  let r = !0;
  for (let a = 0; a < t.length && x(r); a++) {
    const o = t[a];
    C(o) && (r = ha(e, t[a], n));
  }
  return r;
}
function ha(e, t, n) {
  let r;
  const a = t.split("-");
  do {
    const o = a.join("-");
    r = Ea(e, o, n), a.splice(-1, 1);
  } while (a.length && r === !0);
  return r;
}
function Ea(e, t, n) {
  let r = !1;
  if (!e.includes(t) && (r = !0, t)) {
    r = t[t.length - 1] !== "!";
    const a = t.replace(/!/g, "");
    e.push(a), (V(n) || $(n)) && n[a] && (r = n[a]);
  }
  return r;
}
const mn = /* @__PURE__ */ new Set(ir), _e = [];
_e[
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
_e[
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
_e[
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
_e[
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
_e[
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
_e[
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
_e[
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
const La = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function ya(e) {
  return La.test(e);
}
function Na(e) {
  const t = e.charCodeAt(0), n = e.charCodeAt(e.length - 1);
  return t === n && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function Oa(e) {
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
function Ta(e) {
  const t = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : ya(t) ? Na(t) : "*" + t;
}
function Ia(e) {
  const t = [];
  let n = -1, r = 0, a = 0, o, c, l, u, f, p, h, y = 0;
  const N = [];
  N[
    0
    /* Actions.APPEND */
  ] = () => {
    c === void 0 ? c = l : c += l;
  }, N[
    1
    /* Actions.PUSH */
  ] = () => {
    c !== void 0 && (t.push(c), c = void 0);
  }, N[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    N[
      0
      /* Actions.APPEND */
    ](), a++;
  }, N[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (a > 0)
      a--, r = 4, N[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (a = 0, c === void 0 || (c = Ta(c), c === !1))
        return !1;
      N[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function P() {
    const T = e[n + 1];
    if (r === 5 && T === "'" || r === 6 && T === '"')
      return n++, l = "\\" + T, N[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; r !== null; ) {
    if (n++, o = e[n], o === "\\" && P())
      continue;
    if (u = Oa(o), h = _e[r], f = h[u] || h.l || 8, f === 8)
      return;
    const T = r;
    if (r = f[0], r === 3 && T !== 3 && (y = n), f[1] !== void 0 && (p = N[f[1]], p)) {
      if (l = o, p() === !1)
        return;
      f[1] === 1 && T === 3 && (t[t.length - 1] = e.slice(y, n));
    }
    if (r === 7)
      return t;
  }
}
const yt = /* @__PURE__ */ new Map(), Ca = 1e4, Sa = 1e3, _n = [];
let Ve = 0;
function va(e, t) {
  return A(e) ? K(e, t) : null;
}
function Pa(e, t) {
  if (!A(e))
    return null;
  let n = yt.get(t);
  if (!n) {
    const u = Ia(t);
    if (u && (n = { keys: u, ast: u.some((f) => mn.has(f)) }, t.length <= Sa)) {
      const f = _n[Ve];
      f !== void 0 && yt.delete(f), yt.set(t, n), _n[Ve] = t, Ve = (Ve + 1) % Ca;
    }
  }
  if (!n)
    return null;
  const { keys: r, ast: a } = n, o = r.length;
  let c = e, l = 0;
  for (; l < o; ) {
    const u = r[l];
    if (a && mn.has(u) && he(c) || !A(c))
      return null;
    const f = K(c, u);
    if (f === void 0 || F(c))
      return null;
    c = f, l++;
  }
  return c;
}
const ka = "11.4.27", ze = -1, Ge = "en-US", Be = "", pn = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function Aa() {
  return {
    upper: (e, t) => t === "text" && C(e) ? e.toUpperCase() : t === "vnode" && A(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, t) => t === "text" && C(e) ? e.toLowerCase() : t === "vnode" && A(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, t) => t === "text" && C(e) ? pn(e) : t === "vnode" && A(e) && "__v_isVNode" in e ? pn(e.children) : e
  };
}
let fr;
function Ra(e) {
  fr = e;
}
let dr;
function Da(e) {
  dr = e;
}
let mr;
function wa(e) {
  mr = e;
}
let _r = null;
const Ma = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  _r = e;
}, Fa = /* @__NO_SIDE_EFFECTS__ */ () => _r;
let pr = null;
const gn = (e) => {
  pr = e;
}, Ua = () => pr;
let bn = 0;
function Wa(e = {}) {
  const t = F(e.onWarn) ? e.onWarn : eo, n = C(e.version) ? e.version : ka, r = C(e.locale) || F(e.locale) ? e.locale : Ge, a = F(r) ? Ge : r, o = V(e.fallbackLocale) || $(e.fallbackLocale) || C(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : a, c = $(e.messages) ? e.messages : Nt(a), l = $(e.datetimeFormats) ? e.datetimeFormats : Nt(a), u = $(e.numberFormats) ? e.numberFormats : Nt(a), f = G(w(), e.modifiers, Aa()), p = e.pluralRules || w(), h = F(e.missing) ? e.missing : null, y = x(e.missingWarn) || Xe(e.missingWarn) ? e.missingWarn : !0, N = x(e.fallbackWarn) || Xe(e.fallbackWarn) ? e.fallbackWarn : !0, P = !!e.fallbackFormat, T = !!e.unresolving, v = F(e.postTranslation) ? e.postTranslation : null, d = $(e.processor) ? e.processor : null, g = x(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, S = !!e.escapeParameter, b = F(e.messageCompiler) ? e.messageCompiler : fr, k = F(e.messageResolver) ? e.messageResolver : dr || va, O = F(e.localeFallbacker) ? e.localeFallbacker : mr || ga, L = A(e.fallbackContext) ? e.fallbackContext : void 0, R = e, U = A(R.__datetimeFormatters) ? R.__datetimeFormatters : /* @__PURE__ */ new Map(), H = A(R.__numberFormatters) ? R.__numberFormatters : /* @__PURE__ */ new Map(), j = A(R.__meta) ? R.__meta : {};
  bn++;
  const M = {
    version: n,
    cid: bn,
    locale: r,
    fallbackLocale: o,
    messages: c,
    modifiers: f,
    pluralRules: p,
    missing: h,
    missingWarn: y,
    fallbackWarn: N,
    fallbackFormat: P,
    unresolving: T,
    postTranslation: v,
    processor: d,
    warnHtmlMessage: g,
    escapeParameter: S,
    messageCompiler: b,
    messageResolver: k,
    localeFallbacker: O,
    fallbackContext: L,
    onWarn: t,
    __meta: j
  };
  return M.datetimeFormats = l, M.numberFormats = u, M.__datetimeFormatters = U, M.__numberFormatters = H, __INTLIFY_PROD_DEVTOOLS__ && da(M, n, j), M;
}
const Nt = (e) => ({ [e]: w() });
function gr(e, t, n, r, a) {
  const { missing: o, onWarn: c } = e;
  if (o !== null) {
    const l = o(e, n, t, a);
    return C(l) ? l : t;
  } else
    return t;
}
function hn(e, t) {
  var r, a;
  const n = e;
  A(t) ? (r = n.__localeChainObjectCache) == null || r.delete(t) : (a = n.__localeChainCache) == null || a.delete(t);
}
function $e(e, t, n) {
  hn(e, n), e.fallbackContext && hn(e.fallbackContext, n), e.localeFallbacker(e, n, t);
}
function xa(e, t) {
  return e === t ? !1 : e.split("-")[0] === t.split("-")[0];
}
function Va(e, t) {
  const n = t.indexOf(e);
  if (n === -1)
    return !1;
  for (let r = n + 1; r < t.length; r++)
    if (xa(e, t[r]))
      return !0;
  return !1;
}
function br(e, t, n, r, a, o, c) {
  const { fallbackLocale: l, localeFallbacker: u, onWarn: f } = e, p = u(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    l,
    n
  );
  for (let h = 0; h < p.length; h++) {
    const y = p[h], N = K(K(r, y) || {}, t);
    if ($(N) && C(y))
      return y;
    gr(e, t, y, a, c);
  }
  return null;
}
function hr(e, t, n) {
  let r = `${e}__${t}`;
  return $(n) && !xt(n) && (r = `${r}__${JSON.stringify(n)}`), r;
}
function Er(e, t, n) {
  for (const r in n) {
    const a = `${t}__${r}`;
    for (const o of e.keys())
      (o === a || o.startsWith(`${a}__`)) && e.delete(o);
  }
}
function Lr(e, t, n, r) {
  const [, a, o, c] = e;
  let l = n;
  return C(a) ? t.key = a : $(a) && Object.keys(a).forEach((u) => {
    r.includes(u) ? l[u] = a[u] : t[u] = a[u];
  }), C(o) ? t.locale = o : $(o) && (l = o), $(c) && (l = c), l;
}
function En(e, ...t) {
  const { datetimeFormats: n, unresolving: r, onWarn: a } = e, { __datetimeFormatters: o } = e;
  if (!C(t[0]) && !$n(t[0]) && !X(t[0]))
    return Be;
  const [c, l, u, f] = Pt(...t), p = x(u.missingWarn) ? u.missingWarn : e.missingWarn, h = x(u.fallbackWarn) ? u.fallbackWarn : e.fallbackWarn, y = !!u.part, N = Yt(e, u);
  if (!C(c) || c === "") {
    const g = new Intl.DateTimeFormat(N.replace(/!/g, ""), f);
    return y ? g.formatToParts(l) : g.format(l);
  }
  const P = br(e, c, N, n, p, h, "datetime format");
  if (!C(P))
    return r ? ze : c;
  const T = n[P][c], v = hr(P, c, f);
  let d = o.get(v);
  return d || (d = new Intl.DateTimeFormat(P, G({}, T, f)), o.set(v, d)), y ? d.formatToParts(l) : d.format(l);
}
const yr = [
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
function Pt(...e) {
  const [t] = e, n = w(), r = w();
  let a;
  if (C(t)) {
    const c = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!c)
      throw le(ce.INVALID_ISO_DATE_ARGUMENT);
    const l = c[3] ? c[3].trim().startsWith("T") ? `${c[1].trim()}${c[3].trim()}` : `${c[1].trim()}T${c[3].trim()}` : c[1].trim();
    a = new Date(l);
    try {
      a.toISOString();
    } catch {
      throw le(ce.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if ($n(t)) {
    if (isNaN(t.getTime()))
      throw le(ce.INVALID_DATE_ARGUMENT);
    a = t;
  } else if (X(t))
    a = t;
  else
    throw le(ce.INVALID_ARGUMENT);
  const o = Lr(e, n, r, yr);
  return [n.key || "", a, n, o];
}
function Ln(e, t, n) {
  Er(e.__datetimeFormatters, t, n);
}
function yn(e, ...t) {
  const { numberFormats: n, unresolving: r, onWarn: a } = e, { __numberFormatters: o } = e;
  if (!X(t[0]))
    return Be;
  const [c, l, u, f] = kt(...t), p = x(u.missingWarn) ? u.missingWarn : e.missingWarn, h = x(u.fallbackWarn) ? u.fallbackWarn : e.fallbackWarn, y = !!u.part, N = Yt(e, u);
  if (!C(c) || c === "") {
    const g = new Intl.NumberFormat(N.replace(/!/g, ""), f);
    return y ? g.formatToParts(l) : g.format(l);
  }
  const P = br(e, c, N, n, p, h, "number format");
  if (!C(P))
    return r ? ze : c;
  const T = n[P][c], v = hr(P, c, f);
  let d = o.get(v);
  return d || (d = new Intl.NumberFormat(P, G({}, T, f)), o.set(v, d)), y ? d.formatToParts(l) : d.format(l);
}
const Nr = [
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
function kt(...e) {
  const [t] = e, n = w(), r = w();
  if (!X(t))
    throw le(ce.INVALID_ARGUMENT);
  const a = t, o = Lr(e, n, r, Nr);
  return [n.key || "", a, n, o];
}
function Nn(e, t, n) {
  Er(e.__numberFormatters, t, n);
}
const $a = (e) => e, ja = (e) => "", Ha = "text", Ya = (e) => e.length === 0 ? "" : $t(e), Ka = Yn;
function Ot(e, t) {
  return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function Xa(e) {
  var n, r;
  const t = X(e.pluralIndex) ? e.pluralIndex : -1;
  return X((n = e.named) == null ? void 0 : n.count) ? e.named.count : X((r = e.named) == null ? void 0 : r.n) ? e.named.n : t;
}
function Ga(e) {
  const t = w();
  for (const n of Object.keys(e)) {
    const r = e[n];
    t[n] = C(r) ? Je(r) : r;
  }
  return t;
}
function Ba(e = {}) {
  var S, b, k;
  const t = e.locale, n = Xa(e), r = C(t) && e.pluralRules && F(K(e.pluralRules, t)) ? e.pluralRules[t] : Ot, a = r === Ot ? void 0 : Ot, o = (O) => O[r(n, O.length, a)], c = e.list || [], l = (O) => c[O], u = e.named || w(), f = X(e.pluralIndex), p = e.escapeNamed ? Ga(u) : null, h = (O) => {
    let L;
    return p && O in p ? L = p[O] : (L = jn(O) ? K(u, O) : u[O], p && C(L) && (L = Je(L))), f && !L && (O === "count" || O === "n") ? e.pluralIndex : L;
  };
  function y(O, L) {
    const R = F(e.messages) ? e.messages(O, !!L) : A(e.messages) ? e.messages[O] : !1;
    return R || (e.parent ? e.parent.message(O) : ja);
  }
  const N = (O) => e.modifiers ? K(e.modifiers, O) : $a, P = F((S = e.processor) == null ? void 0 : S.normalize) ? e.processor.normalize : Ya, T = F((b = e.processor) == null ? void 0 : b.interpolate) ? e.processor.interpolate : Ka, v = C((k = e.processor) == null ? void 0 : k.type) ? e.processor.type : Ha, g = {
    list: l,
    named: h,
    plural: o,
    linked: (O, ...L) => {
      const [R, U] = L;
      let H = "text", j = "";
      L.length === 1 ? A(R) ? (j = R.modifier || j, H = R.type || H) : C(R) && (j = R || j) : L.length === 2 && (C(R) && (j = R || j), C(U) && (H = U || H));
      const M = y(O, !0)(g), ee = M === "" || M === void 0 ? O : M, pe = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        H === "vnode" && V(ee) && j ? ee[0] : ee
      );
      if (!j)
        return pe;
      const Ee = N(j);
      return F(Ee) ? Ee(pe, H) : pe;
    },
    message: y,
    type: v,
    interpolate: T,
    normalize: P,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: G(w(), c, p || u, f ? { count: h("count"), n: h("n") } : {})
  };
  return g;
}
const On = () => "", qa = Object.freeze(w()), ie = (e) => F(e), Ae = (e) => C(e) || he(e) || ie(e);
function Tn(e, ...t) {
  const { fallbackFormat: n, postTranslation: r, unresolving: a, messageCompiler: o, fallbackLocale: c, messages: l } = e, [u, f] = Rt(...t), p = x(f.missingWarn) ? f.missingWarn : e.missingWarn, h = x(f.fallbackWarn) ? f.fallbackWarn : e.fallbackWarn, y = x(f.escapeParameter) ? f.escapeParameter : e.escapeParameter, N = !!f.resolvedMessage, P = C(f.default) ? f.default : (x(f.default) ? f.default : n) ? o ? u : () => u : null, T = P != null && (C(P) || F(P)), v = Yt(e, f);
  y && Ja(f);
  let [d, g, S] = N ? [u, v, K(l, v) || w()] : At(e, u, v, c, h, p), b = d, k = u;
  if (!N && !Ae(b) && T && (b = P, k = b), !N && (!Ae(b) || !C(g)))
    return a ? ze : u;
  let O = !1;
  const L = () => {
    O = !0;
  }, R = ie(b) ? b : Or(e, u, g, b, k, L);
  if (O)
    return b;
  const U = e.processor == null ? R[ur] : void 0, H = U === void 0 ? Ba(rs(e, g, S, f, y)) : void 0, j = za(e, R, H, U);
  let M = r ? r(j, u) : j;
  if (y && C(M) && (M = Po(M)), __INTLIFY_PROD_DEVTOOLS__) {
    const ee = {
      timestamp: Date.now(),
      key: C(u) ? u : ie(b) ? b.key : "",
      locale: g || (ie(b) ? b.locale : ""),
      format: C(b) ? b : ie(b) ? b.source : "",
      message: M
    };
    ee.meta = G({}, e.__meta, /* @__PURE__ */ Fa() || {}), ma(ee);
  }
  return M;
}
function Ja(e) {
  V(e.list) && (e.list = e.list.map((t) => C(t) ? Je(t) : t));
}
function Qa(e) {
  return C(e) ? e : Je(Yn(e));
}
function Za(e, t) {
  return !t || F(e == null ? void 0 : e.interpolate) ? e : G({}, e, {
    interpolate: Qa
  });
}
function At(e, t, n, r, a, o) {
  const { messages: c, onWarn: l, messageResolver: u, localeFallbacker: f } = e, p = f(e, r, n);
  let h = w(), y, N = null;
  const P = "translate";
  for (let T = 0; T < p.length && (y = p[T], h = K(c, y) || w(), (N = u(h, t)) === null && (N = K(h, t)), !Ae(N)); T++)
    if (!Va(y, p)) {
      const v = gr(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        t,
        y,
        o,
        P
      );
      v !== t && (N = v);
    }
  return [N, y, h];
}
function Or(e, t, n, r, a, o) {
  const { messageCompiler: c, warnHtmlMessage: l } = e;
  if (ie(r)) {
    const f = r;
    return f.locale = f.locale || n, f.key = f.key || t, f;
  }
  if (c == null) {
    const f = (() => r);
    return f.locale = n, f.key = t, f;
  }
  const u = c(r, ts(e, n, a, r, l, o));
  return u.locale = n, u.key = t, u.source = r, u;
}
function za(e, t, n, r) {
  return n ? t(n) : r;
}
function es(e) {
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function Rt(...e) {
  const [t, n, r] = e;
  if (!C(t) && !X(t) && !ie(t) && !he(t))
    throw le(ce.INVALID_ARGUMENT);
  const a = X(t) ? String(t) : (ie(t), t);
  if (n === void 0 && r === void 0)
    return [a, qa];
  const o = w();
  return X(n) ? o.plural = n : C(n) ? o.default = n : $(n) && !(xt(n) && es(n)) ? o.named = n : V(n) && (o.list = n), X(r) ? o.plural = r : C(r) ? o.default = r : $(r) && G(o, r), [a, o];
}
function ts(e, t, n, r, a, o) {
  return {
    locale: t,
    key: n,
    warnHtmlMessage: a,
    onError: (c) => {
      throw o && o(c), c;
    },
    onCacheKey: (c) => qr(t, n, c)
  };
}
function ns(e, t, n, r, a) {
  const { messages: o, messageResolver: c, localeFallbacker: l } = e, u = l(e, r, n);
  for (let f = 0; f < u.length; f++) {
    const p = K(o, u[f]);
    if (p == null)
      continue;
    let h = p === a ? null : c(p, t);
    if (h === null && (h = K(p, t)), Ae(h))
      return h;
  }
  return null;
}
function rs(e, t, n, r, a) {
  const { modifiers: o, pluralRules: c, messageResolver: l, fallbackLocale: u, fallbackContext: f } = e, p = x(r.fallbackWarn) ? r.fallbackWarn : e.fallbackWarn, h = x(r.missingWarn) ? r.missingWarn : e.missingWarn, N = {
    locale: t,
    modifiers: o,
    pluralRules: c,
    messages: (T, v) => {
      let d = l(n, T);
      if (d == null && v && f && ns(e, T, t, u, n) != null && (d = At(e, T, t, u, p, h)[0]), d == null && (f || v)) {
        const [g, , S] = At(
          f || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          T,
          t,
          u,
          p,
          h
        );
        d = g ?? l(S, T);
      }
      if (C(d) || he(d)) {
        let g = !1;
        const b = Or(e, T, t, d, T, () => {
          g = !0;
        });
        return g ? On : b;
      } else return ie(d) ? d : On;
    }
  }, P = Za(e.processor, a);
  return P && (N.processor = P), r.list && (N.list = r.list), r.named && (N.named = r.named, a && (N.escapeNamed = !0)), X(r.plural) && (N.pluralIndex = r.plural), N;
}
ta();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const os = "11.4.27";
function as() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (qe().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const Z = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: pa,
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
function z(e, ...t) {
  return Qe(e, null, void 0);
}
const Dt = /* @__PURE__ */ de("__translateVNode"), wt = /* @__PURE__ */ de("__datetimeParts"), Mt = /* @__PURE__ */ de("__numberParts"), ss = de("__setPluralRules"), cs = /* @__PURE__ */ de("__injectWithOption"), Ie = /* @__PURE__ */ de("__dispose");
let Tr = null;
{
  const e = qe().__VUE_INSTANCE_SETTERS__;
  V(e) && e.push((t) => {
    Tr = t;
  });
}
function be(e) {
  return !!jn(e);
}
function Re(e) {
  if (!A(e) || he(e))
    return e;
  for (const t in e)
    if (te(e, t))
      if (!t.includes("."))
        A(e[t]) && Re(e[t]);
      else {
        const n = t.split("."), r = n.length - 1;
        let a = e, o = !1;
        for (let l = 0; l < r; l++) {
          if (n[l] === "__proto__")
            throw new Error(`unsafe key: ${n[l]}`);
          if (n[l] in a || (a[n[l]] = w()), !A(a[n[l]])) {
            o = !0;
            break;
          }
          if (he(a[n[l]]) && ir.includes(n[l + 1])) {
            o = !0;
            break;
          }
          a = a[n[l]];
        }
        o || (a[n[r]] = e[t], delete e[t]);
        const c = a[n[r]];
        A(c) && Re(c);
      }
  return e;
}
function Ir(e, t) {
  const { messages: n, __i18n: r, messageResolver: a, flatJson: o } = t, c = $(n) ? n : V(r) ? w() : { [e]: w() };
  if (V(r) && r.forEach((l) => {
    if ("locale" in l && "resource" in l) {
      const { locale: u, resource: f } = l;
      if (u) {
        if (be(u))
          return;
        c[u] = K(c, u) || w(), He(f, c[u]);
      } else
        He(f, c);
    } else
      C(l) && He(JSON.parse(l), c);
  }), a == null && o)
    for (const l in c)
      te(c, l) && Re(c[l]);
  return c;
}
function Cr(e) {
  return e.type;
}
function ls(e, t, n) {
  let r = A(t.messages) ? t.messages : w();
  "__i18nGlobal" in n && (r = Ir(e.locale.value, {
    messages: r,
    __i18n: n.__i18nGlobal
  }));
  const a = Object.keys(r);
  a.length && a.forEach((o) => {
    e.mergeLocaleMessage(o, r[o]);
  });
  {
    if (A(t.datetimeFormats)) {
      const o = Object.keys(t.datetimeFormats);
      o.length && o.forEach((c) => {
        e.mergeDateTimeFormat(c, t.datetimeFormats[c]);
      });
    }
    if (A(t.numberFormats)) {
      const o = Object.keys(t.numberFormats);
      o.length && o.forEach((c) => {
        e.mergeNumberFormat(c, t.numberFormats[c]);
      });
    }
  }
}
function In(e) {
  return Vr($r, null, e, 0);
}
function Kt() {
  return Tr ?? Fr();
}
function Sr(e) {
  return e.scope;
}
function is(e, t) {
  const n = Sr(e);
  n.active ? n.run(() => xn(t)) : t();
}
const Cn = "__INTLIFY_META__", Sn = () => [], us = () => !1;
let vn = 0;
function Pn(e) {
  return ((t, n, r, a) => e(n, r, Kt() || void 0, a));
}
const fs = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = Kt();
  let t = null;
  return e && (t = Cr(e)[Cn]) ? { [Cn]: t } : null;
};
function Ft(e = {}) {
  const { __root: t, __injectWithOption: n } = e, r = t === void 0, a = e.flatJson, o = Ke ? wr : Mr;
  let c = x(e.inheritLocale) ? e.inheritLocale : !0;
  const l = o(
    // prettier-ignore
    t && c ? t.locale.value : C(e.locale) ? e.locale : Ge
  ), u = o(
    // prettier-ignore
    t && c ? t.fallbackLocale.value : C(e.fallbackLocale) || V(e.fallbackLocale) || $(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : l.value
  ), f = o(Ir(l.value, e)), p = o($(e.datetimeFormats) ? e.datetimeFormats : { [l.value]: {} }), h = o($(e.numberFormats) ? e.numberFormats : { [l.value]: {} });
  let y = t ? t.missingWarn : x(e.missingWarn) || Xe(e.missingWarn) ? e.missingWarn : !0, N = t ? t.fallbackWarn : x(e.fallbackWarn) || Xe(e.fallbackWarn) ? e.fallbackWarn : !0, P = t ? t.fallbackRoot : x(e.fallbackRoot) ? e.fallbackRoot : !0, T = !!e.fallbackFormat, v = F(e.missing) ? e.missing : null, d = F(e.missing) ? Pn(e.missing) : null, g = F(e.postTranslation) ? e.postTranslation : null, S = t ? t.warnHtmlMessage : x(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, b = !!e.escapeParameter;
  const k = t ? t.modifiers : $(e.modifiers) ? e.modifiers : {};
  let O = e.pluralRules || t && t.pluralRules, L;
  L = (() => {
    r && gn(null);
    const m = {
      version: os,
      locale: l.value,
      fallbackLocale: u.value,
      messages: f.value,
      modifiers: k,
      pluralRules: O,
      missing: d === null ? void 0 : d,
      missingWarn: y,
      fallbackWarn: N,
      fallbackFormat: T,
      unresolving: !0,
      postTranslation: g === null ? void 0 : g,
      warnHtmlMessage: S,
      escapeParameter: b,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    m.datetimeFormats = p.value, m.numberFormats = h.value;
    const E = Wa(m);
    return r && gn(E), E;
  })(), $e(L, l.value, u.value);
  function U() {
    return [
      l.value,
      u.value,
      f.value,
      p.value,
      h.value
    ];
  }
  const H = fe({
    get: () => l.value,
    set: (m) => {
      L.locale = m, l.value = m;
    }
  });
  function j(m) {
    r || (L.fallbackContext = Ua());
    try {
      return m();
    } finally {
      r || (L.fallbackContext = void 0);
    }
  }
  function M(m) {
    j(() => $e(L, l.value, m));
  }
  const ee = fe({
    get: () => u.value,
    set: (m) => {
      u.value = m, L.fallbackLocale = u.value, M(u.value);
    }
  }), pe = fe(() => f.value), Ee = /* @__PURE__ */ fe(() => p.value), et = /* @__PURE__ */ fe(() => h.value);
  function tt() {
    return F(g) ? g : null;
  }
  function nt(m) {
    g = m, L.postTranslation = m;
  }
  function rt() {
    return v;
  }
  function ot(m) {
    d = F(m) ? Pn(m) : null, v = F(m) ? m : null, L.missing = d;
  }
  const ne = (m, E, Y, B, ue, kr) => {
    U();
    let Oe;
    try {
      __INTLIFY_PROD_DEVTOOLS__, Oe = j(() => m(L));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (Y !== "translate exists" && // for not `te` (e.g `t`)
    X(Oe) && Oe === ze || Y === "translate exists" && !Oe) {
      const [Ar, Ws, xs] = E();
      return t && P ? B(t) : ue(Ar);
    } else {
      if (kr(Oe))
        return Oe;
      throw z(Z.UNEXPECTED_RETURN_TYPE);
    }
  };
  function De(...m) {
    return ne((E) => Reflect.apply(Tn, null, [E, ...m]), () => Rt(...m), "translate", (E) => Reflect.apply(E.t, E, [...m]), (E) => E, (E) => C(E));
  }
  function at(...m) {
    const [E, Y, B] = m;
    if (B && !A(B))
      throw z(Z.INVALID_ARGUMENT);
    return De(E, Y, G({ resolvedMessage: !0 }, B || {}));
  }
  function st(...m) {
    return ne((E) => Reflect.apply(En, null, [E, ...m]), () => Pt(...m), "datetime format", (E) => Reflect.apply(E.d, E, [...m]), () => Be, (E) => C(E) || V(E));
  }
  function ct(...m) {
    return ne((E) => Reflect.apply(yn, null, [E, ...m]), () => kt(...m), "number format", (E) => Reflect.apply(E.n, E, [...m]), () => Be, (E) => C(E) || V(E));
  }
  function lt(m) {
    return m.map((E) => C(E) || X(E) || x(E) ? In(String(E)) : E);
  }
  const we = {
    normalize: lt,
    interpolate: (m) => m,
    type: "vnode"
  };
  function it(...m) {
    return ne((E) => {
      let Y;
      const B = E;
      try {
        B.processor = we, Y = Reflect.apply(Tn, null, [B, ...m]);
      } finally {
        B.processor = null;
      }
      return Y;
    }, () => Rt(...m), "translate", (E) => E[Dt](...m), (E) => [In(E)], (E) => V(E));
  }
  function Me(...m) {
    return ne((E) => Reflect.apply(yn, null, [E, ...m]), () => kt(...m), "number format", (E) => E[Mt](...m), Sn, (E) => C(E) || V(E));
  }
  function ut(...m) {
    return ne((E) => Reflect.apply(En, null, [E, ...m]), () => Pt(...m), "datetime format", (E) => E[wt](...m), Sn, (E) => C(E) || V(E));
  }
  function ft(m) {
    O = m, L.pluralRules = O;
  }
  function Fe(m, E) {
    const Y = ye(m), B = L.messageResolver(Y, E);
    return B === null ? K(Y, E) : B;
  }
  function Se(m, E) {
    return ne(() => {
      if (!m)
        return !1;
      const Y = C(E) ? E : l.value, B = C(E) ? [Y] : L.localeFallbacker(L, u.value, Y);
      for (let ue = 0; ue < B.length; ue++)
        if (Ae(Fe(B[ue], m)))
          return !0;
      return !1;
    }, () => [m], "translate exists", (Y) => Reflect.apply(Y.te, Y, [m, E]), us, (Y) => x(Y));
  }
  function ve(m) {
    let E = null;
    const Y = L.localeFallbacker(L, u.value, l.value);
    for (let B = 0; B < Y.length; B++) {
      const ue = Fe(Y[B], m);
      if (ue != null) {
        E = ue;
        break;
      }
    }
    return E;
  }
  function Le(m) {
    const E = ve(m);
    return E ?? (t && P ? t.tm(m) || {} : {});
  }
  function ye(m) {
    return K(f.value, m) || {};
  }
  function dt(m, E) {
    be(m) || (a && Re(E), f.value[m] = E, L.messages = f.value);
  }
  function s(m, E) {
    be(m) || (f.value[m] = K(f.value, m) || {}, a && Re(E), He(E, f.value[m]), L.messages = f.value);
  }
  function i(m) {
    return K(p.value, m) || {};
  }
  function _(m, E) {
    be(m) || (p.value[m] = E, L.datetimeFormats = p.value, Ln(L, m, E));
  }
  function I(m, E) {
    be(m) || (p.value[m] = G(K(p.value, m) || {}, E), L.datetimeFormats = p.value, Ln(L, m, E));
  }
  function W(m) {
    return K(h.value, m) || {};
  }
  function J(m, E) {
    be(m) || (h.value[m] = E, L.numberFormats = h.value, Nn(L, m, E));
  }
  function Ne(m, E) {
    be(m) || (h.value[m] = G(K(h.value, m) || {}, E), L.numberFormats = h.value, Nn(L, m, E));
  }
  vn++, je(u, () => M(u.value), { deep: !0, flush: "sync" }), t && Ke && (je(t.locale, (m) => {
    c && (l.value = m, L.locale = m, $e(L, l.value, u.value));
  }), je(t.fallbackLocale, (m) => {
    c && (u.value = m, L.fallbackLocale = u.value, $e(L, l.value, u.value));
  }));
  const q = {
    id: vn,
    locale: H,
    fallbackLocale: ee,
    get inheritLocale() {
      return c;
    },
    set inheritLocale(m) {
      c = m, m && t && (H.value = t.locale.value, ee.value = t.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(f.value).sort();
    },
    messages: pe,
    get modifiers() {
      return k;
    },
    get pluralRules() {
      return O || {};
    },
    get isGlobal() {
      return r;
    },
    get missingWarn() {
      return y;
    },
    set missingWarn(m) {
      y = m, L.missingWarn = y;
    },
    get fallbackWarn() {
      return N;
    },
    set fallbackWarn(m) {
      N = m, L.fallbackWarn = N;
    },
    get fallbackRoot() {
      return P;
    },
    set fallbackRoot(m) {
      P = m;
    },
    get fallbackFormat() {
      return T;
    },
    set fallbackFormat(m) {
      T = m, L.fallbackFormat = T;
    },
    get warnHtmlMessage() {
      return S;
    },
    set warnHtmlMessage(m) {
      S = m, L.warnHtmlMessage = m;
    },
    get escapeParameter() {
      return b;
    },
    set escapeParameter(m) {
      b = m, L.escapeParameter = m;
    },
    t: De,
    getLocaleMessage: ye,
    setLocaleMessage: dt,
    mergeLocaleMessage: s,
    getPostTranslationHandler: tt,
    setPostTranslationHandler: nt,
    getMissingHandler: rt,
    setMissingHandler: ot,
    [ss]: ft
  };
  return q.datetimeFormats = Ee, q.numberFormats = et, q.rt = at, q.te = Se, q.tm = Le, q.d = st, q.n = ct, q.getDateTimeFormat = i, q.setDateTimeFormat = _, q.mergeDateTimeFormat = I, q.getNumberFormat = W, q.setNumberFormat = J, q.mergeNumberFormat = Ne, q[cs] = n, q[Dt] = it, q[wt] = ut, q[Mt] = Me, q;
}
const Xt = {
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
function ds({ slots: e }, t) {
  return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((r, a) => [
    ...r,
    // prettier-ignore
    ...a.type === Wt ? a.children : [a]
  ], []) : t.reduce((n, r) => {
    const a = e[r];
    return a && (n[r] = a()), n;
  }, w());
}
function vr() {
  return Wt;
}
const ms = /* @__PURE__ */ Ut({
  /* eslint-disable */
  name: "i18n-t",
  props: G({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (e) => X(e) || !isNaN(e)
    }
  }, Xt),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const { slots: n, attrs: r } = t, a = e.i18n || Gt({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const o = () => {
        const u = Object.keys(n).filter((h) => h[0] !== "_"), f = w();
        e.locale && (f.locale = e.locale), e.plural !== void 0 && (f.plural = C(e.plural) ? +e.plural : e.plural);
        const p = ds(t, u);
        return a[Dt](e.keypath, p, f);
      }, c = G(w(), r), l = C(e.tag) || A(e.tag) ? e.tag : vr();
      return A(l) ? Ye(l, c, { default: o }) : Ye(l, c, o());
    };
  }
}), kn = ms;
function _s(e) {
  return V(e) && !C(e[0]);
}
function Pr(e, t, n, r) {
  const { slots: a, attrs: o } = t;
  return () => {
    const c = () => {
      const f = { part: !0 };
      let p = w();
      e.locale && (f.locale = e.locale), C(e.format) ? f.key = e.format : A(e.format) && (C(e.format.key) && (f.key = e.format.key), p = Object.keys(e.format).reduce((N, P) => n.includes(P) ? G(w(), N, { [P]: e.format[P] }) : N, w()));
      const h = r(e.value, f, p);
      let y = [f.key];
      return V(h) ? y = h.map((N, P) => {
        const T = a[N.type], v = T ? T({ [N.type]: N.value, index: P, parts: h }) : [N.value];
        return _s(v) && (v[0].key = `${N.type}-${P}`), v;
      }) : C(h) && (y = [h]), y;
    }, l = G(w(), o), u = C(e.tag) || A(e.tag) ? e.tag : vr();
    return A(u) ? Ye(u, l, { default: c }) : Ye(u, l, c());
  };
}
const ps = /* @__PURE__ */ Ut({
  /* eslint-disable */
  name: "i18n-n",
  props: G({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, Xt),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || Gt({
      useScope: e.scope,
      __useComponent: !0
    });
    return Pr(e, t, Nr, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[Mt](...r)
    ));
  }
}), An = ps;
function gs(e, t) {
  const n = e;
  if (e.mode === "composition")
    return n.__getInstance(t) || e.global;
  {
    const r = n.__getInstance(t);
    return r != null ? r.__composer : e.global.__composer;
  }
}
function bs(e) {
  const t = (c) => {
    const { instance: l, value: u } = c;
    if (!l || !l.$)
      throw z(Z.UNEXPECTED_ERROR);
    const f = gs(e, l.$), p = Rn(u);
    return [
      Reflect.apply(f.t, f, [...Dn(p)]),
      f
    ];
  };
  return {
    created: (c, l) => {
      const [u, f] = t(l);
      if (Ke) {
        const p = Sr(l.instance.$);
        p.active && (c.__i18nWatcher = p.run(() => je(f.locale, () => {
          l.instance && l.instance.$forceUpdate();
        })));
      }
      c.__composer = f, c.textContent = u;
    },
    unmounted: (c) => {
      Ke && c.__i18nWatcher && (c.__i18nWatcher(), c.__i18nWatcher = void 0, delete c.__i18nWatcher), c.__composer && (c.__composer = void 0, delete c.__composer);
    },
    beforeUpdate: (c, { value: l }) => {
      if (c.__composer) {
        const u = c.__composer, f = Rn(l);
        c.textContent = Reflect.apply(u.t, u, [
          ...Dn(f)
        ]);
      }
    },
    getSSRProps: (c) => {
      const [l] = t(c);
      return { textContent: l };
    }
  };
}
function Rn(e) {
  if (C(e))
    return { path: e };
  if ($(e)) {
    if (!("path" in e))
      throw z(Z.REQUIRED_VALUE, "path");
    return e;
  } else
    throw z(Z.INVALID_VALUE);
}
function Dn(e) {
  const { path: t, locale: n, args: r, choice: a, plural: o } = e, c = {}, l = r || {};
  return C(n) && (c.locale = n), X(a) && (c.plural = a), X(o) && (c.plural = o), [t, l, c];
}
function hs(e, t, ...n) {
  const r = $(n[0]) ? n[0] : {};
  (x(r.globalInstall) ? r.globalInstall : !0) && ([kn.name, "I18nT"].forEach((o) => e.component(o, kn)), [An.name, "I18nN"].forEach((o) => e.component(o, An)), [Fn.name, "I18nD"].forEach((o) => e.component(o, Fn))), e.directive("t", bs(t));
}
const Es = /* @__PURE__ */ de("global-vue-i18n");
function Ls(e = {}) {
  const t = x(e.globalInjection) ? e.globalInjection : !0, n = /* @__PURE__ */ new Map(), [r, a] = ys(e), o = /* @__PURE__ */ de("");
  function c(p) {
    return n.get(p) || null;
  }
  function l(p, h) {
    n.set(p, h);
  }
  function u(p) {
    n.delete(p);
  }
  const f = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(p, ...h) {
      if (p.__VUE_I18N_SYMBOL__ = o, p.provide(p.__VUE_I18N_SYMBOL__, f), $(h[0])) {
        const P = h[0];
        f.__composerExtend = P.__composerExtend, f.__vueI18nExtend = P.__vueI18nExtend;
      }
      let y = null;
      t && (y = vs(p, f.global)), hs(p, f, ...h);
      const N = p.unmount;
      p.unmount = () => {
        y && y(), f.dispose(), N();
      };
    },
    // global accessor
    get global() {
      return a;
    },
    dispose() {
      r.stop();
    },
    // @internal
    __instances: n,
    // @internal
    __getInstance: c,
    // @internal
    __setInstance: l,
    // @internal
    __deleteInstance: u
  };
  return f;
}
function Gt(e = {}) {
  const t = Kt();
  if (t == null)
    throw z(Z.MUST_BE_CALL_SETUP_TOP);
  if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__)
    throw z(Z.NOT_INSTALLED);
  const n = Ns(t), r = Ts(n), a = Cr(t), o = Os(e, a);
  if (o === "global")
    return ls(r, e, a), r;
  if (o === "parent") {
    let u = wn(n, t, e.__useComponent);
    return u == null && (u = r), u;
  }
  if (o === "isolated") {
    if (n.mode !== "composition")
      throw z(Z.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const u = n, f = G({}, e), p = wn(n, t);
    f.__root = p || r;
    const h = Ft(f);
    return u.__composerExtend && (h[Ie] = u.__composerExtend(h)), Ur() && xn(() => {
      const N = h[Ie];
      N && (N(), delete h[Ie]);
    }), h;
  }
  const c = n;
  let l = c.__getInstance(t);
  if (l == null) {
    const u = G({}, e);
    "__i18n" in a && (u.__i18n = a.__i18n), r && (u.__root = r), l = Ft(u), c.__composerExtend && (l[Ie] = c.__composerExtend(l)), c.__setInstance(t, l), Cs(c, t, l);
  }
  return l;
}
function ys(e, t) {
  const n = Rr(), r = n.run(() => Ft(e));
  if (r == null)
    throw z(Z.UNEXPECTED_ERROR);
  return [n, r];
}
function Ns(e) {
  const t = Wr(e.isCE ? Es : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!t)
    throw z(e.isCE ? Z.NOT_INSTALLED_WITH_PROVIDE : Z.UNEXPECTED_ERROR);
  return t;
}
function Os(e, t) {
  return xt(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function Ts(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function wn(e, t, n = !1) {
  let r = null;
  const a = t.root;
  let o = Is(t, n);
  for (; o != null; ) {
    const c = e;
    if (e.mode === "composition" && (r = c.__getInstance(o)), r != null || a === o)
      break;
    o = o.parent;
  }
  return r;
}
function Is(e, t = !1) {
  return e == null ? null : t && e.vnode.ctx || e.parent;
}
function Cs(e, t, n) {
  xr(() => {
  }, t), is(t, () => {
    const r = n;
    e.__deleteInstance(t);
    const a = r[Ie];
    a && (a(), delete r[Ie]);
  });
}
const Ss = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], Mn = ["t", "rt", "d", "n", "tm", "te"];
function vs(e, t) {
  const n = /* @__PURE__ */ Object.create(null);
  return Ss.forEach((a) => {
    const o = Object.getOwnPropertyDescriptor(t, a);
    if (!o)
      throw z(Z.UNEXPECTED_ERROR);
    const c = Dr(o.value) ? {
      get() {
        return o.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(l) {
        o.value.value = l;
      }
    } : {
      get() {
        return o.get && o.get();
      }
    };
    Object.defineProperty(n, a, c);
  }), e.config.globalProperties.$i18n = n, Mn.forEach((a) => {
    const o = Object.getOwnPropertyDescriptor(t, a);
    if (!o || !o.value)
      throw z(Z.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${a}`, o);
  }), () => {
    delete e.config.globalProperties.$i18n, Mn.forEach((a) => {
      delete e.config.globalProperties[`$${a}`];
    });
  };
}
const Ps = /* @__PURE__ */ Ut({
  /* eslint-disable */
  name: "i18n-d",
  props: G({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, Xt),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || Gt({
      useScope: e.scope,
      __useComponent: !0
    });
    return Pr(e, t, yr, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[wt](...r)
    ));
  }
}), Fn = Ps;
as();
Ra(ua);
Da(Pa);
wa(ba);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = qe();
  e.__INTLIFY__ = !0, fa(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const Tt = Ls({
  globalInjection: !0,
  locale: typeof document > "u" ? "en" : document.documentElement.lang || "en",
  fallbackLocale: "en",
  messages: Br,
  missingWarn: !1,
  fallbackWarn: !1
});
function Un(e, ...t) {
  if (!e) return "";
  const n = typeof document > "u" ? "" : document.documentElement.lang;
  n && Tt.global.locale.value !== n && (Tt.global.locale.value = n);
  const r = Tt.global.t(e, ...t);
  return r !== e ? r : typeof window < "u" && typeof window.gettext == "function" ? window.gettext(e) : e;
}
function ks(e, t) {
  return typeof window > "u" || typeof window.interpolate != "function" || t == null ? e : window.interpolate(e, t, !Array.isArray(t));
}
function Wn(e) {
  return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const As = {
  class: "navbar-item",
  "data-bs-html": "true",
  "data-bs-placement": "bottom",
  "data-bs-offset": "0,7",
  style: { position: "relative" }
}, Rs = ["href", "target", "rel"], Ds = {
  key: 0,
  class: "fa fa-ban text-danger",
  "aria-hidden": "true",
  style: { position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", "z-index": "10", "font-size": "2em" }
}, ws = {
  __name: "odoo_link",
  setup(e) {
    const t = Vn(), n = fe(() => {
      var o;
      return ((o = t.appContext) == null ? void 0 : o.odoo) || null;
    }), r = fe(
      () => {
        var o, c;
        return !!((o = n.value) != null && o["odoo.db"] && ((c = n.value) != null && c["odoo.url"]));
      }
    ), a = fe(
      () => r.value ? ks(Un("Odoo connection<br>for company %s<br>to database %s"), [
        Wn(n.value["odoo.company"]),
        Wn(n.value["odoo.db"])
      ]) : Un("No odoo connection configured yet")
    );
    return (o, c) => {
      const l = jr("tooltip");
      return Hr((mt(), _t("li", As, [
        c[1] || (c[1] = Yr('<svg class="d-none" aria-hidden="true"><defs><g id="odoologo"><path style="fill:var(--bs-navbar-color);" d="m 166.205,250.621 c 10.126,0 19.689,2.016 28.683,6.046 8.992,4.031 16.898,9.458 23.721,16.279 6.821,6.822 12.248,14.782 16.279,23.876 4.031,9.1 6.046,18.813 6.046,29.147 0,10.34 -1.967,20.001 -5.891,28.993 -3.93,8.992 -9.254,16.899 -15.97,23.721 -6.72,6.821 -14.627,12.199 -23.721,16.124 -9.099,3.93 -18.915,5.892 -29.458,5.892 -10.339,0 -20.053,-1.86 -29.147,-5.581 -9.099,-3.722 -17.054,-8.939 -23.876,-15.659 -6.821,-6.716 -12.199,-14.622 -16.124,-23.722 -3.929,-9.094 -5.892,-19.017 -5.892,-29.768 0,-10.334 1.909,-20 5.736,-28.992 3.823,-8.992 9.147,-16.846 15.97,-23.565 6.821,-6.716 14.83,-12.094 24.031,-16.124 9.196,-4.031 19.07,-6.251 29.613,-6.667 z m -0.31,30.697 c -5.998,0 -11.734,1.139 -17.209,3.411 -5.479,2.277 -10.232,5.427 -14.264,9.458 -4.031,4.03 -7.238,8.735 -9.612,14.108 -2.379,5.378 -3.566,11.27 -3.566,17.674 0,5.998 1.188,11.735 3.566,17.21 2.374,5.479 5.581,10.286 9.612,14.419 4.031,4.137 8.784,7.393 14.264,9.767 5.475,2.379 11.211,3.566 17.209,3.566 5.993,0 11.73,-1.188 17.21,-3.566 5.475,-2.374 10.232,-5.63 14.264,-9.767 4.031,-4.133 7.233,-8.939 9.612,-14.419 2.374,-5.475 3.565,-11.212 3.565,-17.21 -0.62,-12.194 -4.961,-22.48 -13.022,-30.853 -8.063,-8.372 -18.504,-12.97 -31.318,-13.799 h -0.311 z"></path><path style="fill:var(--bs-navbar-color);" d="m 382.019,202.869 c 3.513,-0.204 6.821,1.191 9.923,4.186 3.101,2.999 4.65,6.255 4.65,9.768 V 325.66 c 0,10.131 -2.068,19.743 -6.201,28.837 -4.138,9.1 -9.719,17.055 -16.744,23.876 -7.03,6.822 -15.039,12.249 -24.031,16.279 -8.992,4.031 -18.45,6.047 -28.372,6.047 -10.131,0 -19.743,-1.962 -28.838,-5.892 -9.099,-3.925 -17.054,-9.303 -23.876,-16.124 -6.821,-6.821 -12.248,-14.777 -16.279,-23.876 -4.031,-9.094 -6.046,-18.809 -6.046,-29.147 0,-11.163 1.807,-20.979 5.426,-29.458 3.614,-8.474 9.041,-16.434 16.279,-23.876 v 0.311 c 7.646,-7.233 16.071,-12.714 25.271,-16.435 9.196,-3.721 18.653,-5.581 28.372,-5.581 5.785,0 12.66,0.93 20.62,2.791 7.956,1.86 15.863,5.479 23.722,10.853 v -45.892 c 0,-2.064 0.411,-4.031 1.24,-5.892 0.823,-1.86 1.909,-3.566 3.256,-5.116 1.342,-1.551 2.945,-2.738 4.806,-3.566 1.86,-0.823 3.722,-1.134 5.582,-0.93 z M 365.895,325.66 c 0,-5.581 -1.192,-11.057 -3.566,-16.435 -2.379,-5.373 -5.635,-10.179 -9.768,-14.418 -4.138,-4.235 -8.891,-7.598 -14.264,-10.078 -5.378,-2.48 -11.061,-3.721 -17.054,-3.721 -5.998,0 -11.734,1.191 -17.21,3.565 -5.479,2.379 -10.232,5.582 -14.264,9.613 -4.03,4.03 -7.238,8.788 -9.612,14.263 -2.379,5.48 -3.565,11.217 -3.565,17.21 0,6.201 1.187,11.991 3.565,17.364 2.374,5.378 5.582,10.078 9.612,14.108 4.031,4.031 8.784,7.238 14.264,9.612 5.476,2.379 11.212,3.566 17.21,3.566 5.993,0 11.676,-1.188 17.054,-3.566 5.373,-2.374 10.126,-5.581 14.264,-9.612 4.133,-4.03 7.389,-8.73 9.768,-14.108 2.373,-5.372 3.566,-11.162 3.566,-17.363 z"></path><path style="fill:var(--bs-navbar-color);" d="m 480.623,250.621 c 10.126,0 19.689,2.016 28.683,6.046 8.992,4.031 16.898,9.458 23.721,16.279 6.821,6.822 12.248,14.782 16.279,23.876 4.031,9.1 6.046,18.813 6.046,29.147 0,10.34 -1.967,20.001 -5.891,28.993 -3.93,8.992 -9.254,16.899 -15.97,23.721 -6.72,6.821 -14.627,12.199 -23.721,16.124 -9.099,3.93 -18.915,5.892 -29.458,5.892 -10.339,0 -20.053,-1.86 -29.147,-5.581 -9.099,-3.722 -17.054,-8.939 -23.876,-15.659 -6.821,-6.716 -12.199,-14.622 -16.124,-23.722 -3.929,-9.094 -5.892,-19.017 -5.892,-29.768 0,-10.334 1.909,-20 5.736,-28.992 3.823,-8.992 9.147,-16.846 15.97,-23.565 6.821,-6.716 14.83,-12.094 24.031,-16.124 9.196,-4.031 19.07,-6.251 29.613,-6.667 z m -0.31,30.697 c -5.998,0 -11.734,1.139 -17.209,3.411 -5.479,2.277 -10.232,5.427 -14.264,9.458 -4.031,4.03 -7.238,8.735 -9.612,14.108 -2.379,5.378 -3.566,11.27 -3.566,17.674 0,5.998 1.188,11.735 3.566,17.21 2.374,5.479 5.581,10.286 9.612,14.419 4.031,4.137 8.784,7.393 14.264,9.767 5.475,2.379 11.211,3.566 17.209,3.566 5.993,0 11.73,-1.188 17.21,-3.566 5.475,-2.374 10.232,-5.63 14.264,-9.767 4.031,-4.133 7.233,-8.939 9.612,-14.419 2.374,-5.475 3.565,-11.212 3.565,-17.21 -0.62,-12.194 -4.961,-22.48 -13.022,-30.853 -8.063,-8.372 -18.504,-12.97 -31.318,-13.799 h -0.311 z"></path><path style="fill:var(--bs-navbar-color);" d="m 638.142,250.621 c 10.126,0 19.689,2.016 28.683,6.046 8.992,4.031 16.898,9.458 23.721,16.279 6.821,6.822 12.248,14.782 16.279,23.876 4.031,9.1 6.046,18.813 6.046,29.147 0,10.34 -1.967,20.001 -5.891,28.993 -3.93,8.992 -9.254,16.899 -15.97,23.721 -6.72,6.821 -14.627,12.199 -23.721,16.124 -9.099,3.93 -18.915,5.892 -29.458,5.892 -10.339,0 -20.053,-1.86 -29.147,-5.581 -9.099,-3.722 -17.054,-8.939 -23.876,-15.659 -6.821,-6.716 -12.199,-14.622 -16.124,-23.722 -3.929,-9.094 -5.892,-19.017 -5.892,-29.768 0,-10.334 1.909,-20 5.736,-28.992 3.823,-8.992 9.147,-16.846 15.97,-23.565 6.821,-6.716 14.83,-12.094 24.031,-16.124 9.196,-4.031 19.07,-6.251 29.613,-6.667 z m -0.311,30.697 c -5.998,0 -11.734,1.139 -17.209,3.411 -5.479,2.277 -10.232,5.427 -14.264,9.458 -4.031,4.03 -7.238,8.735 -9.612,14.108 -2.379,5.378 -3.566,11.27 -3.566,17.674 0,5.998 1.188,11.735 3.566,17.21 2.374,5.479 5.581,10.286 9.612,14.419 4.031,4.137 8.784,7.393 14.264,9.767 5.475,2.379 11.211,3.566 17.209,3.566 5.993,0 11.73,-1.188 17.21,-3.566 5.475,-2.374 10.232,-5.63 14.264,-9.767 4.031,-4.133 7.233,-8.939 9.612,-14.419 2.374,-5.475 3.565,-11.212 3.565,-17.21 -0.62,-12.194 -4.961,-22.48 -13.023,-30.853 -8.062,-8.372 -18.503,-12.97 -31.317,-13.799 h -0.311 z"></path></g></defs></svg>', 1)),
        pt("a", {
          class: "nav-link",
          href: r.value ? n.value["odoo.url"] : `${Kr(t).prefix}/data/common/parameter/?noautofilter&name__contains=odoo`,
          target: r.value ? "_blank" : null,
          rel: r.value ? "noopener noreferrer" : null,
          "aria-label": "Odoo",
          style: { position: "relative", display: "inline-block" }
        }, [
          c[0] || (c[0] = pt("svg", {
            viewBox: "90 200 623 200",
            width: "3em",
            "aria-hidden": "true"
          }, [
            pt("use", { href: "#odoologo" })
          ], -1)),
          r.value ? qt("", !0) : (mt(), _t("span", Ds))
        ], 8, Rs),
        r.value ? qt("", !0) : (mt(), _t(Wt, { key: 0 }, [
          Xr("  ")
        ], 64))
      ])), [
        [l, a.value]
      ]);
    };
  }
};
Vn().navbarSlots.extra_user_context = Gr(ws);
const Ms = "odoo", Fs = 0, Us = [], js = { app: Ms, order: Fs, routes: Us };
export {
  Ms as app,
  js as default,
  Fs as order,
  Us as routes
};
