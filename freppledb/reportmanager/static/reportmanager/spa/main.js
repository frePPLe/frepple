import { effectScope as Gr, computed as Ee, watch as Ve, isRef as Xr, ref as ae, shallowRef as Br, defineComponent as nn, h as dt, getCurrentInstance as Jr, getCurrentScope as Zr, onScopeDispose as er, Fragment as mt, inject as zr, onMounted as tr, createVNode as pt, Text as eo, onBeforeUnmount as to, openBlock as de, createElementBlock as pe, unref as k, createElementVNode as D, toDisplayString as ne, normalizeClass as no, createCommentVNode as De, withDirectives as Ge, vModelText as Pt, vModelCheckbox as ro, vShow as oo, nextTick as so, provide as ao, resolveComponent as io, createBlock as lo, withCtx as qe, createTextVNode as Xe, renderSlot as rt, normalizeProps as ot, guardReactiveProps as st } from "vue";
import { useRoute as co, useRouter as uo } from "vue-router";
import { useSpaStore as nr, TitleRow as fo, capfirst as se, FreppleGrid as mo, apiGet as Dt, apiPost as At, fetchReportPreferences as po, FormatterCreatorKey as bo, GridReportView as go } from "@spa";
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
function Vt(e, t = "") {
  const n = t || "";
  return e ? n + (e.startsWith("/") ? e : "/" + e) || "/" : n || "/";
}
const kt = (e) => e && typeof e == "object" && !Array.isArray(e), $t = (e, ...t) => {
  if (!t.length) return e;
  const n = t.shift();
  if (kt(e) && kt(n))
    for (const r in n)
      kt(n[r]) ? (e[r] || Object.assign(e, { [r]: {} }), $t(e[r], n[r])) : Object.assign(e, { [r]: n[r] });
  return $t(e, ...t);
}, _o = $t(
  {},
  { de: {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zugriff verweigert" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "speichern" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "SQL-Abfrage formatieren" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Entfernen" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bearbeiten" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Name" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Beschreibung" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "öffentlich" } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "SQL-Abfrage" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Schema" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Benutzerdefinierten Bericht hinzufügen" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Speichern des Berichts fehlgeschlagen" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Meine Reports" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { es: {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permiso denegado" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "guardar" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "formato de consulta SQL" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Eliminar" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "editar" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nombre" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "descripción" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "público" } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Consulta SQL" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "esquema" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Agregar reporte de cliente" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error al guardar el informe" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mi reporte" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { fr: {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission refusée" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sauvegarder" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "formatter la requête SQL" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Effacer" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "modifier" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nom" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "description" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "public" } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Requête SQL" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "schéma" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ajouter un rapport personnalisé" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "La sauvegarde du rapport a échoué" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mes rapports" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { he: {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "format SQL query" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מחק" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שם" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תיאור" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "public" } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "SQL query" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "schema" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Add custom report" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving the report failed" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "my reports" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { hr: {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "format SQL query" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ukloni" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ime" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "opis" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "public" } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "SQL upit" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "schema" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Add custom report" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving the report failed" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "my reports" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { it: {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permesso negato" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "salva" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "formatta query SQL" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancella" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "modifica" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "descrizione" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pubblico" } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Query SQL" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "schema" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aggiungi report personalizzati" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Salvataggio del report fallito" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "report personali" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { ja: {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "アクセス拒否" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "format SQL query" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "削除" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "編集" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "名前" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "記述" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "公開" } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "SQL query" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "schema" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Add custom report" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving the report failed" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "my reports" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { nl: {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toegang geweigerd" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "formatteer SQL query" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Verwijder" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "naam" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "omschrijving" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "publiek" } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "SQL query" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "schema" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rapport toevoegen" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Opslaan van het rapport mislukte" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mijn rapporten" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { "pt-br": {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permissão negada" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "salvar" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "format SQL query" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apagar" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "editar" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "descrição" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "público" } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Consulta SQL" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "esquema" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Adicionar relatório personalizado" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Falha ao salvar o relatório" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "meus relatórios" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { pt: {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "format SQL query" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apagar" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "descrição" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "público" } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "SQL query" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "esquema" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Adicionar relatório personalizado" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving the report failed" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "my reports" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { ru: {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "сохранить" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "format SQL query" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Удалить" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "изменить" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "наименование" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "описание" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "публ." } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "SQL запрос" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "схема" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Add custom report" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving the report failed" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "мои отчеты" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { uk: {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "У дозволі відмовлено" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "збережіть" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "format SQL query" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Видалити" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "змінити" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "назва" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "опис" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "публ." } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "SQL запит" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "схема" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Add custom report" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving the report failed" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "мої звіти" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { "zh-hans": {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "format SQL query" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "删除" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "名称" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "描述" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "public" } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "SQL query" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "schema" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Add custom report" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving the report failed" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "my reports" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } },
  { "zh-hant": {
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    "format SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "format SQL query" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "刪除" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "名稱" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "描述" } },
    public: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "public" } },
    "owned by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "owned by" } },
    "SQL query": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "SQL query" } },
    schema: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "schema" } },
    "Add custom report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Add custom report" } },
    "Saving the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving the report failed" } },
    "Deleting the report failed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deleting the report failed" } },
    "my reports": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "my reports" } },
    "You can add custom reports by writing a SQL query.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You can add custom reports by writing a SQL query." } },
    "Your custom report will show up in the navigation menu.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your custom report will show up in the navigation menu." } },
    "You didn't find the exact report you need? Do not despair!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You didn't find the exact report you need? Do not despair!" } }
  } }
);
/*!
  * shared v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const bt = typeof window < "u", Ie = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), ho = (e, t, n) => yo({ l: e, k: t, s: n }), yo = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), Z = (e) => typeof e == "number" && isFinite(e), rr = (e) => on(e) === "[object Date]", gt = (e) => on(e) === "[object RegExp]", rn = (e) => G(e) && Object.keys(e).length === 0, z = Object.assign, vo = Object.create, Y = (e = null) => vo(e);
let pn;
const yt = () => pn || (pn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : Y()), Lo = Object.prototype.hasOwnProperty;
function me(e, t) {
  return Lo.call(e, t);
}
function J(e, t) {
  const n = e[t];
  return me(e, t) ? n : void 0;
}
function or(e) {
  return me(Object.prototype, e);
}
const K = Array.isArray, W = (e) => typeof e == "function", I = (e) => typeof e == "string", H = (e) => typeof e == "boolean", F = (e) => e !== null && typeof e == "object", Eo = (e) => F(e) && W(e.then) && W(e.catch), sr = Object.prototype.toString, on = (e) => sr.call(e), G = (e) => on(e) === "[object Object]", ar = (e) => e == null ? "" : K(e) || G(e) && e.toString === sr ? JSON.stringify(e, null, 2) : String(e);
function sn(e, t = "") {
  return e.reduce((n, r, s) => s === 0 ? n + r : n + t + r, "");
}
function So(e, t) {
  typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
function vt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function wo(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const ir = /^javascript:/i, To = /^data:/i, Co = /^(?:href|xlink:href|src|data|action|formaction)$/i, Io = /^use$/i, No = /^(?:href|xlink:href)$/i, lr = /&#(?:x([0-9a-f]+)|(\d+));?/gi, Oo = /&(?:Tab|NewLine);/g, Po = /&colon;?/gi, Do = /[\u0000-\u0020\u007f-\u009f]/g, Ao = /^on\w/i, ko = /^srcdoc$/i, Ro = /^(?:base|animate|set|script|plaintext)$/i, Mo = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, Rt = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, Mt = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, at = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function cr(e, t, n) {
  const r = t || n;
  if (!r)
    return e;
  const s = Number.parseInt(r, t ? 16 : 10);
  return s <= 127 ? String.fromCharCode(s) : e;
}
function ur(e) {
  return e.replace(lr, cr).replace(Oo, "").replace(Po, ":").replace(Do, "");
}
function Fo(e) {
  return ir.test(ur(e));
}
function xo(e) {
  const t = /url\s*\(/gi;
  let n = "", r = 0, s;
  for (; (s = t.exec(e)) !== null; ) {
    const o = s.index, a = t.lastIndex - 1;
    let l = a + 1, u = 1, f = null;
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
    const p = e.slice(a + 1, l).trim(), _ = p.startsWith('"') && p.endsWith('"') || p.startsWith("'") && p.endsWith("'") ? p.slice(1, -1).trim() : p;
    n += e.slice(r, o), n += Fo(_) ? "url(about:blank)" : e.slice(o, l + 1), r = l + 1;
  }
  return n + e.slice(r);
}
function fr(e, t, n = "") {
  if (Co.test(e)) {
    const s = ur(t);
    if (ir.test(s) || To.test(s) && No.test(e) && Io.test(n))
      return "about:blank";
  }
  const r = e.toLowerCase() === "style" ? xo(t) : t;
  return wo(r);
}
function Ae(e) {
  return e.replace(/</g, "&lt;");
}
function Yo(e, t, n, r, s) {
  let o = t;
  if (Ao.test(t) ? (s.eventHandler = !0, o = `&#111;n${t.slice(2)}`) : ko.test(t) && (s.srcdoc = !0, o = `&#115;${t.slice(1)}`), n === void 0)
    return o;
  const a = r || "";
  return `${o}=${a}${fr(t, n, e)}${a}`;
}
const ge = 0, bn = 1, gn = 2, Uo = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, qo = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, Wo = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, Qo = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, Vo = /^(?:foreignobject|desc|title)$/, $o = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, dr = /^(?:mi|mo|mn|ms|mtext)$/, jo = /^(?:text\/html|application\/xhtml\+xml)$/i;
function jt(e) {
  return e.replace(/[A-Z]+/g, (t) => t.toLowerCase());
}
function Ho(e, t) {
  return !!e && e.namespace !== ge && (!e.integration || dr.test(e.name) && (t === "mglyph" || t === "malignmark")) && !(e.name === "annotation-xml" && t === "svg");
}
function Ko(e, t) {
  return qo.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
}
function an(e, t, n) {
  let r = "";
  for (let s = e.length - 1; s >= t; s--) {
    const o = e[s];
    o.namespace === ge && o.name === "form" ? n[o.part] = Ae(n[o.part]) : r += `</${o.name}>`;
  }
  return e.length = t, r;
}
function mr(e, t) {
  let n = e.length;
  for (; n > 0 && e[n - 1].namespace !== ge && !e[n - 1].integration; )
    n--;
  return an(e, n, t);
}
function Go(e, t, n, r, s, o) {
  const a = t.length + 1;
  let l = "";
  const u = e[e.length - 1];
  if (Ho(u, n)) {
    if (!Ko(n, r)) {
      const f = u.namespace === gn && n === "annotation-xml" ? fr("encoding", r.get("encoding") || "").replace(lr, cr) : "";
      if (f.includes("&")) {
        o.encoding = !0;
        return;
      }
      return s || e.push({
        name: n,
        namespace: u.namespace,
        integration: u.namespace === bn ? Vo.test(n) : dr.test(n) || jo.test(f),
        part: a
      }), l;
    }
    l = mr(e, t);
  }
  if (Wo.test(n))
    for (let f = e.length - 1; f >= 0; f--) {
      const p = e[f];
      if (p.namespace === ge ? Qo.test(p.name) : p.integration)
        break;
      if (p.namespace === ge && p.name === "p") {
        l += an(e, f, t);
        break;
      }
    }
  if (!$o.test(n))
    return n === "svg" || n === "math" ? s || e.push({
      name: n,
      namespace: n === "svg" ? bn : gn,
      integration: !1,
      part: a
    }) : Uo.test(n) || e.push({ name: n, namespace: ge, integration: !1, part: a }), l;
}
function Xo(e, t, n) {
  let r = "";
  (n === "p" || n === "br") && (r = mr(e, t));
  let s = e.length - 1;
  for (; s >= 0 && e[s].namespace !== ge && e[s].name !== n; )
    s--;
  if (!(s >= 0 && e[s].namespace !== ge)) for (; s >= 0 && !(e[s].namespace === ge && e[s].name === n); )
    s--;
  return s < 0 ? n === "br" || n === "p" ? r : void 0 : (r += an(e, s + 1, t), e.length = s, r);
}
function pr(e, t, n) {
  Rt.lastIndex = t;
  const r = Rt.exec(e);
  if (!r)
    return;
  const [, s, o] = r;
  let a = r[0];
  const l = /* @__PURE__ */ new Map();
  let u;
  for (Mt.lastIndex = Rt.lastIndex; u = Mt.exec(e); ) {
    const [f, p, _, y, E, O, w, N] = u;
    if (_) {
      const d = Mt.lastIndex;
      return [
        s ? e.slice(t, d) : a + f,
        o,
        d,
        !s && p.endsWith("/"),
        l
      ];
    }
    if (E && !w)
      break;
    if (!s) {
      const d = E ? O : N, h = jt(y);
      l.has(h) || l.set(h, d || ""), a += p + Yo(o, y, d, E, n);
    }
  }
  return [a, o, -1, !1, l];
}
function Bo(e, t, n) {
  for (let r = e.indexOf("</", t); r !== -1; r = e.indexOf("</", r + 2)) {
    const s = pr(e, r, {});
    if (s && s[1].toLowerCase() === n.toLowerCase())
      return s[2] === -1 ? -1 : r;
  }
  return -1;
}
function Jo(e) {
  const t = {}, n = [], r = [];
  let s = 0, o;
  for (; (o = e.indexOf("<", s)) !== -1; ) {
    n.push(e.slice(s, o)), s = o + 1;
    const a = pr(e, o, t);
    if (a) {
      const [l, u, f, p, _] = a;
      if (f === -1) {
        t.unclosed = !0, n.push(Ae(e.slice(o))), s = e.length;
        break;
      }
      if (s = f, l[1] === "/") {
        const y = Xo(r, n, jt(u));
        y === void 0 ? t.closed = !0 : (y && (t.closed = !0), n.push(y + l));
      } else if (Ro.test(u))
        t.element = !0, n.push(Ae(l));
      else {
        let y = "", E = l, O = p;
        if (Mo.test(u)) {
          const N = Bo(e, f, u);
          if (N === -1) {
            t.unclosed = !0, n.push(Ae(l));
            continue;
          }
          y = Ae(e.slice(f, N)), s = N, p && (t.selfClosing = !0, E = l.replace(/\/+>$/, ">"), O = !1);
        }
        const w = Go(r, n, jt(u), _, O, t);
        w === void 0 ? (t.closed = !0, n.push(Ae(l) + y)) : n.push(w, E + y);
      }
      continue;
    }
    if (at.lastIndex = o, at.test(e)) {
      n.push(e.slice(o, at.lastIndex)), s = at.lastIndex;
      continue;
    }
    e.startsWith("<!--", o) && (t.unclosed = !0), n.push("&lt;");
  }
  n.push(e.slice(s));
  for (let a = r.length - 1; a >= 0; a--) {
    const l = r[a];
    t.closed = !0, l.namespace === ge && l.name === "form" ? n[l.part] = Ae(n[l.part]) : n.push(`</${l.name}>`);
  }
  return n.join("");
}
const _n = (e) => !F(e) || K(e);
function ft(e, t) {
  if (_n(e) || _n(t) || t === Object.prototype)
    throw new Error("Invalid value");
  const n = [{ src: e, des: t }];
  for (; n.length; ) {
    const { src: r, des: s } = n.pop();
    Object.keys(r).forEach((o) => {
      if (o === "__proto__")
        return;
      const a = r[o];
      if (K(a)) {
        const l = [];
        l.length = a.length, s[o] = l, n.push({ src: a, des: l });
      } else F(a) ? ((!F(s[o]) || K(s[o])) && (s[o] = Y()), n.push({ src: a, des: s[o] })) : s[o] = a;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function Zo(e, t, n) {
  return { line: e, column: t, offset: n };
}
function Ht(e, t, n) {
  return { start: e, end: t };
}
const x = {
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
}, zo = 17;
function Lt(e, t, n = {}) {
  const { domain: r, messages: s, args: o } = n, a = e, l = new SyntaxError(String(a));
  return l.code = e, t && (l.location = t), l.domain = r, l;
}
function es(e) {
  throw e;
}
const ve = " ", ts = "\r", ie = `
`, ns = "\u2028", rs = "\u2029";
function os(e) {
  const t = e;
  let n = 0, r = 1, s = 1, o = 0;
  const a = (v) => t[v] === ts && t[v + 1] === ie, l = (v) => t[v] === ie, u = (v) => t[v] === rs, f = (v) => t[v] === ns, p = (v) => a(v) || l(v) || u(v) || f(v), _ = () => n, y = () => r, E = () => s, O = () => o, w = (v) => a(v) || u(v) || f(v) ? ie : t[v], N = () => w(n), d = () => w(n + o);
  function h() {
    return o = 0, p(n) && (r++, s = 0), a(n) && n++, n++, s++, t[n];
  }
  function T() {
    return a(n + o) && o++, o++, t[n + o];
  }
  function g() {
    n = 0, r = 1, s = 1, o = 0;
  }
  function P(v = 0) {
    o = v;
  }
  function S() {
    const v = n + o;
    for (; v !== n; )
      h();
    o = 0;
  }
  return {
    index: _,
    line: y,
    column: E,
    peekOffset: O,
    charAt: w,
    currentChar: N,
    currentPeek: d,
    next: h,
    peek: T,
    reset: g,
    resetPeek: P,
    skipToPeek: S
  };
}
const Le = void 0, hn = "	", yn = "'", ss = "tokenizer";
function as(e, t = {}) {
  const n = t.location !== !1, r = os(e), s = () => r.index(), o = () => Zo(r.line(), r.column(), r.index()), a = o(), l = s(), u = {
    currentType: 13,
    offset: l,
    startLoc: a,
    endLoc: a,
    lastType: 13,
    lastOffset: l,
    lastStartLoc: a,
    lastEndLoc: a,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, f = () => u, { onError: p } = t;
  function _(i, c, b, ...C) {
    const V = f();
    if (c.column += b, c.offset += b, p) {
      const re = n ? Ht(V.startLoc, c) : null, Ye = Lt(i, re, {
        domain: ss,
        args: C
      });
      p(Ye);
    }
  }
  function y(i, c, b) {
    i.endLoc = o(), i.currentType = c;
    const C = { type: c };
    return n && (C.loc = Ht(i.startLoc, i.endLoc)), b != null && (C.value = b), C;
  }
  const E = (i) => y(
    i,
    13
    /* TokenTypes.EOF */
  );
  function O(i, c) {
    return i.currentChar() === c ? (i.next(), c) : (_(x.EXPECTED_TOKEN, o(), 0, c), "");
  }
  function w(i) {
    let c = "";
    for (; i.currentPeek() === ve || i.currentPeek() === ie; )
      c += i.currentPeek(), i.peek();
    return c;
  }
  function N(i) {
    const c = w(i);
    return i.skipToPeek(), c;
  }
  function d(i) {
    if (i === Le)
      return !1;
    const c = i.charCodeAt(0);
    return c >= 97 && c <= 122 || // a-z
    c >= 65 && c <= 90 || // A-Z
    c === 95;
  }
  function h(i) {
    if (i === Le)
      return !1;
    const c = i.charCodeAt(0);
    return c >= 48 && c <= 57;
  }
  function T(i, c) {
    const { currentType: b } = c;
    if (b !== 2)
      return !1;
    w(i);
    const C = d(i.currentPeek());
    return i.resetPeek(), C;
  }
  function g(i, c) {
    const { currentType: b } = c;
    if (b !== 2)
      return !1;
    w(i);
    const C = i.currentPeek() === "-" ? i.peek() : i.currentPeek(), V = h(C);
    return i.resetPeek(), V;
  }
  function P(i, c) {
    const { currentType: b } = c;
    if (b !== 2)
      return !1;
    w(i);
    const C = i.currentPeek() === yn;
    return i.resetPeek(), C;
  }
  function S(i, c) {
    const { currentType: b } = c;
    if (b !== 7)
      return !1;
    w(i);
    const C = i.currentPeek() === ".";
    return i.resetPeek(), C;
  }
  function v(i, c) {
    const { currentType: b } = c;
    if (b !== 8)
      return !1;
    w(i);
    const C = d(i.currentPeek());
    return i.resetPeek(), C;
  }
  function R(i, c) {
    const { currentType: b } = c;
    if (!(b === 7 || b === 11))
      return !1;
    w(i);
    const C = i.currentPeek() === ":";
    return i.resetPeek(), C;
  }
  function q(i, c) {
    const { currentType: b } = c;
    if (b !== 9)
      return !1;
    const V = (() => {
      for (; i.currentPeek() === ie; )
        i.peek();
      const re = i.currentPeek();
      return re === "{" ? d(i.peek()) : re === "@" || re === "|" || re === ":" || re === "." || re === ve || !re ? !1 : j(i, !1);
    })();
    return i.resetPeek(), V;
  }
  function X(i) {
    w(i);
    const c = i.currentPeek() === "|";
    return i.resetPeek(), c;
  }
  function j(i, c = !0) {
    let b = !1, C = i.currentPeek();
    for (; C === ve || C === ie; )
      b = !0, i.peek(), C = i.currentPeek();
    let V = !0;
    return C === "{" || C === "@" || !C ? V = b : C === "|" && (V = !b), c && i.resetPeek(), V;
  }
  function U(i, c) {
    const b = i.currentChar();
    return b === Le ? Le : c(b) ? (i.next(), b) : null;
  }
  function le(i) {
    const c = i.charCodeAt(0);
    return c >= 97 && c <= 122 || // a-z
    c >= 65 && c <= 90 || // A-Z
    c >= 48 && c <= 57 || // 0-9
    c === 95 || // _
    c === 36;
  }
  function _e(i) {
    return U(i, le);
  }
  function he(i) {
    const c = i.charCodeAt(0);
    return c >= 97 && c <= 122 || // a-z
    c >= 65 && c <= 90 || // A-Z
    c >= 48 && c <= 57 || // 0-9
    c === 95 || // _
    c === 36 || // $
    c === 45;
  }
  function M(i) {
    return U(i, he);
  }
  function A(i) {
    const c = i.charCodeAt(0);
    return c >= 48 && c <= 57;
  }
  function Q(i) {
    return U(i, A);
  }
  function ye(i) {
    const c = i.charCodeAt(0);
    return c >= 48 && c <= 57 || // 0-9
    c >= 65 && c <= 70 || // A-F
    c >= 97 && c <= 102;
  }
  function ue(i) {
    return U(i, ye);
  }
  function oe(i) {
    let c = "", b = "";
    for (; c = Q(i); )
      b += c;
    return b;
  }
  function Pe(i) {
    let c = "";
    for (; ; ) {
      const b = i.currentChar();
      if (b === "\\") {
        const C = i.peek();
        C === "{" || C === "}" || C === "@" || C === "|" || C === "\\" ? (c += b + C, i.next(), i.next()) : (i.resetPeek(), c += b, i.next());
      } else {
        if (b === "{" || b === "}" || b === "@" || b === "|" || !b)
          break;
        if (b === ve || b === ie)
          if (j(i)) {
            let C = b;
            do
              c += C, i.next(), C = i.currentChar();
            while (C === ve || C === ie);
          } else {
            if (X(i))
              break;
            c += b, i.next();
          }
        else
          c += b, i.next();
      }
    }
    return c;
  }
  function je(i) {
    N(i);
    let c = "", b = "";
    for (; c = M(i); )
      b += c;
    const C = i.currentChar();
    if (C && C !== "}" && C !== Le && C !== ve && C !== ie && C !== "　") {
      const V = tt(i);
      return _(x.INVALID_TOKEN_IN_PLACEHOLDER, o(), 0, b + V), b + V;
    }
    return i.currentChar() === Le && _(x.UNTERMINATED_CLOSING_BRACE, o(), 0), b;
  }
  function Me(i) {
    N(i);
    let c = "";
    return i.currentChar() === "-" ? (i.next(), c += `-${oe(i)}`) : c += oe(i), i.currentChar() === Le && _(x.UNTERMINATED_CLOSING_BRACE, o(), 0), c;
  }
  function wt(i) {
    return i !== yn && i !== ie;
  }
  function Tt(i) {
    N(i), O(i, "'");
    let c = "", b = "";
    for (; c = U(i, wt); )
      c === "\\" ? b += mn(i) : b += c;
    const C = i.currentChar();
    return C === ie || C === Le ? (_(x.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, o(), 0), C === ie && (i.next(), O(i, "'")), b) : (O(i, "'"), b);
  }
  function mn(i) {
    const c = i.currentChar();
    switch (c) {
      case "\\":
      case "'":
        return i.next(), `\\${c}`;
      case "u":
        return et(i, c, 4);
      case "U":
        return et(i, c, 6);
      default:
        return _(x.UNKNOWN_ESCAPE_SEQUENCE, o(), 0, c), "";
    }
  }
  function et(i, c, b) {
    O(i, c);
    let C = "";
    for (let V = 0; V < b; V++) {
      const re = ue(i);
      if (!re) {
        _(x.INVALID_UNICODE_ESCAPE_SEQUENCE, o(), 0, `\\${c}${C}${i.currentChar()}`);
        break;
      }
      C += re;
    }
    return `\\${c}${C}`;
  }
  function Ct(i) {
    return i !== "{" && i !== "}" && i !== ve && i !== ie;
  }
  function tt(i) {
    N(i);
    let c = "", b = "";
    for (; c = U(i, Ct); )
      b += c;
    return b;
  }
  function It(i) {
    let c = "", b = "";
    for (; c = _e(i); )
      b += c;
    return b;
  }
  function Nt(i) {
    return !(i === "{" || i === "@" || i === "|" || i === "(" || i === ")" || i === ve || i === hn || i === ie);
  }
  function nt(i) {
    for (; i.currentChar() === hn; )
      i.next();
    let c = "", b;
    for (; (b = i.currentChar()) && Nt(b); )
      c += b, i.next();
    return c;
  }
  function He(i) {
    N(i);
    const c = O(
      i,
      "|"
      /* TokenChars.Pipe */
    );
    return N(i), c;
  }
  function Ke(i, c) {
    let b = null;
    switch (i.currentChar()) {
      case "{":
        return c.braceNest >= 1 && _(x.NOT_ALLOW_NEST_PLACEHOLDER, o(), 0), i.next(), b = y(
          c,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), N(i), c.braceNest++, b;
      case "}":
        return c.braceNest > 0 && c.currentType === 2 && _(x.EMPTY_PLACEHOLDER, o(), 0), i.next(), b = y(
          c,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), c.braceNest--, c.braceNest > 0 && N(i), c.inLinked && c.braceNest === 0 && (c.inLinked = !1), b;
      case "@":
        return c.braceNest > 0 && _(x.UNTERMINATED_CLOSING_BRACE, o(), 0), b = Fe(i, c) || E(c), c.braceNest = 0, b;
      default: {
        let V = !0, re = !0, Ye = !0;
        if (X(i))
          return c.braceNest > 0 && _(x.UNTERMINATED_CLOSING_BRACE, o(), 0), b = y(c, 1, He(i)), c.braceNest = 0, c.inLinked = !1, b;
        if (c.braceNest > 0 && (c.currentType === 4 || c.currentType === 5 || c.currentType === 6))
          return _(x.UNTERMINATED_CLOSING_BRACE, o(), 0), c.braceNest = 0, xe(i, c);
        if (V = T(i, c))
          return b = y(c, 4, je(i)), N(i), b;
        if (re = g(i, c))
          return b = y(c, 5, Me(i)), N(i), b;
        if (Ye = P(i, c))
          return b = y(c, 6, Tt(i)), N(i), b;
        if (!V && !re && !Ye)
          return b = y(c, 12, tt(i)), _(x.INVALID_TOKEN_IN_PLACEHOLDER, o(), 0, b.value), N(i), b;
        break;
      }
    }
    return b;
  }
  function Fe(i, c) {
    const { currentType: b } = c;
    let C = null;
    const V = i.currentChar();
    switch ((b === 7 || b === 8 || b === 11 || b === 9) && (V === ie || V === ve) && _(x.INVALID_LINKED_FORMAT, o(), 0), V) {
      case "@":
        return i.next(), C = y(
          c,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), c.inLinked = !0, C;
      case ".":
        return N(i), i.next(), y(
          c,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return N(i), i.next(), y(
          c,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return X(i) ? (C = y(c, 1, He(i)), c.braceNest = 0, c.inLinked = !1, C) : S(i, c) || R(i, c) ? (N(i), Fe(i, c)) : v(i, c) ? (N(i), y(c, 11, It(i))) : q(i, c) ? (N(i), V === "{" ? Ke(i, c) || C : y(c, 10, nt(i))) : (b === 7 && _(x.INVALID_LINKED_FORMAT, o(), 0), c.braceNest = 0, c.inLinked = !1, xe(i, c));
    }
  }
  function xe(i, c) {
    let b = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (c.braceNest > 0)
      return Ke(i, c) || E(c);
    if (c.inLinked)
      return Fe(i, c) || E(c);
    switch (i.currentChar()) {
      case "{":
        return Ke(i, c) || E(c);
      case "}":
        return _(x.UNBALANCED_CLOSING_BRACE, o(), 0), i.next(), y(
          c,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Fe(i, c) || E(c);
      default: {
        if (X(i))
          return b = y(c, 1, He(i)), c.braceNest = 0, c.inLinked = !1, b;
        if (j(i))
          return y(c, 0, Pe(i));
        break;
      }
    }
    return b;
  }
  function Ot() {
    const { currentType: i, offset: c, startLoc: b, endLoc: C } = u;
    return u.lastType = i, u.lastOffset = c, u.lastStartLoc = b, u.lastEndLoc = C, u.offset = s(), u.startLoc = o(), r.currentChar() === Le ? y(
      u,
      13
      /* TokenTypes.EOF */
    ) : xe(r, u);
  }
  return {
    nextToken: Ot,
    currentOffset: s,
    currentPosition: o,
    context: f
  };
}
const is = "parser", ls = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, cs = /\\([\\@{}|])/g;
function us(e, t) {
  return t;
}
function fs(e, t, n) {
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
function ds(e = {}) {
  const t = e.location !== !1, { onError: n } = e;
  function r(d, h, T, g, ...P) {
    const S = d.currentPosition();
    if (S.offset += g, S.column += g, n) {
      const v = t ? Ht(T, S) : null, R = Lt(h, v, {
        domain: is,
        args: P
      });
      n(R);
    }
  }
  function s(d, h, T) {
    const g = { type: d };
    return t && (g.start = h, g.end = h, g.loc = { start: T, end: T }), g;
  }
  function o(d, h, T, g) {
    t && (d.end = h, d.loc && (d.loc.end = T));
  }
  function a(d, h) {
    const T = d.context(), g = s(3, T.offset, T.startLoc);
    return g.value = h.replace(cs, us), o(g, d.currentOffset(), d.currentPosition()), g;
  }
  function l(d, h) {
    const T = d.context(), { lastOffset: g, lastStartLoc: P } = T, S = s(5, g, P);
    return S.index = parseInt(h, 10), d.nextToken(), o(S, d.currentOffset(), d.currentPosition()), S;
  }
  function u(d, h) {
    const T = d.context(), { lastOffset: g, lastStartLoc: P } = T, S = s(4, g, P);
    return S.key = h, d.nextToken(), o(S, d.currentOffset(), d.currentPosition()), S;
  }
  function f(d, h) {
    const T = d.context(), { lastOffset: g, lastStartLoc: P } = T, S = s(9, g, P);
    return S.value = h.replace(ls, fs), d.nextToken(), o(S, d.currentOffset(), d.currentPosition()), S;
  }
  function p(d) {
    const h = d.nextToken(), T = d.context(), { lastOffset: g, lastStartLoc: P } = T, S = s(8, g, P);
    return h.type !== 11 ? (r(d, x.UNEXPECTED_EMPTY_LINKED_MODIFIER, T.lastStartLoc, 0), S.value = "", o(S, g, P), {
      nextConsumeToken: h,
      node: S
    }) : (h.value == null && r(d, x.UNEXPECTED_LEXICAL_ANALYSIS, T.lastStartLoc, 0, be(h)), S.value = h.value || "", o(S, d.currentOffset(), d.currentPosition()), {
      node: S
    });
  }
  function _(d, h) {
    const T = d.context(), g = s(7, T.offset, T.startLoc);
    return g.value = h, o(g, d.currentOffset(), d.currentPosition()), g;
  }
  function y(d) {
    const h = d.context(), T = s(6, h.offset, h.startLoc);
    let g = d.nextToken();
    if (g.type === 8) {
      const P = p(d);
      T.modifier = P.node, g = P.nextConsumeToken || d.nextToken();
    }
    switch (g.type !== 9 && r(d, x.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, be(g)), g = d.nextToken(), g.type === 2 && (g = d.nextToken()), g.type) {
      case 10:
        g.value == null && r(d, x.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, be(g)), T.key = _(d, g.value || "");
        break;
      case 4:
        g.value == null && r(d, x.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, be(g)), T.key = u(d, g.value || "");
        break;
      case 5:
        g.value == null && r(d, x.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, be(g)), T.key = l(d, g.value || "");
        break;
      case 6:
        g.value == null && r(d, x.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, be(g)), T.key = f(d, g.value || "");
        break;
      default: {
        r(d, x.UNEXPECTED_EMPTY_LINKED_KEY, h.lastStartLoc, 0);
        const P = d.context(), S = s(7, P.offset, P.startLoc);
        return S.value = "", o(S, P.offset, P.startLoc), T.key = S, o(T, P.offset, P.startLoc), {
          nextConsumeToken: g,
          node: T
        };
      }
    }
    return o(T, d.currentOffset(), d.currentPosition()), {
      node: T
    };
  }
  function E(d) {
    const h = d.context(), T = h.currentType === 1 ? d.currentOffset() : h.offset, g = h.currentType === 1 ? h.endLoc : h.startLoc, P = s(2, T, g);
    P.items = [];
    let S = null;
    do {
      const q = S || d.nextToken();
      switch (S = null, q.type) {
        case 0:
          q.value == null && r(d, x.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, be(q)), P.items.push(a(d, q.value || ""));
          break;
        case 5:
          q.value == null && r(d, x.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, be(q)), P.items.push(l(d, q.value || ""));
          break;
        case 4:
          q.value == null && r(d, x.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, be(q)), P.items.push(u(d, q.value || ""));
          break;
        case 6:
          q.value == null && r(d, x.UNEXPECTED_LEXICAL_ANALYSIS, h.lastStartLoc, 0, be(q)), P.items.push(f(d, q.value || ""));
          break;
        case 7: {
          const X = y(d);
          P.items.push(X.node), S = X.nextConsumeToken || null;
          break;
        }
      }
    } while (h.currentType !== 13 && h.currentType !== 1);
    const v = h.currentType === 1 ? h.lastOffset : d.currentOffset(), R = h.currentType === 1 ? h.lastEndLoc : d.currentPosition();
    return o(P, v, R), P;
  }
  function O(d, h, T, g) {
    const P = d.context();
    let S = g.items.length === 0;
    const v = s(1, h, T);
    v.cases = [], v.cases.push(g);
    do {
      const R = E(d);
      S || (S = R.items.length === 0), v.cases.push(R);
    } while (P.currentType !== 13);
    return S && r(d, x.MUST_HAVE_MESSAGES_IN_PLURAL, T, 0), o(v, d.currentOffset(), d.currentPosition()), v;
  }
  function w(d) {
    const h = d.context(), { offset: T, startLoc: g } = h, P = E(d);
    return h.currentType === 13 ? P : O(d, T, g, P);
  }
  function N(d) {
    const h = as(d, z({}, e)), T = h.context(), g = s(0, T.offset, T.startLoc);
    return t && g.loc && (g.loc.source = d), g.body = w(h), e.onCacheKey && (g.cacheKey = e.onCacheKey(d)), T.currentType !== 13 && r(h, x.UNEXPECTED_LEXICAL_ANALYSIS, T.lastStartLoc, 0, d[T.offset] || ""), o(g, h.currentOffset(), h.currentPosition()), g;
  }
  return { parse: N };
}
function be(e) {
  if (e.type === 13)
    return "EOF";
  const t = (e.value || "").replace(/\r?\n/gu, "\\n");
  return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function ms(e, t = {}) {
  const n = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => n, helper: (o) => (n.helpers.add(o), o) };
}
function vn(e, t) {
  for (let n = 0; n < e.length; n++)
    ln(e[n], t);
}
function ln(e, t) {
  switch (e.type) {
    case 1:
      vn(e.cases, t), t.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      vn(e.items, t);
      break;
    case 6: {
      ln(e.key, t), t.helper(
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
function ps(e, t = {}) {
  const n = ms(e);
  n.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && ln(e.body, n);
  const r = n.context();
  e.helpers = Array.from(r.helpers);
}
function bs(e) {
  const t = e.body;
  return t.type === 2 ? Ln(t) : t.cases.forEach((n) => Ln(n)), e;
}
function Ln(e) {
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
      e.static = sn(t);
      for (let n = 0; n < e.items.length; n++) {
        const r = e.items[n];
        (r.type === 3 || r.type === 9) && delete r.value;
      }
    }
  }
}
function We(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const t = e;
      We(t.body), t.b = t.body, delete t.body;
      break;
    }
    case 1: {
      const t = e, n = t.cases;
      for (let r = 0; r < n.length; r++)
        We(n[r]);
      t.c = n, delete t.cases;
      break;
    }
    case 2: {
      const t = e, n = t.items;
      for (let r = 0; r < n.length; r++)
        We(n[r]);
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
      We(t.key), t.k = t.key, delete t.key, t.modifier && (We(t.modifier), t.m = t.modifier, delete t.modifier);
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
function gs(e, t) {
  const { filename: n, breakLineCode: r, needIndent: s } = t, o = t.location !== !1, a = {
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
  o && e.loc && (a.source = e.loc.source);
  const l = () => a;
  function u(w, N) {
    a.code += w;
  }
  function f(w, N = !0) {
    const d = N ? r : "";
    u(s ? d + "  ".repeat(w) : d);
  }
  function p(w = !0) {
    const N = ++a.indentLevel;
    w && f(N);
  }
  function _(w = !0) {
    const N = --a.indentLevel;
    w && f(N);
  }
  function y() {
    f(a.indentLevel);
  }
  return {
    context: l,
    push: u,
    indent: p,
    deindent: _,
    newline: y,
    helper: (w) => `_${w}`,
    needIndent: () => a.needIndent
  };
}
function _s(e, t) {
  const { helper: n } = e;
  e.push(`${n(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), $e(e, t.key), t.modifier ? (e.push(", "), $e(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function hs(e, t) {
  const { helper: n, needIndent: r } = e;
  e.push(`${n(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(r());
  const s = t.items.length;
  for (let o = 0; o < s && ($e(e, t.items[o]), o !== s - 1); o++)
    e.push(", ");
  e.deindent(r()), e.push("])");
}
function ys(e, t) {
  const { helper: n, needIndent: r } = e;
  if (t.cases.length > 1) {
    e.push(`${n(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(r());
    const s = t.cases.length;
    for (let o = 0; o < s && ($e(e, t.cases[o]), o !== s - 1); o++)
      e.push(", ");
    e.deindent(r()), e.push("])");
  }
}
function vs(e, t) {
  t.body ? $e(e, t.body) : e.push("null");
}
function $e(e, t) {
  const { helper: n } = e;
  switch (t.type) {
    case 0:
      vs(e, t);
      break;
    case 1:
      ys(e, t);
      break;
    case 2:
      hs(e, t);
      break;
    case 6:
      _s(e, t);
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
const Ls = (e, t = {}) => {
  const n = I(t.mode) ? t.mode : "normal", r = I(t.filename) ? t.filename : "message.intl";
  t.sourceMap;
  const s = t.breakLineCode != null ? t.breakLineCode : n === "arrow" ? ";" : `
`, o = t.needIndent ? t.needIndent : n !== "arrow", a = e.helpers || [], l = gs(e, {
    filename: r,
    breakLineCode: s,
    needIndent: o
  });
  l.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), l.indent(o), a.length > 0 && (l.push(`const { ${sn(a.map((p) => `${p}: _${p}`), ", ")} } = ctx`), l.newline()), l.push("return "), $e(l, e), l.deindent(o), l.push("}"), delete e.helpers;
  const { code: u, map: f } = l.context();
  return {
    ast: e,
    code: u,
    map: f ? f.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function Es(e, t = {}) {
  const n = z({}, t), r = !!n.jit, s = !!n.minify, o = n.optimize == null ? !0 : n.optimize, l = ds(n).parse(e);
  return r ? (o && bs(l), s && We(l), { ast: l, code: "" }) : (ps(l, n), Ls(l, n));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function Ss() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (yt().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function Re(e) {
  return F(e) && Et(e) === 0 && (me(e, "b") || me(e, "body"));
}
const br = ["b", "body"];
function gr(e) {
  return Ne(e, br);
}
const _r = ["c", "cases"];
function ws(e) {
  return Ne(e, _r, []);
}
const hr = ["s", "static"];
function yr(e) {
  return Ne(e, hr);
}
const vr = ["i", "items"];
function Ts(e) {
  return Ne(e, vr, []);
}
const Lr = ["t", "type"];
function Et(e) {
  return Ne(e, Lr);
}
const Er = ["v", "value"];
function it(e, t) {
  const n = Ne(e, Er);
  if (n != null)
    return n;
  throw Be(t);
}
const Sr = ["m", "modifier"];
function Cs(e) {
  return Ne(e, Sr);
}
const wr = ["k", "key"];
function Is(e) {
  const t = Ne(e, wr);
  if (t)
    return t;
  throw Be(
    6
    /* NodeTypes.Linked */
  );
}
function Ne(e, t, n) {
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    if (me(e, s) && e[s] != null)
      return e[s];
  }
  return n;
}
const Tr = [
  ...br,
  ..._r,
  ...hr,
  ...vr,
  ...wr,
  ...Sr,
  ...Er,
  ...Lr,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function Be(e) {
  return new Error(`unhandled node type: ${e}`);
}
function Ft(e) {
  return (n) => Ns(n, e);
}
function Ns(e, t) {
  const n = gr(t);
  if (n == null)
    throw Be(
      0
      /* NodeTypes.Resource */
    );
  if (Et(n) === 1) {
    const o = ws(n);
    return e.plural(o.reduce((a, l) => [
      ...a,
      En(e, l)
    ], []));
  } else
    return En(e, n);
}
function En(e, t) {
  const n = yr(t);
  if (n != null)
    return e.type === "text" ? n : e.normalize([n]);
  {
    const r = Ts(t).reduce((s, o) => [...s, Kt(e, o)], []);
    return e.normalize(r);
  }
}
function Kt(e, t) {
  const n = Et(t);
  switch (n) {
    case 3:
      return it(t, n);
    case 9:
      return it(t, n);
    case 4: {
      const r = t;
      if (me(r, "k") && r.k)
        return e.interpolate(e.named(r.k));
      if (me(r, "key") && r.key)
        return e.interpolate(e.named(r.key));
      throw Be(n);
    }
    case 5: {
      const r = t;
      if (me(r, "i") && Z(r.i))
        return e.interpolate(e.list(r.i));
      if (me(r, "index") && Z(r.index))
        return e.interpolate(e.list(r.index));
      throw Be(n);
    }
    case 6: {
      const r = t, s = Cs(r), o = Is(r);
      return e.linked(Kt(e, o), s ? Kt(e, s) : void 0, e.type);
    }
    case 7:
      return it(t, n);
    case 8:
      return it(t, n);
    default:
      throw new Error(`unhandled node on format message part: ${n}`);
  }
}
const Cr = /* @__PURE__ */ Symbol("__staticMessage");
let Sn = Y(), wn = /* @__PURE__ */ new Map(), xt = /* @__PURE__ */ new Map(), Tn = [], lt = 0;
const Os = 1e4, Ps = 256;
function Cn(e, t) {
  const n = gr(t);
  if (n != null && Et(n) !== 1) {
    const r = yr(n);
    I(r) && (e[Cr] = r);
  }
  return e;
}
function Ds(e, t = {}) {
  let n = !1;
  const r = t.onError || es;
  return t.onError = (s) => {
    n = !0, r(s);
  }, { ...Es(e, t), detectError: n };
}
// @__NO_SIDE_EFFECTS__
function As(e, t) {
  if (I(e)) {
    H(t.warnHtmlMessage) && t.warnHtmlMessage;
    const n = t.key === e, s = (n ? xt : wn).get(e);
    if (s)
      return s;
    const { ast: o, detectError: a } = Ds(e, {
      ...t,
      location: !1,
      jit: !0
    }), l = Ft(o);
    if (!a) {
      const u = Cn(l, o);
      if (!n)
        wn.set(e, u);
      else if (e.length <= Ps) {
        const f = Tn[lt];
        f !== void 0 && xt.delete(f), xt.set(e, u), Tn[lt] = e, lt = (lt + 1) % Os;
      }
    }
    return l;
  } else {
    if (!Re(e))
      return (() => e);
    const n = e.cacheKey;
    if (n) {
      const r = Sn[n];
      return r || (Sn[n] = Cn(Ft(e), e));
    } else
      return Ft(e);
  }
}
let Je = null;
function ks(e) {
  Je = e;
}
function Rs(e, t, n) {
  Je && Je.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: t,
    meta: n
  });
}
const Ms = /* @__PURE__ */ Fs("function:translate");
function Fs(e) {
  return (t) => Je && Je.emit(e, t);
}
const Se = {
  INVALID_ARGUMENT: zo,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, xs = 24;
function we(e) {
  return Lt(e, null, void 0);
}
function cn(e, t) {
  return t.locale != null ? Nn(t.locale) : Nn(e.locale);
}
const In = /* @__PURE__ */ new WeakMap();
function Nn(e) {
  if (I(e))
    return e;
  if (W(e)) {
    const t = e.resolvedOnce ? In.get(e) : void 0;
    if (t != null)
      return t;
    if (e.constructor.name === "Function") {
      const n = e();
      if (Eo(n))
        throw we(Se.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return e.resolvedOnce && In.set(e, n), n;
    } else
      throw we(Se.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw we(Se.NOT_SUPPORT_LOCALE_TYPE);
}
function Ys(e, t, n) {
  return [.../* @__PURE__ */ new Set([
    n,
    ...K(t) ? t : F(t) ? Object.keys(t).filter((r) => r !== "default") : I(t) ? [t] : [n]
  ])];
}
function Us(e, t, n) {
  const r = I(n) ? n : _t, s = e;
  let o;
  F(t) ? (s.__localeChainObjectCache || (s.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), o = s.__localeChainObjectCache.get(t), o || (o = /* @__PURE__ */ new Map(), s.__localeChainObjectCache.set(t, o))) : (s.__localeChainCache || (s.__localeChainCache = /* @__PURE__ */ new Map()), o = s.__localeChainCache.get(t), o || (o = /* @__PURE__ */ new Map(), s.__localeChainCache.set(t, o)));
  const a = o.get(r);
  if (a)
    return a;
  const l = [];
  let u = [n];
  for (; K(u); )
    u = On(l, u, t);
  const f = K(t) || !G(t) ? t : t.default ? t.default : null;
  return u = I(f) ? [f] : f, K(u) && On(l, u, !1), o.set(r, l), l;
}
function On(e, t, n) {
  let r = !0;
  for (let s = 0; s < t.length && H(r); s++) {
    const o = t[s];
    I(o) && (r = qs(e, t[s], n));
  }
  return r;
}
function qs(e, t, n) {
  let r;
  const s = t.split("-");
  do {
    const o = s.join("-");
    r = Ws(e, o, n), s.splice(-1, 1);
  } while (s.length && r === !0);
  return r;
}
function Ws(e, t, n) {
  let r = !1;
  if (!e.includes(t) && (r = !0, t)) {
    r = t[t.length - 1] !== "!";
    const s = t.replace(/!/g, "");
    e.push(s), (K(n) || G(n)) && n[s] && (r = n[s]);
  }
  return r;
}
const Pn = /* @__PURE__ */ new Set(Tr), Oe = [];
Oe[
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
Oe[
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
Oe[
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
Oe[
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
Oe[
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
Oe[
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
Oe[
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
const Qs = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function Vs(e) {
  return Qs.test(e);
}
function $s(e) {
  const t = e.charCodeAt(0), n = e.charCodeAt(e.length - 1);
  return t === n && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function js(e) {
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
function Hs(e) {
  const t = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : Vs(t) ? $s(t) : "*" + t;
}
function Ks(e) {
  const t = [];
  let n = -1, r = 0, s = 0, o, a, l, u, f, p, _, y = 0;
  const E = [];
  E[
    0
    /* Actions.APPEND */
  ] = () => {
    a === void 0 ? a = l : a += l;
  }, E[
    1
    /* Actions.PUSH */
  ] = () => {
    a !== void 0 && (t.push(a), a = void 0);
  }, E[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    E[
      0
      /* Actions.APPEND */
    ](), s++;
  }, E[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (s > 0)
      s--, r = 4, E[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (s = 0, a === void 0 || (a = Hs(a), a === !1))
        return !1;
      E[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function O() {
    const w = e[n + 1];
    if (r === 5 && w === "'" || r === 6 && w === '"')
      return n++, l = "\\" + w, E[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; r !== null; ) {
    if (n++, o = e[n], o === "\\" && O())
      continue;
    if (u = js(o), _ = Oe[r], f = _[u] || _.l || 8, f === 8)
      return;
    const w = r;
    if (r = f[0], r === 3 && w !== 3 && (y = n), f[1] !== void 0 && (p = E[f[1]], p)) {
      if (l = o, p() === !1)
        return;
      f[1] === 1 && w === 3 && (t[t.length - 1] = e.slice(y, n));
    }
    if (r === 7)
      return t;
  }
}
const Yt = /* @__PURE__ */ new Map(), Gs = 1e4, Xs = 1e3, Dn = [];
let ct = 0;
function Bs(e, t) {
  return F(e) ? J(e, t) : null;
}
function Js(e, t) {
  if (!F(e))
    return null;
  let n = Yt.get(t);
  if (!n) {
    const u = Ks(t);
    if (u && (n = { keys: u, ast: u.some((f) => Pn.has(f)) }, t.length <= Xs)) {
      const f = Dn[ct];
      f !== void 0 && Yt.delete(f), Yt.set(t, n), Dn[ct] = t, ct = (ct + 1) % Gs;
    }
  }
  if (!n)
    return null;
  const { keys: r, ast: s } = n, o = r.length;
  let a = e, l = 0;
  for (; l < o; ) {
    const u = r[l];
    if (s && Pn.has(u) && Re(a) || !F(a))
      return null;
    const f = J(a, u);
    if (f === void 0 || W(a))
      return null;
    a = f, l++;
  }
  return a;
}
const Zs = "11.4.27", St = -1, _t = "en-US", ht = "", An = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function zs() {
  return {
    upper: (e, t) => t === "text" && I(e) ? e.toUpperCase() : t === "vnode" && F(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, t) => t === "text" && I(e) ? e.toLowerCase() : t === "vnode" && F(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, t) => t === "text" && I(e) ? An(e) : t === "vnode" && F(e) && "__v_isVNode" in e ? An(e.children) : e
  };
}
let Ir;
function ea(e) {
  Ir = e;
}
let Nr;
function ta(e) {
  Nr = e;
}
let Or;
function na(e) {
  Or = e;
}
let Pr = null;
const ra = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  Pr = e;
}, oa = /* @__NO_SIDE_EFFECTS__ */ () => Pr;
let Dr = null;
const kn = (e) => {
  Dr = e;
}, sa = () => Dr;
let Rn = 0;
function aa(e = {}) {
  const t = W(e.onWarn) ? e.onWarn : So, n = I(e.version) ? e.version : Zs, r = I(e.locale) || W(e.locale) ? e.locale : _t, s = W(r) ? _t : r, o = K(e.fallbackLocale) || G(e.fallbackLocale) || I(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : s, a = G(e.messages) ? e.messages : Ut(s), l = G(e.datetimeFormats) ? e.datetimeFormats : Ut(s), u = G(e.numberFormats) ? e.numberFormats : Ut(s), f = z(Y(), e.modifiers, zs()), p = e.pluralRules || Y(), _ = W(e.missing) ? e.missing : null, y = H(e.missingWarn) || gt(e.missingWarn) ? e.missingWarn : !0, E = H(e.fallbackWarn) || gt(e.fallbackWarn) ? e.fallbackWarn : !0, O = !!e.fallbackFormat, w = !!e.unresolving, N = W(e.postTranslation) ? e.postTranslation : null, d = G(e.processor) ? e.processor : null, h = H(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, T = !!e.escapeParameter, g = W(e.messageCompiler) ? e.messageCompiler : Ir, P = W(e.messageResolver) ? e.messageResolver : Nr || Bs, S = W(e.localeFallbacker) ? e.localeFallbacker : Or || Ys, v = F(e.fallbackContext) ? e.fallbackContext : void 0, R = e, q = F(R.__datetimeFormatters) ? R.__datetimeFormatters : /* @__PURE__ */ new Map(), X = F(R.__numberFormatters) ? R.__numberFormatters : /* @__PURE__ */ new Map(), j = F(R.__meta) ? R.__meta : {};
  Rn++;
  const U = {
    version: n,
    cid: Rn,
    locale: r,
    fallbackLocale: o,
    messages: a,
    modifiers: f,
    pluralRules: p,
    missing: _,
    missingWarn: y,
    fallbackWarn: E,
    fallbackFormat: O,
    unresolving: w,
    postTranslation: N,
    processor: d,
    warnHtmlMessage: h,
    escapeParameter: T,
    messageCompiler: g,
    messageResolver: P,
    localeFallbacker: S,
    fallbackContext: v,
    onWarn: t,
    __meta: j
  };
  return U.datetimeFormats = l, U.numberFormats = u, U.__datetimeFormatters = q, U.__numberFormatters = X, __INTLIFY_PROD_DEVTOOLS__ && Rs(U, n, j), U;
}
const Ut = (e) => ({ [e]: Y() });
function Ar(e, t, n, r, s) {
  const { missing: o, onWarn: a } = e;
  if (o !== null) {
    const l = o(e, n, t, s);
    return I(l) ? l : t;
  } else
    return t;
}
function Mn(e, t) {
  var r, s;
  const n = e;
  F(t) ? (r = n.__localeChainObjectCache) == null || r.delete(t) : (s = n.__localeChainCache) == null || s.delete(t);
}
function ut(e, t, n) {
  Mn(e, n), e.fallbackContext && Mn(e.fallbackContext, n), e.localeFallbacker(e, n, t);
}
function ia(e, t) {
  return e === t ? !1 : e.split("-")[0] === t.split("-")[0];
}
function la(e, t) {
  const n = t.indexOf(e);
  if (n === -1)
    return !1;
  for (let r = n + 1; r < t.length; r++)
    if (ia(e, t[r]))
      return !0;
  return !1;
}
function kr(e, t, n, r, s, o, a) {
  const { fallbackLocale: l, localeFallbacker: u, onWarn: f } = e, p = u(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    l,
    n
  );
  for (let _ = 0; _ < p.length; _++) {
    const y = p[_], E = J(J(r, y) || {}, t);
    if (G(E) && I(y))
      return y;
    Ar(e, t, y, s, a);
  }
  return null;
}
function Rr(e, t, n) {
  let r = `${e}__${t}`;
  return G(n) && !rn(n) && (r = `${r}__${JSON.stringify(n)}`), r;
}
function Mr(e, t, n) {
  for (const r in n) {
    const s = `${t}__${r}`;
    for (const o of e.keys())
      (o === s || o.startsWith(`${s}__`)) && e.delete(o);
  }
}
function Fr(e, t, n, r) {
  const [, s, o, a] = e;
  let l = n;
  return I(s) ? t.key = s : G(s) && Object.keys(s).forEach((u) => {
    r.includes(u) ? l[u] = s[u] : t[u] = s[u];
  }), I(o) ? t.locale = o : G(o) && (l = o), G(a) && (l = a), l;
}
function Fn(e, ...t) {
  const { datetimeFormats: n, unresolving: r, onWarn: s } = e, { __datetimeFormatters: o } = e;
  if (!I(t[0]) && !rr(t[0]) && !Z(t[0]))
    return ht;
  const [a, l, u, f] = Gt(...t), p = H(u.missingWarn) ? u.missingWarn : e.missingWarn, _ = H(u.fallbackWarn) ? u.fallbackWarn : e.fallbackWarn, y = !!u.part, E = cn(e, u);
  if (!I(a) || a === "") {
    const h = new Intl.DateTimeFormat(E.replace(/!/g, ""), f);
    return y ? h.formatToParts(l) : h.format(l);
  }
  const O = kr(e, a, E, n, p, _, "datetime format");
  if (!I(O))
    return r ? St : a;
  const w = n[O][a], N = Rr(O, a, f);
  let d = o.get(N);
  return d || (d = new Intl.DateTimeFormat(O, z({}, w, f)), o.set(N, d)), y ? d.formatToParts(l) : d.format(l);
}
const xr = [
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
function Gt(...e) {
  const [t] = e, n = Y(), r = Y();
  let s;
  if (I(t)) {
    const a = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!a)
      throw we(Se.INVALID_ISO_DATE_ARGUMENT);
    const l = a[3] ? a[3].trim().startsWith("T") ? `${a[1].trim()}${a[3].trim()}` : `${a[1].trim()}T${a[3].trim()}` : a[1].trim();
    s = new Date(l);
    try {
      s.toISOString();
    } catch {
      throw we(Se.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (rr(t)) {
    if (isNaN(t.getTime()))
      throw we(Se.INVALID_DATE_ARGUMENT);
    s = t;
  } else if (Z(t))
    s = t;
  else
    throw we(Se.INVALID_ARGUMENT);
  const o = Fr(e, n, r, xr);
  return [n.key || "", s, n, o];
}
function xn(e, t, n) {
  Mr(e.__datetimeFormatters, t, n);
}
function Yn(e, ...t) {
  const { numberFormats: n, unresolving: r, onWarn: s } = e, { __numberFormatters: o } = e;
  if (!Z(t[0]))
    return ht;
  const [a, l, u, f] = Xt(...t), p = H(u.missingWarn) ? u.missingWarn : e.missingWarn, _ = H(u.fallbackWarn) ? u.fallbackWarn : e.fallbackWarn, y = !!u.part, E = cn(e, u);
  if (!I(a) || a === "") {
    const h = new Intl.NumberFormat(E.replace(/!/g, ""), f);
    return y ? h.formatToParts(l) : h.format(l);
  }
  const O = kr(e, a, E, n, p, _, "number format");
  if (!I(O))
    return r ? St : a;
  const w = n[O][a], N = Rr(O, a, f);
  let d = o.get(N);
  return d || (d = new Intl.NumberFormat(O, z({}, w, f)), o.set(N, d)), y ? d.formatToParts(l) : d.format(l);
}
const Yr = [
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
function Xt(...e) {
  const [t] = e, n = Y(), r = Y();
  if (!Z(t))
    throw we(Se.INVALID_ARGUMENT);
  const s = t, o = Fr(e, n, r, Yr);
  return [n.key || "", s, n, o];
}
function Un(e, t, n) {
  Mr(e.__numberFormatters, t, n);
}
const ca = (e) => e, ua = (e) => "", fa = "text", da = (e) => e.length === 0 ? "" : sn(e), ma = ar;
function qt(e, t) {
  return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function pa(e) {
  var n, r;
  const t = Z(e.pluralIndex) ? e.pluralIndex : -1;
  return Z((n = e.named) == null ? void 0 : n.count) ? e.named.count : Z((r = e.named) == null ? void 0 : r.n) ? e.named.n : t;
}
function ba(e) {
  const t = Y();
  for (const n of Object.keys(e)) {
    const r = e[n];
    t[n] = I(r) ? vt(r) : r;
  }
  return t;
}
function ga(e = {}) {
  var T, g, P;
  const t = e.locale, n = pa(e), r = I(t) && e.pluralRules && W(J(e.pluralRules, t)) ? e.pluralRules[t] : qt, s = r === qt ? void 0 : qt, o = (S) => S[r(n, S.length, s)], a = e.list || [], l = (S) => a[S], u = e.named || Y(), f = Z(e.pluralIndex), p = e.escapeNamed ? ba(u) : null, _ = (S) => {
    let v;
    return p && S in p ? v = p[S] : (v = or(S) ? J(u, S) : u[S], p && I(v) && (v = vt(v))), f && !v && (S === "count" || S === "n") ? e.pluralIndex : v;
  };
  function y(S, v) {
    const R = W(e.messages) ? e.messages(S, !!v) : F(e.messages) ? e.messages[S] : !1;
    return R || (e.parent ? e.parent.message(S) : ua);
  }
  const E = (S) => e.modifiers ? J(e.modifiers, S) : ca, O = W((T = e.processor) == null ? void 0 : T.normalize) ? e.processor.normalize : da, w = W((g = e.processor) == null ? void 0 : g.interpolate) ? e.processor.interpolate : ma, N = I((P = e.processor) == null ? void 0 : P.type) ? e.processor.type : fa, h = {
    list: l,
    named: _,
    plural: o,
    linked: (S, ...v) => {
      const [R, q] = v;
      let X = "text", j = "";
      v.length === 1 ? F(R) ? (j = R.modifier || j, X = R.type || X) : I(R) && (j = R || j) : v.length === 2 && (I(R) && (j = R || j), I(q) && (X = q || X));
      const U = y(S, !0)(h), le = U === "" || U === void 0 ? S : U, _e = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        X === "vnode" && K(le) && j ? le[0] : le
      );
      if (!j)
        return _e;
      const he = E(j);
      return W(he) ? he(_e, X) : _e;
    },
    message: y,
    type: N,
    interpolate: w,
    normalize: O,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: z(Y(), a, p || u, f ? { count: _("count"), n: _("n") } : {})
  };
  return h;
}
const qn = () => "", _a = Object.freeze(Y()), Te = (e) => W(e), Ze = (e) => I(e) || Re(e) || Te(e);
function Wn(e, ...t) {
  const { fallbackFormat: n, postTranslation: r, unresolving: s, messageCompiler: o, fallbackLocale: a, messages: l } = e, [u, f] = Jt(...t), p = H(f.missingWarn) ? f.missingWarn : e.missingWarn, _ = H(f.fallbackWarn) ? f.fallbackWarn : e.fallbackWarn, y = H(f.escapeParameter) ? f.escapeParameter : e.escapeParameter, E = !!f.resolvedMessage, O = I(f.default) ? f.default : (H(f.default) ? f.default : n) ? o ? u : () => u : null, w = O != null && (I(O) || W(O)), N = cn(e, f);
  y && ha(f);
  let [d, h, T] = E ? [u, N, J(l, N) || Y()] : Bt(e, u, N, a, _, p), g = d, P = u;
  if (!E && !Ze(g) && w && (g = O, P = g), !E && (!Ze(g) || !I(h)))
    return s ? St : u;
  let S = !1;
  const v = () => {
    S = !0;
  }, R = Te(g) ? g : Ur(e, u, h, g, P, v);
  if (S)
    return g;
  const q = e.processor == null ? R[Cr] : void 0, X = q === void 0 ? ga(Ta(e, h, T, f, y)) : void 0, j = La(e, R, X, q);
  let U = r ? r(j, u) : j;
  if (y && I(U) && (U = Jo(U)), __INTLIFY_PROD_DEVTOOLS__) {
    const le = {
      timestamp: Date.now(),
      key: I(u) ? u : Te(g) ? g.key : "",
      locale: h || (Te(g) ? g.locale : ""),
      format: I(g) ? g : Te(g) ? g.source : "",
      message: U
    };
    le.meta = z({}, e.__meta, /* @__PURE__ */ oa() || {}), Ms(le);
  }
  return U;
}
function ha(e) {
  K(e.list) && (e.list = e.list.map((t) => I(t) ? vt(t) : t));
}
function ya(e) {
  return I(e) ? e : vt(ar(e));
}
function va(e, t) {
  return !t || W(e == null ? void 0 : e.interpolate) ? e : z({}, e, {
    interpolate: ya
  });
}
function Bt(e, t, n, r, s, o) {
  const { messages: a, onWarn: l, messageResolver: u, localeFallbacker: f } = e, p = f(e, r, n);
  let _ = Y(), y, E = null;
  const O = "translate";
  for (let w = 0; w < p.length && (y = p[w], _ = J(a, y) || Y(), (E = u(_, t)) === null && (E = J(_, t)), !Ze(E)); w++)
    if (!la(y, p)) {
      const N = Ar(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        t,
        y,
        o,
        O
      );
      N !== t && (E = N);
    }
  return [E, y, _];
}
function Ur(e, t, n, r, s, o) {
  const { messageCompiler: a, warnHtmlMessage: l } = e;
  if (Te(r)) {
    const f = r;
    return f.locale = f.locale || n, f.key = f.key || t, f;
  }
  if (a == null) {
    const f = (() => r);
    return f.locale = n, f.key = t, f;
  }
  const u = a(r, Sa(e, n, s, r, l, o));
  return u.locale = n, u.key = t, u.source = r, u;
}
function La(e, t, n, r) {
  return n ? t(n) : r;
}
function Ea(e) {
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function Jt(...e) {
  const [t, n, r] = e;
  if (!I(t) && !Z(t) && !Te(t) && !Re(t))
    throw we(Se.INVALID_ARGUMENT);
  const s = Z(t) ? String(t) : (Te(t), t);
  if (n === void 0 && r === void 0)
    return [s, _a];
  const o = Y();
  return Z(n) ? o.plural = n : I(n) ? o.default = n : G(n) && !(rn(n) && Ea(n)) ? o.named = n : K(n) && (o.list = n), Z(r) ? o.plural = r : I(r) ? o.default = r : G(r) && z(o, r), [s, o];
}
function Sa(e, t, n, r, s, o) {
  return {
    locale: t,
    key: n,
    warnHtmlMessage: s,
    onError: (a) => {
      throw o && o(a), a;
    },
    onCacheKey: (a) => ho(t, n, a)
  };
}
function wa(e, t, n, r, s) {
  const { messages: o, messageResolver: a, localeFallbacker: l } = e, u = l(e, r, n);
  for (let f = 0; f < u.length; f++) {
    const p = J(o, u[f]);
    if (p == null)
      continue;
    let _ = p === s ? null : a(p, t);
    if (_ === null && (_ = J(p, t)), Ze(_))
      return _;
  }
  return null;
}
function Ta(e, t, n, r, s) {
  const { modifiers: o, pluralRules: a, messageResolver: l, fallbackLocale: u, fallbackContext: f } = e, p = H(r.fallbackWarn) ? r.fallbackWarn : e.fallbackWarn, _ = H(r.missingWarn) ? r.missingWarn : e.missingWarn, E = {
    locale: t,
    modifiers: o,
    pluralRules: a,
    messages: (w, N) => {
      let d = l(n, w);
      if (d == null && N && f && wa(e, w, t, u, n) != null && (d = Bt(e, w, t, u, p, _)[0]), d == null && (f || N)) {
        const [h, , T] = Bt(
          f || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          w,
          t,
          u,
          p,
          _
        );
        d = h ?? l(T, w);
      }
      if (I(d) || Re(d)) {
        let h = !1;
        const g = Ur(e, w, t, d, w, () => {
          h = !0;
        });
        return h ? qn : g;
      } else return Te(d) ? d : qn;
    }
  }, O = va(e.processor, s);
  return O && (E.processor = O), r.list && (E.list = r.list), r.named && (E.named = r.named, s && (E.escapeNamed = !0)), Z(r.plural) && (E.pluralIndex = r.plural), E;
}
Ss();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const Ca = "11.4.27";
function Ia() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (yt().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const ce = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: xs,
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
function fe(e, ...t) {
  return Lt(e, null, void 0);
}
const Zt = /* @__PURE__ */ Ie("__translateVNode"), zt = /* @__PURE__ */ Ie("__datetimeParts"), en = /* @__PURE__ */ Ie("__numberParts"), Na = Ie("__setPluralRules"), Oa = /* @__PURE__ */ Ie("__injectWithOption"), Qe = /* @__PURE__ */ Ie("__dispose");
let qr = null;
{
  const e = yt().__VUE_INSTANCE_SETTERS__;
  K(e) && e.push((t) => {
    qr = t;
  });
}
function ke(e) {
  return !!or(e);
}
function ze(e) {
  if (!F(e) || Re(e))
    return e;
  for (const t in e)
    if (me(e, t))
      if (!t.includes("."))
        F(e[t]) && ze(e[t]);
      else {
        const n = t.split("."), r = n.length - 1;
        let s = e, o = !1;
        for (let l = 0; l < r; l++) {
          if (n[l] === "__proto__")
            throw new Error(`unsafe key: ${n[l]}`);
          if (n[l] in s || (s[n[l]] = Y()), !F(s[n[l]])) {
            o = !0;
            break;
          }
          if (Re(s[n[l]]) && Tr.includes(n[l + 1])) {
            o = !0;
            break;
          }
          s = s[n[l]];
        }
        o || (s[n[r]] = e[t], delete e[t]);
        const a = s[n[r]];
        F(a) && ze(a);
      }
  return e;
}
function Wr(e, t) {
  const { messages: n, __i18n: r, messageResolver: s, flatJson: o } = t, a = G(n) ? n : K(r) ? Y() : { [e]: Y() };
  if (K(r) && r.forEach((l) => {
    if ("locale" in l && "resource" in l) {
      const { locale: u, resource: f } = l;
      if (u) {
        if (ke(u))
          return;
        a[u] = J(a, u) || Y(), ft(f, a[u]);
      } else
        ft(f, a);
    } else
      I(l) && ft(JSON.parse(l), a);
  }), s == null && o)
    for (const l in a)
      me(a, l) && ze(a[l]);
  return a;
}
function Qr(e) {
  return e.type;
}
function Pa(e, t, n) {
  let r = F(t.messages) ? t.messages : Y();
  "__i18nGlobal" in n && (r = Wr(e.locale.value, {
    messages: r,
    __i18n: n.__i18nGlobal
  }));
  const s = Object.keys(r);
  s.length && s.forEach((o) => {
    e.mergeLocaleMessage(o, r[o]);
  });
  {
    if (F(t.datetimeFormats)) {
      const o = Object.keys(t.datetimeFormats);
      o.length && o.forEach((a) => {
        e.mergeDateTimeFormat(a, t.datetimeFormats[a]);
      });
    }
    if (F(t.numberFormats)) {
      const o = Object.keys(t.numberFormats);
      o.length && o.forEach((a) => {
        e.mergeNumberFormat(a, t.numberFormats[a]);
      });
    }
  }
}
function Qn(e) {
  return pt(eo, null, e, 0);
}
function un() {
  return qr ?? Jr();
}
function Vr(e) {
  return e.scope;
}
function Da(e, t) {
  const n = Vr(e);
  n.active ? n.run(() => er(t)) : t();
}
const Vn = "__INTLIFY_META__", $n = () => [], Aa = () => !1;
let jn = 0;
function Hn(e) {
  return ((t, n, r, s) => e(n, r, un() || void 0, s));
}
const ka = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = un();
  let t = null;
  return e && (t = Qr(e)[Vn]) ? { [Vn]: t } : null;
};
function tn(e = {}) {
  const { __root: t, __injectWithOption: n } = e, r = t === void 0, s = e.flatJson, o = bt ? ae : Br;
  let a = H(e.inheritLocale) ? e.inheritLocale : !0;
  const l = o(
    // prettier-ignore
    t && a ? t.locale.value : I(e.locale) ? e.locale : _t
  ), u = o(
    // prettier-ignore
    t && a ? t.fallbackLocale.value : I(e.fallbackLocale) || K(e.fallbackLocale) || G(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : l.value
  ), f = o(Wr(l.value, e)), p = o(G(e.datetimeFormats) ? e.datetimeFormats : { [l.value]: {} }), _ = o(G(e.numberFormats) ? e.numberFormats : { [l.value]: {} });
  let y = t ? t.missingWarn : H(e.missingWarn) || gt(e.missingWarn) ? e.missingWarn : !0, E = t ? t.fallbackWarn : H(e.fallbackWarn) || gt(e.fallbackWarn) ? e.fallbackWarn : !0, O = t ? t.fallbackRoot : H(e.fallbackRoot) ? e.fallbackRoot : !0, w = !!e.fallbackFormat, N = W(e.missing) ? e.missing : null, d = W(e.missing) ? Hn(e.missing) : null, h = W(e.postTranslation) ? e.postTranslation : null, T = t ? t.warnHtmlMessage : H(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, g = !!e.escapeParameter;
  const P = t ? t.modifiers : G(e.modifiers) ? e.modifiers : {};
  let S = e.pluralRules || t && t.pluralRules, v;
  v = (() => {
    r && kn(null);
    const m = {
      version: Ca,
      locale: l.value,
      fallbackLocale: u.value,
      messages: f.value,
      modifiers: P,
      pluralRules: S,
      missing: d === null ? void 0 : d,
      missingWarn: y,
      fallbackWarn: E,
      fallbackFormat: w,
      unresolving: !0,
      postTranslation: h === null ? void 0 : h,
      warnHtmlMessage: T,
      escapeParameter: g,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    m.datetimeFormats = p.value, m.numberFormats = _.value;
    const L = aa(m);
    return r && kn(L), L;
  })(), ut(v, l.value, u.value);
  function q() {
    return [
      l.value,
      u.value,
      f.value,
      p.value,
      _.value
    ];
  }
  const X = Ee({
    get: () => l.value,
    set: (m) => {
      v.locale = m, l.value = m;
    }
  });
  function j(m) {
    r || (v.fallbackContext = sa());
    try {
      return m();
    } finally {
      r || (v.fallbackContext = void 0);
    }
  }
  function U(m) {
    j(() => ut(v, l.value, m));
  }
  const le = Ee({
    get: () => u.value,
    set: (m) => {
      u.value = m, v.fallbackLocale = u.value, U(u.value);
    }
  }), _e = Ee(() => f.value), he = /* @__PURE__ */ Ee(() => p.value), M = /* @__PURE__ */ Ee(() => _.value);
  function A() {
    return W(h) ? h : null;
  }
  function Q(m) {
    h = m, v.postTranslation = m;
  }
  function ye() {
    return N;
  }
  function ue(m) {
    d = W(m) ? Hn(m) : null, N = W(m) ? m : null, v.missing = d;
  }
  const oe = (m, L, B, ee, Ce, Hr) => {
    q();
    let Ue;
    try {
      __INTLIFY_PROD_DEVTOOLS__, Ue = j(() => m(v));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (B !== "translate exists" && // for not `te` (e.g `t`)
    Z(Ue) && Ue === St || B === "translate exists" && !Ue) {
      const [Kr, Ui, qi] = L();
      return t && O ? ee(t) : Ce(Kr);
    } else {
      if (Hr(Ue))
        return Ue;
      throw fe(ce.UNEXPECTED_RETURN_TYPE);
    }
  };
  function Pe(...m) {
    return oe((L) => Reflect.apply(Wn, null, [L, ...m]), () => Jt(...m), "translate", (L) => Reflect.apply(L.t, L, [...m]), (L) => L, (L) => I(L));
  }
  function je(...m) {
    const [L, B, ee] = m;
    if (ee && !F(ee))
      throw fe(ce.INVALID_ARGUMENT);
    return Pe(L, B, z({ resolvedMessage: !0 }, ee || {}));
  }
  function Me(...m) {
    return oe((L) => Reflect.apply(Fn, null, [L, ...m]), () => Gt(...m), "datetime format", (L) => Reflect.apply(L.d, L, [...m]), () => ht, (L) => I(L) || K(L));
  }
  function wt(...m) {
    return oe((L) => Reflect.apply(Yn, null, [L, ...m]), () => Xt(...m), "number format", (L) => Reflect.apply(L.n, L, [...m]), () => ht, (L) => I(L) || K(L));
  }
  function Tt(m) {
    return m.map((L) => I(L) || Z(L) || H(L) ? Qn(String(L)) : L);
  }
  const et = {
    normalize: Tt,
    interpolate: (m) => m,
    type: "vnode"
  };
  function Ct(...m) {
    return oe((L) => {
      let B;
      const ee = L;
      try {
        ee.processor = et, B = Reflect.apply(Wn, null, [ee, ...m]);
      } finally {
        ee.processor = null;
      }
      return B;
    }, () => Jt(...m), "translate", (L) => L[Zt](...m), (L) => [Qn(L)], (L) => K(L));
  }
  function tt(...m) {
    return oe((L) => Reflect.apply(Yn, null, [L, ...m]), () => Xt(...m), "number format", (L) => L[en](...m), $n, (L) => I(L) || K(L));
  }
  function It(...m) {
    return oe((L) => Reflect.apply(Fn, null, [L, ...m]), () => Gt(...m), "datetime format", (L) => L[zt](...m), $n, (L) => I(L) || K(L));
  }
  function Nt(m) {
    S = m, v.pluralRules = S;
  }
  function nt(m, L) {
    const B = xe(m), ee = v.messageResolver(B, L);
    return ee === null ? J(B, L) : ee;
  }
  function He(m, L) {
    return oe(() => {
      if (!m)
        return !1;
      const B = I(L) ? L : l.value, ee = I(L) ? [B] : v.localeFallbacker(v, u.value, B);
      for (let Ce = 0; Ce < ee.length; Ce++)
        if (Ze(nt(ee[Ce], m)))
          return !0;
      return !1;
    }, () => [m], "translate exists", (B) => Reflect.apply(B.te, B, [m, L]), Aa, (B) => H(B));
  }
  function Ke(m) {
    let L = null;
    const B = v.localeFallbacker(v, u.value, l.value);
    for (let ee = 0; ee < B.length; ee++) {
      const Ce = nt(B[ee], m);
      if (Ce != null) {
        L = Ce;
        break;
      }
    }
    return L;
  }
  function Fe(m) {
    const L = Ke(m);
    return L ?? (t && O ? t.tm(m) || {} : {});
  }
  function xe(m) {
    return J(f.value, m) || {};
  }
  function Ot(m, L) {
    ke(m) || (s && ze(L), f.value[m] = L, v.messages = f.value);
  }
  function i(m, L) {
    ke(m) || (f.value[m] = J(f.value, m) || {}, s && ze(L), ft(L, f.value[m]), v.messages = f.value);
  }
  function c(m) {
    return J(p.value, m) || {};
  }
  function b(m, L) {
    ke(m) || (p.value[m] = L, v.datetimeFormats = p.value, xn(v, m, L));
  }
  function C(m, L) {
    ke(m) || (p.value[m] = z(J(p.value, m) || {}, L), v.datetimeFormats = p.value, xn(v, m, L));
  }
  function V(m) {
    return J(_.value, m) || {};
  }
  function re(m, L) {
    ke(m) || (_.value[m] = L, v.numberFormats = _.value, Un(v, m, L));
  }
  function Ye(m, L) {
    ke(m) || (_.value[m] = z(J(_.value, m) || {}, L), v.numberFormats = _.value, Un(v, m, L));
  }
  jn++, Ve(u, () => U(u.value), { deep: !0, flush: "sync" }), t && bt && (Ve(t.locale, (m) => {
    a && (l.value = m, v.locale = m, ut(v, l.value, u.value));
  }), Ve(t.fallbackLocale, (m) => {
    a && (u.value = m, v.fallbackLocale = u.value, ut(v, l.value, u.value));
  }));
  const te = {
    id: jn,
    locale: X,
    fallbackLocale: le,
    get inheritLocale() {
      return a;
    },
    set inheritLocale(m) {
      a = m, m && t && (X.value = t.locale.value, le.value = t.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(f.value).sort();
    },
    messages: _e,
    get modifiers() {
      return P;
    },
    get pluralRules() {
      return S || {};
    },
    get isGlobal() {
      return r;
    },
    get missingWarn() {
      return y;
    },
    set missingWarn(m) {
      y = m, v.missingWarn = y;
    },
    get fallbackWarn() {
      return E;
    },
    set fallbackWarn(m) {
      E = m, v.fallbackWarn = E;
    },
    get fallbackRoot() {
      return O;
    },
    set fallbackRoot(m) {
      O = m;
    },
    get fallbackFormat() {
      return w;
    },
    set fallbackFormat(m) {
      w = m, v.fallbackFormat = w;
    },
    get warnHtmlMessage() {
      return T;
    },
    set warnHtmlMessage(m) {
      T = m, v.warnHtmlMessage = m;
    },
    get escapeParameter() {
      return g;
    },
    set escapeParameter(m) {
      g = m, v.escapeParameter = m;
    },
    t: Pe,
    getLocaleMessage: xe,
    setLocaleMessage: Ot,
    mergeLocaleMessage: i,
    getPostTranslationHandler: A,
    setPostTranslationHandler: Q,
    getMissingHandler: ye,
    setMissingHandler: ue,
    [Na]: Nt
  };
  return te.datetimeFormats = he, te.numberFormats = M, te.rt = je, te.te = He, te.tm = Fe, te.d = Me, te.n = wt, te.getDateTimeFormat = c, te.setDateTimeFormat = b, te.mergeDateTimeFormat = C, te.getNumberFormat = V, te.setNumberFormat = re, te.mergeNumberFormat = Ye, te[Oa] = n, te[Zt] = Ct, te[zt] = It, te[en] = tt, te;
}
const fn = {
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
function Ra({ slots: e }, t) {
  return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((r, s) => [
    ...r,
    // prettier-ignore
    ...s.type === mt ? s.children : [s]
  ], []) : t.reduce((n, r) => {
    const s = e[r];
    return s && (n[r] = s()), n;
  }, Y());
}
function $r() {
  return mt;
}
const Ma = /* @__PURE__ */ nn({
  /* eslint-disable */
  name: "i18n-t",
  props: z({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (e) => Z(e) || !isNaN(e)
    }
  }, fn),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const { slots: n, attrs: r } = t, s = e.i18n || dn({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const o = () => {
        const u = Object.keys(n).filter((_) => _[0] !== "_"), f = Y();
        e.locale && (f.locale = e.locale), e.plural !== void 0 && (f.plural = I(e.plural) ? +e.plural : e.plural);
        const p = Ra(t, u);
        return s[Zt](e.keypath, p, f);
      }, a = z(Y(), r), l = I(e.tag) || F(e.tag) ? e.tag : $r();
      return F(l) ? dt(l, a, { default: o }) : dt(l, a, o());
    };
  }
}), Kn = Ma;
function Fa(e) {
  return K(e) && !I(e[0]);
}
function jr(e, t, n, r) {
  const { slots: s, attrs: o } = t;
  return () => {
    const a = () => {
      const f = { part: !0 };
      let p = Y();
      e.locale && (f.locale = e.locale), I(e.format) ? f.key = e.format : F(e.format) && (I(e.format.key) && (f.key = e.format.key), p = Object.keys(e.format).reduce((E, O) => n.includes(O) ? z(Y(), E, { [O]: e.format[O] }) : E, Y()));
      const _ = r(e.value, f, p);
      let y = [f.key];
      return K(_) ? y = _.map((E, O) => {
        const w = s[E.type], N = w ? w({ [E.type]: E.value, index: O, parts: _ }) : [E.value];
        return Fa(N) && (N[0].key = `${E.type}-${O}`), N;
      }) : I(_) && (y = [_]), y;
    }, l = z(Y(), o), u = I(e.tag) || F(e.tag) ? e.tag : $r();
    return F(u) ? dt(u, l, { default: a }) : dt(u, l, a());
  };
}
const xa = /* @__PURE__ */ nn({
  /* eslint-disable */
  name: "i18n-n",
  props: z({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, fn),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || dn({
      useScope: e.scope,
      __useComponent: !0
    });
    return jr(e, t, Yr, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[en](...r)
    ));
  }
}), Gn = xa;
function Ya(e, t) {
  const n = e;
  if (e.mode === "composition")
    return n.__getInstance(t) || e.global;
  {
    const r = n.__getInstance(t);
    return r != null ? r.__composer : e.global.__composer;
  }
}
function Ua(e) {
  const t = (a) => {
    const { instance: l, value: u } = a;
    if (!l || !l.$)
      throw fe(ce.UNEXPECTED_ERROR);
    const f = Ya(e, l.$), p = Xn(u);
    return [
      Reflect.apply(f.t, f, [...Bn(p)]),
      f
    ];
  };
  return {
    created: (a, l) => {
      const [u, f] = t(l);
      if (bt) {
        const p = Vr(l.instance.$);
        p.active && (a.__i18nWatcher = p.run(() => Ve(f.locale, () => {
          l.instance && l.instance.$forceUpdate();
        })));
      }
      a.__composer = f, a.textContent = u;
    },
    unmounted: (a) => {
      bt && a.__i18nWatcher && (a.__i18nWatcher(), a.__i18nWatcher = void 0, delete a.__i18nWatcher), a.__composer && (a.__composer = void 0, delete a.__composer);
    },
    beforeUpdate: (a, { value: l }) => {
      if (a.__composer) {
        const u = a.__composer, f = Xn(l);
        a.textContent = Reflect.apply(u.t, u, [
          ...Bn(f)
        ]);
      }
    },
    getSSRProps: (a) => {
      const [l] = t(a);
      return { textContent: l };
    }
  };
}
function Xn(e) {
  if (I(e))
    return { path: e };
  if (G(e)) {
    if (!("path" in e))
      throw fe(ce.REQUIRED_VALUE, "path");
    return e;
  } else
    throw fe(ce.INVALID_VALUE);
}
function Bn(e) {
  const { path: t, locale: n, args: r, choice: s, plural: o } = e, a = {}, l = r || {};
  return I(n) && (a.locale = n), Z(s) && (a.plural = s), Z(o) && (a.plural = o), [t, l, a];
}
function qa(e, t, ...n) {
  const r = G(n[0]) ? n[0] : {};
  (H(r.globalInstall) ? r.globalInstall : !0) && ([Kn.name, "I18nT"].forEach((o) => e.component(o, Kn)), [Gn.name, "I18nN"].forEach((o) => e.component(o, Gn)), [zn.name, "I18nD"].forEach((o) => e.component(o, zn))), e.directive("t", Ua(t));
}
const Wa = /* @__PURE__ */ Ie("global-vue-i18n");
function Qa(e = {}) {
  const t = H(e.globalInjection) ? e.globalInjection : !0, n = /* @__PURE__ */ new Map(), [r, s] = Va(e), o = /* @__PURE__ */ Ie("");
  function a(p) {
    return n.get(p) || null;
  }
  function l(p, _) {
    n.set(p, _);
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
    install(p, ..._) {
      if (p.__VUE_I18N_SYMBOL__ = o, p.provide(p.__VUE_I18N_SYMBOL__, f), G(_[0])) {
        const O = _[0];
        f.__composerExtend = O.__composerExtend, f.__vueI18nExtend = O.__vueI18nExtend;
      }
      let y = null;
      t && (y = Ba(p, f.global)), qa(p, f, ..._);
      const E = p.unmount;
      p.unmount = () => {
        y && y(), f.dispose(), E();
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
    __getInstance: a,
    // @internal
    __setInstance: l,
    // @internal
    __deleteInstance: u
  };
  return f;
}
function dn(e = {}) {
  const t = un();
  if (t == null)
    throw fe(ce.MUST_BE_CALL_SETUP_TOP);
  if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__)
    throw fe(ce.NOT_INSTALLED);
  const n = $a(t), r = Ha(n), s = Qr(t), o = ja(e, s);
  if (o === "global")
    return Pa(r, e, s), r;
  if (o === "parent") {
    let u = Jn(n, t, e.__useComponent);
    return u == null && (u = r), u;
  }
  if (o === "isolated") {
    if (n.mode !== "composition")
      throw fe(ce.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const u = n, f = z({}, e), p = Jn(n, t);
    f.__root = p || r;
    const _ = tn(f);
    return u.__composerExtend && (_[Qe] = u.__composerExtend(_)), Zr() && er(() => {
      const E = _[Qe];
      E && (E(), delete _[Qe]);
    }), _;
  }
  const a = n;
  let l = a.__getInstance(t);
  if (l == null) {
    const u = z({}, e);
    "__i18n" in s && (u.__i18n = s.__i18n), r && (u.__root = r), l = tn(u), a.__composerExtend && (l[Qe] = a.__composerExtend(l)), a.__setInstance(t, l), Ga(a, t, l);
  }
  return l;
}
function Va(e, t) {
  const n = Gr(), r = n.run(() => tn(e));
  if (r == null)
    throw fe(ce.UNEXPECTED_ERROR);
  return [n, r];
}
function $a(e) {
  const t = zr(e.isCE ? Wa : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!t)
    throw fe(e.isCE ? ce.NOT_INSTALLED_WITH_PROVIDE : ce.UNEXPECTED_ERROR);
  return t;
}
function ja(e, t) {
  return rn(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function Ha(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function Jn(e, t, n = !1) {
  let r = null;
  const s = t.root;
  let o = Ka(t, n);
  for (; o != null; ) {
    const a = e;
    if (e.mode === "composition" && (r = a.__getInstance(o)), r != null || s === o)
      break;
    o = o.parent;
  }
  return r;
}
function Ka(e, t = !1) {
  return e == null ? null : t && e.vnode.ctx || e.parent;
}
function Ga(e, t, n) {
  tr(() => {
  }, t), Da(t, () => {
    const r = n;
    e.__deleteInstance(t);
    const s = r[Qe];
    s && (s(), delete r[Qe]);
  });
}
const Xa = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], Zn = ["t", "rt", "d", "n", "tm", "te"];
function Ba(e, t) {
  const n = /* @__PURE__ */ Object.create(null);
  return Xa.forEach((s) => {
    const o = Object.getOwnPropertyDescriptor(t, s);
    if (!o)
      throw fe(ce.UNEXPECTED_ERROR);
    const a = Xr(o.value) ? {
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
    Object.defineProperty(n, s, a);
  }), e.config.globalProperties.$i18n = n, Zn.forEach((s) => {
    const o = Object.getOwnPropertyDescriptor(t, s);
    if (!o || !o.value)
      throw fe(ce.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${s}`, o);
  }), () => {
    delete e.config.globalProperties.$i18n, Zn.forEach((s) => {
      delete e.config.globalProperties[`$${s}`];
    });
  };
}
const Ja = /* @__PURE__ */ nn({
  /* eslint-disable */
  name: "i18n-d",
  props: z({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, fn),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || dn({
      useScope: e.scope,
      __useComponent: !0
    });
    return jr(e, t, xr, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[zt](...r)
    ));
  }
}), zn = Ja;
Ia();
ea(As);
ta(Js);
na(Us);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = yt();
  e.__INTLIFY__ = !0, ks(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const Wt = Qa({
  globalInjection: !0,
  locale: typeof document > "u" ? "en" : document.documentElement.lang || "en",
  fallbackLocale: "en",
  messages: _o,
  missingWarn: !1,
  fallbackWarn: !1
});
function $(e, ...t) {
  if (!e) return "";
  const n = typeof document > "u" ? "" : document.documentElement.lang;
  n && Wt.global.locale.value !== n && (Wt.global.locale.value = n);
  const r = Wt.global.t(e, ...t);
  return r !== e ? r : typeof window < "u" && typeof window.gettext == "function" ? window.gettext(e) : e;
}
const Za = {
  key: 0,
  class: "row"
}, za = { class: "col mt-2" }, ei = { class: "alert alert-danger" }, ti = { class: "row form-group mb-0" }, ni = { class: "col-md-5" }, ri = ["title"], oi = {
  key: 0,
  class: "row"
}, si = { class: "col mt-2" }, ai = { class: "alert alert-danger" }, ii = { id: "editreport" }, li = { class: "row pt-2 pb-2" }, ci = { class: "col-form-label col-md-2 text-end" }, ui = {
  class: "fw-bold",
  for: "id_name"
}, fi = { class: "controls col-md-10" }, di = ["placeholder", "readonly"], mi = { class: "row pt-2 pb-2" }, pi = { class: "col-form-label col-md-2 text-end" }, bi = { for: "id_description" }, gi = { class: "controls col-md-10" }, _i = ["placeholder", "readonly"], hi = { class: "row pt-2 pb-2" }, yi = { class: "form-check-label col-md-2 text-end" }, vi = { for: "id_public" }, Li = { class: "controls col-md-10" }, Ei = ["disabled"], Si = { key: 0 }, wi = { class: "row text-center" }, Ti = { class: "col-md-12" }, Ci = { style: { "table-layout": "fixed", width: "100%" } }, Ii = { style: { "padding-right": "5px" } }, Ni = { class: "text-start" }, Oi = ["readonly"], Pi = { style: { width: "28em", "padding-left": "5px", "padding-right": "10px" } }, Di = ["innerHTML"], Ai = {
  key: 1,
  class: "mt-3"
}, ki = {
  __name: "ReportManagerView",
  setup(e) {
    const t = co(), n = uo(), r = nr(), s = ae(null), o = ae(""), a = ae(""), l = ae(!1), u = ae(""), f = ae(!1), p = ae(!1), _ = ae(""), y = ae(""), E = ae(!1), O = ae(null), w = ae(null), N = ae(null), d = ae(!0), h = Ee(
      () => s.value && s.value.name ? s.value.name : $("Add custom report")
    ), T = Ee(() => {
      if (!l.value || !s.value || !s.value.user) return !1;
      const M = s.value.user.username, A = r.user && r.user.username;
      return !!M && M !== A;
    });
    let g = !1;
    const P = Ee(() => t.params.id || ""), S = Ee(
      () => r.prefix + "/reportmanager/" + P.value + "/"
    );
    function v(M) {
      return new URLSearchParams(M).toString();
    }
    async function R() {
      y.value = "", E.value = !1, p.value = !1, g = !0;
      try {
        const M = P.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(P.value)}` : "/spa/api/reportmanager/", A = await Dt(M, r);
        s.value = A.report, f.value = !!A.can_edit, o.value = A.report && A.report.name || "", a.value = A.report && A.report.description || "", l.value = !!(A.report && A.report.public), u.value = A.report && A.report.sql || "";
      } catch {
        s.value = null, f.value = !1, p.value = !0;
      }
      d.value = !P.value, g = !1, E.value = !1, await Promise.all([q(), X()]);
    }
    async function q() {
      try {
        _.value = await Dt("/reportmanager/schema/", r);
      } catch {
        _.value = "";
      }
    }
    async function X() {
      if (O.value = null, !!P.value)
        try {
          const M = await Dt(
            `/reportmanager/${P.value}/?format=meta`,
            r
          );
          if (M && typeof M == "object") {
            const A = await po(r, M.reportkey);
            O.value = {
              ...M,
              preferences: A,
              favorites: A.favorites || {}
            };
          }
        } catch {
          O.value = null;
        }
    }
    async function j(M) {
      if (!f.value) return;
      const A = M.target.closest(".schema-header");
      if (A) {
        const Q = A.nextElementSibling;
        if (!(Q != null && Q.classList.contains("collapse"))) return;
        M.preventDefault();
        const ye = Q.classList.contains("show");
        window.bootstrap.Collapse.getOrCreateInstance(Q, {
          toggle: !1
        }).toggle();
        const ue = A.querySelector("span.fa");
        ue && (ue.classList.toggle("fa-plus", ye), ue.classList.toggle("fa-minus", !ye));
      } else {
        const Q = M.target.closest("a.schemafield");
        if (!Q) return;
        M.preventDefault();
        const ye = Q.querySelector("code"), ue = ye ? ye.textContent : "";
        if (!ue) return;
        const oe = w.value;
        if (!oe) {
          u.value += ue + ", ";
          return;
        }
        const Pe = oe.selectionStart || 0, je = oe.selectionEnd || 0;
        u.value = u.value.substring(0, Pe) + ue + ", " + u.value.substring(je);
        const Me = Pe + ue.length + 2;
        await so(), oe.focus(), oe.setSelectionRange(Me, Me);
      }
    }
    async function U() {
      if (!f.value) return;
      const M = {
        sql: u.value,
        save: "true",
        name: o.value,
        public: l.value ? "true" : "false",
        description: a.value
      };
      P.value && (M.id = P.value);
      try {
        const A = await At(
          "/reportmanager/",
          {
            body: v(M),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          r
        ), Q = typeof A == "string" ? JSON.parse(A) : A;
        Q.status === "ok" ? (E.value = !1, n.push(Vt("/reportmanager/" + Q.id + "/", r.prefix)), await R()) : y.value = se($("Saving the report failed")) + " : " + Q.status;
      } catch {
        y.value = se($("Saving the report failed"));
      }
    }
    async function le() {
      if (f.value)
        try {
          const M = await At(
            "/reportmanager/",
            {
              body: v({ sql: u.value, format: "true" }),
              headers: { "Content-Type": "application/x-www-form-urlencoded" }
            },
            r
          ), A = typeof M == "string" ? JSON.parse(M) : M;
          A.formatted !== void 0 && (u.value = A.formatted);
        } catch {
        }
    }
    async function _e() {
      if (f.value)
        try {
          const M = await At(
            "/reportmanager/",
            {
              body: v({ id: P.value, delete: "true" }),
              headers: { "Content-Type": "application/x-www-form-urlencoded" }
            },
            r
          );
          M === "ok" || M === '"ok"' ? n.push(Vt("/data/reportmanager/sqlreport/", r.prefix)) : y.value = se($("Deleting the report failed"));
        } catch {
          y.value = se($("Deleting the report failed"));
        }
    }
    Ve([u, o, a, l], () => {
      !g && f.value && (E.value = !0);
    });
    function he(M) {
      E.value && M.preventDefault();
    }
    return Ve(P, R), tr(() => {
      window.addEventListener("beforeunload", he), R();
    }), to(() => {
      window.removeEventListener("beforeunload", he);
    }), (M, A) => (de(), pe(mt, null, [
      pt(k(fo), {
        title: h.value,
        "help-url": "user-interface/report-manager.html"
      }, null, 8, ["title"]),
      D("div", null, [
        p.value ? (de(), pe("div", Za, [
          D("div", za, [
            D("div", ei, ne(k(se)(k($)("Permission denied"))), 1)
          ])
        ])) : (de(), pe(mt, { key: 1 }, [
          D("div", ti, [
            D("div", ni, [
              f.value ? (de(), pe("button", {
                key: 0,
                class: no(["btn me-1", E.value ? "btn-danger" : "btn-primary"]),
                onClick: U
              }, ne(k(se)(k($)("save"))), 3)) : De("", !0),
              f.value ? (de(), pe("button", {
                key: 1,
                class: "btn btn-primary",
                onClick: le
              }, ne(k(se)(k($)("format SQL query"))), 1)) : De("", !0),
              f.value && s.value && s.value.id ? (de(), pe("button", {
                key: 2,
                class: "btn btn-primary",
                onClick: _e
              }, ne(k(se)(k($)("Delete"))), 1)) : De("", !0),
              P.value ? (de(), pe("button", {
                key: 3,
                class: "btn btn-primary",
                onClick: A[0] || (A[0] = (Q) => d.value = !d.value),
                title: k(se)(k($)("edit"))
              }, [...A[5] || (A[5] = [
                D("span", { class: "fa fa-pencil" }, null, -1)
              ])], 8, ri)) : De("", !0)
            ])
          ]),
          y.value ? (de(), pe("div", oi, [
            D("div", si, [
              D("div", ai, ne(y.value), 1)
            ])
          ])) : De("", !0),
          Ge(D("div", ii, [
            D("div", li, [
              D("div", ci, [
                D("label", ui, ne(k(se)(k($)("name"))) + ":", 1)
              ]),
              D("div", fi, [
                Ge(D("input", {
                  id: "id_name",
                  "onUpdate:modelValue": A[1] || (A[1] = (Q) => o.value = Q),
                  type: "text",
                  class: "form-control vTextField",
                  maxlength: "300",
                  placeholder: k(se)(k($)("name")),
                  readonly: !f.value
                }, null, 8, di), [
                  [Pt, o.value]
                ])
              ])
            ]),
            D("div", mi, [
              D("div", pi, [
                D("label", bi, ne(k(se)(k($)("description"))) + ":", 1)
              ]),
              D("div", gi, [
                Ge(D("input", {
                  id: "id_description",
                  "onUpdate:modelValue": A[2] || (A[2] = (Q) => a.value = Q),
                  type: "text",
                  class: "form-control vTextField",
                  maxlength: "500",
                  placeholder: k(se)(k($)("description")),
                  readonly: !f.value
                }, null, 8, _i), [
                  [Pt, a.value]
                ])
              ])
            ]),
            D("div", hi, [
              D("div", yi, [
                D("label", vi, ne(k(se)(k($)("public"))) + ":", 1)
              ]),
              D("div", Li, [
                Ge(D("input", {
                  id: "id_public",
                  "onUpdate:modelValue": A[3] || (A[3] = (Q) => l.value = Q),
                  class: "form-check-input",
                  type: "checkbox",
                  style: { transform: "scale(1.5)" },
                  disabled: !f.value
                }, null, 8, Ei), [
                  [ro, l.value]
                ]),
                T.value ? (de(), pe("span", Si, "    " + ne(k($)("owned by")) + " " + ne(s.value.user.username), 1)) : De("", !0)
              ])
            ]),
            D("div", wi, [
              D("div", Ti, [
                D("table", Ci, [
                  D("tr", null, [
                    D("td", Ii, [
                      D("h5", Ni, ne(k(se)(k($)("SQL query"))), 1),
                      Ge(D("textarea", {
                        ref_key: "statements",
                        ref: w,
                        "onUpdate:modelValue": A[4] || (A[4] = (Q) => u.value = Q),
                        rows: "10",
                        class: "form-control w-100 font-monospace",
                        style: { height: "200px", resize: "vertical", "font-size": "1.25em", "font-family": "courier" },
                        readonly: !f.value
                      }, null, 8, Oi), [
                        [Pt, u.value]
                      ])
                    ]),
                    D("td", Pi, [
                      D("h5", null, ne(k(se)(k($)("schema"))), 1),
                      D("div", {
                        ref_key: "schema",
                        ref: N,
                        style: { "overflow-y": "scroll", height: "200px" },
                        innerHTML: _.value,
                        onClick: j
                      }, null, 8, Di)
                    ])
                  ])
                ])
              ])
            ])
          ], 512), [
            [oo, d.value]
          ]),
          O.value ? (de(), pe("div", Ai, [
            pt(k(mo), {
              meta: O.value,
              origin: S.value
            }, null, 8, ["meta", "origin"])
          ])) : De("", !0)
        ], 64))
      ])
    ], 64));
  }
};
function Ri(e) {
  return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const Mi = {
  __name: "ReportListView",
  setup(e) {
    const t = nr(), n = t.prefix || "";
    function r(o, a, l) {
      return '<a href="' + n + "/reportmanager/" + l.id + '/">' + Ri(o) + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
    }
    function s() {
      return {
        globals: { reportlink: r, dont_show_related_objects_for_deletion: !0 }
      };
    }
    return ao(bo, s), (o, a) => {
      const l = io("router-link");
      return de(), lo(k(go), {
        title: k($)("my reports"),
        "help-url": "user-interface/report-manager.html"
      }, {
        save_undo_buttons: qe((u) => [
          rt(o.$slots, "save_undo_buttons", ot(st(u)))
        ]),
        toolicons: qe((u) => [
          rt(o.$slots, "toolicons", ot(st(u)))
        ]),
        "toolicons-extra": qe((u) => [
          rt(o.$slots, "toolicons-extra", ot(st(u)))
        ]),
        after_table: qe((u) => [
          rt(o.$slots, "after_table", ot(st(u)))
        ]),
        "empty-message": qe(() => [
          D("h3", null, ne(k($)("You didn't find the exact report you need? Do not despair!")), 1),
          a[0] || (a[0] = D("br", null, null, -1)),
          Xe(" " + ne(k($)("You can add custom reports by writing a SQL query.")), 1),
          a[1] || (a[1] = D("br", null, null, -1)),
          a[2] || (a[2] = D("br", null, null, -1)),
          Xe(" " + ne(k($)("Your custom report will show up in the navigation menu.")), 1),
          a[3] || (a[3] = D("br", null, null, -1)),
          Xe(" " + ne(k($)(
            "It will have the same filter, sort and export functionalities as all other reports."
          )), 1),
          a[4] || (a[4] = D("br", null, null, -1)),
          Xe(" " + ne(k($)(
            "You can choose to keep the report private or share it with other users."
          )), 1),
          a[5] || (a[5] = D("br", null, null, -1)),
          a[6] || (a[6] = D("br", null, null, -1)),
          a[7] || (a[7] = D("br", null, null, -1)),
          pt(l, {
            class: "btn btn-primary",
            to: k(Vt)("/data/reportmanager/sqlreport/add/", k(t).prefix)
          }, {
            default: qe(() => [
              Xe(ne(k($)("Add custom report")), 1)
            ]),
            _: 1
          }, 8, ["to"]),
          a[8] || (a[8] = D("br", null, null, -1))
        ]),
        _: 3
      }, 8, ["title"]);
    };
  }
}, Qt = (e, t, n) => ({
  path: e,
  name: t,
  component: ki,
  meta: { app: "reportmanager", reportKey: n }
}), Fi = [
  // The SQL editor: a new report, an existing report, and the classic
  // "add report" url (which opens the same editor on a blank report).
  Qt(
    "/reportmanager/",
    "reportmanager",
    "freppledb.reportmanager.views.ReportManager"
  ),
  Qt(
    "/reportmanager/:id(.+)/",
    "reportmanager-detail",
    "freppledb.reportmanager.views.ReportManager"
  ),
  Qt(
    "/data/reportmanager/sqlreport/add/",
    "reportmanager-add",
    "freppledb.reportmanager.views.ReportManager"
  ),
  // The list of saved SQL reports. ReportListView owns its formatters.
  {
    path: "/data/reportmanager/sqlreport/",
    name: "reportmanager-sqlreport-list",
    component: Mi,
    meta: {
      app: "reportmanager",
      reportKey: "freppledb.reportmanager.views.ReportList"
    }
  }
], xi = "reportmanager", Yi = 600, $i = { app: xi, order: Yi, routes: Fi };
export {
  xi as app,
  $i as default,
  Yi as order,
  Fi as routes
};
