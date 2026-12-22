import { effectScope as Ur, computed as Pe, watch as xe, isRef as Wr, ref as oe, shallowRef as Vr, defineComponent as Ht, h as Ze, getCurrentInstance as $r, getCurrentScope as jr, onScopeDispose as Hn, Fragment as Ae, inject as Yr, onMounted as Kn, createVNode as Xn, Text as Hr, onBeforeUnmount as Kr, openBlock as ne, createElementBlock as re, unref as ue, createElementVNode as q, toDisplayString as Se, withDirectives as Xr, normalizeStyle as Gr, vModelText as Qr, normalizeClass as qr, createCommentVNode as tn, renderList as St } from "vue";
import { useSpaStore as Br, usePermissions as Jr, TitleRow as Zr, capfirst as Ct, apiGet as zr, preferenceVersionHeaders as es, applyPreferenceEnvelope as ts, apiPost as ns, apiFetch as rs } from "@spa";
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
const Tt = (e) => e && typeof e == "object" && !Array.isArray(e), Rt = (e, ...t) => {
  if (!t.length) return e;
  const n = t.shift();
  if (Tt(e) && Tt(n))
    for (const r in n)
      Tt(n[r]) ? (e[r] || Object.assign(e, { [r]: {} }), Rt(e[r], n[r])) : Object.assign(e, { [r]: n[r] });
  return Rt(e, ...t);
}, ss = Rt(
  {},
  { de: {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ausführen von SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ausführen" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Abbruch" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zugriff verweigert" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fehler" } }
  } },
  { es: {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ejecutar SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lanzar" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permiso denegado" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error" } }
  } },
  { fr: {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exécuter le SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lancer" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuler" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission refusée" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erreur" } }
  } },
  { he: {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Execute SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "השקה" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בטל" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שגיאה" } }
  } },
  { hr: {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Execute SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lansiraj" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odustani" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error" } }
  } },
  { it: {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Esegui SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "eseguire" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancella" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permesso negato" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Errore" } }
  } },
  { ja: {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Execute SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "起動" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "キャンセル" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "アクセス拒否" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "エラー" } }
  } },
  { nl: {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "SQL uitvoeren" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lanceer" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuleer" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toegang geweigerd" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fout" } }
  } },
  { "pt-br": {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Executar SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lançar" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permissão negada" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro" } }
  } },
  { pt: {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Execute SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lançar" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro" } }
  } },
  { ru: {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Выполнить SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "запуск" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Отмена" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ошибка" } }
  } },
  { uk: {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Виконати SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "запуск" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Скасувати" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "У дозволі відмовлено" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "помилка" } }
  } },
  { "zh-hans": {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Execute SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "执行" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "错误" } }
  } },
  { "zh-hant": {
    "Execute SQL": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Execute SQL" } },
    launch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "開辦" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消" } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "錯誤" } }
  } }
);
/*!
  * shared v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const ze = typeof window < "u", he = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), as = (e, t, n) => ls({ l: e, k: t, s: n }), ls = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), X = (e) => typeof e == "number" && isFinite(e), Gn = (e) => Xt(e) === "[object Date]", et = (e) => Xt(e) === "[object RegExp]", Kt = (e) => Y(e) && Object.keys(e).length === 0, G = Object.assign, os = Object.create, M = (e = null) => os(e);
let nn;
const rt = () => nn || (nn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : M()), is = Object.prototype.hasOwnProperty;
function se(e, t) {
  return is.call(e, t);
}
function K(e, t) {
  const n = e[t];
  return se(e, t) ? n : void 0;
}
function Qn(e) {
  return se(Object.prototype, e);
}
const j = Array.isArray, W = (e) => typeof e == "function", N = (e) => typeof e == "string", $ = (e) => typeof e == "boolean", w = (e) => e !== null && typeof e == "object", cs = (e) => w(e) && W(e.then) && W(e.catch), qn = Object.prototype.toString, Xt = (e) => qn.call(e), Y = (e) => Xt(e) === "[object Object]", Bn = (e) => e == null ? "" : j(e) || Y(e) && e.toString === qn ? JSON.stringify(e, null, 2) : String(e);
function Gt(e, t = "") {
  return e.reduce((n, r, s) => s === 0 ? n + r : n + t + r, "");
}
function us(e, t) {
  typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
function st(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function fs(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Jn = /^javascript:/i, ds = /^data:/i, ms = /^(?:href|xlink:href|src|data|action|formaction)$/i, _s = /^use$/i, ps = /^(?:href|xlink:href)$/i, Zn = /&#(?:x([0-9a-f]+)|(\d+));?/gi, gs = /&(?:Tab|NewLine);/g, Es = /&colon;?/gi, hs = /[\u0000-\u0020\u007f-\u009f]/g, bs = /^on\w/i, Ls = /^srcdoc$/i, Ss = /^(?:base|animate|set|script|plaintext)$/i, Cs = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, vt = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, It = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, Xe = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function zn(e, t, n) {
  const r = t || n;
  if (!r)
    return e;
  const s = Number.parseInt(r, t ? 16 : 10);
  return s <= 127 ? String.fromCharCode(s) : e;
}
function er(e) {
  return e.replace(Zn, zn).replace(gs, "").replace(Es, ":").replace(hs, "");
}
function Ts(e) {
  return Jn.test(er(e));
}
function vs(e) {
  const t = /url\s*\(/gi;
  let n = "", r = 0, s;
  for (; (s = t.exec(e)) !== null; ) {
    const a = s.index, o = t.lastIndex - 1;
    let i = o + 1, u = 1, f = null;
    for (; i < e.length; i++) {
      const L = e[i];
      if (f) {
        L === f && (f = null);
        continue;
      }
      if (L === '"' || L === "'")
        f = L;
      else if (L === "(")
        u++;
      else if (L === ")" && (u--, u === 0))
        break;
    }
    if (u !== 0)
      break;
    const _ = e.slice(o + 1, i).trim(), g = _.startsWith('"') && _.endsWith('"') || _.startsWith("'") && _.endsWith("'") ? _.slice(1, -1).trim() : _;
    n += e.slice(r, a), n += Ts(g) ? "url(about:blank)" : e.slice(a, i + 1), r = i + 1;
  }
  return n + e.slice(r);
}
function tr(e, t, n = "") {
  if (ms.test(e)) {
    const s = er(t);
    if (Jn.test(s) || ds.test(s) && ps.test(e) && _s.test(n))
      return "about:blank";
  }
  const r = e.toLowerCase() === "style" ? vs(t) : t;
  return fs(r);
}
function Ce(e) {
  return e.replace(/</g, "&lt;");
}
function Is(e, t, n, r, s) {
  let a = t;
  if (bs.test(t) ? (s.eventHandler = !0, a = `&#111;n${t.slice(2)}`) : Ls.test(t) && (s.srcdoc = !0, a = `&#115;${t.slice(1)}`), n === void 0)
    return a;
  const o = r || "";
  return `${a}=${o}${tr(t, n, e)}${o}`;
}
const ie = 0, rn = 1, sn = 2, ys = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, Ns = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, Os = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, Ps = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, ks = /^(?:foreignobject|desc|title)$/, As = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, nr = /^(?:mi|mo|mn|ms|mtext)$/, Rs = /^(?:text\/html|application\/xhtml\+xml)$/i;
function wt(e) {
  return e.replace(/[A-Z]+/g, (t) => t.toLowerCase());
}
function ws(e, t) {
  return !!e && e.namespace !== ie && (!e.integration || nr.test(e.name) && (t === "mglyph" || t === "malignmark")) && !(e.name === "annotation-xml" && t === "svg");
}
function Ds(e, t) {
  return Ns.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
}
function Qt(e, t, n) {
  let r = "";
  for (let s = e.length - 1; s >= t; s--) {
    const a = e[s];
    a.namespace === ie && a.name === "form" ? n[a.part] = Ce(n[a.part]) : r += `</${a.name}>`;
  }
  return e.length = t, r;
}
function rr(e, t) {
  let n = e.length;
  for (; n > 0 && e[n - 1].namespace !== ie && !e[n - 1].integration; )
    n--;
  return Qt(e, n, t);
}
function Fs(e, t, n, r, s, a) {
  const o = t.length + 1;
  let i = "";
  const u = e[e.length - 1];
  if (ws(u, n)) {
    if (!Ds(n, r)) {
      const f = u.namespace === sn && n === "annotation-xml" ? tr("encoding", r.get("encoding") || "").replace(Zn, zn) : "";
      if (f.includes("&")) {
        a.encoding = !0;
        return;
      }
      return s || e.push({
        name: n,
        namespace: u.namespace,
        integration: u.namespace === rn ? ks.test(n) : nr.test(n) || Rs.test(f),
        part: o
      }), i;
    }
    i = rr(e, t);
  }
  if (Os.test(n))
    for (let f = e.length - 1; f >= 0; f--) {
      const _ = e[f];
      if (_.namespace === ie ? Ps.test(_.name) : _.integration)
        break;
      if (_.namespace === ie && _.name === "p") {
        i += Qt(e, f, t);
        break;
      }
    }
  if (!As.test(n))
    return n === "svg" || n === "math" ? s || e.push({
      name: n,
      namespace: n === "svg" ? rn : sn,
      integration: !1,
      part: o
    }) : ys.test(n) || e.push({ name: n, namespace: ie, integration: !1, part: o }), i;
}
function Ms(e, t, n) {
  let r = "";
  (n === "p" || n === "br") && (r = rr(e, t));
  let s = e.length - 1;
  for (; s >= 0 && e[s].namespace !== ie && e[s].name !== n; )
    s--;
  if (!(s >= 0 && e[s].namespace !== ie)) for (; s >= 0 && !(e[s].namespace === ie && e[s].name === n); )
    s--;
  return s < 0 ? n === "br" || n === "p" ? r : void 0 : (r += Qt(e, s + 1, t), e.length = s, r);
}
function sr(e, t, n) {
  vt.lastIndex = t;
  const r = vt.exec(e);
  if (!r)
    return;
  const [, s, a] = r;
  let o = r[0];
  const i = /* @__PURE__ */ new Map();
  let u;
  for (It.lastIndex = vt.lastIndex; u = It.exec(e); ) {
    const [f, _, g, L, C, P, v, O] = u;
    if (g) {
      const d = It.lastIndex;
      return [
        s ? e.slice(t, d) : o + f,
        a,
        d,
        !s && _.endsWith("/"),
        i
      ];
    }
    if (C && !v)
      break;
    if (!s) {
      const d = C ? P : O, h = wt(L);
      i.has(h) || i.set(h, d || ""), o += _ + Is(a, L, d, C, n);
    }
  }
  return [o, a, -1, !1, i];
}
function xs(e, t, n) {
  for (let r = e.indexOf("</", t); r !== -1; r = e.indexOf("</", r + 2)) {
    const s = sr(e, r, {});
    if (s && s[1].toLowerCase() === n.toLowerCase())
      return s[2] === -1 ? -1 : r;
  }
  return -1;
}
function Us(e) {
  const t = {}, n = [], r = [];
  let s = 0, a;
  for (; (a = e.indexOf("<", s)) !== -1; ) {
    n.push(e.slice(s, a)), s = a + 1;
    const o = sr(e, a, t);
    if (o) {
      const [i, u, f, _, g] = o;
      if (f === -1) {
        t.unclosed = !0, n.push(Ce(e.slice(a))), s = e.length;
        break;
      }
      if (s = f, i[1] === "/") {
        const L = Ms(r, n, wt(u));
        L === void 0 ? t.closed = !0 : (L && (t.closed = !0), n.push(L + i));
      } else if (Ss.test(u))
        t.element = !0, n.push(Ce(i));
      else {
        let L = "", C = i, P = _;
        if (Cs.test(u)) {
          const O = xs(e, f, u);
          if (O === -1) {
            t.unclosed = !0, n.push(Ce(i));
            continue;
          }
          L = Ce(e.slice(f, O)), s = O, _ && (t.selfClosing = !0, C = i.replace(/\/+>$/, ">"), P = !1);
        }
        const v = Fs(r, n, wt(u), g, P, t);
        v === void 0 ? (t.closed = !0, n.push(Ce(i) + L)) : n.push(v, C + L);
      }
      continue;
    }
    if (Xe.lastIndex = a, Xe.test(e)) {
      n.push(e.slice(a, Xe.lastIndex)), s = Xe.lastIndex;
      continue;
    }
    e.startsWith("<!--", a) && (t.unclosed = !0), n.push("&lt;");
  }
  n.push(e.slice(s));
  for (let o = r.length - 1; o >= 0; o--) {
    const i = r[o];
    t.closed = !0, i.namespace === ie && i.name === "form" ? n[i.part] = Ce(n[i.part]) : n.push(`</${i.name}>`);
  }
  return n.join("");
}
const an = (e) => !w(e) || j(e);
function Je(e, t) {
  if (an(e) || an(t) || t === Object.prototype)
    throw new Error("Invalid value");
  const n = [{ src: e, des: t }];
  for (; n.length; ) {
    const { src: r, des: s } = n.pop();
    Object.keys(r).forEach((a) => {
      if (a === "__proto__")
        return;
      const o = r[a];
      if (j(o)) {
        const i = [];
        i.length = o.length, s[a] = i, n.push({ src: o, des: i });
      } else w(o) ? ((!w(s[a]) || j(s[a])) && (s[a] = M()), n.push({ src: o, des: s[a] })) : s[a] = o;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function Ws(e, t, n) {
  return { line: e, column: t, offset: n };
}
function Dt(e, t, n) {
  return { start: e, end: t };
}
const F = {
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
}, Vs = 17;
function at(e, t, n = {}) {
  const { domain: r, messages: s, args: a } = n, o = e, i = new SyntaxError(String(o));
  return i.code = e, t && (i.location = t), i.domain = r, i;
}
function $s(e) {
  throw e;
}
const fe = " ", js = "\r", z = `
`, Ys = "\u2028", Hs = "\u2029";
function Ks(e) {
  const t = e;
  let n = 0, r = 1, s = 1, a = 0;
  const o = (S) => t[S] === js && t[S + 1] === z, i = (S) => t[S] === z, u = (S) => t[S] === Hs, f = (S) => t[S] === Ys, _ = (S) => o(S) || i(S) || u(S) || f(S), g = () => n, L = () => r, C = () => s, P = () => a, v = (S) => o(S) || u(S) || f(S) ? z : t[S], O = () => v(n), d = () => v(n + a);
  function h() {
    return a = 0, _(n) && (r++, s = 0), o(n) && n++, n++, s++, t[n];
  }
  function I() {
    return o(n + a) && a++, a++, t[n + a];
  }
  function E() {
    n = 0, r = 1, s = 1, a = 0;
  }
  function A(S = 0) {
    a = S;
  }
  function T() {
    const S = n + a;
    for (; S !== n; )
      h();
    a = 0;
  }
  return {
    index: g,
    line: L,
    column: C,
    peekOffset: P,
    charAt: v,
    currentChar: O,
    currentPeek: d,
    next: h,
    peek: I,
    reset: E,
    resetPeek: A,
    skipToPeek: T
  };
}
const de = void 0, ln = "	", on = "'", Xs = "tokenizer";
function Gs(e, t = {}) {
  const n = t.location !== !1, r = Ks(e), s = () => r.index(), a = () => Ws(r.line(), r.column(), r.index()), o = a(), i = s(), u = {
    currentType: 13,
    offset: i,
    startLoc: o,
    endLoc: o,
    lastType: 13,
    lastOffset: i,
    lastStartLoc: o,
    lastEndLoc: o,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, f = () => u, { onError: _ } = t;
  function g(l, c, p, ...y) {
    const V = f();
    if (c.column += p, c.offset += p, _) {
      const J = n ? Dt(V.startLoc, c) : null, Ne = at(l, J, {
        domain: Xs,
        args: y
      });
      _(Ne);
    }
  }
  function L(l, c, p) {
    l.endLoc = a(), l.currentType = c;
    const y = { type: c };
    return n && (y.loc = Dt(l.startLoc, l.endLoc)), p != null && (y.value = p), y;
  }
  const C = (l) => L(
    l,
    13
    /* TokenTypes.EOF */
  );
  function P(l, c) {
    return l.currentChar() === c ? (l.next(), c) : (g(F.EXPECTED_TOKEN, a(), 0, c), "");
  }
  function v(l) {
    let c = "";
    for (; l.currentPeek() === fe || l.currentPeek() === z; )
      c += l.currentPeek(), l.peek();
    return c;
  }
  function O(l) {
    const c = v(l);
    return l.skipToPeek(), c;
  }
  function d(l) {
    if (l === de)
      return !1;
    const c = l.charCodeAt(0);
    return c >= 97 && c <= 122 || // a-z
    c >= 65 && c <= 90 || // A-Z
    c === 95;
  }
  function h(l) {
    if (l === de)
      return !1;
    const c = l.charCodeAt(0);
    return c >= 48 && c <= 57;
  }
  function I(l, c) {
    const { currentType: p } = c;
    if (p !== 2)
      return !1;
    v(l);
    const y = d(l.currentPeek());
    return l.resetPeek(), y;
  }
  function E(l, c) {
    const { currentType: p } = c;
    if (p !== 2)
      return !1;
    v(l);
    const y = l.currentPeek() === "-" ? l.peek() : l.currentPeek(), V = h(y);
    return l.resetPeek(), V;
  }
  function A(l, c) {
    const { currentType: p } = c;
    if (p !== 2)
      return !1;
    v(l);
    const y = l.currentPeek() === on;
    return l.resetPeek(), y;
  }
  function T(l, c) {
    const { currentType: p } = c;
    if (p !== 7)
      return !1;
    v(l);
    const y = l.currentPeek() === ".";
    return l.resetPeek(), y;
  }
  function S(l, c) {
    const { currentType: p } = c;
    if (p !== 8)
      return !1;
    v(l);
    const y = d(l.currentPeek());
    return l.resetPeek(), y;
  }
  function R(l, c) {
    const { currentType: p } = c;
    if (!(p === 7 || p === 11))
      return !1;
    v(l);
    const y = l.currentPeek() === ":";
    return l.resetPeek(), y;
  }
  function U(l, c) {
    const { currentType: p } = c;
    if (p !== 9)
      return !1;
    const V = (() => {
      for (; l.currentPeek() === z; )
        l.peek();
      const J = l.currentPeek();
      return J === "{" ? d(l.peek()) : J === "@" || J === "|" || J === ":" || J === "." || J === fe || !J ? !1 : x(l, !1);
    })();
    return l.resetPeek(), V;
  }
  function k(l) {
    v(l);
    const c = l.currentPeek() === "|";
    return l.resetPeek(), c;
  }
  function x(l, c = !0) {
    let p = !1, y = l.currentPeek();
    for (; y === fe || y === z; )
      p = !0, l.peek(), y = l.currentPeek();
    let V = !0;
    return y === "{" || y === "@" || !y ? V = p : y === "|" && (V = !p), c && l.resetPeek(), V;
  }
  function D(l, c) {
    const p = l.currentChar();
    return p === de ? de : c(p) ? (l.next(), p) : null;
  }
  function Z(l) {
    const c = l.charCodeAt(0);
    return c >= 97 && c <= 122 || // a-z
    c >= 65 && c <= 90 || // A-Z
    c >= 48 && c <= 57 || // 0-9
    c === 95 || // _
    c === 36;
  }
  function ge(l) {
    return D(l, Z);
  }
  function ce(l) {
    const c = l.charCodeAt(0);
    return c >= 97 && c <= 122 || // a-z
    c >= 65 && c <= 90 || // A-Z
    c >= 48 && c <= 57 || // 0-9
    c === 95 || // _
    c === 36 || // $
    c === 45;
  }
  function it(l) {
    return D(l, ce);
  }
  function ct(l) {
    const c = l.charCodeAt(0);
    return c >= 48 && c <= 57;
  }
  function ut(l) {
    return D(l, ct);
  }
  function ft(l) {
    const c = l.charCodeAt(0);
    return c >= 48 && c <= 57 || // 0-9
    c >= 65 && c <= 70 || // A-F
    c >= 97 && c <= 102;
  }
  function dt(l) {
    return D(l, ft);
  }
  function ae(l) {
    let c = "", p = "";
    for (; c = ut(l); )
      p += c;
    return p;
  }
  function je(l) {
    let c = "";
    for (; ; ) {
      const p = l.currentChar();
      if (p === "\\") {
        const y = l.peek();
        y === "{" || y === "}" || y === "@" || y === "|" || y === "\\" ? (c += p + y, l.next(), l.next()) : (l.resetPeek(), c += p, l.next());
      } else {
        if (p === "{" || p === "}" || p === "@" || p === "|" || !p)
          break;
        if (p === fe || p === z)
          if (x(l)) {
            let y = p;
            do
              c += y, l.next(), y = l.currentChar();
            while (y === fe || y === z);
          } else {
            if (k(l))
              break;
            c += p, l.next();
          }
        else
          c += p, l.next();
      }
    }
    return c;
  }
  function mt(l) {
    O(l);
    let c = "", p = "";
    for (; c = it(l); )
      p += c;
    const y = l.currentChar();
    if (y && y !== "}" && y !== de && y !== fe && y !== z && y !== "　") {
      const V = He(l);
      return g(F.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, p + V), p + V;
    }
    return l.currentChar() === de && g(F.UNTERMINATED_CLOSING_BRACE, a(), 0), p;
  }
  function _t(l) {
    O(l);
    let c = "";
    return l.currentChar() === "-" ? (l.next(), c += `-${ae(l)}`) : c += ae(l), l.currentChar() === de && g(F.UNTERMINATED_CLOSING_BRACE, a(), 0), c;
  }
  function pt(l) {
    return l !== on && l !== z;
  }
  function gt(l) {
    O(l), P(l, "'");
    let c = "", p = "";
    for (; c = D(l, pt); )
      c === "\\" ? p += en(l) : p += c;
    const y = l.currentChar();
    return y === z || y === de ? (g(F.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, a(), 0), y === z && (l.next(), P(l, "'")), p) : (P(l, "'"), p);
  }
  function en(l) {
    const c = l.currentChar();
    switch (c) {
      case "\\":
      case "'":
        return l.next(), `\\${c}`;
      case "u":
        return Ye(l, c, 4);
      case "U":
        return Ye(l, c, 6);
      default:
        return g(F.UNKNOWN_ESCAPE_SEQUENCE, a(), 0, c), "";
    }
  }
  function Ye(l, c, p) {
    P(l, c);
    let y = "";
    for (let V = 0; V < p; V++) {
      const J = dt(l);
      if (!J) {
        g(F.INVALID_UNICODE_ESCAPE_SEQUENCE, a(), 0, `\\${c}${y}${l.currentChar()}`);
        break;
      }
      y += J;
    }
    return `\\${c}${y}`;
  }
  function Et(l) {
    return l !== "{" && l !== "}" && l !== fe && l !== z;
  }
  function He(l) {
    O(l);
    let c = "", p = "";
    for (; c = D(l, Et); )
      p += c;
    return p;
  }
  function ht(l) {
    let c = "", p = "";
    for (; c = ge(l); )
      p += c;
    return p;
  }
  function bt(l) {
    return !(l === "{" || l === "@" || l === "|" || l === "(" || l === ")" || l === fe || l === ln || l === z);
  }
  function Ke(l) {
    for (; l.currentChar() === ln; )
      l.next();
    let c = "", p;
    for (; (p = l.currentChar()) && bt(p); )
      c += p, l.next();
    return c;
  }
  function De(l) {
    O(l);
    const c = P(
      l,
      "|"
      /* TokenChars.Pipe */
    );
    return O(l), c;
  }
  function Fe(l, c) {
    let p = null;
    switch (l.currentChar()) {
      case "{":
        return c.braceNest >= 1 && g(F.NOT_ALLOW_NEST_PLACEHOLDER, a(), 0), l.next(), p = L(
          c,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), O(l), c.braceNest++, p;
      case "}":
        return c.braceNest > 0 && c.currentType === 2 && g(F.EMPTY_PLACEHOLDER, a(), 0), l.next(), p = L(
          c,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), c.braceNest--, c.braceNest > 0 && O(l), c.inLinked && c.braceNest === 0 && (c.inLinked = !1), p;
      case "@":
        return c.braceNest > 0 && g(F.UNTERMINATED_CLOSING_BRACE, a(), 0), p = Ie(l, c) || C(c), c.braceNest = 0, p;
      default: {
        let V = !0, J = !0, Ne = !0;
        if (k(l))
          return c.braceNest > 0 && g(F.UNTERMINATED_CLOSING_BRACE, a(), 0), p = L(c, 1, De(l)), c.braceNest = 0, c.inLinked = !1, p;
        if (c.braceNest > 0 && (c.currentType === 4 || c.currentType === 5 || c.currentType === 6))
          return g(F.UNTERMINATED_CLOSING_BRACE, a(), 0), c.braceNest = 0, ye(l, c);
        if (V = I(l, c))
          return p = L(c, 4, mt(l)), O(l), p;
        if (J = E(l, c))
          return p = L(c, 5, _t(l)), O(l), p;
        if (Ne = A(l, c))
          return p = L(c, 6, gt(l)), O(l), p;
        if (!V && !J && !Ne)
          return p = L(c, 12, He(l)), g(F.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, p.value), O(l), p;
        break;
      }
    }
    return p;
  }
  function Ie(l, c) {
    const { currentType: p } = c;
    let y = null;
    const V = l.currentChar();
    switch ((p === 7 || p === 8 || p === 11 || p === 9) && (V === z || V === fe) && g(F.INVALID_LINKED_FORMAT, a(), 0), V) {
      case "@":
        return l.next(), y = L(
          c,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), c.inLinked = !0, y;
      case ".":
        return O(l), l.next(), L(
          c,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return O(l), l.next(), L(
          c,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return k(l) ? (y = L(c, 1, De(l)), c.braceNest = 0, c.inLinked = !1, y) : T(l, c) || R(l, c) ? (O(l), Ie(l, c)) : S(l, c) ? (O(l), L(c, 11, ht(l))) : U(l, c) ? (O(l), V === "{" ? Fe(l, c) || y : L(c, 10, Ke(l))) : (p === 7 && g(F.INVALID_LINKED_FORMAT, a(), 0), c.braceNest = 0, c.inLinked = !1, ye(l, c));
    }
  }
  function ye(l, c) {
    let p = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (c.braceNest > 0)
      return Fe(l, c) || C(c);
    if (c.inLinked)
      return Ie(l, c) || C(c);
    switch (l.currentChar()) {
      case "{":
        return Fe(l, c) || C(c);
      case "}":
        return g(F.UNBALANCED_CLOSING_BRACE, a(), 0), l.next(), L(
          c,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Ie(l, c) || C(c);
      default: {
        if (k(l))
          return p = L(c, 1, De(l)), c.braceNest = 0, c.inLinked = !1, p;
        if (x(l))
          return L(c, 0, je(l));
        break;
      }
    }
    return p;
  }
  function Lt() {
    const { currentType: l, offset: c, startLoc: p, endLoc: y } = u;
    return u.lastType = l, u.lastOffset = c, u.lastStartLoc = p, u.lastEndLoc = y, u.offset = s(), u.startLoc = a(), r.currentChar() === de ? L(
      u,
      13
      /* TokenTypes.EOF */
    ) : ye(r, u);
  }
  return {
    nextToken: Lt,
    currentOffset: s,
    currentPosition: a,
    context: f
  };
}
const Qs = "parser", qs = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, Bs = /\\([\\@{}|])/g;
function Js(e, t) {
  return t;
}
function Zs(e, t, n) {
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
function zs(e = {}) {
  const t = e.location !== !1, { onError: n } = e;
  function r(d, h, I, E, ...A) {
    const T = d.currentPosition();
    if (T.offset += E, T.column += E, n) {
      const S = t ? Dt(I, T) : null, R = at(h, S, {
        domain: Qs,
        args: A
      });
      n(R);
    }
  }
  function s(d, h, I) {
    const E = { type: d };
    return t && (E.start = h, E.end = h, E.loc = { start: I, end: I }), E;
  }
  function a(d, h, I, E) {
    t && (d.end = h, d.loc && (d.loc.end = I));
  }
  function o(d, h) {
    const I = d.context(), E = s(3, I.offset, I.startLoc);
    return E.value = h.replace(Bs, Js), a(E, d.currentOffset(), d.currentPosition()), E;
  }
  function i(d, h) {
    const I = d.context(), { lastOffset: E, lastStartLoc: A } = I, T = s(5, E, A);
    return T.index = parseInt(h, 10), d.nextToken(), a(T, d.currentOffset(), d.currentPosition()), T;
  }
  function u(d, h) {
    const I = d.context(), { lastOffset: E, lastStartLoc: A } = I, T = s(4, E, A);
    return T.key = h, d.nextToken(), a(T, d.currentOffset(), d.currentPosition()), T;
  }
  function f(d, h) {
    const I = d.context(), { lastOffset: E, lastStartLoc: A } = I, T = s(9, E, A);
    return T.value = h.replace(qs, Zs), d.nextToken(), a(T, d.currentOffset(), d.currentPosition()), T;
  }
  function _(d) {
    const h = d.nextToken(), I = d.context(), { lastOffset: E, lastStartLoc: A } = I, T = s(8, E, A);
    return h.type !== 11 ? (r(d, F.UNEXPECTED_EMPTY_LINKED_MODIFIER, I.lastStartLoc, 0), T.value = "", a(T, E, A), {
      nextConsumeToken: h,
      node: T
    }) : (h.value == null && r(d, F.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, le(h)), T.value = h.value || "", a(T, d.currentOffset(), d.currentPosition()), {
      node: T
    });
  }
  function g(d, h) {
    const I = d.context(), E = s(7, I.offset, I.startLoc);
    return E.value = h, a(E, d.currentOffset(), d.currentPosition()), E;
  }
  function L(d) {
    const h = d.context(), I = s(6, h.offset, h.startLoc);
    let E = d.nextToken();
    if (E.type === 8) {
      const A = _(d);
      I.modifier = A.node, E = A.nextConsumeToken || d.nextToken();
    }
    switch (E.type !== 9 && r(d, F.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, le(E)), E = d.nextToken(), E.type === 2 && (E = d.nextToken()), E.type) {
      case 10:
        E.value == null && r(d, F.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, le(E)), I.key = g(d, E.value || "");
        break;
      case 4:
        E.value == null && r(d, F.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, le(E)), I.key = u(d, E.value || "");
        break;
      case 5:
        E.value == null && r(d, F.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, le(E)), I.key = i(d, E.value || "");
        break;
      case 6:
        E.value == null && r(d, F.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, le(E)), I.key = f(d, E.value || "");
        break;
      default: {
        r(d, F.UNEXPECTED_EMPTY_LINKED_KEY, h.lastStartLoc, 0);
        const A = d.context(), T = s(7, A.offset, A.startLoc);
        return T.value = "", a(T, A.offset, A.startLoc), I.key = T, a(I, A.offset, A.startLoc), {
          nextConsumeToken: E,
          node: I
        };
      }
    }
    return a(I, d.currentOffset(), d.currentPosition()), {
      node: I
    };
  }
  function C(d) {
    const h = d.context(), I = h.currentType === 1 ? d.currentOffset() : h.offset, E = h.currentType === 1 ? h.endLoc : h.startLoc, A = s(2, I, E);
    A.items = [];
    let T = null;
    do {
      const U = T || d.nextToken();
      switch (T = null, U.type) {
        case 0:
          U.value == null && r(d, F.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, le(U)), A.items.push(o(d, U.value || ""));
          break;
        case 5:
          U.value == null && r(d, F.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, le(U)), A.items.push(i(d, U.value || ""));
          break;
        case 4:
          U.value == null && r(d, F.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, le(U)), A.items.push(u(d, U.value || ""));
          break;
        case 6:
          U.value == null && r(d, F.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, le(U)), A.items.push(f(d, U.value || ""));
          break;
        case 7: {
          const k = L(d);
          A.items.push(k.node), T = k.nextConsumeToken || null;
          break;
        }
      }
    } while (h.currentType !== 13 && h.currentType !== 1);
    const S = h.currentType === 1 ? h.lastOffset : d.currentOffset(), R = h.currentType === 1 ? h.lastEndLoc : d.currentPosition();
    return a(A, S, R), A;
  }
  function P(d, h, I, E) {
    const A = d.context();
    let T = E.items.length === 0;
    const S = s(1, h, I);
    S.cases = [], S.cases.push(E);
    do {
      const R = C(d);
      T || (T = R.items.length === 0), S.cases.push(R);
    } while (A.currentType !== 13);
    return T && r(d, F.MUST_HAVE_MESSAGES_IN_PLURAL, I, 0), a(S, d.currentOffset(), d.currentPosition()), S;
  }
  function v(d) {
    const h = d.context(), { offset: I, startLoc: E } = h, A = C(d);
    return h.currentType === 13 ? A : P(d, I, E, A);
  }
  function O(d) {
    const h = Gs(d, G({}, e)), I = h.context(), E = s(0, I.offset, I.startLoc);
    return t && E.loc && (E.loc.source = d), E.body = v(h), e.onCacheKey && (E.cacheKey = e.onCacheKey(d)), I.currentType !== 13 && r(h, F.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, d[I.offset] || ""), a(E, h.currentOffset(), h.currentPosition()), E;
  }
  return { parse: O };
}
function le(e) {
  if (e.type === 13)
    return "EOF";
  const t = (e.value || "").replace(/\r?\n/gu, "\\n");
  return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function ea(e, t = {}) {
  const n = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => n, helper: (a) => (n.helpers.add(a), a) };
}
function cn(e, t) {
  for (let n = 0; n < e.length; n++)
    qt(e[n], t);
}
function qt(e, t) {
  switch (e.type) {
    case 1:
      cn(e.cases, t), t.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      cn(e.items, t);
      break;
    case 6: {
      qt(e.key, t), t.helper(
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
function ta(e, t = {}) {
  const n = ea(e);
  n.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && qt(e.body, n);
  const r = n.context();
  e.helpers = Array.from(r.helpers);
}
function na(e) {
  const t = e.body;
  return t.type === 2 ? un(t) : t.cases.forEach((n) => un(n)), e;
}
function un(e) {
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
      e.static = Gt(t);
      for (let n = 0; n < e.items.length; n++) {
        const r = e.items[n];
        (r.type === 3 || r.type === 9) && delete r.value;
      }
    }
  }
}
function ke(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const t = e;
      ke(t.body), t.b = t.body, delete t.body;
      break;
    }
    case 1: {
      const t = e, n = t.cases;
      for (let r = 0; r < n.length; r++)
        ke(n[r]);
      t.c = n, delete t.cases;
      break;
    }
    case 2: {
      const t = e, n = t.items;
      for (let r = 0; r < n.length; r++)
        ke(n[r]);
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
      ke(t.key), t.k = t.key, delete t.key, t.modifier && (ke(t.modifier), t.m = t.modifier, delete t.modifier);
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
function ra(e, t) {
  const { filename: n, breakLineCode: r, needIndent: s } = t, a = t.location !== !1, o = {
    filename: n,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: r,
    needIndent: s,
    indentLevel: 0
  };
  a && e.loc && (o.source = e.loc.source);
  const i = () => o;
  function u(v, O) {
    o.code += v;
  }
  function f(v, O = !0) {
    const d = O ? r : "";
    u(s ? d + "  ".repeat(v) : d);
  }
  function _(v = !0) {
    const O = ++o.indentLevel;
    v && f(O);
  }
  function g(v = !0) {
    const O = --o.indentLevel;
    v && f(O);
  }
  function L() {
    f(o.indentLevel);
  }
  return {
    context: i,
    push: u,
    indent: _,
    deindent: g,
    newline: L,
    helper: (v) => `_${v}`,
    needIndent: () => o.needIndent
  };
}
function sa(e, t) {
  const { helper: n } = e;
  e.push(`${n(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), we(e, t.key), t.modifier ? (e.push(", "), we(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function aa(e, t) {
  const { helper: n, needIndent: r } = e;
  e.push(`${n(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(r());
  const s = t.items.length;
  for (let a = 0; a < s && (we(e, t.items[a]), a !== s - 1); a++)
    e.push(", ");
  e.deindent(r()), e.push("])");
}
function la(e, t) {
  const { helper: n, needIndent: r } = e;
  if (t.cases.length > 1) {
    e.push(`${n(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(r());
    const s = t.cases.length;
    for (let a = 0; a < s && (we(e, t.cases[a]), a !== s - 1); a++)
      e.push(", ");
    e.deindent(r()), e.push("])");
  }
}
function oa(e, t) {
  t.body ? we(e, t.body) : e.push("null");
}
function we(e, t) {
  const { helper: n } = e;
  switch (t.type) {
    case 0:
      oa(e, t);
      break;
    case 1:
      la(e, t);
      break;
    case 2:
      aa(e, t);
      break;
    case 6:
      sa(e, t);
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
const ia = (e, t = {}) => {
  const n = N(t.mode) ? t.mode : "normal", r = N(t.filename) ? t.filename : "message.intl";
  t.sourceMap;
  const s = t.breakLineCode != null ? t.breakLineCode : n === "arrow" ? ";" : `
`, a = t.needIndent ? t.needIndent : n !== "arrow", o = e.helpers || [], i = ra(e, {
    filename: r,
    breakLineCode: s,
    needIndent: a
  });
  i.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), i.indent(a), o.length > 0 && (i.push(`const { ${Gt(o.map((_) => `${_}: _${_}`), ", ")} } = ctx`), i.newline()), i.push("return "), we(i, e), i.deindent(a), i.push("}"), delete e.helpers;
  const { code: u, map: f } = i.context();
  return {
    ast: e,
    code: u,
    map: f ? f.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function ca(e, t = {}) {
  const n = G({}, t), r = !!n.jit, s = !!n.minify, a = n.optimize == null ? !0 : n.optimize, i = zs(n).parse(e);
  return r ? (a && na(i), s && ke(i), { ast: i, code: "" }) : (ta(i, n), ia(i, n));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function ua() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (rt().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function ve(e) {
  return w(e) && lt(e) === 0 && (se(e, "b") || se(e, "body"));
}
const ar = ["b", "body"];
function lr(e) {
  return be(e, ar);
}
const or = ["c", "cases"];
function fa(e) {
  return be(e, or, []);
}
const ir = ["s", "static"];
function cr(e) {
  return be(e, ir);
}
const ur = ["i", "items"];
function da(e) {
  return be(e, ur, []);
}
const fr = ["t", "type"];
function lt(e) {
  return be(e, fr);
}
const dr = ["v", "value"];
function Ge(e, t) {
  const n = be(e, dr);
  if (n != null)
    return n;
  throw Ue(t);
}
const mr = ["m", "modifier"];
function ma(e) {
  return be(e, mr);
}
const _r = ["k", "key"];
function _a(e) {
  const t = be(e, _r);
  if (t)
    return t;
  throw Ue(
    6
    /* NodeTypes.Linked */
  );
}
function be(e, t, n) {
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    if (se(e, s) && e[s] != null)
      return e[s];
  }
  return n;
}
const pr = [
  ...ar,
  ...or,
  ...ir,
  ...ur,
  ..._r,
  ...mr,
  ...dr,
  ...fr,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function Ue(e) {
  return new Error(`unhandled node type: ${e}`);
}
function yt(e) {
  return (n) => pa(n, e);
}
function pa(e, t) {
  const n = lr(t);
  if (n == null)
    throw Ue(
      0
      /* NodeTypes.Resource */
    );
  if (lt(n) === 1) {
    const a = fa(n);
    return e.plural(a.reduce((o, i) => [
      ...o,
      fn(e, i)
    ], []));
  } else
    return fn(e, n);
}
function fn(e, t) {
  const n = cr(t);
  if (n != null)
    return e.type === "text" ? n : e.normalize([n]);
  {
    const r = da(t).reduce((s, a) => [...s, Ft(e, a)], []);
    return e.normalize(r);
  }
}
function Ft(e, t) {
  const n = lt(t);
  switch (n) {
    case 3:
      return Ge(t, n);
    case 9:
      return Ge(t, n);
    case 4: {
      const r = t;
      if (se(r, "k") && r.k)
        return e.interpolate(e.named(r.k));
      if (se(r, "key") && r.key)
        return e.interpolate(e.named(r.key));
      throw Ue(n);
    }
    case 5: {
      const r = t;
      if (se(r, "i") && X(r.i))
        return e.interpolate(e.list(r.i));
      if (se(r, "index") && X(r.index))
        return e.interpolate(e.list(r.index));
      throw Ue(n);
    }
    case 6: {
      const r = t, s = ma(r), a = _a(r);
      return e.linked(Ft(e, a), s ? Ft(e, s) : void 0, e.type);
    }
    case 7:
      return Ge(t, n);
    case 8:
      return Ge(t, n);
    default:
      throw new Error(`unhandled node on format message part: ${n}`);
  }
}
const gr = /* @__PURE__ */ Symbol("__staticMessage");
let dn = M(), mn = /* @__PURE__ */ new Map(), Nt = /* @__PURE__ */ new Map(), _n = [], Qe = 0;
const ga = 1e4, Ea = 256;
function pn(e, t) {
  const n = lr(t);
  if (n != null && lt(n) !== 1) {
    const r = cr(n);
    N(r) && (e[gr] = r);
  }
  return e;
}
function ha(e, t = {}) {
  let n = !1;
  const r = t.onError || $s;
  return t.onError = (s) => {
    n = !0, r(s);
  }, { ...ca(e, t), detectError: n };
}
// @__NO_SIDE_EFFECTS__
function ba(e, t) {
  if (N(e)) {
    $(t.warnHtmlMessage) && t.warnHtmlMessage;
    const n = t.key === e, s = (n ? Nt : mn).get(e);
    if (s)
      return s;
    const { ast: a, detectError: o } = ha(e, {
      ...t,
      location: !1,
      jit: !0
    }), i = yt(a);
    if (!o) {
      const u = pn(i, a);
      if (!n)
        mn.set(e, u);
      else if (e.length <= Ea) {
        const f = _n[Qe];
        f !== void 0 && Nt.delete(f), Nt.set(e, u), _n[Qe] = e, Qe = (Qe + 1) % ga;
      }
    }
    return i;
  } else {
    if (!ve(e))
      return (() => e);
    const n = e.cacheKey;
    if (n) {
      const r = dn[n];
      return r || (dn[n] = pn(yt(e), e));
    } else
      return yt(e);
  }
}
let We = null;
function La(e) {
  We = e;
}
function Sa(e, t, n) {
  We && We.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: t,
    meta: n
  });
}
const Ca = /* @__PURE__ */ Ta("function:translate");
function Ta(e) {
  return (t) => We && We.emit(e, t);
}
const me = {
  INVALID_ARGUMENT: Vs,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, va = 24;
function _e(e) {
  return at(e, null, void 0);
}
function Bt(e, t) {
  return t.locale != null ? En(t.locale) : En(e.locale);
}
const gn = /* @__PURE__ */ new WeakMap();
function En(e) {
  if (N(e))
    return e;
  if (W(e)) {
    const t = e.resolvedOnce ? gn.get(e) : void 0;
    if (t != null)
      return t;
    if (e.constructor.name === "Function") {
      const n = e();
      if (cs(n))
        throw _e(me.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return e.resolvedOnce && gn.set(e, n), n;
    } else
      throw _e(me.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw _e(me.NOT_SUPPORT_LOCALE_TYPE);
}
function Ia(e, t, n) {
  return [.../* @__PURE__ */ new Set([
    n,
    ...j(t) ? t : w(t) ? Object.keys(t).filter((r) => r !== "default") : N(t) ? [t] : [n]
  ])];
}
function ya(e, t, n) {
  const r = N(n) ? n : tt, s = e;
  let a;
  w(t) ? (s.__localeChainObjectCache || (s.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), a = s.__localeChainObjectCache.get(t), a || (a = /* @__PURE__ */ new Map(), s.__localeChainObjectCache.set(t, a))) : (s.__localeChainCache || (s.__localeChainCache = /* @__PURE__ */ new Map()), a = s.__localeChainCache.get(t), a || (a = /* @__PURE__ */ new Map(), s.__localeChainCache.set(t, a)));
  const o = a.get(r);
  if (o)
    return o;
  const i = [];
  let u = [n];
  for (; j(u); )
    u = hn(i, u, t);
  const f = j(t) || !Y(t) ? t : t.default ? t.default : null;
  return u = N(f) ? [f] : f, j(u) && hn(i, u, !1), a.set(r, i), i;
}
function hn(e, t, n) {
  let r = !0;
  for (let s = 0; s < t.length && $(r); s++) {
    const a = t[s];
    N(a) && (r = Na(e, t[s], n));
  }
  return r;
}
function Na(e, t, n) {
  let r;
  const s = t.split("-");
  do {
    const a = s.join("-");
    r = Oa(e, a, n), s.splice(-1, 1);
  } while (s.length && r === !0);
  return r;
}
function Oa(e, t, n) {
  let r = !1;
  if (!e.includes(t) && (r = !0, t)) {
    r = t[t.length - 1] !== "!";
    const s = t.replace(/!/g, "");
    e.push(s), (j(n) || Y(n)) && n[s] && (r = n[s]);
  }
  return r;
}
const bn = /* @__PURE__ */ new Set(pr), Le = [];
Le[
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
Le[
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
Le[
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
Le[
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
Le[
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
Le[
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
Le[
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
const Pa = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function ka(e) {
  return Pa.test(e);
}
function Aa(e) {
  const t = e.charCodeAt(0), n = e.charCodeAt(e.length - 1);
  return t === n && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function Ra(e) {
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
function wa(e) {
  const t = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : ka(t) ? Aa(t) : "*" + t;
}
function Da(e) {
  const t = [];
  let n = -1, r = 0, s = 0, a, o, i, u, f, _, g, L = 0;
  const C = [];
  C[
    0
    /* Actions.APPEND */
  ] = () => {
    o === void 0 ? o = i : o += i;
  }, C[
    1
    /* Actions.PUSH */
  ] = () => {
    o !== void 0 && (t.push(o), o = void 0);
  }, C[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    C[
      0
      /* Actions.APPEND */
    ](), s++;
  }, C[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (s > 0)
      s--, r = 4, C[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (s = 0, o === void 0 || (o = wa(o), o === !1))
        return !1;
      C[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function P() {
    const v = e[n + 1];
    if (r === 5 && v === "'" || r === 6 && v === '"')
      return n++, i = "\\" + v, C[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; r !== null; ) {
    if (n++, a = e[n], a === "\\" && P())
      continue;
    if (u = Ra(a), g = Le[r], f = g[u] || g.l || 8, f === 8)
      return;
    const v = r;
    if (r = f[0], r === 3 && v !== 3 && (L = n), f[1] !== void 0 && (_ = C[f[1]], _)) {
      if (i = a, _() === !1)
        return;
      f[1] === 1 && v === 3 && (t[t.length - 1] = e.slice(L, n));
    }
    if (r === 7)
      return t;
  }
}
const Ot = /* @__PURE__ */ new Map(), Fa = 1e4, Ma = 1e3, Ln = [];
let qe = 0;
function xa(e, t) {
  return w(e) ? K(e, t) : null;
}
function Ua(e, t) {
  if (!w(e))
    return null;
  let n = Ot.get(t);
  if (!n) {
    const u = Da(t);
    if (u && (n = { keys: u, ast: u.some((f) => bn.has(f)) }, t.length <= Ma)) {
      const f = Ln[qe];
      f !== void 0 && Ot.delete(f), Ot.set(t, n), Ln[qe] = t, qe = (qe + 1) % Fa;
    }
  }
  if (!n)
    return null;
  const { keys: r, ast: s } = n, a = r.length;
  let o = e, i = 0;
  for (; i < a; ) {
    const u = r[i];
    if (s && bn.has(u) && ve(o) || !w(o))
      return null;
    const f = K(o, u);
    if (f === void 0 || W(o))
      return null;
    o = f, i++;
  }
  return o;
}
const Wa = "11.4.27", ot = -1, tt = "en-US", nt = "", Sn = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function Va() {
  return {
    upper: (e, t) => t === "text" && N(e) ? e.toUpperCase() : t === "vnode" && w(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, t) => t === "text" && N(e) ? e.toLowerCase() : t === "vnode" && w(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, t) => t === "text" && N(e) ? Sn(e) : t === "vnode" && w(e) && "__v_isVNode" in e ? Sn(e.children) : e
  };
}
let Er;
function $a(e) {
  Er = e;
}
let hr;
function ja(e) {
  hr = e;
}
let br;
function Ya(e) {
  br = e;
}
let Lr = null;
const Ha = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  Lr = e;
}, Ka = /* @__NO_SIDE_EFFECTS__ */ () => Lr;
let Sr = null;
const Cn = (e) => {
  Sr = e;
}, Xa = () => Sr;
let Tn = 0;
function Ga(e = {}) {
  const t = W(e.onWarn) ? e.onWarn : us, n = N(e.version) ? e.version : Wa, r = N(e.locale) || W(e.locale) ? e.locale : tt, s = W(r) ? tt : r, a = j(e.fallbackLocale) || Y(e.fallbackLocale) || N(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : s, o = Y(e.messages) ? e.messages : Pt(s), i = Y(e.datetimeFormats) ? e.datetimeFormats : Pt(s), u = Y(e.numberFormats) ? e.numberFormats : Pt(s), f = G(M(), e.modifiers, Va()), _ = e.pluralRules || M(), g = W(e.missing) ? e.missing : null, L = $(e.missingWarn) || et(e.missingWarn) ? e.missingWarn : !0, C = $(e.fallbackWarn) || et(e.fallbackWarn) ? e.fallbackWarn : !0, P = !!e.fallbackFormat, v = !!e.unresolving, O = W(e.postTranslation) ? e.postTranslation : null, d = Y(e.processor) ? e.processor : null, h = $(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, I = !!e.escapeParameter, E = W(e.messageCompiler) ? e.messageCompiler : Er, A = W(e.messageResolver) ? e.messageResolver : hr || xa, T = W(e.localeFallbacker) ? e.localeFallbacker : br || Ia, S = w(e.fallbackContext) ? e.fallbackContext : void 0, R = e, U = w(R.__datetimeFormatters) ? R.__datetimeFormatters : /* @__PURE__ */ new Map(), k = w(R.__numberFormatters) ? R.__numberFormatters : /* @__PURE__ */ new Map(), x = w(R.__meta) ? R.__meta : {};
  Tn++;
  const D = {
    version: n,
    cid: Tn,
    locale: r,
    fallbackLocale: a,
    messages: o,
    modifiers: f,
    pluralRules: _,
    missing: g,
    missingWarn: L,
    fallbackWarn: C,
    fallbackFormat: P,
    unresolving: v,
    postTranslation: O,
    processor: d,
    warnHtmlMessage: h,
    escapeParameter: I,
    messageCompiler: E,
    messageResolver: A,
    localeFallbacker: T,
    fallbackContext: S,
    onWarn: t,
    __meta: x
  };
  return D.datetimeFormats = i, D.numberFormats = u, D.__datetimeFormatters = U, D.__numberFormatters = k, __INTLIFY_PROD_DEVTOOLS__ && Sa(D, n, x), D;
}
const Pt = (e) => ({ [e]: M() });
function Cr(e, t, n, r, s) {
  const { missing: a, onWarn: o } = e;
  if (a !== null) {
    const i = a(e, n, t, s);
    return N(i) ? i : t;
  } else
    return t;
}
function vn(e, t) {
  var r, s;
  const n = e;
  w(t) ? (r = n.__localeChainObjectCache) == null || r.delete(t) : (s = n.__localeChainCache) == null || s.delete(t);
}
function Be(e, t, n) {
  vn(e, n), e.fallbackContext && vn(e.fallbackContext, n), e.localeFallbacker(e, n, t);
}
function Qa(e, t) {
  return e === t ? !1 : e.split("-")[0] === t.split("-")[0];
}
function qa(e, t) {
  const n = t.indexOf(e);
  if (n === -1)
    return !1;
  for (let r = n + 1; r < t.length; r++)
    if (Qa(e, t[r]))
      return !0;
  return !1;
}
function Tr(e, t, n, r, s, a, o) {
  const { fallbackLocale: i, localeFallbacker: u, onWarn: f } = e, _ = u(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    i,
    n
  );
  for (let g = 0; g < _.length; g++) {
    const L = _[g], C = K(K(r, L) || {}, t);
    if (Y(C) && N(L))
      return L;
    Cr(e, t, L, s, o);
  }
  return null;
}
function vr(e, t, n) {
  let r = `${e}__${t}`;
  return Y(n) && !Kt(n) && (r = `${r}__${JSON.stringify(n)}`), r;
}
function Ir(e, t, n) {
  for (const r in n) {
    const s = `${t}__${r}`;
    for (const a of e.keys())
      (a === s || a.startsWith(`${s}__`)) && e.delete(a);
  }
}
function yr(e, t, n, r) {
  const [, s, a, o] = e;
  let i = n;
  return N(s) ? t.key = s : Y(s) && Object.keys(s).forEach((u) => {
    r.includes(u) ? i[u] = s[u] : t[u] = s[u];
  }), N(a) ? t.locale = a : Y(a) && (i = a), Y(o) && (i = o), i;
}
function In(e, ...t) {
  const { datetimeFormats: n, unresolving: r, onWarn: s } = e, { __datetimeFormatters: a } = e;
  if (!N(t[0]) && !Gn(t[0]) && !X(t[0]))
    return nt;
  const [o, i, u, f] = Mt(...t), _ = $(u.missingWarn) ? u.missingWarn : e.missingWarn, g = $(u.fallbackWarn) ? u.fallbackWarn : e.fallbackWarn, L = !!u.part, C = Bt(e, u);
  if (!N(o) || o === "") {
    const h = new Intl.DateTimeFormat(C.replace(/!/g, ""), f);
    return L ? h.formatToParts(i) : h.format(i);
  }
  const P = Tr(e, o, C, n, _, g, "datetime format");
  if (!N(P))
    return r ? ot : o;
  const v = n[P][o], O = vr(P, o, f);
  let d = a.get(O);
  return d || (d = new Intl.DateTimeFormat(P, G({}, v, f)), a.set(O, d)), L ? d.formatToParts(i) : d.format(i);
}
const Nr = [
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
function Mt(...e) {
  const [t] = e, n = M(), r = M();
  let s;
  if (N(t)) {
    const o = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!o)
      throw _e(me.INVALID_ISO_DATE_ARGUMENT);
    const i = o[3] ? o[3].trim().startsWith("T") ? `${o[1].trim()}${o[3].trim()}` : `${o[1].trim()}T${o[3].trim()}` : o[1].trim();
    s = new Date(i);
    try {
      s.toISOString();
    } catch {
      throw _e(me.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (Gn(t)) {
    if (isNaN(t.getTime()))
      throw _e(me.INVALID_DATE_ARGUMENT);
    s = t;
  } else if (X(t))
    s = t;
  else
    throw _e(me.INVALID_ARGUMENT);
  const a = yr(e, n, r, Nr);
  return [n.key || "", s, n, a];
}
function yn(e, t, n) {
  Ir(e.__datetimeFormatters, t, n);
}
function Nn(e, ...t) {
  const { numberFormats: n, unresolving: r, onWarn: s } = e, { __numberFormatters: a } = e;
  if (!X(t[0]))
    return nt;
  const [o, i, u, f] = xt(...t), _ = $(u.missingWarn) ? u.missingWarn : e.missingWarn, g = $(u.fallbackWarn) ? u.fallbackWarn : e.fallbackWarn, L = !!u.part, C = Bt(e, u);
  if (!N(o) || o === "") {
    const h = new Intl.NumberFormat(C.replace(/!/g, ""), f);
    return L ? h.formatToParts(i) : h.format(i);
  }
  const P = Tr(e, o, C, n, _, g, "number format");
  if (!N(P))
    return r ? ot : o;
  const v = n[P][o], O = vr(P, o, f);
  let d = a.get(O);
  return d || (d = new Intl.NumberFormat(P, G({}, v, f)), a.set(O, d)), L ? d.formatToParts(i) : d.format(i);
}
const Or = [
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
function xt(...e) {
  const [t] = e, n = M(), r = M();
  if (!X(t))
    throw _e(me.INVALID_ARGUMENT);
  const s = t, a = yr(e, n, r, Or);
  return [n.key || "", s, n, a];
}
function On(e, t, n) {
  Ir(e.__numberFormatters, t, n);
}
const Ba = (e) => e, Ja = (e) => "", Za = "text", za = (e) => e.length === 0 ? "" : Gt(e), el = Bn;
function kt(e, t) {
  return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function tl(e) {
  var n, r;
  const t = X(e.pluralIndex) ? e.pluralIndex : -1;
  return X((n = e.named) == null ? void 0 : n.count) ? e.named.count : X((r = e.named) == null ? void 0 : r.n) ? e.named.n : t;
}
function nl(e) {
  const t = M();
  for (const n of Object.keys(e)) {
    const r = e[n];
    t[n] = N(r) ? st(r) : r;
  }
  return t;
}
function rl(e = {}) {
  var I, E, A;
  const t = e.locale, n = tl(e), r = N(t) && e.pluralRules && W(K(e.pluralRules, t)) ? e.pluralRules[t] : kt, s = r === kt ? void 0 : kt, a = (T) => T[r(n, T.length, s)], o = e.list || [], i = (T) => o[T], u = e.named || M(), f = X(e.pluralIndex), _ = e.escapeNamed ? nl(u) : null, g = (T) => {
    let S;
    return _ && T in _ ? S = _[T] : (S = Qn(T) ? K(u, T) : u[T], _ && N(S) && (S = st(S))), f && !S && (T === "count" || T === "n") ? e.pluralIndex : S;
  };
  function L(T, S) {
    const R = W(e.messages) ? e.messages(T, !!S) : w(e.messages) ? e.messages[T] : !1;
    return R || (e.parent ? e.parent.message(T) : Ja);
  }
  const C = (T) => e.modifiers ? K(e.modifiers, T) : Ba, P = W((I = e.processor) == null ? void 0 : I.normalize) ? e.processor.normalize : za, v = W((E = e.processor) == null ? void 0 : E.interpolate) ? e.processor.interpolate : el, O = N((A = e.processor) == null ? void 0 : A.type) ? e.processor.type : Za, h = {
    list: i,
    named: g,
    plural: a,
    linked: (T, ...S) => {
      const [R, U] = S;
      let k = "text", x = "";
      S.length === 1 ? w(R) ? (x = R.modifier || x, k = R.type || k) : N(R) && (x = R || x) : S.length === 2 && (N(R) && (x = R || x), N(U) && (k = U || k));
      const D = L(T, !0)(h), Z = D === "" || D === void 0 ? T : D, ge = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        k === "vnode" && j(Z) && x ? Z[0] : Z
      );
      if (!x)
        return ge;
      const ce = C(x);
      return W(ce) ? ce(ge, k) : ge;
    },
    message: L,
    type: O,
    interpolate: v,
    normalize: P,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: G(M(), o, _ || u, f ? { count: g("count"), n: g("n") } : {})
  };
  return h;
}
const Pn = () => "", sl = Object.freeze(M()), pe = (e) => W(e), Ve = (e) => N(e) || ve(e) || pe(e);
function kn(e, ...t) {
  const { fallbackFormat: n, postTranslation: r, unresolving: s, messageCompiler: a, fallbackLocale: o, messages: i } = e, [u, f] = Wt(...t), _ = $(f.missingWarn) ? f.missingWarn : e.missingWarn, g = $(f.fallbackWarn) ? f.fallbackWarn : e.fallbackWarn, L = $(f.escapeParameter) ? f.escapeParameter : e.escapeParameter, C = !!f.resolvedMessage, P = N(f.default) ? f.default : ($(f.default) ? f.default : n) ? a ? u : () => u : null, v = P != null && (N(P) || W(P)), O = Bt(e, f);
  L && al(f);
  let [d, h, I] = C ? [u, O, K(i, O) || M()] : Ut(e, u, O, o, g, _), E = d, A = u;
  if (!C && !Ve(E) && v && (E = P, A = E), !C && (!Ve(E) || !N(h)))
    return s ? ot : u;
  let T = !1;
  const S = () => {
    T = !0;
  }, R = pe(E) ? E : Pr(e, u, h, E, A, S);
  if (T)
    return E;
  const U = e.processor == null ? R[gr] : void 0, k = U === void 0 ? rl(dl(e, h, I, f, L)) : void 0, x = il(e, R, k, U);
  let D = r ? r(x, u) : x;
  if (L && N(D) && (D = Us(D)), __INTLIFY_PROD_DEVTOOLS__) {
    const Z = {
      timestamp: Date.now(),
      key: N(u) ? u : pe(E) ? E.key : "",
      locale: h || (pe(E) ? E.locale : ""),
      format: N(E) ? E : pe(E) ? E.source : "",
      message: D
    };
    Z.meta = G({}, e.__meta, /* @__PURE__ */ Ka() || {}), Ca(Z);
  }
  return D;
}
function al(e) {
  j(e.list) && (e.list = e.list.map((t) => N(t) ? st(t) : t));
}
function ll(e) {
  return N(e) ? e : st(Bn(e));
}
function ol(e, t) {
  return !t || W(e == null ? void 0 : e.interpolate) ? e : G({}, e, {
    interpolate: ll
  });
}
function Ut(e, t, n, r, s, a) {
  const { messages: o, onWarn: i, messageResolver: u, localeFallbacker: f } = e, _ = f(e, r, n);
  let g = M(), L, C = null;
  const P = "translate";
  for (let v = 0; v < _.length && (L = _[v], g = K(o, L) || M(), (C = u(g, t)) === null && (C = K(g, t)), !Ve(C)); v++)
    if (!qa(L, _)) {
      const O = Cr(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        t,
        L,
        a,
        P
      );
      O !== t && (C = O);
    }
  return [C, L, g];
}
function Pr(e, t, n, r, s, a) {
  const { messageCompiler: o, warnHtmlMessage: i } = e;
  if (pe(r)) {
    const f = r;
    return f.locale = f.locale || n, f.key = f.key || t, f;
  }
  if (o == null) {
    const f = (() => r);
    return f.locale = n, f.key = t, f;
  }
  const u = o(r, ul(e, n, s, r, i, a));
  return u.locale = n, u.key = t, u.source = r, u;
}
function il(e, t, n, r) {
  return n ? t(n) : r;
}
function cl(e) {
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function Wt(...e) {
  const [t, n, r] = e;
  if (!N(t) && !X(t) && !pe(t) && !ve(t))
    throw _e(me.INVALID_ARGUMENT);
  const s = X(t) ? String(t) : (pe(t), t);
  if (n === void 0 && r === void 0)
    return [s, sl];
  const a = M();
  return X(n) ? a.plural = n : N(n) ? a.default = n : Y(n) && !(Kt(n) && cl(n)) ? a.named = n : j(n) && (a.list = n), X(r) ? a.plural = r : N(r) ? a.default = r : Y(r) && G(a, r), [s, a];
}
function ul(e, t, n, r, s, a) {
  return {
    locale: t,
    key: n,
    warnHtmlMessage: s,
    onError: (o) => {
      throw a && a(o), o;
    },
    onCacheKey: (o) => as(t, n, o)
  };
}
function fl(e, t, n, r, s) {
  const { messages: a, messageResolver: o, localeFallbacker: i } = e, u = i(e, r, n);
  for (let f = 0; f < u.length; f++) {
    const _ = K(a, u[f]);
    if (_ == null)
      continue;
    let g = _ === s ? null : o(_, t);
    if (g === null && (g = K(_, t)), Ve(g))
      return g;
  }
  return null;
}
function dl(e, t, n, r, s) {
  const { modifiers: a, pluralRules: o, messageResolver: i, fallbackLocale: u, fallbackContext: f } = e, _ = $(r.fallbackWarn) ? r.fallbackWarn : e.fallbackWarn, g = $(r.missingWarn) ? r.missingWarn : e.missingWarn, C = {
    locale: t,
    modifiers: a,
    pluralRules: o,
    messages: (v, O) => {
      let d = i(n, v);
      if (d == null && O && f && fl(e, v, t, u, n) != null && (d = Ut(e, v, t, u, _, g)[0]), d == null && (f || O)) {
        const [h, , I] = Ut(
          f || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          v,
          t,
          u,
          _,
          g
        );
        d = h ?? i(I, v);
      }
      if (N(d) || ve(d)) {
        let h = !1;
        const E = Pr(e, v, t, d, v, () => {
          h = !0;
        });
        return h ? Pn : E;
      } else return pe(d) ? d : Pn;
    }
  }, P = ol(e.processor, s);
  return P && (C.processor = P), r.list && (C.list = r.list), r.named && (C.named = r.named, s && (C.escapeNamed = !0)), X(r.plural) && (C.pluralIndex = r.plural), C;
}
ua();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const ml = "11.4.27";
function _l() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (rt().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const ee = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: va,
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
function te(e, ...t) {
  return at(e, null, void 0);
}
const Vt = /* @__PURE__ */ he("__translateVNode"), $t = /* @__PURE__ */ he("__datetimeParts"), jt = /* @__PURE__ */ he("__numberParts"), pl = he("__setPluralRules"), gl = /* @__PURE__ */ he("__injectWithOption"), Re = /* @__PURE__ */ he("__dispose");
let kr = null;
{
  const e = rt().__VUE_INSTANCE_SETTERS__;
  j(e) && e.push((t) => {
    kr = t;
  });
}
function Te(e) {
  return !!Qn(e);
}
function $e(e) {
  if (!w(e) || ve(e))
    return e;
  for (const t in e)
    if (se(e, t))
      if (!t.includes("."))
        w(e[t]) && $e(e[t]);
      else {
        const n = t.split("."), r = n.length - 1;
        let s = e, a = !1;
        for (let i = 0; i < r; i++) {
          if (n[i] === "__proto__")
            throw new Error(`unsafe key: ${n[i]}`);
          if (n[i] in s || (s[n[i]] = M()), !w(s[n[i]])) {
            a = !0;
            break;
          }
          if (ve(s[n[i]]) && pr.includes(n[i + 1])) {
            a = !0;
            break;
          }
          s = s[n[i]];
        }
        a || (s[n[r]] = e[t], delete e[t]);
        const o = s[n[r]];
        w(o) && $e(o);
      }
  return e;
}
function Ar(e, t) {
  const { messages: n, __i18n: r, messageResolver: s, flatJson: a } = t, o = Y(n) ? n : j(r) ? M() : { [e]: M() };
  if (j(r) && r.forEach((i) => {
    if ("locale" in i && "resource" in i) {
      const { locale: u, resource: f } = i;
      if (u) {
        if (Te(u))
          return;
        o[u] = K(o, u) || M(), Je(f, o[u]);
      } else
        Je(f, o);
    } else
      N(i) && Je(JSON.parse(i), o);
  }), s == null && a)
    for (const i in o)
      se(o, i) && $e(o[i]);
  return o;
}
function Rr(e) {
  return e.type;
}
function El(e, t, n) {
  let r = w(t.messages) ? t.messages : M();
  "__i18nGlobal" in n && (r = Ar(e.locale.value, {
    messages: r,
    __i18n: n.__i18nGlobal
  }));
  const s = Object.keys(r);
  s.length && s.forEach((a) => {
    e.mergeLocaleMessage(a, r[a]);
  });
  {
    if (w(t.datetimeFormats)) {
      const a = Object.keys(t.datetimeFormats);
      a.length && a.forEach((o) => {
        e.mergeDateTimeFormat(o, t.datetimeFormats[o]);
      });
    }
    if (w(t.numberFormats)) {
      const a = Object.keys(t.numberFormats);
      a.length && a.forEach((o) => {
        e.mergeNumberFormat(o, t.numberFormats[o]);
      });
    }
  }
}
function An(e) {
  return Xn(Hr, null, e, 0);
}
function Jt() {
  return kr ?? $r();
}
function wr(e) {
  return e.scope;
}
function hl(e, t) {
  const n = wr(e);
  n.active ? n.run(() => Hn(t)) : t();
}
const Rn = "__INTLIFY_META__", wn = () => [], bl = () => !1;
let Dn = 0;
function Fn(e) {
  return ((t, n, r, s) => e(n, r, Jt() || void 0, s));
}
const Ll = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = Jt();
  let t = null;
  return e && (t = Rr(e)[Rn]) ? { [Rn]: t } : null;
};
function Yt(e = {}) {
  const { __root: t, __injectWithOption: n } = e, r = t === void 0, s = e.flatJson, a = ze ? oe : Vr;
  let o = $(e.inheritLocale) ? e.inheritLocale : !0;
  const i = a(
    // prettier-ignore
    t && o ? t.locale.value : N(e.locale) ? e.locale : tt
  ), u = a(
    // prettier-ignore
    t && o ? t.fallbackLocale.value : N(e.fallbackLocale) || j(e.fallbackLocale) || Y(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : i.value
  ), f = a(Ar(i.value, e)), _ = a(Y(e.datetimeFormats) ? e.datetimeFormats : { [i.value]: {} }), g = a(Y(e.numberFormats) ? e.numberFormats : { [i.value]: {} });
  let L = t ? t.missingWarn : $(e.missingWarn) || et(e.missingWarn) ? e.missingWarn : !0, C = t ? t.fallbackWarn : $(e.fallbackWarn) || et(e.fallbackWarn) ? e.fallbackWarn : !0, P = t ? t.fallbackRoot : $(e.fallbackRoot) ? e.fallbackRoot : !0, v = !!e.fallbackFormat, O = W(e.missing) ? e.missing : null, d = W(e.missing) ? Fn(e.missing) : null, h = W(e.postTranslation) ? e.postTranslation : null, I = t ? t.warnHtmlMessage : $(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, E = !!e.escapeParameter;
  const A = t ? t.modifiers : Y(e.modifiers) ? e.modifiers : {};
  let T = e.pluralRules || t && t.pluralRules, S;
  S = (() => {
    r && Cn(null);
    const m = {
      version: ml,
      locale: i.value,
      fallbackLocale: u.value,
      messages: f.value,
      modifiers: A,
      pluralRules: T,
      missing: d === null ? void 0 : d,
      missingWarn: L,
      fallbackWarn: C,
      fallbackFormat: v,
      unresolving: !0,
      postTranslation: h === null ? void 0 : h,
      warnHtmlMessage: I,
      escapeParameter: E,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    m.datetimeFormats = _.value, m.numberFormats = g.value;
    const b = Ga(m);
    return r && Cn(b), b;
  })(), Be(S, i.value, u.value);
  function U() {
    return [
      i.value,
      u.value,
      f.value,
      _.value,
      g.value
    ];
  }
  const k = Pe({
    get: () => i.value,
    set: (m) => {
      S.locale = m, i.value = m;
    }
  });
  function x(m) {
    r || (S.fallbackContext = Xa());
    try {
      return m();
    } finally {
      r || (S.fallbackContext = void 0);
    }
  }
  function D(m) {
    x(() => Be(S, i.value, m));
  }
  const Z = Pe({
    get: () => u.value,
    set: (m) => {
      u.value = m, S.fallbackLocale = u.value, D(u.value);
    }
  }), ge = Pe(() => f.value), ce = /* @__PURE__ */ Pe(() => _.value), it = /* @__PURE__ */ Pe(() => g.value);
  function ct() {
    return W(h) ? h : null;
  }
  function ut(m) {
    h = m, S.postTranslation = m;
  }
  function ft() {
    return O;
  }
  function dt(m) {
    d = W(m) ? Fn(m) : null, O = W(m) ? m : null, S.missing = d;
  }
  const ae = (m, b, H, Q, Ee, Mr) => {
    U();
    let Oe;
    try {
      __INTLIFY_PROD_DEVTOOLS__, Oe = x(() => m(S));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (H !== "translate exists" && // for not `te` (e.g `t`)
    X(Oe) && Oe === ot || H === "translate exists" && !Oe) {
      const [xr, so, ao] = b();
      return t && P ? Q(t) : Ee(xr);
    } else {
      if (Mr(Oe))
        return Oe;
      throw te(ee.UNEXPECTED_RETURN_TYPE);
    }
  };
  function je(...m) {
    return ae((b) => Reflect.apply(kn, null, [b, ...m]), () => Wt(...m), "translate", (b) => Reflect.apply(b.t, b, [...m]), (b) => b, (b) => N(b));
  }
  function mt(...m) {
    const [b, H, Q] = m;
    if (Q && !w(Q))
      throw te(ee.INVALID_ARGUMENT);
    return je(b, H, G({ resolvedMessage: !0 }, Q || {}));
  }
  function _t(...m) {
    return ae((b) => Reflect.apply(In, null, [b, ...m]), () => Mt(...m), "datetime format", (b) => Reflect.apply(b.d, b, [...m]), () => nt, (b) => N(b) || j(b));
  }
  function pt(...m) {
    return ae((b) => Reflect.apply(Nn, null, [b, ...m]), () => xt(...m), "number format", (b) => Reflect.apply(b.n, b, [...m]), () => nt, (b) => N(b) || j(b));
  }
  function gt(m) {
    return m.map((b) => N(b) || X(b) || $(b) ? An(String(b)) : b);
  }
  const Ye = {
    normalize: gt,
    interpolate: (m) => m,
    type: "vnode"
  };
  function Et(...m) {
    return ae((b) => {
      let H;
      const Q = b;
      try {
        Q.processor = Ye, H = Reflect.apply(kn, null, [Q, ...m]);
      } finally {
        Q.processor = null;
      }
      return H;
    }, () => Wt(...m), "translate", (b) => b[Vt](...m), (b) => [An(b)], (b) => j(b));
  }
  function He(...m) {
    return ae((b) => Reflect.apply(Nn, null, [b, ...m]), () => xt(...m), "number format", (b) => b[jt](...m), wn, (b) => N(b) || j(b));
  }
  function ht(...m) {
    return ae((b) => Reflect.apply(In, null, [b, ...m]), () => Mt(...m), "datetime format", (b) => b[$t](...m), wn, (b) => N(b) || j(b));
  }
  function bt(m) {
    T = m, S.pluralRules = T;
  }
  function Ke(m, b) {
    const H = ye(m), Q = S.messageResolver(H, b);
    return Q === null ? K(H, b) : Q;
  }
  function De(m, b) {
    return ae(() => {
      if (!m)
        return !1;
      const H = N(b) ? b : i.value, Q = N(b) ? [H] : S.localeFallbacker(S, u.value, H);
      for (let Ee = 0; Ee < Q.length; Ee++)
        if (Ve(Ke(Q[Ee], m)))
          return !0;
      return !1;
    }, () => [m], "translate exists", (H) => Reflect.apply(H.te, H, [m, b]), bl, (H) => $(H));
  }
  function Fe(m) {
    let b = null;
    const H = S.localeFallbacker(S, u.value, i.value);
    for (let Q = 0; Q < H.length; Q++) {
      const Ee = Ke(H[Q], m);
      if (Ee != null) {
        b = Ee;
        break;
      }
    }
    return b;
  }
  function Ie(m) {
    const b = Fe(m);
    return b ?? (t && P ? t.tm(m) || {} : {});
  }
  function ye(m) {
    return K(f.value, m) || {};
  }
  function Lt(m, b) {
    Te(m) || (s && $e(b), f.value[m] = b, S.messages = f.value);
  }
  function l(m, b) {
    Te(m) || (f.value[m] = K(f.value, m) || {}, s && $e(b), Je(b, f.value[m]), S.messages = f.value);
  }
  function c(m) {
    return K(_.value, m) || {};
  }
  function p(m, b) {
    Te(m) || (_.value[m] = b, S.datetimeFormats = _.value, yn(S, m, b));
  }
  function y(m, b) {
    Te(m) || (_.value[m] = G(K(_.value, m) || {}, b), S.datetimeFormats = _.value, yn(S, m, b));
  }
  function V(m) {
    return K(g.value, m) || {};
  }
  function J(m, b) {
    Te(m) || (g.value[m] = b, S.numberFormats = g.value, On(S, m, b));
  }
  function Ne(m, b) {
    Te(m) || (g.value[m] = G(K(g.value, m) || {}, b), S.numberFormats = g.value, On(S, m, b));
  }
  Dn++, xe(u, () => D(u.value), { deep: !0, flush: "sync" }), t && ze && (xe(t.locale, (m) => {
    o && (i.value = m, S.locale = m, Be(S, i.value, u.value));
  }), xe(t.fallbackLocale, (m) => {
    o && (u.value = m, S.fallbackLocale = u.value, Be(S, i.value, u.value));
  }));
  const B = {
    id: Dn,
    locale: k,
    fallbackLocale: Z,
    get inheritLocale() {
      return o;
    },
    set inheritLocale(m) {
      o = m, m && t && (k.value = t.locale.value, Z.value = t.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(f.value).sort();
    },
    messages: ge,
    get modifiers() {
      return A;
    },
    get pluralRules() {
      return T || {};
    },
    get isGlobal() {
      return r;
    },
    get missingWarn() {
      return L;
    },
    set missingWarn(m) {
      L = m, S.missingWarn = L;
    },
    get fallbackWarn() {
      return C;
    },
    set fallbackWarn(m) {
      C = m, S.fallbackWarn = C;
    },
    get fallbackRoot() {
      return P;
    },
    set fallbackRoot(m) {
      P = m;
    },
    get fallbackFormat() {
      return v;
    },
    set fallbackFormat(m) {
      v = m, S.fallbackFormat = v;
    },
    get warnHtmlMessage() {
      return I;
    },
    set warnHtmlMessage(m) {
      I = m, S.warnHtmlMessage = m;
    },
    get escapeParameter() {
      return E;
    },
    set escapeParameter(m) {
      E = m, S.escapeParameter = m;
    },
    t: je,
    getLocaleMessage: ye,
    setLocaleMessage: Lt,
    mergeLocaleMessage: l,
    getPostTranslationHandler: ct,
    setPostTranslationHandler: ut,
    getMissingHandler: ft,
    setMissingHandler: dt,
    [pl]: bt
  };
  return B.datetimeFormats = ce, B.numberFormats = it, B.rt = mt, B.te = De, B.tm = Ie, B.d = _t, B.n = pt, B.getDateTimeFormat = c, B.setDateTimeFormat = p, B.mergeDateTimeFormat = y, B.getNumberFormat = V, B.setNumberFormat = J, B.mergeNumberFormat = Ne, B[gl] = n, B[Vt] = Et, B[$t] = ht, B[jt] = He, B;
}
const Zt = {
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
function Sl({ slots: e }, t) {
  return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((r, s) => [
    ...r,
    // prettier-ignore
    ...s.type === Ae ? s.children : [s]
  ], []) : t.reduce((n, r) => {
    const s = e[r];
    return s && (n[r] = s()), n;
  }, M());
}
function Dr() {
  return Ae;
}
const Cl = /* @__PURE__ */ Ht({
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
  }, Zt),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const { slots: n, attrs: r } = t, s = e.i18n || zt({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const a = () => {
        const u = Object.keys(n).filter((g) => g[0] !== "_"), f = M();
        e.locale && (f.locale = e.locale), e.plural !== void 0 && (f.plural = N(e.plural) ? +e.plural : e.plural);
        const _ = Sl(t, u);
        return s[Vt](e.keypath, _, f);
      }, o = G(M(), r), i = N(e.tag) || w(e.tag) ? e.tag : Dr();
      return w(i) ? Ze(i, o, { default: a }) : Ze(i, o, a());
    };
  }
}), Mn = Cl;
function Tl(e) {
  return j(e) && !N(e[0]);
}
function Fr(e, t, n, r) {
  const { slots: s, attrs: a } = t;
  return () => {
    const o = () => {
      const f = { part: !0 };
      let _ = M();
      e.locale && (f.locale = e.locale), N(e.format) ? f.key = e.format : w(e.format) && (N(e.format.key) && (f.key = e.format.key), _ = Object.keys(e.format).reduce((C, P) => n.includes(P) ? G(M(), C, { [P]: e.format[P] }) : C, M()));
      const g = r(e.value, f, _);
      let L = [f.key];
      return j(g) ? L = g.map((C, P) => {
        const v = s[C.type], O = v ? v({ [C.type]: C.value, index: P, parts: g }) : [C.value];
        return Tl(O) && (O[0].key = `${C.type}-${P}`), O;
      }) : N(g) && (L = [g]), L;
    }, i = G(M(), a), u = N(e.tag) || w(e.tag) ? e.tag : Dr();
    return w(u) ? Ze(u, i, { default: o }) : Ze(u, i, o());
  };
}
const vl = /* @__PURE__ */ Ht({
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
  }, Zt),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || zt({
      useScope: e.scope,
      __useComponent: !0
    });
    return Fr(e, t, Or, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[jt](...r)
    ));
  }
}), xn = vl;
function Il(e, t) {
  const n = e;
  if (e.mode === "composition")
    return n.__getInstance(t) || e.global;
  {
    const r = n.__getInstance(t);
    return r != null ? r.__composer : e.global.__composer;
  }
}
function yl(e) {
  const t = (o) => {
    const { instance: i, value: u } = o;
    if (!i || !i.$)
      throw te(ee.UNEXPECTED_ERROR);
    const f = Il(e, i.$), _ = Un(u);
    return [
      Reflect.apply(f.t, f, [...Wn(_)]),
      f
    ];
  };
  return {
    created: (o, i) => {
      const [u, f] = t(i);
      if (ze) {
        const _ = wr(i.instance.$);
        _.active && (o.__i18nWatcher = _.run(() => xe(f.locale, () => {
          i.instance && i.instance.$forceUpdate();
        })));
      }
      o.__composer = f, o.textContent = u;
    },
    unmounted: (o) => {
      ze && o.__i18nWatcher && (o.__i18nWatcher(), o.__i18nWatcher = void 0, delete o.__i18nWatcher), o.__composer && (o.__composer = void 0, delete o.__composer);
    },
    beforeUpdate: (o, { value: i }) => {
      if (o.__composer) {
        const u = o.__composer, f = Un(i);
        o.textContent = Reflect.apply(u.t, u, [
          ...Wn(f)
        ]);
      }
    },
    getSSRProps: (o) => {
      const [i] = t(o);
      return { textContent: i };
    }
  };
}
function Un(e) {
  if (N(e))
    return { path: e };
  if (Y(e)) {
    if (!("path" in e))
      throw te(ee.REQUIRED_VALUE, "path");
    return e;
  } else
    throw te(ee.INVALID_VALUE);
}
function Wn(e) {
  const { path: t, locale: n, args: r, choice: s, plural: a } = e, o = {}, i = r || {};
  return N(n) && (o.locale = n), X(s) && (o.plural = s), X(a) && (o.plural = a), [t, i, o];
}
function Nl(e, t, ...n) {
  const r = Y(n[0]) ? n[0] : {};
  ($(r.globalInstall) ? r.globalInstall : !0) && ([Mn.name, "I18nT"].forEach((a) => e.component(a, Mn)), [xn.name, "I18nN"].forEach((a) => e.component(a, xn)), [jn.name, "I18nD"].forEach((a) => e.component(a, jn))), e.directive("t", yl(t));
}
const Ol = /* @__PURE__ */ he("global-vue-i18n");
function Pl(e = {}) {
  const t = $(e.globalInjection) ? e.globalInjection : !0, n = /* @__PURE__ */ new Map(), [r, s] = kl(e), a = /* @__PURE__ */ he("");
  function o(_) {
    return n.get(_) || null;
  }
  function i(_, g) {
    n.set(_, g);
  }
  function u(_) {
    n.delete(_);
  }
  const f = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(_, ...g) {
      if (_.__VUE_I18N_SYMBOL__ = a, _.provide(_.__VUE_I18N_SYMBOL__, f), Y(g[0])) {
        const P = g[0];
        f.__composerExtend = P.__composerExtend, f.__vueI18nExtend = P.__vueI18nExtend;
      }
      let L = null;
      t && (L = xl(_, f.global)), Nl(_, f, ...g);
      const C = _.unmount;
      _.unmount = () => {
        L && L(), f.dispose(), C();
      };
    },
    // global accessor
    get global() {
      return s;
    },
    dispose() {
      r.stop();
    },
    // @internal
    __instances: n,
    // @internal
    __getInstance: o,
    // @internal
    __setInstance: i,
    // @internal
    __deleteInstance: u
  };
  return f;
}
function zt(e = {}) {
  const t = Jt();
  if (t == null)
    throw te(ee.MUST_BE_CALL_SETUP_TOP);
  if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__)
    throw te(ee.NOT_INSTALLED);
  const n = Al(t), r = wl(n), s = Rr(t), a = Rl(e, s);
  if (a === "global")
    return El(r, e, s), r;
  if (a === "parent") {
    let u = Vn(n, t, e.__useComponent);
    return u == null && (u = r), u;
  }
  if (a === "isolated") {
    if (n.mode !== "composition")
      throw te(ee.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const u = n, f = G({}, e), _ = Vn(n, t);
    f.__root = _ || r;
    const g = Yt(f);
    return u.__composerExtend && (g[Re] = u.__composerExtend(g)), jr() && Hn(() => {
      const C = g[Re];
      C && (C(), delete g[Re]);
    }), g;
  }
  const o = n;
  let i = o.__getInstance(t);
  if (i == null) {
    const u = G({}, e);
    "__i18n" in s && (u.__i18n = s.__i18n), r && (u.__root = r), i = Yt(u), o.__composerExtend && (i[Re] = o.__composerExtend(i)), o.__setInstance(t, i), Fl(o, t, i);
  }
  return i;
}
function kl(e, t) {
  const n = Ur(), r = n.run(() => Yt(e));
  if (r == null)
    throw te(ee.UNEXPECTED_ERROR);
  return [n, r];
}
function Al(e) {
  const t = Yr(e.isCE ? Ol : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!t)
    throw te(e.isCE ? ee.NOT_INSTALLED_WITH_PROVIDE : ee.UNEXPECTED_ERROR);
  return t;
}
function Rl(e, t) {
  return Kt(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function wl(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function Vn(e, t, n = !1) {
  let r = null;
  const s = t.root;
  let a = Dl(t, n);
  for (; a != null; ) {
    const o = e;
    if (e.mode === "composition" && (r = o.__getInstance(a)), r != null || s === a)
      break;
    a = a.parent;
  }
  return r;
}
function Dl(e, t = !1) {
  return e == null ? null : t && e.vnode.ctx || e.parent;
}
function Fl(e, t, n) {
  Kn(() => {
  }, t), hl(t, () => {
    const r = n;
    e.__deleteInstance(t);
    const s = r[Re];
    s && (s(), delete r[Re]);
  });
}
const Ml = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], $n = ["t", "rt", "d", "n", "tm", "te"];
function xl(e, t) {
  const n = /* @__PURE__ */ Object.create(null);
  return Ml.forEach((s) => {
    const a = Object.getOwnPropertyDescriptor(t, s);
    if (!a)
      throw te(ee.UNEXPECTED_ERROR);
    const o = Wr(a.value) ? {
      get() {
        return a.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(i) {
        a.value.value = i;
      }
    } : {
      get() {
        return a.get && a.get();
      }
    };
    Object.defineProperty(n, s, o);
  }), e.config.globalProperties.$i18n = n, $n.forEach((s) => {
    const a = Object.getOwnPropertyDescriptor(t, s);
    if (!a || !a.value)
      throw te(ee.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${s}`, a);
  }), () => {
    delete e.config.globalProperties.$i18n, $n.forEach((s) => {
      delete e.config.globalProperties[`$${s}`];
    });
  };
}
const Ul = /* @__PURE__ */ Ht({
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
  }, Zt),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || zt({
      useScope: e.scope,
      __useComponent: !0
    });
    return Fr(e, t, Nr, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[$t](...r)
    ));
  }
}), jn = Ul;
_l();
$a(ba);
ja(Ua);
Ya(ya);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = rt();
  e.__INTLIFY__ = !0, La(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const At = Pl({
  globalInjection: !0,
  locale: typeof document > "u" ? "en" : document.documentElement.lang || "en",
  fallbackLocale: "en",
  messages: ss,
  missingWarn: !1,
  fallbackWarn: !1
});
function Me(e, ...t) {
  if (!e) return "";
  const n = typeof document > "u" ? "" : document.documentElement.lang;
  n && At.global.locale.value !== n && (At.global.locale.value = n);
  const r = At.global.t(e, ...t);
  return r !== e ? r : typeof window < "u" && typeof window.gettext == "function" ? window.gettext(e) : e;
}
const Wl = { key: 0 }, Vl = { class: "row mb-3 form-group" }, $l = { class: "col" }, jl = ["disabled"], Yl = ["disabled"], Hl = { class: "row formgroup" }, Kl = { class: "col" }, Xl = {
  class: "row mb-3",
  style: { "text-align": "center" }
}, Gl = { class: "col" }, Ql = { class: "row mb-3 form-group" }, ql = { class: "col" }, Bl = {
  key: 1,
  style: { "padding-right": "10px", width: "100%", "overflow-x": "auto" }
}, Jl = {
  class: "table table-striped",
  style: { "background-color": "white" }
}, Zl = {
  key: 1,
  class: "alert alert-danger mt-4",
  role: "alert"
}, Yn = "executesql.executesql", zl = {
  __name: "ExecuteSqlView",
  setup(e) {
    const t = Br(), { isSuperuser: n } = Jr(), r = oe(""), s = oe(null), a = oe([]), o = oe([]), i = oe(""), u = oe(!0), f = oe(!1), _ = oe(null);
    let g = null, L = null;
    const C = oe(!1);
    let P = 0, v = 0;
    const O = Pe(() => ({
      height: s.value ? `${s.value}px` : null,
      resize: "none",
      fontSize: "1.25em",
      fontFamily: "courier"
    }));
    async function d() {
      try {
        const k = await zr("/spa/api/executesql/", t, {
          headers: es(t, Yn)
        });
        ts(t, Yn, k), r.value || (r.value = k.sql || ""), s.value = k.height || null;
      } catch {
      }
    }
    function h() {
      L && clearTimeout(L), L = setTimeout(() => {
        const k = { sql: r.value };
        s.value && (k.height = s.value), ns("/settings/", { "executesql.executesql": k }, t).catch(
          () => {
          }
        );
      }, 2e3);
    }
    function I(k) {
      f.value = !1, k && k.status === "ok" ? (u.value = !0, i.value = "", a.value = k.columns || [], o.value = k.data || []) : (u.value = !1, i.value = k && k.status || Me("Error"), a.value = [], o.value = []);
    }
    async function E() {
      if (!(f.value || !n.value)) {
        f.value = !0, g = new AbortController();
        try {
          const k = await rs(
            "/executesql/",
            { method: "POST", body: r.value, signal: g.signal },
            t
          );
          I(typeof k == "string" ? JSON.parse(k) : k);
        } catch (k) {
          k && k.name === "AbortError" ? f.value = !1 : I({ status: k && k.detail || String(k) });
        } finally {
          g = null;
        }
      }
    }
    function A() {
      g && g.abort(), f.value = !1;
    }
    function T(k) {
      k.code === "F5" && (k.preventDefault(), E());
    }
    function S(k) {
      C.value = !0, P = k.clientY, v = s.value || (_.value ? _.value.getBoundingClientRect().height : 0);
      try {
        k.target.setPointerCapture(k.pointerId);
      } catch {
      }
    }
    function R(k) {
      if (!C.value) return;
      const x = Math.max(
        100,
        v + (k.clientY - P)
      );
      s.value = x;
    }
    function U() {
      C.value && (C.value = !1);
    }
    return Kn(() => {
      d(), window.addEventListener("keydown", T), window.addEventListener("pointermove", R), window.addEventListener("pointerup", U);
    }), xe([r, s], h), Kr(() => {
      window.removeEventListener("keydown", T), window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", U), g && g.abort();
    }), (k, x) => (ne(), re(Ae, null, [
      Xn(ue(Zr), {
        title: ue(Me)("Execute SQL"),
        "help-url": "user-interface/executesql.html"
      }, null, 8, ["title"]),
      ue(n) ? (ne(), re("div", Wl, [
        q("div", Vl, [
          q("div", $l, [
            q("button", {
              class: "btn btn-primary me-1",
              disabled: f.value,
              onClick: E
            }, Se(ue(Ct)(ue(Me)("launch"))), 9, jl),
            q("button", {
              class: "btn btn-primary",
              disabled: !f.value,
              onClick: A
            }, Se(ue(Ct)(ue(Me)("Cancel"))), 9, Yl)
          ])
        ]),
        q("div", Hl, [
          q("div", Kl, [
            Xr(q("textarea", {
              ref_key: "statements",
              ref: _,
              "onUpdate:modelValue": x[0] || (x[0] = (D) => r.value = D),
              rows: "10",
              class: "w-100 form-control font-monospace",
              style: Gr(O.value),
              spellcheck: "false"
            }, null, 4), [
              [Qr, r.value]
            ])
          ])
        ]),
        q("div", Xl, [
          q("div", Gl, [
            q("span", {
              class: "fa fa-bars handle",
              style: { display: "inline-block", "touch-action": "none", cursor: "ns-resize" },
              onPointerdown: S
            }, null, 32)
          ])
        ]),
        q("div", Ql, [
          q("div", ql, [
            i.value ? (ne(), re("div", {
              key: 0,
              class: qr(["alert", u.value ? "alert-success" : "alert-danger"])
            }, Se(i.value), 3)) : tn("", !0),
            a.value.length ? (ne(), re("div", Bl, [
              q("table", Jl, [
                q("thead", null, [
                  q("tr", null, [
                    x[1] || (x[1] = q("th", null, "#", -1)),
                    (ne(!0), re(Ae, null, St(a.value, (D, Z) => (ne(), re("th", { key: Z }, Se(D), 1))), 128))
                  ])
                ]),
                q("tbody", null, [
                  (ne(!0), re(Ae, null, St(o.value, (D, Z) => (ne(), re("tr", { key: Z }, [
                    q("td", null, Se(Z + 1), 1),
                    (ne(!0), re(Ae, null, St(a.value, (ge, ce) => (ne(), re("td", { key: ce }, Se(D[String(ce)]), 1))), 128))
                  ]))), 128))
                ])
              ])
            ])) : tn("", !0)
          ])
        ])
      ])) : (ne(), re("div", Zl, [
        q("h2", null, Se(ue(Ct)(ue(Me)("Permission denied"))), 1)
      ]))
    ], 64));
  }
}, eo = [
  {
    path: "/executesql/",
    name: "executesql",
    component: zl,
    // The backend dispatch (executesql/views.py) only serves superusers:
    // the global route guard keeps everyone else on permission-denied,
    // like the legacy 403 page. Non-superusers never even register this
    // route (requiresSuperuser above), this is defense in depth.
    meta: { app: "executesql", requiresSuperuser: !0 }
  }
], to = "executesql", no = 500, ro = !0, io = { app: to, order: no, routes: eo, requiresSuperuser: ro };
export {
  to as app,
  io as default,
  no as order,
  ro as requiresSuperuser,
  eo as routes
};
