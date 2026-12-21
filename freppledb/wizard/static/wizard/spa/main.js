import { effectScope as js, computed as qe, watch as He, isRef as Xs, ref as ce, shallowRef as Ks, defineComponent as Qt, h as ot, getCurrentInstance as Gs, getCurrentScope as Bs, onScopeDispose as Zn, Fragment as we, inject as Js, onMounted as dt, createVNode as Qs, Text as Zs, openBlock as M, createElementBlock as $, createElementVNode as s, createTextVNode as R, toDisplayString as te, unref as D, withModifiers as fe, renderList as Ue, mergeProps as er, normalizeClass as Ut, createCommentVNode as Ne, nextTick as tr, reactive as es, withDirectives as se, vModelText as ae, vModelDynamic as nr, vShow as dn, createStaticVNode as sr } from "vue";
import { useRoute as rr } from "vue-router";
import { useSpaStore as ft, apiFetch as Zt, capfirst as _e } from "@spa";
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
const Ot = (e) => e && typeof e == "object" && !Array.isArray(e), Vt = (e, ...t) => {
  if (!t.length) return e;
  const n = t.shift();
  if (Ot(e) && Ot(n))
    for (const r in n)
      Ot(n[r]) ? (e[r] || Object.assign(e, { [r]: {} }), Vt(e[r], n[r])) : Object.assign(e, { [r]: n[r] });
  return Vt(e, ...t);
}, ar = Vt(
  {},
  { de: {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Artikel" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Artikelname" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Standort" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Standortname" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kunde" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kundenname" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "eine Liste von ganzen Zahlen: z.B. 10 20 30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { es: {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ítem" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nombre del elemento" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ubicación" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nombre de ubicación" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cliente" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nombre del cliente" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "una lista de enteros:por ejemplo 10 20 30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { fr: {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "article" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nom de l'article" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "emplacement" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nom de l'emplacement" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "client" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nom du client" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "une liste d’entiers: par exemple 10 20 30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { he: {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מוצר" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "item name" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מיקום" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "location name" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "לקוח" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer name" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "רשימה של מספרים שלמים:eg 10 20 30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { hr: {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "artikal" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "item name" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lokacija" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "location name" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "kupac" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer name" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "a list of integers:eg 10  20  30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { it: {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "articolo" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome articolo" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sede" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome della località" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cliente" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome del cliente" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lista di interi:es 10  20  30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { ja: {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "商品" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Item" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地域" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "location name" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "顧客" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer name" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "a list of integers:eg 10  20  30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { nl: {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "product" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "product naam" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "locatie" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "locatienaam" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "klant" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "klantnaam" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "een lijst van gehele getallen:  bijv 10 20 30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { "pt-br": {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "artigo" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome do item" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "localização" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome do local" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cliente" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome do cliente" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uma lista de inteiros:eg 10 20 30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { pt: {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "artigo" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "item name" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "localização" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome do local" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cliente" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer name" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "a list of integers:eg 10  20  30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { ru: {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "товарная позиция" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "item name" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "местоположение" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "location name" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "клиент" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer name" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "a list of integers:eg 10  20  30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { uk: {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "товар" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "item name" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "місце розташування" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "location name" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "замовник" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer name" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "a list of integers:eg 10  20  30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { "zh-hans": {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "对象" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "item name" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地点" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "location name" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "客户" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer name" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "a list of integers:eg 10  20  30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } },
  { "zh-hant": {
    "Failed to load wizard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load wizard." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Complete the previous step to earn access!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Complete the previous step to earn access!" } },
    "Your progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your progress" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "對象" } },
    "item name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "item name" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地點" } },
    "location name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "location name" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "客戶" } },
    "customer name": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer name" } },
    "sales history": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales history" } },
    "a list of integers:eg 10  20  30": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "整數清單：例如 10 20 30" } },
    "generate forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "generate forecast" } }
  } }
);
/*!
  * shared v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const lt = typeof window < "u", Le = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), or = (e, t, n) => lr({ l: e, k: t, s: n }), lr = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), J = (e) => typeof e == "number" && isFinite(e), ts = (e) => tn(e) === "[object Date]", it = (e) => tn(e) === "[object RegExp]", en = (e) => K(e) && Object.keys(e).length === 0, Q = Object.assign, ir = Object.create, W = (e = null) => ir(e);
let fn;
const mt = () => fn || (fn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : W()), cr = Object.prototype.hasOwnProperty;
function me(e, t) {
  return cr.call(e, t);
}
function B(e, t) {
  const n = e[t];
  return me(e, t) ? n : void 0;
}
function ns(e) {
  return me(Object.prototype, e);
}
const X = Array.isArray, Y = (e) => typeof e == "function", I = (e) => typeof e == "string", j = (e) => typeof e == "boolean", F = (e) => e !== null && typeof e == "object", ur = (e) => F(e) && Y(e.then) && Y(e.catch), ss = Object.prototype.toString, tn = (e) => ss.call(e), K = (e) => tn(e) === "[object Object]", rs = (e) => e == null ? "" : X(e) || K(e) && e.toString === ss ? JSON.stringify(e, null, 2) : String(e);
function nn(e, t = "") {
  return e.reduce((n, r, o) => o === 0 ? n + r : n + t + r, "");
}
function dr(e, t) {
  typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
function pt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function fr(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const as = /^javascript:/i, mr = /^data:/i, pr = /^(?:href|xlink:href|src|data|action|formaction)$/i, hr = /^use$/i, br = /^(?:href|xlink:href)$/i, os = /&#(?:x([0-9a-f]+)|(\d+));?/gi, gr = /&(?:Tab|NewLine);/g, _r = /&colon;?/gi, yr = /[\u0000-\u0020\u007f-\u009f]/g, vr = /^on\w/i, wr = /^srcdoc$/i, Er = /^(?:base|animate|set|script|plaintext)$/i, xr = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, Nt = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, Pt = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, et = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function ls(e, t, n) {
  const r = t || n;
  if (!r)
    return e;
  const o = Number.parseInt(r, t ? 16 : 10);
  return o <= 127 ? String.fromCharCode(o) : e;
}
function is(e) {
  return e.replace(os, ls).replace(gr, "").replace(_r, ":").replace(yr, "");
}
function Cr(e) {
  return as.test(is(e));
}
function kr(e) {
  const t = /url\s*\(/gi;
  let n = "", r = 0, o;
  for (; (o = t.exec(e)) !== null; ) {
    const l = o.index, a = t.lastIndex - 1;
    let c = a + 1, d = 1, f = null;
    for (; c < e.length; c++) {
      const w = e[c];
      if (f) {
        w === f && (f = null);
        continue;
      }
      if (w === '"' || w === "'")
        f = w;
      else if (w === "(")
        d++;
      else if (w === ")" && (d--, d === 0))
        break;
    }
    if (d !== 0)
      break;
    const g = e.slice(a + 1, c).trim(), m = g.startsWith('"') && g.endsWith('"') || g.startsWith("'") && g.endsWith("'") ? g.slice(1, -1).trim() : g;
    n += e.slice(r, l), n += Cr(m) ? "url(about:blank)" : e.slice(l, c + 1), r = c + 1;
  }
  return n + e.slice(r);
}
function cs(e, t, n = "") {
  if (pr.test(e)) {
    const o = is(t);
    if (as.test(o) || mr.test(o) && br.test(e) && hr.test(n))
      return "about:blank";
  }
  const r = e.toLowerCase() === "style" ? kr(t) : t;
  return fr(r);
}
function Ie(e) {
  return e.replace(/</g, "&lt;");
}
function Lr(e, t, n, r, o) {
  let l = t;
  if (vr.test(t) ? (o.eventHandler = !0, l = `&#111;n${t.slice(2)}`) : wr.test(t) && (o.srcdoc = !0, l = `&#115;${t.slice(1)}`), n === void 0)
    return l;
  const a = r || "";
  return `${l}=${a}${cs(t, n, e)}${a}`;
}
const be = 0, mn = 1, pn = 2, Sr = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, Tr = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, Ir = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, Or = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, Nr = /^(?:foreignobject|desc|title)$/, Pr = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, us = /^(?:mi|mo|mn|ms|mtext)$/, Rr = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Wt(e) {
  return e.replace(/[A-Z]+/g, (t) => t.toLowerCase());
}
function Ar(e, t) {
  return !!e && e.namespace !== be && (!e.integration || us.test(e.name) && (t === "mglyph" || t === "malignmark")) && !(e.name === "annotation-xml" && t === "svg");
}
function Dr(e, t) {
  return Tr.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
}
function sn(e, t, n) {
  let r = "";
  for (let o = e.length - 1; o >= t; o--) {
    const l = e[o];
    l.namespace === be && l.name === "form" ? n[l.part] = Ie(n[l.part]) : r += `</${l.name}>`;
  }
  return e.length = t, r;
}
function ds(e, t) {
  let n = e.length;
  for (; n > 0 && e[n - 1].namespace !== be && !e[n - 1].integration; )
    n--;
  return sn(e, n, t);
}
function Fr(e, t, n, r, o, l) {
  const a = t.length + 1;
  let c = "";
  const d = e[e.length - 1];
  if (Ar(d, n)) {
    if (!Dr(n, r)) {
      const f = d.namespace === pn && n === "annotation-xml" ? cs("encoding", r.get("encoding") || "").replace(os, ls) : "";
      if (f.includes("&")) {
        l.encoding = !0;
        return;
      }
      return o || e.push({
        name: n,
        namespace: d.namespace,
        integration: d.namespace === mn ? Nr.test(n) : us.test(n) || Rr.test(f),
        part: a
      }), c;
    }
    c = ds(e, t);
  }
  if (Ir.test(n))
    for (let f = e.length - 1; f >= 0; f--) {
      const g = e[f];
      if (g.namespace === be ? Or.test(g.name) : g.integration)
        break;
      if (g.namespace === be && g.name === "p") {
        c += sn(e, f, t);
        break;
      }
    }
  if (!Pr.test(n))
    return n === "svg" || n === "math" ? o || e.push({
      name: n,
      namespace: n === "svg" ? mn : pn,
      integration: !1,
      part: a
    }) : Sr.test(n) || e.push({ name: n, namespace: be, integration: !1, part: a }), c;
}
function Mr(e, t, n) {
  let r = "";
  (n === "p" || n === "br") && (r = ds(e, t));
  let o = e.length - 1;
  for (; o >= 0 && e[o].namespace !== be && e[o].name !== n; )
    o--;
  if (!(o >= 0 && e[o].namespace !== be)) for (; o >= 0 && !(e[o].namespace === be && e[o].name === n); )
    o--;
  return o < 0 ? n === "br" || n === "p" ? r : void 0 : (r += sn(e, o + 1, t), e.length = o, r);
}
function fs(e, t, n) {
  Nt.lastIndex = t;
  const r = Nt.exec(e);
  if (!r)
    return;
  const [, o, l] = r;
  let a = r[0];
  const c = /* @__PURE__ */ new Map();
  let d;
  for (Pt.lastIndex = Nt.lastIndex; d = Pt.exec(e); ) {
    const [f, g, m, w, x, O, L, N] = d;
    if (m) {
      const h = Pt.lastIndex;
      return [
        o ? e.slice(t, h) : a + f,
        l,
        h,
        !o && g.endsWith("/"),
        c
      ];
    }
    if (x && !L)
      break;
    if (!o) {
      const h = x ? O : N, C = Wt(w);
      c.has(C) || c.set(C, h || ""), a += g + Lr(l, w, h, x, n);
    }
  }
  return [a, l, -1, !1, c];
}
function $r(e, t, n) {
  for (let r = e.indexOf("</", t); r !== -1; r = e.indexOf("</", r + 2)) {
    const o = fs(e, r, {});
    if (o && o[1].toLowerCase() === n.toLowerCase())
      return o[2] === -1 ? -1 : r;
  }
  return -1;
}
function Ur(e) {
  const t = {}, n = [], r = [];
  let o = 0, l;
  for (; (l = e.indexOf("<", o)) !== -1; ) {
    n.push(e.slice(o, l)), o = l + 1;
    const a = fs(e, l, t);
    if (a) {
      const [c, d, f, g, m] = a;
      if (f === -1) {
        t.unclosed = !0, n.push(Ie(e.slice(l))), o = e.length;
        break;
      }
      if (o = f, c[1] === "/") {
        const w = Mr(r, n, Wt(d));
        w === void 0 ? t.closed = !0 : (w && (t.closed = !0), n.push(w + c));
      } else if (Er.test(d))
        t.element = !0, n.push(Ie(c));
      else {
        let w = "", x = c, O = g;
        if (xr.test(d)) {
          const N = $r(e, f, d);
          if (N === -1) {
            t.unclosed = !0, n.push(Ie(c));
            continue;
          }
          w = Ie(e.slice(f, N)), o = N, g && (t.selfClosing = !0, x = c.replace(/\/+>$/, ">"), O = !1);
        }
        const L = Fr(r, n, Wt(d), m, O, t);
        L === void 0 ? (t.closed = !0, n.push(Ie(c) + w)) : n.push(L, x + w);
      }
      continue;
    }
    if (et.lastIndex = l, et.test(e)) {
      n.push(e.slice(l, et.lastIndex)), o = et.lastIndex;
      continue;
    }
    e.startsWith("<!--", l) && (t.unclosed = !0), n.push("&lt;");
  }
  n.push(e.slice(o));
  for (let a = r.length - 1; a >= 0; a--) {
    const c = r[a];
    t.closed = !0, c.namespace === be && c.name === "form" ? n[c.part] = Ie(n[c.part]) : n.push(`</${c.name}>`);
  }
  return n.join("");
}
const hn = (e) => !F(e) || X(e);
function at(e, t) {
  if (hn(e) || hn(t) || t === Object.prototype)
    throw new Error("Invalid value");
  const n = [{ src: e, des: t }];
  for (; n.length; ) {
    const { src: r, des: o } = n.pop();
    Object.keys(r).forEach((l) => {
      if (l === "__proto__")
        return;
      const a = r[l];
      if (X(a)) {
        const c = [];
        c.length = a.length, o[l] = c, n.push({ src: a, des: c });
      } else F(a) ? ((!F(o[l]) || X(o[l])) && (o[l] = W()), n.push({ src: a, des: o[l] })) : o[l] = a;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function Vr(e, t, n) {
  return { line: e, column: t, offset: n };
}
function zt(e, t, n) {
  return { start: e, end: t };
}
const V = {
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
}, Wr = 17;
function ht(e, t, n = {}) {
  const { domain: r, messages: o, args: l } = n, a = e, c = new SyntaxError(String(a));
  return c.code = e, t && (c.location = t), c.domain = r, c;
}
function zr(e) {
  throw e;
}
const ye = " ", Yr = "\r", re = `
`, qr = "\u2028", Hr = "\u2029";
function jr(e) {
  const t = e;
  let n = 0, r = 1, o = 1, l = 0;
  const a = (v) => t[v] === Yr && t[v + 1] === re, c = (v) => t[v] === re, d = (v) => t[v] === Hr, f = (v) => t[v] === qr, g = (v) => a(v) || c(v) || d(v) || f(v), m = () => n, w = () => r, x = () => o, O = () => l, L = (v) => a(v) || d(v) || f(v) ? re : t[v], N = () => L(n), h = () => L(n + l);
  function C() {
    return l = 0, g(n) && (r++, o = 0), a(n) && n++, n++, o++, t[n];
  }
  function S() {
    return a(n + l) && l++, l++, t[n + l];
  }
  function b() {
    n = 0, r = 1, o = 1, l = 0;
  }
  function p(v = 0) {
    l = v;
  }
  function y() {
    const v = n + l;
    for (; v !== n; )
      C();
    l = 0;
  }
  return {
    index: m,
    line: w,
    column: x,
    peekOffset: O,
    charAt: L,
    currentChar: N,
    currentPeek: h,
    next: C,
    peek: S,
    reset: b,
    resetPeek: p,
    skipToPeek: y
  };
}
const ve = void 0, bn = "	", gn = "'", Xr = "tokenizer";
function Kr(e, t = {}) {
  const n = t.location !== !1, r = jr(e), o = () => r.index(), l = () => Vr(r.line(), r.column(), r.index()), a = l(), c = o(), d = {
    currentType: 13,
    offset: c,
    startLoc: a,
    endLoc: a,
    lastType: 13,
    lastOffset: c,
    lastStartLoc: a,
    lastEndLoc: a,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, f = () => d, { onError: g } = t;
  function m(i, u, E, ...T) {
    const q = f();
    if (u.column += E, u.offset += E, g) {
      const ne = n ? zt(q.startLoc, u) : null, Fe = ht(i, ne, {
        domain: Xr,
        args: T
      });
      g(Fe);
    }
  }
  function w(i, u, E) {
    i.endLoc = l(), i.currentType = u;
    const T = { type: u };
    return n && (T.loc = zt(i.startLoc, i.endLoc)), E != null && (T.value = E), T;
  }
  const x = (i) => w(
    i,
    13
    /* TokenTypes.EOF */
  );
  function O(i, u) {
    return i.currentChar() === u ? (i.next(), u) : (m(V.EXPECTED_TOKEN, l(), 0, u), "");
  }
  function L(i) {
    let u = "";
    for (; i.currentPeek() === ye || i.currentPeek() === re; )
      u += i.currentPeek(), i.peek();
    return u;
  }
  function N(i) {
    const u = L(i);
    return i.skipToPeek(), u;
  }
  function h(i) {
    if (i === ve)
      return !1;
    const u = i.charCodeAt(0);
    return u >= 97 && u <= 122 || // a-z
    u >= 65 && u <= 90 || // A-Z
    u === 95;
  }
  function C(i) {
    if (i === ve)
      return !1;
    const u = i.charCodeAt(0);
    return u >= 48 && u <= 57;
  }
  function S(i, u) {
    const { currentType: E } = u;
    if (E !== 2)
      return !1;
    L(i);
    const T = h(i.currentPeek());
    return i.resetPeek(), T;
  }
  function b(i, u) {
    const { currentType: E } = u;
    if (E !== 2)
      return !1;
    L(i);
    const T = i.currentPeek() === "-" ? i.peek() : i.currentPeek(), q = C(T);
    return i.resetPeek(), q;
  }
  function p(i, u) {
    const { currentType: E } = u;
    if (E !== 2)
      return !1;
    L(i);
    const T = i.currentPeek() === gn;
    return i.resetPeek(), T;
  }
  function y(i, u) {
    const { currentType: E } = u;
    if (E !== 7)
      return !1;
    L(i);
    const T = i.currentPeek() === ".";
    return i.resetPeek(), T;
  }
  function v(i, u) {
    const { currentType: E } = u;
    if (E !== 8)
      return !1;
    L(i);
    const T = h(i.currentPeek());
    return i.resetPeek(), T;
  }
  function P(i, u) {
    const { currentType: E } = u;
    if (!(E === 7 || E === 11))
      return !1;
    L(i);
    const T = i.currentPeek() === ":";
    return i.resetPeek(), T;
  }
  function A(i, u) {
    const { currentType: E } = u;
    if (E !== 9)
      return !1;
    const q = (() => {
      for (; i.currentPeek() === re; )
        i.peek();
      const ne = i.currentPeek();
      return ne === "{" ? h(i.peek()) : ne === "@" || ne === "|" || ne === ":" || ne === "." || ne === ye || !ne ? !1 : H(i, !1);
    })();
    return i.resetPeek(), q;
  }
  function U(i) {
    L(i);
    const u = i.currentPeek() === "|";
    return i.resetPeek(), u;
  }
  function H(i, u = !0) {
    let E = !1, T = i.currentPeek();
    for (; T === ye || T === re; )
      E = !0, i.peek(), T = i.currentPeek();
    let q = !0;
    return T === "{" || T === "@" || !T ? q = E : T === "|" && (q = !E), u && i.resetPeek(), q;
  }
  function z(i, u) {
    const E = i.currentChar();
    return E === ve ? ve : u(E) ? (i.next(), E) : null;
  }
  function oe(i) {
    const u = i.charCodeAt(0);
    return u >= 97 && u <= 122 || // a-z
    u >= 65 && u <= 90 || // A-Z
    u >= 48 && u <= 57 || // 0-9
    u === 95 || // _
    u === 36;
  }
  function de(i) {
    return z(i, oe);
  }
  function ge(i) {
    const u = i.charCodeAt(0);
    return u >= 97 && u <= 122 || // a-z
    u >= 65 && u <= 90 || // A-Z
    u >= 48 && u <= 57 || // 0-9
    u === 95 || // _
    u === 36 || // $
    u === 45;
  }
  function Re(i) {
    return z(i, ge);
  }
  function _t(i) {
    const u = i.charCodeAt(0);
    return u >= 48 && u <= 57;
  }
  function yt(i) {
    return z(i, _t);
  }
  function vt(i) {
    const u = i.charCodeAt(0);
    return u >= 48 && u <= 57 || // 0-9
    u >= 65 && u <= 70 || // A-F
    u >= 97 && u <= 102;
  }
  function wt(i) {
    return z(i, vt);
  }
  function pe(i) {
    let u = "", E = "";
    for (; u = yt(i); )
      E += u;
    return E;
  }
  function Be(i) {
    let u = "";
    for (; ; ) {
      const E = i.currentChar();
      if (E === "\\") {
        const T = i.peek();
        T === "{" || T === "}" || T === "@" || T === "|" || T === "\\" ? (u += E + T, i.next(), i.next()) : (i.resetPeek(), u += E, i.next());
      } else {
        if (E === "{" || E === "}" || E === "@" || E === "|" || !E)
          break;
        if (E === ye || E === re)
          if (H(i)) {
            let T = E;
            do
              u += T, i.next(), T = i.currentChar();
            while (T === ye || T === re);
          } else {
            if (U(i))
              break;
            u += E, i.next();
          }
        else
          u += E, i.next();
      }
    }
    return u;
  }
  function Et(i) {
    N(i);
    let u = "", E = "";
    for (; u = Re(i); )
      E += u;
    const T = i.currentChar();
    if (T && T !== "}" && T !== ve && T !== ye && T !== re && T !== "　") {
      const q = Qe(i);
      return m(V.INVALID_TOKEN_IN_PLACEHOLDER, l(), 0, E + q), E + q;
    }
    return i.currentChar() === ve && m(V.UNTERMINATED_CLOSING_BRACE, l(), 0), E;
  }
  function xt(i) {
    N(i);
    let u = "";
    return i.currentChar() === "-" ? (i.next(), u += `-${pe(i)}`) : u += pe(i), i.currentChar() === ve && m(V.UNTERMINATED_CLOSING_BRACE, l(), 0), u;
  }
  function Ct(i) {
    return i !== gn && i !== re;
  }
  function kt(i) {
    N(i), O(i, "'");
    let u = "", E = "";
    for (; u = z(i, Ct); )
      u === "\\" ? E += un(i) : E += u;
    const T = i.currentChar();
    return T === re || T === ve ? (m(V.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, l(), 0), T === re && (i.next(), O(i, "'")), E) : (O(i, "'"), E);
  }
  function un(i) {
    const u = i.currentChar();
    switch (u) {
      case "\\":
      case "'":
        return i.next(), `\\${u}`;
      case "u":
        return Je(i, u, 4);
      case "U":
        return Je(i, u, 6);
      default:
        return m(V.UNKNOWN_ESCAPE_SEQUENCE, l(), 0, u), "";
    }
  }
  function Je(i, u, E) {
    O(i, u);
    let T = "";
    for (let q = 0; q < E; q++) {
      const ne = wt(i);
      if (!ne) {
        m(V.INVALID_UNICODE_ESCAPE_SEQUENCE, l(), 0, `\\${u}${T}${i.currentChar()}`);
        break;
      }
      T += ne;
    }
    return `\\${u}${T}`;
  }
  function Lt(i) {
    return i !== "{" && i !== "}" && i !== ye && i !== re;
  }
  function Qe(i) {
    N(i);
    let u = "", E = "";
    for (; u = z(i, Lt); )
      E += u;
    return E;
  }
  function St(i) {
    let u = "", E = "";
    for (; u = de(i); )
      E += u;
    return E;
  }
  function Tt(i) {
    return !(i === "{" || i === "@" || i === "|" || i === "(" || i === ")" || i === ye || i === bn || i === re);
  }
  function Ze(i) {
    for (; i.currentChar() === bn; )
      i.next();
    let u = "", E;
    for (; (E = i.currentChar()) && Tt(E); )
      u += E, i.next();
    return u;
  }
  function ze(i) {
    N(i);
    const u = O(
      i,
      "|"
      /* TokenChars.Pipe */
    );
    return N(i), u;
  }
  function Ye(i, u) {
    let E = null;
    switch (i.currentChar()) {
      case "{":
        return u.braceNest >= 1 && m(V.NOT_ALLOW_NEST_PLACEHOLDER, l(), 0), i.next(), E = w(
          u,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), N(i), u.braceNest++, E;
      case "}":
        return u.braceNest > 0 && u.currentType === 2 && m(V.EMPTY_PLACEHOLDER, l(), 0), i.next(), E = w(
          u,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), u.braceNest--, u.braceNest > 0 && N(i), u.inLinked && u.braceNest === 0 && (u.inLinked = !1), E;
      case "@":
        return u.braceNest > 0 && m(V.UNTERMINATED_CLOSING_BRACE, l(), 0), E = Ae(i, u) || x(u), u.braceNest = 0, E;
      default: {
        let q = !0, ne = !0, Fe = !0;
        if (U(i))
          return u.braceNest > 0 && m(V.UNTERMINATED_CLOSING_BRACE, l(), 0), E = w(u, 1, ze(i)), u.braceNest = 0, u.inLinked = !1, E;
        if (u.braceNest > 0 && (u.currentType === 4 || u.currentType === 5 || u.currentType === 6))
          return m(V.UNTERMINATED_CLOSING_BRACE, l(), 0), u.braceNest = 0, De(i, u);
        if (q = S(i, u))
          return E = w(u, 4, Et(i)), N(i), E;
        if (ne = b(i, u))
          return E = w(u, 5, xt(i)), N(i), E;
        if (Fe = p(i, u))
          return E = w(u, 6, kt(i)), N(i), E;
        if (!q && !ne && !Fe)
          return E = w(u, 12, Qe(i)), m(V.INVALID_TOKEN_IN_PLACEHOLDER, l(), 0, E.value), N(i), E;
        break;
      }
    }
    return E;
  }
  function Ae(i, u) {
    const { currentType: E } = u;
    let T = null;
    const q = i.currentChar();
    switch ((E === 7 || E === 8 || E === 11 || E === 9) && (q === re || q === ye) && m(V.INVALID_LINKED_FORMAT, l(), 0), q) {
      case "@":
        return i.next(), T = w(
          u,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), u.inLinked = !0, T;
      case ".":
        return N(i), i.next(), w(
          u,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return N(i), i.next(), w(
          u,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return U(i) ? (T = w(u, 1, ze(i)), u.braceNest = 0, u.inLinked = !1, T) : y(i, u) || P(i, u) ? (N(i), Ae(i, u)) : v(i, u) ? (N(i), w(u, 11, St(i))) : A(i, u) ? (N(i), q === "{" ? Ye(i, u) || T : w(u, 10, Ze(i))) : (E === 7 && m(V.INVALID_LINKED_FORMAT, l(), 0), u.braceNest = 0, u.inLinked = !1, De(i, u));
    }
  }
  function De(i, u) {
    let E = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (u.braceNest > 0)
      return Ye(i, u) || x(u);
    if (u.inLinked)
      return Ae(i, u) || x(u);
    switch (i.currentChar()) {
      case "{":
        return Ye(i, u) || x(u);
      case "}":
        return m(V.UNBALANCED_CLOSING_BRACE, l(), 0), i.next(), w(
          u,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Ae(i, u) || x(u);
      default: {
        if (U(i))
          return E = w(u, 1, ze(i)), u.braceNest = 0, u.inLinked = !1, E;
        if (H(i))
          return w(u, 0, Be(i));
        break;
      }
    }
    return E;
  }
  function It() {
    const { currentType: i, offset: u, startLoc: E, endLoc: T } = d;
    return d.lastType = i, d.lastOffset = u, d.lastStartLoc = E, d.lastEndLoc = T, d.offset = o(), d.startLoc = l(), r.currentChar() === ve ? w(
      d,
      13
      /* TokenTypes.EOF */
    ) : De(r, d);
  }
  return {
    nextToken: It,
    currentOffset: o,
    currentPosition: l,
    context: f
  };
}
const Gr = "parser", Br = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, Jr = /\\([\\@{}|])/g;
function Qr(e, t) {
  return t;
}
function Zr(e, t, n) {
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
function ea(e = {}) {
  const t = e.location !== !1, { onError: n } = e;
  function r(h, C, S, b, ...p) {
    const y = h.currentPosition();
    if (y.offset += b, y.column += b, n) {
      const v = t ? zt(S, y) : null, P = ht(C, v, {
        domain: Gr,
        args: p
      });
      n(P);
    }
  }
  function o(h, C, S) {
    const b = { type: h };
    return t && (b.start = C, b.end = C, b.loc = { start: S, end: S }), b;
  }
  function l(h, C, S, b) {
    t && (h.end = C, h.loc && (h.loc.end = S));
  }
  function a(h, C) {
    const S = h.context(), b = o(3, S.offset, S.startLoc);
    return b.value = C.replace(Jr, Qr), l(b, h.currentOffset(), h.currentPosition()), b;
  }
  function c(h, C) {
    const S = h.context(), { lastOffset: b, lastStartLoc: p } = S, y = o(5, b, p);
    return y.index = parseInt(C, 10), h.nextToken(), l(y, h.currentOffset(), h.currentPosition()), y;
  }
  function d(h, C) {
    const S = h.context(), { lastOffset: b, lastStartLoc: p } = S, y = o(4, b, p);
    return y.key = C, h.nextToken(), l(y, h.currentOffset(), h.currentPosition()), y;
  }
  function f(h, C) {
    const S = h.context(), { lastOffset: b, lastStartLoc: p } = S, y = o(9, b, p);
    return y.value = C.replace(Br, Zr), h.nextToken(), l(y, h.currentOffset(), h.currentPosition()), y;
  }
  function g(h) {
    const C = h.nextToken(), S = h.context(), { lastOffset: b, lastStartLoc: p } = S, y = o(8, b, p);
    return C.type !== 11 ? (r(h, V.UNEXPECTED_EMPTY_LINKED_MODIFIER, S.lastStartLoc, 0), y.value = "", l(y, b, p), {
      nextConsumeToken: C,
      node: y
    }) : (C.value == null && r(h, V.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, he(C)), y.value = C.value || "", l(y, h.currentOffset(), h.currentPosition()), {
      node: y
    });
  }
  function m(h, C) {
    const S = h.context(), b = o(7, S.offset, S.startLoc);
    return b.value = C, l(b, h.currentOffset(), h.currentPosition()), b;
  }
  function w(h) {
    const C = h.context(), S = o(6, C.offset, C.startLoc);
    let b = h.nextToken();
    if (b.type === 8) {
      const p = g(h);
      S.modifier = p.node, b = p.nextConsumeToken || h.nextToken();
    }
    switch (b.type !== 9 && r(h, V.UNEXPECTED_LEXICAL_ANALYSIS, C.lastStartLoc, 0, he(b)), b = h.nextToken(), b.type === 2 && (b = h.nextToken()), b.type) {
      case 10:
        b.value == null && r(h, V.UNEXPECTED_LEXICAL_ANALYSIS, C.lastStartLoc, 0, he(b)), S.key = m(h, b.value || "");
        break;
      case 4:
        b.value == null && r(h, V.UNEXPECTED_LEXICAL_ANALYSIS, C.lastStartLoc, 0, he(b)), S.key = d(h, b.value || "");
        break;
      case 5:
        b.value == null && r(h, V.UNEXPECTED_LEXICAL_ANALYSIS, C.lastStartLoc, 0, he(b)), S.key = c(h, b.value || "");
        break;
      case 6:
        b.value == null && r(h, V.UNEXPECTED_LEXICAL_ANALYSIS, C.lastStartLoc, 0, he(b)), S.key = f(h, b.value || "");
        break;
      default: {
        r(h, V.UNEXPECTED_EMPTY_LINKED_KEY, C.lastStartLoc, 0);
        const p = h.context(), y = o(7, p.offset, p.startLoc);
        return y.value = "", l(y, p.offset, p.startLoc), S.key = y, l(S, p.offset, p.startLoc), {
          nextConsumeToken: b,
          node: S
        };
      }
    }
    return l(S, h.currentOffset(), h.currentPosition()), {
      node: S
    };
  }
  function x(h) {
    const C = h.context(), S = C.currentType === 1 ? h.currentOffset() : C.offset, b = C.currentType === 1 ? C.endLoc : C.startLoc, p = o(2, S, b);
    p.items = [];
    let y = null;
    do {
      const A = y || h.nextToken();
      switch (y = null, A.type) {
        case 0:
          A.value == null && r(h, V.UNEXPECTED_LEXICAL_ANALYSIS, C.lastStartLoc, 0, he(A)), p.items.push(a(h, A.value || ""));
          break;
        case 5:
          A.value == null && r(h, V.UNEXPECTED_LEXICAL_ANALYSIS, C.lastStartLoc, 0, he(A)), p.items.push(c(h, A.value || ""));
          break;
        case 4:
          A.value == null && r(h, V.UNEXPECTED_LEXICAL_ANALYSIS, C.lastStartLoc, 0, he(A)), p.items.push(d(h, A.value || ""));
          break;
        case 6:
          A.value == null && r(h, V.UNEXPECTED_LEXICAL_ANALYSIS, C.lastStartLoc, 0, he(A)), p.items.push(f(h, A.value || ""));
          break;
        case 7: {
          const U = w(h);
          p.items.push(U.node), y = U.nextConsumeToken || null;
          break;
        }
      }
    } while (C.currentType !== 13 && C.currentType !== 1);
    const v = C.currentType === 1 ? C.lastOffset : h.currentOffset(), P = C.currentType === 1 ? C.lastEndLoc : h.currentPosition();
    return l(p, v, P), p;
  }
  function O(h, C, S, b) {
    const p = h.context();
    let y = b.items.length === 0;
    const v = o(1, C, S);
    v.cases = [], v.cases.push(b);
    do {
      const P = x(h);
      y || (y = P.items.length === 0), v.cases.push(P);
    } while (p.currentType !== 13);
    return y && r(h, V.MUST_HAVE_MESSAGES_IN_PLURAL, S, 0), l(v, h.currentOffset(), h.currentPosition()), v;
  }
  function L(h) {
    const C = h.context(), { offset: S, startLoc: b } = C, p = x(h);
    return C.currentType === 13 ? p : O(h, S, b, p);
  }
  function N(h) {
    const C = Kr(h, Q({}, e)), S = C.context(), b = o(0, S.offset, S.startLoc);
    return t && b.loc && (b.loc.source = h), b.body = L(C), e.onCacheKey && (b.cacheKey = e.onCacheKey(h)), S.currentType !== 13 && r(C, V.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, h[S.offset] || ""), l(b, C.currentOffset(), C.currentPosition()), b;
  }
  return { parse: N };
}
function he(e) {
  if (e.type === 13)
    return "EOF";
  const t = (e.value || "").replace(/\r?\n/gu, "\\n");
  return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function ta(e, t = {}) {
  const n = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => n, helper: (l) => (n.helpers.add(l), l) };
}
function _n(e, t) {
  for (let n = 0; n < e.length; n++)
    rn(e[n], t);
}
function rn(e, t) {
  switch (e.type) {
    case 1:
      _n(e.cases, t), t.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      _n(e.items, t);
      break;
    case 6: {
      rn(e.key, t), t.helper(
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
function na(e, t = {}) {
  const n = ta(e);
  n.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && rn(e.body, n);
  const r = n.context();
  e.helpers = Array.from(r.helpers);
}
function sa(e) {
  const t = e.body;
  return t.type === 2 ? yn(t) : t.cases.forEach((n) => yn(n)), e;
}
function yn(e) {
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
      e.static = nn(t);
      for (let n = 0; n < e.items.length; n++) {
        const r = e.items[n];
        (r.type === 3 || r.type === 9) && delete r.value;
      }
    }
  }
}
function $e(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const t = e;
      $e(t.body), t.b = t.body, delete t.body;
      break;
    }
    case 1: {
      const t = e, n = t.cases;
      for (let r = 0; r < n.length; r++)
        $e(n[r]);
      t.c = n, delete t.cases;
      break;
    }
    case 2: {
      const t = e, n = t.items;
      for (let r = 0; r < n.length; r++)
        $e(n[r]);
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
      $e(t.key), t.k = t.key, delete t.key, t.modifier && ($e(t.modifier), t.m = t.modifier, delete t.modifier);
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
  const { filename: n, breakLineCode: r, needIndent: o } = t, l = t.location !== !1, a = {
    filename: n,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: r,
    needIndent: o,
    indentLevel: 0
  };
  l && e.loc && (a.source = e.loc.source);
  const c = () => a;
  function d(L, N) {
    a.code += L;
  }
  function f(L, N = !0) {
    const h = N ? r : "";
    d(o ? h + "  ".repeat(L) : h);
  }
  function g(L = !0) {
    const N = ++a.indentLevel;
    L && f(N);
  }
  function m(L = !0) {
    const N = --a.indentLevel;
    L && f(N);
  }
  function w() {
    f(a.indentLevel);
  }
  return {
    context: c,
    push: d,
    indent: g,
    deindent: m,
    newline: w,
    helper: (L) => `_${L}`,
    needIndent: () => a.needIndent
  };
}
function aa(e, t) {
  const { helper: n } = e;
  e.push(`${n(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), We(e, t.key), t.modifier ? (e.push(", "), We(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function oa(e, t) {
  const { helper: n, needIndent: r } = e;
  e.push(`${n(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(r());
  const o = t.items.length;
  for (let l = 0; l < o && (We(e, t.items[l]), l !== o - 1); l++)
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
    const o = t.cases.length;
    for (let l = 0; l < o && (We(e, t.cases[l]), l !== o - 1); l++)
      e.push(", ");
    e.deindent(r()), e.push("])");
  }
}
function ia(e, t) {
  t.body ? We(e, t.body) : e.push("null");
}
function We(e, t) {
  const { helper: n } = e;
  switch (t.type) {
    case 0:
      ia(e, t);
      break;
    case 1:
      la(e, t);
      break;
    case 2:
      oa(e, t);
      break;
    case 6:
      aa(e, t);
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
const ca = (e, t = {}) => {
  const n = I(t.mode) ? t.mode : "normal", r = I(t.filename) ? t.filename : "message.intl";
  t.sourceMap;
  const o = t.breakLineCode != null ? t.breakLineCode : n === "arrow" ? ";" : `
`, l = t.needIndent ? t.needIndent : n !== "arrow", a = e.helpers || [], c = ra(e, {
    filename: r,
    breakLineCode: o,
    needIndent: l
  });
  c.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), c.indent(l), a.length > 0 && (c.push(`const { ${nn(a.map((g) => `${g}: _${g}`), ", ")} } = ctx`), c.newline()), c.push("return "), We(c, e), c.deindent(l), c.push("}"), delete e.helpers;
  const { code: d, map: f } = c.context();
  return {
    ast: e,
    code: d,
    map: f ? f.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function ua(e, t = {}) {
  const n = Q({}, t), r = !!n.jit, o = !!n.minify, l = n.optimize == null ? !0 : n.optimize, c = ea(n).parse(e);
  return r ? (l && sa(c), o && $e(c), { ast: c, code: "" }) : (na(c, n), ca(c, n));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function da() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (mt().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function Pe(e) {
  return F(e) && bt(e) === 0 && (me(e, "b") || me(e, "body"));
}
const ms = ["b", "body"];
function ps(e) {
  return Se(e, ms);
}
const hs = ["c", "cases"];
function fa(e) {
  return Se(e, hs, []);
}
const bs = ["s", "static"];
function gs(e) {
  return Se(e, bs);
}
const _s = ["i", "items"];
function ma(e) {
  return Se(e, _s, []);
}
const ys = ["t", "type"];
function bt(e) {
  return Se(e, ys);
}
const vs = ["v", "value"];
function tt(e, t) {
  const n = Se(e, vs);
  if (n != null)
    return n;
  throw je(t);
}
const ws = ["m", "modifier"];
function pa(e) {
  return Se(e, ws);
}
const Es = ["k", "key"];
function ha(e) {
  const t = Se(e, Es);
  if (t)
    return t;
  throw je(
    6
    /* NodeTypes.Linked */
  );
}
function Se(e, t, n) {
  for (let r = 0; r < t.length; r++) {
    const o = t[r];
    if (me(e, o) && e[o] != null)
      return e[o];
  }
  return n;
}
const xs = [
  ...ms,
  ...hs,
  ...bs,
  ..._s,
  ...Es,
  ...ws,
  ...vs,
  ...ys,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function je(e) {
  return new Error(`unhandled node type: ${e}`);
}
function Rt(e) {
  return (n) => ba(n, e);
}
function ba(e, t) {
  const n = ps(t);
  if (n == null)
    throw je(
      0
      /* NodeTypes.Resource */
    );
  if (bt(n) === 1) {
    const l = fa(n);
    return e.plural(l.reduce((a, c) => [
      ...a,
      vn(e, c)
    ], []));
  } else
    return vn(e, n);
}
function vn(e, t) {
  const n = gs(t);
  if (n != null)
    return e.type === "text" ? n : e.normalize([n]);
  {
    const r = ma(t).reduce((o, l) => [...o, Yt(e, l)], []);
    return e.normalize(r);
  }
}
function Yt(e, t) {
  const n = bt(t);
  switch (n) {
    case 3:
      return tt(t, n);
    case 9:
      return tt(t, n);
    case 4: {
      const r = t;
      if (me(r, "k") && r.k)
        return e.interpolate(e.named(r.k));
      if (me(r, "key") && r.key)
        return e.interpolate(e.named(r.key));
      throw je(n);
    }
    case 5: {
      const r = t;
      if (me(r, "i") && J(r.i))
        return e.interpolate(e.list(r.i));
      if (me(r, "index") && J(r.index))
        return e.interpolate(e.list(r.index));
      throw je(n);
    }
    case 6: {
      const r = t, o = pa(r), l = ha(r);
      return e.linked(Yt(e, l), o ? Yt(e, o) : void 0, e.type);
    }
    case 7:
      return tt(t, n);
    case 8:
      return tt(t, n);
    default:
      throw new Error(`unhandled node on format message part: ${n}`);
  }
}
const Cs = /* @__PURE__ */ Symbol("__staticMessage");
let wn = W(), En = /* @__PURE__ */ new Map(), At = /* @__PURE__ */ new Map(), xn = [], nt = 0;
const ga = 1e4, _a = 256;
function Cn(e, t) {
  const n = ps(t);
  if (n != null && bt(n) !== 1) {
    const r = gs(n);
    I(r) && (e[Cs] = r);
  }
  return e;
}
function ya(e, t = {}) {
  let n = !1;
  const r = t.onError || zr;
  return t.onError = (o) => {
    n = !0, r(o);
  }, { ...ua(e, t), detectError: n };
}
// @__NO_SIDE_EFFECTS__
function va(e, t) {
  if (I(e)) {
    j(t.warnHtmlMessage) && t.warnHtmlMessage;
    const n = t.key === e, o = (n ? At : En).get(e);
    if (o)
      return o;
    const { ast: l, detectError: a } = ya(e, {
      ...t,
      location: !1,
      jit: !0
    }), c = Rt(l);
    if (!a) {
      const d = Cn(c, l);
      if (!n)
        En.set(e, d);
      else if (e.length <= _a) {
        const f = xn[nt];
        f !== void 0 && At.delete(f), At.set(e, d), xn[nt] = e, nt = (nt + 1) % ga;
      }
    }
    return c;
  } else {
    if (!Pe(e))
      return (() => e);
    const n = e.cacheKey;
    if (n) {
      const r = wn[n];
      return r || (wn[n] = Cn(Rt(e), e));
    } else
      return Rt(e);
  }
}
let Xe = null;
function wa(e) {
  Xe = e;
}
function Ea(e, t, n) {
  Xe && Xe.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: t,
    meta: n
  });
}
const xa = /* @__PURE__ */ Ca("function:translate");
function Ca(e) {
  return (t) => Xe && Xe.emit(e, t);
}
const Ee = {
  INVALID_ARGUMENT: Wr,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, ka = 24;
function xe(e) {
  return ht(e, null, void 0);
}
function an(e, t) {
  return t.locale != null ? Ln(t.locale) : Ln(e.locale);
}
const kn = /* @__PURE__ */ new WeakMap();
function Ln(e) {
  if (I(e))
    return e;
  if (Y(e)) {
    const t = e.resolvedOnce ? kn.get(e) : void 0;
    if (t != null)
      return t;
    if (e.constructor.name === "Function") {
      const n = e();
      if (ur(n))
        throw xe(Ee.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return e.resolvedOnce && kn.set(e, n), n;
    } else
      throw xe(Ee.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw xe(Ee.NOT_SUPPORT_LOCALE_TYPE);
}
function La(e, t, n) {
  return [.../* @__PURE__ */ new Set([
    n,
    ...X(t) ? t : F(t) ? Object.keys(t).filter((r) => r !== "default") : I(t) ? [t] : [n]
  ])];
}
function Sa(e, t, n) {
  const r = I(n) ? n : ct, o = e;
  let l;
  F(t) ? (o.__localeChainObjectCache || (o.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), l = o.__localeChainObjectCache.get(t), l || (l = /* @__PURE__ */ new Map(), o.__localeChainObjectCache.set(t, l))) : (o.__localeChainCache || (o.__localeChainCache = /* @__PURE__ */ new Map()), l = o.__localeChainCache.get(t), l || (l = /* @__PURE__ */ new Map(), o.__localeChainCache.set(t, l)));
  const a = l.get(r);
  if (a)
    return a;
  const c = [];
  let d = [n];
  for (; X(d); )
    d = Sn(c, d, t);
  const f = X(t) || !K(t) ? t : t.default ? t.default : null;
  return d = I(f) ? [f] : f, X(d) && Sn(c, d, !1), l.set(r, c), c;
}
function Sn(e, t, n) {
  let r = !0;
  for (let o = 0; o < t.length && j(r); o++) {
    const l = t[o];
    I(l) && (r = Ta(e, t[o], n));
  }
  return r;
}
function Ta(e, t, n) {
  let r;
  const o = t.split("-");
  do {
    const l = o.join("-");
    r = Ia(e, l, n), o.splice(-1, 1);
  } while (o.length && r === !0);
  return r;
}
function Ia(e, t, n) {
  let r = !1;
  if (!e.includes(t) && (r = !0, t)) {
    r = t[t.length - 1] !== "!";
    const o = t.replace(/!/g, "");
    e.push(o), (X(n) || K(n)) && n[o] && (r = n[o]);
  }
  return r;
}
const Tn = /* @__PURE__ */ new Set(xs), Te = [];
Te[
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
Te[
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
Te[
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
Te[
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
Te[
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
Te[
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
Te[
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
const Oa = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function Na(e) {
  return Oa.test(e);
}
function Pa(e) {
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
function Aa(e) {
  const t = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : Na(t) ? Pa(t) : "*" + t;
}
function Da(e) {
  const t = [];
  let n = -1, r = 0, o = 0, l, a, c, d, f, g, m, w = 0;
  const x = [];
  x[
    0
    /* Actions.APPEND */
  ] = () => {
    a === void 0 ? a = c : a += c;
  }, x[
    1
    /* Actions.PUSH */
  ] = () => {
    a !== void 0 && (t.push(a), a = void 0);
  }, x[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    x[
      0
      /* Actions.APPEND */
    ](), o++;
  }, x[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (o > 0)
      o--, r = 4, x[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (o = 0, a === void 0 || (a = Aa(a), a === !1))
        return !1;
      x[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function O() {
    const L = e[n + 1];
    if (r === 5 && L === "'" || r === 6 && L === '"')
      return n++, c = "\\" + L, x[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; r !== null; ) {
    if (n++, l = e[n], l === "\\" && O())
      continue;
    if (d = Ra(l), m = Te[r], f = m[d] || m.l || 8, f === 8)
      return;
    const L = r;
    if (r = f[0], r === 3 && L !== 3 && (w = n), f[1] !== void 0 && (g = x[f[1]], g)) {
      if (c = l, g() === !1)
        return;
      f[1] === 1 && L === 3 && (t[t.length - 1] = e.slice(w, n));
    }
    if (r === 7)
      return t;
  }
}
const Dt = /* @__PURE__ */ new Map(), Fa = 1e4, Ma = 1e3, In = [];
let st = 0;
function $a(e, t) {
  return F(e) ? B(e, t) : null;
}
function Ua(e, t) {
  if (!F(e))
    return null;
  let n = Dt.get(t);
  if (!n) {
    const d = Da(t);
    if (d && (n = { keys: d, ast: d.some((f) => Tn.has(f)) }, t.length <= Ma)) {
      const f = In[st];
      f !== void 0 && Dt.delete(f), Dt.set(t, n), In[st] = t, st = (st + 1) % Fa;
    }
  }
  if (!n)
    return null;
  const { keys: r, ast: o } = n, l = r.length;
  let a = e, c = 0;
  for (; c < l; ) {
    const d = r[c];
    if (o && Tn.has(d) && Pe(a) || !F(a))
      return null;
    const f = B(a, d);
    if (f === void 0 || Y(a))
      return null;
    a = f, c++;
  }
  return a;
}
const Va = "11.4.27", gt = -1, ct = "en-US", ut = "", On = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function Wa() {
  return {
    upper: (e, t) => t === "text" && I(e) ? e.toUpperCase() : t === "vnode" && F(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, t) => t === "text" && I(e) ? e.toLowerCase() : t === "vnode" && F(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, t) => t === "text" && I(e) ? On(e) : t === "vnode" && F(e) && "__v_isVNode" in e ? On(e.children) : e
  };
}
let ks;
function za(e) {
  ks = e;
}
let Ls;
function Ya(e) {
  Ls = e;
}
let Ss;
function qa(e) {
  Ss = e;
}
let Ts = null;
const Ha = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  Ts = e;
}, ja = /* @__NO_SIDE_EFFECTS__ */ () => Ts;
let Is = null;
const Nn = (e) => {
  Is = e;
}, Xa = () => Is;
let Pn = 0;
function Ka(e = {}) {
  const t = Y(e.onWarn) ? e.onWarn : dr, n = I(e.version) ? e.version : Va, r = I(e.locale) || Y(e.locale) ? e.locale : ct, o = Y(r) ? ct : r, l = X(e.fallbackLocale) || K(e.fallbackLocale) || I(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : o, a = K(e.messages) ? e.messages : Ft(o), c = K(e.datetimeFormats) ? e.datetimeFormats : Ft(o), d = K(e.numberFormats) ? e.numberFormats : Ft(o), f = Q(W(), e.modifiers, Wa()), g = e.pluralRules || W(), m = Y(e.missing) ? e.missing : null, w = j(e.missingWarn) || it(e.missingWarn) ? e.missingWarn : !0, x = j(e.fallbackWarn) || it(e.fallbackWarn) ? e.fallbackWarn : !0, O = !!e.fallbackFormat, L = !!e.unresolving, N = Y(e.postTranslation) ? e.postTranslation : null, h = K(e.processor) ? e.processor : null, C = j(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, S = !!e.escapeParameter, b = Y(e.messageCompiler) ? e.messageCompiler : ks, p = Y(e.messageResolver) ? e.messageResolver : Ls || $a, y = Y(e.localeFallbacker) ? e.localeFallbacker : Ss || La, v = F(e.fallbackContext) ? e.fallbackContext : void 0, P = e, A = F(P.__datetimeFormatters) ? P.__datetimeFormatters : /* @__PURE__ */ new Map(), U = F(P.__numberFormatters) ? P.__numberFormatters : /* @__PURE__ */ new Map(), H = F(P.__meta) ? P.__meta : {};
  Pn++;
  const z = {
    version: n,
    cid: Pn,
    locale: r,
    fallbackLocale: l,
    messages: a,
    modifiers: f,
    pluralRules: g,
    missing: m,
    missingWarn: w,
    fallbackWarn: x,
    fallbackFormat: O,
    unresolving: L,
    postTranslation: N,
    processor: h,
    warnHtmlMessage: C,
    escapeParameter: S,
    messageCompiler: b,
    messageResolver: p,
    localeFallbacker: y,
    fallbackContext: v,
    onWarn: t,
    __meta: H
  };
  return z.datetimeFormats = c, z.numberFormats = d, z.__datetimeFormatters = A, z.__numberFormatters = U, __INTLIFY_PROD_DEVTOOLS__ && Ea(z, n, H), z;
}
const Ft = (e) => ({ [e]: W() });
function Os(e, t, n, r, o) {
  const { missing: l, onWarn: a } = e;
  if (l !== null) {
    const c = l(e, n, t, o);
    return I(c) ? c : t;
  } else
    return t;
}
function Rn(e, t) {
  var r, o;
  const n = e;
  F(t) ? (r = n.__localeChainObjectCache) == null || r.delete(t) : (o = n.__localeChainCache) == null || o.delete(t);
}
function rt(e, t, n) {
  Rn(e, n), e.fallbackContext && Rn(e.fallbackContext, n), e.localeFallbacker(e, n, t);
}
function Ga(e, t) {
  return e === t ? !1 : e.split("-")[0] === t.split("-")[0];
}
function Ba(e, t) {
  const n = t.indexOf(e);
  if (n === -1)
    return !1;
  for (let r = n + 1; r < t.length; r++)
    if (Ga(e, t[r]))
      return !0;
  return !1;
}
function Ns(e, t, n, r, o, l, a) {
  const { fallbackLocale: c, localeFallbacker: d, onWarn: f } = e, g = d(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    c,
    n
  );
  for (let m = 0; m < g.length; m++) {
    const w = g[m], x = B(B(r, w) || {}, t);
    if (K(x) && I(w))
      return w;
    Os(e, t, w, o, a);
  }
  return null;
}
function Ps(e, t, n) {
  let r = `${e}__${t}`;
  return K(n) && !en(n) && (r = `${r}__${JSON.stringify(n)}`), r;
}
function Rs(e, t, n) {
  for (const r in n) {
    const o = `${t}__${r}`;
    for (const l of e.keys())
      (l === o || l.startsWith(`${o}__`)) && e.delete(l);
  }
}
function As(e, t, n, r) {
  const [, o, l, a] = e;
  let c = n;
  return I(o) ? t.key = o : K(o) && Object.keys(o).forEach((d) => {
    r.includes(d) ? c[d] = o[d] : t[d] = o[d];
  }), I(l) ? t.locale = l : K(l) && (c = l), K(a) && (c = a), c;
}
function An(e, ...t) {
  const { datetimeFormats: n, unresolving: r, onWarn: o } = e, { __datetimeFormatters: l } = e;
  if (!I(t[0]) && !ts(t[0]) && !J(t[0]))
    return ut;
  const [a, c, d, f] = qt(...t), g = j(d.missingWarn) ? d.missingWarn : e.missingWarn, m = j(d.fallbackWarn) ? d.fallbackWarn : e.fallbackWarn, w = !!d.part, x = an(e, d);
  if (!I(a) || a === "") {
    const C = new Intl.DateTimeFormat(x.replace(/!/g, ""), f);
    return w ? C.formatToParts(c) : C.format(c);
  }
  const O = Ns(e, a, x, n, g, m, "datetime format");
  if (!I(O))
    return r ? gt : a;
  const L = n[O][a], N = Ps(O, a, f);
  let h = l.get(N);
  return h || (h = new Intl.DateTimeFormat(O, Q({}, L, f)), l.set(N, h)), w ? h.formatToParts(c) : h.format(c);
}
const Ds = [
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
function qt(...e) {
  const [t] = e, n = W(), r = W();
  let o;
  if (I(t)) {
    const a = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!a)
      throw xe(Ee.INVALID_ISO_DATE_ARGUMENT);
    const c = a[3] ? a[3].trim().startsWith("T") ? `${a[1].trim()}${a[3].trim()}` : `${a[1].trim()}T${a[3].trim()}` : a[1].trim();
    o = new Date(c);
    try {
      o.toISOString();
    } catch {
      throw xe(Ee.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (ts(t)) {
    if (isNaN(t.getTime()))
      throw xe(Ee.INVALID_DATE_ARGUMENT);
    o = t;
  } else if (J(t))
    o = t;
  else
    throw xe(Ee.INVALID_ARGUMENT);
  const l = As(e, n, r, Ds);
  return [n.key || "", o, n, l];
}
function Dn(e, t, n) {
  Rs(e.__datetimeFormatters, t, n);
}
function Fn(e, ...t) {
  const { numberFormats: n, unresolving: r, onWarn: o } = e, { __numberFormatters: l } = e;
  if (!J(t[0]))
    return ut;
  const [a, c, d, f] = Ht(...t), g = j(d.missingWarn) ? d.missingWarn : e.missingWarn, m = j(d.fallbackWarn) ? d.fallbackWarn : e.fallbackWarn, w = !!d.part, x = an(e, d);
  if (!I(a) || a === "") {
    const C = new Intl.NumberFormat(x.replace(/!/g, ""), f);
    return w ? C.formatToParts(c) : C.format(c);
  }
  const O = Ns(e, a, x, n, g, m, "number format");
  if (!I(O))
    return r ? gt : a;
  const L = n[O][a], N = Ps(O, a, f);
  let h = l.get(N);
  return h || (h = new Intl.NumberFormat(O, Q({}, L, f)), l.set(N, h)), w ? h.formatToParts(c) : h.format(c);
}
const Fs = [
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
function Ht(...e) {
  const [t] = e, n = W(), r = W();
  if (!J(t))
    throw xe(Ee.INVALID_ARGUMENT);
  const o = t, l = As(e, n, r, Fs);
  return [n.key || "", o, n, l];
}
function Mn(e, t, n) {
  Rs(e.__numberFormatters, t, n);
}
const Ja = (e) => e, Qa = (e) => "", Za = "text", eo = (e) => e.length === 0 ? "" : nn(e), to = rs;
function Mt(e, t) {
  return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function no(e) {
  var n, r;
  const t = J(e.pluralIndex) ? e.pluralIndex : -1;
  return J((n = e.named) == null ? void 0 : n.count) ? e.named.count : J((r = e.named) == null ? void 0 : r.n) ? e.named.n : t;
}
function so(e) {
  const t = W();
  for (const n of Object.keys(e)) {
    const r = e[n];
    t[n] = I(r) ? pt(r) : r;
  }
  return t;
}
function ro(e = {}) {
  var S, b, p;
  const t = e.locale, n = no(e), r = I(t) && e.pluralRules && Y(B(e.pluralRules, t)) ? e.pluralRules[t] : Mt, o = r === Mt ? void 0 : Mt, l = (y) => y[r(n, y.length, o)], a = e.list || [], c = (y) => a[y], d = e.named || W(), f = J(e.pluralIndex), g = e.escapeNamed ? so(d) : null, m = (y) => {
    let v;
    return g && y in g ? v = g[y] : (v = ns(y) ? B(d, y) : d[y], g && I(v) && (v = pt(v))), f && !v && (y === "count" || y === "n") ? e.pluralIndex : v;
  };
  function w(y, v) {
    const P = Y(e.messages) ? e.messages(y, !!v) : F(e.messages) ? e.messages[y] : !1;
    return P || (e.parent ? e.parent.message(y) : Qa);
  }
  const x = (y) => e.modifiers ? B(e.modifiers, y) : Ja, O = Y((S = e.processor) == null ? void 0 : S.normalize) ? e.processor.normalize : eo, L = Y((b = e.processor) == null ? void 0 : b.interpolate) ? e.processor.interpolate : to, N = I((p = e.processor) == null ? void 0 : p.type) ? e.processor.type : Za, C = {
    list: c,
    named: m,
    plural: l,
    linked: (y, ...v) => {
      const [P, A] = v;
      let U = "text", H = "";
      v.length === 1 ? F(P) ? (H = P.modifier || H, U = P.type || U) : I(P) && (H = P || H) : v.length === 2 && (I(P) && (H = P || H), I(A) && (U = A || U));
      const z = w(y, !0)(C), oe = z === "" || z === void 0 ? y : z, de = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        U === "vnode" && X(oe) && H ? oe[0] : oe
      );
      if (!H)
        return de;
      const ge = x(H);
      return Y(ge) ? ge(de, U) : de;
    },
    message: w,
    type: N,
    interpolate: L,
    normalize: O,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: Q(W(), a, g || d, f ? { count: m("count"), n: m("n") } : {})
  };
  return C;
}
const $n = () => "", ao = Object.freeze(W()), Ce = (e) => Y(e), Ke = (e) => I(e) || Pe(e) || Ce(e);
function Un(e, ...t) {
  const { fallbackFormat: n, postTranslation: r, unresolving: o, messageCompiler: l, fallbackLocale: a, messages: c } = e, [d, f] = Xt(...t), g = j(f.missingWarn) ? f.missingWarn : e.missingWarn, m = j(f.fallbackWarn) ? f.fallbackWarn : e.fallbackWarn, w = j(f.escapeParameter) ? f.escapeParameter : e.escapeParameter, x = !!f.resolvedMessage, O = I(f.default) ? f.default : (j(f.default) ? f.default : n) ? l ? d : () => d : null, L = O != null && (I(O) || Y(O)), N = an(e, f);
  w && oo(f);
  let [h, C, S] = x ? [d, N, B(c, N) || W()] : jt(e, d, N, a, m, g), b = h, p = d;
  if (!x && !Ke(b) && L && (b = O, p = b), !x && (!Ke(b) || !I(C)))
    return o ? gt : d;
  let y = !1;
  const v = () => {
    y = !0;
  }, P = Ce(b) ? b : Ms(e, d, C, b, p, v);
  if (y)
    return b;
  const A = e.processor == null ? P[Cs] : void 0, U = A === void 0 ? ro(po(e, C, S, f, w)) : void 0, H = co(e, P, U, A);
  let z = r ? r(H, d) : H;
  if (w && I(z) && (z = Ur(z)), __INTLIFY_PROD_DEVTOOLS__) {
    const oe = {
      timestamp: Date.now(),
      key: I(d) ? d : Ce(b) ? b.key : "",
      locale: C || (Ce(b) ? b.locale : ""),
      format: I(b) ? b : Ce(b) ? b.source : "",
      message: z
    };
    oe.meta = Q({}, e.__meta, /* @__PURE__ */ ja() || {}), xa(oe);
  }
  return z;
}
function oo(e) {
  X(e.list) && (e.list = e.list.map((t) => I(t) ? pt(t) : t));
}
function lo(e) {
  return I(e) ? e : pt(rs(e));
}
function io(e, t) {
  return !t || Y(e == null ? void 0 : e.interpolate) ? e : Q({}, e, {
    interpolate: lo
  });
}
function jt(e, t, n, r, o, l) {
  const { messages: a, onWarn: c, messageResolver: d, localeFallbacker: f } = e, g = f(e, r, n);
  let m = W(), w, x = null;
  const O = "translate";
  for (let L = 0; L < g.length && (w = g[L], m = B(a, w) || W(), (x = d(m, t)) === null && (x = B(m, t)), !Ke(x)); L++)
    if (!Ba(w, g)) {
      const N = Os(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        t,
        w,
        l,
        O
      );
      N !== t && (x = N);
    }
  return [x, w, m];
}
function Ms(e, t, n, r, o, l) {
  const { messageCompiler: a, warnHtmlMessage: c } = e;
  if (Ce(r)) {
    const f = r;
    return f.locale = f.locale || n, f.key = f.key || t, f;
  }
  if (a == null) {
    const f = (() => r);
    return f.locale = n, f.key = t, f;
  }
  const d = a(r, fo(e, n, o, r, c, l));
  return d.locale = n, d.key = t, d.source = r, d;
}
function co(e, t, n, r) {
  return n ? t(n) : r;
}
function uo(e) {
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function Xt(...e) {
  const [t, n, r] = e;
  if (!I(t) && !J(t) && !Ce(t) && !Pe(t))
    throw xe(Ee.INVALID_ARGUMENT);
  const o = J(t) ? String(t) : (Ce(t), t);
  if (n === void 0 && r === void 0)
    return [o, ao];
  const l = W();
  return J(n) ? l.plural = n : I(n) ? l.default = n : K(n) && !(en(n) && uo(n)) ? l.named = n : X(n) && (l.list = n), J(r) ? l.plural = r : I(r) ? l.default = r : K(r) && Q(l, r), [o, l];
}
function fo(e, t, n, r, o, l) {
  return {
    locale: t,
    key: n,
    warnHtmlMessage: o,
    onError: (a) => {
      throw l && l(a), a;
    },
    onCacheKey: (a) => or(t, n, a)
  };
}
function mo(e, t, n, r, o) {
  const { messages: l, messageResolver: a, localeFallbacker: c } = e, d = c(e, r, n);
  for (let f = 0; f < d.length; f++) {
    const g = B(l, d[f]);
    if (g == null)
      continue;
    let m = g === o ? null : a(g, t);
    if (m === null && (m = B(g, t)), Ke(m))
      return m;
  }
  return null;
}
function po(e, t, n, r, o) {
  const { modifiers: l, pluralRules: a, messageResolver: c, fallbackLocale: d, fallbackContext: f } = e, g = j(r.fallbackWarn) ? r.fallbackWarn : e.fallbackWarn, m = j(r.missingWarn) ? r.missingWarn : e.missingWarn, x = {
    locale: t,
    modifiers: l,
    pluralRules: a,
    messages: (L, N) => {
      let h = c(n, L);
      if (h == null && N && f && mo(e, L, t, d, n) != null && (h = jt(e, L, t, d, g, m)[0]), h == null && (f || N)) {
        const [C, , S] = jt(
          f || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          L,
          t,
          d,
          g,
          m
        );
        h = C ?? c(S, L);
      }
      if (I(h) || Pe(h)) {
        let C = !1;
        const b = Ms(e, L, t, h, L, () => {
          C = !0;
        });
        return C ? $n : b;
      } else return Ce(h) ? h : $n;
    }
  }, O = io(e.processor, o);
  return O && (x.processor = O), r.list && (x.list = r.list), r.named && (x.named = r.named, o && (x.escapeNamed = !0)), J(r.plural) && (x.pluralIndex = r.plural), x;
}
da();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const ho = "11.4.27";
function bo() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (mt().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const ie = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: ka,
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
function ue(e, ...t) {
  return ht(e, null, void 0);
}
const Kt = /* @__PURE__ */ Le("__translateVNode"), Gt = /* @__PURE__ */ Le("__datetimeParts"), Bt = /* @__PURE__ */ Le("__numberParts"), go = Le("__setPluralRules"), _o = /* @__PURE__ */ Le("__injectWithOption"), Ve = /* @__PURE__ */ Le("__dispose");
let $s = null;
{
  const e = mt().__VUE_INSTANCE_SETTERS__;
  X(e) && e.push((t) => {
    $s = t;
  });
}
function Oe(e) {
  return !!ns(e);
}
function Ge(e) {
  if (!F(e) || Pe(e))
    return e;
  for (const t in e)
    if (me(e, t))
      if (!t.includes("."))
        F(e[t]) && Ge(e[t]);
      else {
        const n = t.split("."), r = n.length - 1;
        let o = e, l = !1;
        for (let c = 0; c < r; c++) {
          if (n[c] === "__proto__")
            throw new Error(`unsafe key: ${n[c]}`);
          if (n[c] in o || (o[n[c]] = W()), !F(o[n[c]])) {
            l = !0;
            break;
          }
          if (Pe(o[n[c]]) && xs.includes(n[c + 1])) {
            l = !0;
            break;
          }
          o = o[n[c]];
        }
        l || (o[n[r]] = e[t], delete e[t]);
        const a = o[n[r]];
        F(a) && Ge(a);
      }
  return e;
}
function Us(e, t) {
  const { messages: n, __i18n: r, messageResolver: o, flatJson: l } = t, a = K(n) ? n : X(r) ? W() : { [e]: W() };
  if (X(r) && r.forEach((c) => {
    if ("locale" in c && "resource" in c) {
      const { locale: d, resource: f } = c;
      if (d) {
        if (Oe(d))
          return;
        a[d] = B(a, d) || W(), at(f, a[d]);
      } else
        at(f, a);
    } else
      I(c) && at(JSON.parse(c), a);
  }), o == null && l)
    for (const c in a)
      me(a, c) && Ge(a[c]);
  return a;
}
function Vs(e) {
  return e.type;
}
function yo(e, t, n) {
  let r = F(t.messages) ? t.messages : W();
  "__i18nGlobal" in n && (r = Us(e.locale.value, {
    messages: r,
    __i18n: n.__i18nGlobal
  }));
  const o = Object.keys(r);
  o.length && o.forEach((l) => {
    e.mergeLocaleMessage(l, r[l]);
  });
  {
    if (F(t.datetimeFormats)) {
      const l = Object.keys(t.datetimeFormats);
      l.length && l.forEach((a) => {
        e.mergeDateTimeFormat(a, t.datetimeFormats[a]);
      });
    }
    if (F(t.numberFormats)) {
      const l = Object.keys(t.numberFormats);
      l.length && l.forEach((a) => {
        e.mergeNumberFormat(a, t.numberFormats[a]);
      });
    }
  }
}
function Vn(e) {
  return Qs(Zs, null, e, 0);
}
function on() {
  return $s ?? Gs();
}
function Ws(e) {
  return e.scope;
}
function vo(e, t) {
  const n = Ws(e);
  n.active ? n.run(() => Zn(t)) : t();
}
const Wn = "__INTLIFY_META__", zn = () => [], wo = () => !1;
let Yn = 0;
function qn(e) {
  return ((t, n, r, o) => e(n, r, on() || void 0, o));
}
const Eo = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = on();
  let t = null;
  return e && (t = Vs(e)[Wn]) ? { [Wn]: t } : null;
};
function Jt(e = {}) {
  const { __root: t, __injectWithOption: n } = e, r = t === void 0, o = e.flatJson, l = lt ? ce : Ks;
  let a = j(e.inheritLocale) ? e.inheritLocale : !0;
  const c = l(
    // prettier-ignore
    t && a ? t.locale.value : I(e.locale) ? e.locale : ct
  ), d = l(
    // prettier-ignore
    t && a ? t.fallbackLocale.value : I(e.fallbackLocale) || X(e.fallbackLocale) || K(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : c.value
  ), f = l(Us(c.value, e)), g = l(K(e.datetimeFormats) ? e.datetimeFormats : { [c.value]: {} }), m = l(K(e.numberFormats) ? e.numberFormats : { [c.value]: {} });
  let w = t ? t.missingWarn : j(e.missingWarn) || it(e.missingWarn) ? e.missingWarn : !0, x = t ? t.fallbackWarn : j(e.fallbackWarn) || it(e.fallbackWarn) ? e.fallbackWarn : !0, O = t ? t.fallbackRoot : j(e.fallbackRoot) ? e.fallbackRoot : !0, L = !!e.fallbackFormat, N = Y(e.missing) ? e.missing : null, h = Y(e.missing) ? qn(e.missing) : null, C = Y(e.postTranslation) ? e.postTranslation : null, S = t ? t.warnHtmlMessage : j(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, b = !!e.escapeParameter;
  const p = t ? t.modifiers : K(e.modifiers) ? e.modifiers : {};
  let y = e.pluralRules || t && t.pluralRules, v;
  v = (() => {
    r && Nn(null);
    const _ = {
      version: ho,
      locale: c.value,
      fallbackLocale: d.value,
      messages: f.value,
      modifiers: p,
      pluralRules: y,
      missing: h === null ? void 0 : h,
      missingWarn: w,
      fallbackWarn: x,
      fallbackFormat: L,
      unresolving: !0,
      postTranslation: C === null ? void 0 : C,
      warnHtmlMessage: S,
      escapeParameter: b,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    _.datetimeFormats = g.value, _.numberFormats = m.value;
    const k = Ka(_);
    return r && Nn(k), k;
  })(), rt(v, c.value, d.value);
  function A() {
    return [
      c.value,
      d.value,
      f.value,
      g.value,
      m.value
    ];
  }
  const U = qe({
    get: () => c.value,
    set: (_) => {
      v.locale = _, c.value = _;
    }
  });
  function H(_) {
    r || (v.fallbackContext = Xa());
    try {
      return _();
    } finally {
      r || (v.fallbackContext = void 0);
    }
  }
  function z(_) {
    H(() => rt(v, c.value, _));
  }
  const oe = qe({
    get: () => d.value,
    set: (_) => {
      d.value = _, v.fallbackLocale = d.value, z(d.value);
    }
  }), de = qe(() => f.value), ge = /* @__PURE__ */ qe(() => g.value), Re = /* @__PURE__ */ qe(() => m.value);
  function _t() {
    return Y(C) ? C : null;
  }
  function yt(_) {
    C = _, v.postTranslation = _;
  }
  function vt() {
    return N;
  }
  function wt(_) {
    h = Y(_) ? qn(_) : null, N = Y(_) ? _ : null, v.missing = h;
  }
  const pe = (_, k, G, Z, ke, qs) => {
    A();
    let Me;
    try {
      __INTLIFY_PROD_DEVTOOLS__, Me = H(() => _(v));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (G !== "translate exists" && // for not `te` (e.g `t`)
    J(Me) && Me === gt || G === "translate exists" && !Me) {
      const [Hs, Cu, ku] = k();
      return t && O ? Z(t) : ke(Hs);
    } else {
      if (qs(Me))
        return Me;
      throw ue(ie.UNEXPECTED_RETURN_TYPE);
    }
  };
  function Be(..._) {
    return pe((k) => Reflect.apply(Un, null, [k, ..._]), () => Xt(..._), "translate", (k) => Reflect.apply(k.t, k, [..._]), (k) => k, (k) => I(k));
  }
  function Et(..._) {
    const [k, G, Z] = _;
    if (Z && !F(Z))
      throw ue(ie.INVALID_ARGUMENT);
    return Be(k, G, Q({ resolvedMessage: !0 }, Z || {}));
  }
  function xt(..._) {
    return pe((k) => Reflect.apply(An, null, [k, ..._]), () => qt(..._), "datetime format", (k) => Reflect.apply(k.d, k, [..._]), () => ut, (k) => I(k) || X(k));
  }
  function Ct(..._) {
    return pe((k) => Reflect.apply(Fn, null, [k, ..._]), () => Ht(..._), "number format", (k) => Reflect.apply(k.n, k, [..._]), () => ut, (k) => I(k) || X(k));
  }
  function kt(_) {
    return _.map((k) => I(k) || J(k) || j(k) ? Vn(String(k)) : k);
  }
  const Je = {
    normalize: kt,
    interpolate: (_) => _,
    type: "vnode"
  };
  function Lt(..._) {
    return pe((k) => {
      let G;
      const Z = k;
      try {
        Z.processor = Je, G = Reflect.apply(Un, null, [Z, ..._]);
      } finally {
        Z.processor = null;
      }
      return G;
    }, () => Xt(..._), "translate", (k) => k[Kt](..._), (k) => [Vn(k)], (k) => X(k));
  }
  function Qe(..._) {
    return pe((k) => Reflect.apply(Fn, null, [k, ..._]), () => Ht(..._), "number format", (k) => k[Bt](..._), zn, (k) => I(k) || X(k));
  }
  function St(..._) {
    return pe((k) => Reflect.apply(An, null, [k, ..._]), () => qt(..._), "datetime format", (k) => k[Gt](..._), zn, (k) => I(k) || X(k));
  }
  function Tt(_) {
    y = _, v.pluralRules = y;
  }
  function Ze(_, k) {
    const G = De(_), Z = v.messageResolver(G, k);
    return Z === null ? B(G, k) : Z;
  }
  function ze(_, k) {
    return pe(() => {
      if (!_)
        return !1;
      const G = I(k) ? k : c.value, Z = I(k) ? [G] : v.localeFallbacker(v, d.value, G);
      for (let ke = 0; ke < Z.length; ke++)
        if (Ke(Ze(Z[ke], _)))
          return !0;
      return !1;
    }, () => [_], "translate exists", (G) => Reflect.apply(G.te, G, [_, k]), wo, (G) => j(G));
  }
  function Ye(_) {
    let k = null;
    const G = v.localeFallbacker(v, d.value, c.value);
    for (let Z = 0; Z < G.length; Z++) {
      const ke = Ze(G[Z], _);
      if (ke != null) {
        k = ke;
        break;
      }
    }
    return k;
  }
  function Ae(_) {
    const k = Ye(_);
    return k ?? (t && O ? t.tm(_) || {} : {});
  }
  function De(_) {
    return B(f.value, _) || {};
  }
  function It(_, k) {
    Oe(_) || (o && Ge(k), f.value[_] = k, v.messages = f.value);
  }
  function i(_, k) {
    Oe(_) || (f.value[_] = B(f.value, _) || {}, o && Ge(k), at(k, f.value[_]), v.messages = f.value);
  }
  function u(_) {
    return B(g.value, _) || {};
  }
  function E(_, k) {
    Oe(_) || (g.value[_] = k, v.datetimeFormats = g.value, Dn(v, _, k));
  }
  function T(_, k) {
    Oe(_) || (g.value[_] = Q(B(g.value, _) || {}, k), v.datetimeFormats = g.value, Dn(v, _, k));
  }
  function q(_) {
    return B(m.value, _) || {};
  }
  function ne(_, k) {
    Oe(_) || (m.value[_] = k, v.numberFormats = m.value, Mn(v, _, k));
  }
  function Fe(_, k) {
    Oe(_) || (m.value[_] = Q(B(m.value, _) || {}, k), v.numberFormats = m.value, Mn(v, _, k));
  }
  Yn++, He(d, () => z(d.value), { deep: !0, flush: "sync" }), t && lt && (He(t.locale, (_) => {
    a && (c.value = _, v.locale = _, rt(v, c.value, d.value));
  }), He(t.fallbackLocale, (_) => {
    a && (d.value = _, v.fallbackLocale = d.value, rt(v, c.value, d.value));
  }));
  const ee = {
    id: Yn,
    locale: U,
    fallbackLocale: oe,
    get inheritLocale() {
      return a;
    },
    set inheritLocale(_) {
      a = _, _ && t && (U.value = t.locale.value, oe.value = t.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(f.value).sort();
    },
    messages: de,
    get modifiers() {
      return p;
    },
    get pluralRules() {
      return y || {};
    },
    get isGlobal() {
      return r;
    },
    get missingWarn() {
      return w;
    },
    set missingWarn(_) {
      w = _, v.missingWarn = w;
    },
    get fallbackWarn() {
      return x;
    },
    set fallbackWarn(_) {
      x = _, v.fallbackWarn = x;
    },
    get fallbackRoot() {
      return O;
    },
    set fallbackRoot(_) {
      O = _;
    },
    get fallbackFormat() {
      return L;
    },
    set fallbackFormat(_) {
      L = _, v.fallbackFormat = L;
    },
    get warnHtmlMessage() {
      return S;
    },
    set warnHtmlMessage(_) {
      S = _, v.warnHtmlMessage = _;
    },
    get escapeParameter() {
      return b;
    },
    set escapeParameter(_) {
      b = _, v.escapeParameter = _;
    },
    t: Be,
    getLocaleMessage: De,
    setLocaleMessage: It,
    mergeLocaleMessage: i,
    getPostTranslationHandler: _t,
    setPostTranslationHandler: yt,
    getMissingHandler: vt,
    setMissingHandler: wt,
    [go]: Tt
  };
  return ee.datetimeFormats = ge, ee.numberFormats = Re, ee.rt = Et, ee.te = ze, ee.tm = Ae, ee.d = xt, ee.n = Ct, ee.getDateTimeFormat = u, ee.setDateTimeFormat = E, ee.mergeDateTimeFormat = T, ee.getNumberFormat = q, ee.setNumberFormat = ne, ee.mergeNumberFormat = Fe, ee[_o] = n, ee[Kt] = Lt, ee[Gt] = St, ee[Bt] = Qe, ee;
}
const ln = {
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
function xo({ slots: e }, t) {
  return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((r, o) => [
    ...r,
    // prettier-ignore
    ...o.type === we ? o.children : [o]
  ], []) : t.reduce((n, r) => {
    const o = e[r];
    return o && (n[r] = o()), n;
  }, W());
}
function zs() {
  return we;
}
const Co = /* @__PURE__ */ Qt({
  /* eslint-disable */
  name: "i18n-t",
  props: Q({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (e) => J(e) || !isNaN(e)
    }
  }, ln),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const { slots: n, attrs: r } = t, o = e.i18n || cn({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const l = () => {
        const d = Object.keys(n).filter((m) => m[0] !== "_"), f = W();
        e.locale && (f.locale = e.locale), e.plural !== void 0 && (f.plural = I(e.plural) ? +e.plural : e.plural);
        const g = xo(t, d);
        return o[Kt](e.keypath, g, f);
      }, a = Q(W(), r), c = I(e.tag) || F(e.tag) ? e.tag : zs();
      return F(c) ? ot(c, a, { default: l }) : ot(c, a, l());
    };
  }
}), Hn = Co;
function ko(e) {
  return X(e) && !I(e[0]);
}
function Ys(e, t, n, r) {
  const { slots: o, attrs: l } = t;
  return () => {
    const a = () => {
      const f = { part: !0 };
      let g = W();
      e.locale && (f.locale = e.locale), I(e.format) ? f.key = e.format : F(e.format) && (I(e.format.key) && (f.key = e.format.key), g = Object.keys(e.format).reduce((x, O) => n.includes(O) ? Q(W(), x, { [O]: e.format[O] }) : x, W()));
      const m = r(e.value, f, g);
      let w = [f.key];
      return X(m) ? w = m.map((x, O) => {
        const L = o[x.type], N = L ? L({ [x.type]: x.value, index: O, parts: m }) : [x.value];
        return ko(N) && (N[0].key = `${x.type}-${O}`), N;
      }) : I(m) && (w = [m]), w;
    }, c = Q(W(), l), d = I(e.tag) || F(e.tag) ? e.tag : zs();
    return F(d) ? ot(d, c, { default: a }) : ot(d, c, a());
  };
}
const Lo = /* @__PURE__ */ Qt({
  /* eslint-disable */
  name: "i18n-n",
  props: Q({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, ln),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || cn({
      useScope: e.scope,
      __useComponent: !0
    });
    return Ys(e, t, Fs, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[Bt](...r)
    ));
  }
}), jn = Lo;
function So(e, t) {
  const n = e;
  if (e.mode === "composition")
    return n.__getInstance(t) || e.global;
  {
    const r = n.__getInstance(t);
    return r != null ? r.__composer : e.global.__composer;
  }
}
function To(e) {
  const t = (a) => {
    const { instance: c, value: d } = a;
    if (!c || !c.$)
      throw ue(ie.UNEXPECTED_ERROR);
    const f = So(e, c.$), g = Xn(d);
    return [
      Reflect.apply(f.t, f, [...Kn(g)]),
      f
    ];
  };
  return {
    created: (a, c) => {
      const [d, f] = t(c);
      if (lt) {
        const g = Ws(c.instance.$);
        g.active && (a.__i18nWatcher = g.run(() => He(f.locale, () => {
          c.instance && c.instance.$forceUpdate();
        })));
      }
      a.__composer = f, a.textContent = d;
    },
    unmounted: (a) => {
      lt && a.__i18nWatcher && (a.__i18nWatcher(), a.__i18nWatcher = void 0, delete a.__i18nWatcher), a.__composer && (a.__composer = void 0, delete a.__composer);
    },
    beforeUpdate: (a, { value: c }) => {
      if (a.__composer) {
        const d = a.__composer, f = Xn(c);
        a.textContent = Reflect.apply(d.t, d, [
          ...Kn(f)
        ]);
      }
    },
    getSSRProps: (a) => {
      const [c] = t(a);
      return { textContent: c };
    }
  };
}
function Xn(e) {
  if (I(e))
    return { path: e };
  if (K(e)) {
    if (!("path" in e))
      throw ue(ie.REQUIRED_VALUE, "path");
    return e;
  } else
    throw ue(ie.INVALID_VALUE);
}
function Kn(e) {
  const { path: t, locale: n, args: r, choice: o, plural: l } = e, a = {}, c = r || {};
  return I(n) && (a.locale = n), J(o) && (a.plural = o), J(l) && (a.plural = l), [t, c, a];
}
function Io(e, t, ...n) {
  const r = K(n[0]) ? n[0] : {};
  (j(r.globalInstall) ? r.globalInstall : !0) && ([Hn.name, "I18nT"].forEach((l) => e.component(l, Hn)), [jn.name, "I18nN"].forEach((l) => e.component(l, jn)), [Jn.name, "I18nD"].forEach((l) => e.component(l, Jn))), e.directive("t", To(t));
}
const Oo = /* @__PURE__ */ Le("global-vue-i18n");
function No(e = {}) {
  const t = j(e.globalInjection) ? e.globalInjection : !0, n = /* @__PURE__ */ new Map(), [r, o] = Po(e), l = /* @__PURE__ */ Le("");
  function a(g) {
    return n.get(g) || null;
  }
  function c(g, m) {
    n.set(g, m);
  }
  function d(g) {
    n.delete(g);
  }
  const f = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(g, ...m) {
      if (g.__VUE_I18N_SYMBOL__ = l, g.provide(g.__VUE_I18N_SYMBOL__, f), K(m[0])) {
        const O = m[0];
        f.__composerExtend = O.__composerExtend, f.__vueI18nExtend = O.__vueI18nExtend;
      }
      let w = null;
      t && (w = Uo(g, f.global)), Io(g, f, ...m);
      const x = g.unmount;
      g.unmount = () => {
        w && w(), f.dispose(), x();
      };
    },
    // global accessor
    get global() {
      return o;
    },
    dispose() {
      r.stop();
    },
    // @internal
    __instances: n,
    // @internal
    __getInstance: a,
    // @internal
    __setInstance: c,
    // @internal
    __deleteInstance: d
  };
  return f;
}
function cn(e = {}) {
  const t = on();
  if (t == null)
    throw ue(ie.MUST_BE_CALL_SETUP_TOP);
  if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__)
    throw ue(ie.NOT_INSTALLED);
  const n = Ro(t), r = Do(n), o = Vs(t), l = Ao(e, o);
  if (l === "global")
    return yo(r, e, o), r;
  if (l === "parent") {
    let d = Gn(n, t, e.__useComponent);
    return d == null && (d = r), d;
  }
  if (l === "isolated") {
    if (n.mode !== "composition")
      throw ue(ie.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const d = n, f = Q({}, e), g = Gn(n, t);
    f.__root = g || r;
    const m = Jt(f);
    return d.__composerExtend && (m[Ve] = d.__composerExtend(m)), Bs() && Zn(() => {
      const x = m[Ve];
      x && (x(), delete m[Ve]);
    }), m;
  }
  const a = n;
  let c = a.__getInstance(t);
  if (c == null) {
    const d = Q({}, e);
    "__i18n" in o && (d.__i18n = o.__i18n), r && (d.__root = r), c = Jt(d), a.__composerExtend && (c[Ve] = a.__composerExtend(c)), a.__setInstance(t, c), Mo(a, t, c);
  }
  return c;
}
function Po(e, t) {
  const n = js(), r = n.run(() => Jt(e));
  if (r == null)
    throw ue(ie.UNEXPECTED_ERROR);
  return [n, r];
}
function Ro(e) {
  const t = Js(e.isCE ? Oo : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!t)
    throw ue(e.isCE ? ie.NOT_INSTALLED_WITH_PROVIDE : ie.UNEXPECTED_ERROR);
  return t;
}
function Ao(e, t) {
  return en(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function Do(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function Gn(e, t, n = !1) {
  let r = null;
  const o = t.root;
  let l = Fo(t, n);
  for (; l != null; ) {
    const a = e;
    if (e.mode === "composition" && (r = a.__getInstance(l)), r != null || o === l)
      break;
    l = l.parent;
  }
  return r;
}
function Fo(e, t = !1) {
  return e == null ? null : t && e.vnode.ctx || e.parent;
}
function Mo(e, t, n) {
  dt(() => {
  }, t), vo(t, () => {
    const r = n;
    e.__deleteInstance(t);
    const o = r[Ve];
    o && (o(), delete r[Ve]);
  });
}
const $o = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], Bn = ["t", "rt", "d", "n", "tm", "te"];
function Uo(e, t) {
  const n = /* @__PURE__ */ Object.create(null);
  return $o.forEach((o) => {
    const l = Object.getOwnPropertyDescriptor(t, o);
    if (!l)
      throw ue(ie.UNEXPECTED_ERROR);
    const a = Xs(l.value) ? {
      get() {
        return l.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(c) {
        l.value.value = c;
      }
    } : {
      get() {
        return l.get && l.get();
      }
    };
    Object.defineProperty(n, o, a);
  }), e.config.globalProperties.$i18n = n, Bn.forEach((o) => {
    const l = Object.getOwnPropertyDescriptor(t, o);
    if (!l || !l.value)
      throw ue(ie.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${o}`, l);
  }), () => {
    delete e.config.globalProperties.$i18n, Bn.forEach((o) => {
      delete e.config.globalProperties[`$${o}`];
    });
  };
}
const Vo = /* @__PURE__ */ Qt({
  /* eslint-disable */
  name: "i18n-d",
  props: Q({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, ln),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || cn({
      useScope: e.scope,
      __useComponent: !0
    });
    return Ys(e, t, Ds, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[Gt](...r)
    ));
  }
}), Jn = Vo;
bo();
za(va);
Ya(Ua);
qa(Sa);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = mt();
  e.__INTLIFY__ = !0, wa(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const $t = No({
  globalInjection: !0,
  locale: typeof document > "u" ? "en" : document.documentElement.lang || "en",
  fallbackLocale: "en",
  messages: ar,
  missingWarn: !1,
  fallbackWarn: !1
});
function le(e, ...t) {
  if (!e) return "";
  const n = typeof document > "u" ? "" : document.documentElement.lang;
  n && $t.global.locale.value !== n && ($t.global.locale.value = n);
  const r = $t.global.t(e, ...t);
  return r !== e ? r : typeof window < "u" && typeof window.gettext == "function" ? window.gettext(e) : e;
}
const Wo = `{% load i18n %}
<svg height="100%" width="100%" viewBox="0 0 500 150"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg">

<style>
rect.border {
   rx: 2;
   ry: 2;
   stroke: gray;
   fill: white;
}

text {
   font-size: 1em;
   fill: var(--bs-card-cap-color) !important;
}

text.border {
   fill: gray;
   font-size: 0.75em;
}

.gold {
   fill: gold;
}

tspan.gold {
   text-shadow: 0 0 3px #000;
}

path.notrophy {
  fill: lightgray;
}

rect.ok, rect.nok {
  rx: 2;
  ry: 2;
  cursor: pointer;
}
</style>

<!-- Path -->
<path stroke="grey" fill="transparent" stroke-width="4"
 d="M 66,65 C 210,65 353,100 393,100"
 />

<!-- Master data -->
<g transform="translate(0 10)">
<rect width="155" height="110" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'master data'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/item/">
<rect width="145" height="25" x="0" y="0" class="{% if noItem %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'items'|capfirst %}&nbsp;&nbsp;{% if noItem %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 50)">
<a href="{{prefix}}data/input/location/">
<rect width="145" height="25" x="0" y="0" class="{% if noLocation %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'locations'|capfirst %}&nbsp;&nbsp;{% if noLocation %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 80)">
<a href="{{prefix}}data/input/customer/">
<rect width="145" height="25" x="0" y="0" class="{% if noCustomer %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'customers'|capfirst %}&nbsp;&nbsp;{% if noCustomer %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- Historical sales data -->
<g transform="translate(185 60)">
<rect width="155" height="50" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'sales history'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/demand/">
<rect width="145" height="25" x="0" y="0" class="{% if noDemand %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'sales orders'|capfirst %}&nbsp;&nbsp;{% if noDemand %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- trophy -->
<g transform="translate(370 80) scale(0.5 0.5)">
<path class="{% if noForecastPlan %}notrophy{% else %}gold{% endif %}" d="M80.944,16C81.908,6.669,82,0,82,0H18.001c0,0,0.091,6.669,1.056,16C12.352,16,0,16,0,16v3
  c0,36.992,26.842,46.346,35.799,48.435c3.146,3.326,6.846,5.603,11.201,6.321V81c0,7-15,13-21,13c-1.656,0-3,1.344-3,3s1.344,3,3,3
  h24h24c1.656,0,3-1.344,3-3s-1.344-3-3-3c-6,0-21-6-21-13v-7.244c4.355-0.719,8.057-2.994,11.203-6.321
  C73.162,65.344,100,55.99,100,19v-3C100,16,86.229,16,80.944,16z M6.066,22h13.697c1.598,12.098,4.637,26.756,10.402,37.428
  C20.676,55.47,7.123,45.693,6.066,22z M55.729,26.102L59.271,37L50,30.265L40.729,37l3.541-10.898L35,19.367h11.459L50,8.469
  l3.541,10.898H65L55.729,26.102z M69.836,59.428c5.766-10.672,8.805-25.331,10.4-37.428h13.697
  C92.877,45.693,79.324,55.471,69.836,59.428z"/>
</g>
</svg>`, zo = `{% load i18n %}
<svg height="100%" width="100%" viewBox="0 0 500 370"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg">

<style>
rect.border {
   rx: 2;
   ry: 2;
   stroke: gray;
   fill: white;
}

text {
   font-size: 1em;
   fill: var(--bs-card-cap-color) !important;
}

text.border {
   fill: gray;
   font-size: 0.75em;
}

.gold {
   fill: gold;
}

tspan.gold {
   text-shadow: 0 0 3px #000;
}

path.notrophy {
  fill: lightgray;
}

rect.ok, rect.nok {
  rx: 2;
  ry: 2;
  cursor: pointer;
}
</style>

<!-- path -->
<path stroke="grey" fill="transparent" stroke-width="4"
 d="m 75,68 c 60,0 346,10 346,71 0,61 -335,36 -335,102 0,65 313,83 313,83"
 />

<!-- Master data -->
<g transform="translate(0 10)">
<rect width="155" height="110" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'master data'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/item/">
<rect width="145" height="25" x="0" y="0" class="{% if noItem %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'items'|capfirst %}&nbsp;&nbsp;{% if noItem %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 50)">
<a href="{{prefix}}data/input/location/">
<rect width="145" height="25" x="0" y="0" class="{% if noLocation %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'locations'|capfirst %}&nbsp;&nbsp;{% if noLocation %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 80)">
<a href="{{prefix}}data/input/customer/">
<rect width="145" height="25" x="0" y="0" class="{% if noCustomer %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'customers'|capfirst %}&nbsp;&nbsp;{% if noCustomer %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- Sales order data -->
<g transform="translate(170 55)">
<rect width="155" height="50" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'sales orders'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/demand/">
<rect width="145" height="25" x="0" y="0" class="{% if noDemand %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17" class="fa-1x">{% trans 'sales orders'|capfirst %}&nbsp;&nbsp;{% if noDemand %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- Bill of material -->
<g transform="translate(340 90)">
<rect width="155" height="80" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'bill of material'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/operation/">
<rect width="145" height="25" x="0" y="0" class="{% if noOperation %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17" class="fa-1x">{% trans 'operations'|capfirst %}&nbsp;&nbsp;{% if noOperation %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 50)">
<a href="{{prefix}}data/input/operationmaterial/">
<rect width="145" height="25" x="0" y="0" class="{% if noOperationMaterial %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17" class="fa-1x">{% trans 'operation materials'|capfirst %}&nbsp;&nbsp;{% if noOperationMaterial %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- Supplier data -->
<g transform="translate(170 160)">
<rect width="155" height="80" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'supplier data'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/supplier/">
<rect width="145" height="25" x="0" y="0" class="{% if noSupplier %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17" class="fa-1x">{% trans 'suppliers'|capfirst %}&nbsp;&nbsp;{% if noSupplier %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 50)">
<a href="{{prefix}}data/input/itemsupplier/">
<rect width="145" height="25" x="0" y="0" class="{% if noItemSupplier %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17" class="fa-1x">{% trans 'item suppliers'|capfirst %}&nbsp;&nbsp;{% if noItemSupplier %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- Inventory and work in progress data -->
<g transform="translate(0 190)">
<rect width="155" height="110" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'inventory and work in progres'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/buffer/">
<rect width="145" height="25" x="0" y="0" class="{% if noBuffer %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'buffers'|capfirst %}&nbsp;&nbsp;{% if noBuffer %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 50)">
<a href="{{prefix}}data/input/manufacturingorder/">
<rect width="145" height="25" x="0" y="0" class="{% if noMO %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'manufacturing orders'|capfirst %}&nbsp;&nbsp;{% if noMO %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 80)">
<a href="{{prefix}}data/input/purchaseorder/">
<rect width="145" height="25" x="0" y="0" class="{% if noPO %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'purchase orders'|capfirst %}&nbsp;&nbsp;{% if noPO %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- Capacity -->
<g transform="translate(170 270)">
<rect width="155" height="80" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'capacity'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/resource/">
<rect width="145" height="25" x="0" y="0" class="{% if noResource %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'resources'|capfirst %}&nbsp;&nbsp;{% if noResource %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 50)">
<a href="{{prefix}}data/input/operationresource/">
<rect width="145" height="25" x="0" y="0" class="{% if noOperationResource %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'operation resources'|capfirst %}&nbsp;&nbsp;{% if noOperationResource %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- trophy -->
<g transform="translate(370 305) scale(0.5 0.5)">
<path class="{% if noMOproposed %}notrophy{% else %}gold{% endif %}" d="M80.944,16C81.908,6.669,82,0,82,0H18.001c0,0,0.091,6.669,1.056,16C12.352,16,0,16,0,16v3
  c0,36.992,26.842,46.346,35.799,48.435c3.146,3.326,6.846,5.603,11.201,6.321V81c0,7-15,13-21,13c-1.656,0-3,1.344-3,3s1.344,3,3,3
  h24h24c1.656,0,3-1.344,3-3s-1.344-3-3-3c-6,0-21-6-21-13v-7.244c4.355-0.719,8.057-2.994,11.203-6.321
  C73.162,65.344,100,55.99,100,19v-3C100,16,86.229,16,80.944,16z M6.066,22h13.697c1.598,12.098,4.637,26.756,10.402,37.428
  C20.676,55.47,7.123,45.693,6.066,22z M55.729,26.102L59.271,37L50,30.265L40.729,37l3.541-10.898L35,19.367h11.459L50,8.469
  l3.541,10.898H65L55.729,26.102z M69.836,59.428c5.766-10.672,8.805-25.331,10.4-37.428h13.697
  C92.877,45.693,79.324,55.471,69.836,59.428z"/>
</g>

</svg>`, Yo = { class: "container-fluid pt-3" }, qo = {
  key: 0,
  class: "text-center mt-5"
}, Ho = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, jo = {
  key: 2,
  class: "row"
}, Xo = {
  id: "tasks",
  class: "col-lg-7 order-lg-1 col-sm-12 order-sm-2 mb-3",
  role: "tablist",
  "aria-multiselectable": "true"
}, Ko = ["id"], Go = ["id", "data-bs-target"], Bo = { class: "card-title" }, Jo = ["id", "aria-labelledby"], Qo = ["innerHTML"], Zo = {
  key: 0,
  class: "col-lg-5 order-lg-2 col-sm-12 order-sm-1 mb-3"
}, el = { class: "card" }, tl = { class: "card-header" }, nl = { class: "card-title" }, sl = { class: "card-body" }, rl = ["innerHTML"], al = ["innerHTML"], Qn = {
  __name: "WizardLoadView",
  setup(e) {
    const t = rr(), n = ft(), r = ce(!0), o = ce(!1), l = ce(null);
    function a() {
      window.showModalImage || (window.showModalImage = function(f, g) {
        var O, L;
        f.preventDefault();
        const m = (O = f.currentTarget) == null ? void 0 : O.querySelector("img"), w = m == null ? void 0 : m.getAttribute("src");
        if (!w) return;
        let x = document.getElementById("wizardImageModal");
        x || (x = document.createElement("div"), x.id = "wizardImageModal", x.className = "modal fade", x.tabIndex = -1, x.innerHTML = `
        <div class="modal-dialog modal-lg modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title"></h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body text-center"><img style="max-width:100%" /></div>
          </div>
        </div>`, document.body.appendChild(x)), x.querySelector(".modal-title").textContent = g || "", x.querySelector(".modal-body img").setAttribute("src", w), (L = window.bootstrap) != null && L.Modal ? window.bootstrap.Modal.getOrCreateInstance(x).show() : (x.style.display = "block", x.classList.add("show"));
      });
    }
    async function c() {
      r.value = !0, o.value = !1;
      try {
        a();
        const f = t.params.mode, g = f ? `/spa/api/wizard/load/${encodeURIComponent(f)}/` : "/spa/api/wizard/load/";
        l.value = await Zt(g, {}, n), await tr(), d();
      } catch {
        o.value = !0;
      } finally {
        r.value = !1;
      }
    }
    function d() {
      var g, m;
      const f = (m = (g = l.value) == null ? void 0 : g.wizard) == null ? void 0 : m.script;
      if (f)
        try {
          new Function(f)();
        } catch (w) {
          console.error("Wizard script failed", w);
        }
    }
    return He(() => t.fullPath, c), dt(c), (f, g) => (M(), $("div", Yo, [
      r.value ? (M(), $("div", qo, [...g[0] || (g[0] = [
        s("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : o.value ? (M(), $("div", Ho, [
        R(te(D(le)("Failed to load wizard.")) + " ", 1),
        s("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: fe(c, ["prevent"])
        }, te(D(le)("Retry")), 1)
      ])) : l.value && l.value.wizard ? (M(), $("div", jo, [
        s("div", Xo, [
          (M(!0), $(we, null, Ue(l.value.wizard.steps || [], (m) => (M(), $("div", {
            key: m.index,
            class: "card mb-2",
            id: "wizard-" + m.index
          }, [
            s("div", er(
              {
                id: "wizardhead-" + m.index,
                "data-bs-target": "#wizardcontent-" + m.index,
                class: "card-header",
                role: "tab"
              },
              { ref_for: !0 },
              m.locked ? {
                "data-bs-toggle": "tooltip",
                "data-bs-placement": "top",
                title: D(le)("Complete the previous step to earn access!")
              } : { "data-bs-toggle": "collapse" }
            ), [
              m.icon ? (M(), $("span", {
                key: 0,
                style: { "font-size": "1.5em" },
                class: Ut(["fa", m.icon, "float-end"])
              }, null, 2)) : Ne("", !0),
              s("h5", Bo, [
                R(te(m.title) + "  ", 1),
                g[1] || (g[1] = s("small", null, [
                  s("span", { class: "fa fa-plus fa-xs" })
                ], -1))
              ])
            ], 16, Go),
            m.content && !m.locked ? (M(), $("div", {
              key: 0,
              id: "wizardcontent-" + m.index,
              "aria-labelledby": "wizardhead-" + m.index,
              class: Ut({ collapse: m.index !== l.value.currentstep }),
              role: "tabpanel"
            }, [
              s("div", {
                class: "card-body",
                innerHTML: m.content
              }, null, 8, Qo)
            ], 10, Jo)) : Ne("", !0)
          ], 8, Ko))), 128))
        ]),
        l.value.mode ? (M(), $("div", Zo, [
          s("div", el, [
            s("div", tl, [
              s("h5", nl, te(D(le)("Your progress")), 1)
            ]),
            s("div", sl, [
              l.value.wizard.mode === "forecast" ? (M(), $("div", {
                key: 0,
                innerHTML: D(Wo)
              }, null, 8, rl)) : (M(), $("div", {
                key: 1,
                innerHTML: D(zo)
              }, null, 8, al))
            ])
          ])
        ])) : Ne("", !0)
      ])) : Ne("", !0)
    ]));
  }
}, ol = {
  key: 0,
  class: "row mb-3"
}, ll = {
  class: "col-12",
  style: { "max-width": "900px" },
  role: "tablist"
}, il = { class: "card" }, cl = {
  class: "panel-collapse",
  role: "tabpanel"
}, ul = { class: "card-body" }, dl = { class: "row mb-3" }, fl = {
  class: "col-sm-3 form-label text-end",
  for: "wizarditem"
}, ml = { class: "col-sm-9" }, pl = ["placeholder"], hl = { class: "row mb-3" }, bl = {
  class: "col-sm-3 col-form-label text-end",
  for: "wizardlocation"
}, gl = { class: "col-sm-9" }, _l = ["placeholder"], yl = { class: "row mb-3" }, vl = {
  class: "col-sm-3 col-form-label text-end",
  for: "wizardcustomer"
}, wl = { class: "col-sm-9" }, El = ["placeholder"], xl = { class: "row mb-3" }, Cl = {
  class: "col-sm-3 col-form-label text-end",
  style: { "white-space": "nowrap" },
  for: "wizardhistory"
}, kl = { class: "col-sm-9" }, Ll = ["placeholder"], Sl = { class: "row mt-3 justify-content-center" }, Tl = { class: "col-auto" }, Il = ["disabled"], Ol = {
  key: 0,
  class: "fa fa-spinner fa-spin me-1"
}, Nl = {
  key: 1,
  class: "row"
}, Pl = {
  class: "col-12",
  style: { "max-width": "900px" },
  role: "tablist"
}, Rl = {
  class: "card",
  id: "wizard-2"
}, Al = {
  class: "card-header wizard-2-of-2",
  role: "tab"
}, Dl = { class: "card-title" }, Fl = { style: { width: "100%" } }, Ml = { style: { width: "50%" } }, $l = ["href"], Ul = {
  class: "panel-collapse",
  role: "tabpanel"
}, Vl = { class: "card-body" }, Wl = { class: "row justify-content-evenly" }, zl = {
  class: "col-auto mb-3",
  style: { "max-width": "130px" }
}, Yl = ["href"], ql = {
  class: "col-auto mb-3",
  style: { "max-width": "130px" }
}, Hl = ["href"], jl = ["innerHTML"], Xl = { class: "disc" }, Kl = ["href"], Gl = { class: "disc" }, Bl = ["href"], Jl = {
  __name: "QuickStartForecastView",
  setup(e) {
    const t = ft(), n = t.prefix || "", r = ce(!1), o = ce(null), l = ce(""), a = es({ item: "", location: "", customer: "", history: "" });
    async function c() {
      const g = await Zt("/wizard/quickstart/forecast/", {}, t);
      l.value = g.buckets || "", o.value = g.post || null;
    }
    async function d() {
      var g;
      r.value = !0;
      try {
        const m = new URLSearchParams(a), w = await fetch(n + "/wizard/quickstart/forecast/", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
            "X-CSRFToken": window.csrftoken || ((g = document.querySelector("[name=csrfmiddlewaretoken]")) == null ? void 0 : g.value) || ""
          },
          body: m.toString()
        });
        if (w.redirected) {
          window.location.href = w.url;
          return;
        }
        const x = await w.text();
        try {
          const O = JSON.parse(x);
          o.value = O.post || O;
        } catch {
          await c(), o.value || window.location.reload();
        }
      } finally {
        r.value = !1;
      }
    }
    function f() {
      o.value = null, a.item = "", a.location = "", a.customer = "", a.history = "";
    }
    return dt(c), (g, m) => (M(), $(we, null, [
      m[17] || (m[17] = s("div", { class: "row" }, [
        s("div", {
          class: "col-12 mb-3",
          style: { "max-width": "900px" },
          role: "tablist"
        }, [
          s("div", { class: "card" }, [
            s("div", { class: "card-body" }, [
              s("div", { class: "pull-right" }, [
                s("img", {
                  src: "/static/img/forecast-editor-thumbnail.png",
                  style: { width: "150px" },
                  alt: "Forecast Editor"
                })
              ]),
              s("p", null, [
                R(" The forecasting module analyzes the sales history (the "),
                s("span", { style: { color: "rgb(139, 186, 0)" } }, "green line"),
                R(" in the graph) and computes the estimated sales for the future periods (the "),
                s("span", { style: { color: "rgb(255, 0, 0)" } }, "red line"),
                R(" in the graph). ")
              ]),
              s("p", null, " You can review the forecast results, collaborate with your team members, adjust the forecast manually and upload your own forecast values. "),
              s("p", null, " Let's start simple by giving us the sales history for a single item + location + customer combination. ")
            ])
          ])
        ])
      ], -1)),
      o.value ? (M(), $("div", Nl, [
        s("div", Pl, [
          s("div", Rl, [
            s("div", Al, [
              s("h5", Dl, [
                s("table", Fl, [
                  s("tr", null, [
                    s("td", Ml, [
                      s("a", {
                        class: "text-decoration-underline",
                        href: D(n) + "/wizard/quickstart/forecast/",
                        onClick: fe(f, ["prevent"])
                      }, "Step 1: Enter sales history", 8, $l)
                    ]),
                    m[10] || (m[10] = s("td", { style: { width: "50%" } }, "Step 2: Results", -1))
                  ])
                ])
              ])
            ]),
            s("div", Ul, [
              s("div", Vl, [
                s("div", null, [
                  s("p", null, " Here are the forecasts for " + te(o.value.item) + " - " + te(o.value.location) + " - " + te(o.value.customer) + ": ", 1)
                ]),
                s("div", Wl, [
                  s("div", zl, [
                    s("p", null, [
                      s("a", {
                        target: "_blank",
                        rel: "noopener",
                        href: D(n) + "/forecast/editor/" + encodeURIComponent(o.value.item) + "/"
                      }, [...m[11] || (m[11] = [
                        s("img", {
                          src: "/static/wizard/img/forecast_editor_thumbnail.png",
                          style: { width: "100%" },
                          alt: "Forecast Editor"
                        }, null, -1),
                        s("br", null, null, -1),
                        s("b", null, "Forecast Editor", -1)
                      ])], 8, Yl)
                    ])
                  ]),
                  s("div", ql, [
                    s("p", null, [
                      s("a", {
                        target: "_blank",
                        rel: "noopener",
                        href: D(n) + "/forecast/?noautofilter&item=" + encodeURIComponent(o.value.item) + "&location=" + encodeURIComponent(o.value.location) + "&customer=" + encodeURIComponent(o.value.customer)
                      }, [...m[12] || (m[12] = [
                        s("img", {
                          src: "/static/wizard/img/forecast_report_thumbnail.png",
                          style: { width: "100%" },
                          alt: "Forecast report"
                        }, null, -1),
                        s("br", null, null, -1),
                        s("b", null, "Forecast Report", -1)
                      ])], 8, Hl)
                    ])
                  ])
                ]),
                s("div", null, [
                  m[13] || (m[13] = s("p", null, "Check out what we did with your input data:", -1)),
                  s("ul", null, [
                    (M(!0), $(we, null, Ue(o.value.messages || [], (w, x) => (M(), $("li", {
                      key: x,
                      class: "disc"
                    }, [
                      s("p", { innerHTML: w }, null, 8, jl)
                    ]))), 128))
                  ])
                ]),
                s("div", null, [
                  m[16] || (m[16] = s("p", null, "Next actions:", -1)),
                  s("ul", null, [
                    s("li", Xl, [
                      s("p", null, [
                        s("a", {
                          class: "text-decoration-underline",
                          href: D(n) + "/wizard/quickstart/forecast/",
                          onClick: fe(f, ["prevent"])
                        }, "Repeat these steps", 8, Kl),
                        m[14] || (m[14] = R(" for another item + location + customer. ", -1))
                      ])
                    ]),
                    s("li", Gl, [
                      s("p", null, [
                        s("a", {
                          class: "text-decoration-underline",
                          href: D(n) + "/wizard/load/forecast/",
                          target: "_blank",
                          rel: "noopener"
                        }, "Learn how to load Excel spreadsheets", 8, Bl),
                        m[15] || (m[15] = R(" to repeat this calculation for many items, locations and customers. ", -1))
                      ])
                    ])
                  ])
                ])
              ])
            ])
          ])
        ])
      ])) : (M(), $("div", ol, [
        s("div", ll, [
          s("div", il, [
            m[9] || (m[9] = s("div", {
              class: "card-header wizard-1-of-2",
              role: "tab"
            }, [
              s("table", { style: { width: "100%" } }, [
                s("tr", null, [
                  s("td", { style: { width: "50%" } }, "Step 1: Enter sales history"),
                  s("td", { style: { width: "50%" } }, "Step 2: Results")
                ])
              ])
            ], -1)),
            s("div", cl, [
              s("div", ul, [
                m[8] || (m[8] = s("h2", { style: { "margin-top": "0", "margin-bottom": "10px" } }, " Enter the sales history of a item + location + customer combination ", -1)),
                s("form", {
                  onSubmit: fe(d, ["prevent"])
                }, [
                  s("div", dl, [
                    s("label", fl, [
                      R(te(D(_e)(D(le)("item"))) + " ", 1),
                      m[4] || (m[4] = s("i", { class: "fa fa-question-circle" }, null, -1))
                    ]),
                    s("div", ml, [
                      se(s("input", {
                        type: "text",
                        class: "form-control",
                        id: "wizarditem",
                        "onUpdate:modelValue": m[0] || (m[0] = (w) => a.item = w),
                        required: "",
                        maxlength: "300",
                        placeholder: D(_e)(D(le)("item name"))
                      }, null, 8, pl), [
                        [ae, a.item]
                      ])
                    ])
                  ]),
                  s("div", hl, [
                    s("label", bl, [
                      R(te(D(_e)(D(le)("location"))) + " ", 1),
                      m[5] || (m[5] = s("i", { class: "fa fa-question-circle" }, null, -1))
                    ]),
                    s("div", gl, [
                      se(s("input", {
                        type: "text",
                        class: "form-control",
                        id: "wizardlocation",
                        "onUpdate:modelValue": m[1] || (m[1] = (w) => a.location = w),
                        required: "",
                        maxlength: "300",
                        placeholder: D(_e)(D(le)("location name"))
                      }, null, 8, _l), [
                        [ae, a.location]
                      ])
                    ])
                  ]),
                  s("div", yl, [
                    s("label", vl, [
                      R(te(D(_e)(D(le)("customer"))) + " ", 1),
                      m[6] || (m[6] = s("i", { class: "fa fa-question-circle" }, null, -1))
                    ]),
                    s("div", wl, [
                      se(s("input", {
                        type: "text",
                        class: "form-control",
                        id: "wizardcustomer",
                        "onUpdate:modelValue": m[2] || (m[2] = (w) => a.customer = w),
                        required: "",
                        maxlength: "300",
                        placeholder: D(_e)(D(le)("customer name"))
                      }, null, 8, El), [
                        [ae, a.customer]
                      ])
                    ])
                  ]),
                  s("div", xl, [
                    s("label", Cl, [
                      R(te(D(_e)(D(le)("sales history"))) + " (" + te(l.value) + ") ", 1),
                      m[7] || (m[7] = s("i", { class: "fa fa-question-circle" }, null, -1))
                    ]),
                    s("div", kl, [
                      se(s("input", {
                        type: "text",
                        required: "",
                        class: "form-control",
                        id: "wizardhistory",
                        "onUpdate:modelValue": m[3] || (m[3] = (w) => a.history = w),
                        pattern: "[0-9 \\t]*",
                        placeholder: D(_e)(D(le)("a list of integers:eg 10  20  30"))
                      }, null, 8, Ll), [
                        [ae, a.history]
                      ])
                    ])
                  ]),
                  s("div", Sl, [
                    s("div", Tl, [
                      s("button", {
                        id: "submitbutton",
                        type: "submit",
                        class: "btn btn-primary d-block",
                        disabled: r.value
                      }, [
                        r.value ? (M(), $("i", Ol)) : Ne("", !0),
                        R(" " + te(D(_e)(D(le)("generate forecast"))), 1)
                      ], 8, Il)
                    ])
                  ])
                ], 32)
              ])
            ])
          ])
        ])
      ]))
    ], 64));
  }
}, Ql = { class: "container-fluid pt-3" }, Zl = { key: 0 }, ei = { class: "row mb-3" }, ti = {
  class: "col-12",
  style: { "max-width": "900px" },
  role: "tablist",
  "aria-multiselectable": "true"
}, ni = { class: "card" }, si = { class: "card-body" }, ri = ["for"], ai = { class: "col-sm-9" }, oi = ["id", "onUpdate:modelValue", "type", "placeholder", "min"], li = { class: "row" }, ii = {
  class: "col-12",
  style: { "max-width": "900px" },
  role: "tablist",
  "aria-multiselectable": "true"
}, ci = { class: "card" }, ui = {
  class: "card-header wizard-2-of-3",
  role: "tab"
}, di = { style: { width: "100%" } }, fi = { style: { width: "33%" } }, mi = { class: "card-body" }, pi = {
  key: 0,
  id: "supply_path_known"
}, hi = { class: "mx-auto" }, bi = ["disabled"], gi = { key: 1 }, _i = {
  class: "row mt-3 justify-content-evenly",
  id: "supply"
}, yi = { class: "item" }, vi = { class: "location" }, wi = ["id"], Ei = { class: "accordion-item" }, xi = { class: "accordion-header" }, Ci = ["data-bs-target"], ki = ["id", "data-bs-parent"], Li = { class: "accordion-body" }, Si = { class: "row mb-3" }, Ti = { class: "col-sm-9" }, Ii = ["onUpdate:modelValue"], Oi = { class: "row mb-3" }, Ni = { class: "col-sm-9" }, Pi = ["onUpdate:modelValue"], Ri = { class: "accordion-item" }, Ai = { class: "accordion-header" }, Di = ["data-bs-target"], Fi = ["id", "data-bs-parent"], Mi = { class: "accordion-body" }, $i = { class: "row mb-3" }, Ui = { class: "col-sm-9" }, Vi = ["onUpdate:modelValue"], Wi = { class: "row mb-3" }, zi = { class: "col-sm-9" }, Yi = ["onUpdate:modelValue"], qi = { class: "row mb-3" }, Hi = { class: "col-sm-9" }, ji = ["onUpdate:modelValue"], Xi = { class: "row mb-3" }, Ki = { class: "col-sm-9" }, Gi = ["onUpdate:modelValue"], Bi = {
  key: 0,
  class: "col-sm-3 col-form-label text-end"
}, Ji = ["onUpdate:modelValue", "onChange"], Qi = { class: "col-sm-3" }, Zi = ["onUpdate:modelValue"], ec = { class: "ms-auto col-sm-1 text-center" }, tc = ["onClick"], nc = { class: "accordion-item" }, sc = { class: "accordion-header" }, rc = ["data-bs-target"], ac = ["id", "data-bs-parent"], oc = { class: "accordion-body" }, lc = { class: "row mb-3" }, ic = { class: "col-sm-9" }, cc = ["onUpdate:modelValue", "onChange"], uc = { class: "row mb-3" }, dc = { class: "col-sm-9" }, fc = ["onUpdate:modelValue"], mc = { class: "row mt-3 justify-content-evenly" }, pc = { class: "col-auto" }, hc = ["disabled"], bc = {
  key: 0,
  class: "fa fa-spinner fa-spin me-1"
}, gc = {
  key: 1,
  class: "row mb-3"
}, _c = {
  class: "col-12",
  style: { "max-width": "900px" },
  role: "tablist",
  "aria-multiselectable": "true"
}, yc = {
  class: "card",
  id: "wizard-2"
}, vc = {
  class: "card-header wizard-3-of-3",
  role: "tab"
}, wc = { class: "card-title" }, Ec = { style: { width: "100%" } }, xc = { style: { width: "33%" } }, Cc = ["href"], kc = { class: "card-body" }, Lc = { class: "row justify-content-evenly" }, Sc = {
  class: "col-auto mb-3",
  style: { "max-width": "130px" }
}, Tc = ["href"], Ic = {
  class: "col-auto mb-3",
  style: { "max-width": "130px" }
}, Oc = ["href"], Nc = {
  class: "col-auto mb-3",
  style: { "max-width": "130px" }
}, Pc = ["href"], Rc = {
  class: "col-auto mb-3",
  style: { "max-width": "130px" }
}, Ac = ["href"], Dc = ["innerHTML"], Fc = { class: "disc" }, Mc = ["href"], $c = { class: "disc" }, Uc = ["href"], Vc = {
  __name: "QuickStartProductionView",
  setup(e) {
    const t = ft(), n = t.prefix || "", r = ce(1), o = ce(null), l = ce(!1), a = ce(!1), c = ce([]), d = es({
      name: "",
      item: "",
      location: "",
      customer: "",
      quantity: 1,
      due: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
    }), f = [
      { name: "name", label: "Name", placeholder: "unique sales order name" },
      { name: "item", label: "Item", placeholder: "item name" },
      { name: "location", label: "Location", placeholder: "location name" },
      { name: "customer", label: "Customer", placeholder: "customer name" },
      {
        name: "quantity",
        label: "Quantity",
        placeholder: "quantity",
        type: "number",
        min: 1
      },
      { name: "due", label: "Due date", placeholder: "due date", type: "date" }
    ];
    let g = 0;
    function m(b, p) {
      return {
        id: ++g,
        item: b,
        location: p,
        buy: { supplier: "", leadtime: "" },
        make: {
          operation: `make ${b} @ ${p}`,
          duration: "",
          durationper: "",
          resource: "",
          consumed: [{ item: "", quantity: "" }]
        },
        ship: { origin: "", leadtime: "" }
      };
    }
    function w(b) {
      const p = document.cookie.match("(^|;)\\s*" + b + "\\s*=\\s*([^;]+)");
      return p ? decodeURIComponent(p.pop()) : "";
    }
    async function x(b, p) {
      try {
        return await (await fetch(
          `${n}/wizard/supplypath/?item=${encodeURIComponent(b)}&location=${encodeURIComponent(p)}`,
          {
            credentials: "same-origin",
            headers: { "X-Requested-With": "XMLHttpRequest" }
          }
        )).json();
      } catch {
        return [];
      }
    }
    async function O() {
      if (r.value = 2, c.value.length === 0) {
        const b = await x(d.item, d.location);
        Array.isArray(b) && b.length ? a.value = !0 : c.value.push(m(d.item, d.location));
      }
    }
    async function L(b, p) {
      if (p.item && b.location) {
        const y = await x(p.item, b.location);
        Array.isArray(y) && !y.length && !c.value.some(
          (v) => v.item === p.item && v.location === b.location
        ) && c.value.push(m(p.item, b.location));
      }
    }
    async function N(b) {
      if (b.ship.origin && b.item) {
        const p = await x(b.item, b.ship.origin);
        Array.isArray(p) && !p.length && !c.value.some(
          (y) => y.item === b.item && y.location === b.ship.origin
        ) && c.value.push(m(b.item, b.ship.origin));
      }
    }
    async function h() {
      var b, p, y;
      l.value = !0;
      try {
        const v = { ...d };
        if (v.supply = [], !a.value)
          for (const A of c.value) {
            const U = c.value.indexOf(A), H = (b = document.getElementById(`collapse${U}-buy`)) == null ? void 0 : b.classList.contains("show"), z = (p = document.getElementById(`collapse${U}-produce`)) == null ? void 0 : p.classList.contains("show"), oe = (y = document.getElementById(`collapse${U}-ship`)) == null ? void 0 : y.classList.contains("show");
            if (H)
              v.supply.push({
                type: "PO",
                item: A.item,
                location: A.location,
                supplier: A.buy.supplier,
                leadtime: A.buy.leadtime
              });
            else if (z) {
              const de = {
                type: "MO",
                item: A.item,
                location: A.location,
                operation: A.make.operation,
                duration: A.make.duration,
                durationper: A.make.durationper,
                resource: A.make.resource
              };
              A.make.consumed.forEach((ge, Re) => {
                de[`consumeditem-${Re}`] = ge.item, de[`consumedquantity-${Re}`] = ge.quantity;
              }), v.supply.push(de);
            } else if (oe)
              v.supply.push({
                type: "DO",
                item: A.item,
                location: A.location,
                origin: A.ship.origin,
                leadtime: A.ship.leadtime
              });
            else
              throw new Error("Select a supply option for each item");
          }
        const P = await fetch(n + "/wizard/quickstart/production/", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            "Content-Type": "application/json",
            "X-CSRFToken": w("csrftoken")
          },
          body: JSON.stringify(v)
        });
        if (!P.ok) throw new Error(await P.text());
        await C();
      } catch (v) {
        window.alert(v.message || "Error");
      } finally {
        l.value = !1;
      }
    }
    async function C() {
      const b = await Zt("/wizard/quickstart/production/", {}, t);
      o.value = b.post || null;
    }
    function S() {
      o.value = null, r.value = 1, a.value = !1, c.value = [], d.name = "", d.item = "", d.location = "", d.customer = "", d.quantity = 1, d.due = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    }
    return dt(C), (b, p) => (M(), $("div", Ql, [
      p[40] || (p[40] = s("div", { class: "row" }, [
        s("div", {
          class: "col-12 mb-3",
          style: { "max-width": "900px" },
          role: "tablist"
        }, [
          s("div", { class: "card" }, [
            s("div", { class: "card-body" }, [
              s("div", { class: "float-end" }, [
                s("img", {
                  src: "/static/wizard/img/plan_editor_thumbnail.png",
                  style: { width: "150px" },
                  alt: "Plan editor"
                })
              ]),
              s("p", null, " The production planning module plans sales orders and forecast. It generates manufacturing orders, distribution orders and purchase orders for all steps in the bill of material. "),
              s("p", null, " You can review the resource loading, identify bottlenecks causing late deliveries and manually adjust the plan. You can monitor the progress of the manufacturing orders, distribution orders and purchase orders, or export them to your ERP for execution. "),
              s("p", null, " Let's start simple by inputting a single sales order and its bill of material. ")
            ])
          ])
        ])
      ], -1)),
      o.value ? (M(), $("div", gc, [
        s("div", _c, [
          s("div", yc, [
            s("div", vc, [
              s("h5", wc, [
                s("table", Ec, [
                  s("tr", null, [
                    s("td", xc, [
                      s("a", {
                        class: "text-decoration-underline",
                        href: D(n) + "/wizard/quickstart/production/",
                        onClick: fe(S, ["prevent"])
                      }, "Step 1: Create a sales order", 8, Cc)
                    ]),
                    p[30] || (p[30] = s("td", { style: { width: "33%" } }, "Step 2: Define supply path", -1)),
                    p[31] || (p[31] = s("td", { style: { width: "33%" } }, "Step 3: Results", -1))
                  ])
                ])
              ])
            ]),
            s("div", kc, [
              s("p", null, " Here is the production plan for your sales order " + te(o.value.salesorder) + ": ", 1),
              s("div", Lc, [
                s("div", Sc, [
                  s("p", null, [
                    s("a", {
                      target: "_blank",
                      rel: "noopener",
                      href: D(n) + "/demandpegging/" + encodeURIComponent(o.value.salesorder) + "/?noautofilter"
                    }, [...p[32] || (p[32] = [
                      s("img", {
                        src: "/static/wizard/img/delivery_plan_thumbnail.png",
                        style: { width: "100%" },
                        alt: "Sales order delivery plan"
                      }, null, -1),
                      s("br", null, null, -1),
                      s("b", null, "Sales order delivery plan", -1)
                    ])], 8, Tc)
                  ])
                ]),
                s("div", Ic, [
                  s("p", null, [
                    s("a", {
                      target: "_blank",
                      rel: "noopener",
                      href: D(n) + "/supplypath/demand/" + encodeURIComponent(o.value.salesorder) + "/?noautofilter"
                    }, [...p[33] || (p[33] = [
                      s("img", {
                        src: "/static/wizard/img/supply_path_thumbnail.png",
                        style: { width: "100%" },
                        alt: "Sales order supply path"
                      }, null, -1),
                      s("br", null, null, -1),
                      s("b", null, "Sales order supply path", -1)
                    ])], 8, Oc)
                  ])
                ]),
                s("div", Nc, [
                  s("a", {
                    target: "_blank",
                    rel: "noopener",
                    href: D(n) + "/buffer/?noautofilter"
                  }, [...p[34] || (p[34] = [
                    s("img", {
                      src: "/static/wizard/img/inventory_report_thumbnail.png",
                      style: { width: "100%" },
                      alt: "Inventory report"
                    }, null, -1),
                    s("br", null, null, -1),
                    s("b", null, "Inventory report", -1)
                  ])], 8, Pc)
                ]),
                s("div", Rc, [
                  s("p", null, [
                    s("a", {
                      target: "_blank",
                      rel: "noopener",
                      href: D(n) + "/resource/?noautofilter"
                    }, [...p[35] || (p[35] = [
                      s("img", {
                        src: "/static/wizard/img/resource_report_thumbnail.png",
                        style: { width: "100%" },
                        alt: "Resource report"
                      }, null, -1),
                      s("br", null, null, -1),
                      s("b", null, "Resource report", -1)
                    ])], 8, Ac)
                  ])
                ])
              ]),
              s("div", null, [
                p[36] || (p[36] = s("p", null, "Check out what we did with your input data:", -1)),
                s("ul", null, [
                  (M(!0), $(we, null, Ue(o.value.messages || [], (y, v) => (M(), $("li", {
                    key: v,
                    style: { "list-style-type": "square" }
                  }, [
                    s("p", { innerHTML: y }, null, 8, Dc)
                  ]))), 128))
                ])
              ]),
              s("div", null, [
                p[39] || (p[39] = s("p", null, "Next actions:", -1)),
                s("ul", null, [
                  s("li", Fc, [
                    s("p", null, [
                      s("a", {
                        class: "text-decoration-underline",
                        href: D(n) + "/wizard/quickstart/production/",
                        onClick: fe(S, ["prevent"])
                      }, "Repeat these steps", 8, Mc),
                      p[37] || (p[37] = R(" for another sales order. ", -1))
                    ])
                  ]),
                  s("li", $c, [
                    s("p", null, [
                      s("a", {
                        rel: "noopener",
                        class: "text-decoration-underline",
                        href: D(n) + "/wizard/load/production/",
                        target: "_blank"
                      }, "Learn how to load Excel spreadsheets", 8, Uc),
                      p[38] || (p[38] = R(" to repeat this calculation for many sales orders. ", -1))
                    ])
                  ])
                ])
              ])
            ])
          ])
        ])
      ])) : (M(), $("div", Zl, [
        se(s("div", ei, [
          s("div", ti, [
            s("div", ni, [
              p[7] || (p[7] = s("div", {
                class: "card-header wizard-1-of-3",
                role: "tab"
              }, [
                s("table", { style: { width: "100%" } }, [
                  s("tr", null, [
                    s("td", { style: { width: "33%" } }, "Step 1: Create a sales order"),
                    s("td", { style: { width: "33%" } }, "Step 2: Define supply path"),
                    s("td", { style: { width: "33%" } }, "Step 3: Results")
                  ])
                ])
              ], -1)),
              s("div", si, [
                p[6] || (p[6] = s("h2", { style: { "margin-top": "0", "margin-bottom": "10px" } }, " Create a sales order ", -1)),
                s("form", {
                  onSubmit: fe(O, ["prevent"])
                }, [
                  (M(), $(we, null, Ue(f, (y) => s("div", {
                    class: "row mb-3",
                    key: y.name
                  }, [
                    s("label", {
                      class: "col-sm-3 col-form-label text-end",
                      for: "wiz" + y.name
                    }, [
                      R(te(y.label) + " ", 1),
                      p[4] || (p[4] = s("i", { class: "fa fa-question-circle" }, null, -1))
                    ], 8, ri),
                    s("div", ai, [
                      se(s("input", {
                        id: "wiz" + y.name,
                        class: "form-control",
                        "onUpdate:modelValue": (v) => d[y.name] = v,
                        type: y.type || "text",
                        required: !0,
                        placeholder: y.placeholder,
                        min: y.min
                      }, null, 8, oi), [
                        [nr, d[y.name]]
                      ])
                    ])
                  ])), 64)),
                  p[5] || (p[5] = s("div", { class: "row justify-content-center" }, [
                    s("div", { class: "col-auto" }, [
                      s("input", {
                        type: "submit",
                        class: "btn btn-primary mx-auto",
                        value: "Create sales order"
                      })
                    ])
                  ], -1))
                ], 32)
              ])
            ])
          ])
        ], 512), [
          [dn, r.value === 1]
        ]),
        se(s("div", li, [
          s("div", ii, [
            s("div", ci, [
              s("div", ui, [
                s("table", di, [
                  s("tr", null, [
                    s("td", fi, [
                      s("a", {
                        href: "#",
                        class: "text-decoration-underline",
                        onClick: p[0] || (p[0] = fe((y) => r.value = 1, ["prevent"]))
                      }, "Step 1: Create a sales order")
                    ]),
                    p[8] || (p[8] = s("td", { style: { width: "33%" } }, "Step 2: Define supply path", -1)),
                    p[9] || (p[9] = s("td", { style: { width: "33%" } }, "Step 3: Results", -1))
                  ])
                ])
              ]),
              s("div", mi, [
                a.value ? (M(), $("div", pi, [
                  p[10] || (p[10] = s("h2", null, " The supply path for this sales order is already defined. ", -1)),
                  p[11] || (p[11] = s("p", null, "You can skip this step and move on to the results.", -1)),
                  s("div", hi, [
                    s("button", {
                      type: "button",
                      class: "btn btn-primary mx-auto",
                      onClick: h,
                      disabled: l.value
                    }, " Go to results ", 8, bi)
                  ])
                ])) : (M(), $("div", gi, [
                  p[28] || (p[28] = s("h2", null, " The supply path defines all activities to deliver this sales order. ", -1)),
                  p[29] || (p[29] = s("p", null, " It can contain multiple levels in the bill of material and bill of distribution. ", -1)),
                  s("div", _i, [
                    (M(!0), $(we, null, Ue(c.value, (y, v) => (M(), $("div", {
                      key: y.id,
                      class: "supply mb-3"
                    }, [
                      s("h2", null, [
                        R(" Question " + te(v + 1) + ': How do you replenish item "', 1),
                        s("span", yi, te(y.item), 1),
                        p[12] || (p[12] = R('" in location "', -1)),
                        s("span", vi, te(y.location), 1),
                        p[13] || (p[13] = R('"? ', -1))
                      ]),
                      s("div", {
                        class: "accordion",
                        id: "accordion" + v
                      }, [
                        s("div", Ei, [
                          s("h2", xi, [
                            s("button", {
                              class: "accordion-button",
                              type: "button",
                              "data-bs-toggle": "collapse",
                              "data-bs-target": "#collapse" + v + "-buy"
                            }, " Choice 1: I buy this item ", 8, Ci)
                          ]),
                          s("div", {
                            id: "collapse" + v + "-buy",
                            class: "accordion-collapse collapse",
                            "data-bs-parent": "#accordion" + v
                          }, [
                            s("div", Li, [
                              p[16] || (p[16] = s("p", null, " Define the supplier and lead time for purchasing this item. ", -1)),
                              s("form", {
                                onSubmit: p[1] || (p[1] = fe(() => {
                                }, ["prevent"]))
                              }, [
                                s("div", Si, [
                                  p[14] || (p[14] = s("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    R("Supplier "),
                                    s("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  s("div", Ti, [
                                    se(s("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (P) => y.buy.supplier = P,
                                      required: "",
                                      placeholder: "supplier name"
                                    }, null, 8, Ii), [
                                      [ae, y.buy.supplier]
                                    ])
                                  ])
                                ]),
                                s("div", Oi, [
                                  p[15] || (p[15] = s("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    R("Lead time "),
                                    s("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  s("div", Ni, [
                                    se(s("input", {
                                      type: "number",
                                      class: "form-control",
                                      "onUpdate:modelValue": (P) => y.buy.leadtime = P,
                                      required: "",
                                      min: "0",
                                      placeholder: "lead time (in days)"
                                    }, null, 8, Pi), [
                                      [ae, y.buy.leadtime]
                                    ])
                                  ])
                                ])
                              ], 32)
                            ])
                          ], 8, ki)
                        ]),
                        s("div", Ri, [
                          s("h2", Ai, [
                            s("button", {
                              class: "accordion-button collapsed",
                              type: "button",
                              "data-bs-toggle": "collapse",
                              "data-bs-target": "#collapse" + v + "-produce"
                            }, " Choice 2: I produce this item ", 8, Di)
                          ]),
                          s("div", {
                            id: "collapse" + v + "-produce",
                            class: "accordion-collapse collapse",
                            "data-bs-parent": "#accordion" + v
                          }, [
                            s("div", Mi, [
                              p[23] || (p[23] = s("p", null, " Define the time, resource and materials to produce this item. ", -1)),
                              s("form", {
                                onSubmit: p[2] || (p[2] = fe(() => {
                                }, ["prevent"]))
                              }, [
                                s("div", $i, [
                                  p[17] || (p[17] = s("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    R("Operation name "),
                                    s("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  s("div", Ui, [
                                    se(s("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (P) => y.make.operation = P,
                                      required: "",
                                      placeholder: "operation name"
                                    }, null, 8, Vi), [
                                      [ae, y.make.operation]
                                    ])
                                  ])
                                ]),
                                s("div", Wi, [
                                  p[18] || (p[18] = s("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    R("Fixed time "),
                                    s("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  s("div", zi, [
                                    se(s("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (P) => y.make.duration = P,
                                      required: "",
                                      placeholder: "operation fixed time, formatted as dd hh:mm:ss"
                                    }, null, 8, Yi), [
                                      [ae, y.make.duration]
                                    ])
                                  ])
                                ]),
                                s("div", qi, [
                                  p[19] || (p[19] = s("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    R("Time per piece "),
                                    s("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  s("div", Hi, [
                                    se(s("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (P) => y.make.durationper = P,
                                      required: "",
                                      placeholder: "operation time per piece, formatted as dd hh:mm:ss"
                                    }, null, 8, ji), [
                                      [ae, y.make.durationper]
                                    ])
                                  ])
                                ]),
                                s("div", Xi, [
                                  p[20] || (p[20] = s("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    R("Resource "),
                                    s("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  s("div", Ki, [
                                    se(s("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (P) => y.make.resource = P,
                                      placeholder: "resource name"
                                    }, null, 8, Gi), [
                                      [ae, y.make.resource]
                                    ])
                                  ])
                                ]),
                                (M(!0), $(we, null, Ue(y.make.consumed, (P, A) => (M(), $("div", {
                                  key: A,
                                  class: "row mb-3"
                                }, [
                                  A === 0 ? (M(), $("label", Bi, [...p[21] || (p[21] = [
                                    R("Consumed items ", -1),
                                    s("i", { class: "fa fa-question-circle" }, null, -1)
                                  ])])) : Ne("", !0),
                                  s("div", {
                                    class: Ut(
                                      A === 0 ? "col-sm-6" : "offset-3 col-sm-6"
                                    )
                                  }, [
                                    se(s("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (U) => P.item = U,
                                      placeholder: "component or subassembly item name",
                                      onChange: (U) => L(y, P)
                                    }, null, 40, Ji), [
                                      [ae, P.item]
                                    ])
                                  ], 2),
                                  s("div", Qi, [
                                    se(s("input", {
                                      type: "number",
                                      class: "form-control",
                                      "onUpdate:modelValue": (U) => P.quantity = U,
                                      min: "0",
                                      placeholder: "consumed quantity"
                                    }, null, 8, Zi), [
                                      [ae, P.quantity]
                                    ])
                                  ])
                                ]))), 128)),
                                s("div", ec, [
                                  s("button", {
                                    class: "btn btn-sm btn-primary",
                                    type: "button",
                                    onClick: (P) => y.make.consumed.push({
                                      item: "",
                                      quantity: ""
                                    })
                                  }, [...p[22] || (p[22] = [
                                    s("i", { class: "fa fa-plus" }, null, -1)
                                  ])], 8, tc)
                                ])
                              ], 32)
                            ])
                          ], 8, Fi)
                        ]),
                        s("div", nc, [
                          s("h2", sc, [
                            s("button", {
                              class: "accordion-button collapsed",
                              type: "button",
                              "data-bs-toggle": "collapse",
                              "data-bs-target": "#collapse" + v + "-ship"
                            }, " Choice 3: I ship this item from another location ", 8, rc)
                          ]),
                          s("div", {
                            id: "collapse" + v + "-ship",
                            class: "accordion-collapse collapse",
                            "data-bs-parent": "#accordion" + v
                          }, [
                            s("div", oc, [
                              p[26] || (p[26] = s("p", null, " Define the origin location that can ship material to this location. ", -1)),
                              s("form", {
                                onSubmit: p[3] || (p[3] = fe(() => {
                                }, ["prevent"]))
                              }, [
                                s("div", lc, [
                                  p[24] || (p[24] = s("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    R("Source location "),
                                    s("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  s("div", ic, [
                                    se(s("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (P) => y.ship.origin = P,
                                      required: "",
                                      placeholder: "source location name",
                                      onChange: (P) => N(y)
                                    }, null, 40, cc), [
                                      [ae, y.ship.origin]
                                    ])
                                  ])
                                ]),
                                s("div", uc, [
                                  p[25] || (p[25] = s("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    R("Transport time "),
                                    s("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  s("div", dc, [
                                    se(s("input", {
                                      type: "number",
                                      class: "form-control",
                                      "onUpdate:modelValue": (P) => y.ship.leadtime = P,
                                      required: "",
                                      min: "0",
                                      placeholder: "transport time (in days)"
                                    }, null, 8, fc), [
                                      [ae, y.ship.leadtime]
                                    ])
                                  ])
                                ])
                              ], 32)
                            ])
                          ], 8, ac)
                        ])
                      ], 8, wi)
                    ]))), 128))
                  ]),
                  s("div", mc, [
                    s("div", pc, [
                      s("button", {
                        type: "button",
                        class: "btn btn-primary w-auto createsupplypath",
                        onClick: h,
                        disabled: l.value
                      }, [
                        l.value ? (M(), $("i", bc)) : Ne("", !0),
                        p[27] || (p[27] = R("Create supply path ", -1))
                      ], 8, hc)
                    ])
                  ])
                ]))
              ])
            ])
          ])
        ], 512), [
          [dn, r.value === 2]
        ])
      ]))
    ]));
  }
}, Wc = { class: "container-fluid pt-3" }, zc = { class: "row mb-3 gy-3" }, Yc = { class: "col-md-4 col-sm-12" }, qc = {
  class: "card h-100",
  id: "explore-4"
}, Hc = { class: "card-body" }, jc = { class: "disc" }, Xc = ["href"], Kc = { class: "disc" }, Gc = ["href"], Bc = { class: "col-md-4 col-sm-12" }, Jc = { class: "card h-100" }, Qc = { class: "card-body" }, Zc = { class: "float-end" }, eu = ["href"], tu = { class: "disc" }, nu = ["href"], su = { class: "disc" }, ru = ["href"], au = { class: "row mb-3 gy-3" }, ou = { class: "col-md-4 col-sm-12" }, lu = { class: "card h-100" }, iu = { class: "card-body" }, cu = { class: "disc" }, uu = ["href"], du = { class: "disc" }, fu = ["href"], mu = { class: "disc" }, pu = ["href"], hu = { class: "col-md-4 col-sm-12" }, bu = { class: "card h-100" }, gu = { class: "card-body" }, _u = { class: "disc" }, yu = ["href"], vu = {
  __name: "FeaturesView",
  setup(e) {
    const n = ft().prefix || "";
    async function r() {
      try {
        await fetch(n + "/api/preferences/", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": o("csrftoken")
          },
          body: JSON.stringify({ "freppledb.wizard": { mode: "dashboard" } })
        });
      } catch {
      }
      window.location.href = n + "/";
    }
    function o(l) {
      const a = document.cookie.match("(^|;)\\s*" + l + "\\s*=\\s*([^;]+)");
      return a ? decodeURIComponent(a.pop()) : "";
    }
    return (l, a) => (M(), $("div", Wc, [
      s("div", { class: "row" }, [
        s("div", { class: "col" }, [
          s("h1", null, [
            a[2] || (a[2] = R(" Explore features ", -1)),
            s("div", {
              id: "toolicons",
              style: { float: "right", "line-height": "1em" }
            }, [
              s("div", {
                class: "btn-group",
                role: "group"
              }, [
                a[1] || (a[1] = s("button", {
                  "data-bs-toggle": "tooltip",
                  "data-bs-placement": "top",
                  class: "btn btn-sm btn-primary active",
                  type: "button",
                  title: "Explore features"
                }, [
                  s("span", { class: "fa fa-eye" })
                ], -1)),
                s("button", {
                  "data-bs-toggle": "tooltip",
                  "data-bs-placement": "top",
                  class: "btn btn-sm btn-primary",
                  type: "button",
                  id: "dashboardmode",
                  value: "dashboard",
                  title: "Dashboard",
                  onClick: r
                }, [...a[0] || (a[0] = [
                  s("span", { class: "fa fa-tachometer" }, null, -1)
                ])])
              ])
            ])
          ])
        ])
      ]),
      s("div", zc, [
        a[18] || (a[18] = s("div", { class: "col-md-4 col-sm-12" }, [
          s("div", { class: "card h-100" }, [
            s("div", {
              class: "card-header",
              role: "tab"
            }, [
              s("span", { class: "fa fa-wrench float-end" }),
              s("h5", { class: "card-title" }, "Overall introduction")
            ]),
            s("div", { class: "card-body" }, [
              s("div", { class: "float-end" }, [
                s("iframe", {
                  width: "150px",
                  src: "https://www.youtube.com/embed/GVr27OmDP7w",
                  frameborder: "0",
                  allow: `
                  accelerometer;
                  clipboard-write;
                  encrypted-media;
                  gyroscope;
                  picture-in-picture;
                `,
                  allowfullscreen: ""
                })
              ]),
              s("p", null, " FrePPLe is an advanced planning and scheduling tool for your supply chain. "),
              s("p", null, " FrePPLe manages your planning process from sales forecasting, inventory planning, purchasing and production planning. All integrated in a single application. "),
              s("p", null, " Frustrated with your Excel spreadsheets? Explore frePPLe to boost your planning process to the next level! ")
            ])
          ])
        ], -1)),
        s("div", Yc, [
          s("div", qc, [
            a[10] || (a[10] = s("div", {
              class: "card-header",
              role: "tab"
            }, [
              s("span", { class: "fa fa-wrench float-end" }),
              s("h5", { class: "card-title" }, "Explore production planning")
            ], -1)),
            s("div", Hc, [
              a[8] || (a[8] = s("div", { class: "float-end" }, [
                s("img", {
                  src: "/static/img/plan-editor-thumbnail.png",
                  style: { width: "100px" },
                  alt: "Plan editor"
                })
              ], -1)),
              a[9] || (a[9] = s("p", null, "Create and manage productions plans", -1)),
              s("ul", null, [
                a[6] || (a[6] = s("li", { class: "disc" }, [
                  s("p", null, [
                    R(" Finite material and capacity plans created by an "),
                    s("a", {
                      class: "text-decoration-underline",
                      target: "_blank",
                      rel: "noopener",
                      href: "https://frepple.com/docs/current/developer-guide/planning-algorithm.html"
                    }, [
                      R("intelligent planning algorithm "),
                      s("i", { class: "fa fa-external-link" })
                    ])
                  ])
                ], -1)),
                s("li", jc, [
                  s("p", null, [
                    a[3] || (a[3] = R(" Review ", -1)),
                    s("a", {
                      class: "text-decoration-underline",
                      href: D(n) + "/resource/"
                    }, "resource loading", 8, Xc)
                  ])
                ]),
                s("li", Kc, [
                  s("p", null, [
                    a[4] || (a[4] = R(" Review ", -1)),
                    s("a", {
                      class: "text-decoration-underline",
                      href: D(n) + "/data/input/manufacturingorder/"
                    }, "manufacturing orders", 8, Gc),
                    a[5] || (a[5] = R(" and track their status ", -1))
                  ])
                ]),
                a[7] || (a[7] = s("li", { class: "disc" }, [
                  s("p", null, [
                    R(" Check out the "),
                    s("a", {
                      class: "text-decoration-underline",
                      target: "_blank",
                      rel: "noopener",
                      href: "https://frepple.com/docs/current/videos/production-planning/index.html"
                    }, [
                      R("you-tube use case videos "),
                      s("i", { class: "fa fa-youtube-play" })
                    ])
                  ])
                ], -1))
              ])
            ])
          ])
        ]),
        s("div", Bc, [
          s("div", Jc, [
            a[17] || (a[17] = s("div", {
              class: "card-header",
              role: "tab"
            }, [
              s("span", { class: "fa fa-commenting float-end" }),
              s("h5", { class: "card-title" }, "Explore collaboration")
            ], -1)),
            s("div", Qc, [
              s("div", Zc, [
                s("a", {
                  href: D(n) + "/inbox/"
                }, [...a[11] || (a[11] = [
                  s("img", {
                    src: "/static/img/collaboration-thumbnail.png",
                    style: { width: "100px" },
                    alt: "Inbox"
                  }, null, -1)
                ])], 8, eu)
              ]),
              a[16] || (a[16] = s("p", null, "Share the plan and track progress", -1)),
              s("ul", null, [
                a[15] || (a[15] = s("li", { class: "disc" }, [
                  s("p", null, [
                    s("button", {
                      class: "btn btn-sm btn-primary",
                      style: { "text-transform": "capitalize", cursor: "default" }
                    }, " Follow "),
                    R(" items, resources, sales orders, purchase orders, suppliers, ... ")
                  ])
                ], -1)),
                s("li", tu, [
                  s("p", null, [
                    a[12] || (a[12] = R(" Get notification emails or ", -1)),
                    s("a", {
                      class: "text-decoration-underline",
                      href: D(n) + "/inbox/"
                    }, "messages in your inbox", 8, nu),
                    a[13] || (a[13] = R(" upon activity ", -1))
                  ])
                ]),
                s("li", su, [
                  s("p", null, [
                    a[14] || (a[14] = R(" Evaluate what-if plans by ", -1)),
                    s("a", {
                      class: "text-decoration-underline",
                      href: D(n) + "/execute/#scenario_copy"
                    }, "copying scenarios", 8, ru)
                  ])
                ])
              ])
            ])
          ])
        ])
      ]),
      s("div", au, [
        s("div", ou, [
          s("div", lu, [
            a[24] || (a[24] = s("div", {
              class: "card-header",
              role: "tab"
            }, [
              s("span", { class: "fa fa-plug float-end" }),
              s("h5", { class: "card-title" }, "Explore integration")
            ], -1)),
            s("div", iu, [
              a[23] || (a[23] = s("p", null, "Integrate frepple with your IT systems", -1)),
              s("ul", null, [
                s("li", cu, [
                  s("p", null, [
                    s("a", {
                      class: "text-decoration-underline",
                      href: D(n) + "/execute/#importfromfolder"
                    }, "Import data files", 8, uu),
                    a[19] || (a[19] = R(" in CSV or Excel format ", -1))
                  ])
                ]),
                s("li", du, [
                  s("p", null, [
                    s("a", {
                      class: "text-decoration-underline",
                      href: D(n) + "/execute/#exporttofolder"
                    }, "Export plan results", 8, fu),
                    a[20] || (a[20] = R(" as CSV and Excel files ", -1))
                  ])
                ]),
                s("li", mu, [
                  s("p", null, [
                    a[21] || (a[21] = R(" Explore the ", -1)),
                    s("a", {
                      class: "text-decoration-underline",
                      href: D(n) + "/api/"
                    }, "REST API", 8, pu)
                  ])
                ]),
                a[22] || (a[22] = s("li", { class: "disc" }, [
                  s("p", null, [
                    R(" Learn about the "),
                    s("a", {
                      rel: "noopener",
                      class: "text-decoration-underline",
                      target: "_blank",
                      href: "https://frepple.com/docs/current/erp-integration/odoo-connector/"
                    }, [
                      R("odoo connector "),
                      s("i", { class: "fa fa-external-link" })
                    ])
                  ])
                ], -1))
              ])
            ])
          ])
        ]),
        s("div", hu, [
          s("div", bu, [
            a[30] || (a[30] = s("div", {
              class: "card-header",
              role: "tab"
            }, [
              s("span", { class: "fa fa-code float-end" }),
              s("h5", { class: "card-title" }, "Explore customization")
            ], -1)),
            s("div", gu, [
              a[29] || (a[29] = s("p", null, "Tailor the application to your needs", -1)),
              s("ul", null, [
                a[27] || (a[27] = sr('<li class="disc"><p> Set your own preferences <button class="btn btn-sm btn-primary" style="cursor:default;"><span class="fa fa-wrench"></span></button> and favorites <button class="btn btn-sm btn-primary" style="cursor:default;"><span class="fa fa-star"></span></button> for each screen </p></li>', 1)),
                s("li", _u, [
                  s("p", null, [
                    a[25] || (a[25] = R(" Add ", -1)),
                    s("a", {
                      class: "text-decoration-underline",
                      href: D(n) + "/data/reportmanager/sqlreport/"
                    }, "custom reports", 8, yu),
                    a[26] || (a[26] = R(" with an SQL query ", -1))
                  ])
                ]),
                a[28] || (a[28] = s("li", { class: "disc" }, [
                  s("p", null, [
                    R(" Learn how to "),
                    s("a", {
                      rel: "noopener",
                      class: "text-decoration-underline",
                      target: "_blank",
                      href: "https://frepple.com/docs/current/developer-guide/creating-an-extension-app.php"
                    }, [
                      R("create extension apps "),
                      s("i", { class: "fa fa-external-link" })
                    ]),
                    R(" in Python ")
                  ])
                ], -1))
              ])
            ])
          ])
        ]),
        a[31] || (a[31] = s("div", { class: "col-md-4 col-sm-12" }, [
          s("div", { class: "card h-100" }, [
            s("div", {
              class: "card-header",
              role: "tab"
            }, [
              s("span", { class: "fa fa-book float-end" }),
              s("h5", { class: "card-title" }, "Documentation")
            ]),
            s("div", { class: "card-body" }, [
              s("p", null, "There is a lot more information out there!"),
              s("ul", null, [
                s("li", { class: "disc" }, [
                  s("p", null, [
                    R(" Complete "),
                    s("a", {
                      class: "text-decoration-underline",
                      href: "https://frepple.com/docs/current",
                      rel: "noopener",
                      target: "_blank"
                    }, [
                      R("documentation "),
                      s("i", { class: "fa fa-external-link" })
                    ])
                  ])
                ]),
                s("li", { class: "disc" }, [
                  s("p", null, [
                    R(" Visit the "),
                    s("a", {
                      class: "text-decoration-underline",
                      href: "https://github.com/frePPLe/frepple/discussions",
                      rel: "noopener",
                      target: "_blank"
                    }, [
                      R("user discussion forum "),
                      s("i", { class: "fa fa-external-link" })
                    ])
                  ])
                ]),
                s("li", { class: "disc" }, [
                  s("p", null, [
                    R(" Follow us on "),
                    s("a", {
                      class: "text-decoration-underline",
                      href: "https://www.linkedin.com/company/frepple/",
                      rel: "noopener",
                      target: "_blank"
                    }, [
                      R("linkedin "),
                      s("i", { class: "fa fa-linkedin-square" })
                    ])
                  ])
                ])
              ])
            ])
          ])
        ], -1))
      ])
    ]));
  }
}, wu = [
  {
    path: "/wizard/load/",
    name: "wizard-load",
    component: Qn,
    meta: { app: "wizard" }
  },
  {
    path: "/wizard/load/:mode/",
    name: "wizard-load-mode",
    component: Qn,
    meta: { app: "wizard" }
  },
  {
    path: "/wizard/quickstart/forecast/",
    name: "wizard-quickstart-forecast",
    component: Jl,
    meta: { app: "wizard" }
  },
  {
    path: "/wizard/quickstart/production/",
    name: "wizard-quickstart-production",
    component: Vc,
    meta: { app: "wizard" }
  },
  {
    path: "/wizard/features/",
    name: "wizard-features",
    component: vu,
    meta: { app: "wizard" }
  }
], Eu = "wizard", xu = 450, Iu = { app: Eu, order: xu, routes: wu };
export {
  Eu as app,
  Iu as default,
  xu as order,
  wu as routes
};
