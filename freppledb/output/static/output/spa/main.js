import { effectScope as io, computed as fe, watch as Ce, isRef as ao, ref as lo, shallowRef as co, defineComponent as dr, h as Se, getCurrentInstance as uo, getCurrentScope as po, onScopeDispose as pn, Fragment as fn, inject as fo, onMounted as bo, createVNode as mo, Text as go, provide as Jt, openBlock as Zt, createBlock as te, unref as jt, withCtx as Tt, renderSlot as Pt, normalizeProps as Lt, guardReactiveProps as Ct } from "vue";
import { PivotRendererKey as ke, PivotReportView as Oe, FormatterCreatorKey as _o, GridReportView as bn, TreeCreatorKey as ho } from "@spa";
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
const We = (t) => t && typeof t == "object" && !Array.isArray(t), Qe = (t, ...e) => {
  if (!e.length) return t;
  const r = e.shift();
  if (We(t) && We(r))
    for (const n in r)
      We(r[n]) ? (t[n] || Object.assign(t, { [n]: {} }), Qe(t[n], r[n])) : Object.assign(t, { [n]: r[n] });
  return Qe(t, ...e);
}, yo = Qe(
  {},
  { de: {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verfügbar" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nicht verfügbar" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rüstzeit" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Auslastung" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Überschreitung" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Plan" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vorgeschlagene Starts" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "gesamt gestartet" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vorgeschlagene Ende" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "gesamte Enden" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vorgeschlagene Produktion" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "gesamt produziert" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "genehmigt und bestätigt gestartet" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "genehmigt und bestätigt beendet" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "genehmigt und bestätigt produziert" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kundenaufträge" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Lieferung" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rückstand" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Restriktionen" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Netto Prognose" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bedarf" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rückstand Kundenaufträge" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognoserückstand" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Anfangsbestand" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Endbestand" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sicherheitsbestand" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verbraucht" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verbraucht und bestätigt" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produziert" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produziert und bestätigt" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "gesamter Rückstand" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Archiviert" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Reichweite Anfangsbestand in Tagen" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tage" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "gesamt in Bearbeitung" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "in Bearbeitung MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "auf Bestellung PO" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "im Transit DO" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Summe Bedarf" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bestandsbericht" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bedarfs-Report" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zusammenfassung Lieferaufträge" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zusammenfassung Produktionsaufträge" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zusammenfassung Bestellungen" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ressourcen Report" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Problem Report" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kapazitätsengpass Report" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Beschreibung" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Charge" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Referenz" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Start" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ende" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Menge" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "benötigte Menge" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "kritisch" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Verzögerung" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Status" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Lieferant" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ursprung" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bestand" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer delivery" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { es: {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "disponible" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no disponible" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "configuración" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "carga" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sobrecarga" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "plan" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inicios propuestos" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de inicios" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "finalizaciones propuestas" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "finalizaciones totales" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "producción propuesta" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "producción total" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inicios aprobados y confirmados" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "finalizaciones aprobadas y confirmadas" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "producción aprobados y confirmados" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pedidos de venta" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "suministro" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "atraso" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "restricciones" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pronóstico neto" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "demanda" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "retraso de pedidos de ventas" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsión de atrasos" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventario inicial" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventario final" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventario de seguridad" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumido" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "producido" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "producido confirmado" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de atrasos" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Archivado" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "iniciar los días de inventario de cobertura" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "días" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total en progreso" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "trabajo en curso MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "en pedido PO" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "en tránsito DO" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de demanda" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Informe de inventario" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Informe de pedidos" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Resumen del pedido de distribución" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Resumen de la orden de fabricación" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Resumen del pedido de compra" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Informe de recursos" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Informe de problemas" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Informe de restricciones" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "descripción" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lote" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "referencia" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inicio" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fin" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cantidad" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cantidad requerida" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "criticidad" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "retraso" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "estado" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "proveedor" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ubicación de origen" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventario" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "entrega al cliente" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { fr: {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "disponible" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "non disponible" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "setup" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "charge" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sur-charge" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "plan" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "débuts proposés" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "début global" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fins proposés" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fin total" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "production proposés" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "production totale" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "débuts confirmés et approuvés" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fins approuvées et confirmées" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "production confirmés et approuvés" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "commandes client" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "approvisionnement" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "backlog" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "contraintes" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévision nette" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "demande" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "commandes non traitées" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévisions accumulées" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock de début" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock de fin" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock de sécurité" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock consommé" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consommé confirmé" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock produit" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produit confirmé" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total des commandes non traitées" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Archivé" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock de début en jours de couverture" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "jours" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "progression totale" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OF en cours" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OA en commande" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OD en transit" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "demande totale" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rapport de stock" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rapport de demande" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Résumé des ordres de distribution" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Résumé des ordres de fabrication" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Résumé des ordres d'achat" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rapport de capacité" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rapport des alertes" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rapport des contraintes" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "description" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "référence" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "début" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fin" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantité" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantité requise" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "criticalité" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "délai" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "statut" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fournisseur" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "origine" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "livraison client" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { he: {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "זמין" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "לא זמין" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "התקנה" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "טען" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "העמסת יתר" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תכנון" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "התחלה מוצעת" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סה\\" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סיום מוצע" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סה\\" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ייצור מוצע" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סה\\" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "התחלות מאושרות" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סיום מאושר" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ייצור מאושר" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הזמנות מכירה" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אספקה" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "צבר" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אילוצים" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תחזית נטו" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "demand" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales order backlog" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "צבר תחזית" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מלאי התחלתי" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מלאי סופי" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מלאי ביטחון" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "נצרך" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מיוצר" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total backlog" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Archived" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ימי כיסוי של מלאי התחלתי" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ימים" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סה\\" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "עבודת התקדמות MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בהזמנת PO" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בעסקה DO" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סך הביקוש" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "דוח מלאי" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "דוח ביקושים" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סיכום הזמנת הפצה" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סיכום הזמנת ייצור" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סיכום הזמנת רכש" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "דוח משאבים" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "דוח בעיות" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "דוח אילוצים" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תיאור" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הפנייה" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "eind" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hoeveelheid" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "required quantity" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "קריטיות" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "עיכוב" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סטאטוס" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ספק" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מיקום המקור" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מלאי" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "משלוח ללקוח" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { hr: {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dostupno" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nedostupno" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Postavljanje" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "opterećenje" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "preopterećenje" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Plan" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "predloženi startovi" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ukupni startovi" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "predloženi završeci" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ukupni završeci" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "proposed production" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total production" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "genemigte und bestätigte Starttermine" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "genemigte und bestätigte Endtermine" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "odobrena i potvrđena proizvodnja" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "potvrde narudžbi" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "opsrkba" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "zaostatak" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ograničenja" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "neto prognoza" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "potražnja" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales order backlog" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast backlog" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "početna zaliha" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "završetak zalihe" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sigurnosna zaliha" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "potrošeno" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "proizvedeno" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total backlog" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Archived" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start inventory days of cover" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dana" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total in progress" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "work in progress MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "on order PO" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "in transit DO" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ukupna potražnja" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Izvještaj zaliha" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Izvještaj o potražnji" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Distribution order summary" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manufacturing order summary" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Purchase order summary" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Izvješće resursa" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Izvješće problema" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Izvješće o ograničenju" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "opis" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reference" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "end" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "količina" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "required quantity" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "kritičnost" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "kašnjenje" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Status" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Artikellieferant" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "porijeklo" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zaliha" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer delivery" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { it: {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "disponibile" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "indisponibile" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "attrezzaggio" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "carico" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sovraccarico" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "piano" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data proposta di inizio" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total starts" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data proposta di fine" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fine del totale" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produzione proposta" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produzione totale" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data di inizio approvata e confermata" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data di fine approvata e confermata" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produzione approvata e confermata" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordini di vendita" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fornitura" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "backlog" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vincoli" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsione netta" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordine" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "backlog ordine di vendita" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "backlog della previsione" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "livello iniziale di scorte" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "livello di scorte finale" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock di sicurezza" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumato" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumo confermato" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prodotto" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prodotto confermato" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "backlog totale" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Archiviato" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "giorni di copertura iniziale delle scorte" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "giorni" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total in progress" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "work in progress MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "on order PO" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "in transit DO" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "domanda totale" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Report sulle scorte" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Report domanda" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Riepilogo ordini di distribuzione" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Riepilogo ordini di produzione" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Riepilogo ordini di acquisto" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Report delle risorse" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Report dei problemi" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Report sui vincoli" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "descrizione" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "riferimento" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inizio" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fine" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantità" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantità richiesta" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "criticità" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ritardo" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stato" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fornitore" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "origine" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "scorte" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consegna al cliente" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { ja: {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "可能" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取得不可" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "セットアップ" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "負荷" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "過負荷" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "計画" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "提案された開始日" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "全開始" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "提案された終了日" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "全終了" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "proposed production" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total production" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "承認済み・確認済みの開始" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "承認済み・確認済みの終了" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "approved and confirmed production" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "販売オーダー" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "供給" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "バックログ" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "制約" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "総予測" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需要" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales order backlog" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast backlog" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "棚卸の開始" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "棚卸の終了" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "安全在庫" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "消費された" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "生産された" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total backlog" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "アーカイブ" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start inventory days of cover" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "日" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total in progress" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "work in progress MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "on order PO" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "in transit DO" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "総需要" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "棚卸レポート" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需要レポート" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Distribution order summary" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manufacturing order summary" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Purchase order summary" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "資源レポート" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "問題レポート" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "条件レポート" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "記述" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "参照" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "開始" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "終了" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "数量" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "required quantity" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "緊急度" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "遅れ" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ステータス" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "供給者" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "起源" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "在庫" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer delivery" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { nl: {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "beschikbaar" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "onbeschikbaar" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "setup" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "overbelasting" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "plan" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "voorgestelde starts" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totaal starts" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "voorgestelde ends" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totaal ends" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "voorgestelde productie" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totale productie" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "goedgekeurde en bevestigde starts" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "goedgekeurde en bevestigde ends" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "goedgekeurde en bevestigde productie" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verkooporders" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aanbod" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "achterstand" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "constraints" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "net forecast" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verkooporder" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "achterstand klantenorders" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecastachterstand" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "beginvoorraad" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "eindvoorraad" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "safety stock" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verbruikte hoeveelheid" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bevestigde consumptie" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geproduceerde hoeveelheid" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bevestigde productie" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totale achterstand klantenorders" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Gearchiveerd" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "beginvoorraad dekkingsperiode" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dagen" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totaal in pogress" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "in progress MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "open aankooporders" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totaal in transit" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totale vraag" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Voorraad rapport" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Vraagrapport" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Overzicht distributieorders" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Overzicht productieorders" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Overzicht aankooporders" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Capaciteit rapport" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Probleem rapport" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Constraint rapport" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "omschrijving" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "referentie" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "eind" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hoeveelheid" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "benodigde hoeveelheid" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "kriticiteit" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vertraging" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "status" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "leverancier" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "oorsprong" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "voorraad" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "levering aan de klant" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { "pt-br": {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "disponível" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "indisponível" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "configuração" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "carga" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sobrecarregar" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "plano" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inícios propostos" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de inícios" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fins propostos" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de fins" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produção proposta" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de produção" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inícios aprovados e confirmados" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fins aprovados e confirmados" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "production aprovados e confirmados" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordens de venda" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "compras" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "existências" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "restrições" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão líquida" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordem de venda" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "backlog ordem de vendas" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsões atrasadas" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventário inicial" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventário final" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "estoque de segurança" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumido" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produzido" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "backlog total" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Arquivado" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "iniciar dias do inventário de cobertura" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dias" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total em andamento" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "trabalho em progresso MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "na ordem PO" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "em trânsito DO" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "demanda total" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Relatório de inventário" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Relatório da demanda" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Resumo de ordens de distribuição" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Resumo de ordens de produção" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Resumo de ordens de compra" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Relatório de recursos" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Relatório de problemas" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Relatório de restrições" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "descrição" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lote" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "referência" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "início" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fim" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantidade" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantidade necessária" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "criticalidade" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "atraso" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "estado" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fornecedor" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "origem" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventário" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "envio para cliente" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { pt: {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "disponível" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "indisponível" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "configuração" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "carga" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sobrecarregar" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "plano" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inícios propostos" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de inícios" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fins propostos" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de fins" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produção proposta" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de produção" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inícios aprovados e confirmados" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fins aprovados e confirmados" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "production aprovados e confirmados" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordens de venda" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "compras" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "existências" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "restrições" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão líquida" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "procura" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales order backlog" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsões atrasadas" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventário inicial" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventário final" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock de segurança" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumido" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produzido" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total backlog" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Archived" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start inventory days of cover" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dias" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total in progress" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "work in progress MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "on order PO" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "in transit DO" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "procura total" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Relatório de inventário" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Relatório da procura" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Resumo de ordens de distribuição" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Resumo de ordens de produção" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Resumo de ordens de compra" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Relatório de recursos" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Relatório de problemas" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Relatório de restrições" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "descrição" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "referência" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "início" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fim" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantidade" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "required quantity" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "criticalidade" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "atraso" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "estado" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fornecedor" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "origem" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventário" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "envio para cliente" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { ru: {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "доступно" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "нет в наличии" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "наладка" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "нагрузка" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "перегрузка" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "план" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "предлагаемый запуск" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "общий запуск" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "предлагаемый выпуск" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "общий выпуск" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "предагается в производство" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "всего в производство" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "утвержденные и подтвержденные запуски" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "утвержденные и подтвержденные выпуски" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "утверждено и подтверждено в производство" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "заказы на продажу" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "поставка" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "отставание" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ограничения" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "чистый прогноз" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "спрос" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales order backlog" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "прогнозируемое отставание" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "начальный запас" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "конечный запас" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "страховой запас" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "потребление" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "пополнение" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total backlog" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Archived" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "начальный запас для покрытия в днях" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дней" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "всего в процессе" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "незавершенные  MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "заказано PO" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "в пути DO" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "общий спрос" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "План запасов" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Отчет спроса" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "План распределения" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "План производства" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "План закупок" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "План загрузки" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Отчет о проблемах" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Отчет по ограничениям" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "описание" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "партия" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ссылка" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "начало" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "окончание" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "количество" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "необходимое количество" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "критичность" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "задержка" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "состояние" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "поставщик" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "передать из" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "запасы" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "доставка клиенту" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { uk: {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "в наявності" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "недоступний" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "налаштування" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "завантаження" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "перевантаження" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "план" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "пропонуєемий запуск" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "загальний старт" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "запропоновано випуск" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "загальний випуск" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "запропоноване виробництво" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "загальне виробництво" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "затверджені та підтверджені запуски" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "затверджені та підтверджені випуски" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "затверджене та підтверджене виробництво" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "замовлення на продаж" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "постачання" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "відставання" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "обмеження" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "чистий прогноз" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "попит" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales order backlog" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "прогноз відставання" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "початковий запас" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "кінцевий запас" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "страховий запас" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "споживається" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "виробляється" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total backlog" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Archived" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "початковий запас для покриття в днях" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "днів" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "загальний хід" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "в роботі MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "на замовлення PO" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "в дорозі DO" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "загальний попит" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "план запасів" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Звіт про попит" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "план розподілу" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "план виробництва" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Підсумок замовлення на купівлю" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Звіт про ресурси" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Звіт про проблему" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Звіт про обмеження" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "опис" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "партія" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "рефер." } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "end" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "кількість" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "необхідна кількість" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "критичність" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "затримка" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "статус" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "постачальник" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "походження" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "запаси" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer delivery" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { "zh-hans": {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "可用" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "不可用" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "换线准备" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "负荷" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "超负荷" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "计划" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "建议开工数量" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "全部开工数量" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "建议完工数量" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "全部完工数量" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "proposed production" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total production" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已批准和确认的开工数量" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已批准和确认的完工数量" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "approved and confirmed production" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "销售订单" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "供应" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "积压" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "约束条件" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "净预测" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需求" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales order backlog" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast backlog" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "期初库存" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "期末库存" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "安全库存" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "消耗" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "生产" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total backlog" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Archived" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start inventory days of cover" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "天" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total in progress" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "work in progress MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "on order PO" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "in transit DO" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "总体需求" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "库存报告" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需求报告" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Distribution order summary" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manufacturing order summary" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Purchase order summary" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "资源报告" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "问题报告" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "约束条件的报告" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "描述" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "批次" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "参考" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "开始" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "结束" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "数量" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "required quantity" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "影响程度" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "延期" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "状态" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "供应商" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "转出地点" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "库存" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "客户交期" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } },
  { "zh-hant": {
    available: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "可用" } },
    unavailable: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "不可用" } },
    setup: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "配置" } },
    load: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "負荷" } },
    "load confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "load confirmed" } },
    overload: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "超负荷" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "計畫" } },
    "proposed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "提出的開始" } },
    "total starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "全部開始" } },
    "proposed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "提出的結束" } },
    "total ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "全部結束" } },
    "proposed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "proposed production" } },
    "total production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total production" } },
    "approved and confirmed starts": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "批准和確認的開始" } },
    "approved and confirmed ends": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "批准和確認的結束" } },
    "approved and confirmed production": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "approved and confirmed production" } },
    "sales orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "銷售訂單" } },
    supply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "供應" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "積壓" } },
    constraints: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "約束條件" } },
    "net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "淨預報" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需求" } },
    "sales order backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sales order backlog" } },
    "forecast backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast backlog" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "初始庫存" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "最終庫存" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "安全庫存" } },
    consumed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已消耗" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    produced: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已生產" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "total backlog": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total backlog" } },
    Archived: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Archived" } },
    "start inventory days of cover": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start inventory days of cover" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "天" } },
    "total in progress": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total in progress" } },
    "work in progress MO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "work in progress MO" } },
    "on order PO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "on order PO" } },
    "in transit DO": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "in transit DO" } },
    "total demand": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "總體需求" } },
    "Inventory report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "庫存報告" } },
    "Demand report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需求報告" } },
    "Distribution order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Distribution order summary" } },
    "Manufacturing order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manufacturing order summary" } },
    "Purchase order summary": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Purchase order summary" } },
    "Resource report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "資源報告" } },
    "Problem report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "問題報告" } },
    "Constraint report": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "約束條件報告" } },
    description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "描述" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "參考" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "開始" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "結束" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "數量" } },
    "required quantity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "required quantity" } },
    criticality: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "危急程度" } },
    delay: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "延期" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "狀況" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "供應商" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "來源" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "庫存" } },
    "customer delivery": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "客戶交期" } },
    "This demand has not been planned": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This demand has not been planned" } }
  } }
);
/*!
  * shared v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const Re = typeof window < "u", Yt = (t, e = !1) => e ? Symbol.for(t) : Symbol(t), vo = (t, e, r) => ko({ l: t, k: e, s: r }), ko = (t) => JSON.stringify(t).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), Ot = (t) => typeof t == "number" && isFinite(t), mn = (t) => pr(t) === "[object Date]", Me = (t) => pr(t) === "[object RegExp]", ur = (t) => ht(t) && Object.keys(t).length === 0, wt = Object.assign, Oo = Object.create, ft = (t = null) => Oo(t);
let kr;
const De = () => kr || (kr = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : ft()), wo = Object.prototype.hasOwnProperty;
function At(t, e) {
  return wo.call(t, e);
}
function kt(t, e) {
  const r = t[e];
  return At(t, e) ? r : void 0;
}
function gn(t) {
  return At(Object.prototype, t);
}
const _t = Array.isArray, mt = (t) => typeof t == "function", V = (t) => typeof t == "string", gt = (t) => typeof t == "boolean", at = (t) => t !== null && typeof t == "object", Eo = (t) => at(t) && mt(t.then) && mt(t.catch), _n = Object.prototype.toString, pr = (t) => _n.call(t), ht = (t) => pr(t) === "[object Object]", hn = (t) => t == null ? "" : _t(t) || ht(t) && t.toString === _n ? JSON.stringify(t, null, 2) : String(t);
function fr(t, e = "") {
  return t.reduce((r, n, o) => o === 0 ? r + n : r + e + n, "");
}
function To(t, e) {
  typeof console < "u" && (console.warn("[intlify] " + t), e && console.warn(e.stack));
}
function $e(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function Po(t) {
  return t.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const yn = /^javascript:/i, Lo = /^data:/i, Co = /^(?:href|xlink:href|src|data|action|formaction)$/i, Io = /^use$/i, So = /^(?:href|xlink:href)$/i, vn = /&#(?:x([0-9a-f]+)|(\d+));?/gi, Ro = /&(?:Tab|NewLine);/g, Mo = /&colon;?/gi, No = /[\u0000-\u0020\u007f-\u009f]/g, xo = /^on\w/i, Ao = /^srcdoc$/i, Do = /^(?:base|animate|set|script|plaintext)$/i, $o = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, Be = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, Ve = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, we = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function kn(t, e, r) {
  const n = e || r;
  if (!n)
    return t;
  const o = Number.parseInt(n, e ? 16 : 10);
  return o <= 127 ? String.fromCharCode(o) : t;
}
function On(t) {
  return t.replace(vn, kn).replace(Ro, "").replace(Mo, ":").replace(No, "");
}
function Fo(t) {
  return yn.test(On(t));
}
function Uo(t) {
  const e = /url\s*\(/gi;
  let r = "", n = 0, o;
  for (; (o = e.exec(t)) !== null; ) {
    const i = o.index, l = e.lastIndex - 1;
    let s = l + 1, a = 1, p = null;
    for (; s < t.length; s++) {
      const k = t[s];
      if (p) {
        k === p && (p = null);
        continue;
      }
      if (k === '"' || k === "'")
        p = k;
      else if (k === "(")
        a++;
      else if (k === ")" && (a--, a === 0))
        break;
    }
    if (a !== 0)
      break;
    const b = t.slice(l + 1, s).trim(), y = b.startsWith('"') && b.endsWith('"') || b.startsWith("'") && b.endsWith("'") ? b.slice(1, -1).trim() : b;
    r += t.slice(n, i), r += Fo(y) ? "url(about:blank)" : t.slice(i, s + 1), n = s + 1;
  }
  return r + t.slice(n);
}
function wn(t, e, r = "") {
  if (Co.test(t)) {
    const o = On(e);
    if (yn.test(o) || Lo.test(o) && So.test(t) && Io.test(r))
      return "about:blank";
  }
  const n = t.toLowerCase() === "style" ? Uo(e) : e;
  return Po(n);
}
function Gt(t) {
  return t.replace(/</g, "&lt;");
}
function qo(t, e, r, n, o) {
  let i = e;
  if (xo.test(e) ? (o.eventHandler = !0, i = `&#111;n${e.slice(2)}`) : Ao.test(e) && (o.srcdoc = !0, i = `&#115;${e.slice(1)}`), r === void 0)
    return i;
  const l = n || "";
  return `${i}=${l}${wn(e, r, t)}${l}`;
}
const $t = 0, Or = 1, wr = 2, Wo = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, Bo = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, Vo = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, jo = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, Yo = /^(?:foreignobject|desc|title)$/, Ho = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, En = /^(?:mi|mo|mn|ms|mtext)$/, Ko = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Je(t) {
  return t.replace(/[A-Z]+/g, (e) => e.toLowerCase());
}
function Go(t, e) {
  return !!t && t.namespace !== $t && (!t.integration || En.test(t.name) && (e === "mglyph" || e === "malignmark")) && !(t.name === "annotation-xml" && e === "svg");
}
function zo(t, e) {
  return Bo.test(t) || t === "font" && (e.has("color") || e.has("face") || e.has("size"));
}
function br(t, e, r) {
  let n = "";
  for (let o = t.length - 1; o >= e; o--) {
    const i = t[o];
    i.namespace === $t && i.name === "form" ? r[i.part] = Gt(r[i.part]) : n += `</${i.name}>`;
  }
  return t.length = e, n;
}
function Tn(t, e) {
  let r = t.length;
  for (; r > 0 && t[r - 1].namespace !== $t && !t[r - 1].integration; )
    r--;
  return br(t, r, e);
}
function Xo(t, e, r, n, o, i) {
  const l = e.length + 1;
  let s = "";
  const a = t[t.length - 1];
  if (Go(a, r)) {
    if (!zo(r, n)) {
      const p = a.namespace === wr && r === "annotation-xml" ? wn("encoding", n.get("encoding") || "").replace(vn, kn) : "";
      if (p.includes("&")) {
        i.encoding = !0;
        return;
      }
      return o || t.push({
        name: r,
        namespace: a.namespace,
        integration: a.namespace === Or ? Yo.test(r) : En.test(r) || Ko.test(p),
        part: l
      }), s;
    }
    s = Tn(t, e);
  }
  if (Vo.test(r))
    for (let p = t.length - 1; p >= 0; p--) {
      const b = t[p];
      if (b.namespace === $t ? jo.test(b.name) : b.integration)
        break;
      if (b.namespace === $t && b.name === "p") {
        s += br(t, p, e);
        break;
      }
    }
  if (!Ho.test(r))
    return r === "svg" || r === "math" ? o || t.push({
      name: r,
      namespace: r === "svg" ? Or : wr,
      integration: !1,
      part: l
    }) : Wo.test(r) || t.push({ name: r, namespace: $t, integration: !1, part: l }), s;
}
function Qo(t, e, r) {
  let n = "";
  (r === "p" || r === "br") && (n = Tn(t, e));
  let o = t.length - 1;
  for (; o >= 0 && t[o].namespace !== $t && t[o].name !== r; )
    o--;
  if (!(o >= 0 && t[o].namespace !== $t)) for (; o >= 0 && !(t[o].namespace === $t && t[o].name === r); )
    o--;
  return o < 0 ? r === "br" || r === "p" ? n : void 0 : (n += br(t, o + 1, e), t.length = o, n);
}
function Pn(t, e, r) {
  Be.lastIndex = e;
  const n = Be.exec(t);
  if (!n)
    return;
  const [, o, i] = n;
  let l = n[0];
  const s = /* @__PURE__ */ new Map();
  let a;
  for (Ve.lastIndex = Be.lastIndex; a = Ve.exec(t); ) {
    const [p, b, y, k, L, x, M, $] = a;
    if (y) {
      const m = Ve.lastIndex;
      return [
        o ? t.slice(e, m) : l + p,
        i,
        m,
        !o && b.endsWith("/"),
        s
      ];
    }
    if (L && !M)
      break;
    if (!o) {
      const m = L ? x : $, T = Je(k);
      s.has(T) || s.set(T, m || ""), l += b + qo(i, k, m, L, r);
    }
  }
  return [l, i, -1, !1, s];
}
function Jo(t, e, r) {
  for (let n = t.indexOf("</", e); n !== -1; n = t.indexOf("</", n + 2)) {
    const o = Pn(t, n, {});
    if (o && o[1].toLowerCase() === r.toLowerCase())
      return o[2] === -1 ? -1 : n;
  }
  return -1;
}
function Zo(t) {
  const e = {}, r = [], n = [];
  let o = 0, i;
  for (; (i = t.indexOf("<", o)) !== -1; ) {
    r.push(t.slice(o, i)), o = i + 1;
    const l = Pn(t, i, e);
    if (l) {
      const [s, a, p, b, y] = l;
      if (p === -1) {
        e.unclosed = !0, r.push(Gt(t.slice(i))), o = t.length;
        break;
      }
      if (o = p, s[1] === "/") {
        const k = Qo(n, r, Je(a));
        k === void 0 ? e.closed = !0 : (k && (e.closed = !0), r.push(k + s));
      } else if (Do.test(a))
        e.element = !0, r.push(Gt(s));
      else {
        let k = "", L = s, x = b;
        if ($o.test(a)) {
          const $ = Jo(t, p, a);
          if ($ === -1) {
            e.unclosed = !0, r.push(Gt(s));
            continue;
          }
          k = Gt(t.slice(p, $)), o = $, b && (e.selfClosing = !0, L = s.replace(/\/+>$/, ">"), x = !1);
        }
        const M = Xo(n, r, Je(a), y, x, e);
        M === void 0 ? (e.closed = !0, r.push(Gt(s) + k)) : r.push(M, L + k);
      }
      continue;
    }
    if (we.lastIndex = i, we.test(t)) {
      r.push(t.slice(i, we.lastIndex)), o = we.lastIndex;
      continue;
    }
    t.startsWith("<!--", i) && (e.unclosed = !0), r.push("&lt;");
  }
  r.push(t.slice(o));
  for (let l = n.length - 1; l >= 0; l--) {
    const s = n[l];
    e.closed = !0, s.namespace === $t && s.name === "form" ? r[s.part] = Gt(r[s.part]) : r.push(`</${s.name}>`);
  }
  return r.join("");
}
const Er = (t) => !at(t) || _t(t);
function Ie(t, e) {
  if (Er(t) || Er(e) || e === Object.prototype)
    throw new Error("Invalid value");
  const r = [{ src: t, des: e }];
  for (; r.length; ) {
    const { src: n, des: o } = r.pop();
    Object.keys(n).forEach((i) => {
      if (i === "__proto__")
        return;
      const l = n[i];
      if (_t(l)) {
        const s = [];
        s.length = l.length, o[i] = s, r.push({ src: l, des: s });
      } else at(l) ? ((!at(o[i]) || _t(o[i])) && (o[i] = ft()), r.push({ src: l, des: o[i] })) : o[i] = l;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function ts(t, e, r) {
  return { line: t, column: e, offset: r };
}
function Ze(t, e, r) {
  return { start: t, end: e };
}
const pt = {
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
}, es = 17;
function Fe(t, e, r = {}) {
  const { domain: n, messages: o, args: i } = r, l = t, s = new SyntaxError(String(l));
  return s.code = t, e && (s.location = e), s.domain = n, s;
}
function rs(t) {
  throw t;
}
const Ft = " ", ns = "\r", St = `
`, os = "\u2028", ss = "\u2029";
function is(t) {
  const e = t;
  let r = 0, n = 1, o = 1, i = 0;
  const l = (d) => e[d] === ns && e[d + 1] === St, s = (d) => e[d] === St, a = (d) => e[d] === ss, p = (d) => e[d] === os, b = (d) => l(d) || s(d) || a(d) || p(d), y = () => r, k = () => n, L = () => o, x = () => i, M = (d) => l(d) || a(d) || p(d) ? St : e[d], $ = () => M(r), m = () => M(r + i);
  function T() {
    return i = 0, b(r) && (n++, o = 0), l(r) && r++, r++, o++, e[r];
  }
  function A() {
    return l(r + i) && i++, i++, e[r + i];
  }
  function f() {
    r = 0, n = 1, o = 1, i = 0;
  }
  function C(d = 0) {
    i = d;
  }
  function v() {
    const d = r + i;
    for (; d !== r; )
      T();
    i = 0;
  }
  return {
    index: y,
    line: k,
    column: L,
    peekOffset: x,
    charAt: M,
    currentChar: $,
    currentPeek: m,
    next: T,
    peek: A,
    reset: f,
    resetPeek: C,
    skipToPeek: v
  };
}
const Ut = void 0, Tr = "	", Pr = "'", as = "tokenizer";
function ls(t, e = {}) {
  const r = e.location !== !1, n = is(t), o = () => n.index(), i = () => ts(n.line(), n.column(), n.index()), l = i(), s = o(), a = {
    currentType: 13,
    offset: s,
    startLoc: l,
    endLoc: l,
    lastType: 13,
    lastOffset: s,
    lastStartLoc: l,
    lastEndLoc: l,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, p = () => a, { onError: b } = e;
  function y(c, u, O, ...N) {
    const it = p();
    if (u.column += O, u.offset += O, b) {
      const yt = r ? Ze(it.startLoc, u) : null, Nt = Fe(c, yt, {
        domain: as,
        args: N
      });
      b(Nt);
    }
  }
  function k(c, u, O) {
    c.endLoc = i(), c.currentType = u;
    const N = { type: u };
    return r && (N.loc = Ze(c.startLoc, c.endLoc)), O != null && (N.value = O), N;
  }
  const L = (c) => k(
    c,
    13
    /* TokenTypes.EOF */
  );
  function x(c, u) {
    return c.currentChar() === u ? (c.next(), u) : (y(pt.EXPECTED_TOKEN, i(), 0, u), "");
  }
  function M(c) {
    let u = "";
    for (; c.currentPeek() === Ft || c.currentPeek() === St; )
      u += c.currentPeek(), c.peek();
    return u;
  }
  function $(c) {
    const u = M(c);
    return c.skipToPeek(), u;
  }
  function m(c) {
    if (c === Ut)
      return !1;
    const u = c.charCodeAt(0);
    return u >= 97 && u <= 122 || // a-z
    u >= 65 && u <= 90 || // A-Z
    u === 95;
  }
  function T(c) {
    if (c === Ut)
      return !1;
    const u = c.charCodeAt(0);
    return u >= 48 && u <= 57;
  }
  function A(c, u) {
    const { currentType: O } = u;
    if (O !== 2)
      return !1;
    M(c);
    const N = m(c.currentPeek());
    return c.resetPeek(), N;
  }
  function f(c, u) {
    const { currentType: O } = u;
    if (O !== 2)
      return !1;
    M(c);
    const N = c.currentPeek() === "-" ? c.peek() : c.currentPeek(), it = T(N);
    return c.resetPeek(), it;
  }
  function C(c, u) {
    const { currentType: O } = u;
    if (O !== 2)
      return !1;
    M(c);
    const N = c.currentPeek() === Pr;
    return c.resetPeek(), N;
  }
  function v(c, u) {
    const { currentType: O } = u;
    if (O !== 7)
      return !1;
    M(c);
    const N = c.currentPeek() === ".";
    return c.resetPeek(), N;
  }
  function d(c, u) {
    const { currentType: O } = u;
    if (O !== 8)
      return !1;
    M(c);
    const N = m(c.currentPeek());
    return c.resetPeek(), N;
  }
  function E(c, u) {
    const { currentType: O } = u;
    if (!(O === 7 || O === 11))
      return !1;
    M(c);
    const N = c.currentPeek() === ":";
    return c.resetPeek(), N;
  }
  function U(c, u) {
    const { currentType: O } = u;
    if (O !== 9)
      return !1;
    const it = (() => {
      for (; c.currentPeek() === St; )
        c.peek();
      const yt = c.currentPeek();
      return yt === "{" ? m(c.peek()) : yt === "@" || yt === "|" || yt === ":" || yt === "." || yt === Ft || !yt ? !1 : g(c, !1);
    })();
    return c.resetPeek(), it;
  }
  function W(c) {
    M(c);
    const u = c.currentPeek() === "|";
    return c.resetPeek(), u;
  }
  function g(c, u = !0) {
    let O = !1, N = c.currentPeek();
    for (; N === Ft || N === St; )
      O = !0, c.peek(), N = c.currentPeek();
    let it = !0;
    return N === "{" || N === "@" || !N ? it = O : N === "|" && (it = !O), u && c.resetPeek(), it;
  }
  function h(c, u) {
    const O = c.currentChar();
    return O === Ut ? Ut : u(O) ? (c.next(), O) : null;
  }
  function D(c) {
    const u = c.charCodeAt(0);
    return u >= 97 && u <= 122 || // a-z
    u >= 65 && u <= 90 || // A-Z
    u >= 48 && u <= 57 || // 0-9
    u === 95 || // _
    u === 36;
  }
  function w(c) {
    return h(c, D);
  }
  function K(c) {
    const u = c.charCodeAt(0);
    return u >= 97 && u <= 122 || // a-z
    u >= 65 && u <= 90 || // A-Z
    u >= 48 && u <= 57 || // 0-9
    u === 95 || // _
    u === 36 || // $
    u === 45;
  }
  function X(c) {
    return h(c, K);
  }
  function rt(c) {
    const u = c.charCodeAt(0);
    return u >= 48 && u <= 57;
  }
  function z(c) {
    return h(c, rt);
  }
  function nt(c) {
    const u = c.charCodeAt(0);
    return u >= 48 && u <= 57 || // 0-9
    u >= 65 && u <= 70 || // A-F
    u >= 97 && u <= 102;
  }
  function q(c) {
    return h(c, nt);
  }
  function dt(c) {
    let u = "", O = "";
    for (; u = z(c); )
      O += u;
    return O;
  }
  function J(c) {
    let u = "";
    for (; ; ) {
      const O = c.currentChar();
      if (O === "\\") {
        const N = c.peek();
        N === "{" || N === "}" || N === "@" || N === "|" || N === "\\" ? (u += O + N, c.next(), c.next()) : (c.resetPeek(), u += O, c.next());
      } else {
        if (O === "{" || O === "}" || O === "@" || O === "|" || !O)
          break;
        if (O === Ft || O === St)
          if (g(c)) {
            let N = O;
            do
              u += N, c.next(), N = c.currentChar();
            while (N === Ft || N === St);
          } else {
            if (W(c))
              break;
            u += O, c.next();
          }
        else
          u += O, c.next();
      }
    }
    return u;
  }
  function ct(c) {
    $(c);
    let u = "", O = "";
    for (; u = X(c); )
      O += u;
    const N = c.currentChar();
    if (N && N !== "}" && N !== Ut && N !== Ft && N !== St && N !== "　") {
      const it = _(c);
      return y(pt.INVALID_TOKEN_IN_PLACEHOLDER, i(), 0, O + it), O + it;
    }
    return c.currentChar() === Ut && y(pt.UNTERMINATED_CLOSING_BRACE, i(), 0), O;
  }
  function st(c) {
    $(c);
    let u = "";
    return c.currentChar() === "-" ? (c.next(), u += `-${dt(c)}`) : u += dt(c), c.currentChar() === Ut && y(pt.UNTERMINATED_CLOSING_BRACE, i(), 0), u;
  }
  function G(c) {
    return c !== Pr && c !== St;
  }
  function bt(c) {
    $(c), x(c, "'");
    let u = "", O = "";
    for (; u = h(c, G); )
      u === "\\" ? O += Y(c) : O += u;
    const N = c.currentChar();
    return N === St || N === Ut ? (y(pt.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, i(), 0), N === St && (c.next(), x(c, "'")), O) : (x(c, "'"), O);
  }
  function Y(c) {
    const u = c.currentChar();
    switch (u) {
      case "\\":
      case "'":
        return c.next(), `\\${u}`;
      case "u":
        return j(c, u, 4);
      case "U":
        return j(c, u, 6);
      default:
        return y(pt.UNKNOWN_ESCAPE_SEQUENCE, i(), 0, u), "";
    }
  }
  function j(c, u, O) {
    x(c, u);
    let N = "";
    for (let it = 0; it < O; it++) {
      const yt = q(c);
      if (!yt) {
        y(pt.INVALID_UNICODE_ESCAPE_SEQUENCE, i(), 0, `\\${u}${N}${c.currentChar()}`);
        break;
      }
      N += yt;
    }
    return `\\${u}${N}`;
  }
  function ot(c) {
    return c !== "{" && c !== "}" && c !== Ft && c !== St;
  }
  function _(c) {
    $(c);
    let u = "", O = "";
    for (; u = h(c, ot); )
      O += u;
    return O;
  }
  function I(c) {
    let u = "", O = "";
    for (; u = w(c); )
      O += u;
    return O;
  }
  function F(c) {
    return !(c === "{" || c === "@" || c === "|" || c === "(" || c === ")" || c === Ft || c === Tr || c === St);
  }
  function H(c) {
    for (; c.currentChar() === Tr; )
      c.next();
    let u = "", O;
    for (; (O = c.currentChar()) && F(O); )
      u += O, c.next();
    return u;
  }
  function tt(c) {
    $(c);
    const u = x(
      c,
      "|"
      /* TokenChars.Pipe */
    );
    return $(c), u;
  }
  function Q(c, u) {
    let O = null;
    switch (c.currentChar()) {
      case "{":
        return u.braceNest >= 1 && y(pt.NOT_ALLOW_NEST_PLACEHOLDER, i(), 0), c.next(), O = k(
          u,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), $(c), u.braceNest++, O;
      case "}":
        return u.braceNest > 0 && u.currentType === 2 && y(pt.EMPTY_PLACEHOLDER, i(), 0), c.next(), O = k(
          u,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), u.braceNest--, u.braceNest > 0 && $(c), u.inLinked && u.braceNest === 0 && (u.inLinked = !1), O;
      case "@":
        return u.braceNest > 0 && y(pt.UNTERMINATED_CLOSING_BRACE, i(), 0), O = B(c, u) || L(u), u.braceNest = 0, O;
      default: {
        let it = !0, yt = !0, Nt = !0;
        if (W(c))
          return u.braceNest > 0 && y(pt.UNTERMINATED_CLOSING_BRACE, i(), 0), O = k(u, 1, tt(c)), u.braceNest = 0, u.inLinked = !1, O;
        if (u.braceNest > 0 && (u.currentType === 4 || u.currentType === 5 || u.currentType === 6))
          return y(pt.UNTERMINATED_CLOSING_BRACE, i(), 0), u.braceNest = 0, ut(c, u);
        if (it = A(c, u))
          return O = k(u, 4, ct(c)), $(c), O;
        if (yt = f(c, u))
          return O = k(u, 5, st(c)), $(c), O;
        if (Nt = C(c, u))
          return O = k(u, 6, bt(c)), $(c), O;
        if (!it && !yt && !Nt)
          return O = k(u, 12, _(c)), y(pt.INVALID_TOKEN_IN_PLACEHOLDER, i(), 0, O.value), $(c), O;
        break;
      }
    }
    return O;
  }
  function B(c, u) {
    const { currentType: O } = u;
    let N = null;
    const it = c.currentChar();
    switch ((O === 7 || O === 8 || O === 11 || O === 9) && (it === St || it === Ft) && y(pt.INVALID_LINKED_FORMAT, i(), 0), it) {
      case "@":
        return c.next(), N = k(
          u,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), u.inLinked = !0, N;
      case ".":
        return $(c), c.next(), k(
          u,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return $(c), c.next(), k(
          u,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return W(c) ? (N = k(u, 1, tt(c)), u.braceNest = 0, u.inLinked = !1, N) : v(c, u) || E(c, u) ? ($(c), B(c, u)) : d(c, u) ? ($(c), k(u, 11, I(c))) : U(c, u) ? ($(c), it === "{" ? Q(c, u) || N : k(u, 10, H(c))) : (O === 7 && y(pt.INVALID_LINKED_FORMAT, i(), 0), u.braceNest = 0, u.inLinked = !1, ut(c, u));
    }
  }
  function ut(c, u) {
    let O = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (u.braceNest > 0)
      return Q(c, u) || L(u);
    if (u.inLinked)
      return B(c, u) || L(u);
    switch (c.currentChar()) {
      case "{":
        return Q(c, u) || L(u);
      case "}":
        return y(pt.UNBALANCED_CLOSING_BRACE, i(), 0), c.next(), k(
          u,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return B(c, u) || L(u);
      default: {
        if (W(c))
          return O = k(u, 1, tt(c)), u.braceNest = 0, u.inLinked = !1, O;
        if (g(c))
          return k(u, 0, J(c));
        break;
      }
    }
    return O;
  }
  function Rt() {
    const { currentType: c, offset: u, startLoc: O, endLoc: N } = a;
    return a.lastType = c, a.lastOffset = u, a.lastStartLoc = O, a.lastEndLoc = N, a.offset = o(), a.startLoc = i(), n.currentChar() === Ut ? k(
      a,
      13
      /* TokenTypes.EOF */
    ) : ut(n, a);
  }
  return {
    nextToken: Rt,
    currentOffset: o,
    currentPosition: i,
    context: p
  };
}
const cs = "parser", ds = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, us = /\\([\\@{}|])/g;
function ps(t, e) {
  return e;
}
function fs(t, e, r) {
  switch (t) {
    case "\\\\":
      return "\\";
    // eslint-disable-next-line no-useless-escape
    case "\\'":
      return "'";
    default: {
      const n = parseInt(e || r, 16);
      return n <= 55295 || n >= 57344 ? String.fromCodePoint(n) : "�";
    }
  }
}
function bs(t = {}) {
  const e = t.location !== !1, { onError: r } = t;
  function n(m, T, A, f, ...C) {
    const v = m.currentPosition();
    if (v.offset += f, v.column += f, r) {
      const d = e ? Ze(A, v) : null, E = Fe(T, d, {
        domain: cs,
        args: C
      });
      r(E);
    }
  }
  function o(m, T, A) {
    const f = { type: m };
    return e && (f.start = T, f.end = T, f.loc = { start: A, end: A }), f;
  }
  function i(m, T, A, f) {
    e && (m.end = T, m.loc && (m.loc.end = A));
  }
  function l(m, T) {
    const A = m.context(), f = o(3, A.offset, A.startLoc);
    return f.value = T.replace(us, ps), i(f, m.currentOffset(), m.currentPosition()), f;
  }
  function s(m, T) {
    const A = m.context(), { lastOffset: f, lastStartLoc: C } = A, v = o(5, f, C);
    return v.index = parseInt(T, 10), m.nextToken(), i(v, m.currentOffset(), m.currentPosition()), v;
  }
  function a(m, T) {
    const A = m.context(), { lastOffset: f, lastStartLoc: C } = A, v = o(4, f, C);
    return v.key = T, m.nextToken(), i(v, m.currentOffset(), m.currentPosition()), v;
  }
  function p(m, T) {
    const A = m.context(), { lastOffset: f, lastStartLoc: C } = A, v = o(9, f, C);
    return v.value = T.replace(ds, fs), m.nextToken(), i(v, m.currentOffset(), m.currentPosition()), v;
  }
  function b(m) {
    const T = m.nextToken(), A = m.context(), { lastOffset: f, lastStartLoc: C } = A, v = o(8, f, C);
    return T.type !== 11 ? (n(m, pt.UNEXPECTED_EMPTY_LINKED_MODIFIER, A.lastStartLoc, 0), v.value = "", i(v, f, C), {
      nextConsumeToken: T,
      node: v
    }) : (T.value == null && n(m, pt.UNEXPECTED_LEXICAL_ANALYSIS, A.lastStartLoc, 0, Dt(T)), v.value = T.value || "", i(v, m.currentOffset(), m.currentPosition()), {
      node: v
    });
  }
  function y(m, T) {
    const A = m.context(), f = o(7, A.offset, A.startLoc);
    return f.value = T, i(f, m.currentOffset(), m.currentPosition()), f;
  }
  function k(m) {
    const T = m.context(), A = o(6, T.offset, T.startLoc);
    let f = m.nextToken();
    if (f.type === 8) {
      const C = b(m);
      A.modifier = C.node, f = C.nextConsumeToken || m.nextToken();
    }
    switch (f.type !== 9 && n(m, pt.UNEXPECTED_LEXICAL_ANALYSIS, T.lastStartLoc, 0, Dt(f)), f = m.nextToken(), f.type === 2 && (f = m.nextToken()), f.type) {
      case 10:
        f.value == null && n(m, pt.UNEXPECTED_LEXICAL_ANALYSIS, T.lastStartLoc, 0, Dt(f)), A.key = y(m, f.value || "");
        break;
      case 4:
        f.value == null && n(m, pt.UNEXPECTED_LEXICAL_ANALYSIS, T.lastStartLoc, 0, Dt(f)), A.key = a(m, f.value || "");
        break;
      case 5:
        f.value == null && n(m, pt.UNEXPECTED_LEXICAL_ANALYSIS, T.lastStartLoc, 0, Dt(f)), A.key = s(m, f.value || "");
        break;
      case 6:
        f.value == null && n(m, pt.UNEXPECTED_LEXICAL_ANALYSIS, T.lastStartLoc, 0, Dt(f)), A.key = p(m, f.value || "");
        break;
      default: {
        n(m, pt.UNEXPECTED_EMPTY_LINKED_KEY, T.lastStartLoc, 0);
        const C = m.context(), v = o(7, C.offset, C.startLoc);
        return v.value = "", i(v, C.offset, C.startLoc), A.key = v, i(A, C.offset, C.startLoc), {
          nextConsumeToken: f,
          node: A
        };
      }
    }
    return i(A, m.currentOffset(), m.currentPosition()), {
      node: A
    };
  }
  function L(m) {
    const T = m.context(), A = T.currentType === 1 ? m.currentOffset() : T.offset, f = T.currentType === 1 ? T.endLoc : T.startLoc, C = o(2, A, f);
    C.items = [];
    let v = null;
    do {
      const U = v || m.nextToken();
      switch (v = null, U.type) {
        case 0:
          U.value == null && n(m, pt.UNEXPECTED_LEXICAL_ANALYSIS, T.lastStartLoc, 0, Dt(U)), C.items.push(l(m, U.value || ""));
          break;
        case 5:
          U.value == null && n(m, pt.UNEXPECTED_LEXICAL_ANALYSIS, T.lastStartLoc, 0, Dt(U)), C.items.push(s(m, U.value || ""));
          break;
        case 4:
          U.value == null && n(m, pt.UNEXPECTED_LEXICAL_ANALYSIS, T.lastStartLoc, 0, Dt(U)), C.items.push(a(m, U.value || ""));
          break;
        case 6:
          U.value == null && n(m, pt.UNEXPECTED_LEXICAL_ANALYSIS, T.lastStartLoc, 0, Dt(U)), C.items.push(p(m, U.value || ""));
          break;
        case 7: {
          const W = k(m);
          C.items.push(W.node), v = W.nextConsumeToken || null;
          break;
        }
      }
    } while (T.currentType !== 13 && T.currentType !== 1);
    const d = T.currentType === 1 ? T.lastOffset : m.currentOffset(), E = T.currentType === 1 ? T.lastEndLoc : m.currentPosition();
    return i(C, d, E), C;
  }
  function x(m, T, A, f) {
    const C = m.context();
    let v = f.items.length === 0;
    const d = o(1, T, A);
    d.cases = [], d.cases.push(f);
    do {
      const E = L(m);
      v || (v = E.items.length === 0), d.cases.push(E);
    } while (C.currentType !== 13);
    return v && n(m, pt.MUST_HAVE_MESSAGES_IN_PLURAL, A, 0), i(d, m.currentOffset(), m.currentPosition()), d;
  }
  function M(m) {
    const T = m.context(), { offset: A, startLoc: f } = T, C = L(m);
    return T.currentType === 13 ? C : x(m, A, f, C);
  }
  function $(m) {
    const T = ls(m, wt({}, t)), A = T.context(), f = o(0, A.offset, A.startLoc);
    return e && f.loc && (f.loc.source = m), f.body = M(T), t.onCacheKey && (f.cacheKey = t.onCacheKey(m)), A.currentType !== 13 && n(T, pt.UNEXPECTED_LEXICAL_ANALYSIS, A.lastStartLoc, 0, m[A.offset] || ""), i(f, T.currentOffset(), T.currentPosition()), f;
  }
  return { parse: $ };
}
function Dt(t) {
  if (t.type === 13)
    return "EOF";
  const e = (t.value || "").replace(/\r?\n/gu, "\\n");
  return e.length > 10 ? e.slice(0, 9) + "…" : e;
}
function ms(t, e = {}) {
  const r = {
    ast: t,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => r, helper: (i) => (r.helpers.add(i), i) };
}
function Lr(t, e) {
  for (let r = 0; r < t.length; r++)
    mr(t[r], e);
}
function mr(t, e) {
  switch (t.type) {
    case 1:
      Lr(t.cases, e), e.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      Lr(t.items, e);
      break;
    case 6: {
      mr(t.key, e), e.helper(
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
function gs(t, e = {}) {
  const r = ms(t);
  r.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), t.body && mr(t.body, r);
  const n = r.context();
  t.helpers = Array.from(n.helpers);
}
function _s(t) {
  const e = t.body;
  return e.type === 2 ? Cr(e) : e.cases.forEach((r) => Cr(r)), t;
}
function Cr(t) {
  if (t.items.length === 1) {
    const e = t.items[0];
    (e.type === 3 || e.type === 9) && (t.static = e.value, delete e.value);
  } else {
    const e = [];
    for (let r = 0; r < t.items.length; r++) {
      const n = t.items[r];
      if (!(n.type === 3 || n.type === 9) || n.value == null)
        break;
      e.push(n.value);
    }
    if (e.length === t.items.length) {
      t.static = fr(e);
      for (let r = 0; r < t.items.length; r++) {
        const n = t.items[r];
        (n.type === 3 || n.type === 9) && delete n.value;
      }
    }
  }
}
function oe(t) {
  switch (t.t = t.type, t.type) {
    case 0: {
      const e = t;
      oe(e.body), e.b = e.body, delete e.body;
      break;
    }
    case 1: {
      const e = t, r = e.cases;
      for (let n = 0; n < r.length; n++)
        oe(r[n]);
      e.c = r, delete e.cases;
      break;
    }
    case 2: {
      const e = t, r = e.items;
      for (let n = 0; n < r.length; n++)
        oe(r[n]);
      e.i = r, delete e.items, e.static && (e.s = e.static, delete e.static);
      break;
    }
    case 3:
    case 9:
    case 8:
    case 7: {
      const e = t;
      e.value && (e.v = e.value, delete e.value);
      break;
    }
    case 6: {
      const e = t;
      oe(e.key), e.k = e.key, delete e.key, e.modifier && (oe(e.modifier), e.m = e.modifier, delete e.modifier);
      break;
    }
    case 5: {
      const e = t;
      e.i = e.index, delete e.index;
      break;
    }
    case 4: {
      const e = t;
      e.k = e.key, delete e.key;
      break;
    }
  }
  delete t.type;
}
function hs(t, e) {
  const { filename: r, breakLineCode: n, needIndent: o } = e, i = e.location !== !1, l = {
    filename: r,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: n,
    needIndent: o,
    indentLevel: 0
  };
  i && t.loc && (l.source = t.loc.source);
  const s = () => l;
  function a(M, $) {
    l.code += M;
  }
  function p(M, $ = !0) {
    const m = $ ? n : "";
    a(o ? m + "  ".repeat(M) : m);
  }
  function b(M = !0) {
    const $ = ++l.indentLevel;
    M && p($);
  }
  function y(M = !0) {
    const $ = --l.indentLevel;
    M && p($);
  }
  function k() {
    p(l.indentLevel);
  }
  return {
    context: s,
    push: a,
    indent: b,
    deindent: y,
    newline: k,
    helper: (M) => `_${M}`,
    needIndent: () => l.needIndent
  };
}
function ys(t, e) {
  const { helper: r } = t;
  t.push(`${r(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), ie(t, e.key), e.modifier ? (t.push(", "), ie(t, e.modifier), t.push(", _type")) : t.push(", undefined, _type"), t.push(")");
}
function vs(t, e) {
  const { helper: r, needIndent: n } = t;
  t.push(`${r(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), t.indent(n());
  const o = e.items.length;
  for (let i = 0; i < o && (ie(t, e.items[i]), i !== o - 1); i++)
    t.push(", ");
  t.deindent(n()), t.push("])");
}
function ks(t, e) {
  const { helper: r, needIndent: n } = t;
  if (e.cases.length > 1) {
    t.push(`${r(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), t.indent(n());
    const o = e.cases.length;
    for (let i = 0; i < o && (ie(t, e.cases[i]), i !== o - 1); i++)
      t.push(", ");
    t.deindent(n()), t.push("])");
  }
}
function Os(t, e) {
  e.body ? ie(t, e.body) : t.push("null");
}
function ie(t, e) {
  const { helper: r } = t;
  switch (e.type) {
    case 0:
      Os(t, e);
      break;
    case 1:
      ks(t, e);
      break;
    case 2:
      vs(t, e);
      break;
    case 6:
      ys(t, e);
      break;
    case 8:
      t.push(JSON.stringify(e.value), e);
      break;
    case 7:
      t.push(JSON.stringify(e.value), e);
      break;
    case 5:
      t.push(`${r(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${r(
        "list"
        /* HelperNameMap.LIST */
      )}(${e.index}))`, e);
      break;
    case 4:
      t.push(`${r(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${r(
        "named"
        /* HelperNameMap.NAMED */
      )}(${JSON.stringify(e.key)}))`, e);
      break;
    case 9:
      t.push(JSON.stringify(e.value), e);
      break;
    case 3:
      t.push(JSON.stringify(e.value), e);
      break;
  }
}
const ws = (t, e = {}) => {
  const r = V(e.mode) ? e.mode : "normal", n = V(e.filename) ? e.filename : "message.intl";
  e.sourceMap;
  const o = e.breakLineCode != null ? e.breakLineCode : r === "arrow" ? ";" : `
`, i = e.needIndent ? e.needIndent : r !== "arrow", l = t.helpers || [], s = hs(t, {
    filename: n,
    breakLineCode: o,
    needIndent: i
  });
  s.push(r === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), s.indent(i), l.length > 0 && (s.push(`const { ${fr(l.map((b) => `${b}: _${b}`), ", ")} } = ctx`), s.newline()), s.push("return "), ie(s, t), s.deindent(i), s.push("}"), delete t.helpers;
  const { code: a, map: p } = s.context();
  return {
    ast: t,
    code: a,
    map: p ? p.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function Es(t, e = {}) {
  const r = wt({}, e), n = !!r.jit, o = !!r.minify, i = r.optimize == null ? !0 : r.optimize, s = bs(r).parse(t);
  return n ? (i && _s(s), o && oe(s), { ast: s, code: "" }) : (gs(s, r), ws(s, r));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function Ts() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (De().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function Qt(t) {
  return at(t) && Ue(t) === 0 && (At(t, "b") || At(t, "body"));
}
const Ln = ["b", "body"];
function Cn(t) {
  return Ht(t, Ln);
}
const In = ["c", "cases"];
function Ps(t) {
  return Ht(t, In, []);
}
const Sn = ["s", "static"];
function Rn(t) {
  return Ht(t, Sn);
}
const Mn = ["i", "items"];
function Ls(t) {
  return Ht(t, Mn, []);
}
const Nn = ["t", "type"];
function Ue(t) {
  return Ht(t, Nn);
}
const xn = ["v", "value"];
function Ee(t, e) {
  const r = Ht(t, xn);
  if (r != null)
    return r;
  throw be(e);
}
const An = ["m", "modifier"];
function Cs(t) {
  return Ht(t, An);
}
const Dn = ["k", "key"];
function Is(t) {
  const e = Ht(t, Dn);
  if (e)
    return e;
  throw be(
    6
    /* NodeTypes.Linked */
  );
}
function Ht(t, e, r) {
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    if (At(t, o) && t[o] != null)
      return t[o];
  }
  return r;
}
const $n = [
  ...Ln,
  ...In,
  ...Sn,
  ...Mn,
  ...Dn,
  ...An,
  ...xn,
  ...Nn,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function be(t) {
  return new Error(`unhandled node type: ${t}`);
}
function je(t) {
  return (r) => Ss(r, t);
}
function Ss(t, e) {
  const r = Cn(e);
  if (r == null)
    throw be(
      0
      /* NodeTypes.Resource */
    );
  if (Ue(r) === 1) {
    const i = Ps(r);
    return t.plural(i.reduce((l, s) => [
      ...l,
      Ir(t, s)
    ], []));
  } else
    return Ir(t, r);
}
function Ir(t, e) {
  const r = Rn(e);
  if (r != null)
    return t.type === "text" ? r : t.normalize([r]);
  {
    const n = Ls(e).reduce((o, i) => [...o, tr(t, i)], []);
    return t.normalize(n);
  }
}
function tr(t, e) {
  const r = Ue(e);
  switch (r) {
    case 3:
      return Ee(e, r);
    case 9:
      return Ee(e, r);
    case 4: {
      const n = e;
      if (At(n, "k") && n.k)
        return t.interpolate(t.named(n.k));
      if (At(n, "key") && n.key)
        return t.interpolate(t.named(n.key));
      throw be(r);
    }
    case 5: {
      const n = e;
      if (At(n, "i") && Ot(n.i))
        return t.interpolate(t.list(n.i));
      if (At(n, "index") && Ot(n.index))
        return t.interpolate(t.list(n.index));
      throw be(r);
    }
    case 6: {
      const n = e, o = Cs(n), i = Is(n);
      return t.linked(tr(t, i), o ? tr(t, o) : void 0, t.type);
    }
    case 7:
      return Ee(e, r);
    case 8:
      return Ee(e, r);
    default:
      throw new Error(`unhandled node on format message part: ${r}`);
  }
}
const Fn = /* @__PURE__ */ Symbol("__staticMessage");
let Sr = ft(), Rr = /* @__PURE__ */ new Map(), Ye = /* @__PURE__ */ new Map(), Mr = [], Te = 0;
const Rs = 1e4, Ms = 256;
function Nr(t, e) {
  const r = Cn(e);
  if (r != null && Ue(r) !== 1) {
    const n = Rn(r);
    V(n) && (t[Fn] = n);
  }
  return t;
}
function Ns(t, e = {}) {
  let r = !1;
  const n = e.onError || rs;
  return e.onError = (o) => {
    r = !0, n(o);
  }, { ...Es(t, e), detectError: r };
}
// @__NO_SIDE_EFFECTS__
function xs(t, e) {
  if (V(t)) {
    gt(e.warnHtmlMessage) && e.warnHtmlMessage;
    const r = e.key === t, o = (r ? Ye : Rr).get(t);
    if (o)
      return o;
    const { ast: i, detectError: l } = Ns(t, {
      ...e,
      location: !1,
      jit: !0
    }), s = je(i);
    if (!l) {
      const a = Nr(s, i);
      if (!r)
        Rr.set(t, a);
      else if (t.length <= Ms) {
        const p = Mr[Te];
        p !== void 0 && Ye.delete(p), Ye.set(t, a), Mr[Te] = t, Te = (Te + 1) % Rs;
      }
    }
    return s;
  } else {
    if (!Qt(t))
      return (() => t);
    const r = t.cacheKey;
    if (r) {
      const n = Sr[r];
      return n || (Sr[r] = Nr(je(t), t));
    } else
      return je(t);
  }
}
let me = null;
function As(t) {
  me = t;
}
function Ds(t, e, r) {
  me && me.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: t,
    version: e,
    meta: r
  });
}
const $s = /* @__PURE__ */ Fs("function:translate");
function Fs(t) {
  return (e) => me && me.emit(t, e);
}
const qt = {
  INVALID_ARGUMENT: es,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, Us = 24;
function Wt(t) {
  return Fe(t, null, void 0);
}
function gr(t, e) {
  return e.locale != null ? Ar(e.locale) : Ar(t.locale);
}
const xr = /* @__PURE__ */ new WeakMap();
function Ar(t) {
  if (V(t))
    return t;
  if (mt(t)) {
    const e = t.resolvedOnce ? xr.get(t) : void 0;
    if (e != null)
      return e;
    if (t.constructor.name === "Function") {
      const r = t();
      if (Eo(r))
        throw Wt(qt.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return t.resolvedOnce && xr.set(t, r), r;
    } else
      throw Wt(qt.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw Wt(qt.NOT_SUPPORT_LOCALE_TYPE);
}
function qs(t, e, r) {
  return [.../* @__PURE__ */ new Set([
    r,
    ..._t(e) ? e : at(e) ? Object.keys(e).filter((n) => n !== "default") : V(e) ? [e] : [r]
  ])];
}
function Ws(t, e, r) {
  const n = V(r) ? r : Ne, o = t;
  let i;
  at(e) ? (o.__localeChainObjectCache || (o.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), i = o.__localeChainObjectCache.get(e), i || (i = /* @__PURE__ */ new Map(), o.__localeChainObjectCache.set(e, i))) : (o.__localeChainCache || (o.__localeChainCache = /* @__PURE__ */ new Map()), i = o.__localeChainCache.get(e), i || (i = /* @__PURE__ */ new Map(), o.__localeChainCache.set(e, i)));
  const l = i.get(n);
  if (l)
    return l;
  const s = [];
  let a = [r];
  for (; _t(a); )
    a = Dr(s, a, e);
  const p = _t(e) || !ht(e) ? e : e.default ? e.default : null;
  return a = V(p) ? [p] : p, _t(a) && Dr(s, a, !1), i.set(n, s), s;
}
function Dr(t, e, r) {
  let n = !0;
  for (let o = 0; o < e.length && gt(n); o++) {
    const i = e[o];
    V(i) && (n = Bs(t, e[o], r));
  }
  return n;
}
function Bs(t, e, r) {
  let n;
  const o = e.split("-");
  do {
    const i = o.join("-");
    n = Vs(t, i, r), o.splice(-1, 1);
  } while (o.length && n === !0);
  return n;
}
function Vs(t, e, r) {
  let n = !1;
  if (!t.includes(e) && (n = !0, e)) {
    n = e[e.length - 1] !== "!";
    const o = e.replace(/!/g, "");
    t.push(o), (_t(r) || ht(r)) && r[o] && (n = r[o]);
  }
  return n;
}
const $r = /* @__PURE__ */ new Set($n), Kt = [];
Kt[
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
Kt[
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
Kt[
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
Kt[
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
Kt[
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
Kt[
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
Kt[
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
const js = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function Ys(t) {
  return js.test(t);
}
function Hs(t) {
  const e = t.charCodeAt(0), r = t.charCodeAt(t.length - 1);
  return e === r && (e === 34 || e === 39) ? t.slice(1, -1) : t;
}
function Ks(t) {
  if (t == null)
    return "o";
  switch (t.charCodeAt(0)) {
    case 91:
    // [
    case 93:
    // ]
    case 46:
    // .
    case 34:
    // "
    case 39:
      return t;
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
function Gs(t) {
  const e = t.trim();
  return t.charAt(0) === "0" && isNaN(parseInt(t)) ? !1 : Ys(e) ? Hs(e) : "*" + e;
}
function zs(t) {
  const e = [];
  let r = -1, n = 0, o = 0, i, l, s, a, p, b, y, k = 0;
  const L = [];
  L[
    0
    /* Actions.APPEND */
  ] = () => {
    l === void 0 ? l = s : l += s;
  }, L[
    1
    /* Actions.PUSH */
  ] = () => {
    l !== void 0 && (e.push(l), l = void 0);
  }, L[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    L[
      0
      /* Actions.APPEND */
    ](), o++;
  }, L[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (o > 0)
      o--, n = 4, L[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (o = 0, l === void 0 || (l = Gs(l), l === !1))
        return !1;
      L[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function x() {
    const M = t[r + 1];
    if (n === 5 && M === "'" || n === 6 && M === '"')
      return r++, s = "\\" + M, L[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; n !== null; ) {
    if (r++, i = t[r], i === "\\" && x())
      continue;
    if (a = Ks(i), y = Kt[n], p = y[a] || y.l || 8, p === 8)
      return;
    const M = n;
    if (n = p[0], n === 3 && M !== 3 && (k = r), p[1] !== void 0 && (b = L[p[1]], b)) {
      if (s = i, b() === !1)
        return;
      p[1] === 1 && M === 3 && (e[e.length - 1] = t.slice(k, r));
    }
    if (n === 7)
      return e;
  }
}
const He = /* @__PURE__ */ new Map(), Xs = 1e4, Qs = 1e3, Fr = [];
let Pe = 0;
function Js(t, e) {
  return at(t) ? kt(t, e) : null;
}
function Zs(t, e) {
  if (!at(t))
    return null;
  let r = He.get(e);
  if (!r) {
    const a = zs(e);
    if (a && (r = { keys: a, ast: a.some((p) => $r.has(p)) }, e.length <= Qs)) {
      const p = Fr[Pe];
      p !== void 0 && He.delete(p), He.set(e, r), Fr[Pe] = e, Pe = (Pe + 1) % Xs;
    }
  }
  if (!r)
    return null;
  const { keys: n, ast: o } = r, i = n.length;
  let l = t, s = 0;
  for (; s < i; ) {
    const a = n[s];
    if (o && $r.has(a) && Qt(l) || !at(l))
      return null;
    const p = kt(l, a);
    if (p === void 0 || mt(l))
      return null;
    l = p, s++;
  }
  return l;
}
const ti = "11.4.27", qe = -1, Ne = "en-US", xe = "", Ur = (t) => `${t.charAt(0).toLocaleUpperCase()}${t.substr(1)}`;
function ei() {
  return {
    upper: (t, e) => e === "text" && V(t) ? t.toUpperCase() : e === "vnode" && at(t) && "__v_isVNode" in t ? t.children.toUpperCase() : t,
    lower: (t, e) => e === "text" && V(t) ? t.toLowerCase() : e === "vnode" && at(t) && "__v_isVNode" in t ? t.children.toLowerCase() : t,
    capitalize: (t, e) => e === "text" && V(t) ? Ur(t) : e === "vnode" && at(t) && "__v_isVNode" in t ? Ur(t.children) : t
  };
}
let Un;
function ri(t) {
  Un = t;
}
let qn;
function ni(t) {
  qn = t;
}
let Wn;
function oi(t) {
  Wn = t;
}
let Bn = null;
const si = /* @__NO_SIDE_EFFECTS__ */ (t) => {
  Bn = t;
}, ii = /* @__NO_SIDE_EFFECTS__ */ () => Bn;
let Vn = null;
const qr = (t) => {
  Vn = t;
}, ai = () => Vn;
let Wr = 0;
function li(t = {}) {
  const e = mt(t.onWarn) ? t.onWarn : To, r = V(t.version) ? t.version : ti, n = V(t.locale) || mt(t.locale) ? t.locale : Ne, o = mt(n) ? Ne : n, i = _t(t.fallbackLocale) || ht(t.fallbackLocale) || V(t.fallbackLocale) || t.fallbackLocale === !1 ? t.fallbackLocale : o, l = ht(t.messages) ? t.messages : Ke(o), s = ht(t.datetimeFormats) ? t.datetimeFormats : Ke(o), a = ht(t.numberFormats) ? t.numberFormats : Ke(o), p = wt(ft(), t.modifiers, ei()), b = t.pluralRules || ft(), y = mt(t.missing) ? t.missing : null, k = gt(t.missingWarn) || Me(t.missingWarn) ? t.missingWarn : !0, L = gt(t.fallbackWarn) || Me(t.fallbackWarn) ? t.fallbackWarn : !0, x = !!t.fallbackFormat, M = !!t.unresolving, $ = mt(t.postTranslation) ? t.postTranslation : null, m = ht(t.processor) ? t.processor : null, T = gt(t.warnHtmlMessage) ? t.warnHtmlMessage : !0, A = !!t.escapeParameter, f = mt(t.messageCompiler) ? t.messageCompiler : Un, C = mt(t.messageResolver) ? t.messageResolver : qn || Js, v = mt(t.localeFallbacker) ? t.localeFallbacker : Wn || qs, d = at(t.fallbackContext) ? t.fallbackContext : void 0, E = t, U = at(E.__datetimeFormatters) ? E.__datetimeFormatters : /* @__PURE__ */ new Map(), W = at(E.__numberFormatters) ? E.__numberFormatters : /* @__PURE__ */ new Map(), g = at(E.__meta) ? E.__meta : {};
  Wr++;
  const h = {
    version: r,
    cid: Wr,
    locale: n,
    fallbackLocale: i,
    messages: l,
    modifiers: p,
    pluralRules: b,
    missing: y,
    missingWarn: k,
    fallbackWarn: L,
    fallbackFormat: x,
    unresolving: M,
    postTranslation: $,
    processor: m,
    warnHtmlMessage: T,
    escapeParameter: A,
    messageCompiler: f,
    messageResolver: C,
    localeFallbacker: v,
    fallbackContext: d,
    onWarn: e,
    __meta: g
  };
  return h.datetimeFormats = s, h.numberFormats = a, h.__datetimeFormatters = U, h.__numberFormatters = W, __INTLIFY_PROD_DEVTOOLS__ && Ds(h, r, g), h;
}
const Ke = (t) => ({ [t]: ft() });
function jn(t, e, r, n, o) {
  const { missing: i, onWarn: l } = t;
  if (i !== null) {
    const s = i(t, r, e, o);
    return V(s) ? s : e;
  } else
    return e;
}
function Br(t, e) {
  var n, o;
  const r = t;
  at(e) ? (n = r.__localeChainObjectCache) == null || n.delete(e) : (o = r.__localeChainCache) == null || o.delete(e);
}
function Le(t, e, r) {
  Br(t, r), t.fallbackContext && Br(t.fallbackContext, r), t.localeFallbacker(t, r, e);
}
function ci(t, e) {
  return t === e ? !1 : t.split("-")[0] === e.split("-")[0];
}
function di(t, e) {
  const r = e.indexOf(t);
  if (r === -1)
    return !1;
  for (let n = r + 1; n < e.length; n++)
    if (ci(t, e[n]))
      return !0;
  return !1;
}
function Yn(t, e, r, n, o, i, l) {
  const { fallbackLocale: s, localeFallbacker: a, onWarn: p } = t, b = a(
    t,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    s,
    r
  );
  for (let y = 0; y < b.length; y++) {
    const k = b[y], L = kt(kt(n, k) || {}, e);
    if (ht(L) && V(k))
      return k;
    jn(t, e, k, o, l);
  }
  return null;
}
function Hn(t, e, r) {
  let n = `${t}__${e}`;
  return ht(r) && !ur(r) && (n = `${n}__${JSON.stringify(r)}`), n;
}
function Kn(t, e, r) {
  for (const n in r) {
    const o = `${e}__${n}`;
    for (const i of t.keys())
      (i === o || i.startsWith(`${o}__`)) && t.delete(i);
  }
}
function Gn(t, e, r, n) {
  const [, o, i, l] = t;
  let s = r;
  return V(o) ? e.key = o : ht(o) && Object.keys(o).forEach((a) => {
    n.includes(a) ? s[a] = o[a] : e[a] = o[a];
  }), V(i) ? e.locale = i : ht(i) && (s = i), ht(l) && (s = l), s;
}
function Vr(t, ...e) {
  const { datetimeFormats: r, unresolving: n, onWarn: o } = t, { __datetimeFormatters: i } = t;
  if (!V(e[0]) && !mn(e[0]) && !Ot(e[0]))
    return xe;
  const [l, s, a, p] = er(...e), b = gt(a.missingWarn) ? a.missingWarn : t.missingWarn, y = gt(a.fallbackWarn) ? a.fallbackWarn : t.fallbackWarn, k = !!a.part, L = gr(t, a);
  if (!V(l) || l === "") {
    const T = new Intl.DateTimeFormat(L.replace(/!/g, ""), p);
    return k ? T.formatToParts(s) : T.format(s);
  }
  const x = Yn(t, l, L, r, b, y, "datetime format");
  if (!V(x))
    return n ? qe : l;
  const M = r[x][l], $ = Hn(x, l, p);
  let m = i.get($);
  return m || (m = new Intl.DateTimeFormat(x, wt({}, M, p)), i.set($, m)), k ? m.formatToParts(s) : m.format(s);
}
const zn = [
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
function er(...t) {
  const [e] = t, r = ft(), n = ft();
  let o;
  if (V(e)) {
    const l = e.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!l)
      throw Wt(qt.INVALID_ISO_DATE_ARGUMENT);
    const s = l[3] ? l[3].trim().startsWith("T") ? `${l[1].trim()}${l[3].trim()}` : `${l[1].trim()}T${l[3].trim()}` : l[1].trim();
    o = new Date(s);
    try {
      o.toISOString();
    } catch {
      throw Wt(qt.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (mn(e)) {
    if (isNaN(e.getTime()))
      throw Wt(qt.INVALID_DATE_ARGUMENT);
    o = e;
  } else if (Ot(e))
    o = e;
  else
    throw Wt(qt.INVALID_ARGUMENT);
  const i = Gn(t, r, n, zn);
  return [r.key || "", o, r, i];
}
function jr(t, e, r) {
  Kn(t.__datetimeFormatters, e, r);
}
function Yr(t, ...e) {
  const { numberFormats: r, unresolving: n, onWarn: o } = t, { __numberFormatters: i } = t;
  if (!Ot(e[0]))
    return xe;
  const [l, s, a, p] = rr(...e), b = gt(a.missingWarn) ? a.missingWarn : t.missingWarn, y = gt(a.fallbackWarn) ? a.fallbackWarn : t.fallbackWarn, k = !!a.part, L = gr(t, a);
  if (!V(l) || l === "") {
    const T = new Intl.NumberFormat(L.replace(/!/g, ""), p);
    return k ? T.formatToParts(s) : T.format(s);
  }
  const x = Yn(t, l, L, r, b, y, "number format");
  if (!V(x))
    return n ? qe : l;
  const M = r[x][l], $ = Hn(x, l, p);
  let m = i.get($);
  return m || (m = new Intl.NumberFormat(x, wt({}, M, p)), i.set($, m)), k ? m.formatToParts(s) : m.format(s);
}
const Xn = [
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
function rr(...t) {
  const [e] = t, r = ft(), n = ft();
  if (!Ot(e))
    throw Wt(qt.INVALID_ARGUMENT);
  const o = e, i = Gn(t, r, n, Xn);
  return [r.key || "", o, r, i];
}
function Hr(t, e, r) {
  Kn(t.__numberFormatters, e, r);
}
const ui = (t) => t, pi = (t) => "", fi = "text", bi = (t) => t.length === 0 ? "" : fr(t), mi = hn;
function Ge(t, e) {
  return t = Math.abs(t), e === 2 ? t === 1 ? 0 : 1 : Math.min(t, 2);
}
function gi(t) {
  var r, n;
  const e = Ot(t.pluralIndex) ? t.pluralIndex : -1;
  return Ot((r = t.named) == null ? void 0 : r.count) ? t.named.count : Ot((n = t.named) == null ? void 0 : n.n) ? t.named.n : e;
}
function _i(t) {
  const e = ft();
  for (const r of Object.keys(t)) {
    const n = t[r];
    e[r] = V(n) ? $e(n) : n;
  }
  return e;
}
function hi(t = {}) {
  var A, f, C;
  const e = t.locale, r = gi(t), n = V(e) && t.pluralRules && mt(kt(t.pluralRules, e)) ? t.pluralRules[e] : Ge, o = n === Ge ? void 0 : Ge, i = (v) => v[n(r, v.length, o)], l = t.list || [], s = (v) => l[v], a = t.named || ft(), p = Ot(t.pluralIndex), b = t.escapeNamed ? _i(a) : null, y = (v) => {
    let d;
    return b && v in b ? d = b[v] : (d = gn(v) ? kt(a, v) : a[v], b && V(d) && (d = $e(d))), p && !d && (v === "count" || v === "n") ? t.pluralIndex : d;
  };
  function k(v, d) {
    const E = mt(t.messages) ? t.messages(v, !!d) : at(t.messages) ? t.messages[v] : !1;
    return E || (t.parent ? t.parent.message(v) : pi);
  }
  const L = (v) => t.modifiers ? kt(t.modifiers, v) : ui, x = mt((A = t.processor) == null ? void 0 : A.normalize) ? t.processor.normalize : bi, M = mt((f = t.processor) == null ? void 0 : f.interpolate) ? t.processor.interpolate : mi, $ = V((C = t.processor) == null ? void 0 : C.type) ? t.processor.type : fi, T = {
    list: s,
    named: y,
    plural: i,
    linked: (v, ...d) => {
      const [E, U] = d;
      let W = "text", g = "";
      d.length === 1 ? at(E) ? (g = E.modifier || g, W = E.type || W) : V(E) && (g = E || g) : d.length === 2 && (V(E) && (g = E || g), V(U) && (W = U || W));
      const h = k(v, !0)(T), D = h === "" || h === void 0 ? v : h, w = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        W === "vnode" && _t(D) && g ? D[0] : D
      );
      if (!g)
        return w;
      const K = L(g);
      return mt(K) ? K(w, W) : w;
    },
    message: k,
    type: $,
    interpolate: M,
    normalize: x,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: wt(ft(), l, b || a, p ? { count: y("count"), n: y("n") } : {})
  };
  return T;
}
const Kr = () => "", yi = Object.freeze(ft()), Bt = (t) => mt(t), ge = (t) => V(t) || Qt(t) || Bt(t);
function Gr(t, ...e) {
  const { fallbackFormat: r, postTranslation: n, unresolving: o, messageCompiler: i, fallbackLocale: l, messages: s } = t, [a, p] = or(...e), b = gt(p.missingWarn) ? p.missingWarn : t.missingWarn, y = gt(p.fallbackWarn) ? p.fallbackWarn : t.fallbackWarn, k = gt(p.escapeParameter) ? p.escapeParameter : t.escapeParameter, L = !!p.resolvedMessage, x = V(p.default) ? p.default : (gt(p.default) ? p.default : r) ? i ? a : () => a : null, M = x != null && (V(x) || mt(x)), $ = gr(t, p);
  k && vi(p);
  let [m, T, A] = L ? [a, $, kt(s, $) || ft()] : nr(t, a, $, l, y, b), f = m, C = a;
  if (!L && !ge(f) && M && (f = x, C = f), !L && (!ge(f) || !V(T)))
    return o ? qe : a;
  let v = !1;
  const d = () => {
    v = !0;
  }, E = Bt(f) ? f : Qn(t, a, T, f, C, d);
  if (v)
    return f;
  const U = t.processor == null ? E[Fn] : void 0, W = U === void 0 ? hi(Li(t, T, A, p, k)) : void 0, g = wi(t, E, W, U);
  let h = n ? n(g, a) : g;
  if (k && V(h) && (h = Zo(h)), __INTLIFY_PROD_DEVTOOLS__) {
    const D = {
      timestamp: Date.now(),
      key: V(a) ? a : Bt(f) ? f.key : "",
      locale: T || (Bt(f) ? f.locale : ""),
      format: V(f) ? f : Bt(f) ? f.source : "",
      message: h
    };
    D.meta = wt({}, t.__meta, /* @__PURE__ */ ii() || {}), $s(D);
  }
  return h;
}
function vi(t) {
  _t(t.list) && (t.list = t.list.map((e) => V(e) ? $e(e) : e));
}
function ki(t) {
  return V(t) ? t : $e(hn(t));
}
function Oi(t, e) {
  return !e || mt(t == null ? void 0 : t.interpolate) ? t : wt({}, t, {
    interpolate: ki
  });
}
function nr(t, e, r, n, o, i) {
  const { messages: l, onWarn: s, messageResolver: a, localeFallbacker: p } = t, b = p(t, n, r);
  let y = ft(), k, L = null;
  const x = "translate";
  for (let M = 0; M < b.length && (k = b[M], y = kt(l, k) || ft(), (L = a(y, e)) === null && (L = kt(y, e)), !ge(L)); M++)
    if (!di(k, b)) {
      const $ = jn(
        t,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        e,
        k,
        i,
        x
      );
      $ !== e && (L = $);
    }
  return [L, k, y];
}
function Qn(t, e, r, n, o, i) {
  const { messageCompiler: l, warnHtmlMessage: s } = t;
  if (Bt(n)) {
    const p = n;
    return p.locale = p.locale || r, p.key = p.key || e, p;
  }
  if (l == null) {
    const p = (() => n);
    return p.locale = r, p.key = e, p;
  }
  const a = l(n, Ti(t, r, o, n, s, i));
  return a.locale = r, a.key = e, a.source = n, a;
}
function wi(t, e, r, n) {
  return r ? e(r) : n;
}
function Ei(t) {
  const e = Object.getPrototypeOf(t);
  return e === Object.prototype || e === null;
}
function or(...t) {
  const [e, r, n] = t;
  if (!V(e) && !Ot(e) && !Bt(e) && !Qt(e))
    throw Wt(qt.INVALID_ARGUMENT);
  const o = Ot(e) ? String(e) : (Bt(e), e);
  if (r === void 0 && n === void 0)
    return [o, yi];
  const i = ft();
  return Ot(r) ? i.plural = r : V(r) ? i.default = r : ht(r) && !(ur(r) && Ei(r)) ? i.named = r : _t(r) && (i.list = r), Ot(n) ? i.plural = n : V(n) ? i.default = n : ht(n) && wt(i, n), [o, i];
}
function Ti(t, e, r, n, o, i) {
  return {
    locale: e,
    key: r,
    warnHtmlMessage: o,
    onError: (l) => {
      throw i && i(l), l;
    },
    onCacheKey: (l) => vo(e, r, l)
  };
}
function Pi(t, e, r, n, o) {
  const { messages: i, messageResolver: l, localeFallbacker: s } = t, a = s(t, n, r);
  for (let p = 0; p < a.length; p++) {
    const b = kt(i, a[p]);
    if (b == null)
      continue;
    let y = b === o ? null : l(b, e);
    if (y === null && (y = kt(b, e)), ge(y))
      return y;
  }
  return null;
}
function Li(t, e, r, n, o) {
  const { modifiers: i, pluralRules: l, messageResolver: s, fallbackLocale: a, fallbackContext: p } = t, b = gt(n.fallbackWarn) ? n.fallbackWarn : t.fallbackWarn, y = gt(n.missingWarn) ? n.missingWarn : t.missingWarn, L = {
    locale: e,
    modifiers: i,
    pluralRules: l,
    messages: (M, $) => {
      let m = s(r, M);
      if (m == null && $ && p && Pi(t, M, e, a, r) != null && (m = nr(t, M, e, a, b, y)[0]), m == null && (p || $)) {
        const [T, , A] = nr(
          p || t,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          M,
          e,
          a,
          b,
          y
        );
        m = T ?? s(A, M);
      }
      if (V(m) || Qt(m)) {
        let T = !1;
        const f = Qn(t, M, e, m, M, () => {
          T = !0;
        });
        return T ? Kr : f;
      } else return Bt(m) ? m : Kr;
    }
  }, x = Oi(t.processor, o);
  return x && (L.processor = x), n.list && (L.list = n.list), n.named && (L.named = n.named, o && (L.escapeNamed = !0)), Ot(n.plural) && (L.pluralIndex = n.plural), L;
}
Ts();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const Ci = "11.4.27";
function Ii() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (De().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const Mt = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: Us,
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
function xt(t, ...e) {
  return Fe(t, null, void 0);
}
const sr = /* @__PURE__ */ Yt("__translateVNode"), ir = /* @__PURE__ */ Yt("__datetimeParts"), ar = /* @__PURE__ */ Yt("__numberParts"), Si = Yt("__setPluralRules"), Ri = /* @__PURE__ */ Yt("__injectWithOption"), se = /* @__PURE__ */ Yt("__dispose");
let Jn = null;
{
  const t = De().__VUE_INSTANCE_SETTERS__;
  _t(t) && t.push((e) => {
    Jn = e;
  });
}
function zt(t) {
  return !!gn(t);
}
function _e(t) {
  if (!at(t) || Qt(t))
    return t;
  for (const e in t)
    if (At(t, e))
      if (!e.includes("."))
        at(t[e]) && _e(t[e]);
      else {
        const r = e.split("."), n = r.length - 1;
        let o = t, i = !1;
        for (let s = 0; s < n; s++) {
          if (r[s] === "__proto__")
            throw new Error(`unsafe key: ${r[s]}`);
          if (r[s] in o || (o[r[s]] = ft()), !at(o[r[s]])) {
            i = !0;
            break;
          }
          if (Qt(o[r[s]]) && $n.includes(r[s + 1])) {
            i = !0;
            break;
          }
          o = o[r[s]];
        }
        i || (o[r[n]] = t[e], delete t[e]);
        const l = o[r[n]];
        at(l) && _e(l);
      }
  return t;
}
function Zn(t, e) {
  const { messages: r, __i18n: n, messageResolver: o, flatJson: i } = e, l = ht(r) ? r : _t(n) ? ft() : { [t]: ft() };
  if (_t(n) && n.forEach((s) => {
    if ("locale" in s && "resource" in s) {
      const { locale: a, resource: p } = s;
      if (a) {
        if (zt(a))
          return;
        l[a] = kt(l, a) || ft(), Ie(p, l[a]);
      } else
        Ie(p, l);
    } else
      V(s) && Ie(JSON.parse(s), l);
  }), o == null && i)
    for (const s in l)
      At(l, s) && _e(l[s]);
  return l;
}
function to(t) {
  return t.type;
}
function Mi(t, e, r) {
  let n = at(e.messages) ? e.messages : ft();
  "__i18nGlobal" in r && (n = Zn(t.locale.value, {
    messages: n,
    __i18n: r.__i18nGlobal
  }));
  const o = Object.keys(n);
  o.length && o.forEach((i) => {
    t.mergeLocaleMessage(i, n[i]);
  });
  {
    if (at(e.datetimeFormats)) {
      const i = Object.keys(e.datetimeFormats);
      i.length && i.forEach((l) => {
        t.mergeDateTimeFormat(l, e.datetimeFormats[l]);
      });
    }
    if (at(e.numberFormats)) {
      const i = Object.keys(e.numberFormats);
      i.length && i.forEach((l) => {
        t.mergeNumberFormat(l, e.numberFormats[l]);
      });
    }
  }
}
function zr(t) {
  return mo(go, null, t, 0);
}
function _r() {
  return Jn ?? uo();
}
function eo(t) {
  return t.scope;
}
function Ni(t, e) {
  const r = eo(t);
  r.active ? r.run(() => pn(e)) : e();
}
const Xr = "__INTLIFY_META__", Qr = () => [], xi = () => !1;
let Jr = 0;
function Zr(t) {
  return ((e, r, n, o) => t(r, n, _r() || void 0, o));
}
const Ai = /* @__NO_SIDE_EFFECTS__ */ () => {
  const t = _r();
  let e = null;
  return t && (e = to(t)[Xr]) ? { [Xr]: e } : null;
};
function lr(t = {}) {
  const { __root: e, __injectWithOption: r } = t, n = e === void 0, o = t.flatJson, i = Re ? lo : co;
  let l = gt(t.inheritLocale) ? t.inheritLocale : !0;
  const s = i(
    // prettier-ignore
    e && l ? e.locale.value : V(t.locale) ? t.locale : Ne
  ), a = i(
    // prettier-ignore
    e && l ? e.fallbackLocale.value : V(t.fallbackLocale) || _t(t.fallbackLocale) || ht(t.fallbackLocale) || t.fallbackLocale === !1 ? t.fallbackLocale : s.value
  ), p = i(Zn(s.value, t)), b = i(ht(t.datetimeFormats) ? t.datetimeFormats : { [s.value]: {} }), y = i(ht(t.numberFormats) ? t.numberFormats : { [s.value]: {} });
  let k = e ? e.missingWarn : gt(t.missingWarn) || Me(t.missingWarn) ? t.missingWarn : !0, L = e ? e.fallbackWarn : gt(t.fallbackWarn) || Me(t.fallbackWarn) ? t.fallbackWarn : !0, x = e ? e.fallbackRoot : gt(t.fallbackRoot) ? t.fallbackRoot : !0, M = !!t.fallbackFormat, $ = mt(t.missing) ? t.missing : null, m = mt(t.missing) ? Zr(t.missing) : null, T = mt(t.postTranslation) ? t.postTranslation : null, A = e ? e.warnHtmlMessage : gt(t.warnHtmlMessage) ? t.warnHtmlMessage : !0, f = !!t.escapeParameter;
  const C = e ? e.modifiers : ht(t.modifiers) ? t.modifiers : {};
  let v = t.pluralRules || e && e.pluralRules, d;
  d = (() => {
    n && qr(null);
    const P = {
      version: Ci,
      locale: s.value,
      fallbackLocale: a.value,
      messages: p.value,
      modifiers: C,
      pluralRules: v,
      missing: m === null ? void 0 : m,
      missingWarn: k,
      fallbackWarn: L,
      fallbackFormat: M,
      unresolving: !0,
      postTranslation: T === null ? void 0 : T,
      warnHtmlMessage: A,
      escapeParameter: f,
      messageResolver: t.messageResolver,
      messageCompiler: t.messageCompiler,
      __meta: { framework: "vue" }
    };
    P.datetimeFormats = b.value, P.numberFormats = y.value;
    const R = li(P);
    return n && qr(R), R;
  })(), Le(d, s.value, a.value);
  function U() {
    return [
      s.value,
      a.value,
      p.value,
      b.value,
      y.value
    ];
  }
  const W = fe({
    get: () => s.value,
    set: (P) => {
      d.locale = P, s.value = P;
    }
  });
  function g(P) {
    n || (d.fallbackContext = ai());
    try {
      return P();
    } finally {
      n || (d.fallbackContext = void 0);
    }
  }
  function h(P) {
    g(() => Le(d, s.value, P));
  }
  const D = fe({
    get: () => a.value,
    set: (P) => {
      a.value = P, d.fallbackLocale = a.value, h(a.value);
    }
  }), w = fe(() => p.value), K = /* @__PURE__ */ fe(() => b.value), X = /* @__PURE__ */ fe(() => y.value);
  function rt() {
    return mt(T) ? T : null;
  }
  function z(P) {
    T = P, d.postTranslation = P;
  }
  function nt() {
    return $;
  }
  function q(P) {
    m = mt(P) ? Zr(P) : null, $ = mt(P) ? P : null, d.missing = m;
  }
  const dt = (P, R, vt, Et, Vt, oo) => {
    U();
    let re;
    try {
      __INTLIFY_PROD_DEVTOOLS__, re = g(() => P(d));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (vt !== "translate exists" && // for not `te` (e.g `t`)
    Ot(re) && re === qe || vt === "translate exists" && !re) {
      const [so, ba, ma] = R();
      return e && x ? Et(e) : Vt(so);
    } else {
      if (oo(re))
        return re;
      throw xt(Mt.UNEXPECTED_RETURN_TYPE);
    }
  };
  function J(...P) {
    return dt((R) => Reflect.apply(Gr, null, [R, ...P]), () => or(...P), "translate", (R) => Reflect.apply(R.t, R, [...P]), (R) => R, (R) => V(R));
  }
  function ct(...P) {
    const [R, vt, Et] = P;
    if (Et && !at(Et))
      throw xt(Mt.INVALID_ARGUMENT);
    return J(R, vt, wt({ resolvedMessage: !0 }, Et || {}));
  }
  function st(...P) {
    return dt((R) => Reflect.apply(Vr, null, [R, ...P]), () => er(...P), "datetime format", (R) => Reflect.apply(R.d, R, [...P]), () => xe, (R) => V(R) || _t(R));
  }
  function G(...P) {
    return dt((R) => Reflect.apply(Yr, null, [R, ...P]), () => rr(...P), "number format", (R) => Reflect.apply(R.n, R, [...P]), () => xe, (R) => V(R) || _t(R));
  }
  function bt(P) {
    return P.map((R) => V(R) || Ot(R) || gt(R) ? zr(String(R)) : R);
  }
  const j = {
    normalize: bt,
    interpolate: (P) => P,
    type: "vnode"
  };
  function ot(...P) {
    return dt((R) => {
      let vt;
      const Et = R;
      try {
        Et.processor = j, vt = Reflect.apply(Gr, null, [Et, ...P]);
      } finally {
        Et.processor = null;
      }
      return vt;
    }, () => or(...P), "translate", (R) => R[sr](...P), (R) => [zr(R)], (R) => _t(R));
  }
  function _(...P) {
    return dt((R) => Reflect.apply(Yr, null, [R, ...P]), () => rr(...P), "number format", (R) => R[ar](...P), Qr, (R) => V(R) || _t(R));
  }
  function I(...P) {
    return dt((R) => Reflect.apply(Vr, null, [R, ...P]), () => er(...P), "datetime format", (R) => R[ir](...P), Qr, (R) => V(R) || _t(R));
  }
  function F(P) {
    v = P, d.pluralRules = v;
  }
  function H(P, R) {
    const vt = ut(P), Et = d.messageResolver(vt, R);
    return Et === null ? kt(vt, R) : Et;
  }
  function tt(P, R) {
    return dt(() => {
      if (!P)
        return !1;
      const vt = V(R) ? R : s.value, Et = V(R) ? [vt] : d.localeFallbacker(d, a.value, vt);
      for (let Vt = 0; Vt < Et.length; Vt++)
        if (ge(H(Et[Vt], P)))
          return !0;
      return !1;
    }, () => [P], "translate exists", (vt) => Reflect.apply(vt.te, vt, [P, R]), xi, (vt) => gt(vt));
  }
  function Q(P) {
    let R = null;
    const vt = d.localeFallbacker(d, a.value, s.value);
    for (let Et = 0; Et < vt.length; Et++) {
      const Vt = H(vt[Et], P);
      if (Vt != null) {
        R = Vt;
        break;
      }
    }
    return R;
  }
  function B(P) {
    const R = Q(P);
    return R ?? (e && x ? e.tm(P) || {} : {});
  }
  function ut(P) {
    return kt(p.value, P) || {};
  }
  function Rt(P, R) {
    zt(P) || (o && _e(R), p.value[P] = R, d.messages = p.value);
  }
  function c(P, R) {
    zt(P) || (p.value[P] = kt(p.value, P) || {}, o && _e(R), Ie(R, p.value[P]), d.messages = p.value);
  }
  function u(P) {
    return kt(b.value, P) || {};
  }
  function O(P, R) {
    zt(P) || (b.value[P] = R, d.datetimeFormats = b.value, jr(d, P, R));
  }
  function N(P, R) {
    zt(P) || (b.value[P] = wt(kt(b.value, P) || {}, R), d.datetimeFormats = b.value, jr(d, P, R));
  }
  function it(P) {
    return kt(y.value, P) || {};
  }
  function yt(P, R) {
    zt(P) || (y.value[P] = R, d.numberFormats = y.value, Hr(d, P, R));
  }
  function Nt(P, R) {
    zt(P) || (y.value[P] = wt(kt(y.value, P) || {}, R), d.numberFormats = y.value, Hr(d, P, R));
  }
  Jr++, Ce(a, () => h(a.value), { deep: !0, flush: "sync" }), e && Re && (Ce(e.locale, (P) => {
    l && (s.value = P, d.locale = P, Le(d, s.value, a.value));
  }), Ce(e.fallbackLocale, (P) => {
    l && (a.value = P, d.fallbackLocale = a.value, Le(d, s.value, a.value));
  }));
  const It = {
    id: Jr,
    locale: W,
    fallbackLocale: D,
    get inheritLocale() {
      return l;
    },
    set inheritLocale(P) {
      l = P, P && e && (W.value = e.locale.value, D.value = e.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(p.value).sort();
    },
    messages: w,
    get modifiers() {
      return C;
    },
    get pluralRules() {
      return v || {};
    },
    get isGlobal() {
      return n;
    },
    get missingWarn() {
      return k;
    },
    set missingWarn(P) {
      k = P, d.missingWarn = k;
    },
    get fallbackWarn() {
      return L;
    },
    set fallbackWarn(P) {
      L = P, d.fallbackWarn = L;
    },
    get fallbackRoot() {
      return x;
    },
    set fallbackRoot(P) {
      x = P;
    },
    get fallbackFormat() {
      return M;
    },
    set fallbackFormat(P) {
      M = P, d.fallbackFormat = M;
    },
    get warnHtmlMessage() {
      return A;
    },
    set warnHtmlMessage(P) {
      A = P, d.warnHtmlMessage = P;
    },
    get escapeParameter() {
      return f;
    },
    set escapeParameter(P) {
      f = P, d.escapeParameter = P;
    },
    t: J,
    getLocaleMessage: ut,
    setLocaleMessage: Rt,
    mergeLocaleMessage: c,
    getPostTranslationHandler: rt,
    setPostTranslationHandler: z,
    getMissingHandler: nt,
    setMissingHandler: q,
    [Si]: F
  };
  return It.datetimeFormats = K, It.numberFormats = X, It.rt = ct, It.te = tt, It.tm = B, It.d = st, It.n = G, It.getDateTimeFormat = u, It.setDateTimeFormat = O, It.mergeDateTimeFormat = N, It.getNumberFormat = it, It.setNumberFormat = yt, It.mergeNumberFormat = Nt, It[Ri] = r, It[sr] = ot, It[ir] = I, It[ar] = _, It;
}
const hr = {
  tag: {
    type: [String, Object]
  },
  locale: {
    type: String
  },
  scope: {
    type: String,
    // NOTE: avoid https://github.com/microsoft/rushstack/issues/1050
    validator: (t) => t === "parent" || t === "global",
    default: "parent"
    /* ComponentI18nScope */
  },
  i18n: {
    type: Object
  }
};
function Di({ slots: t }, e) {
  return e.length === 1 && e[0] === "default" ? (t.default ? t.default() : []).reduce((n, o) => [
    ...n,
    // prettier-ignore
    ...o.type === fn ? o.children : [o]
  ], []) : e.reduce((r, n) => {
    const o = t[n];
    return o && (r[n] = o()), r;
  }, ft());
}
function ro() {
  return fn;
}
const $i = /* @__PURE__ */ dr({
  /* eslint-disable */
  name: "i18n-t",
  props: wt({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (t) => Ot(t) || !isNaN(t)
    }
  }, hr),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(t, e) {
    const { slots: r, attrs: n } = e, o = t.i18n || yr({
      useScope: t.scope,
      __useComponent: !0
    });
    return () => {
      const i = () => {
        const a = Object.keys(r).filter((y) => y[0] !== "_"), p = ft();
        t.locale && (p.locale = t.locale), t.plural !== void 0 && (p.plural = V(t.plural) ? +t.plural : t.plural);
        const b = Di(e, a);
        return o[sr](t.keypath, b, p);
      }, l = wt(ft(), n), s = V(t.tag) || at(t.tag) ? t.tag : ro();
      return at(s) ? Se(s, l, { default: i }) : Se(s, l, i());
    };
  }
}), tn = $i;
function Fi(t) {
  return _t(t) && !V(t[0]);
}
function no(t, e, r, n) {
  const { slots: o, attrs: i } = e;
  return () => {
    const l = () => {
      const p = { part: !0 };
      let b = ft();
      t.locale && (p.locale = t.locale), V(t.format) ? p.key = t.format : at(t.format) && (V(t.format.key) && (p.key = t.format.key), b = Object.keys(t.format).reduce((L, x) => r.includes(x) ? wt(ft(), L, { [x]: t.format[x] }) : L, ft()));
      const y = n(t.value, p, b);
      let k = [p.key];
      return _t(y) ? k = y.map((L, x) => {
        const M = o[L.type], $ = M ? M({ [L.type]: L.value, index: x, parts: y }) : [L.value];
        return Fi($) && ($[0].key = `${L.type}-${x}`), $;
      }) : V(y) && (k = [y]), k;
    }, s = wt(ft(), i), a = V(t.tag) || at(t.tag) ? t.tag : ro();
    return at(a) ? Se(a, s, { default: l }) : Se(a, s, l());
  };
}
const Ui = /* @__PURE__ */ dr({
  /* eslint-disable */
  name: "i18n-n",
  props: wt({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, hr),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(t, e) {
    const r = t.i18n || yr({
      useScope: t.scope,
      __useComponent: !0
    });
    return no(t, e, Xn, (...n) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      r[ar](...n)
    ));
  }
}), en = Ui;
function qi(t, e) {
  const r = t;
  if (t.mode === "composition")
    return r.__getInstance(e) || t.global;
  {
    const n = r.__getInstance(e);
    return n != null ? n.__composer : t.global.__composer;
  }
}
function Wi(t) {
  const e = (l) => {
    const { instance: s, value: a } = l;
    if (!s || !s.$)
      throw xt(Mt.UNEXPECTED_ERROR);
    const p = qi(t, s.$), b = rn(a);
    return [
      Reflect.apply(p.t, p, [...nn(b)]),
      p
    ];
  };
  return {
    created: (l, s) => {
      const [a, p] = e(s);
      if (Re) {
        const b = eo(s.instance.$);
        b.active && (l.__i18nWatcher = b.run(() => Ce(p.locale, () => {
          s.instance && s.instance.$forceUpdate();
        })));
      }
      l.__composer = p, l.textContent = a;
    },
    unmounted: (l) => {
      Re && l.__i18nWatcher && (l.__i18nWatcher(), l.__i18nWatcher = void 0, delete l.__i18nWatcher), l.__composer && (l.__composer = void 0, delete l.__composer);
    },
    beforeUpdate: (l, { value: s }) => {
      if (l.__composer) {
        const a = l.__composer, p = rn(s);
        l.textContent = Reflect.apply(a.t, a, [
          ...nn(p)
        ]);
      }
    },
    getSSRProps: (l) => {
      const [s] = e(l);
      return { textContent: s };
    }
  };
}
function rn(t) {
  if (V(t))
    return { path: t };
  if (ht(t)) {
    if (!("path" in t))
      throw xt(Mt.REQUIRED_VALUE, "path");
    return t;
  } else
    throw xt(Mt.INVALID_VALUE);
}
function nn(t) {
  const { path: e, locale: r, args: n, choice: o, plural: i } = t, l = {}, s = n || {};
  return V(r) && (l.locale = r), Ot(o) && (l.plural = o), Ot(i) && (l.plural = i), [e, s, l];
}
function Bi(t, e, ...r) {
  const n = ht(r[0]) ? r[0] : {};
  (gt(n.globalInstall) ? n.globalInstall : !0) && ([tn.name, "I18nT"].forEach((i) => t.component(i, tn)), [en.name, "I18nN"].forEach((i) => t.component(i, en)), [an.name, "I18nD"].forEach((i) => t.component(i, an))), t.directive("t", Wi(e));
}
const Vi = /* @__PURE__ */ Yt("global-vue-i18n");
function ji(t = {}) {
  const e = gt(t.globalInjection) ? t.globalInjection : !0, r = /* @__PURE__ */ new Map(), [n, o] = Yi(t), i = /* @__PURE__ */ Yt("");
  function l(b) {
    return r.get(b) || null;
  }
  function s(b, y) {
    r.set(b, y);
  }
  function a(b) {
    r.delete(b);
  }
  const p = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(b, ...y) {
      if (b.__VUE_I18N_SYMBOL__ = i, b.provide(b.__VUE_I18N_SYMBOL__, p), ht(y[0])) {
        const x = y[0];
        p.__composerExtend = x.__composerExtend, p.__vueI18nExtend = x.__vueI18nExtend;
      }
      let k = null;
      e && (k = Ji(b, p.global)), Bi(b, p, ...y);
      const L = b.unmount;
      b.unmount = () => {
        k && k(), p.dispose(), L();
      };
    },
    // global accessor
    get global() {
      return o;
    },
    dispose() {
      n.stop();
    },
    // @internal
    __instances: r,
    // @internal
    __getInstance: l,
    // @internal
    __setInstance: s,
    // @internal
    __deleteInstance: a
  };
  return p;
}
function yr(t = {}) {
  const e = _r();
  if (e == null)
    throw xt(Mt.MUST_BE_CALL_SETUP_TOP);
  if (!e.isCE && e.appContext.app != null && !e.appContext.app.__VUE_I18N_SYMBOL__)
    throw xt(Mt.NOT_INSTALLED);
  const r = Hi(e), n = Gi(r), o = to(e), i = Ki(t, o);
  if (i === "global")
    return Mi(n, t, o), n;
  if (i === "parent") {
    let a = on(r, e, t.__useComponent);
    return a == null && (a = n), a;
  }
  if (i === "isolated") {
    if (r.mode !== "composition")
      throw xt(Mt.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const a = r, p = wt({}, t), b = on(r, e);
    p.__root = b || n;
    const y = lr(p);
    return a.__composerExtend && (y[se] = a.__composerExtend(y)), po() && pn(() => {
      const L = y[se];
      L && (L(), delete y[se]);
    }), y;
  }
  const l = r;
  let s = l.__getInstance(e);
  if (s == null) {
    const a = wt({}, t);
    "__i18n" in o && (a.__i18n = o.__i18n), n && (a.__root = n), s = lr(a), l.__composerExtend && (s[se] = l.__composerExtend(s)), l.__setInstance(e, s), Xi(l, e, s);
  }
  return s;
}
function Yi(t, e) {
  const r = io(), n = r.run(() => lr(t));
  if (n == null)
    throw xt(Mt.UNEXPECTED_ERROR);
  return [r, n];
}
function Hi(t) {
  const e = fo(t.isCE ? Vi : t.appContext.app.__VUE_I18N_SYMBOL__);
  if (!e)
    throw xt(t.isCE ? Mt.NOT_INSTALLED_WITH_PROVIDE : Mt.UNEXPECTED_ERROR);
  return e;
}
function Ki(t, e) {
  return ur(t) ? "__i18n" in e ? "local" : "global" : t.useScope ? t.useScope : "local";
}
function Gi(t) {
  return t.mode === "composition" ? t.global : t.global.__composer;
}
function on(t, e, r = !1) {
  let n = null;
  const o = e.root;
  let i = zi(e, r);
  for (; i != null; ) {
    const l = t;
    if (t.mode === "composition" && (n = l.__getInstance(i)), n != null || o === i)
      break;
    i = i.parent;
  }
  return n;
}
function zi(t, e = !1) {
  return t == null ? null : e && t.vnode.ctx || t.parent;
}
function Xi(t, e, r) {
  bo(() => {
  }, e), Ni(e, () => {
    const n = r;
    t.__deleteInstance(e);
    const o = n[se];
    o && (o(), delete n[se]);
  });
}
const Qi = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], sn = ["t", "rt", "d", "n", "tm", "te"];
function Ji(t, e) {
  const r = /* @__PURE__ */ Object.create(null);
  return Qi.forEach((o) => {
    const i = Object.getOwnPropertyDescriptor(e, o);
    if (!i)
      throw xt(Mt.UNEXPECTED_ERROR);
    const l = ao(i.value) ? {
      get() {
        return i.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(s) {
        i.value.value = s;
      }
    } : {
      get() {
        return i.get && i.get();
      }
    };
    Object.defineProperty(r, o, l);
  }), t.config.globalProperties.$i18n = r, sn.forEach((o) => {
    const i = Object.getOwnPropertyDescriptor(e, o);
    if (!i || !i.value)
      throw xt(Mt.UNEXPECTED_ERROR);
    Object.defineProperty(t.config.globalProperties, `$${o}`, i);
  }), () => {
    delete t.config.globalProperties.$i18n, sn.forEach((o) => {
      delete t.config.globalProperties[`$${o}`];
    });
  };
}
const Zi = /* @__PURE__ */ dr({
  /* eslint-disable */
  name: "i18n-d",
  props: wt({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, hr),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(t, e) {
    const r = t.i18n || yr({
      useScope: t.scope,
      __useComponent: !0
    });
    return no(t, e, zn, (...n) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      r[ir](...n)
    ));
  }
}), an = Zi;
Ii();
ri(xs);
ni(Zs);
oi(Ws);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const t = De();
  t.__INTLIFY__ = !0, As(t.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const ze = ji({
  globalInjection: !0,
  locale: typeof document > "u" ? "en" : document.documentElement.lang || "en",
  fallbackLocale: "en",
  messages: yo,
  missingWarn: !1,
  fallbackWarn: !1
});
function S(t, ...e) {
  if (!t) return "";
  const r = typeof document > "u" ? "" : document.documentElement.lang;
  r && ze.global.locale.value !== r && (ze.global.locale.value = r);
  const n = ze.global.t(t, ...e);
  return n !== t ? n : typeof window < "u" && typeof window.gettext == "function" ? window.gettext(t) : t;
}
function he(t) {
  if (t)
    try {
      if (typeof t.matches == "function" && t.matches("#graph,[data-d3-single]"))
        return t;
      if (typeof t.querySelector == "function") {
        const e = t.querySelector("#graph,[data-d3-single]");
        if (e) return e;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function vr() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function ye(t, e, r) {
  const n = vr();
  let o = 0, i = 0;
  if (t && (o = t.clientWidth || 0, i = t.clientHeight || 0), (!o || !i) && n)
    try {
      !o && e && (o = n(e).width() || 0), !i && r && (i = n(r).height() || 0);
    } catch {
    }
  return { width: o, height: i };
}
function ae(t, e) {
  if (t && typeof t.querySelector == "function") {
    const n = t.querySelector(e);
    if (n && n.clientWidth) return n.clientWidth;
    if (t.clientWidth) return t.clientWidth;
  }
  const r = vr();
  if (r)
    try {
      const n = r(e).width();
      if (n) return n;
    } catch {
    }
  return 0;
}
function ve({ hostEl: t, singleEl: e, single: r }) {
  if (r) return e ? [e] : [];
  const n = vr(), o = t || (typeof document < "u" ? document : null);
  if (n && o)
    try {
      if (o === document) return n("#grid").find(".graph").toArray();
      const i = n(o).find(".graph").toArray();
      if (i.length) return i;
    } catch {
    }
  return o && typeof o.querySelectorAll == "function" ? Array.from(o.querySelectorAll(".graph")) : [];
}
function ta(t) {
  const e = t || (typeof document < "u" ? document : null);
  if (!(!e || typeof e.querySelectorAll != "function"))
    try {
      e.querySelectorAll("svg").forEach((r) => r.remove());
    } catch {
    }
}
const et = (t) => t && t.charAt(0).toUpperCase() + t.slice(1), Z = (t, e) => window.grid.formatNumber(t, e), lt = (t) => window.admin_escape(t);
function le(t = "table") {
  return { mountRoot: null, currentMode: t || "table" };
}
function ce(t, e, r, n) {
  t.mountRoot = e || null, r && n(r, e);
}
function de(t, e, r) {
  e && r(e, t.mountRoot);
}
function ue(t, e) {
  try {
    ta(e || t.mountRoot);
  } catch {
  }
  t.mountRoot = null;
}
function pe(t, e) {
  t.currentMode = e || "table";
}
function Xt(t) {
  return `&nbsp;<a href="${t}"><span class="context cross fa fa-caret-right"></span></a>`;
}
function Ae({
  high: t = 800,
  low: e = 550,
  tall: r = 360,
  short: n = 450
} = {}) {
  return function() {
    if (typeof window > "u" || !window.jQuery) return null;
    const i = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: i > t || i < e ? r : i - n
    };
  };
}
const ea = {
  __name: "BufferReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(t) {
    const e = {
      inventory: "var(--frepple-color-inventory, #8BBA00)",
      safetystock: "var(--frepple-color-safetystock, #FF0000)",
      consumed: "var(--frepple-color-consumed, #F6BD0F)",
      consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
      produced: "var(--frepple-color-produced, #2B95EC)",
      producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
      backlog: "var(--frepple-color-backlog, #000000)"
    };
    function r({
      prefix: n = "",
      mode: o = "table",
      d3: i = null,
      graph: l = null
    } = {}) {
      const s = {}, a = {};
      let p = [];
      const b = le(o);
      let y = [], k = [];
      function L(g, h, D) {
        y = g || [], k = h || [], p = D || [];
        for (const w in s) delete s[w];
        for (const w in a) delete a[w];
        for (let w = 0; w < y.length; w++)
          s[w] = y[w].key, a[y[w].key] = w;
      }
      function x(g, h, D) {
        return `${n}/data/input/operationplanmaterial/buffer/${lt(g.buffer)}/?flowdate__gte=${h.colModel.startdate}&flowdate__lt=${h.colModel.enddate}` + (D ? `&${D}` : "") + "&noautofilter";
      }
      function M(g) {
        return g.batch === void 0 || g.batch === "" ? "" : "&batch=" + lt(g.batch);
      }
      const $ = {
        consumed: "quantity__lt=0",
        consumed_confirmed: "quantity__lt=0&operationplan__status__in=confirmed,approved,completed",
        consumed_proposed: "quantity__lt=0&operationplan__status=proposed",
        consumedMO: "quantity__lt=0&operationplan__type__in=MO,WO",
        consumedMO_confirmed: "quantity__lt=0&operationplan__status__in=confirmed,approved,completed&operationplan__type__in=MO,WO",
        consumedMO_proposed: "quantity__lt=0&operationplan__status=proposed&operationplan__type__in=MO,WO",
        consumedDO: "quantity__lt=0&operationplan__type=DO",
        consumedDO_confirmed: "quantity__lt=0&operationplan__status__in=confirmed,approved,completed&operationplan__type=DO",
        consumedDO_proposed: "quantity__lt=0&operationplan__status=proposed&operationplan__type=DO",
        produced: "quantity__gte=0",
        produced_confirmed: "quantity__gte=0&operationplan__status__in=confirmed,approved,completed",
        produced_proposed: "quantity__gte=0&operationplan__status=proposed",
        producedMO: "quantity__gte=0&noautofilter&operationplan__type__in=MO,WO",
        producedMO_confirmed: "quantity__gte=0&operationplan__status__in=confirmed,approved,completed&noautofilter&operationplan__type__in=MO,WO",
        producedMO_proposed: "quantity__gte=0&operationplan__status=proposed&noautofilter&operationplan__type__in=MO,WO",
        producedDO: "quantity__gte=0&noautofilter&operationplan__type=DO",
        producedDO_confirmed: "quantity__gte=0&operationplan__status__in=confirmed,approved,completed&noautofilter&operationplan__type=DO",
        producedDO_proposed: "quantity__gte=0&operationplan__status=proposed&noautofilter&operationplan__type=DO",
        producedPO: "quantity__gte=0&noautofilter&operationplan__type=PO",
        producedPO_confirmed: "quantity__gte=0&noautofilter&operationplan__type=PO&operationplan__status__in=confirmed,approved,completed",
        producedPO_proposed: "quantity__gte=0&noautofilter&operationplan__type=PO&operationplan__status=proposed"
      };
      function m(g, h, D) {
        if (g === "consumedSO" || g === "consumedFcst") {
          const w = g === "consumedSO";
          return `${n}/data/input/deliveryorder/consumed/${lt(h.item)}/${lt(h.location)}/${D.colModel.startdate}/${D.colModel.enddate}/?noautofilter${M(h)}&orders=${w ? "True" : "False"}`;
        }
        if (g.startsWith("work_in_progress_mo")) {
          let w = "";
          return g === "work_in_progress_mo_confirmed" ? w = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : g === "work_in_progress_mo_proposed" && (w = "&operationplan__status=proposed&noautofilter"), `${n}/data/input/manufacturingorder/operationplanmaterial/${lt(h.item)}/${lt(h.location)}/${D.colModel.enddate}/?noautofilter${M(h)}${w}`;
        }
        if (g.startsWith("on_order_po") || g === "proposed_ordering") {
          if (g === "proposed_ordering")
            return `${n}/data/input/purchaseorder/?noautofilter&item=${lt(h.item)}&location=${lt(h.location)}&startdate__lt=${D.colModel.enddate}&startdate__gte=${D.colModel.startdate}&status=proposed${M(h)}`;
          let w = "";
          return g === "on_order_po_confirmed" ? w = "&operationplan__status__in=confirmed,approved,completed" : g === "on_order_po_proposed" && (w = "&operationplan__status=proposed"), `${n}/data/input/purchaseorder/operationplanmaterial/${lt(h.item)}/${lt(h.location)}/${D.colModel.enddate}/?noautofilter${M(h)}${w}`;
        }
        if (g.startsWith("in_transit_do")) {
          let w = "";
          return g === "in_transit_do_confirmed" ? w = "&operationplan__status__in=confirmed,approved,completed" : g === "in_transit_do_proposed" && (w = "&operationplan__status=proposed"), `${n}/data/input/distributionorder/operationplanmaterial/${lt(h.item)}/${lt(h.location)}/${D.colModel.enddate}/?noautofilter${M(h)}${w}`;
        }
        if (g === "open_orders" || g === "total_demand") {
          const w = g === "open_orders" ? "due__" : "demand__due__", K = D.colModel.startdate;
          return `${n}/data/input/demand/?noautofilter&item=${lt(h.item)}&location=${lt(h.location)}&${w}gte=${K}&${w}${D.colModel.enddate ? "lt" : "lte"}=${D.colModel.enddate}${M(h)}`;
        }
        if (g === "net_forecast")
          return `${n}/forecast/?noautofilter&item=${lt(h.item)}&location=${lt(h.location)}`;
        if (g === "order_backlog" || g === "forecast_backlog" || g === "total_backlog") {
          const w = g === "forecast_backlog" ? "orders=False&" : "";
          return `${n}/data/input/deliveryorder/?noautofilter&item=${lt(h.item)}&location=${lt(h.location)}&${w}duedate__lt=${D.colModel.enddate}&enddate__gte=${D.colModel.enddate}${M(h)}`;
        }
        return $[g] ? x(h, D, $[g]) : null;
      }
      function T(g, h, D) {
        const w = g[a.startoh], K = g[a.safetystock];
        let X;
        w < 0 && !h.colModel.history ? X = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : w >= K || K === 0 || h.colModel.history ? X = "<div>" : X = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(w / K * 165) + ",0,0.2) 40%, rgba(255," + Math.round(w / K * 165) + ',0,0.2) 60%, white 100%)">';
        for (const rt in k) {
          const z = s[k[rt]];
          switch (z) {
            case "startohdoc":
              h.colModel.history || (X += g[k[rt]]), X += "<br>";
              break;
            case "startoh":
              g[k[rt]] !== null && (w < 0 || !(w >= K || K === 0) ? X += '<span style="color: red; font-weight: bold">' + Z(g[k[rt]]) + "</span>" : X += Z(g[k[rt]])), X += "<br>";
              break;
            case "safetystock":
              g[k[rt]] !== null && (X += Z(g[k[rt]])), X += "<br>";
              break;
            case "color":
              h.colModel.history ? X += "<br>" : g[a.color] !== 0 ? X += Z(
                D.is_ip_buffer === "True" ? g[a.color] : Math.abs(g[a.color])
              ) + (D.is_ip_buffer === "True" ? " %" : " days " + (g[a.color] < 0 ? "early" : "late")) + "<br>" : X += "0" + (D.is_ip_buffer === "True" ? " %" : "") + "<br>";
              break;
            default: {
              const nt = y[k[rt]];
              if (h.colModel.history) {
                X += "<br>";
                break;
              }
              if (nt && nt.hidden) {
                X += "<br>";
                break;
              }
              const q = g[a[z]];
              if (q !== 0 && q !== null && q !== void 0) {
                const dt = m(z, D, h);
                X += Z(q) + (dt ? Xt(dt) : "") + "<br>";
              } else X += "0<br>";
            }
          }
        }
        return X += "</div>", X;
      }
      function A(g, h = null) {
        h && (b.mountRoot = h);
        const D = h || b.mountRoot, w = i;
        if (!w) return;
        const K = l;
        window.jQuery("#curerror").html("");
        const X = he(D), rt = !!X, z = rt ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, nt = rt ? X : null, q = rt ? ye(X, "#graph", "#graph") : { width: ae(D, "#grid_graph"), height: 80 }, dt = Math.max(q.width - z.left - z.right, 0), J = q.height - z.top - z.bottom, ct = /* @__PURE__ */ new Set();
        for (const _ of k) ct.add(y[_].key);
        const st = [];
        let G = 0;
        for (const _ in p)
          st.push(p[_].name), G = Math.max(p[_].name.length, G);
        const bt = w.scale.ordinal().domain(st).rangeRoundBands([0, dt], 0), Y = bt.rangeBand();
        !rt && b.currentMode === "graph" && K && K.header && K.header(z.left, bt);
        const j = w.scale.linear().rangeRound([J, 0]);
        (rt ? [nt] : ve({ hostEl: D, singleEl: X, single: rt })).forEach((_, I) => {
          window.jQuery(_).html("");
          const F = w.select(_).append("svg").attr("class", "graphcell").attr("width", dt + z.left + z.right).attr("height", J + z.top + z.bottom).append("g").attr("transform", "translate(" + z.left + "," + z.top + ")");
          let H = 0, tt = 0;
          const Q = [];
          for (const c in p) {
            const u = g.rows[I][p[c].name];
            Q.push({
              buffer: g.rows[I].buffer,
              bucket: c,
              startinv: u[a.startoh],
              startohdoc: u[a.startohdoc],
              safetystock: u[a.safetystock],
              consumed: u[a.consumed],
              consumed_proposed: u[a.consumed_proposed],
              consumed_confirmed: u[a.consumed_confirmed],
              consumedMO: u[a.consumedMO],
              consumedDO: u[a.consumedDO],
              consumedMO_confirmed: u[a.consumedMO_confirmed],
              consumedMO_proposed: u[a.consumedMO_proposed],
              consumedDO_confirmed: u[a.consumedDO_confirmed],
              consumedDO_proposed: u[a.consumedDO_proposed],
              consumedSO: u[a.consumedSO],
              consumedFcst: u[a.consumedFcst],
              produced: u[a.produced],
              produced_confirmed: u[a.produced_confirmed],
              produced_proposed: u[a.produced_proposed],
              producedMO: u[a.producedMO],
              producedDO: u[a.producedDO],
              producedPO: u[a.producedPO],
              producedMO_proposed: u[a.producedMO_proposed],
              producedDO_proposed: u[a.producedDO_proposed],
              producedPO_proposed: u[a.producedPO_proposed],
              producedMO_confirmed: u[a.producedMO_confirmed],
              producedDO_confirmed: u[a.producedDO_confirmed],
              producedPO_confirmed: u[a.producedPO_confirmed],
              endinv: u[a.endoh],
              total_in_progress: u[a.total_in_progress],
              work_in_progress_mo: u[a.work_in_progress_mo],
              on_order_po: u[a.on_order_po],
              in_transit_do: u[a.in_transit_do],
              total_demand: u[a.total_demand],
              total_backlog: u[a.total_backlog],
              reasons: u[a.reasons]
            });
            for (const O of k) {
              const N = s[O];
              if (N === "startoh" || N === "safetystock" || N === "consumed" || N === "produced" || N === "endoh" || N === "total_backlog") {
                const it = u[O];
                it < tt && (tt = it), it > H && (H = it);
              }
            }
          }
          j.domain([tt, H]);
          const B = j(0);
          let ut;
          F.selectAll("g").data(Q).enter().append("g").attr(
            "transform",
            (c) => "translate(" + bt(p[c.bucket].name) + ",0)"
          ).each(function(c) {
            const u = w.select(this);
            if (c.produced > 0 && ct.has("produced")) {
              ut = j(c.produced);
              const O = j(c.produced_confirmed);
              c.produced_confirmed > 0 && u.append("rect").attr("width", Y / 2).attr("height", B - O).attr("x", Y / 2).attr("y", O).style("fill", e.producedConfirmed), c.produced_proposed > 0 && u.append("rect").attr("width", Y / 2).attr("height", O - ut).attr("x", Y / 2).attr("y", ut).style("fill", e.produced);
            }
            if (c.consumed > 0 && ct.has("consumed")) {
              ut = j(c.consumed);
              const O = j(c.consumed_confirmed);
              c.consumed_confirmed > 0 && u.append("rect").attr("width", Y / 2).attr("height", B - O).attr("y", O).style("fill", e.consumedConfirmed), c.consumed_proposed > 0 && u.append("rect").attr("width", Y / 2).attr("height", O - ut).attr("y", ut).style("fill", e.consumed);
            }
            u.append("rect").attr("height", J).attr("width", Y).attr(
              "fill-opacity",
              (O) => O.startinv >= 0 && (O.startinv >= O.safetystock || O.safetystock === 0) ? 0 : 0.2
            ).attr("fill", (O) => O.startinv < 0 ? "url(#gradient_0)" : O.startinv >= O.safetystock || O.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(O) {
              w.event.defaultPrevented || O.produced === 0 && O.consumed === 0 || (window.location = `${n}/data/input/operationplanmaterial/buffer/${lt(O.buffer)}/?noautofilter&flowdate__gte=${p[O.bucket].startdate}&flowdate__lt=${p[O.bucket].enddate}`, w.event.stopPropagation());
            }).on("mouseenter", function(O) {
              const N = C(O, p[O.bucket]);
              K && K.showTooltip && K.showTooltip(N, w.event);
            }).on("mouseleave", () => K && K.hideTooltip(w.event)).on("mousemove", () => K && K.moveTooltip(w.event));
          }), f(
            F,
            Q,
            ct,
            "total_backlog",
            "total_backlog",
            e.backlog,
            bt,
            j,
            Y
          ), f(
            F,
            Q,
            ct,
            "safetystock",
            "safetystock",
            e.safetystock,
            bt,
            j,
            Y
          ), ct.has("startoh") ? f(
            F,
            Q,
            ct,
            "startoh",
            "startinv",
            e.inventory,
            bt,
            j,
            Y
          ) : ct.has("endoh") && f(
            F,
            Q,
            ct,
            "endoh",
            "endinv",
            e.inventory,
            bt,
            j,
            Y
          );
          const Rt = w.svg.axis().scale(j).orient("left").tickFormat(w.format("s"));
          if (!rt && K && K.miniAxis)
            F.append("g").attr("class", "miniaxis").call(K.miniAxis.bind(Rt));
          else {
            F.append("g").attr("class", "y axis").call(Rt), tt < 0 && H > 0 && F.append("line").attr("x1", 0).attr("x2", dt).attr("y1", j(0)).attr("y2", j(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
            const c = Math.ceil(p.length / dt * G * 10) || 1, u = [];
            for (const Nt in p)
              Nt % c === 0 && u.push(p[Nt].name);
            const O = w.svg.axis().scale(bt).tickValues(u).orient("bottom");
            F.append("g").attr("class", "x axis").attr("transform", "translate(0," + J + ")").call(O);
            const N = [];
            k.includes(parseInt(a.startoh)) ? N.push([S("start inventory"), e.inventory]) : k.includes(parseInt(a.endoh)) && N.push([S("end inventory"), e.inventory]), k.includes(parseInt(a.safetystock)) && N.push([S("safety stock"), e.safetystock]), N.push([S("consumed"), e.consumed]), N.push([S("consumed confirmed"), e.consumedConfirmed]), N.push([S("produced"), e.produced]), N.push([S("produced confirmed"), e.producedConfirmed]), k.includes(parseInt(a.total_backlog)) && N.push([S("total backlog"), e.backlog]);
            const it = F.append("g");
            let yt = 0;
            for (const Nt of N)
              it.append("rect").attr("x", dt + 82).attr("width", 18).attr("height", 18).style("fill", Nt[1]).attr("transform", "translate(0," + (yt * 20 + 10) + ")"), it.append("text").attr("x", dt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Nt[0]).attr("transform", "translate(0," + (yt * 20 + 10) + ")"), ++yt;
          }
        });
      }
      function f(g, h, D, w, K, X, rt, z, nt) {
        if (!D.has(w)) return;
        const q = i;
        if (!q) return;
        const dt = q.svg.line().x((J) => rt(p[J.bucket].name) + nt / 2).y((J) => z(J[K]));
        g.append("svg:path").attr("class", "graphline").attr("stroke", X).attr("d", dt(h));
      }
      function C(g, h) {
        const D = Z;
        if (h.history)
          return '<div style="text-align:center; font-style:italic">' + S("Archived") + " " + h.name + "</div><table><tr><td>" + S("start inventory") + '</td><td class="text-end">' + D(g.startinv) + "</td></tr><tr><td>" + S("safety stock") + '</td><td class="text-end">' + D(g.safetystock) + "</td></tr></table>";
        let w = '<div style="text-align:center; font-weight:bold">' + h.name + "</div><table><tr><td>" + S("start inventory days of cover") + '</td><td class="text-end">' + g.startohdoc + " " + S("days") + "</td></tr><tr><td>" + S("start inventory") + '</td><td class="text-end">' + D(g.startinv);
        const K = [
          ["produced by PO confirmed", g.producedPO_confirmed, "+"],
          ["produced by PO proposed", g.producedPO_proposed, "+"],
          ["produced by MO confirmed", g.producedMO_confirmed, "+"],
          ["produced by MO proposed", g.producedMO_proposed, "+"],
          ["produced by DO confirmed", g.producedDO_confirmed, "+"],
          ["produced by DO proposed", g.producedDO_proposed, "+"],
          ["consumed by MO confirmed", g.consumedMO_confirmed, "-"],
          ["consumed by MO proposed", g.consumedMO_proposed, "-"],
          ["consumed by SO", g.consumedSO, "-"],
          ["consumed by Fcst", g.consumedFcst, "-"],
          ["consumed by DO confirmed", g.consumedDO_confirmed, "-"],
          ["consumed by DO proposed", g.consumedDO_proposed, "-"]
        ];
        for (const [X, rt, z] of K)
          rt && (w += `</td></tr><tr><td>${S(X)}</td><td class="text-end">${z} ${D(rt)}`);
        if (w += "</td></tr><tr><td>" + S("end inventory") + '</td><td class="text-end">= ' + D(g.startinv + g.produced - g.consumed), g.safetystock && (w += "</td></tr><tr><td>" + S("safety stock") + '</td><td class="text-end">' + D(g.safetystock)), g.total_in_progress && (w += "</td></tr><tr><td>" + S("total in progress") + '</td><td class="text-end">' + D(g.total_in_progress)), g.work_in_progress_mo && (w += "</td></tr><tr><td>" + S("work in progress MO") + '</td><td class="text-end">' + D(g.work_in_progress_mo)), g.on_order_po && (w += "</td></tr><tr><td>" + S("on order PO") + '</td><td class="text-end">' + D(g.on_order_po)), g.in_transit_do && (w += "</td></tr><tr><td>" + S("in transit DO") + '</td><td class="text-end">' + D(g.in_transit_do)), g.total_demand && (w += "</td></tr><tr><td>" + S("total demand") + '</td><td class="text-end">' + D(g.total_demand)), g.total_backlog && (w += "</td></tr><tr><td>" + S("total backlog") + '</td><td class="text-end">' + D(g.total_backlog)), w += "</td></tr></table>", g.reasons) {
          w += '<div style="text-align:center; font-weight:bold">' + S("constraints") + '</div><table style="white-space:nowrap">';
          for (const X of g.reasons)
            w += "<tr><td>" + X[0] + "</td><td>" + X[1] + "</td></tr>";
          w += "</table>";
        }
        return w;
      }
      function v(g, h) {
        ce(b, g, h, A);
      }
      function d(g) {
        de(b, g, A);
      }
      function E(g) {
        ue(b, g);
      }
      function U(g) {
        pe(b, g);
      }
      function W(g) {
        if (typeof window > "u" || !window.jQuery) return null;
        const h = window.jQuery;
        let w = h(window).height() - h(g).offset().top - k.length * 21 - 145;
        return w > 350 ? w = 350 : w < 200 && (w = 200), { width: h(window).width() - 60, height: w };
      }
      return {
        init: L,
        setMode: U,
        crosses: T,
        mount: v,
        update: d,
        destroy: E,
        singleSize: W,
        id_by_field: a,
        field_by_id: s
      };
    }
    return Jt(ke, r), (n, o) => (Zt(), te(jt(Oe), {
      title: t.title,
      "post-title": t.postTitle,
      "help-url": t.helpUrl
    }, {
      toolicons: Tt((i) => [
        Pt(n.$slots, "toolicons", Lt(Ct(i)))
      ]),
      "toolicons-extra": Tt((i) => [
        Pt(n.$slots, "toolicons-extra", Lt(Ct(i)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, ra = {
  __name: "DemandReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(t) {
    function e({
      prefix: o = "",
      mode: i = "table",
      d3: l = null,
      graph: s = null
    } = {}) {
      let a = [];
      const p = le(i);
      let b = [], y = {};
      function k(f, C, v) {
        b = C || [], a = v || [], y = {};
        for (const d of b) y[d] = 0;
      }
      function L(f, C, v) {
        let d = "";
        for (const E in b)
          switch (b[E]) {
            case 0:
              f[b[E]] != 0 ? d += Z(f[b[E]]) + `<a href="${o}/data/input/demand/?noautofilter&due__gte=` + C.colModel.startdate + "&due__lt=" + C.colModel.enddate + "&item__name__ico=" + lt(v.item) + "&status__in=" + lt("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : d += "0<br>";
              break;
            case 2:
              f[b[E]] != 0 ? d += Z(f[b[E]]) + `<a href="${o}/data/input/demand/?noautofilter&deliverydate__gte=` + C.colModel.enddate + "&due__lt=" + C.colModel.enddate + "&item__name__ico=" + lt(v.item) + "&status__in=" + lt("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : d += "0<br>";
              break;
            default:
              d += Z(f[b[E]]) + "<br>";
          }
        return d;
      }
      function x(f, C = null) {
        C && (p.mountRoot = C);
        const v = C || p.mountRoot, d = l;
        if (!d) return;
        const E = s, U = window.jQuery;
        U("#curerror").html("");
        const W = he(v), g = !!W, h = g ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, D = g ? ye(W, "#graph", "#graph") : { width: ae(v, "#grid_graph"), height: 80 }, w = Math.max(D.width - h.left - h.right, 0), K = D.height - h.top - h.bottom, X = [];
        let rt = 0;
        for (const J in a)
          X.push(a[J].name), rt = Math.max(a[J].name.length, rt);
        const z = d.scale.ordinal().domain(X).rangeRoundBands([0, w], 0), nt = z.rangeBand();
        !g && p.currentMode === "graph" && E && E.header && E.header(h.left, z);
        const q = d.scale.linear().rangeRound([K, 0]);
        ve({ hostEl: v, singleEl: W, single: g }).forEach((J, ct) => {
          U(J).html("");
          const st = d.select(J).append("svg").attr("class", "graphcell").attr("width", w + h.left + h.right).attr("height", K + h.top + h.bottom).append("g").attr("transform", "translate(" + h.left + "," + h.top + ")");
          let G = 0, bt = 0;
          const Y = [];
          for (const _ in a) {
            const I = f.rows[ct][a[_].name];
            Y.push({
              item: f.rows[ct].item,
              bucket: _,
              demand: I[0],
              supply: I[1],
              backlog: I[2],
              reasons: I[3]
            }), I[2] < bt && 2 in y && (bt = I[2]), I[0] > G && 0 in y && (G = I[0]), I[1] > G && 1 in y && (G = I[1]), I[2] > G && 2 in y && (G = I[2]);
          }
          q.domain([bt, G]);
          const j = q(0);
          if (st.selectAll("g").data(Y).enter().append("g").attr(
            "transform",
            (_) => "translate(" + z(a[_.bucket].name) + ",0)"
          ).each(function(_) {
            const I = d.select(this);
            _.demand > 0 && 0 in y && I.append("rect").attr("width", nt / 2).attr("height", j - q(_.demand)).attr("x", nt / 2).attr("y", q(_.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), _.supply > 0 && 1 in y && I.append("rect").attr("width", nt / 2).attr("height", j - q(_.supply)).attr("y", q(_.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), I.append("rect").attr("height", K).attr("width", nt).attr("fill-opacity", 0).on("click", function(F) {
              d.event.defaultPrevented || F.demand == 0 && F.backlog == 0 || (d.select("#tooltip").style("display", "none"), window.location = `${o}/data/input/demand/?noautofilter&deliverydate__gte=${a[F.bucket].startdate}&due__lt=${a[F.bucket].enddate}&item__name=${lt(F.item)}&status__in=open,quote`, d.event.stopPropagation());
            }).on("mouseenter", function(F) {
              let H = '<div style="text-align:center; font-weight:bold">' + a[F.bucket].name + "</div><table><tr><td>" + et(S("sales orders")) + '</td><td style="text-align:center">' + Z(F.demand) + "</td></tr><tr><td>" + et(S("supply")) + '</td><td style="text-align:center">' + Z(F.supply) + "</td></tr><tr><td>" + et(S("backlog")) + '</td><td style="text-align:center">' + Z(F.backlog) + "</td></tr></table>";
              if (F.reasons) {
                H += '<div style="text-align:center; font-weight:bold">' + et(S("constraints")) + '</div><table style="white-space:nowrap">';
                for (const tt of F.reasons)
                  H += "<tr><td>" + tt[0] + "</td><td>" + tt[1] + "</td></tr>";
                H += "</table>";
              }
              E && E.showTooltip(H, d.event);
            }).on("mouseleave", () => E && E.hideTooltip(d.event)).on("mousemove", () => E && E.moveTooltip(d.event));
          }), 2 in y) {
            const _ = d.svg.line().x((I) => z(a[I.bucket].name) + nt / 2).y((I) => q(I.backlog));
            st.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", _(Y));
          }
          const ot = d.svg.axis().scale(q).orient("left").tickFormat(d.format("s"));
          if (!g && E && E.miniAxis)
            st.append("g").attr("class", "miniaxis").call(E.miniAxis.bind(ot));
          else {
            st.append("g").attr("class", "y axis").call(ot);
            const _ = Math.ceil(a.length / w * rt * 10) || 1, I = [];
            for (const B in a)
              B % _ === 0 && I.push(a[B].name);
            const F = d.svg.axis().scale(z).tickValues(I).orient("bottom");
            st.append("g").attr("class", "x axis").attr("transform", "translate(0," + K + ")").call(F);
            const H = st.append("g"), tt = [
              [
                1,
                et(S("sales orders")),
                "var(--frepple-color-consumed, #F6BD0F)"
              ],
              [2, et(S("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [3, et(S("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let Q = 0;
            for (const B of tt)
              B[0] in y && (H.append("rect").attr("x", w + 82).attr("width", 18).attr("height", 18).style("fill", B[2]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), H.append("text").attr("x", w + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(B[1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q += 1);
          }
        });
      }
      function M(f, C) {
        ce(p, f, C, x);
      }
      function $(f) {
        de(p, f, x);
      }
      function m(f) {
        ue(p, f);
      }
      function T(f) {
        pe(p, f);
      }
      const A = Ae();
      return { init: k, setMode: T, crosses: L, mount: M, update: $, destroy: m, singleSize: A };
    }
    function r({
      prefix: o = "",
      mode: i = "table",
      d3: l = null,
      graph: s = null
    } = {}) {
      let a = [];
      const p = le(i);
      let b = [], y = {};
      function k(f, C, v) {
        b = C || [], a = v || [], y = {};
        for (const d of b) y[d] = 0;
      }
      function L(f, C, v) {
        let d = "";
        for (const E in b)
          switch (b[E]) {
            case 1:
              f[b[E]] != 0 ? d += Z(f[b[E]]) + `<a href="${o}/data/input/demand/?noautofilter&due__gte=` + C.colModel.startdate + "&due__lt=" + C.colModel.enddate + "&item__name=" + lt(v.item) + "&status_in=" + lt("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : d += "0<br>";
              break;
            case 4:
              f[b[E]] != 0 ? d += Z(f[b[E]]) + `<a href="${o}/data/input/demand/?noautofilter&item__name=` + lt(v.item) + "&deliverydate__gte=" + C.colModel.enddate + "&due__lt=" + C.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : d += "0<br>";
              break;
            default:
              d += Z(f[b[E]]) + "<br>";
          }
        return d;
      }
      function x(f, C = null) {
        C && (p.mountRoot = C);
        const v = C || p.mountRoot, d = l;
        if (!d) return;
        const E = s, U = window.jQuery;
        U("#curerror").html("");
        const W = he(v), g = !!W, h = g ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, D = g ? ye(W, "#graph", "#graph") : { width: ae(v, "#grid_graph"), height: 80 }, w = Math.max(D.width - h.left - h.right, 0), K = D.height - h.top - h.bottom, X = [];
        let rt = 0;
        for (const J in a)
          X.push(a[J].name), rt = Math.max(a[J].name.length, rt);
        const z = d.scale.ordinal().domain(X).rangeRoundBands([0, w], 0), nt = z.rangeBand();
        !g && p.currentMode === "graph" && E && E.header && E.header(h.left, z);
        const q = d.scale.linear().rangeRound([K, 0]);
        ve({ hostEl: v, singleEl: W, single: g }).forEach((J, ct) => {
          U(J).html("");
          const st = d.select(J).append("svg").attr("class", "graphcell").attr("width", w + h.left + h.right).attr("height", K + h.top + h.bottom).append("g").attr("transform", "translate(" + h.left + "," + h.top + ")");
          let G = 0, bt = 0;
          const Y = [];
          for (const _ in a) {
            const I = f.rows[ct][a[_].name];
            Y.push({
              item: f.rows[ct].item,
              bucket: _,
              forecast: I[0],
              orders: I[1],
              demand: I[2],
              supply: I[3],
              backlog_o: I[4],
              backlog_f: I[5],
              backlog: I[6],
              reasons: I[7]
            }), I[6] < bt && 6 in y && (bt = I[6]), I[2] > G && 2 in y && (G = I[2]), I[3] > G && 3 in y && (G = I[3]), I[6] > G && 6 in y && (G = I[6]);
          }
          q.domain([bt, G]);
          const j = q(0);
          if (st.selectAll("g").data(Y).enter().append("g").attr(
            "transform",
            (_) => "translate(" + z(a[_.bucket].name) + ",0)"
          ).on("click", function(_) {
            d.event.defaultPrevented || _.orders == 0 && _.backlog_o == 0 || (d.select("#tooltip").style("display", "none"), window.location = `${o}/data/input/demand/?noautofilter&item__name=${lt(_.item)}&deliverydate__gte=${a[_.bucket].startdate}&due__lt=${a[_.bucket].enddate}&status__in=open,quote`, d.event.stopPropagation());
          }).each(function(_) {
            const I = d.select(this);
            _.demand > 0 && 2 in y && I.append("rect").attr("width", nt / 2).attr("height", j - q(_.demand)).attr("x", nt / 2).attr("y", q(_.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), _.supply > 0 && 3 in y && I.append("rect").attr("width", nt / 2).attr("height", j - q(_.supply)).attr("y", q(_.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), I.append("rect").attr("height", K).attr("width", nt).attr("fill-opacity", 0).on("mouseenter", function() {
              let F = '<div style="text-align:center; font-weight:bold">' + a[_.bucket].name + "</div><table>";
              if (_.forecast != 0 && (F += "<tr><td>" + et(S("net forecast")) + '</td><td style="text-align:center">' + Z(_.forecast) + "</td></tr>"), _.orders != 0 && (F += "<tr><td>" + et(S("sales orders")) + '</td><td style="text-align:center">' + Z(_.orders) + "</td></tr>"), _.demand == 0 && (F += "<tr><td>" + et(S("demand")) + '</td><td style="text-align:center">0</td></tr>'), F += "</td></tr><tr><td>" + et(S("supply")) + '</td><td style="text-align:center">' + Z(_.supply) + "</td></tr>", _.backlog_o != 0 && (F += "<tr><td>" + et(S("sales order backlog")) + '</td><td style="text-align:center">' + Z(_.backlog_o) + "</td></tr>"), _.backlog_f != 0 && (F += "<tr><td>" + et(S("forecast backlog")) + '</td><td style="text-align:center">' + Z(_.backlog_f) + "</td></tr>"), _.backlog == 0 && (F += "<tr><td>" + et(S("backlog")) + '</td><td style="text-align:center">0</td></tr>'), F += "</table>", _.reasons) {
                F += '<div style="text-align:center; font-weight:bold">' + et(S("constraints")) + '</div><table style="white-space:nowrap">';
                for (const H of _.reasons)
                  F += "<tr><td>" + H[0] + "</td><td>" + H[1] + "</td></tr>";
                F += "</table>";
              }
              E && E.showTooltip(F, d.event);
            }).on("mouseleave", () => E && E.hideTooltip(d.event)).on("mousemove", () => E && E.moveTooltip(d.event));
          }), 6 in y || 4 in y || 5 in y) {
            const _ = d.svg.line().x((I) => z(a[I.bucket].name) + nt / 2).y((I) => q(I.backlog));
            st.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", _(Y));
          }
          const ot = d.svg.axis().scale(q).orient("left").tickFormat(d.format("s"));
          if (!g && E && E.miniAxis)
            st.append("g").attr("class", "miniaxis").call(E.miniAxis.bind(ot));
          else {
            st.append("g").attr("class", "y axis").call(ot);
            const _ = Math.ceil(a.length / w * rt * 10) || 1, I = [];
            for (const B in a)
              B % _ === 0 && I.push(a[B].name);
            const F = d.svg.axis().scale(z).tickValues(I).orient("bottom");
            st.append("g").attr("class", "x axis").attr("transform", "translate(0," + K + ")").call(F);
            const H = st.append("g"), tt = [
              [2, et(S("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
              [3, et(S("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [6, et(S("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let Q = 0;
            for (const B of tt)
              B[0] in y && (H.append("rect").attr("x", w + 82).attr("width", 18).attr("height", 18).style("fill", B[2]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), H.append("text").attr("x", w + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(B[1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q += 1);
          }
        });
      }
      function M(f, C) {
        ce(p, f, C, x);
      }
      function $(f) {
        de(p, f, x);
      }
      function m(f) {
        ue(p, f);
      }
      function T(f) {
        pe(p, f);
      }
      const A = Ae({ low: 480, tall: 400, short: 420 });
      return { init: k, setMode: T, crosses: L, mount: M, update: $, destroy: m, singleSize: A };
    }
    function n(o, i) {
      return i && i.renderer === "demand_forecast" ? r(o) : e(o);
    }
    return Jt(ke, n), (o, i) => (Zt(), te(jt(Oe), {
      title: t.title,
      "post-title": t.postTitle,
      "help-url": t.helpUrl
    }, {
      toolicons: Tt((l) => [
        Pt(o.$slots, "toolicons", Lt(Ct(l)))
      ]),
      "toolicons-extra": Tt((l) => [
        Pt(o.$slots, "toolicons-extra", Lt(Ct(l)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, na = {
  __name: "OperationReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(t) {
    function e({
      prefix: r = "",
      dateStyleWithHours: n = !1,
      mode: o = "table",
      d3: i = null,
      graph: l = null
    } = {}) {
      let s = [];
      const a = le(o);
      let p = [], b = {};
      function y(f, C, v) {
        p = C || [], s = v || [], b = {};
        for (const d of p) b[d] = 0;
      }
      const k = (f, C, v) => `${r}/data/input/${C ? "workorder" : "manufacturingorder"}/?noautofilter&operation__name=${lt(f)}${v}`;
      function L(f, C, v) {
        let d = "";
        for (const E in p) {
          const U = p[E], W = v.operation, g = C.colModel.startdate, h = C.colModel.enddate, D = n ? "lte=" : "lt=", w = n ? "gt=" : "gte=";
          switch (U) {
            case 0:
              f[0] != 0 ? d += Z(f[0]) + Xt(
                k(
                  W,
                  v.owner,
                  `&startdate__gte=${g}&startdate__lt=${h}&status=proposed`
                )
              ) : d += "0";
              break;
            case 1:
              f[1] != 0 ? d += Z(f[1]) + Xt(
                k(
                  W,
                  v.owner,
                  `&startdate__gte=${g}&startdate__lt=${h}`
                )
              ) : d += "0";
              break;
            case 2:
              f[2] != 0 ? d += Z(f[2]) + Xt(
                k(
                  W,
                  v.owner,
                  `&enddate__gte=${g}&enddate__lt=${h}&status=proposed`
                )
              ) : d += "0";
              break;
            case 3:
              f[3] != 0 ? d += Z(f[3]) + Xt(
                k(
                  W,
                  v.owner,
                  `&enddate__gte=${g}&enddate__lt=${h}`
                )
              ) : d += "0";
              break;
            case 4:
              f[4] != 0 ? d += Z(f[4]) + Xt(
                k(
                  W,
                  v.owner,
                  `&startdate__${D}${h}&enddate__${w}${g}&status=proposed`
                )
              ) : d += "0";
              break;
            case 5:
              f[5] != 0 ? d += Z(f[5]) + Xt(
                k(
                  W,
                  v.owner,
                  `&startdate__${D}${h}&enddate__${w}${g}`
                )
              ) : d += "0";
              break;
            default:
              d += Z(f[U]);
          }
          d += "<br>";
        }
        return d;
      }
      function x(f, C = null) {
        C && (a.mountRoot = C);
        const v = C || a.mountRoot, d = i;
        if (!d) return;
        const E = l, U = window.jQuery;
        U("#curerror").html("");
        const W = he(v), g = !!W, h = g ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, D = g ? ye(W, "#graph", "#graph") : { width: ae(v, "#grid_graph"), height: 80 }, w = Math.max(D.width - h.left - h.right, 0), K = D.height - h.top - h.bottom, X = [];
        let rt = 0;
        for (const J in s)
          X.push(s[J].name), rt = Math.max(s[J].name.length, rt);
        const z = d.scale.ordinal().domain(X).rangeRoundBands([0, w], 0), nt = z.rangeBand();
        !g && a.currentMode === "graph" && E && E.header && E.header(h.left, z);
        const q = d.scale.linear().rangeRound([K, 0]);
        ve({ hostEl: v, singleEl: W, single: g }).forEach((J, ct) => {
          U(J).html("");
          const st = d.select(J).append("svg").attr("class", "graphcell").attr("width", w + h.left + h.right).attr("height", K + h.top + h.bottom).append("g").attr("transform", "translate(" + h.left + "," + h.top + ")");
          let G = 0;
          const bt = [];
          for (const _ in s) {
            const I = f.rows[ct][s[_].name];
            bt.push({
              operation: f.rows[ct].operation,
              owner: f.rows[ct].owner,
              bucket: _,
              proposed_start: I[0],
              total_start: I[1],
              proposed_end: I[2],
              total_end: I[3],
              proposed_production: I[4],
              total_production: I[5]
            }), I[1] > G && 1 in b ? G = I[1] : I[0] > G && 0 in b && (G = I[0]), I[3] > G && 3 in b ? G = I[3] : I[2] > G && 2 in b && (G = I[2]), I[5] > G && 5 in b ? G = I[5] : I[4] > G && 4 in b && (G = I[4]);
          }
          q.domain([0, G]);
          let Y = 0;
          const j = [0, 1, 2];
          0 in b || 1 in b ? Y++ : (j[1]--, j[2]--), 2 in b || 3 in b ? Y++ : j[2]--, (4 in b || 5 in b) && Y++, st.selectAll("g").data(bt).enter().append("g").attr(
            "transform",
            (_) => "translate(" + z(s[_.bucket].name) + ",0)"
          ).each(function(_) {
            const I = d.select(this), F = _.operation, H = s[_.bucket];
            let tt = q(0);
            const Q = (B, ut, Rt) => {
              const c = I.append("rect").attr("width", nt / Y).attr("x", B * nt / Y).attr("y", tt).attr("height", q(0) - tt).style("fill", ut);
              return Rt && c.on("click", Rt), c;
            };
            if (_.total_start > _.proposed_start && 1 in b && (tt = q(_.total_start - _.proposed_start), Q(
              j[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              function() {
                d.event.defaultPrevented || _.total_start == 0 || (d.select("#tooltip").style("display", "none"), window.location = k(
                  F,
                  _.owner,
                  `&startdate__lt=${H.enddate}&startdate__gte=${H.startdate}`
                ), d.event.stopPropagation());
              }
            )), _.proposed_start > 0 && (0 in b || 1 in b)) {
              const B = q(_.total_start), ut = tt;
              tt = B, Q(
                j[0],
                "var(--frepple-color-produced, #2B95EC)",
                function() {
                  d.event.defaultPrevented || _.total_start == 0 || (d.select("#tooltip").style("display", "none"), window.location = k(
                    F,
                    _.owner,
                    `&startdate__lt=${H.enddate}&startdate__gte=${H.startdate}`
                  ), d.event.stopPropagation());
                }
              ).attr("height", ut - B);
            }
            if (tt = q(0), _.total_production > _.proposed_production && 5 in b && (tt = q(_.total_production - _.proposed_production), Q(j[1], "#0C3B00", function() {
              d.event.defaultPrevented || _.total_production == 0 || (d.select("#tooltip").style("display", "none"), window.location = k(
                F,
                _.owner,
                `&startdate__${n ? "lte=" : "lt="}${H.enddate}&enddate__${n ? "gt=" : "gte="}${H.startdate}`
              ), d.event.stopPropagation());
            })), _.proposed_production > 0 && (4 in b || 5 in b)) {
              const B = q(_.total_production), ut = tt;
              tt = B, Q(
                j[1],
                "var(--frepple-color-inventory, #8BBA00)",
                function() {
                  d.event.defaultPrevented || _.total_production == 0 || (d.select("#tooltip").style("display", "none"), window.location = k(
                    F,
                    _.owner,
                    `&startdate__lt=${H.enddate}&enddate__gt=${H.startdate}`
                  ), d.event.stopPropagation());
                }
              ).attr("height", ut - B);
            }
            if (tt = q(0), _.total_end > _.proposed_end && 3 in b && (tt = q(_.total_end - _.proposed_end), Q(
              j[2],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              function() {
                d.event.defaultPrevented || _.total_end == 0 || (d.select("#tooltip").style("display", "none"), window.location = k(
                  F,
                  _.owner,
                  `&enddate__lte=${H.enddate}&enddate__gt=${H.startdate}`
                ), d.event.stopPropagation());
              }
            )), _.proposed_end > 0 && (2 in b || 3 in b)) {
              const B = q(_.total_end), ut = tt;
              tt = B, Q(
                j[2],
                "var(--frepple-color-consumed, #F6BD0F)",
                function() {
                  d.event.defaultPrevented || _.total_end == 0 || (d.select("#tooltip").style("display", "none"), window.location = k(
                    F,
                    _.owner,
                    `&enddate__lte=${H.enddate}&enddate__gt=${H.startdate}`
                  ), d.event.stopPropagation());
                }
              ).attr("height", ut - B);
            }
            I.append("rect").attr("height", K).attr("width", nt).attr("fill-opacity", 0).on("click", function() {
              d.event.defaultPrevented || _.total_start == 0 || (d.select("#tooltip").style("display", "none"), window.location = k(
                F,
                _.owner,
                `&startdate__lt=${H.enddate}&enddate__gte=${H.startdate}`
              ), d.event.stopPropagation());
            }).on("mouseenter", function() {
              E && E.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + H.name + "</div><table><tr><td>" + et(S("proposed starts")) + '</td><td style="text-align:center">' + Z(_.proposed_start) + "</td></tr><tr><td>" + et(S("total starts")) + '</td><td style="text-align:center">' + Z(_.total_start) + "</td></tr><tr><td>" + et(S("proposed ends")) + '</td><td style="text-align:center">' + Z(_.proposed_end) + "</td></tr><tr><td>" + et(S("total ends")) + '</td><td style="text-align:center">' + Z(_.total_end) + "</td></tr><tr><td>" + et(S("proposed production")) + '</td><td style="text-align:center">' + Z(_.proposed_production) + "</td></tr><tr><td>" + et(S("total production")) + '</td><td style="text-align:center">' + Z(_.total_production) + "</td></tr></table>",
                d.event
              );
            }).on("mouseleave", () => E && E.hideTooltip(d.event)).on("mousemove", () => E && E.moveTooltip(d.event));
          });
          const ot = d.svg.axis().scale(q).orient("left").tickFormat(d.format("s"));
          if (!g && E && E.miniAxis)
            st.append("g").attr("class", "miniaxis").call(E.miniAxis.bind(ot));
          else {
            st.append("g").attr("class", "y axis").call(ot);
            const _ = Math.ceil(s.length / w * rt * 10) || 1, I = [];
            for (const B in s)
              B % _ === 0 && I.push(s[B].name);
            const F = d.svg.axis().scale(z).tickValues(I).orient("bottom");
            st.append("g").attr("class", "x axis").attr("transform", "translate(0," + K + ")").call(F);
            const H = st.append("g"), tt = [
              [
                et(S("approved and confirmed starts")),
                "var(--frepple-color-produced-confirmed, #113C5E)"
              ],
              [
                et(S("proposed starts")),
                "var(--frepple-color-produced, #2B95EC)"
              ],
              [
                et(S("approved and confirmed ends")),
                "var(--frepple-color-consumed-confirmed, #7B5E08)"
              ],
              [et(S("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
              [et(S("approved and confirmed production")), "#0C3B00"],
              [
                et(S("proposed production")),
                "var(--frepple-color-inventory, #8BBA00)"
              ]
            ];
            let Q = 0;
            for (const B of p)
              H.append("rect").attr("x", w + 82).attr("width", 18).attr("height", 18).style("fill", tt[B][1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), H.append("text").attr("x", w + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(tt[B][0]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q++;
          }
        });
      }
      function M(f, C) {
        ce(a, f, C, x);
      }
      function $(f) {
        de(a, f, x);
      }
      function m(f) {
        ue(a, f);
      }
      function T(f) {
        pe(a, f);
      }
      const A = Ae();
      return { init: y, setMode: T, crosses: L, mount: M, update: $, destroy: m, singleSize: A };
    }
    return Jt(ke, e), (r, n) => (Zt(), te(jt(Oe), {
      title: t.title,
      "post-title": t.postTitle,
      "help-url": t.helpUrl
    }, {
      toolicons: Tt((o) => [
        Pt(r.$slots, "toolicons", Lt(Ct(o)))
      ]),
      "toolicons-extra": Tt((o) => [
        Pt(r.$slots, "toolicons-extra", Lt(Ct(o)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, oa = {
  __name: "OrderSummaryReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null },
    kind: { type: String, default: "purchase" }
  },
  setup(t) {
    const e = t, r = {
      purchase: {
        path: "purchaseorder",
        idFields: ["item", "location", "supplier"],
        query: ["item__name", "location__name", "supplier__name"],
        labels: [
          "proposed ordering",
          "total ordering",
          "proposed receiving",
          "total receiving",
          "proposed on order",
          "total on order"
        ],
        rowLine: "total_on_order"
      },
      distribution: {
        path: "distributionorder",
        idFields: ["item", "origin", "destination"],
        query: ["item__name", "origin__name", "destination__name"],
        labels: [
          "proposed shipping",
          "total shipping",
          "proposed receiving",
          "total receiving",
          "proposed in transit",
          "total in transit"
        ],
        rowLine: "total_in_transit"
      }
    };
    function n({
      prefix: o = "",
      kind: i = "purchase",
      mode: l = "table",
      d3: s = null,
      graph: a = null
    } = {}) {
      const p = r[i] || r.purchase;
      let b = [];
      const y = le(l);
      let k = [], L = {};
      function x(v, d, E) {
        k = d || [], b = E || [], L = {};
        for (const U of k) L[U] = 0;
      }
      function M(v) {
        let d = `${o}/data/input/${p.path}/?noautofilter`;
        return p.query.forEach((E, U) => {
          d += `&${E}=${lt(v[p.idFields[U]])}`;
        }), d;
      }
      function $(v, d, E) {
        let U = "";
        for (const W in k) {
          const g = k[W], h = d.colModel.startdate, D = d.colModel.enddate;
          let w = null;
          switch (g) {
            case 0:
              w = `&startdate__gte=${h}&startdate__lt=${D}&status=proposed`;
              break;
            case 1:
              w = `&startdate__gte=${h}&startdate__lt=${D}`;
              break;
            case 2:
              w = `&enddate__gte=${h}&enddate__lt=${D}&status=proposed`;
              break;
            case 3:
              w = `&enddate__gte=${h}&enddate__lt=${D}`;
              break;
            case 4:
              w = `&startdate__lt=${D}&enddate__gte=${D}&status=proposed`;
              break;
            case 5:
              w = `&startdate__lt=${D}&enddate__gte=${D}`;
              break;
            default:
              w = null;
          }
          if (w === null) {
            U += Z(v[g]) + "<br>";
            continue;
          }
          v[g] != 0 ? U += Z(v[g]) + `&nbsp;<a href="${M(E)}${w}"><span class="context cross fa fa-caret-right"></span></a><br>` : U += "0<br>";
        }
        return U;
      }
      function m(v, d = null) {
        d && (y.mountRoot = d);
        const E = d || y.mountRoot, U = s;
        if (!U) return;
        const W = a, g = window.jQuery;
        g("#curerror").html("");
        const h = { top: 0, right: 0, bottom: 0, left: 50 }, D = Math.max(
          ae(E, "#grid_graph") - h.left - h.right,
          0
        ), w = 80 - h.top - h.bottom, K = [];
        let X = 0;
        for (const q in b)
          K.push(b[q].name), X = Math.max(b[q].name.length, X);
        const rt = U.scale.ordinal().domain(K).rangeRoundBands([0, D], 0), z = rt.rangeBand();
        y.currentMode === "graph" && W && W.header && W.header(h.left, rt);
        const nt = U.scale.linear().rangeRound([w, 0]);
        g(E || "#grid").find(".graph").each(function(q) {
          g(this).html("");
          const dt = U.select(this).append("svg").attr("class", "graphcell").attr("width", D + h.left + h.right).attr("height", w + h.top + h.bottom).append("g").attr(
            "transform",
            "translate(" + h.left + "," + h.top + ")"
          );
          let J = 0;
          const ct = [];
          for (const Y in b) {
            const j = v.rows[q][b[Y].name];
            ct.push({
              _row: v.rows[q],
              bucket: Y,
              proposed_start: j[0],
              total_start: j[1],
              proposed_end: j[2],
              total_end: j[3],
              proposed_x: j[4],
              total_x: j[5]
            }), j[1] > J && 1 in L ? J = j[1] : j[0] > J && 0 in L && (J = j[0]), j[3] > J && 3 in L ? J = j[3] : j[2] > J && 2 in L && (J = j[2]), j[5] > J && 5 in L && (J = j[5]);
          }
          nt.domain([0, J]);
          let st = 0;
          const G = [0, 1];
          if (0 in L || 1 in L ? st++ : G[1]--, (2 in L || 3 in L) && st++, dt.selectAll("g").data(ct).enter().append("g").attr(
            "transform",
            (Y) => "translate(" + rt(b[Y.bucket].name) + ",0)"
          ).each(function(Y) {
            const j = U.select(this), ot = Y._row, _ = b[Y.bucket], I = `${M(ot)}&startdate__lt=${_.enddate}&startdate__gte=${_.startdate}`, F = `${M(ot)}&enddate__lt=${_.enddate}&enddate__gte=${_.startdate}`;
            let H = nt(0);
            const tt = (B, ut, Rt) => {
              const c = j.append("rect").attr("width", z / st).attr("x", B * z / st).attr("y", H).attr("height", nt(0) - H).style("fill", ut);
              return Rt && c.on("click", Rt), c;
            }, Q = (B) => function() {
              U.select("#tooltip").style("display", "none"), window.location = B, U.event.stopPropagation();
            };
            if (Y.total_start > Y.proposed_start && 1 in L && (H = nt(Y.total_start - Y.proposed_start), tt(
              G[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              Q(I)
            )), Y.proposed_start > 0 && (0 in L || 1 in L)) {
              const B = nt(Y.total_start), ut = H;
              H = B, tt(
                G[0],
                "var(--frepple-color-produced, #2B95EC)",
                Q(I)
              ).attr("height", ut - B);
            }
            if (H = nt(0), Y.total_end > Y.proposed_end && 3 in L && (H = nt(Y.total_end - Y.proposed_end), tt(
              G[1],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              Q(F)
            )), Y.proposed_end > 0 && (2 in L || 3 in L)) {
              const B = nt(Y.total_end), ut = H;
              H = B, tt(
                G[1],
                "var(--frepple-color-consumed, #F6BD0F)",
                Q(F)
              ).attr("height", ut - B);
            }
            j.append("rect").attr("height", w).attr("width", z).attr("fill-opacity", 0).on("click", Q(I)).on("mouseenter", function() {
              W && W.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + _.name + "</div><table><tr><td>" + et(S(p.labels[0])) + '</td><td style="text-align:center">' + Z(Y.proposed_start) + "</td></tr><tr><td>" + et(S(p.labels[1])) + '</td><td style="text-align:center">' + Z(Y.total_start) + "</td></tr><tr><td>" + et(S(p.labels[2])) + '</td><td style="text-align:center">' + Z(Y.proposed_end) + "</td></tr><tr><td>" + et(S(p.labels[3])) + '</td><td style="text-align:center">' + Z(Y.total_end) + "</td></tr><tr><td>" + et(S(p.labels[4])) + '</td><td style="text-align:center">' + Z(Y.proposed_x) + "</td></tr><tr><td>" + et(S(p.labels[5])) + '</td><td style="text-align:center">' + Z(Y.total_x) + "</td></tr></table>",
                U.event
              );
            }).on("mouseleave", () => W && W.hideTooltip(U.event)).on("mousemove", () => W && W.moveTooltip(U.event));
          }), 5 in L) {
            const Y = U.svg.line().x((j) => rt(b[j.bucket].name) + z / 2).y((j) => nt(j.total_x));
            dt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", Y(ct));
          }
          const bt = U.svg.axis().scale(nt).orient("left").tickFormat(U.format("s"));
          dt.append("g").attr("class", "miniaxis").call(W.miniAxis.bind(bt));
        });
      }
      function T(v, d) {
        ce(y, v, d, m);
      }
      function A(v) {
        de(y, v, m);
      }
      function f(v) {
        ue(y, v);
      }
      function C(v) {
        pe(y, v);
      }
      return { init: x, setMode: C, crosses: $, mount: T, update: A, destroy: f };
    }
    return Jt(
      ke,
      (o) => n({ ...o, kind: e.kind })
    ), (o, i) => (Zt(), te(jt(Oe), {
      title: t.title,
      "post-title": t.postTitle,
      "help-url": t.helpUrl
    }, {
      toolicons: Tt((l) => [
        Pt(o.$slots, "toolicons", Lt(Ct(l)))
      ]),
      "toolicons-extra": Tt((l) => [
        Pt(o.$slots, "toolicons-extra", Lt(Ct(l)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, sa = {
  __name: "ResourceReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(t) {
    function e({
      prefix: r = "",
      dateStyleWithHours: n = !1,
      mode: o = "table",
      d3: i = null,
      graph: l = null
    } = {}) {
      let s = [], a = [], p = {};
      const b = le(o);
      function y(f, C, v) {
        a = C || [], s = v || [], p = {};
        for (const d of a) p[d] = 0;
      }
      const k = () => n;
      function L(f, C, v) {
        let d = "";
        for (const E in a)
          switch (a[E]) {
            case 3:
              if (f[3] != 0) {
                const W = v.type, h = typeof W < "u" && String(W).includes("bucket") ? "&operationplan__startdate__gte=" : k() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
                d += Z(f[3]) + `<a href="${r}/data/input/operationplanresource/resource/${lt(v.resource)}/?noautofilter&operationplan__startdate__lt=` + C.colModel.enddate + h + C.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
              } else d += "0<br>";
              break;
            case 4:
              f[4] > 95 ? d += '<span style="color:red; font-weight:bold">' + f[4] + "%</span><br>" : d += f[4] + "%<br>";
              break;
            default:
              d += Z(f[a[E]]) + "<br>";
          }
        return d;
      }
      function x(f, C = null) {
        C && (b.mountRoot = C);
        const v = C || b.mountRoot, d = i;
        if (!d) return;
        const E = l, U = window.jQuery;
        U("#curerror").html("");
        const W = he(v), g = !!W, h = g ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, D = g ? ye(W, "#graph", "#graph") : { width: ae(v, "#grid_graph"), height: 80 }, w = Math.max(D.width - h.left - h.right, 0), K = D.height - h.top - h.bottom, X = [];
        let rt = 0;
        for (const J in s)
          X.push(s[J].name), rt = Math.max(s[J].name.length, rt);
        const z = d.scale.ordinal().domain(X).rangeRoundBands([0, w], 0), nt = z.rangeBand();
        !g && b.currentMode === "graph" && E && E.header && E.header(h.left, z);
        const q = d.scale.linear().rangeRound([K, 0]);
        ve({ hostEl: v, singleEl: W, single: g }).forEach((J, ct) => {
          U(J).html("");
          const st = d.select(J).append("svg").attr("class", "graphcell").attr("width", w + h.left + h.right).attr("height", K + h.top + h.bottom).append("g").attr("transform", "translate(" + h.left + "," + h.top + ")");
          let G = 0;
          const bt = [], Y = [];
          for (const ot in s) {
            const _ = f.rows[ct][s[ot].name];
            bt.push({
              resource: f.rows[ct].resource,
              type: f.rows[ct].type,
              bucket: ot,
              available: _[0],
              unavailable: _[1],
              setup: _[2],
              load: _[3],
              perc: _[4],
              load_confirmed: _[5]
            }), 1 in p ? (_[0] + _[1] > G && (G = _[0] + _[1]), _[1] + _[2] + _[3] > G && (G = _[1] + _[2] + _[3])) : (_[0] > G && (G = _[0]), _[2] + _[3] > G && (G = _[2] + _[3]));
          }
          if (q.domain([0, G]), st.selectAll("g").data(bt).enter().append("g").attr(
            "transform",
            (ot) => "translate(" + z(s[ot.bucket].name) + ",0)"
          ).each(function(ot) {
            const _ = d.select(this);
            let I = 0, F = 0, H = ot.load, tt = ot.available - ot.setup - H, Q = 0;
            if (tt < 0 && (Q = -tt, tt = 0, H = ot.available - ot.setup), ot.unavailable > 0 && 1 in p && (I = F + ot.unavailable, _.append("rect").attr("width", nt).attr("y", q(I)).attr("height", q(F) - q(I)).style(
              "fill",
              "var(--frepple-color-capacity-unavailable, #F6BD0F)"
            ), F = I), ot.setup > 0 && 2 in p && (I = F + ot.setup, _.append("rect").attr("width", nt).attr("y", q(I)).attr("height", q(F) - q(I)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), F = I), ot.load_confirmed > 0 && 5 in p && (I = F + ot.load_confirmed, _.append("rect").attr("width", nt).attr("y", q(I)).attr("height", q(F) - q(I)).style(
              "fill",
              "var(--frepple-color-capacity-confirmed, #113C5E)"
            ), F = I), H > 0 && 3 in p && (I = F + H, 5 in p && (I -= ot.load_confirmed), _.append("rect").attr("width", nt).attr("y", q(I)).attr("height", q(F) - q(I)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), F = I), Q > 0 && (I = F + Q, _.append("rect").attr("width", nt).attr("y", q(I)).attr("height", q(F) - q(I)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in p) {
              const B = 1 in p ? ot.available + ot.unavailable : ot.available;
              Y.push([z(s[ot.bucket].name), q(B)]), Y.push([z(s[ot.bucket].name) + nt, q(B)]);
            }
            _.append("rect").attr("height", K).attr("width", nt).attr("fill-opacity", 0).on("click", function(B) {
              if (d.event.defaultPrevented || B.load + B.setup == 0) return;
              d.select("#tooltip").style("display", "none");
              const ut = B.type, Rt = typeof ut < "u" && String(ut).includes("bucket");
              window.location = `${r}/data/input/operationplanresource/resource/${lt(B.resource)}/?noautofilter&operationplan__startdate__lt=${s[B.bucket].enddate}` + (Rt ? "&operationplan__startdate__gte=" : k() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + s[B.bucket].startdate, d.event.stopPropagation();
            }).on("mouseenter", function(B) {
              E && E.showTooltip && E.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + s[B.bucket].name + "&nbsp;" + B.perc + "%</div><table><tr><td>" + et(S("available")) + '</td><td style="text-align:center">' + Z(B.available) + "</td></tr><tr><td>" + et(S("unavailable")) + '</td><td style="text-align:center">' + Z(B.unavailable) + "</td></tr><tr><td>" + et(S("setup")) + '</td><td style="text-align:center">' + Z(B.setup) + "</td></tr><tr><td>" + et(S("load")) + '</td><td style="text-align:center">' + Z(B.load) + "</td></tr><tr><td>" + et(S("load confirmed")) + '</td><td style="text-align:center">' + Z(B.load_confirmed) + "</td></tr></table>",
                d.event
              );
            }).on("mouseleave", () => E && E.hideTooltip(d.event)).on("mousemove", () => E && E.moveTooltip(d.event));
          }), 0 in p) {
            const ot = d.svg.line().x((_) => _[0]).y((_) => _[1]);
            st.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", ot(Y));
          }
          const j = d.svg.axis().scale(q).orient("left").tickFormat(d.format("s"));
          if (!g)
            E && E.miniAxis && st.append("g").attr("class", "miniaxis").call(E.miniAxis.bind(j));
          else {
            st.append("g").attr("class", "y axis").call(j);
            const ot = Math.ceil(s.length / w * rt * 10) || 1, _ = [];
            for (const Q in s)
              Q % ot === 0 && _.push(s[Q].name);
            const I = d.svg.axis().scale(z).tickValues(_).orient("bottom");
            st.append("g").attr("class", "x axis").attr("transform", "translate(0," + K + ")").call(I);
            const F = st.append("g"), H = [
              [
                et(S("available")),
                "var(--frepple-color-capacity-available, #8BBA00)",
                0
              ],
              [
                et(S("unavailable")),
                "var(--frepple-color-capacity-unavailable, #F6BD0F)",
                1
              ],
              [
                et(S("setup")),
                "var(--frepple-color-capacity-setup, #2B95EC)",
                2
              ],
              [et(S("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
              [
                et(S("load confirmed")),
                "var(--frepple-color-capacity-confirmed, #113C5E)",
                4
              ],
              [
                et(S("overload")),
                "var(--frepple-color-capacity-overload, #FF0000)",
                -2
              ]
            ];
            let tt = 0;
            for (const Q of H)
              Q[2] !== -1 && (Q[2] >= 0 && !(Q[2] in p) || (F.append("rect").attr("x", w + 82).attr("width", 18).attr("height", 18).style("fill", Q[1]).attr("transform", "translate(0," + (tt * 20 + 10) + ")"), F.append("text").attr("x", w + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Q[0]).attr("transform", "translate(0," + (tt * 20 + 10) + ")"), tt += 1));
          }
        });
      }
      function M(f, C) {
        ce(b, f, C, x);
      }
      function $(f) {
        de(b, f, x);
      }
      function m(f) {
        ue(b, f);
      }
      function T(f) {
        pe(b, f);
      }
      const A = Ae();
      return { init: y, setMode: T, crosses: L, mount: M, update: $, destroy: m, singleSize: A };
    }
    return Jt(ke, e), (r, n) => (Zt(), te(jt(Oe), {
      title: t.title,
      "post-title": t.postTitle,
      "help-url": t.helpUrl
    }, {
      toolicons: Tt((o) => [
        Pt(r.$slots, "toolicons", Lt(Ct(o)))
      ]),
      "toolicons-extra": Tt((o) => [
        Pt(r.$slots, "toolicons-extra", Lt(Ct(o)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
};
function ln(t) {
  return t ? String(t).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function cr(t) {
  return String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const ia = {
  __name: "ProblemReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(t) {
    function e({ prefix: r = "" } = {}) {
      function n(o, i, l) {
        let s;
        if (l.entity === "material") s = "input/buffer";
        else if (l.entity === "capacity") s = "input/resource";
        else if (l.entity === "forecast") {
          const a = l.owner.substring(0, l.owner.lastIndexOf(" - "));
          return cr(o) + '<a href="' + r + "/detail/forecast/forecast/" + ln(a) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else l.entity === "demand" ? s = "input/demand" : s = "input/operation";
        return cr(o) + '<a href="' + r + "/detail/" + s + "/" + ln(o) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: n } };
    }
    return Jt(_o, e), (r, n) => (Zt(), te(jt(bn), {
      title: t.title,
      "post-title": t.postTitle,
      "help-url": t.helpUrl
    }, {
      save_undo_buttons: Tt((o) => [
        Pt(r.$slots, "save_undo_buttons", Lt(Ct(o)))
      ]),
      toolicons: Tt((o) => [
        Pt(r.$slots, "toolicons", Lt(Ct(o)))
      ]),
      "toolicons-extra": Tt((o) => [
        Pt(r.$slots, "toolicons-extra", Lt(Ct(o)))
      ]),
      after_table: Tt((o) => [
        Pt(r.$slots, "after_table", Lt(Ct(o)))
      ]),
      "empty-message": Tt((o) => [
        Pt(r.$slots, "empty-message", Lt(Ct(o)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
};
function aa({ prefix: t = "" } = {}) {
  function e(l) {
    let s = parseInt(l.color);
    if (l.inventory_item || l.leadtime) {
      if (!isNaN(s))
        return s >= 100 && s < 999999 ? "#008000" : s === 0 ? "#f00" : s === 999999 ? "white" : (s = Math.round(s / 100 * 255), "rgb(255," + s + ",0)");
    } else {
      const a = Math.round(parseInt(l.delay) / 8640) / 10;
      if (parseInt(l.criticality) === 999) return "#f00";
      if (a < 0 || a === 0) return "#008000";
      if (a > 0)
        return s > 100 || s < 0 ? "#f00" : "rgb(255," + Math.round(s / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function r(l) {
    return typeof l == "string" || l instanceof String ? l.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : l;
  }
  function n(l, s, a) {
    const p = window.gantt, b = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, y = window.jQuery("#jqgh_grid_operationplans").width() || 1, k = y / 1e4, L = 1e4 / y * 0.5, x = [], M = (a.operationplans || []).slice().sort((m, T) => {
      const A = Number(m.start_ts ?? m.startdate ?? m.x ?? 0), f = Number(T.start_ts ?? T.startdate ?? T.x ?? 0);
      if (A !== f) return A - f;
      const C = Number(m.end_ts ?? m.enddate ?? (m.x ?? 0) + (m.w ?? 0)), v = Number(T.end_ts ?? T.enddate ?? (T.x ?? 0) + (T.w ?? 0));
      if (C !== v) return C - v;
      const d = Number(m.x) || 0, E = Number(T.x) || 0;
      if (d !== E) return d - E;
      const U = Number(m.w) || 0, W = Number(T.w) || 0;
      return U !== W ? U - W : String(m.reference || "").localeCompare(String(T.reference || ""));
    }), $ = [];
    for (const m of M) {
      const T = Number(m.x) || 0, A = Math.max(Number(m.w) || 0, 1), f = T + A;
      let C = 0;
      for (; C < x.length; ++C)
        if (T >= x[C] - L) {
          x[C] = f;
          break;
        }
      C >= x.length && x.push(f);
      const v = b[m.type] || "";
      let E = `<a href="${v ? `${t}/data/input/${v}/?reference=${encodeURIComponent(String(m.reference || ""))}` : "#"}"><rect class="opplan" x="${T}" y="${-C * p.rowsize}" fill="${e(m)}" width="${A}" height="${p.rowsize - 3}"`;
      m.status === "proposed" && (E += ' fill-opacity="0.5"');
      for (const [U, W] of Object.entries(m))
        W != null && (U === "w" || U === "x" || (E += ` data-${U}="${r(String(W))}"`));
      E += "/></a>", $.push(E);
    }
    return $.push(
      `<line x1="${a.due}" y1="${p.rowsize}" x2="${a.due}" y2="-${x.length * p.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), $.push(
      `<line x1="${a.current}" y1="${p.rowsize}" x2="${a.current}" y2="-${x.length * p.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${p.rowsize * x.length + 3}px"><g class="transformer" transform="scale(${k},1) translate(0, ${(x.length - 1) * p.rowsize + 3})" title="${x.length}">` + $.join(`
`) + "</g></svg>";
  }
  function o(l) {
    if (l === void 0 || l === "") return "";
    let s = "";
    for (const a in l)
      s += cr(l[a]) + `<a href="${t}/detail/input/resource/` + window.admin_escape(l[a]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return s;
  }
  function i() {
    const l = this, s = (L) => window.jQuery(l).attr("data-" + L);
    let a = "", p = Math.round(parseFloat(parseInt(s("delay"))) / 8640) / 10;
    p < 0.1 ? p = "" + -p + " days early" : p > 0.1 ? p = "" + p + " days late" : p = "on time", s("description") && (a += S("description") + ": " + s("description") + "<br>"), s("batch") && (a += S("batch") + ": " + s("batch") + "<br>");
    const b = s("type"), y = (L) => window.grid ? window.grid.formatNumber(L) : L, k = (L) => S(L) + "<br>" + (s("operation") ? s("operation") + "<br>" : "") + S("reference") + ": " + s("reference") + "<br>" + a + S("start") + ": " + s("startdate") + "<br>" + S("end") + ": " + s("enddate") + "<br>" + S("quantity") + ": " + y(parseFloat(s("quantity"))) + "<br>" + (s("required_quantity") != null ? S("required quantity") + ": " + y(parseFloat(s("required_quantity"))) + "<br>" : "") + S("criticality") + ": " + s("criticality") + "<br>" + S("delay") + ": " + p + "<br>" + S("status") + ": " + S(s("status")) + "<br>";
    return b === "MO" ? k("manufacturing order") : b === "WO" ? k("work order") : b === "PO" ? k("purchase order").replace(
      "<br>",
      " " + s("item") + " @ " + s("location") + "<br>" + (s("supplier") ? S("supplier") + ": " + s("supplier") + "<br>" : "")
    ) : b === "DO" ? k("distribution order").replace(
      "<br>",
      " " + s("item") + " @ " + s("location") + "<br>" + (s("origin") ? S("origin") + ": " + s("origin") + "<br>" : "")
    ) : b === "STCK" ? S("inventory") + "<br>" + s("item") + " @ " + s("location") + "<br>" + S("quantity") + ": " + y(parseFloat(s("quantity"))) + "<br>" : b === "DLVR" ? S("customer delivery") + "<br>" + a + s("item") + " @ " + s("location") + "<br>" + S("demand") + ": " + s("demand") + "<br>" + S("start") + ": " + s("startdate") + "<br>" + S("end") + ": " + s("enddate") + "<br>" + S("quantity") + ": " + y(parseFloat(s("quantity"))) + "<br>" + S("criticality") + ": " + s("criticality") + "<br>" + S("delay") + ": " + p + "<br>" + S("status") + ": " + S(s("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: n,
      reslistfmt: o,
      buildcolor: e,
      escapeAttribute: r,
      buildtooltip: i
    },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(l) {
      if (window.jQuery("#curerror").html(""), l.rows && l.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(S("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: i,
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
const la = {
  __name: "PeggingReportView",
  setup(t) {
    return Jt(ho, aa), (e, r) => (Zt(), te(jt(bn), {
      "post-title": jt(S)("plan"),
      "help-url": "user-interface/plan-analysis/demand-gantt-report.html"
    }, {
      save_undo_buttons: Tt((n) => [
        Pt(e.$slots, "save_undo_buttons", Lt(Ct(n)))
      ]),
      toolicons: Tt((n) => [
        Pt(e.$slots, "toolicons", Lt(Ct(n)))
      ]),
      "toolicons-extra": Tt((n) => [
        Pt(e.$slots, "toolicons-extra", Lt(Ct(n)))
      ]),
      after_table: Tt((n) => [
        Pt(e.$slots, "after_table", Lt(Ct(n)))
      ]),
      _: 3
    }, 8, ["post-title"]));
  }
}, ee = (t, e = "output") => (r, n, o, i, l) => ({
  path: r,
  name: n,
  component: t,
  ...i !== void 0 ? { props: i } : {},
  meta: { app: e, reportKey: o, ...l || {} }
}), Xe = ee(ea), ca = ee(ra), cn = ee(na), dn = ee(oa), un = ee(sa), ne = ee(ia), da = ee(la), ua = [
  // Cross-tabulation reports. Each view imports its own D3 pivot renderer.
  Xe(
    "/buffer/",
    "output-buffer-list",
    "freppledb.output.views.buffer.OverviewReport",
    {
      title: "Inventory report",
      helpUrl: "user-interface/plan-analysis/inventory-report.html"
    }
  ),
  Xe(
    "/buffer/:name(.+)/",
    "output-buffer-detail",
    "freppledb.output.views.buffer.OverviewReport"
  ),
  Xe(
    "/buffer/item/:name(.+)/",
    "output-buffer-item",
    "freppledb.output.views.buffer.OverviewReport"
  ),
  // The demand report serves two Django renderers (with/without forecast);
  // DemandReportView honors the server's meta.renderer choice.
  ca(
    "/demand/",
    "output-demand-list",
    "freppledb.output.views.demand.OverviewReport",
    {
      title: "Demand report",
      postTitle: "plan",
      helpUrl: "user-interface/plan-analysis/demand-report.html"
    }
  ),
  dn(
    "/distribution/",
    "output-distribution-list",
    "freppledb.output.views.operation.DistributionReport",
    {
      kind: "distribution",
      title: "Distribution order summary",
      helpUrl: "user-interface/plan-analysis/distribution-order-summary.html"
    }
  ),
  cn(
    "/operation/",
    "output-operation-list",
    "freppledb.output.views.operation.OverviewReport",
    {
      title: "Manufacturing order summary",
      helpUrl: "user-interface/plan-analysis/manufacturing-order-summary.html"
    }
  ),
  cn(
    "/operation/:name(.+)/",
    "output-operation-detail",
    "freppledb.output.views.operation.OverviewReport"
  ),
  dn(
    "/purchase/",
    "output-purchase-list",
    "freppledb.output.views.operation.PurchaseReport",
    {
      kind: "purchase",
      title: "Purchase order summary",
      helpUrl: "user-interface/plan-analysis/purchase-order-summary.html"
    }
  ),
  // The resource report.
  un(
    "/resource/",
    "output-resource",
    "freppledb.output.views.resource.OverviewReport",
    {
      title: "Resource report",
      helpUrl: "user-interface/plan-analysis/resource-report.html"
    }
  ),
  un(
    "/resource/:name(.+)/",
    "output-resource-detail",
    "freppledb.output.views.resource.OverviewReport"
  ),
  // Problem and constraint reports. ProblemReportView imports the cell
  // formatters shared by all of them.
  ne(
    "/problem/",
    "output-problem-list",
    "freppledb.output.views.problem.Report",
    {
      title: "Problem report",
      helpUrl: "user-interface/plan-analysis/problem-report.html"
    }
  ),
  ne(
    "/constraint/",
    "output-constraint-list",
    "freppledb.output.views.constraint.BaseReport",
    {
      title: "Constraint report",
      helpUrl: "user-interface/plan-analysis/constraint-report.html"
    }
  ),
  ne(
    "/constraintbuffer/:name(.+)/",
    "output-constraint-buffer",
    "freppledb.output.views.constraint.ReportByBuffer"
  ),
  ne(
    "/constraintdemand/:name(.+)/",
    "output-constraint-demand",
    "freppledb.output.views.constraint.ReportByDemand"
  ),
  ne(
    "/constraintoperation/:name(.+)/",
    "output-constraint-operation",
    "freppledb.output.views.constraint.ReportByOperation"
  ),
  ne(
    "/constraintresource/:name(.+)/",
    "output-constraint-resource",
    "freppledb.output.views.constraint.ReportByResource"
  ),
  // The pegging tree. PeggingReportView imports the tree renderer.
  da(
    "/demandpegging/:name(.+)/",
    "output-demandpegging",
    "freppledb.output.views.pegging.ReportByDemand"
  )
], pa = "output", fa = 200, ha = { app: pa, order: fa, routes: ua };
export {
  pa as app,
  ha as default,
  fa as order,
  ua as routes
};
