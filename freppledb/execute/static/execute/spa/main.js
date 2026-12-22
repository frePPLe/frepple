import { effectScope as fo, computed as Ze, watch as _t, isRef as mo, ref as yt, shallowRef as po, defineComponent as sn, h as Ct, getCurrentInstance as bo, getCurrentScope as go, onScopeDispose as ur, Fragment as at, inject as ho, onMounted as fr, createVNode as it, Text as _o, reactive as dr, openBlock as le, createElementBlock as ce, Transition as gn, withCtx as vt, createElementVNode as ae, normalizeClass as mr, toDisplayString as ke, createCommentVNode as $e, normalizeStyle as yo, renderSlot as hn, provide as Eo, onBeforeUnmount as So, resolveDirective as ko, unref as W, createBlock as Co, createTextVNode as vo, withModifiers as _n, withDirectives as yn, renderList as En, vShow as wo } from "vue";
import { useSpaStore as pr, getCsrfToken as nt, apiFetch as Et, apiGet as Lo, apiPost as Rt, FormatterCreatorKey as To, useReportScreen as Io, NotFound as Ao, FreppleGrid as No, capfirst as ze } from "@spa";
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
const xt = (e) => e && typeof e == "object" && !Array.isArray(e), Ht = (e, ...t) => {
  if (!t.length) return e;
  const n = t.shift();
  if (xt(e) && xt(n))
    for (const r in n)
      xt(n[r]) ? (e[r] || Object.assign(e, { [r]: {} }), Ht(e[r], n[r])) : Object.assign(e, { [r]: n[r] });
  return Ht(e, ...t);
}, Oo = Ht(
  {},
  { de: {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automatisch aktualisieren" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Neue Aufgaben starten" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Abbruch" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bestätigen" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Schliessen" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fehlgeschlagen" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "wartend" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "erledigt" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "storniert" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Download" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Entfernen" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ansehen" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bedaure,  Sie haben keine Berechtigung hierfür." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fehler" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s Datensätze verarbeitet" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Datei löschen" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sie sind im Begriff, alle Dateien zu löschen" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { es: {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "autorefresco" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tareas de lanzamiento" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Confirmar" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cerrar" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ha fallado" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "en espera" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "finalizado" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cancelado" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "descargar" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Eliminar" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ver" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Lo sentimos, usted no tiene permisos para ejecutar..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s registros procesados" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Borrar archivo" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Está a punto de eliminar todos los archivos" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { fr: {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "rafraîchissement automatique" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lancer les nouvelles tâches" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuler" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Confirmer" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fermer" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "échoué" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "en attente" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "effectué" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "annulé" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "télécharger" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Effacer" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vue" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Désolé, vous n'avez pas les droits d'exécution..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erreur" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s enregistrements traités" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Supprimer un fichier" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Vous êtes sur le point de supprimer tous les fichiers" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { he: {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ריענון אוטומטי" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "launch tasks" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בטל" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אשר" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סגור" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "נכשל" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "waiting" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בוצע" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בוטל" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "download" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מחק" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "view" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מצטערים, אין לך הרשאות לביצוע ..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שגיאה" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s רשומות מעובדות" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מחק קובץ" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אתה עומד למחוק את כל הקבצים" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { hr: {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Osvježi automatski" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Pokreni zadatke" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odustani" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Potvrdi" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zatvori" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nije uspjelo" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "waiting" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "gotovo" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "otkazano" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "download" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ukloni" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "view" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Izvinite, nemate nijednu dozvolu izvršenja ..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s records processed" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Delete file" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "U vezi s brisanjem svih datoteka" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { it: {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "autoaggiornamento" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "esegui attività" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancella" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Conferma" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chiuso" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fallito" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "in attesa" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "concluso" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cancellato" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "scaricare" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancella" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vedi" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Spiacente, non disponi dei permessi esecutivi..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Errore" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s record elaborati" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancella file" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Stai per eliminare tutti i file" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { ja: {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自動更新" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新しいタスクを起動" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "キャンセル" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "確認" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "閉じる" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "失敗" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "waiting" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "完了" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "キャンセル" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ダウンロード" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "削除" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "表示" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "申し訳ありません、実行権限がありません..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "エラー" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s records processed" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ファイル削除" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete all files" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { nl: {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vernieuw automatisch" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lanceer nieuwe taken" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuleer" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bevestig" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sluit" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fout" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "wacht" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "klaar" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geannuleerd" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "download" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Verwijder" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bekijk" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sorry, U heeft geen gebruikersrechten om opdrachten uit te voeren..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fout" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s verwerkte records" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Verwijder bestand" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Je staat op het punt alle bestanden te verwijderen" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { "pt-br": {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "autoactualizar" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lançar novas tarefas" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Confirmar" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fechar" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "falhado" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "esperando" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "terminado" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cancelado" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "download" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apagar" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ver" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Desculpe, não tem nenhumas permissões de execução..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "registros %s processados" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apagar ficheiro" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Está prestes a apagar todos os ficheiros" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { pt: {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "autoactualizar" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lançar novas tarefas" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Confirmar" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fechar" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "falhado" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "waiting" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "terminado" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cancelado" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "download" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apagar" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ver" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Desculpe, não tem nenhumas permissões de execução..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "registros %s processados" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apagar ficheiro" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Está prestes a apagar todos os ficheiros" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { ru: {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "автообновление" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "запуск  задач" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Отмена" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Выполнить" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Закрыть" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "не удалось" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "waiting" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "готово" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "отменено" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "download" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Удалить" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "просмотр" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "не достаточно прав для выполнения..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ошибка" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s records processed" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Удалить файл" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Вы собираетесь удалить все файлы" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { uk: {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "автоматичне оновлення" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "завдання запуску" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Скасувати" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Підтвердіть" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Закрити" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "не вдалося" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "чекання" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "зроблено" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "скасовано" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "download" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Видалити" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "перегляд" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Вибачте, у вас немає дозволів на виконання ..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "помилка" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s records processed" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Видалити файл" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ви збираєтесь видалити всі файли" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { "zh-hans": {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自动更新" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "推出新任务" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "确定" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "关闭" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "失败" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "waiting" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "完成" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已取消" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "download" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "删除" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "view" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "对不起，您沒有任何执行权限..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "错误" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已处理 %s 条记录" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Delete file" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "您将删除全部文件" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } },
  { "zh-hant": {
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    autorefresh: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自動更新" } },
    "launch tasks": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "推出新任務" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "確定" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "關閉" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "不及格" } },
    waiting: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "waiting" } },
    done: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "完成" } },
    canceled: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已取消" } },
    download: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "download" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "刪除" } },
    view: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "view" } },
    "You are about to cancel task %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to cancel task %s" } },
    "Sorry, You don't have any execute permissions...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "對不起，您沒有任何執行權限..." } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "錯誤" } },
    "%s records processed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s records processed" } },
    "Uploading file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading file %s" } },
    "Uploading %s files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uploading %s files" } },
    "Delete file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Delete file" } },
    "You are about to delete all files": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete all files" } },
    "You are about to delete file %s": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete file %s" } }
  } }
);
/*!
  * shared v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const wt = typeof window < "u", We = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), Do = (e, t, n) => Po({ l: e, k: t, s: n }), Po = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), fe = (e) => typeof e == "number" && isFinite(e), br = (e) => ln(e) === "[object Date]", Lt = (e) => ln(e) === "[object RegExp]", an = (e) => oe(e) && Object.keys(e).length === 0, de = Object.assign, Ro = Object.create, z = (e = null) => Ro(e);
let Sn;
const At = () => Sn || (Sn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : z()), xo = Object.prototype.hasOwnProperty;
function Ce(e, t) {
  return xo.call(e, t);
}
function ue(e, t) {
  const n = e[t];
  return Ce(e, t) ? n : void 0;
}
function gr(e) {
  return Ce(Object.prototype, e);
}
const re = Array.isArray, te = (e) => typeof e == "function", U = (e) => typeof e == "string", ne = (e) => typeof e == "boolean", G = (e) => e !== null && typeof e == "object", Fo = (e) => G(e) && te(e.then) && te(e.catch), hr = Object.prototype.toString, ln = (e) => hr.call(e), oe = (e) => ln(e) === "[object Object]", _r = (e) => e == null ? "" : re(e) || oe(e) && e.toString === hr ? JSON.stringify(e, null, 2) : String(e);
function cn(e, t = "") {
  return e.reduce((n, r, o) => o === 0 ? n + r : n + t + r, "");
}
function Uo(e, t) {
  typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
function Nt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function Mo(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const yr = /^javascript:/i, Yo = /^data:/i, $o = /^(?:href|xlink:href|src|data|action|formaction)$/i, Wo = /^use$/i, qo = /^(?:href|xlink:href)$/i, Er = /&#(?:x([0-9a-f]+)|(\d+));?/gi, Vo = /&(?:Tab|NewLine);/g, Bo = /&colon;?/gi, jo = /[\u0000-\u0020\u007f-\u009f]/g, Ho = /^on\w/i, Xo = /^srcdoc$/i, Go = /^(?:base|animate|set|script|plaintext)$/i, Ko = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, Ft = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, Ut = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, dt = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function Sr(e, t, n) {
  const r = t || n;
  if (!r)
    return e;
  const o = Number.parseInt(r, t ? 16 : 10);
  return o <= 127 ? String.fromCharCode(o) : e;
}
function kr(e) {
  return e.replace(Er, Sr).replace(Vo, "").replace(Bo, ":").replace(jo, "");
}
function Jo(e) {
  return yr.test(kr(e));
}
function Qo(e) {
  const t = /url\s*\(/gi;
  let n = "", r = 0, o;
  for (; (o = t.exec(e)) !== null; ) {
    const s = o.index, i = t.lastIndex - 1;
    let l = i + 1, u = 1, d = null;
    for (; l < e.length; l++) {
      const w = e[l];
      if (d) {
        w === d && (d = null);
        continue;
      }
      if (w === '"' || w === "'")
        d = w;
      else if (w === "(")
        u++;
      else if (w === ")" && (u--, u === 0))
        break;
    }
    if (u !== 0)
      break;
    const h = e.slice(i + 1, l).trim(), S = h.startsWith('"') && h.endsWith('"') || h.startsWith("'") && h.endsWith("'") ? h.slice(1, -1).trim() : h;
    n += e.slice(r, s), n += Jo(S) ? "url(about:blank)" : e.slice(s, l + 1), r = l + 1;
  }
  return n + e.slice(r);
}
function Cr(e, t, n = "") {
  if ($o.test(e)) {
    const o = kr(t);
    if (yr.test(o) || Yo.test(o) && qo.test(e) && Wo.test(n))
      return "about:blank";
  }
  const r = e.toLowerCase() === "style" ? Qo(t) : t;
  return Mo(r);
}
function Xe(e) {
  return e.replace(/</g, "&lt;");
}
function zo(e, t, n, r, o) {
  let s = t;
  if (Ho.test(t) ? (o.eventHandler = !0, s = `&#111;n${t.slice(2)}`) : Xo.test(t) && (o.srcdoc = !0, s = `&#115;${t.slice(1)}`), n === void 0)
    return s;
  const i = r || "";
  return `${s}=${i}${Cr(t, n, e)}${i}`;
}
const Le = 0, kn = 1, Cn = 2, Zo = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, es = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, ts = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, ns = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, rs = /^(?:foreignobject|desc|title)$/, os = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, vr = /^(?:mi|mo|mn|ms|mtext)$/, ss = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Xt(e) {
  return e.replace(/[A-Z]+/g, (t) => t.toLowerCase());
}
function as(e, t) {
  return !!e && e.namespace !== Le && (!e.integration || vr.test(e.name) && (t === "mglyph" || t === "malignmark")) && !(e.name === "annotation-xml" && t === "svg");
}
function is(e, t) {
  return es.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
}
function un(e, t, n) {
  let r = "";
  for (let o = e.length - 1; o >= t; o--) {
    const s = e[o];
    s.namespace === Le && s.name === "form" ? n[s.part] = Xe(n[s.part]) : r += `</${s.name}>`;
  }
  return e.length = t, r;
}
function wr(e, t) {
  let n = e.length;
  for (; n > 0 && e[n - 1].namespace !== Le && !e[n - 1].integration; )
    n--;
  return un(e, n, t);
}
function ls(e, t, n, r, o, s) {
  const i = t.length + 1;
  let l = "";
  const u = e[e.length - 1];
  if (as(u, n)) {
    if (!is(n, r)) {
      const d = u.namespace === Cn && n === "annotation-xml" ? Cr("encoding", r.get("encoding") || "").replace(Er, Sr) : "";
      if (d.includes("&")) {
        s.encoding = !0;
        return;
      }
      return o || e.push({
        name: n,
        namespace: u.namespace,
        integration: u.namespace === kn ? rs.test(n) : vr.test(n) || ss.test(d),
        part: i
      }), l;
    }
    l = wr(e, t);
  }
  if (ts.test(n))
    for (let d = e.length - 1; d >= 0; d--) {
      const h = e[d];
      if (h.namespace === Le ? ns.test(h.name) : h.integration)
        break;
      if (h.namespace === Le && h.name === "p") {
        l += un(e, d, t);
        break;
      }
    }
  if (!os.test(n))
    return n === "svg" || n === "math" ? o || e.push({
      name: n,
      namespace: n === "svg" ? kn : Cn,
      integration: !1,
      part: i
    }) : Zo.test(n) || e.push({ name: n, namespace: Le, integration: !1, part: i }), l;
}
function cs(e, t, n) {
  let r = "";
  (n === "p" || n === "br") && (r = wr(e, t));
  let o = e.length - 1;
  for (; o >= 0 && e[o].namespace !== Le && e[o].name !== n; )
    o--;
  if (!(o >= 0 && e[o].namespace !== Le)) for (; o >= 0 && !(e[o].namespace === Le && e[o].name === n); )
    o--;
  return o < 0 ? n === "br" || n === "p" ? r : void 0 : (r += un(e, o + 1, t), e.length = o, r);
}
function Lr(e, t, n) {
  Ft.lastIndex = t;
  const r = Ft.exec(e);
  if (!r)
    return;
  const [, o, s] = r;
  let i = r[0];
  const l = /* @__PURE__ */ new Map();
  let u;
  for (Ut.lastIndex = Ft.lastIndex; u = Ut.exec(e); ) {
    const [d, h, S, w, I, M, D, F] = u;
    if (S) {
      const m = Ut.lastIndex;
      return [
        o ? e.slice(t, m) : i + d,
        s,
        m,
        !o && h.endsWith("/"),
        l
      ];
    }
    if (I && !D)
      break;
    if (!o) {
      const m = I ? M : F, y = Xt(w);
      l.has(y) || l.set(y, m || ""), i += h + zo(s, w, m, I, n);
    }
  }
  return [i, s, -1, !1, l];
}
function us(e, t, n) {
  for (let r = e.indexOf("</", t); r !== -1; r = e.indexOf("</", r + 2)) {
    const o = Lr(e, r, {});
    if (o && o[1].toLowerCase() === n.toLowerCase())
      return o[2] === -1 ? -1 : r;
  }
  return -1;
}
function fs(e) {
  const t = {}, n = [], r = [];
  let o = 0, s;
  for (; (s = e.indexOf("<", o)) !== -1; ) {
    n.push(e.slice(o, s)), o = s + 1;
    const i = Lr(e, s, t);
    if (i) {
      const [l, u, d, h, S] = i;
      if (d === -1) {
        t.unclosed = !0, n.push(Xe(e.slice(s))), o = e.length;
        break;
      }
      if (o = d, l[1] === "/") {
        const w = cs(r, n, Xt(u));
        w === void 0 ? t.closed = !0 : (w && (t.closed = !0), n.push(w + l));
      } else if (Go.test(u))
        t.element = !0, n.push(Xe(l));
      else {
        let w = "", I = l, M = h;
        if (Ko.test(u)) {
          const F = us(e, d, u);
          if (F === -1) {
            t.unclosed = !0, n.push(Xe(l));
            continue;
          }
          w = Xe(e.slice(d, F)), o = F, h && (t.selfClosing = !0, I = l.replace(/\/+>$/, ">"), M = !1);
        }
        const D = ls(r, n, Xt(u), S, M, t);
        D === void 0 ? (t.closed = !0, n.push(Xe(l) + w)) : n.push(D, I + w);
      }
      continue;
    }
    if (dt.lastIndex = s, dt.test(e)) {
      n.push(e.slice(s, dt.lastIndex)), o = dt.lastIndex;
      continue;
    }
    e.startsWith("<!--", s) && (t.unclosed = !0), n.push("&lt;");
  }
  n.push(e.slice(o));
  for (let i = r.length - 1; i >= 0; i--) {
    const l = r[i];
    t.closed = !0, l.namespace === Le && l.name === "form" ? n[l.part] = Xe(n[l.part]) : n.push(`</${l.name}>`);
  }
  return n.join("");
}
const vn = (e) => !G(e) || re(e);
function St(e, t) {
  if (vn(e) || vn(t) || t === Object.prototype)
    throw new Error("Invalid value");
  const n = [{ src: e, des: t }];
  for (; n.length; ) {
    const { src: r, des: o } = n.pop();
    Object.keys(r).forEach((s) => {
      if (s === "__proto__")
        return;
      const i = r[s];
      if (re(i)) {
        const l = [];
        l.length = i.length, o[s] = l, n.push({ src: i, des: l });
      } else G(i) ? ((!G(o[s]) || re(o[s])) && (o[s] = z()), n.push({ src: i, des: o[s] })) : o[s] = i;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function ds(e, t, n) {
  return { line: e, column: t, offset: n };
}
function Gt(e, t, n) {
  return { start: e, end: t };
}
const Q = {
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
}, ms = 17;
function Ot(e, t, n = {}) {
  const { domain: r, messages: o, args: s } = n, i = e, l = new SyntaxError(String(i));
  return l.code = e, t && (l.location = t), l.domain = r, l;
}
function ps(e) {
  throw e;
}
const Ae = " ", bs = "\r", pe = `
`, gs = "\u2028", hs = "\u2029";
function _s(e) {
  const t = e;
  let n = 0, r = 1, o = 1, s = 0;
  const i = (k) => t[k] === bs && t[k + 1] === pe, l = (k) => t[k] === pe, u = (k) => t[k] === hs, d = (k) => t[k] === gs, h = (k) => i(k) || l(k) || u(k) || d(k), S = () => n, w = () => r, I = () => o, M = () => s, D = (k) => i(k) || u(k) || d(k) ? pe : t[k], F = () => D(n), m = () => D(n + s);
  function y() {
    return s = 0, h(n) && (r++, o = 0), i(n) && n++, n++, o++, t[n];
  }
  function R() {
    return i(n + s) && s++, s++, t[n + s];
  }
  function E() {
    n = 0, r = 1, o = 1, s = 0;
  }
  function $(k = 0) {
    s = k;
  }
  function N() {
    const k = n + s;
    for (; k !== n; )
      y();
    s = 0;
  }
  return {
    index: S,
    line: w,
    column: I,
    peekOffset: M,
    charAt: D,
    currentChar: F,
    currentPeek: m,
    next: y,
    peek: R,
    reset: E,
    resetPeek: $,
    skipToPeek: N
  };
}
const Ne = void 0, wn = "	", Ln = "'", ys = "tokenizer";
function Es(e, t = {}) {
  const n = t.location !== !1, r = _s(e), o = () => r.index(), s = () => ds(r.line(), r.column(), r.index()), i = s(), l = o(), u = {
    currentType: 13,
    offset: l,
    startLoc: i,
    endLoc: i,
    lastType: 13,
    lastOffset: l,
    lastStartLoc: i,
    lastEndLoc: i,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, d = () => u, { onError: h } = t;
  function S(a, c, _, ...x) {
    const K = d();
    if (c.column += _, c.offset += _, h) {
      const T = n ? Gt(K.startLoc, c) : null, B = Ot(a, T, {
        domain: ys,
        args: x
      });
      h(B);
    }
  }
  function w(a, c, _) {
    a.endLoc = s(), a.currentType = c;
    const x = { type: c };
    return n && (x.loc = Gt(a.startLoc, a.endLoc)), _ != null && (x.value = _), x;
  }
  const I = (a) => w(
    a,
    13
    /* TokenTypes.EOF */
  );
  function M(a, c) {
    return a.currentChar() === c ? (a.next(), c) : (S(Q.EXPECTED_TOKEN, s(), 0, c), "");
  }
  function D(a) {
    let c = "";
    for (; a.currentPeek() === Ae || a.currentPeek() === pe; )
      c += a.currentPeek(), a.peek();
    return c;
  }
  function F(a) {
    const c = D(a);
    return a.skipToPeek(), c;
  }
  function m(a) {
    if (a === Ne)
      return !1;
    const c = a.charCodeAt(0);
    return c >= 97 && c <= 122 || // a-z
    c >= 65 && c <= 90 || // A-Z
    c === 95;
  }
  function y(a) {
    if (a === Ne)
      return !1;
    const c = a.charCodeAt(0);
    return c >= 48 && c <= 57;
  }
  function R(a, c) {
    const { currentType: _ } = c;
    if (_ !== 2)
      return !1;
    D(a);
    const x = m(a.currentPeek());
    return a.resetPeek(), x;
  }
  function E(a, c) {
    const { currentType: _ } = c;
    if (_ !== 2)
      return !1;
    D(a);
    const x = a.currentPeek() === "-" ? a.peek() : a.currentPeek(), K = y(x);
    return a.resetPeek(), K;
  }
  function $(a, c) {
    const { currentType: _ } = c;
    if (_ !== 2)
      return !1;
    D(a);
    const x = a.currentPeek() === Ln;
    return a.resetPeek(), x;
  }
  function N(a, c) {
    const { currentType: _ } = c;
    if (_ !== 7)
      return !1;
    D(a);
    const x = a.currentPeek() === ".";
    return a.resetPeek(), x;
  }
  function k(a, c) {
    const { currentType: _ } = c;
    if (_ !== 8)
      return !1;
    D(a);
    const x = m(a.currentPeek());
    return a.resetPeek(), x;
  }
  function j(a, c) {
    const { currentType: _ } = c;
    if (!(_ === 7 || _ === 11))
      return !1;
    D(a);
    const x = a.currentPeek() === ":";
    return a.resetPeek(), x;
  }
  function Z(a, c) {
    const { currentType: _ } = c;
    if (_ !== 9)
      return !1;
    const K = (() => {
      for (; a.currentPeek() === pe; )
        a.peek();
      const T = a.currentPeek();
      return T === "{" ? m(a.peek()) : T === "@" || T === "|" || T === ":" || T === "." || T === Ae || !T ? !1 : J(a, !1);
    })();
    return a.resetPeek(), K;
  }
  function ee(a) {
    D(a);
    const c = a.currentPeek() === "|";
    return a.resetPeek(), c;
  }
  function J(a, c = !0) {
    let _ = !1, x = a.currentPeek();
    for (; x === Ae || x === pe; )
      _ = !0, a.peek(), x = a.currentPeek();
    let K = !0;
    return x === "{" || x === "@" || !x ? K = _ : x === "|" && (K = !_), c && a.resetPeek(), K;
  }
  function X(a, c) {
    const _ = a.currentChar();
    return _ === Ne ? Ne : c(_) ? (a.next(), _) : null;
  }
  function me(a) {
    const c = a.charCodeAt(0);
    return c >= 97 && c <= 122 || // a-z
    c >= 65 && c <= 90 || // A-Z
    c >= 48 && c <= 57 || // 0-9
    c === 95 || // _
    c === 36;
  }
  function be(a) {
    return X(a, me);
  }
  function ye(a) {
    const c = a.charCodeAt(0);
    return c >= 97 && c <= 122 || // a-z
    c >= 65 && c <= 90 || // A-Z
    c >= 48 && c <= 57 || // 0-9
    c === 95 || // _
    c === 36 || // $
    c === 45;
  }
  function Be(a) {
    return X(a, ye);
  }
  function g(a) {
    const c = a.charCodeAt(0);
    return c >= 48 && c <= 57;
  }
  function f(a) {
    return X(a, g);
  }
  function b(a) {
    const c = a.charCodeAt(0);
    return c >= 48 && c <= 57 || // 0-9
    c >= 65 && c <= 70 || // A-F
    c >= 97 && c <= 102;
  }
  function A(a) {
    return X(a, b);
  }
  function P(a) {
    let c = "", _ = "";
    for (; c = f(a); )
      _ += c;
    return _;
  }
  function C(a) {
    let c = "";
    for (; ; ) {
      const _ = a.currentChar();
      if (_ === "\\") {
        const x = a.peek();
        x === "{" || x === "}" || x === "@" || x === "|" || x === "\\" ? (c += _ + x, a.next(), a.next()) : (a.resetPeek(), c += _, a.next());
      } else {
        if (_ === "{" || _ === "}" || _ === "@" || _ === "|" || !_)
          break;
        if (_ === Ae || _ === pe)
          if (J(a)) {
            let x = _;
            do
              c += x, a.next(), x = a.currentChar();
            while (x === Ae || x === pe);
          } else {
            if (ee(a))
              break;
            c += _, a.next();
          }
        else
          c += _, a.next();
      }
    }
    return c;
  }
  function L(a) {
    F(a);
    let c = "", _ = "";
    for (; c = Be(a); )
      _ += c;
    const x = a.currentChar();
    if (x && x !== "}" && x !== Ne && x !== Ae && x !== pe && x !== "　") {
      const K = Fe(a);
      return S(Q.INVALID_TOKEN_IN_PLACEHOLDER, s(), 0, _ + K), _ + K;
    }
    return a.currentChar() === Ne && S(Q.UNTERMINATED_CLOSING_BRACE, s(), 0), _;
  }
  function q(a) {
    F(a);
    let c = "";
    return a.currentChar() === "-" ? (a.next(), c += `-${P(a)}`) : c += P(a), a.currentChar() === Ne && S(Q.UNTERMINATED_CLOSING_BRACE, s(), 0), c;
  }
  function O(a) {
    return a !== Ln && a !== pe;
  }
  function V(a) {
    F(a), M(a, "'");
    let c = "", _ = "";
    for (; c = X(a, O); )
      c === "\\" ? _ += he(a) : _ += c;
    const x = a.currentChar();
    return x === pe || x === Ne ? (S(Q.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, s(), 0), x === pe && (a.next(), M(a, "'")), _) : (M(a, "'"), _);
  }
  function he(a) {
    const c = a.currentChar();
    switch (c) {
      case "\\":
      case "'":
        return a.next(), `\\${c}`;
      case "u":
        return Re(a, c, 4);
      case "U":
        return Re(a, c, 6);
      default:
        return S(Q.UNKNOWN_ESCAPE_SEQUENCE, s(), 0, c), "";
    }
  }
  function Re(a, c, _) {
    M(a, c);
    let x = "";
    for (let K = 0; K < _; K++) {
      const T = A(a);
      if (!T) {
        S(Q.INVALID_UNICODE_ESCAPE_SEQUENCE, s(), 0, `\\${c}${x}${a.currentChar()}`);
        break;
      }
      x += T;
    }
    return `\\${c}${x}`;
  }
  function xe(a) {
    return a !== "{" && a !== "}" && a !== Ae && a !== pe;
  }
  function Fe(a) {
    F(a);
    let c = "", _ = "";
    for (; c = X(a, xe); )
      _ += c;
    return _;
  }
  function Ue(a) {
    let c = "", _ = "";
    for (; c = be(a); )
      _ += c;
    return _;
  }
  function Je(a) {
    return !(a === "{" || a === "@" || a === "|" || a === "(" || a === ")" || a === Ae || a === wn || a === pe);
  }
  function je(a) {
    for (; a.currentChar() === wn; )
      a.next();
    let c = "", _;
    for (; (_ = a.currentChar()) && Je(_); )
      c += _, a.next();
    return c;
  }
  function Me(a) {
    F(a);
    const c = M(
      a,
      "|"
      /* TokenChars.Pipe */
    );
    return F(a), c;
  }
  function Te(a, c) {
    let _ = null;
    switch (a.currentChar()) {
      case "{":
        return c.braceNest >= 1 && S(Q.NOT_ALLOW_NEST_PLACEHOLDER, s(), 0), a.next(), _ = w(
          c,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), F(a), c.braceNest++, _;
      case "}":
        return c.braceNest > 0 && c.currentType === 2 && S(Q.EMPTY_PLACEHOLDER, s(), 0), a.next(), _ = w(
          c,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), c.braceNest--, c.braceNest > 0 && F(a), c.inLinked && c.braceNest === 0 && (c.inLinked = !1), _;
      case "@":
        return c.braceNest > 0 && S(Q.UNTERMINATED_CLOSING_BRACE, s(), 0), _ = Ie(a, c) || I(c), c.braceNest = 0, _;
      default: {
        let K = !0, T = !0, B = !0;
        if (ee(a))
          return c.braceNest > 0 && S(Q.UNTERMINATED_CLOSING_BRACE, s(), 0), _ = w(c, 1, Me(a)), c.braceNest = 0, c.inLinked = !1, _;
        if (c.braceNest > 0 && (c.currentType === 4 || c.currentType === 5 || c.currentType === 6))
          return S(Q.UNTERMINATED_CLOSING_BRACE, s(), 0), c.braceNest = 0, Ee(a, c);
        if (K = R(a, c))
          return _ = w(c, 4, L(a)), F(a), _;
        if (T = E(a, c))
          return _ = w(c, 5, q(a)), F(a), _;
        if (B = $(a, c))
          return _ = w(c, 6, V(a)), F(a), _;
        if (!K && !T && !B)
          return _ = w(c, 12, Fe(a)), S(Q.INVALID_TOKEN_IN_PLACEHOLDER, s(), 0, _.value), F(a), _;
        break;
      }
    }
    return _;
  }
  function Ie(a, c) {
    const { currentType: _ } = c;
    let x = null;
    const K = a.currentChar();
    switch ((_ === 7 || _ === 8 || _ === 11 || _ === 9) && (K === pe || K === Ae) && S(Q.INVALID_LINKED_FORMAT, s(), 0), K) {
      case "@":
        return a.next(), x = w(
          c,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), c.inLinked = !0, x;
      case ".":
        return F(a), a.next(), w(
          c,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return F(a), a.next(), w(
          c,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return ee(a) ? (x = w(c, 1, Me(a)), c.braceNest = 0, c.inLinked = !1, x) : N(a, c) || j(a, c) ? (F(a), Ie(a, c)) : k(a, c) ? (F(a), w(c, 11, Ue(a))) : Z(a, c) ? (F(a), K === "{" ? Te(a, c) || x : w(c, 10, je(a))) : (_ === 7 && S(Q.INVALID_LINKED_FORMAT, s(), 0), c.braceNest = 0, c.inLinked = !1, Ee(a, c));
    }
  }
  function Ee(a, c) {
    let _ = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (c.braceNest > 0)
      return Te(a, c) || I(c);
    if (c.inLinked)
      return Ie(a, c) || I(c);
    switch (a.currentChar()) {
      case "{":
        return Te(a, c) || I(c);
      case "}":
        return S(Q.UNBALANCED_CLOSING_BRACE, s(), 0), a.next(), w(
          c,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Ie(a, c) || I(c);
      default: {
        if (ee(a))
          return _ = w(c, 1, Me(a)), c.braceNest = 0, c.inLinked = !1, _;
        if (J(a))
          return w(c, 0, C(a));
        break;
      }
    }
    return _;
  }
  function He() {
    const { currentType: a, offset: c, startLoc: _, endLoc: x } = u;
    return u.lastType = a, u.lastOffset = c, u.lastStartLoc = _, u.lastEndLoc = x, u.offset = o(), u.startLoc = s(), r.currentChar() === Ne ? w(
      u,
      13
      /* TokenTypes.EOF */
    ) : Ee(r, u);
  }
  return {
    nextToken: He,
    currentOffset: o,
    currentPosition: s,
    context: d
  };
}
const Ss = "parser", ks = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, Cs = /\\([\\@{}|])/g;
function vs(e, t) {
  return t;
}
function ws(e, t, n) {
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
function Ls(e = {}) {
  const t = e.location !== !1, { onError: n } = e;
  function r(m, y, R, E, ...$) {
    const N = m.currentPosition();
    if (N.offset += E, N.column += E, n) {
      const k = t ? Gt(R, N) : null, j = Ot(y, k, {
        domain: Ss,
        args: $
      });
      n(j);
    }
  }
  function o(m, y, R) {
    const E = { type: m };
    return t && (E.start = y, E.end = y, E.loc = { start: R, end: R }), E;
  }
  function s(m, y, R, E) {
    t && (m.end = y, m.loc && (m.loc.end = R));
  }
  function i(m, y) {
    const R = m.context(), E = o(3, R.offset, R.startLoc);
    return E.value = y.replace(Cs, vs), s(E, m.currentOffset(), m.currentPosition()), E;
  }
  function l(m, y) {
    const R = m.context(), { lastOffset: E, lastStartLoc: $ } = R, N = o(5, E, $);
    return N.index = parseInt(y, 10), m.nextToken(), s(N, m.currentOffset(), m.currentPosition()), N;
  }
  function u(m, y) {
    const R = m.context(), { lastOffset: E, lastStartLoc: $ } = R, N = o(4, E, $);
    return N.key = y, m.nextToken(), s(N, m.currentOffset(), m.currentPosition()), N;
  }
  function d(m, y) {
    const R = m.context(), { lastOffset: E, lastStartLoc: $ } = R, N = o(9, E, $);
    return N.value = y.replace(ks, ws), m.nextToken(), s(N, m.currentOffset(), m.currentPosition()), N;
  }
  function h(m) {
    const y = m.nextToken(), R = m.context(), { lastOffset: E, lastStartLoc: $ } = R, N = o(8, E, $);
    return y.type !== 11 ? (r(m, Q.UNEXPECTED_EMPTY_LINKED_MODIFIER, R.lastStartLoc, 0), N.value = "", s(N, E, $), {
      nextConsumeToken: y,
      node: N
    }) : (y.value == null && r(m, Q.UNEXPECTED_LEXICAL_ANALYSIS, R.lastStartLoc, 0, ve(y)), N.value = y.value || "", s(N, m.currentOffset(), m.currentPosition()), {
      node: N
    });
  }
  function S(m, y) {
    const R = m.context(), E = o(7, R.offset, R.startLoc);
    return E.value = y, s(E, m.currentOffset(), m.currentPosition()), E;
  }
  function w(m) {
    const y = m.context(), R = o(6, y.offset, y.startLoc);
    let E = m.nextToken();
    if (E.type === 8) {
      const $ = h(m);
      R.modifier = $.node, E = $.nextConsumeToken || m.nextToken();
    }
    switch (E.type !== 9 && r(m, Q.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, ve(E)), E = m.nextToken(), E.type === 2 && (E = m.nextToken()), E.type) {
      case 10:
        E.value == null && r(m, Q.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, ve(E)), R.key = S(m, E.value || "");
        break;
      case 4:
        E.value == null && r(m, Q.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, ve(E)), R.key = u(m, E.value || "");
        break;
      case 5:
        E.value == null && r(m, Q.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, ve(E)), R.key = l(m, E.value || "");
        break;
      case 6:
        E.value == null && r(m, Q.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, ve(E)), R.key = d(m, E.value || "");
        break;
      default: {
        r(m, Q.UNEXPECTED_EMPTY_LINKED_KEY, y.lastStartLoc, 0);
        const $ = m.context(), N = o(7, $.offset, $.startLoc);
        return N.value = "", s(N, $.offset, $.startLoc), R.key = N, s(R, $.offset, $.startLoc), {
          nextConsumeToken: E,
          node: R
        };
      }
    }
    return s(R, m.currentOffset(), m.currentPosition()), {
      node: R
    };
  }
  function I(m) {
    const y = m.context(), R = y.currentType === 1 ? m.currentOffset() : y.offset, E = y.currentType === 1 ? y.endLoc : y.startLoc, $ = o(2, R, E);
    $.items = [];
    let N = null;
    do {
      const Z = N || m.nextToken();
      switch (N = null, Z.type) {
        case 0:
          Z.value == null && r(m, Q.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, ve(Z)), $.items.push(i(m, Z.value || ""));
          break;
        case 5:
          Z.value == null && r(m, Q.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, ve(Z)), $.items.push(l(m, Z.value || ""));
          break;
        case 4:
          Z.value == null && r(m, Q.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, ve(Z)), $.items.push(u(m, Z.value || ""));
          break;
        case 6:
          Z.value == null && r(m, Q.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, ve(Z)), $.items.push(d(m, Z.value || ""));
          break;
        case 7: {
          const ee = w(m);
          $.items.push(ee.node), N = ee.nextConsumeToken || null;
          break;
        }
      }
    } while (y.currentType !== 13 && y.currentType !== 1);
    const k = y.currentType === 1 ? y.lastOffset : m.currentOffset(), j = y.currentType === 1 ? y.lastEndLoc : m.currentPosition();
    return s($, k, j), $;
  }
  function M(m, y, R, E) {
    const $ = m.context();
    let N = E.items.length === 0;
    const k = o(1, y, R);
    k.cases = [], k.cases.push(E);
    do {
      const j = I(m);
      N || (N = j.items.length === 0), k.cases.push(j);
    } while ($.currentType !== 13);
    return N && r(m, Q.MUST_HAVE_MESSAGES_IN_PLURAL, R, 0), s(k, m.currentOffset(), m.currentPosition()), k;
  }
  function D(m) {
    const y = m.context(), { offset: R, startLoc: E } = y, $ = I(m);
    return y.currentType === 13 ? $ : M(m, R, E, $);
  }
  function F(m) {
    const y = Es(m, de({}, e)), R = y.context(), E = o(0, R.offset, R.startLoc);
    return t && E.loc && (E.loc.source = m), E.body = D(y), e.onCacheKey && (E.cacheKey = e.onCacheKey(m)), R.currentType !== 13 && r(y, Q.UNEXPECTED_LEXICAL_ANALYSIS, R.lastStartLoc, 0, m[R.offset] || ""), s(E, y.currentOffset(), y.currentPosition()), E;
  }
  return { parse: F };
}
function ve(e) {
  if (e.type === 13)
    return "EOF";
  const t = (e.value || "").replace(/\r?\n/gu, "\\n");
  return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function Ts(e, t = {}) {
  const n = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => n, helper: (s) => (n.helpers.add(s), s) };
}
function Tn(e, t) {
  for (let n = 0; n < e.length; n++)
    fn(e[n], t);
}
function fn(e, t) {
  switch (e.type) {
    case 1:
      Tn(e.cases, t), t.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      Tn(e.items, t);
      break;
    case 6: {
      fn(e.key, t), t.helper(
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
function Is(e, t = {}) {
  const n = Ts(e);
  n.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && fn(e.body, n);
  const r = n.context();
  e.helpers = Array.from(r.helpers);
}
function As(e) {
  const t = e.body;
  return t.type === 2 ? In(t) : t.cases.forEach((n) => In(n)), e;
}
function In(e) {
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
      e.static = cn(t);
      for (let n = 0; n < e.items.length; n++) {
        const r = e.items[n];
        (r.type === 3 || r.type === 9) && delete r.value;
      }
    }
  }
}
function et(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const t = e;
      et(t.body), t.b = t.body, delete t.body;
      break;
    }
    case 1: {
      const t = e, n = t.cases;
      for (let r = 0; r < n.length; r++)
        et(n[r]);
      t.c = n, delete t.cases;
      break;
    }
    case 2: {
      const t = e, n = t.items;
      for (let r = 0; r < n.length; r++)
        et(n[r]);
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
      et(t.key), t.k = t.key, delete t.key, t.modifier && (et(t.modifier), t.m = t.modifier, delete t.modifier);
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
function Ns(e, t) {
  const { filename: n, breakLineCode: r, needIndent: o } = t, s = t.location !== !1, i = {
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
  s && e.loc && (i.source = e.loc.source);
  const l = () => i;
  function u(D, F) {
    i.code += D;
  }
  function d(D, F = !0) {
    const m = F ? r : "";
    u(o ? m + "  ".repeat(D) : m);
  }
  function h(D = !0) {
    const F = ++i.indentLevel;
    D && d(F);
  }
  function S(D = !0) {
    const F = --i.indentLevel;
    D && d(F);
  }
  function w() {
    d(i.indentLevel);
  }
  return {
    context: l,
    push: u,
    indent: h,
    deindent: S,
    newline: w,
    helper: (D) => `_${D}`,
    needIndent: () => i.needIndent
  };
}
function Os(e, t) {
  const { helper: n } = e;
  e.push(`${n(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), st(e, t.key), t.modifier ? (e.push(", "), st(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function Ds(e, t) {
  const { helper: n, needIndent: r } = e;
  e.push(`${n(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(r());
  const o = t.items.length;
  for (let s = 0; s < o && (st(e, t.items[s]), s !== o - 1); s++)
    e.push(", ");
  e.deindent(r()), e.push("])");
}
function Ps(e, t) {
  const { helper: n, needIndent: r } = e;
  if (t.cases.length > 1) {
    e.push(`${n(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(r());
    const o = t.cases.length;
    for (let s = 0; s < o && (st(e, t.cases[s]), s !== o - 1); s++)
      e.push(", ");
    e.deindent(r()), e.push("])");
  }
}
function Rs(e, t) {
  t.body ? st(e, t.body) : e.push("null");
}
function st(e, t) {
  const { helper: n } = e;
  switch (t.type) {
    case 0:
      Rs(e, t);
      break;
    case 1:
      Ps(e, t);
      break;
    case 2:
      Ds(e, t);
      break;
    case 6:
      Os(e, t);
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
const xs = (e, t = {}) => {
  const n = U(t.mode) ? t.mode : "normal", r = U(t.filename) ? t.filename : "message.intl";
  t.sourceMap;
  const o = t.breakLineCode != null ? t.breakLineCode : n === "arrow" ? ";" : `
`, s = t.needIndent ? t.needIndent : n !== "arrow", i = e.helpers || [], l = Ns(e, {
    filename: r,
    breakLineCode: o,
    needIndent: s
  });
  l.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), l.indent(s), i.length > 0 && (l.push(`const { ${cn(i.map((h) => `${h}: _${h}`), ", ")} } = ctx`), l.newline()), l.push("return "), st(l, e), l.deindent(s), l.push("}"), delete e.helpers;
  const { code: u, map: d } = l.context();
  return {
    ast: e,
    code: u,
    map: d ? d.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function Fs(e, t = {}) {
  const n = de({}, t), r = !!n.jit, o = !!n.minify, s = n.optimize == null ? !0 : n.optimize, l = Ls(n).parse(e);
  return r ? (s && As(l), o && et(l), { ast: l, code: "" }) : (Is(l, n), xs(l, n));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function Us() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (At().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function Ke(e) {
  return G(e) && Dt(e) === 0 && (Ce(e, "b") || Ce(e, "body"));
}
const Tr = ["b", "body"];
function Ir(e) {
  return qe(e, Tr);
}
const Ar = ["c", "cases"];
function Ms(e) {
  return qe(e, Ar, []);
}
const Nr = ["s", "static"];
function Or(e) {
  return qe(e, Nr);
}
const Dr = ["i", "items"];
function Ys(e) {
  return qe(e, Dr, []);
}
const Pr = ["t", "type"];
function Dt(e) {
  return qe(e, Pr);
}
const Rr = ["v", "value"];
function mt(e, t) {
  const n = qe(e, Rr);
  if (n != null)
    return n;
  throw lt(t);
}
const xr = ["m", "modifier"];
function $s(e) {
  return qe(e, xr);
}
const Fr = ["k", "key"];
function Ws(e) {
  const t = qe(e, Fr);
  if (t)
    return t;
  throw lt(
    6
    /* NodeTypes.Linked */
  );
}
function qe(e, t, n) {
  for (let r = 0; r < t.length; r++) {
    const o = t[r];
    if (Ce(e, o) && e[o] != null)
      return e[o];
  }
  return n;
}
const Ur = [
  ...Tr,
  ...Ar,
  ...Nr,
  ...Dr,
  ...Fr,
  ...xr,
  ...Rr,
  ...Pr,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function lt(e) {
  return new Error(`unhandled node type: ${e}`);
}
function Mt(e) {
  return (n) => qs(n, e);
}
function qs(e, t) {
  const n = Ir(t);
  if (n == null)
    throw lt(
      0
      /* NodeTypes.Resource */
    );
  if (Dt(n) === 1) {
    const s = Ms(n);
    return e.plural(s.reduce((i, l) => [
      ...i,
      An(e, l)
    ], []));
  } else
    return An(e, n);
}
function An(e, t) {
  const n = Or(t);
  if (n != null)
    return e.type === "text" ? n : e.normalize([n]);
  {
    const r = Ys(t).reduce((o, s) => [...o, Kt(e, s)], []);
    return e.normalize(r);
  }
}
function Kt(e, t) {
  const n = Dt(t);
  switch (n) {
    case 3:
      return mt(t, n);
    case 9:
      return mt(t, n);
    case 4: {
      const r = t;
      if (Ce(r, "k") && r.k)
        return e.interpolate(e.named(r.k));
      if (Ce(r, "key") && r.key)
        return e.interpolate(e.named(r.key));
      throw lt(n);
    }
    case 5: {
      const r = t;
      if (Ce(r, "i") && fe(r.i))
        return e.interpolate(e.list(r.i));
      if (Ce(r, "index") && fe(r.index))
        return e.interpolate(e.list(r.index));
      throw lt(n);
    }
    case 6: {
      const r = t, o = $s(r), s = Ws(r);
      return e.linked(Kt(e, s), o ? Kt(e, o) : void 0, e.type);
    }
    case 7:
      return mt(t, n);
    case 8:
      return mt(t, n);
    default:
      throw new Error(`unhandled node on format message part: ${n}`);
  }
}
const Mr = /* @__PURE__ */ Symbol("__staticMessage");
let Nn = z(), On = /* @__PURE__ */ new Map(), Yt = /* @__PURE__ */ new Map(), Dn = [], pt = 0;
const Vs = 1e4, Bs = 256;
function Pn(e, t) {
  const n = Ir(t);
  if (n != null && Dt(n) !== 1) {
    const r = Or(n);
    U(r) && (e[Mr] = r);
  }
  return e;
}
function js(e, t = {}) {
  let n = !1;
  const r = t.onError || ps;
  return t.onError = (o) => {
    n = !0, r(o);
  }, { ...Fs(e, t), detectError: n };
}
// @__NO_SIDE_EFFECTS__
function Hs(e, t) {
  if (U(e)) {
    ne(t.warnHtmlMessage) && t.warnHtmlMessage;
    const n = t.key === e, o = (n ? Yt : On).get(e);
    if (o)
      return o;
    const { ast: s, detectError: i } = js(e, {
      ...t,
      location: !1,
      jit: !0
    }), l = Mt(s);
    if (!i) {
      const u = Pn(l, s);
      if (!n)
        On.set(e, u);
      else if (e.length <= Bs) {
        const d = Dn[pt];
        d !== void 0 && Yt.delete(d), Yt.set(e, u), Dn[pt] = e, pt = (pt + 1) % Vs;
      }
    }
    return l;
  } else {
    if (!Ke(e))
      return (() => e);
    const n = e.cacheKey;
    if (n) {
      const r = Nn[n];
      return r || (Nn[n] = Pn(Mt(e), e));
    } else
      return Mt(e);
  }
}
let ct = null;
function Xs(e) {
  ct = e;
}
function Gs(e, t, n) {
  ct && ct.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: t,
    meta: n
  });
}
const Ks = /* @__PURE__ */ Js("function:translate");
function Js(e) {
  return (t) => ct && ct.emit(e, t);
}
const Oe = {
  INVALID_ARGUMENT: ms,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, Qs = 24;
function De(e) {
  return Ot(e, null, void 0);
}
function dn(e, t) {
  return t.locale != null ? xn(t.locale) : xn(e.locale);
}
const Rn = /* @__PURE__ */ new WeakMap();
function xn(e) {
  if (U(e))
    return e;
  if (te(e)) {
    const t = e.resolvedOnce ? Rn.get(e) : void 0;
    if (t != null)
      return t;
    if (e.constructor.name === "Function") {
      const n = e();
      if (Fo(n))
        throw De(Oe.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return e.resolvedOnce && Rn.set(e, n), n;
    } else
      throw De(Oe.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw De(Oe.NOT_SUPPORT_LOCALE_TYPE);
}
function zs(e, t, n) {
  return [.../* @__PURE__ */ new Set([
    n,
    ...re(t) ? t : G(t) ? Object.keys(t).filter((r) => r !== "default") : U(t) ? [t] : [n]
  ])];
}
function Zs(e, t, n) {
  const r = U(n) ? n : Tt, o = e;
  let s;
  G(t) ? (o.__localeChainObjectCache || (o.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), s = o.__localeChainObjectCache.get(t), s || (s = /* @__PURE__ */ new Map(), o.__localeChainObjectCache.set(t, s))) : (o.__localeChainCache || (o.__localeChainCache = /* @__PURE__ */ new Map()), s = o.__localeChainCache.get(t), s || (s = /* @__PURE__ */ new Map(), o.__localeChainCache.set(t, s)));
  const i = s.get(r);
  if (i)
    return i;
  const l = [];
  let u = [n];
  for (; re(u); )
    u = Fn(l, u, t);
  const d = re(t) || !oe(t) ? t : t.default ? t.default : null;
  return u = U(d) ? [d] : d, re(u) && Fn(l, u, !1), s.set(r, l), l;
}
function Fn(e, t, n) {
  let r = !0;
  for (let o = 0; o < t.length && ne(r); o++) {
    const s = t[o];
    U(s) && (r = ea(e, t[o], n));
  }
  return r;
}
function ea(e, t, n) {
  let r;
  const o = t.split("-");
  do {
    const s = o.join("-");
    r = ta(e, s, n), o.splice(-1, 1);
  } while (o.length && r === !0);
  return r;
}
function ta(e, t, n) {
  let r = !1;
  if (!e.includes(t) && (r = !0, t)) {
    r = t[t.length - 1] !== "!";
    const o = t.replace(/!/g, "");
    e.push(o), (re(n) || oe(n)) && n[o] && (r = n[o]);
  }
  return r;
}
const Un = /* @__PURE__ */ new Set(Ur), Ve = [];
Ve[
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
Ve[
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
Ve[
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
Ve[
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
Ve[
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
Ve[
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
Ve[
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
const na = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function ra(e) {
  return na.test(e);
}
function oa(e) {
  const t = e.charCodeAt(0), n = e.charCodeAt(e.length - 1);
  return t === n && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function sa(e) {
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
function aa(e) {
  const t = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : ra(t) ? oa(t) : "*" + t;
}
function ia(e) {
  const t = [];
  let n = -1, r = 0, o = 0, s, i, l, u, d, h, S, w = 0;
  const I = [];
  I[
    0
    /* Actions.APPEND */
  ] = () => {
    i === void 0 ? i = l : i += l;
  }, I[
    1
    /* Actions.PUSH */
  ] = () => {
    i !== void 0 && (t.push(i), i = void 0);
  }, I[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    I[
      0
      /* Actions.APPEND */
    ](), o++;
  }, I[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (o > 0)
      o--, r = 4, I[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (o = 0, i === void 0 || (i = aa(i), i === !1))
        return !1;
      I[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function M() {
    const D = e[n + 1];
    if (r === 5 && D === "'" || r === 6 && D === '"')
      return n++, l = "\\" + D, I[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; r !== null; ) {
    if (n++, s = e[n], s === "\\" && M())
      continue;
    if (u = sa(s), S = Ve[r], d = S[u] || S.l || 8, d === 8)
      return;
    const D = r;
    if (r = d[0], r === 3 && D !== 3 && (w = n), d[1] !== void 0 && (h = I[d[1]], h)) {
      if (l = s, h() === !1)
        return;
      d[1] === 1 && D === 3 && (t[t.length - 1] = e.slice(w, n));
    }
    if (r === 7)
      return t;
  }
}
const $t = /* @__PURE__ */ new Map(), la = 1e4, ca = 1e3, Mn = [];
let bt = 0;
function ua(e, t) {
  return G(e) ? ue(e, t) : null;
}
function fa(e, t) {
  if (!G(e))
    return null;
  let n = $t.get(t);
  if (!n) {
    const u = ia(t);
    if (u && (n = { keys: u, ast: u.some((d) => Un.has(d)) }, t.length <= ca)) {
      const d = Mn[bt];
      d !== void 0 && $t.delete(d), $t.set(t, n), Mn[bt] = t, bt = (bt + 1) % la;
    }
  }
  if (!n)
    return null;
  const { keys: r, ast: o } = n, s = r.length;
  let i = e, l = 0;
  for (; l < s; ) {
    const u = r[l];
    if (o && Un.has(u) && Ke(i) || !G(i))
      return null;
    const d = ue(i, u);
    if (d === void 0 || te(i))
      return null;
    i = d, l++;
  }
  return i;
}
const da = "11.4.27", Pt = -1, Tt = "en-US", It = "", Yn = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function ma() {
  return {
    upper: (e, t) => t === "text" && U(e) ? e.toUpperCase() : t === "vnode" && G(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, t) => t === "text" && U(e) ? e.toLowerCase() : t === "vnode" && G(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, t) => t === "text" && U(e) ? Yn(e) : t === "vnode" && G(e) && "__v_isVNode" in e ? Yn(e.children) : e
  };
}
let Yr;
function pa(e) {
  Yr = e;
}
let $r;
function ba(e) {
  $r = e;
}
let Wr;
function ga(e) {
  Wr = e;
}
let qr = null;
const ha = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  qr = e;
}, _a = /* @__NO_SIDE_EFFECTS__ */ () => qr;
let Vr = null;
const $n = (e) => {
  Vr = e;
}, ya = () => Vr;
let Wn = 0;
function Ea(e = {}) {
  const t = te(e.onWarn) ? e.onWarn : Uo, n = U(e.version) ? e.version : da, r = U(e.locale) || te(e.locale) ? e.locale : Tt, o = te(r) ? Tt : r, s = re(e.fallbackLocale) || oe(e.fallbackLocale) || U(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : o, i = oe(e.messages) ? e.messages : Wt(o), l = oe(e.datetimeFormats) ? e.datetimeFormats : Wt(o), u = oe(e.numberFormats) ? e.numberFormats : Wt(o), d = de(z(), e.modifiers, ma()), h = e.pluralRules || z(), S = te(e.missing) ? e.missing : null, w = ne(e.missingWarn) || Lt(e.missingWarn) ? e.missingWarn : !0, I = ne(e.fallbackWarn) || Lt(e.fallbackWarn) ? e.fallbackWarn : !0, M = !!e.fallbackFormat, D = !!e.unresolving, F = te(e.postTranslation) ? e.postTranslation : null, m = oe(e.processor) ? e.processor : null, y = ne(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, R = !!e.escapeParameter, E = te(e.messageCompiler) ? e.messageCompiler : Yr, $ = te(e.messageResolver) ? e.messageResolver : $r || ua, N = te(e.localeFallbacker) ? e.localeFallbacker : Wr || zs, k = G(e.fallbackContext) ? e.fallbackContext : void 0, j = e, Z = G(j.__datetimeFormatters) ? j.__datetimeFormatters : /* @__PURE__ */ new Map(), ee = G(j.__numberFormatters) ? j.__numberFormatters : /* @__PURE__ */ new Map(), J = G(j.__meta) ? j.__meta : {};
  Wn++;
  const X = {
    version: n,
    cid: Wn,
    locale: r,
    fallbackLocale: s,
    messages: i,
    modifiers: d,
    pluralRules: h,
    missing: S,
    missingWarn: w,
    fallbackWarn: I,
    fallbackFormat: M,
    unresolving: D,
    postTranslation: F,
    processor: m,
    warnHtmlMessage: y,
    escapeParameter: R,
    messageCompiler: E,
    messageResolver: $,
    localeFallbacker: N,
    fallbackContext: k,
    onWarn: t,
    __meta: J
  };
  return X.datetimeFormats = l, X.numberFormats = u, X.__datetimeFormatters = Z, X.__numberFormatters = ee, __INTLIFY_PROD_DEVTOOLS__ && Gs(X, n, J), X;
}
const Wt = (e) => ({ [e]: z() });
function Br(e, t, n, r, o) {
  const { missing: s, onWarn: i } = e;
  if (s !== null) {
    const l = s(e, n, t, o);
    return U(l) ? l : t;
  } else
    return t;
}
function qn(e, t) {
  var r, o;
  const n = e;
  G(t) ? (r = n.__localeChainObjectCache) == null || r.delete(t) : (o = n.__localeChainCache) == null || o.delete(t);
}
function gt(e, t, n) {
  qn(e, n), e.fallbackContext && qn(e.fallbackContext, n), e.localeFallbacker(e, n, t);
}
function Sa(e, t) {
  return e === t ? !1 : e.split("-")[0] === t.split("-")[0];
}
function ka(e, t) {
  const n = t.indexOf(e);
  if (n === -1)
    return !1;
  for (let r = n + 1; r < t.length; r++)
    if (Sa(e, t[r]))
      return !0;
  return !1;
}
function jr(e, t, n, r, o, s, i) {
  const { fallbackLocale: l, localeFallbacker: u, onWarn: d } = e, h = u(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    l,
    n
  );
  for (let S = 0; S < h.length; S++) {
    const w = h[S], I = ue(ue(r, w) || {}, t);
    if (oe(I) && U(w))
      return w;
    Br(e, t, w, o, i);
  }
  return null;
}
function Hr(e, t, n) {
  let r = `${e}__${t}`;
  return oe(n) && !an(n) && (r = `${r}__${JSON.stringify(n)}`), r;
}
function Xr(e, t, n) {
  for (const r in n) {
    const o = `${t}__${r}`;
    for (const s of e.keys())
      (s === o || s.startsWith(`${o}__`)) && e.delete(s);
  }
}
function Gr(e, t, n, r) {
  const [, o, s, i] = e;
  let l = n;
  return U(o) ? t.key = o : oe(o) && Object.keys(o).forEach((u) => {
    r.includes(u) ? l[u] = o[u] : t[u] = o[u];
  }), U(s) ? t.locale = s : oe(s) && (l = s), oe(i) && (l = i), l;
}
function Vn(e, ...t) {
  const { datetimeFormats: n, unresolving: r, onWarn: o } = e, { __datetimeFormatters: s } = e;
  if (!U(t[0]) && !br(t[0]) && !fe(t[0]))
    return It;
  const [i, l, u, d] = Jt(...t), h = ne(u.missingWarn) ? u.missingWarn : e.missingWarn, S = ne(u.fallbackWarn) ? u.fallbackWarn : e.fallbackWarn, w = !!u.part, I = dn(e, u);
  if (!U(i) || i === "") {
    const y = new Intl.DateTimeFormat(I.replace(/!/g, ""), d);
    return w ? y.formatToParts(l) : y.format(l);
  }
  const M = jr(e, i, I, n, h, S, "datetime format");
  if (!U(M))
    return r ? Pt : i;
  const D = n[M][i], F = Hr(M, i, d);
  let m = s.get(F);
  return m || (m = new Intl.DateTimeFormat(M, de({}, D, d)), s.set(F, m)), w ? m.formatToParts(l) : m.format(l);
}
const Kr = [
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
function Jt(...e) {
  const [t] = e, n = z(), r = z();
  let o;
  if (U(t)) {
    const i = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!i)
      throw De(Oe.INVALID_ISO_DATE_ARGUMENT);
    const l = i[3] ? i[3].trim().startsWith("T") ? `${i[1].trim()}${i[3].trim()}` : `${i[1].trim()}T${i[3].trim()}` : i[1].trim();
    o = new Date(l);
    try {
      o.toISOString();
    } catch {
      throw De(Oe.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (br(t)) {
    if (isNaN(t.getTime()))
      throw De(Oe.INVALID_DATE_ARGUMENT);
    o = t;
  } else if (fe(t))
    o = t;
  else
    throw De(Oe.INVALID_ARGUMENT);
  const s = Gr(e, n, r, Kr);
  return [n.key || "", o, n, s];
}
function Bn(e, t, n) {
  Xr(e.__datetimeFormatters, t, n);
}
function jn(e, ...t) {
  const { numberFormats: n, unresolving: r, onWarn: o } = e, { __numberFormatters: s } = e;
  if (!fe(t[0]))
    return It;
  const [i, l, u, d] = Qt(...t), h = ne(u.missingWarn) ? u.missingWarn : e.missingWarn, S = ne(u.fallbackWarn) ? u.fallbackWarn : e.fallbackWarn, w = !!u.part, I = dn(e, u);
  if (!U(i) || i === "") {
    const y = new Intl.NumberFormat(I.replace(/!/g, ""), d);
    return w ? y.formatToParts(l) : y.format(l);
  }
  const M = jr(e, i, I, n, h, S, "number format");
  if (!U(M))
    return r ? Pt : i;
  const D = n[M][i], F = Hr(M, i, d);
  let m = s.get(F);
  return m || (m = new Intl.NumberFormat(M, de({}, D, d)), s.set(F, m)), w ? m.formatToParts(l) : m.format(l);
}
const Jr = [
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
function Qt(...e) {
  const [t] = e, n = z(), r = z();
  if (!fe(t))
    throw De(Oe.INVALID_ARGUMENT);
  const o = t, s = Gr(e, n, r, Jr);
  return [n.key || "", o, n, s];
}
function Hn(e, t, n) {
  Xr(e.__numberFormatters, t, n);
}
const Ca = (e) => e, va = (e) => "", wa = "text", La = (e) => e.length === 0 ? "" : cn(e), Ta = _r;
function qt(e, t) {
  return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function Ia(e) {
  var n, r;
  const t = fe(e.pluralIndex) ? e.pluralIndex : -1;
  return fe((n = e.named) == null ? void 0 : n.count) ? e.named.count : fe((r = e.named) == null ? void 0 : r.n) ? e.named.n : t;
}
function Aa(e) {
  const t = z();
  for (const n of Object.keys(e)) {
    const r = e[n];
    t[n] = U(r) ? Nt(r) : r;
  }
  return t;
}
function Na(e = {}) {
  var R, E, $;
  const t = e.locale, n = Ia(e), r = U(t) && e.pluralRules && te(ue(e.pluralRules, t)) ? e.pluralRules[t] : qt, o = r === qt ? void 0 : qt, s = (N) => N[r(n, N.length, o)], i = e.list || [], l = (N) => i[N], u = e.named || z(), d = fe(e.pluralIndex), h = e.escapeNamed ? Aa(u) : null, S = (N) => {
    let k;
    return h && N in h ? k = h[N] : (k = gr(N) ? ue(u, N) : u[N], h && U(k) && (k = Nt(k))), d && !k && (N === "count" || N === "n") ? e.pluralIndex : k;
  };
  function w(N, k) {
    const j = te(e.messages) ? e.messages(N, !!k) : G(e.messages) ? e.messages[N] : !1;
    return j || (e.parent ? e.parent.message(N) : va);
  }
  const I = (N) => e.modifiers ? ue(e.modifiers, N) : Ca, M = te((R = e.processor) == null ? void 0 : R.normalize) ? e.processor.normalize : La, D = te((E = e.processor) == null ? void 0 : E.interpolate) ? e.processor.interpolate : Ta, F = U(($ = e.processor) == null ? void 0 : $.type) ? e.processor.type : wa, y = {
    list: l,
    named: S,
    plural: s,
    linked: (N, ...k) => {
      const [j, Z] = k;
      let ee = "text", J = "";
      k.length === 1 ? G(j) ? (J = j.modifier || J, ee = j.type || ee) : U(j) && (J = j || J) : k.length === 2 && (U(j) && (J = j || J), U(Z) && (ee = Z || ee));
      const X = w(N, !0)(y), me = X === "" || X === void 0 ? N : X, be = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        ee === "vnode" && re(me) && J ? me[0] : me
      );
      if (!J)
        return be;
      const ye = I(J);
      return te(ye) ? ye(be, ee) : be;
    },
    message: w,
    type: F,
    interpolate: D,
    normalize: M,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: de(z(), i, h || u, d ? { count: S("count"), n: S("n") } : {})
  };
  return y;
}
const Xn = () => "", Oa = Object.freeze(z()), Pe = (e) => te(e), ut = (e) => U(e) || Ke(e) || Pe(e);
function Gn(e, ...t) {
  const { fallbackFormat: n, postTranslation: r, unresolving: o, messageCompiler: s, fallbackLocale: i, messages: l } = e, [u, d] = Zt(...t), h = ne(d.missingWarn) ? d.missingWarn : e.missingWarn, S = ne(d.fallbackWarn) ? d.fallbackWarn : e.fallbackWarn, w = ne(d.escapeParameter) ? d.escapeParameter : e.escapeParameter, I = !!d.resolvedMessage, M = U(d.default) ? d.default : (ne(d.default) ? d.default : n) ? s ? u : () => u : null, D = M != null && (U(M) || te(M)), F = dn(e, d);
  w && Da(d);
  let [m, y, R] = I ? [u, F, ue(l, F) || z()] : zt(e, u, F, i, S, h), E = m, $ = u;
  if (!I && !ut(E) && D && (E = M, $ = E), !I && (!ut(E) || !U(y)))
    return o ? Pt : u;
  let N = !1;
  const k = () => {
    N = !0;
  }, j = Pe(E) ? E : Qr(e, u, y, E, $, k);
  if (N)
    return E;
  const Z = e.processor == null ? j[Mr] : void 0, ee = Z === void 0 ? Na(Ya(e, y, R, d, w)) : void 0, J = xa(e, j, ee, Z);
  let X = r ? r(J, u) : J;
  if (w && U(X) && (X = fs(X)), __INTLIFY_PROD_DEVTOOLS__) {
    const me = {
      timestamp: Date.now(),
      key: U(u) ? u : Pe(E) ? E.key : "",
      locale: y || (Pe(E) ? E.locale : ""),
      format: U(E) ? E : Pe(E) ? E.source : "",
      message: X
    };
    me.meta = de({}, e.__meta, /* @__PURE__ */ _a() || {}), Ks(me);
  }
  return X;
}
function Da(e) {
  re(e.list) && (e.list = e.list.map((t) => U(t) ? Nt(t) : t));
}
function Pa(e) {
  return U(e) ? e : Nt(_r(e));
}
function Ra(e, t) {
  return !t || te(e == null ? void 0 : e.interpolate) ? e : de({}, e, {
    interpolate: Pa
  });
}
function zt(e, t, n, r, o, s) {
  const { messages: i, onWarn: l, messageResolver: u, localeFallbacker: d } = e, h = d(e, r, n);
  let S = z(), w, I = null;
  const M = "translate";
  for (let D = 0; D < h.length && (w = h[D], S = ue(i, w) || z(), (I = u(S, t)) === null && (I = ue(S, t)), !ut(I)); D++)
    if (!ka(w, h)) {
      const F = Br(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        t,
        w,
        s,
        M
      );
      F !== t && (I = F);
    }
  return [I, w, S];
}
function Qr(e, t, n, r, o, s) {
  const { messageCompiler: i, warnHtmlMessage: l } = e;
  if (Pe(r)) {
    const d = r;
    return d.locale = d.locale || n, d.key = d.key || t, d;
  }
  if (i == null) {
    const d = (() => r);
    return d.locale = n, d.key = t, d;
  }
  const u = i(r, Ua(e, n, o, r, l, s));
  return u.locale = n, u.key = t, u.source = r, u;
}
function xa(e, t, n, r) {
  return n ? t(n) : r;
}
function Fa(e) {
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function Zt(...e) {
  const [t, n, r] = e;
  if (!U(t) && !fe(t) && !Pe(t) && !Ke(t))
    throw De(Oe.INVALID_ARGUMENT);
  const o = fe(t) ? String(t) : (Pe(t), t);
  if (n === void 0 && r === void 0)
    return [o, Oa];
  const s = z();
  return fe(n) ? s.plural = n : U(n) ? s.default = n : oe(n) && !(an(n) && Fa(n)) ? s.named = n : re(n) && (s.list = n), fe(r) ? s.plural = r : U(r) ? s.default = r : oe(r) && de(s, r), [o, s];
}
function Ua(e, t, n, r, o, s) {
  return {
    locale: t,
    key: n,
    warnHtmlMessage: o,
    onError: (i) => {
      throw s && s(i), i;
    },
    onCacheKey: (i) => Do(t, n, i)
  };
}
function Ma(e, t, n, r, o) {
  const { messages: s, messageResolver: i, localeFallbacker: l } = e, u = l(e, r, n);
  for (let d = 0; d < u.length; d++) {
    const h = ue(s, u[d]);
    if (h == null)
      continue;
    let S = h === o ? null : i(h, t);
    if (S === null && (S = ue(h, t)), ut(S))
      return S;
  }
  return null;
}
function Ya(e, t, n, r, o) {
  const { modifiers: s, pluralRules: i, messageResolver: l, fallbackLocale: u, fallbackContext: d } = e, h = ne(r.fallbackWarn) ? r.fallbackWarn : e.fallbackWarn, S = ne(r.missingWarn) ? r.missingWarn : e.missingWarn, I = {
    locale: t,
    modifiers: s,
    pluralRules: i,
    messages: (D, F) => {
      let m = l(n, D);
      if (m == null && F && d && Ma(e, D, t, u, n) != null && (m = zt(e, D, t, u, h, S)[0]), m == null && (d || F)) {
        const [y, , R] = zt(
          d || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          D,
          t,
          u,
          h,
          S
        );
        m = y ?? l(R, D);
      }
      if (U(m) || Ke(m)) {
        let y = !1;
        const E = Qr(e, D, t, m, D, () => {
          y = !0;
        });
        return y ? Xn : E;
      } else return Pe(m) ? m : Xn;
    }
  }, M = Ra(e.processor, o);
  return M && (I.processor = M), r.list && (I.list = r.list), r.named && (I.named = r.named, o && (I.escapeNamed = !0)), fe(r.plural) && (I.pluralIndex = r.plural), I;
}
Us();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const $a = "11.4.27";
function Wa() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (At().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const ge = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: Qs,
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
function _e(e, ...t) {
  return Ot(e, null, void 0);
}
const en = /* @__PURE__ */ We("__translateVNode"), tn = /* @__PURE__ */ We("__datetimeParts"), nn = /* @__PURE__ */ We("__numberParts"), qa = We("__setPluralRules"), Va = /* @__PURE__ */ We("__injectWithOption"), rt = /* @__PURE__ */ We("__dispose");
let zr = null;
{
  const e = At().__VUE_INSTANCE_SETTERS__;
  re(e) && e.push((t) => {
    zr = t;
  });
}
function Ge(e) {
  return !!gr(e);
}
function ft(e) {
  if (!G(e) || Ke(e))
    return e;
  for (const t in e)
    if (Ce(e, t))
      if (!t.includes("."))
        G(e[t]) && ft(e[t]);
      else {
        const n = t.split("."), r = n.length - 1;
        let o = e, s = !1;
        for (let l = 0; l < r; l++) {
          if (n[l] === "__proto__")
            throw new Error(`unsafe key: ${n[l]}`);
          if (n[l] in o || (o[n[l]] = z()), !G(o[n[l]])) {
            s = !0;
            break;
          }
          if (Ke(o[n[l]]) && Ur.includes(n[l + 1])) {
            s = !0;
            break;
          }
          o = o[n[l]];
        }
        s || (o[n[r]] = e[t], delete e[t]);
        const i = o[n[r]];
        G(i) && ft(i);
      }
  return e;
}
function Zr(e, t) {
  const { messages: n, __i18n: r, messageResolver: o, flatJson: s } = t, i = oe(n) ? n : re(r) ? z() : { [e]: z() };
  if (re(r) && r.forEach((l) => {
    if ("locale" in l && "resource" in l) {
      const { locale: u, resource: d } = l;
      if (u) {
        if (Ge(u))
          return;
        i[u] = ue(i, u) || z(), St(d, i[u]);
      } else
        St(d, i);
    } else
      U(l) && St(JSON.parse(l), i);
  }), o == null && s)
    for (const l in i)
      Ce(i, l) && ft(i[l]);
  return i;
}
function eo(e) {
  return e.type;
}
function Ba(e, t, n) {
  let r = G(t.messages) ? t.messages : z();
  "__i18nGlobal" in n && (r = Zr(e.locale.value, {
    messages: r,
    __i18n: n.__i18nGlobal
  }));
  const o = Object.keys(r);
  o.length && o.forEach((s) => {
    e.mergeLocaleMessage(s, r[s]);
  });
  {
    if (G(t.datetimeFormats)) {
      const s = Object.keys(t.datetimeFormats);
      s.length && s.forEach((i) => {
        e.mergeDateTimeFormat(i, t.datetimeFormats[i]);
      });
    }
    if (G(t.numberFormats)) {
      const s = Object.keys(t.numberFormats);
      s.length && s.forEach((i) => {
        e.mergeNumberFormat(i, t.numberFormats[i]);
      });
    }
  }
}
function Kn(e) {
  return it(_o, null, e, 0);
}
function mn() {
  return zr ?? bo();
}
function to(e) {
  return e.scope;
}
function ja(e, t) {
  const n = to(e);
  n.active ? n.run(() => ur(t)) : t();
}
const Jn = "__INTLIFY_META__", Qn = () => [], Ha = () => !1;
let zn = 0;
function Zn(e) {
  return ((t, n, r, o) => e(n, r, mn() || void 0, o));
}
const Xa = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = mn();
  let t = null;
  return e && (t = eo(e)[Jn]) ? { [Jn]: t } : null;
};
function rn(e = {}) {
  const { __root: t, __injectWithOption: n } = e, r = t === void 0, o = e.flatJson, s = wt ? yt : po;
  let i = ne(e.inheritLocale) ? e.inheritLocale : !0;
  const l = s(
    // prettier-ignore
    t && i ? t.locale.value : U(e.locale) ? e.locale : Tt
  ), u = s(
    // prettier-ignore
    t && i ? t.fallbackLocale.value : U(e.fallbackLocale) || re(e.fallbackLocale) || oe(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : l.value
  ), d = s(Zr(l.value, e)), h = s(oe(e.datetimeFormats) ? e.datetimeFormats : { [l.value]: {} }), S = s(oe(e.numberFormats) ? e.numberFormats : { [l.value]: {} });
  let w = t ? t.missingWarn : ne(e.missingWarn) || Lt(e.missingWarn) ? e.missingWarn : !0, I = t ? t.fallbackWarn : ne(e.fallbackWarn) || Lt(e.fallbackWarn) ? e.fallbackWarn : !0, M = t ? t.fallbackRoot : ne(e.fallbackRoot) ? e.fallbackRoot : !0, D = !!e.fallbackFormat, F = te(e.missing) ? e.missing : null, m = te(e.missing) ? Zn(e.missing) : null, y = te(e.postTranslation) ? e.postTranslation : null, R = t ? t.warnHtmlMessage : ne(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, E = !!e.escapeParameter;
  const $ = t ? t.modifiers : oe(e.modifiers) ? e.modifiers : {};
  let N = e.pluralRules || t && t.pluralRules, k;
  k = (() => {
    r && $n(null);
    const p = {
      version: $a,
      locale: l.value,
      fallbackLocale: u.value,
      messages: d.value,
      modifiers: $,
      pluralRules: N,
      missing: m === null ? void 0 : m,
      missingWarn: w,
      fallbackWarn: I,
      fallbackFormat: D,
      unresolving: !0,
      postTranslation: y === null ? void 0 : y,
      warnHtmlMessage: R,
      escapeParameter: E,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    p.datetimeFormats = h.value, p.numberFormats = S.value;
    const v = Ea(p);
    return r && $n(v), v;
  })(), gt(k, l.value, u.value);
  function Z() {
    return [
      l.value,
      u.value,
      d.value,
      h.value,
      S.value
    ];
  }
  const ee = Ze({
    get: () => l.value,
    set: (p) => {
      k.locale = p, l.value = p;
    }
  });
  function J(p) {
    r || (k.fallbackContext = ya());
    try {
      return p();
    } finally {
      r || (k.fallbackContext = void 0);
    }
  }
  function X(p) {
    J(() => gt(k, l.value, p));
  }
  const me = Ze({
    get: () => u.value,
    set: (p) => {
      u.value = p, k.fallbackLocale = u.value, X(u.value);
    }
  }), be = Ze(() => d.value), ye = /* @__PURE__ */ Ze(() => h.value), Be = /* @__PURE__ */ Ze(() => S.value);
  function g() {
    return te(y) ? y : null;
  }
  function f(p) {
    y = p, k.postTranslation = p;
  }
  function b() {
    return F;
  }
  function A(p) {
    m = te(p) ? Zn(p) : null, F = te(p) ? p : null, k.missing = m;
  }
  const P = (p, v, se, ie, Ye, co) => {
    Z();
    let Qe;
    try {
      __INTLIFY_PROD_DEVTOOLS__, Qe = J(() => p(k));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (se !== "translate exists" && // for not `te` (e.g `t`)
    fe(Qe) && Qe === Pt || se === "translate exists" && !Qe) {
      const [uo, Xi, Gi] = v();
      return t && M ? ie(t) : Ye(uo);
    } else {
      if (co(Qe))
        return Qe;
      throw _e(ge.UNEXPECTED_RETURN_TYPE);
    }
  };
  function C(...p) {
    return P((v) => Reflect.apply(Gn, null, [v, ...p]), () => Zt(...p), "translate", (v) => Reflect.apply(v.t, v, [...p]), (v) => v, (v) => U(v));
  }
  function L(...p) {
    const [v, se, ie] = p;
    if (ie && !G(ie))
      throw _e(ge.INVALID_ARGUMENT);
    return C(v, se, de({ resolvedMessage: !0 }, ie || {}));
  }
  function q(...p) {
    return P((v) => Reflect.apply(Vn, null, [v, ...p]), () => Jt(...p), "datetime format", (v) => Reflect.apply(v.d, v, [...p]), () => It, (v) => U(v) || re(v));
  }
  function O(...p) {
    return P((v) => Reflect.apply(jn, null, [v, ...p]), () => Qt(...p), "number format", (v) => Reflect.apply(v.n, v, [...p]), () => It, (v) => U(v) || re(v));
  }
  function V(p) {
    return p.map((v) => U(v) || fe(v) || ne(v) ? Kn(String(v)) : v);
  }
  const Re = {
    normalize: V,
    interpolate: (p) => p,
    type: "vnode"
  };
  function xe(...p) {
    return P((v) => {
      let se;
      const ie = v;
      try {
        ie.processor = Re, se = Reflect.apply(Gn, null, [ie, ...p]);
      } finally {
        ie.processor = null;
      }
      return se;
    }, () => Zt(...p), "translate", (v) => v[en](...p), (v) => [Kn(v)], (v) => re(v));
  }
  function Fe(...p) {
    return P((v) => Reflect.apply(jn, null, [v, ...p]), () => Qt(...p), "number format", (v) => v[nn](...p), Qn, (v) => U(v) || re(v));
  }
  function Ue(...p) {
    return P((v) => Reflect.apply(Vn, null, [v, ...p]), () => Jt(...p), "datetime format", (v) => v[tn](...p), Qn, (v) => U(v) || re(v));
  }
  function Je(p) {
    N = p, k.pluralRules = N;
  }
  function je(p, v) {
    const se = Ee(p), ie = k.messageResolver(se, v);
    return ie === null ? ue(se, v) : ie;
  }
  function Me(p, v) {
    return P(() => {
      if (!p)
        return !1;
      const se = U(v) ? v : l.value, ie = U(v) ? [se] : k.localeFallbacker(k, u.value, se);
      for (let Ye = 0; Ye < ie.length; Ye++)
        if (ut(je(ie[Ye], p)))
          return !0;
      return !1;
    }, () => [p], "translate exists", (se) => Reflect.apply(se.te, se, [p, v]), Ha, (se) => ne(se));
  }
  function Te(p) {
    let v = null;
    const se = k.localeFallbacker(k, u.value, l.value);
    for (let ie = 0; ie < se.length; ie++) {
      const Ye = je(se[ie], p);
      if (Ye != null) {
        v = Ye;
        break;
      }
    }
    return v;
  }
  function Ie(p) {
    const v = Te(p);
    return v ?? (t && M ? t.tm(p) || {} : {});
  }
  function Ee(p) {
    return ue(d.value, p) || {};
  }
  function He(p, v) {
    Ge(p) || (o && ft(v), d.value[p] = v, k.messages = d.value);
  }
  function a(p, v) {
    Ge(p) || (d.value[p] = ue(d.value, p) || {}, o && ft(v), St(v, d.value[p]), k.messages = d.value);
  }
  function c(p) {
    return ue(h.value, p) || {};
  }
  function _(p, v) {
    Ge(p) || (h.value[p] = v, k.datetimeFormats = h.value, Bn(k, p, v));
  }
  function x(p, v) {
    Ge(p) || (h.value[p] = de(ue(h.value, p) || {}, v), k.datetimeFormats = h.value, Bn(k, p, v));
  }
  function K(p) {
    return ue(S.value, p) || {};
  }
  function T(p, v) {
    Ge(p) || (S.value[p] = v, k.numberFormats = S.value, Hn(k, p, v));
  }
  function B(p, v) {
    Ge(p) || (S.value[p] = de(ue(S.value, p) || {}, v), k.numberFormats = S.value, Hn(k, p, v));
  }
  zn++, _t(u, () => X(u.value), { deep: !0, flush: "sync" }), t && wt && (_t(t.locale, (p) => {
    i && (l.value = p, k.locale = p, gt(k, l.value, u.value));
  }), _t(t.fallbackLocale, (p) => {
    i && (u.value = p, k.fallbackLocale = u.value, gt(k, l.value, u.value));
  }));
  const Y = {
    id: zn,
    locale: ee,
    fallbackLocale: me,
    get inheritLocale() {
      return i;
    },
    set inheritLocale(p) {
      i = p, p && t && (ee.value = t.locale.value, me.value = t.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(d.value).sort();
    },
    messages: be,
    get modifiers() {
      return $;
    },
    get pluralRules() {
      return N || {};
    },
    get isGlobal() {
      return r;
    },
    get missingWarn() {
      return w;
    },
    set missingWarn(p) {
      w = p, k.missingWarn = w;
    },
    get fallbackWarn() {
      return I;
    },
    set fallbackWarn(p) {
      I = p, k.fallbackWarn = I;
    },
    get fallbackRoot() {
      return M;
    },
    set fallbackRoot(p) {
      M = p;
    },
    get fallbackFormat() {
      return D;
    },
    set fallbackFormat(p) {
      D = p, k.fallbackFormat = D;
    },
    get warnHtmlMessage() {
      return R;
    },
    set warnHtmlMessage(p) {
      R = p, k.warnHtmlMessage = p;
    },
    get escapeParameter() {
      return E;
    },
    set escapeParameter(p) {
      E = p, k.escapeParameter = p;
    },
    t: C,
    getLocaleMessage: Ee,
    setLocaleMessage: He,
    mergeLocaleMessage: a,
    getPostTranslationHandler: g,
    setPostTranslationHandler: f,
    getMissingHandler: b,
    setMissingHandler: A,
    [qa]: Je
  };
  return Y.datetimeFormats = ye, Y.numberFormats = Be, Y.rt = L, Y.te = Me, Y.tm = Ie, Y.d = q, Y.n = O, Y.getDateTimeFormat = c, Y.setDateTimeFormat = _, Y.mergeDateTimeFormat = x, Y.getNumberFormat = K, Y.setNumberFormat = T, Y.mergeNumberFormat = B, Y[Va] = n, Y[en] = xe, Y[tn] = Ue, Y[nn] = Fe, Y;
}
const pn = {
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
function Ga({ slots: e }, t) {
  return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((r, o) => [
    ...r,
    // prettier-ignore
    ...o.type === at ? o.children : [o]
  ], []) : t.reduce((n, r) => {
    const o = e[r];
    return o && (n[r] = o()), n;
  }, z());
}
function no() {
  return at;
}
const Ka = /* @__PURE__ */ sn({
  /* eslint-disable */
  name: "i18n-t",
  props: de({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (e) => fe(e) || !isNaN(e)
    }
  }, pn),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const { slots: n, attrs: r } = t, o = e.i18n || bn({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const s = () => {
        const u = Object.keys(n).filter((S) => S[0] !== "_"), d = z();
        e.locale && (d.locale = e.locale), e.plural !== void 0 && (d.plural = U(e.plural) ? +e.plural : e.plural);
        const h = Ga(t, u);
        return o[en](e.keypath, h, d);
      }, i = de(z(), r), l = U(e.tag) || G(e.tag) ? e.tag : no();
      return G(l) ? Ct(l, i, { default: s }) : Ct(l, i, s());
    };
  }
}), er = Ka;
function Ja(e) {
  return re(e) && !U(e[0]);
}
function ro(e, t, n, r) {
  const { slots: o, attrs: s } = t;
  return () => {
    const i = () => {
      const d = { part: !0 };
      let h = z();
      e.locale && (d.locale = e.locale), U(e.format) ? d.key = e.format : G(e.format) && (U(e.format.key) && (d.key = e.format.key), h = Object.keys(e.format).reduce((I, M) => n.includes(M) ? de(z(), I, { [M]: e.format[M] }) : I, z()));
      const S = r(e.value, d, h);
      let w = [d.key];
      return re(S) ? w = S.map((I, M) => {
        const D = o[I.type], F = D ? D({ [I.type]: I.value, index: M, parts: S }) : [I.value];
        return Ja(F) && (F[0].key = `${I.type}-${M}`), F;
      }) : U(S) && (w = [S]), w;
    }, l = de(z(), s), u = U(e.tag) || G(e.tag) ? e.tag : no();
    return G(u) ? Ct(u, l, { default: i }) : Ct(u, l, i());
  };
}
const Qa = /* @__PURE__ */ sn({
  /* eslint-disable */
  name: "i18n-n",
  props: de({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, pn),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || bn({
      useScope: e.scope,
      __useComponent: !0
    });
    return ro(e, t, Jr, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[nn](...r)
    ));
  }
}), tr = Qa;
function za(e, t) {
  const n = e;
  if (e.mode === "composition")
    return n.__getInstance(t) || e.global;
  {
    const r = n.__getInstance(t);
    return r != null ? r.__composer : e.global.__composer;
  }
}
function Za(e) {
  const t = (i) => {
    const { instance: l, value: u } = i;
    if (!l || !l.$)
      throw _e(ge.UNEXPECTED_ERROR);
    const d = za(e, l.$), h = nr(u);
    return [
      Reflect.apply(d.t, d, [...rr(h)]),
      d
    ];
  };
  return {
    created: (i, l) => {
      const [u, d] = t(l);
      if (wt) {
        const h = to(l.instance.$);
        h.active && (i.__i18nWatcher = h.run(() => _t(d.locale, () => {
          l.instance && l.instance.$forceUpdate();
        })));
      }
      i.__composer = d, i.textContent = u;
    },
    unmounted: (i) => {
      wt && i.__i18nWatcher && (i.__i18nWatcher(), i.__i18nWatcher = void 0, delete i.__i18nWatcher), i.__composer && (i.__composer = void 0, delete i.__composer);
    },
    beforeUpdate: (i, { value: l }) => {
      if (i.__composer) {
        const u = i.__composer, d = nr(l);
        i.textContent = Reflect.apply(u.t, u, [
          ...rr(d)
        ]);
      }
    },
    getSSRProps: (i) => {
      const [l] = t(i);
      return { textContent: l };
    }
  };
}
function nr(e) {
  if (U(e))
    return { path: e };
  if (oe(e)) {
    if (!("path" in e))
      throw _e(ge.REQUIRED_VALUE, "path");
    return e;
  } else
    throw _e(ge.INVALID_VALUE);
}
function rr(e) {
  const { path: t, locale: n, args: r, choice: o, plural: s } = e, i = {}, l = r || {};
  return U(n) && (i.locale = n), fe(o) && (i.plural = o), fe(s) && (i.plural = s), [t, l, i];
}
function ei(e, t, ...n) {
  const r = oe(n[0]) ? n[0] : {};
  (ne(r.globalInstall) ? r.globalInstall : !0) && ([er.name, "I18nT"].forEach((s) => e.component(s, er)), [tr.name, "I18nN"].forEach((s) => e.component(s, tr)), [ar.name, "I18nD"].forEach((s) => e.component(s, ar))), e.directive("t", Za(t));
}
const ti = /* @__PURE__ */ We("global-vue-i18n");
function ni(e = {}) {
  const t = ne(e.globalInjection) ? e.globalInjection : !0, n = /* @__PURE__ */ new Map(), [r, o] = ri(e), s = /* @__PURE__ */ We("");
  function i(h) {
    return n.get(h) || null;
  }
  function l(h, S) {
    n.set(h, S);
  }
  function u(h) {
    n.delete(h);
  }
  const d = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(h, ...S) {
      if (h.__VUE_I18N_SYMBOL__ = s, h.provide(h.__VUE_I18N_SYMBOL__, d), oe(S[0])) {
        const M = S[0];
        d.__composerExtend = M.__composerExtend, d.__vueI18nExtend = M.__vueI18nExtend;
      }
      let w = null;
      t && (w = ui(h, d.global)), ei(h, d, ...S);
      const I = h.unmount;
      h.unmount = () => {
        w && w(), d.dispose(), I();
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
    __getInstance: i,
    // @internal
    __setInstance: l,
    // @internal
    __deleteInstance: u
  };
  return d;
}
function bn(e = {}) {
  const t = mn();
  if (t == null)
    throw _e(ge.MUST_BE_CALL_SETUP_TOP);
  if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__)
    throw _e(ge.NOT_INSTALLED);
  const n = oi(t), r = ai(n), o = eo(t), s = si(e, o);
  if (s === "global")
    return Ba(r, e, o), r;
  if (s === "parent") {
    let u = or(n, t, e.__useComponent);
    return u == null && (u = r), u;
  }
  if (s === "isolated") {
    if (n.mode !== "composition")
      throw _e(ge.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const u = n, d = de({}, e), h = or(n, t);
    d.__root = h || r;
    const S = rn(d);
    return u.__composerExtend && (S[rt] = u.__composerExtend(S)), go() && ur(() => {
      const I = S[rt];
      I && (I(), delete S[rt]);
    }), S;
  }
  const i = n;
  let l = i.__getInstance(t);
  if (l == null) {
    const u = de({}, e);
    "__i18n" in o && (u.__i18n = o.__i18n), r && (u.__root = r), l = rn(u), i.__composerExtend && (l[rt] = i.__composerExtend(l)), i.__setInstance(t, l), li(i, t, l);
  }
  return l;
}
function ri(e, t) {
  const n = fo(), r = n.run(() => rn(e));
  if (r == null)
    throw _e(ge.UNEXPECTED_ERROR);
  return [n, r];
}
function oi(e) {
  const t = ho(e.isCE ? ti : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!t)
    throw _e(e.isCE ? ge.NOT_INSTALLED_WITH_PROVIDE : ge.UNEXPECTED_ERROR);
  return t;
}
function si(e, t) {
  return an(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function ai(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function or(e, t, n = !1) {
  let r = null;
  const o = t.root;
  let s = ii(t, n);
  for (; s != null; ) {
    const i = e;
    if (e.mode === "composition" && (r = i.__getInstance(s)), r != null || o === s)
      break;
    s = s.parent;
  }
  return r;
}
function ii(e, t = !1) {
  return e == null ? null : t && e.vnode.ctx || e.parent;
}
function li(e, t, n) {
  fr(() => {
  }, t), ja(t, () => {
    const r = n;
    e.__deleteInstance(t);
    const o = r[rt];
    o && (o(), delete r[rt]);
  });
}
const ci = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], sr = ["t", "rt", "d", "n", "tm", "te"];
function ui(e, t) {
  const n = /* @__PURE__ */ Object.create(null);
  return ci.forEach((o) => {
    const s = Object.getOwnPropertyDescriptor(t, o);
    if (!s)
      throw _e(ge.UNEXPECTED_ERROR);
    const i = mo(s.value) ? {
      get() {
        return s.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(l) {
        s.value.value = l;
      }
    } : {
      get() {
        return s.get && s.get();
      }
    };
    Object.defineProperty(n, o, i);
  }), e.config.globalProperties.$i18n = n, sr.forEach((o) => {
    const s = Object.getOwnPropertyDescriptor(t, o);
    if (!s || !s.value)
      throw _e(ge.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${o}`, s);
  }), () => {
    delete e.config.globalProperties.$i18n, sr.forEach((o) => {
      delete e.config.globalProperties[`$${o}`];
    });
  };
}
const fi = /* @__PURE__ */ sn({
  /* eslint-disable */
  name: "i18n-d",
  props: de({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, pn),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || bn({
      useScope: e.scope,
      __useComponent: !0
    });
    return ro(e, t, Kr, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[tn](...r)
    ));
  }
}), ar = fi;
Wa();
pa(Hs);
ba(fa);
ga(Zs);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = At();
  e.__INTLIFY__ = !0, Xs(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const Vt = ni({
  globalInjection: !0,
  locale: typeof document > "u" ? "en" : document.documentElement.lang || "en",
  fallbackLocale: "en",
  messages: Oo,
  missingWarn: !1,
  fallbackWarn: !1
});
function H(e, ...t) {
  if (!e) return "";
  const n = typeof document > "u" ? "" : document.documentElement.lang;
  n && Vt.global.locale.value !== n && (Vt.global.locale.value = n);
  const r = Vt.global.t(e, ...t);
  return r !== e ? r : typeof window < "u" && typeof window.gettext == "function" ? window.gettext(e) : e;
}
function tt(e, t) {
  return typeof window > "u" || typeof window.interpolate != "function" || t == null ? e : window.interpolate(e, t, !Array.isArray(t));
}
let oo = {};
function Se(e) {
  return e && e.closest ? e.closest("#commandlist .card") : null;
}
function di(e) {
  const t = document.querySelector("#entity span");
  t && (t.textContent = e);
  const n = document.getElementById("loaddatafile");
  n && (n.value = e);
}
function mi(e, t) {
  const n = document.querySelector("#weekstart1 span");
  n && (n.textContent = e);
  const r = document.getElementById("weekstart");
  r && (r.value = String(t));
}
function pi(e, t) {
  if (e.classList.contains("chck_all")) {
    const n = e.getAttribute("name"), r = n === "alldata" ? "data" : n === "alladmin" ? "admin" : null;
    return r ? (t.querySelectorAll(`.chck_entity[data-tables="${r}"]`).forEach((o) => {
      o.checked = e.checked;
    }), !0) : !1;
  }
  if (e.classList.contains("chck_entity")) {
    const n = e.getAttribute("data-tables"), r = [
      ...t.querySelectorAll(`.chck_entity[data-tables="${n}"]`)
    ], o = t.querySelector(
      `.chck_all[name="${n === "data" ? "alldata" : "alladmin"}"]`
    );
    return o && (o.checked = r.length > 0 && r.every((s) => s.checked)), !0;
  }
  return !1;
}
function ir(e) {
  const t = e.querySelector("#erase");
  if (!t) return;
  const n = e.querySelector(".empty_entity[data-tables='data']:checked") || e.querySelector(".empty_entity[data-tables='admin']:checked") || e.querySelector(".empty_entity[data-tables='archive']:checked");
  t.disabled = !n;
}
function so(e, t, n = /* @__PURE__ */ new Set()) {
  if (n.has(t)) return;
  n.add(t);
  const r = oo[t] || [];
  if (!r.length) return;
  const o = [
    ...e.querySelectorAll(".empty_entity[data-tables='data']")
  ].filter((s) => r.indexOf(s.value) >= 0);
  o.forEach((s) => {
    s.checked = !0;
  }), o.forEach((s) => so(e, s.value, n));
}
function bi(e, t) {
  if (e.classList.contains("empty_all")) {
    const n = e.getAttribute("name"), r = n === "alldata" ? "data" : n === "alladmin" ? "admin" : n === "allhistory" ? "archive" : null;
    return r ? (t.querySelectorAll(`.empty_entity[data-tables="${r}"]`).forEach((o) => {
      o.checked = e.checked;
    }), ir(t), !0) : !1;
  }
  if (e.classList.contains("empty_entity")) {
    const n = e.getAttribute("data-tables"), r = n === "data" ? "alldata" : n === "admin" ? "alladmin" : "allhistory", o = [
      ...t.querySelectorAll(`.empty_entity[data-tables="${n}"]`)
    ], s = t.querySelector(`.empty_all[name="${r}"]`);
    if (s && (s.checked = o.length > 0 && o.every((i) => i.checked)), e.checked && n === "data") {
      const i = e.getAttribute("id") || "";
      so(t, i.substring(6));
    }
    return ir(t), !0;
  }
  return !1;
}
const gi = /^([\w+-.%]+@[\w-.]+\.[A-Za-z]{2,},?)+$/;
function ao(e) {
  const n = [...e.querySelectorAll("[data-email-file]")].filter((u) => u.checked).map((u) => u.getAttribute("data-email-file")), r = e.querySelector("#report");
  r && (r.value = n.join(","));
  const o = e.querySelector("#emails"), s = e.querySelector("#emailreport");
  if (!o || !s) return;
  const i = o.value !== "" && gi.test(o.value);
  o.setAttribute(
    "data-bs-title",
    i ? o.dataset.msgEmpty || "" : o.dataset.msgInvalid || ""
  );
  const l = window.bootstrap && window.bootstrap.Tooltip;
  if (l)
    try {
      if (i) {
        const u = l.getInstance(o);
        u && u.hide();
      } else {
        const u = l.getInstance(o);
        u && u.dispose(), l.getOrCreateInstance(o).show();
      }
    } catch {
    }
  s.disabled = !(n.length > 0 && i);
}
function hi(e, t) {
  if (!t.querySelector("#emails")) return !1;
  const n = t.querySelectorAll("[data-email-file]");
  if (!n.length) return !1;
  if (e.id === "allcheckboxes")
    n.forEach((r) => {
      r.checked = e.checked;
    });
  else if (e.hasAttribute("data-email-file")) {
    const r = t.querySelector("#allcheckboxes");
    r && (r.checked = [...n].every((o) => o.checked));
  } else
    return !1;
  return ao(t), !0;
}
function _i(e, t) {
  if (!t.querySelector("#upload_report")) return !1;
  const n = t.querySelectorAll("[data-upload-file]");
  if (!n.length) return !1;
  if (e.id === "upload_allcheckboxes")
    n.forEach((i) => {
      i.checked = e.checked;
    });
  else if (e.hasAttribute("data-upload-file")) {
    const i = t.querySelector("#upload_allcheckboxes");
    i && (i.checked = [...n].every((l) => l.checked));
  } else
    return !1;
  const r = [...n].filter((i) => i.checked).map((i) => i.getAttribute("data-upload-file")), o = t.querySelector("#upload_report");
  o && (o.value = r.join(","));
  const s = t.querySelector("#uploadreport");
  return s && (s.disabled = r.length === 0), !0;
}
function ot(e) {
  const t = document.getElementById("scenariotoast");
  if (!t) return;
  t.style.position = "absolute", t.style.left = "50%", t.style.zIndex = "1";
  const n = t.querySelector("span");
  n && (n.textContent = e);
  const r = window.bootstrap && window.bootstrap.Toast;
  if (r)
    try {
      r.getOrCreateInstance(t, { delay: 5e3 }).show();
    } catch {
    }
}
function Bt(e) {
  return !e || e === "default" ? "" : `/${e}`;
}
function io(e, t) {
  const n = new URLSearchParams();
  for (const [r, o] of Object.entries(t))
    o != null && n.append(r, o);
  return fetch(e, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": nt()
    },
    body: n
  });
}
async function lr(e, t, n) {
  const r = t && t.prefix || "", o = await io(
    `${r}/execute/scenario_${e}/`,
    {}
  ).catch(() => null);
  if (o && o.status === 401) {
    window.location.reload();
    return;
  }
  o && o.ok ? (ot(`Launched ${e} scenario task`), n && n(), lo(t)) : ot(`An error occurred while ${e}ing scenario`);
}
const yi = 1800 * 1e3, we = /* @__PURE__ */ new Map(), ht = /* @__PURE__ */ new Set();
let on = 0;
async function kt(e) {
  try {
    const t = await Lo("/spa/api/bootstrap/?menu=1", e);
    if (t && t.scenario)
      return e.scenario = t.scenario, !0;
  } catch {
  }
  return !1;
}
function lo(e, t = 3) {
  on = t, kt(e).catch(() => {
  });
}
async function Ei(e, t) {
  try {
    const n = await fetch(
      `${e || ""}/execute/api/status/?id=${encodeURIComponent(t)}`,
      {
        method: "GET",
        credentials: "same-origin",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          "X-CSRFToken": nt()
        }
      }
    );
    if (!n.ok) return { httpError: n.status };
    const r = await n.json();
    return r && (r[t] || r[String(t)]) || null;
  } catch {
    return null;
  }
}
async function jt(e, t) {
  let n = null;
  try {
    n = await io(`${e}/execute/api/scenario_copy/`, t);
  } catch {
    return { error: "Request failed" };
  }
  if (n.status === 401)
    return window.location.reload(), { error: "Session expired" };
  try {
    const r = await n.json();
    if (r && r.taskid) return { taskid: r.taskid };
    if (r && r.message) return { message: r.message };
  } catch {
  }
  return {};
}
function cr(e, t, n) {
  const r = e && e.prefix || "", o = n === void 0 ? `${r}/execute/downloadfromfolder/${t}/` : `${r}/execute/downloadfromfolder/${t}/${encodeURIComponent(n)}/`;
  window.open(o, "_blank");
}
function Si(e = {}) {
  const t = pr(), { onDataChanged: n, onCommandsChanged: r } = e, o = dr({
    visible: !1,
    title: "",
    message: "",
    type: "info",
    confirmMode: !1,
    resolve: null
  });
  function s(g, f, b = "error") {
    o.title = g, o.message = f, o.type = b, o.confirmMode = !1, o.resolve = null, o.visible = !0;
  }
  function i(g, f) {
    return new Promise((b) => {
      o.title = g, o.message = f, o.type = "warning", o.confirmMode = !0, o.resolve = b, o.visible = !0;
    });
  }
  function l(g) {
    if (o.visible = !1, o.resolve) {
      const f = o.resolve;
      o.resolve = null, f(!!g);
    }
  }
  async function u(g) {
    try {
      r && await r();
    } catch {
    }
    await kt(t);
    for (const f of g)
      f.status === "Done" ? ot(
        f.destination ? `${f.verb} finished: ${f.destination}` : `${f.verb} finished`
      ) : s(
        H("Error"),
        f.message || `${f.verb} failed`,
        "error"
      );
  }
  function d(g, f) {
    return g ? (we.set(g, { ...f, launchedAt: Date.now() }), !0) : !1;
  }
  function h(g) {
    if (on > 0) {
      on -= 1;
      try {
        r && r();
      } catch {
      }
      kt(t).catch(() => {
      });
    }
    if (we.size === 0) return;
    const f = Date.now();
    for (const [C, L] of [...we])
      f - L.launchedAt > yi && we.delete(C);
    if (we.size === 0) return;
    const b = g && g.rows || [], A = g && g.lastcompleted || 0, P = [];
    for (const [C, L] of [...we]) {
      const q = b.find((V) => String(V.id) === String(C)), O = q && q.status;
      O === "Done" || O === "Failed" || O === "Canceled" ? P.push({ taskid: C, status: O, message: q.message, ...L }) : !q && A && Number(C) === Number(A) ? P.push({ taskid: C, status: "Done", ...L }) : !q && !ht.has(C) && (ht.add(C), Ei(L.base, C).then(
        (V) => {
          if (ht.delete(C), !!we.has(C) && V) {
            if (V.httpError === 401) {
              window.location.reload();
              return;
            }
            if (V.httpError) {
              we.delete(C), r && r(), kt(t).catch(() => {
              });
              return;
            }
            (V.status === "Done" || V.status === "Failed" || V.status === "Canceled") && (we.delete(C), u([
              {
                taskid: C,
                status: V.status,
                message: V.message,
                ...L
              }
            ]));
          }
        },
        () => ht.delete(C)
      ));
    }
    if (P.length) {
      for (const C of P) we.delete(C.taskid);
      u(P);
    }
  }
  function S() {
    return {
      url: `${t && t.prefix || ""}/execute/launch/importworkbook/`,
      success(f) {
        const b = document.getElementById("uploadResponse");
        b && (b.innerHTML = f, b.getAttribute("data-scrolled") !== "true" && (b.scrollTop = b.scrollHeight - b.clientHeight));
        const A = document.getElementById("cancelbutton");
        A && (A.textContent = H("Close"));
        const P = document.getElementById("importbutton");
        P && (P.style.display = "none");
        const C = document.getElementById("animatedcog");
        C && (C.style.visibility = "hidden");
        const L = document.getElementById("cancelimportbutton");
        L && (L.style.display = "none");
        const q = document.getElementById("copytoclipboard");
        q && document.queryCommandSupported && document.queryCommandSupported("copy") && (q.style.display = ""), n && n();
      },
      xhrFields: {
        onprogress(f) {
          const b = document.getElementById("uploadResponse");
          if (!b || !f.currentTarget) return;
          b.innerHTML = f.currentTarget.response;
          const A = b.querySelectorAll(".recordcount"), P = A[A.length - 1], C = b.querySelectorAll("[data-cnt]"), L = C[C.length - 1];
          P && L && (P.textContent = tt(H("%s records processed"), [
            L.getAttribute("data-cnt")
          ])), b.getAttribute("data-scrolled") !== "true" && (b.setAttribute("data-scrolled", b.scrollHeight - b.clientHeight), b.scrollTop = b.scrollHeight - b.clientHeight);
        }
      },
      error(f) {
        if (f && f.status == 401) {
          window.location.reload();
          return;
        }
        const b = document.getElementById("cancelimportbutton");
        b && (b.style.display = "none");
        const A = document.getElementById("copytoclipboard");
        A && (A.style.display = "");
        const P = document.getElementById("animatedcog");
        P && (P.style.visibility = "hidden");
        const C = document.getElementById("uploadResponse");
        C && (C.scrollTop = C.scrollHeight);
      }
    };
  }
  async function w(g, f) {
    if (!f || !f.length) return;
    const b = g.querySelector("#fileuploadform"), A = g.querySelector("#fileuploadlabel"), P = g.querySelector("#fileuploadmsg1"), C = g.querySelector("#fileuploadmsg2"), L = g.querySelector("#fileuploadmsg3"), q = new FormData(b || void 0);
    if (b) {
      const O = b.querySelector("#fileupload");
      O && O.files && O.files.length && q.delete("fileupload");
    }
    for (const O of f) q.append(O.name, O);
    if (A && A.classList.add("d-none"), f.length === 1 && P) {
      const O = P.querySelector("span");
      O && (O.textContent = tt(H("Uploading file %s"), [
        f[0].name
      ])), P.classList.remove("d-none");
    } else if (C) {
      const O = C.querySelector("span");
      O && (O.textContent = tt(H("Uploading %s files"), [
        f.length
      ])), C.classList.remove("d-none");
    }
    try {
      const O = t && t.prefix || "", V = await fetch(`${O}/execute/uploadtofolder/0/`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "X-CSRFToken": nt() },
        body: q
      });
      if (!V.ok) {
        const he = await V.text().catch(() => "");
        throw new Error(he || `Request failed (${V.status})`);
      }
      window.location.reload();
    } catch (O) {
      if (P && P.classList.add("d-none"), C && C.classList.add("d-none"), L) {
        const V = L.querySelector("span");
        V && (V.innerHTML = O && O.message || ""), L.classList.remove("d-none");
      }
      A && A.classList.remove("d-none");
    }
  }
  function I(g, f) {
    const b = g.closest(".row"), A = b && b.getAttribute("data-file");
    A && f.querySelectorAll(`[data-file="${CSS.escape(A)}"]`).forEach((P) => P.classList.toggle("d-none"));
  }
  function M(g) {
    const f = g.querySelector(".add-export-extension"), b = g.querySelector(".add-export-type");
    if (!f || !b) return;
    const A = f.textContent.trim(), P = A === ".json" || A === ".json.gz", C = b.nextElementSibling ? b.nextElementSibling.querySelector('[data-value="report"]') : null, L = C && C.closest("li");
    L && L.classList.toggle("d-none", P), P && b.getAttribute("data-value") === "report" && (b.textContent = "SQL query", b.setAttribute("data-value", "sql"), D(b));
  }
  function D(g) {
    const f = g.getAttribute("data-value"), b = g.closest(".col");
    b && b.querySelectorAll(".optional").forEach((A) => {
      A.classList.toggle(
        "d-none",
        A.getAttribute("data-type") !== f
      );
    });
  }
  function F(g) {
    const f = g.closest(".dropdown"), b = f && f.querySelector(".dropdown-toggle");
    return b ? (b.textContent = g.textContent, b.setAttribute("data-value", g.getAttribute("data-value")), b) : null;
  }
  function m(g, f) {
    const b = g.querySelector(f);
    return b ? b.getAttribute("data-value") : null;
  }
  async function y(g) {
    const f = g.closest(".row");
    if (!f) return;
    const b = f.querySelector(".add-export-name"), A = f.querySelector(".add-export-extension"), P = {
      name: (b ? b.value : "") + (A ? A.textContent : ""),
      type: m(f, ".add-export-type")
    };
    if (f.getAttribute("data-file") !== "adding-a-new-export" && (P.currentname = f.getAttribute("data-file")), P.type === "sql") {
      const C = f.querySelector(".add-export-sql");
      P.sql = C ? C.value : "";
    } else if (P.type === "report") {
      P.report = m(f, ".add-export-report"), P.bucket = m(f, ".add-export-bucket");
      const C = f.querySelector(".add-export-horizon");
      P.horizon = C ? C.value : "", P.horizonbucket = m(f, ".add-export-horizonbucket");
    } else P.type === "customreport" && (P.report = m(f, ".add-export-customreport"));
    try {
      await Rt("/execute/exports/", P, t), window.location.reload();
    } catch (C) {
      s(
        H("Error"),
        C && C.detail || String(C && C.message || C),
        "error"
      );
    }
  }
  async function R(g) {
    const f = g.closest(".row"), b = f && f.getAttribute("data-file");
    if (b)
      try {
        await Rt("/execute/exports/", { delete: b }, t), window.location.reload();
      } catch (A) {
        s(
          H("Error"),
          A && A.detail || String(A && A.message || A),
          "error"
        );
      }
  }
  async function E(g, f) {
    const b = f === void 0;
    if (await i(
      H("Delete file"),
      b ? H("You are about to delete all files") : tt(H("You are about to delete file %s"), [f])
    ))
      try {
        const P = t && t.prefix || "", L = await fetch(
          `${P}/execute/deletefromfolder/${g}/${encodeURIComponent(b ? "AllFiles" : f)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": nt()
            }
          }
        );
        if (L.status === 401) {
          window.location.reload();
          return;
        }
        if (!L.ok) throw new Error(await L.text().catch(() => ""));
        window.location.reload();
      } catch {
      }
  }
  function $(g) {
    return String(g || "").split(" ").map((f) => f.trim()).filter(Boolean).map((f) => {
      const b = f.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
      return b ? Number(b[1]) * 3600 + Number(b[2]) * 60 + Number(b[3] || 0) : -1;
    }).filter((f) => f >= 0 && f < 86400).sort((f, b) => f - b);
  }
  function N(g) {
    const f = (C) => {
      const L = g.querySelector(C);
      return L ? L.value : "";
    }, b = (C) => {
      const L = g.querySelector(C);
      return L ? L.checked : !1;
    }, A = [...g.querySelectorAll(".data-task")].flatMap((C) => {
      const L = C.querySelector("[data-field='task-name']"), q = L && L.getAttribute("data-value");
      if (!q) return [];
      const O = C.querySelector("[data-field='task-arguments']"), V = C.querySelector("[data-field='task-abort-on-failure']");
      return [
        {
          name: q,
          arguments: O ? O.value : "",
          abort_on_failure: V ? V.checked : !1
        }
      ];
    }), P = g.querySelector("[data-field='task-timezone']");
    return {
      name: f("[data-field='name']"),
      oldname: g.getAttribute("data-schedule-name") || "",
      email_failure: f("[data-field='email_failure']"),
      email_success: f("[data-field='email_success']"),
      timezone: P ? P.textContent.trim() : "",
      data: {
        starttime: $(f("[data-field='starttime']")),
        monday: b("[data-field='monday']"),
        tuesday: b("[data-field='tuesday']"),
        wednesday: b("[data-field='wednesday']"),
        thursday: b("[data-field='thursday']"),
        friday: b("[data-field='friday']"),
        saturday: b("[data-field='saturday']"),
        sunday: b("[data-field='sunday']"),
        tasks: A
      }
    };
  }
  async function k(g, f) {
    const b = g.closest("[data-schedule-name]");
    if (!b) return;
    const A = N(b);
    try {
      const P = await Rt(
        "/execute/scheduletasks/",
        A,
        t
      ), C = typeof P == "string" ? P : "";
      if (A.oldname === "") {
        const L = f.querySelector("#scheduledtask_headertemplate");
        if (L) {
          const q = L.cloneNode(!0);
          q.removeAttribute("id"), q.setAttribute("data-schedule-name", A.name);
          const O = q.querySelector("[data-field='name']");
          O && (O.textContent = A.name);
          const V = q.querySelector("[data-field='next-run']");
          V && (V.textContent = C);
          const he = q.querySelector("input[name='schedule']");
          he && (he.value = A.name), b.parentElement.insertBefore(q, b), q.classList.remove("d-none");
        }
      } else {
        const L = b.previousElementSibling;
        if (L) {
          const q = L.querySelector("[data-field='name']");
          q && (q.textContent = A.name);
          const O = L.querySelector("[data-field='next-run']");
          O && (O.textContent = C);
          const V = L.querySelector("input[name='schedule']");
          V && (V.value = A.name), L.setAttribute("data-schedule-name", A.name), L.classList.remove("d-none");
        }
      }
      b.setAttribute("data-schedule-name", A.name), b.classList.add("d-none");
    } catch (P) {
      if (P && P.status === 401) {
        window.location.reload();
        return;
      }
      s(
        H("Error"),
        P && P.detail || String(P && P.message || P),
        "error"
      );
    }
  }
  function j(g) {
    const f = g.target;
    if (!f || !f.closest) return;
    const b = f.closest("#entityul a");
    if (b) {
      di(b.textContent.trim());
      return;
    }
    const A = f.closest("#weekstartul a");
    if (A) {
      const T = A.parentElement, B = T && T.parentElement ? [...T.parentElement.children] : [];
      mi(A.textContent.trim(), B.indexOf(T));
      return;
    }
    const P = f.closest('[data-action="set-dropdown-value"]');
    if (P) {
      g.preventDefault(), F(P);
      return;
    }
    const C = f.closest('[data-action="set-export-type"]');
    if (C) {
      g.preventDefault();
      const T = F(C);
      T && D(T);
      return;
    }
    const L = f.closest(
      '[data-action="set-export-extension"]'
    );
    if (L) {
      g.preventDefault();
      const T = Se(L), B = L.closest(".col"), Y = B && B.querySelector(".add-export-extension");
      Y && (Y.textContent = L.getAttribute("data-extension")), B ? M(B) : T && T.querySelectorAll(".col").forEach(M);
      return;
    }
    const q = f.closest('[data-action="import-workbook"]');
    if (q) {
      g.preventDefault(), window.import_show && window.import_show(
        q.getAttribute("data-title") || "",
        null,
        !0,
        S()
      );
      return;
    }
    const O = f.closest('[data-action="toggle-export"]');
    if (O) {
      const T = Se(O);
      T && I(O, T);
      return;
    }
    const V = f.closest('[data-action="save-export"]');
    if (V) {
      g.preventDefault(), Se(V) && y(V);
      return;
    }
    const he = f.closest('[data-action="delete-export"]');
    if (he) {
      g.preventDefault(), R(he);
      return;
    }
    const Re = f.closest('[data-action="download-export"]');
    if (Re) {
      cr(
        t,
        Re.getAttribute("data-folder") || "1",
        Re.getAttribute("data-file") || void 0
      );
      return;
    }
    const xe = f.closest(
      '[data-action="delete-export-file"]'
    );
    if (xe) {
      const T = xe.hasAttribute("data-all");
      E(
        xe.getAttribute("data-folder") || "1",
        T ? void 0 : xe.getAttribute("data-file")
      );
      return;
    }
    const Fe = f.closest('[data-action="download-import"]');
    if (Fe) {
      cr(
        t,
        Fe.getAttribute("data-folder") || "0",
        Fe.getAttribute("data-file") || void 0
      );
      return;
    }
    const Ue = f.closest('[data-action="delete-import"]');
    if (Ue) {
      const T = Ue.hasAttribute("data-all"), B = T ? void 0 : Ue.getAttribute("data-file"), Y = T ? H("You are about to delete all files") : tt(H("You are about to delete file %s"), [B || ""]);
      i(H("Delete file"), Y).then((p) => {
        if (!p) return;
        const v = t && t.prefix || "", se = T ? "AllFiles" : B;
        fetch(
          `${v}/execute/deletefromfolder/${Ue.getAttribute("data-folder") || "0"}/${encodeURIComponent(se)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": nt()
            }
          }
        ).then(
          (ie) => {
            ie.status, window.location.reload();
          },
          () => {
          }
        );
      });
      return;
    }
    const Je = f.closest('[data-action="edit-schedule"]');
    if (Je) {
      g.preventDefault();
      const T = Je.closest("[data-schedule-name]");
      T && (T.classList.add("d-none"), T.nextElementSibling && T.nextElementSibling.classList.remove("d-none"));
      return;
    }
    const je = f.closest('[data-action="close-schedule"]');
    if (je) {
      g.preventDefault();
      const T = je.closest("[data-schedule-name]");
      if (!T) return;
      !T.getAttribute("data-schedule-name") && !T.getAttribute("id") ? T.remove() : T.getAttribute("data-schedule-name") && (T.classList.add("d-none"), T.previousElementSibling && T.previousElementSibling.classList.remove("d-none"));
      return;
    }
    const Me = f.closest('[data-action="delete-schedule"]');
    if (Me) {
      g.preventDefault();
      const T = Me.closest("[data-schedule-name]");
      if (!T) return;
      const B = T.getAttribute("data-schedule-name") || "";
      Et(
        "/execute/scheduletasks/",
        { method: "DELETE", body: JSON.stringify({ name: B }) },
        t
      ).then(
        () => {
          T.previousElementSibling && T.previousElementSibling.remove(), T.remove();
        },
        (Y) => {
          if (Y && Y.status === 401) {
            window.location.reload();
            return;
          }
          s(
            H("Error"),
            Y && Y.detail || String(Y && Y.message || Y),
            "error"
          );
        }
      );
      return;
    }
    const Te = f.closest('[data-action="add-schedule"]');
    if (Te) {
      g.preventDefault();
      const T = Se(Te), B = T && T.querySelector("#scheduledtask_template"), Y = Te.closest(".row");
      if (B && Y) {
        const p = B.cloneNode(!0);
        p.removeAttribute("id"), Y.parentElement.insertBefore(p, Y), p.classList.remove("d-none");
      }
      return;
    }
    const Ie = f.closest('[data-action="delete-task"]');
    if (Ie) {
      g.preventDefault();
      const T = Ie.closest(".data-task");
      T && T.remove();
      return;
    }
    const Ee = f.closest('[data-action="move-task-down"]') || f.closest('[data-action="move-task-up"]');
    if (Ee) {
      g.preventDefault();
      const T = Ee.closest(".data-task");
      if (!T) return;
      Ee.hasAttribute("data-action") && Ee.getAttribute("data-action") === "move-task-down" ? T.nextElementSibling && T.nextElementSibling.after(T) : T.previousElementSibling && T.previousElementSibling.before(T);
      return;
    }
    const He = f.closest('[data-action="add-task"]');
    if (He) {
      g.preventDefault();
      const T = Se(He), B = T && T.querySelector("#scheduledtask_tasktemplate"), Y = He.closest(".row");
      if (B && Y) {
        const p = B.cloneNode(!0);
        p.removeAttribute("id"), Y.parentElement.insertBefore(p, Y), p.classList.remove("d-none");
      }
      return;
    }
    const a = f.closest('[data-action="save-schedule"]');
    if (a) {
      g.preventDefault();
      const T = Se(a);
      T && k(a, T);
      return;
    }
    const c = f.closest(".scenariocopy");
    if (c) {
      g.preventDefault();
      const T = c.getAttribute("data-source"), B = c.getAttribute("data-bs-target"), Y = Bt(T);
      jt(Y, {
        copy: 1,
        source: T,
        destination: B,
        dumpfile: c.getAttribute("dumpfile")
      }).then((p) => {
        ot("Launched copy task"), p && p.taskid ? d(p.taskid, { verb: "Copy", destination: B, base: Y }) : r && r();
      });
      return;
    }
    const _ = f.closest(".scenariorelease");
    if (_) {
      g.preventDefault();
      const T = _.getAttribute("data-bs-target"), B = Bt(T);
      jt(B, {
        release: 1,
        database: T
      }).then((Y) => {
        if (Y && Y.error && Y.error !== "Session expired") {
          s(H("Error"), Y.error, "error");
          return;
        }
        ot("Launched releasing task"), B === (t.prefix || "") ? window.location.href = "/" : (r && r(), lo(t, 12));
      });
      return;
    }
    const x = f.closest(".scenariopromote");
    if (x) {
      g.preventDefault();
      const T = x.getAttribute("data-source"), B = x.getAttribute("data-bs-target"), Y = Bt(T);
      jt(Y, {
        promote: 1,
        source: T,
        destination: B
      }).then((p) => {
        ot("Launched promotion task"), p && p.taskid ? d(p.taskid, {
          verb: "Promote",
          destination: B,
          base: Y
        }) : r && r();
      });
      return;
    }
    const K = f.closest(".scenario_theme");
    if (K) {
      g.preventDefault();
      const T = Se(K), B = K.closest("[data-bs-target]"), Y = B && B.getAttribute("data-bs-target");
      Et(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            scenario: Y || "",
            theme: K.getAttribute("data-theme") || ""
          })
        },
        t
      ).then(
        () => {
          if (T) {
            const p = T.querySelector(
              `[data-bs-target="${Y}"] .dropdown-toggle`
            );
            p && (p.textContent = K.getAttribute("data-theme"));
          }
          t.database === Y && window.location.reload();
        },
        () => {
        }
      );
      return;
    }
    if (f.closest("#addScenarioBtn")) {
      g.preventDefault(), lr("add", t, r);
      return;
    }
    f.closest("#removeScenarioBtn") && (g.preventDefault(), lr("delete", t, r));
  }
  function Z(g) {
    const f = g.target;
    if (!f) return;
    if (f.id === "loaddatacb2") {
      const A = document.getElementById("emptyvar");
      A && (A.value = f.checked);
      return;
    }
    if (f.id === "loaddatacb1") {
      const A = document.getElementById("regeneratevar");
      A && (A.value = f.checked);
      return;
    }
    if (f.id === "fileupload") {
      const A = Se(f);
      A && w(A, f.files);
      return;
    }
    if (f.classList && f.classList.contains("scenariolabel")) {
      Et(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            update: 1,
            scenario: f.getAttribute("data-bs-target") || "",
            description: f.value || ""
          })
        },
        t
      ).catch(() => {
      });
      return;
    }
    const b = Se(f);
    b && (pi(f, b) || bi(f, b) || hi(f, b) || _i(f, b));
  }
  function ee(g) {
    const f = g.target;
    if (!f || f.id !== "emails") return;
    const b = Se(f);
    b && b.querySelector("[data-email-file]") && ao(b);
  }
  function J(g) {
    const f = g.target;
    !f || f.tagName !== "FORM" || g.defaultPrevented || f.action.includes("/execute/launch/exportworkbook/") || (g.preventDefault(), fetch(f.action, {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "X-Requested-With": "XMLHttpRequest",
        "X-CSRFToken": nt()
      },
      body: new FormData(f, g.submitter || void 0)
    }).then(async (b) => {
      if (b.status === 401) {
        window.location.reload();
        return;
      }
      if (!b.ok)
        throw new Error(
          await b.text().catch(() => `Request failed (${b.status})`)
        );
      n && n(), r && r();
    }).catch(
      (b) => s(H("Error"), b && b.message || String(b), "error")
    ));
  }
  function X(g) {
    const f = g.target;
    !f || !f.closest || f.closest(".drophere") && g.preventDefault();
  }
  function me(g) {
    const f = g.target;
    if (!f || !f.closest) return;
    const b = f.closest(".drophere");
    if (!b) return;
    g.preventDefault();
    const A = b.querySelector("#addfiles2import");
    A && A.classList.add("bg-info");
  }
  function be(g) {
    const f = g.target;
    if (!f || !f.closest) return;
    const b = f.closest(".drophere");
    if (!b) return;
    const A = b.querySelector("#addfiles2import");
    A && A.classList.remove("bg-info");
  }
  function ye(g) {
    const f = g.target;
    if (!f || !f.closest) return;
    const b = f.closest(".drophere");
    if (!b) return;
    g.preventDefault(), g.stopPropagation();
    const A = Se(b), P = b.querySelector("#addfiles2import");
    P && P.classList.remove("bg-info"), A && g.dataTransfer && g.dataTransfer.files && w(A, g.dataTransfer.files);
  }
  function Be(g) {
    oo = g && typeof g == "object" ? g : {};
  }
  return {
    dialog: o,
    closeDialog: l,
    onCommandClick: j,
    onCommandChange: Z,
    onCommandInput: ee,
    onCommandSubmit: J,
    onGridData: h,
    onCommandDragOver: X,
    onCommandDragEnter: me,
    onCommandDragLeave: be,
    onCommandDrop: ye,
    setModelDependencies: Be
  };
}
const ki = { class: "modal-content" }, Ci = { class: "modal-header" }, vi = { class: "modal-title" }, wi = {
  key: 0,
  class: "mb-3"
}, Li = { class: "mb-0" }, Ti = {
  key: 1,
  class: "mt-3"
}, Ii = { class: "modal-footer justify-content-between" }, Ai = {
  key: 0,
  class: "modal-backdrop fade show"
}, Ni = {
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
  setup(e, { emit: t }) {
    const n = e, r = t, o = Ze({
      get: () => n.modelValue,
      set: (l) => r("update:modelValue", l)
    }), s = () => {
      o.value = !1, r("close");
    }, i = (l) => {
      l.target === l.currentTarget && s();
    };
    return (l, u) => (le(), ce("div", null, [
      it(gn, { name: "modal-fade" }, {
        default: vt(() => [
          o.value ? (le(), ce("div", {
            key: 0,
            class: "modal fade show",
            style: { display: "block", "z-index": "10000" },
            tabindex: "-1",
            role: "dialog",
            onClick: i
          }, [
            ae("div", {
              class: mr(["modal-dialog", { "modal-dialog-centered": e.centered }])
            }, [
              ae("div", ki, [
                ae("div", Ci, [
                  ae("h5", vi, ke(e.title), 1),
                  e.closable ? (le(), ce("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: s
                  })) : $e("", !0)
                ]),
                ae("div", {
                  class: "modal-body",
                  style: yo(
                    e.scrollable ? { maxHeight: "350px", overflow: "auto" } : null
                  )
                }, [
                  e.message ? (le(), ce("div", wi, [
                    ae("p", Li, ke(e.message), 1)
                  ])) : $e("", !0),
                  e.details ? (le(), ce("div", Ti, ke(e.details), 1)) : $e("", !0),
                  hn(l.$slots, "content")
                ], 4),
                ae("div", Ii, [
                  hn(l.$slots, "actions", {}, () => [
                    u[0] || (u[0] = ae("div", null, null, -1)),
                    ae("button", {
                      type: "button",
                      class: "btn btn-primary",
                      onClick: s
                    }, " Close ")
                  ])
                ])
              ])
            ], 2)
          ])) : $e("", !0)
        ]),
        _: 3
      }),
      it(gn, { name: "modal-backdrop-fade" }, {
        default: vt(() => [
          o.value ? (le(), ce("div", Ai)) : $e("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, Oi = {
  key: 0,
  class: "text-center mt-5"
}, Di = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Pi = {
  class: "row",
  id: "tasks"
}, Ri = { class: "col" }, xi = {
  key: 0,
  class: "row mb-2",
  id: "commandlist"
}, Fi = { class: "col-12" }, Ui = ["data-widget"], Mi = ["onClick"], Yi = { class: "fs-5 me-auto card-title" }, $i = ["onClick"], Wi = ["data-task", "innerHTML"], qi = { class: "d-flex gap-2 w-100" }, Vi = {
  __name: "ExecuteView",
  setup(e) {
    function t(C, L, q) {
      const O = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + q.id + ")'>" + H("Cancel") + "</button>";
      return C === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + H("failed") + "</span>" : C === "Waiting" ? H("waiting") + "&nbsp;&nbsp;" + O : C === "Done" ? H("done") : C === "Canceled" ? H("canceled") : q.cancelable === "True" || q.cancelable === !0 ? C + "&nbsp;&nbsp;" + O : C;
    }
    function n(C) {
      window.jQuery.ajax({
        url: C,
        type: "POST",
        error: window.ajaxerror || function() {
        }
      });
    }
    function r(C, L, q) {
      if (typeof C > "u" || C === null) return "";
      const O = q.id, V = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
      return q.name === "backup" ? "<a " + V + ' href="' + window.url_prefix + "/execute/logdownload/" + O + '/">' + H("download") + "</a>&nbsp;<a " + V + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + O + `/')">` + H("Delete") + "</a>" : "<a " + V + ' href="' + window.url_prefix + "/execute/logfrepple/" + O + '/">' + H("view") + "</a>";
    }
    function o(C) {
      const L = tt(H("You are about to cancel task %s"), [C]);
      window.confirm(L) && window.jQuery.ajax({
        url: window.url_prefix + "/execute/cancel/" + C + "/",
        type: "POST",
        success: () => window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]),
        error: (q) => {
          q.status === 401 ? window.location.reload() : window.alert(q.responseText);
        }
      });
    }
    function s() {
      return { globals: { status: t, logbutton: r, cancelTask: o, deletebutton: n } };
    }
    Eo(To, s);
    const i = pr(), {
      dialog: l,
      closeDialog: u,
      onCommandClick: d,
      onCommandChange: h,
      onCommandInput: S,
      onCommandSubmit: w,
      onGridData: I,
      onCommandDragOver: M,
      onCommandDragEnter: D,
      onCommandDragLeave: F,
      onCommandDrop: m,
      setModelDependencies: y
    } = Si({
      onDataChanged: f,
      onCommandsChanged: ye
    }), { meta: R, loading: E, error: $, isNotFound: N, reload: k, origin: j, search: Z } = Io(["grid"]), ee = yt({ column1: [], column2: [] }), J = dr({}), X = yt(!0), me = yt(!1);
    let be = null;
    async function ye() {
      try {
        const C = await Et("/spa/api/execute/", {}, i);
        ee.value = {
          column1: C.column1 || [],
          column2: C.column2 || []
        }, y(C.models || {}), me.value = ee.value.column1.length === 0 && ee.value.column2.length === 0;
        for (const L of ["column1", "column2"])
          for (const q of ee.value[L])
            q.name in J || (J[q.name] = !!q.collapsed);
      } catch {
      }
    }
    function Be(C) {
      J[C.name] = !J[C.name];
    }
    function g(C) {
      window.open("/static/doc/" + C);
    }
    function f() {
      window.jQuery("#grid").length && window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]);
    }
    function b() {
      A(), be = setInterval(f, 5e3), X.value = !0;
    }
    function A() {
      be && clearInterval(be), be = null, X.value = !1;
    }
    function P() {
      X.value ? A() : b();
    }
    return fr(async () => {
      await ye(), b();
    }), So(A), (C, L) => {
      const q = ko("tooltip");
      return le(), ce("div", null, [
        W(E) ? (le(), ce("div", Oi, [...L[14] || (L[14] = [
          ae("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : W(N) ? (le(), Co(W(Ao), { key: 1 })) : W($) ? (le(), ce("div", Di, [
          vo(ke(W(H)("Failed to load this report.")) + " ", 1),
          ae("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: L[0] || (L[0] = _n((...O) => W(k) && W(k)(...O), ["prevent"]))
          }, ke(W(H)("Retry")), 1)
        ])) : W(R) ? (le(), ce(at, { key: 3 }, [
          it(W(No), {
            meta: W(R),
            origin: W(j),
            search: W(Z),
            onGridData: W(I)
          }, {
            "toolicons-extra": vt(() => [
              yn((le(), ce("button", {
                class: "btn btn-sm btn-primary me-1",
                id: "autorefresh",
                type: "button",
                onClick: P
              }, [
                ae("span", {
                  class: mr(["fa", X.value ? "fa-pause" : "fa-refresh"])
                }, null, 2)
              ])), [
                [q, W(ze)(W(H)("autorefresh"))]
              ])
            ]),
            _: 1
          }, 8, ["meta", "origin", "search", "onGridData"]),
          ae("div", Pi, [
            ae("div", Ri, [
              ae("h1", null, ke(W(ze)(W(H)("launch tasks"))), 1)
            ])
          ]),
          me.value ? (le(), ce("div", xi, [
            ae("div", Fi, ke(W(H)("Sorry, You don't have any execute permissions...")), 1)
          ])) : (le(), ce("div", {
            key: 1,
            class: "row mb-2",
            id: "commandlist",
            onClick: L[1] || (L[1] = (...O) => W(d) && W(d)(...O)),
            onChange: L[2] || (L[2] = (...O) => W(h) && W(h)(...O)),
            onInput: L[3] || (L[3] = (...O) => W(S) && W(S)(...O)),
            onSubmit: L[4] || (L[4] = (...O) => W(w) && W(w)(...O)),
            onDragover: L[5] || (L[5] = (...O) => W(M) && W(M)(...O)),
            onDragenter: L[6] || (L[6] = (...O) => W(D) && W(D)(...O)),
            onDragleave: L[7] || (L[7] = (...O) => W(F) && W(F)(...O)),
            onDrop: L[8] || (L[8] = (...O) => W(m) && W(m)(...O))
          }, [
            (le(), ce(at, null, En(["column1", "column2"], (O) => ae("div", {
              key: O,
              class: "col-lg-6 col-12 widget-list"
            }, [
              (le(!0), ce(at, null, En(ee.value[O], (V) => (le(), ce("div", {
                key: V.name,
                class: "card mb-2 widget",
                "data-widget": V.name
              }, [
                ae("div", {
                  class: "card-header d-flex align-items-center",
                  role: "button",
                  onClick: (he) => Be(V)
                }, [
                  ae("h5", Yi, ke(W(ze)(V.title)), 1),
                  V.help_url ? (le(), ce("span", {
                    key: 0,
                    class: "fa fa-question align-middle w-auto me-2",
                    onClick: _n((he) => g(V.help_url), ["stop"])
                  }, null, 8, $i)) : $e("", !0),
                  L[15] || (L[15] = ae("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
                ], 8, Mi),
                yn(ae("div", {
                  class: "card-body collapse show",
                  "data-task": "#" + V.name,
                  innerHTML: V.html
                }, null, 8, Wi), [
                  [wo, !J[V.name]]
                ])
              ], 8, Ui))), 128))
            ])), 64))
          ], 32))
        ], 64)) : $e("", !0),
        it(Ni, {
          modelValue: W(l).visible,
          "onUpdate:modelValue": L[12] || (L[12] = (O) => W(l).visible = O),
          title: W(l).title,
          message: W(l).message,
          type: W(l).type,
          closable: "",
          scrollable: !1,
          onClose: L[13] || (L[13] = (O) => W(u)(!1))
        }, {
          actions: vt(() => [
            ae("div", qi, [
              W(l).confirmMode ? (le(), ce("button", {
                key: 0,
                type: "button",
                class: "btn btn-secondary flex-fill",
                onClick: L[9] || (L[9] = (O) => W(u)(!1))
              }, ke(W(ze)(W(H)("Cancel"))), 1)) : $e("", !0),
              W(l).confirmMode ? (le(), ce("button", {
                key: 1,
                type: "button",
                class: "btn btn-danger flex-fill",
                onClick: L[10] || (L[10] = (O) => W(u)(!0))
              }, ke(W(ze)(W(H)("Confirm"))), 1)) : (le(), ce("button", {
                key: 2,
                type: "button",
                class: "btn btn-primary flex-fill",
                onClick: L[11] || (L[11] = (O) => W(u)(!1))
              }, ke(W(ze)(W(H)("Close"))), 1))
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title", "message", "type"])
      ]);
    };
  }
}, Bi = [
  {
    path: "/execute/",
    name: "execute",
    component: Vi,
    meta: { app: "execute", reportKey: "freppledb.execute.views.TaskReport" }
  }
], ji = "execute", Hi = 400, Qi = { app: ji, order: Hi, routes: Bi };
export {
  ji as app,
  Qi as default,
  Hi as order,
  Bi as routes
};
