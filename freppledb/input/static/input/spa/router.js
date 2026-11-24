import { reactive as pr, ref as Q, toValue as Bt, computed as de, openBlock as w, createElementBlock as b, normalizeClass as ke, Fragment as me, toDisplayString as j, createCommentVNode as z, normalizeStyle as Me, createElementVNode as l, createTextVNode as J, renderList as xe, withModifiers as ye, createVNode as Oe, unref as E, watch as Ut, onMounted as Vt, onBeforeUnmount as Gt, withDirectives as we, vShow as an, nextTick as fr, resolveDirective as mr, withCtx as Yt, createBlock as Ne, createStaticVNode as hr, vModelText as Ze, vModelCheckbox as wr } from "vue";
import { useRoute as gr } from "vue-router";
import { publishPreferences as yr, t as q, useSpaStore as $n, DetailHeader as br, capfirst as le, useReportScreen as Jt, NotFound as Qt, clearScopedSvgs as ut, useD3Chart as vr, FreppleGrid as An, apiFetch as on, GridReportView as kr } from "@spa";
const _r = "operationplan:mount-request", Er = "operationplan:mounted", Sr = "operationplan:unmount-request", Dr = "operationplan:unmounted";
function sn(e, t, n = {}, r = 8e3) {
  return new Promise((a, o) => {
    const i = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let s = null;
    function c(m) {
      const f = m && m.detail ? m.detail : {};
      f.requestId === i && (s && clearTimeout(s), document.removeEventListener(t, c), f.ok ? a(f) : o(new Error(f.error || `operationplan widget ${e} failed`)));
    }
    document.addEventListener(t, c), s = setTimeout(() => {
      document.removeEventListener(t, c), o(new Error(`operationplan widget ${e} timed out`));
    }, r), document.dispatchEvent(new CustomEvent(e, { detail: { ...n, requestId: i } }));
  });
}
const Ye = pr({
  dirty: {}
});
function et(e) {
  return String(e).padStart(2, "0");
}
function Or(e) {
  const t = e instanceof Date ? e : new Date(e);
  return `${t.getFullYear()}-${et(t.getMonth() + 1)}-${et(t.getDate())} ${et(t.getHours())}:${et(t.getMinutes())}:${et(t.getSeconds())}`;
}
function xr(e, t, n, r = {}) {
  if (!e || !t) return;
  const a = n instanceof Date ? Or(n) : n, o = Ye.dirty[e] || { id: e };
  r.hasOperationplanReference && (o.operationplan__reference = e), o[t] = a, Ye.dirty[e] = o;
}
function ln() {
  Ye.dirty = {};
}
function Rr() {
  return Object.values(Ye.dirty);
}
function Cr() {
  return Object.keys(Ye.dirty).length > 0;
}
const Pr = [
  { src: "/static/common/src/preferencesService.js" },
  { src: "/static/common/src/favoritesService.js" },
  // The widget is an ES module build: as a module it keeps its top-level
  // bindings private (a classic script leaks them as globals).
  { src: "/static/input/main.js", module: !0 },
  { src: "/static/js/frepple-favoritedetails.min.js" }
];
function Tr(e, t = !1) {
  return new Promise((n, r) => {
    if (document.querySelector(`script[data-spa-op="${e}"]`)) {
      n();
      return;
    }
    const o = document.createElement("script");
    t && (o.type = "module"), o.src = e, o.dataset.spaOp = e, o.onload = () => n(), o.onerror = () => r(new Error(`failed to load ${e}`)), document.head.appendChild(o);
  });
}
function $r({ meta: e, origin: t, store: n, t: r }) {
  let a = "table";
  const o = Q("table");
  let i = "duration", s = "asc", c = null, m = null, f = !1;
  const k = Q("idle"), O = Q(null), S = Q(null);
  let C = 0;
  const g = e.extra && e.extra.proxied ? `/svc/${n.database}/` : `${location.protocol}//${e.extra && e.extra.port}/`, F = e.extra && e.extra.token || "";
  let y = e.filters || void 0, P = y;
  const N = e.report || {}, U = e.permissions || {}, X = !!(N.editable && U.haschangeperm);
  function ce() {
    window.reportkey = e.reportkey, yr(e), window.initialfilter = y, window.default_sort = e.default_sort || "", window.currency = "", window.editable = X, window.service_url = g, window.svc_url = g, window.operationplanChanges = {}, window.isDataSaved = !1, window.mode = a, window.service_token = F, window.groupingcfg = e.extra && e.extra.groupingcfg || null, window.groupBy = e.extra && e.extra.groupBy || null, window.default_operationplan_type = e.extra && e.extra.default_operationplan_type || null, window.language = n.language, window.currentdate = e.extra && e.extra.currentdate, window.actions = {};
    for (const D of e.actions || [])
      try {
        window.actions[D.name] = new Function(D.function);
      } catch {
      }
    let d = null;
    try {
      d = new URLSearchParams(t.search || "").get("mode");
    } catch {
    }
    d && ["table", "kanban", "calendarmonth", "calendarweek", "calendarday"].includes(d) ? a = d : (a = e.preferences && e.preferences.mode || "table", a === "gantt" && (a = "table")), i = e.preferences && e.preferences.calendarmode || N.calendarmode || "duration", c = e.preferences && e.preferences.grouping || null, s = e.preferences && e.preferences.groupingdir || "asc", window.mode = a, o.value = a;
  }
  function Z(d, D) {
    return !d || !d.trim() ? D : new Function("return [" + d + "];")();
  }
  function I() {
    const d = t.search && t.search.length > 0;
    return t.path + t.prefix + (t.search || "") + (d ? "&format=json" : "?format=json");
  }
  function H(d) {
    for (const D of ["#gridmode", "#kanbanmode", "#calendarmode"])
      window.jQuery(D).removeClass("active");
    window.jQuery(`#${d}`).addClass("active");
  }
  function G(d) {
    window.__spaOpMode = d;
  }
  let pe = [];
  function oe(d, D) {
    const h = document.getElementById("app"), A = { detail: D };
    if (k.value === "ready" && h) {
      h.dispatchEvent(new CustomEvent(d, A));
      return;
    }
    pe.push({ name: d, payload: A });
  }
  function ee() {
    const d = document.getElementById("app");
    if (d)
      for (; pe.length; ) {
        const D = pe.shift();
        d.dispatchEvent(new CustomEvent(D.name, D.payload));
      }
  }
  function $(d, D) {
    oe("attemptModeChange", { mode: d, modeChangeFunction: D });
  }
  function _(d, D) {
    window.preferences.height = Math.floor(window.jQuery("#content-main").height()), a = d, window.mode = d, window.preferences.mode = d, o.value = d, oe("setMode", { mode: d }), G(d), H(D), window.grid.saveColumnConfiguration();
  }
  function M() {
    const d = window.jQuery, D = d("#grid").jqGrid && d("#grid").jqGrid("getDataIDs") || [], h = window.upload.selectedReferences || [];
    return h.length === 0 ? window.upload.selectedRows = [] : window.upload.selectedRows = D.filter((A) => {
      const B = d("#grid").getRowData(A);
      return h.includes(B.operationplan__reference);
    }), window.upload.selectedRows;
  }
  window.getVisibleSelectedIds = M;
  function fe(d, D, h) {
    const A = window.jQuery;
    A("#" + d).removeClass("edited").addClass("edited");
    const B = D.includes("__") ? D.substring(D.lastIndexOf("__") + 2) : D;
    if (B === "startdate" || B === "enddate" || B === "quantity" || B === "quantity_completed" || B === "remark" || B === "status" && ["proposed", "approved", "confirmed", "completed", "closed"].indexOf(h) > -1) {
      let x = B;
      const R = A("#grid").jqGrid("getGridParam", "colModel") || [];
      let V = null;
      const ne = "operationplan__" + B;
      for (const ue of R)
        if (ue.name === D) {
          x = D, V = D;
          break;
        }
      if (!V)
        for (const ue of R) {
          if (ue.name === ne) {
            V = ne;
            break;
          }
          ue.name === B && (V = B);
        }
      V && (x = V), A("#grid").jqGrid("setCell", d, x, h, "dirty-cell"), A("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
    }
  }
  window.displayongrid = fe;
  function K(d, D) {
    const h = window.jQuery, A = D && D.height ? D.height() : h("#content-main").height();
    h("#grid").setGridWidth(h("#content-main").width()), h("#grid").setGridHeight(A - 60), h(".column-body").removeClass("d-none").css("height", A - 60);
  }
  window.setHeights = K;
  function ge() {
    const d = window.jQuery, D = {
      height: Math.floor(d("#content-main").height()),
      width: Math.floor(d("#fields").width() || 0),
      mode: a,
      calendarmode: i,
      columns: window.preferences && window.preferences.columns || void 0,
      grouping: c,
      groupingdir: s,
      detailwidth: Math.floor(d("#detailspanel").width() || 0),
      widgets: window.preferences && window.preferences.widgets !== void 0 ? window.preferences.widgets : void 0
    }, h = document.getElementById("app");
    if (h)
      try {
        const A = new CustomEvent("collect-preferences", { detail: D });
        h.dispatchEvent(A);
        const B = A.detail;
        B && typeof B == "object" && Object.assign(D, B);
      } catch (A) {
        console.warn("Failed to collect preferences from Vue", A);
      }
    return D;
  }
  window.extraPreference = ge;
  function te(d) {
    return P = d, y = d, !!(window.preferences && window.preferences.mode === "kanban" || window.preferences && window.preferences.mode && window.preferences.mode.startsWith("calendar"));
  }
  window.extraSearchUpdate = te;
  function ie() {
    const d = window.jQuery;
    if (a === "kanban" || String(a).startsWith("calendar")) {
      y = P;
      return;
    }
    const D = d("#grid").getChangedCells("dirty");
    for (const h of D) {
      const A = d("#grid").jqGrid("getCell", h.id, "operationplan__reference");
      A && (h.operationplan__reference = A);
    }
    return D;
  }
  window.getDirtyData = ie;
  function Y(d, D) {
    const h = window.jQuery;
    h.ajax({
      url: g + "operationplan/",
      data: JSON.stringify(d),
      type: "POST",
      headers: { Authorization: "Bearer " + F },
      contentType: "application/json",
      success: function() {
        oe("triggerUndo", { execute: "undo" }), window.upload.undo(), h("#save i").addClass("hidden"), h(".ng-dirty").removeClass("ng-dirty"), typeof D < "u" && D(), window.isDataSaved = !0, a === "table" && h("#grid").jqGrid("setGridParam", { datatype: "json" }).trigger("reloadGrid");
      },
      error: window.ajaxerror
    }), window.operationplanChanges = {};
  }
  window.saveData = Y;
  function ae() {
    const d = window.jQuery, D = N.editable && N.multiselect && !e.is_popup && U.hasaddperm, h = {
      url: I(),
      datatype: a === "table" ? "json" : "local",
      jsonReader: { repeatitems: !1 },
      colModel: Z(e.colmodel, []),
      rowNum: e.pagesize,
      rowList: [
        `${e.pagesize}:${e.pagesize}`,
        `${5 * e.pagesize}:${5 * e.pagesize}`,
        `${10 * e.pagesize}:${10 * e.pagesize}`,
        `9999999:${r("All")}`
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
      sortorder: e.sord,
      sortname: e.sidx,
      page: e.page,
      hidegrid: !1,
      scrollRows: !0,
      onSortCol: () => window.grid.saveColumnConfiguration(),
      onPaging: (A) => window.grid.saveColumnConfiguration(A),
      resizeStop: () => window.grid.saveColumnConfiguration(),
      autowidth: !0,
      shrinkToFit: !1,
      height: N.height ? N.height : Math.max(150, d(window).height() - d("#grid").offset().top - (N.heightmargin || 85)),
      onSelectRow: function(A, B) {
        const x = d("#grid").getRowData(A), R = x.operationplan__reference ? x.operationplan__reference : A, ne = (d("#grid").jqGrid("getGridParam", "selarrrow") || []).filter((se) => String(se) !== "cb"), ue = ne.map((se) => {
          const Te = d("#grid").getRowData(se);
          return Te && Te.operationplan__reference ? Te.operationplan__reference : se;
        });
        oe("singleSelect", {
          execute: "displayInfo",
          reference: R,
          status: B,
          selectedRows: ne,
          selectedReferences: ue
        }), window.upload.selectedRows = ne, window.upload.selectedReferences = ue;
      },
      onSelectAll: function(A, B) {
        oe("allSelect", { execute: "displayInfo", status: B, selectedRows: A }), d("#actions1").prop("disabled", !B);
        const x = d("#grid").jqGrid("getGridParam", "selarrrow") || [];
        window.upload.selectedRows = x.filter((R) => R.id !== "cb"), window.upload.selectedReferences = window.upload.selectedRows.map((R) => d("#grid").getRowData(R).operationplan__reference || R);
      },
      afterSaveCell: function(A, B, x) {
        const R = d("#grid").getRowData(A), V = R.operationplan__reference ? R.operationplan__reference : A;
        oe("displayonpanel", { rowid: A, reference: V, field: B, value: x }), window.isDataSaved = !1;
      },
      multiboxonly: !1,
      loadComplete: function(A) {
        be();
      }
    };
    return X && (h.cellEdit = !0, h.cellsubmit = "clientArray", h.editurl = t.path + t.prefix, h.afterEditCell = window.grid.afterEditCell, h.beforeSaveCell = window.upload.select), D && (h.multiselect = !0, h.noCellSelection = !0, h.formatCell = function(A, B, x, R, V) {
      return window.editrow = R, window.editcol = V, x;
    }), e.filters && (h.postData = { filters: JSON.stringify(e.filters) }), h;
  }
  function be(d) {
    const D = window.jQuery, h = M(), A = Object.keys(window.operationplanChanges || {});
    if (A.length > 0) {
      for (const R of A)
        if (h.includes(R))
          for (const V of Object.keys(window.operationplanChanges[R]))
            try {
              const ne = D("#grid").jqGrid("getGridParam", "selarrrow") || [];
              let ue = R;
              const se = ne.find(
                (Te) => String(Te) === String(R) || D("#grid").jqGrid("getCell", Te, "operationplan__reference") === R
              );
              se && (ue = se), fe(ue, V, window.operationplanChanges[R][V]);
            } catch {
            }
    }
    D("#curerror").html(""), M().forEach((R) => D("#grid").jqGrid("setSelection", R, !1));
    const B = M()[0];
    B && D("#" + B).length && D("#grid").closest(".ui-jqgrid-bdiv").scrollTop(D("#" + B).position().top);
    const x = M()[0];
    if (M().length === 1) {
      const R = D("#grid").getRowData(x), V = R.operationplan__reference ? R.operationplan__reference : x;
      oe("displayonpanel", R), oe("singleSelect", {
        execute: "displayInfo",
        reference: V,
        selectedRows: [x],
        selectedReferences: [V]
      });
    } else if (M().length > 1) {
      const R = [];
      for (const V of M()) R.push(D("#grid").getRowData(V));
      oe("processAggregatedInfo", {
        selectiondata: R,
        colModel: D("#grid").jqGrid("getGridParam", "colModel")
      });
    } else
      oe("allSelect", { execute: "displayInfo", status: !1, selectedRows: [] });
  }
  function Ee() {
    const d = window.jQuery;
    d("#grid").jqGrid(ae()), N.frozenColumns > 0 && d("#grid").jqGrid("setFrozenColumns"), X && d("th").bindFirst("click", window.upload.validateSort), e.filters && window.grid.getFilterGroup(d("#grid"), e.filters, !0, d("#curfilter")), d("#grid").jqGrid("setGridParam", { singleSelectClickMode: "selectonly" });
  }
  function De() {
    return window.kanban_card_template_promise = fetch(`${n.prefix}/input/kanbancard.html/`, {
      credentials: "same-origin"
    }).then((d) => d.ok ? d.text() : "").then((d) => {
      const D = d.replace(/\{%\s*verbatim\s*%\}/g, "").replace(/\{%\s*endverbatim\s*%\}/g, "");
      return window.kanban_card_template = D, D;
    }).catch(() => ""), window.kanban_card_template_promise;
  }
  async function W() {
    const d = window.jQuery;
    if (f || !d) return;
    f = !0;
    const D = ++C;
    ce(), await De(), k.value = "loading", O.value = null;
    try {
      await Promise.all(
        Pr.map((h) => Tr(h.src, h.module))
      );
    } catch (h) {
      if (D !== C) return;
      k.value = "error", O.value = h && h.message || String(h), f = !1;
      return;
    }
    if (D === C) {
      try {
        await sn(_r, Er, { target: document.getElementById("app") });
      } catch (h) {
        if (D !== C) return;
        k.value = "error", O.value = h && h.message || "Detail panel failed to load", f = !1;
        return;
      }
      if (D === C) {
        if (k.value = "ready", O.value = null, ee(), Ee(), window.preferences && window.preferences.height) {
          const h = Math.max(150, Math.floor(window.preferences.height));
          d("#content-main").css("height", h + "px"), S.value = h, setTimeout(K, 100);
        } else
          S.value = Math.max(150, d("#content-main").height() || 220);
        v(), H(a === "table" ? "gridmode" : a === "kanban" ? "kanbanmode" : "calendarmode"), G(a);
        try {
          const h = document.getElementById("resize-handle"), A = document.getElementById("content-main");
          if (h && A) {
            let B = !1, x = 0, R = 0;
            const V = (se) => {
              if (!B) return;
              const Te = Math.max(150, R + (se.clientY - x));
              A.style.height = Te + "px", S.value = Te, K();
            }, ne = () => {
              B && (B = !1, typeof window.preferences < "u" && (window.preferences.height = Math.floor(A.getBoundingClientRect().height)), S.value = Math.floor(A.getBoundingClientRect().height), window.grid && typeof window.grid.saveColumnConfiguration == "function" && window.grid.saveColumnConfiguration(), window.removeEventListener("pointermove", V), window.removeEventListener("pointerup", ne));
            }, ue = (se) => {
              B = !0, x = se.clientY, R = A.getBoundingClientRect().height;
              try {
                se.target.setPointerCapture(se.pointerId);
              } catch {
              }
              window.addEventListener("pointermove", V), window.addEventListener("pointerup", ne);
            };
            h.addEventListener("pointerdown", ue), window.__opPlanResizeCleanup = () => {
              h.removeEventListener("pointerdown", ue), window.removeEventListener("pointermove", V), window.removeEventListener("pointerup", ne);
            };
          }
        } catch (h) {
          console.warn("Failed to bind resizable", h);
        }
        window.addEventListener("resize", p);
      }
    }
  }
  function he(d) {
    return String(d).startsWith("calendar");
  }
  function v() {
    const d = window.jQuery;
    d("#gridmode").off("click").on(
      "click",
      () => $("table", () => _("table", "gridmode"))
    ), d("#kanbanmode").off("click").on(
      "click",
      () => $("kanban", () => _("kanban", "kanbanmode"))
    ), d("#calendarmonth").off("click").on(
      "click",
      () => $("calendarmonth", () => _("calendarmonth", "calendarmode"))
    ), d("#calendarweek").off("click").on(
      "click",
      () => $("calendarweek", () => _("calendarweek", "calendarmode"))
    ), d("#calendarday").off("click").on(
      "click",
      () => $("calendarday", () => _("calendarday", "calendarmode"))
    ), d("#save").off("click").on("click", (D) => {
      D.stopImmediatePropagation(), a === "kanban" ? oe("triggerSave", { execute: "triggerSave" }) : he(a) ? Cr() && (d("#save i").removeClass("d-none").addClass("d-inline"), window.saveData(Rr(), () => {
        ln(), d("#save i").addClass("d-none"), d("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload"));
      })) : window.upload.save();
    }), d("#undo").off("click").on("click", () => {
      if (he(a)) {
        ln(), d("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload")), oe("triggerUndo", { execute: "undo" });
        return;
      }
      oe("triggerUndo", { execute: "undo" }), window.upload.undo();
    }), d("#actionsul li a, button#actions1").off("click").on("click", function(D) {
      let h = d(this).attr("name") || d(this).prop("name");
      h || (h = d(this).parent().attr("name") || d(this).parent().prop("name")), !h && d("#actions").length && (h = d("#actions").val()), (a === "kanban" || String(a).startsWith("calendar")) && h === "erp_incr_export" ? oe("triggerERPExport", { mode: a }) : h && (oe("refreshStatus", { execute: "refreshStatus", status: h }), a === "table" && (d("#actions1 span").text(d(this).text()), d("#actions").val(h), window.grid.runAction(h))), D.stopImmediatePropagation(), D.preventDefault();
    }), d("#zoomin").on("click", () => window.zoom && window.zoom(0.5)), d("#zoomout").on("click", () => window.zoom && window.zoom(2));
  }
  function p() {
    const d = window.jQuery;
    if (a === "kanban" || String(a).startsWith("calendar")) {
      const D = d("#workarea").width() - d("#detailspanel").width() - d("#resize-handle").parent().width();
      d("#grid").setGridWidth(D), d("#kanban").css("width", D - 25);
    } else a === "table" && d("#grid").setGridWidth(d("#content-main").width());
  }
  async function T() {
    const d = window.jQuery;
    if (++C, k.value = "idle", pe = [], !!d) {
      window.removeEventListener("resize", p), clearTimeout(m);
      try {
        await sn(Sr, Dr, {}, 2e3);
      } catch {
      }
      try {
        typeof window.__opPlanResizeCleanup == "function" && window.__opPlanResizeCleanup(), delete window.__opPlanResizeCleanup;
      } catch {
      }
      try {
        d("#content-main").off(".rsz");
      } catch {
      }
      try {
        d("#grid").data("jqGrid") && d("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.extraPreference && delete window.extraPreference, window.extraSearchUpdate && delete window.extraSearchUpdate, window.setHeights && delete window.setHeights, window.reportkey = void 0, f = !1;
    }
  }
  return { init: W, destroy: T, mode: o, editable: X, getDirtyData: ie, widgetStatus: k, widgetError: O, contentHeight: S };
}
function Ln(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Ar } = Object.prototype, { getPrototypeOf: Fe } = Object, { iterator: it, toStringTag: Nn } = Symbol, at = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), jn = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), Fn = (e, t, n) => e === Object.prototype || !n && t === null, Lr = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const t = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every((n) => {
    if (jn(n))
      return !1;
    const r = Object.getOwnPropertyDescriptor(e, n);
    return !!r && r.configurable && r.writable === !0;
  });
}, ot = (e, t) => {
  let n = e;
  const r = [];
  for (; n != null; ) {
    if (r.indexOf(n) !== -1)
      return !1;
    r.push(n);
    const a = Fe(n);
    if (Fn(n, a, n === e))
      return !1;
    if (at(n, t))
      return !0;
    n = a;
  }
  return !1;
}, Nr = (e, t) => e != null && ot(e, t) ? e[t] : void 0, jr = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const t = Fe(e);
  if (t === null && Lr(e))
    return e;
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), a = [];
  let o = e;
  for (; o != null && a.indexOf(o) === -1; ) {
    a.push(o);
    const i = o === e ? t : Fe(o);
    if (Fn(o, i, o === e))
      break;
    const s = Object.getOwnPropertyNames(o);
    Object.getOwnPropertySymbols && s.push(...Object.getOwnPropertySymbols(o));
    for (const c of s)
      jn(c) || at(r, c) || (n[c] = e[c], r[c] = !0);
    o = i;
  }
  return n;
}, Kt = /* @__PURE__ */ ((e) => (t) => {
  const n = Ar.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), Ae = (e) => (e = e.toLowerCase(), (t) => Kt(t) === e), kt = (e) => (t) => typeof t === e, { isArray: qe } = Array, Ie = kt("undefined");
function Je(e) {
  return e !== null && !Ie(e) && e.constructor !== null && !Ie(e.constructor) && Pe(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Mn = Ae("ArrayBuffer");
function Fr(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Mn(e.buffer), t;
}
const Mr = kt("string"), Pe = kt("function"), Bn = kt("number"), Qe = (e) => e !== null && typeof e == "object", Br = (e) => e === !0 || e === !1, ft = (e) => {
  if (!Qe(e))
    return !1;
  const t = Fe(e);
  return (t === null || t === Object.prototype || Fe(t) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !ot(e, Nn) && !ot(e, it);
}, Ur = (e) => {
  if (!Qe(e) || Je(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, qr = Ae("Date"), Ir = Ae("File"), zr = (e) => !!(e && typeof e.uri < "u"), Hr = (e) => e && typeof e.getParts < "u", Wr = Ae("Blob"), Vr = Ae("FileList"), Gr = Ae("Set"), Yr = (e) => Qe(e) && Pe(e.pipe);
function Jr() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const dn = Jr(), un = typeof dn.FormData < "u" ? dn.FormData : void 0, Qr = (e) => {
  if (!e) return !1;
  if (un && e instanceof un) return !0;
  const t = Fe(e);
  if (!t || t === Object.prototype || !Pe(e.append)) return !1;
  const n = Kt(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && Pe(e.toString) && e.toString() === "[object FormData]";
}, Kr = Ae("URLSearchParams"), [Xr, Zr, ea, ta] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(Ae), na = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function st(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, a;
  if (typeof e != "object" && (e = [e]), qe(e))
    for (r = 0, a = e.length; r < a; r++)
      t.call(null, e[r], r, e);
  else {
    if (Je(e))
      return;
    const o = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = o.length;
    let s;
    for (r = 0; r < i; r++)
      s = o[r], t.call(null, e[s], s, e);
  }
}
function Un(e, t) {
  if (Je(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, a;
  for (; r-- > 0; )
    if (a = n[r], t === a.toLowerCase())
      return a;
  return null;
}
const Be = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, qn = (e) => !Ie(e) && e !== Be;
function qt(...e) {
  const { caseless: t, skipUndefined: n } = qn(this) && this || {}, r = {}, a = (o, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype")
      return;
    const s = t && typeof i == "string" && Un(r, i) || i, c = at(r, s) ? r[s] : void 0;
    ft(c) && ft(o) ? r[s] = qt(c, o) : ft(o) ? r[s] = qt({}, o) : qe(o) ? r[s] = o.slice() : (!n || !Ie(o)) && (r[s] = o);
  };
  for (let o = 0, i = e.length; o < i; o++) {
    const s = e[o];
    if (!s || Je(s) || (st(s, a), typeof s != "object" || qe(s)))
      continue;
    const c = Object.getOwnPropertySymbols(s);
    for (let m = 0; m < c.length; m++) {
      const f = c[m];
      ma.call(s, f) && a(s[f], f);
    }
  }
  return r;
}
const ra = (e, t, n, { allOwnKeys: r } = {}) => (st(
  t,
  (a, o) => {
    n && Pe(a) ? Object.defineProperty(e, o, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: Ln(a, n),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, o, {
      __proto__: null,
      value: a,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: r }
), e), aa = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), oa = (e, t, n, r) => {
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
}, ia = (e, t, n, r) => {
  let a, o, i;
  const s = {};
  if (t = t || {}, e == null) return t;
  do {
    for (a = Object.getOwnPropertyNames(e), o = a.length; o-- > 0; )
      i = a[o], (!r || r(i, e, t)) && !s[i] && (t[i] = e[i], s[i] = !0);
    e = n !== !1 && Fe(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, sa = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, la = (e) => {
  if (!e) return null;
  if (qe(e)) return e;
  let t = e.length;
  if (!Bn(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, da = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Fe(Uint8Array)), ua = (e, t) => {
  const r = (e && e[it]).call(e);
  let a;
  for (; (a = r.next()) && !a.done; ) {
    const o = a.value;
    t.call(e, o[0], o[1]);
  }
}, ca = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, pa = Ae("HTMLFormElement"), fa = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, a) {
  return r.toUpperCase() + a;
}), { propertyIsEnumerable: ma } = Object.prototype, ha = Ae("RegExp"), In = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  st(n, (a, o) => {
    let i;
    (i = t(a, o, e)) !== !1 && (r[o] = i || a);
  }), Object.defineProperties(e, r);
}, wa = (e) => {
  In(e, (t, n) => {
    if (Pe(e) && ["arguments", "caller", "callee"].includes(n))
      return !1;
    const r = e[n];
    if (Pe(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, ga = (e, t) => {
  const n = {}, r = (a) => {
    a.forEach((o) => {
      n[o] = !0;
    });
  };
  return qe(e) ? r(e) : r(String(e).split(t)), n;
}, ya = () => {
}, ba = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function va(e) {
  return !!(e && Pe(e.append) && e[Nn] === "FormData" && e[it]);
}
const ka = (e) => {
  const t = /* @__PURE__ */ new WeakSet(), n = (r) => {
    if (Qe(r)) {
      if (t.has(r))
        return;
      if (Je(r))
        return r;
      if (!("toJSON" in r)) {
        t.add(r);
        let a;
        if (Gr(r)) {
          a = [];
          for (const o of r) {
            const i = n(o);
            !Ie(i) && a.push(i);
          }
        } else
          a = qe(r) ? [] : {}, st(r, (o, i) => {
            const s = n(o);
            !Ie(s) && (a[i] = s);
          });
        return t.delete(r), a;
      }
    }
    return r;
  };
  return n(e);
}, _a = Ae("AsyncFunction"), Ea = (e) => e && (Qe(e) || Pe(e)) && Pe(e.then) && Pe(e.catch), zn = ((e, t) => e ? setImmediate : t ? ((n, r) => (Be.addEventListener(
  "message",
  ({ source: a, data: o }) => {
    a === Be && o === n && r.length && r.shift()();
  },
  !1
), (a) => {
  r.push(a), Be.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", Pe(Be.postMessage)), Sa = typeof queueMicrotask < "u" ? queueMicrotask.bind(Be) : typeof process < "u" && process.nextTick || zn, Hn = (e) => e != null && Pe(e[it]), Da = (e) => e != null && ot(e, it) && Hn(e), u = {
  isArray: qe,
  isArrayBuffer: Mn,
  isBuffer: Je,
  isFormData: Qr,
  isArrayBufferView: Fr,
  isString: Mr,
  isNumber: Bn,
  isBoolean: Br,
  isObject: Qe,
  isPlainObject: ft,
  isEmptyObject: Ur,
  isReadableStream: Xr,
  isRequest: Zr,
  isResponse: ea,
  isHeaders: ta,
  isUndefined: Ie,
  isDate: qr,
  isFile: Ir,
  isReactNativeBlob: zr,
  isReactNative: Hr,
  isBlob: Wr,
  isRegExp: ha,
  isFunction: Pe,
  isStream: Yr,
  isURLSearchParams: Kr,
  isTypedArray: da,
  isFileList: Vr,
  forEach: st,
  merge: qt,
  extend: ra,
  trim: na,
  stripBOM: aa,
  inherits: oa,
  toFlatObject: ia,
  kindOf: Kt,
  kindOfTest: Ae,
  endsWith: sa,
  toArray: la,
  forEachEntry: ua,
  matchAll: ca,
  isHTMLForm: pa,
  hasOwnProperty: at,
  hasOwnProp: at,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: ot,
  getSafeProp: Nr,
  toSafeFlatObject: jr,
  reduceDescriptors: In,
  freezeMethods: wa,
  toObjectSet: ga,
  toCamelCase: fa,
  noop: ya,
  toFiniteNumber: ba,
  findKey: Un,
  global: Be,
  isContextDefined: qn,
  isSpecCompliantForm: va,
  toJSONObject: ka,
  isAsyncFn: _a,
  isThenable: Ea,
  setImmediate: zn,
  asap: Sa,
  isIterable: Hn,
  isSafeIterable: Da
}, Oa = u.toObjectSet([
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
]), xa = (e) => {
  const t = {};
  let n, r, a;
  return e && e.split(`
`).forEach(function(i) {
    a = i.indexOf(":"), n = i.substring(0, a).trim().toLowerCase(), r = i.substring(a + 1).trim();
    const s = u.hasOwnProp(t, n);
    !n || s && u.hasOwnProp(Oa, n) || (n === "set-cookie" ? s ? t[n].push(r) : t[n] = [r] : t[n] = s ? t[n] + ", " + r : r);
  }), t;
};
function Ra(e) {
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
const Ca = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), Pa = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function Xt(e, t) {
  return u.isArray(e) ? e.map((n) => Xt(n, t)) : Ra(String(e).replace(t, ""));
}
const Ta = (e) => Xt(e, Ca), $a = (e) => Xt(e, Pa);
function Wn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return u.forEach(e.toJSON(), (n, r) => {
    t[r] = $a(n);
  }), t;
}
const cn = Symbol("internals");
function tt(e) {
  return e && String(e).trim().toLowerCase();
}
function mt(e) {
  return e === !1 || e == null ? e : u.isArray(e) ? e.map(mt) : Ta(String(e));
}
function Aa(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const La = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function Ot(e) {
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
function Na(e) {
  const t = e.length - 1;
  if (t < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(t) !== 34)
    return e;
  let n = "";
  for (let r = 1; r < t; r++) {
    const a = e.charCodeAt(r);
    if (a === 34 || a === 92 && (r += 1, r >= t))
      return e;
    n += e[r];
  }
  return n;
}
function ja(e) {
  const t = /* @__PURE__ */ Object.create(null), n = String(e);
  let r = 0, a = !1, o = !1;
  function i(s) {
    const c = Ot(n.slice(r, s)), m = c.indexOf("=");
    if (m < 1)
      return;
    const f = Ot(c.slice(0, m));
    if (!La.test(f))
      return;
    const k = f.toLowerCase();
    if (k === "__proto__" || k === "constructor" || k === "prototype")
      return;
    const O = Ot(c.slice(m + 1));
    t[k] = Na(O);
  }
  for (let s = 0; s < n.length; s++) {
    const c = n.charCodeAt(s);
    a ? o ? o = !1 : c === 92 ? o = !0 : c === 34 && (a = !1) : c === 34 ? a = !0 : (c === 44 || c === 59) && (i(s), r = s + 1);
  }
  return i(n.length), t;
}
const Fa = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function xt(e, t, n, r, a) {
  if (u.isFunction(r))
    return r.call(this, t, n);
  if (a && (t = n), !!u.isString(t)) {
    if (u.isString(r))
      return t.indexOf(r) !== -1;
    if (u.isRegExp(r))
      return r.test(t);
  }
}
function Ma(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function Ba(e, t) {
  const n = u.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(a, o, i) {
        return this[r].call(this, t, a, o, i);
      },
      configurable: !0
    });
  });
}
let Ce = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const a = this;
    function o(s, c, m) {
      const f = tt(c);
      if (!f)
        return;
      const k = u.findKey(a, f);
      (!k || a[k] === void 0 || m === !0 || m === void 0 && a[k] !== !1) && (a[k || c] = mt(s));
    }
    const i = (s, c) => u.forEach(s, (m, f) => o(m, f, c));
    if (u.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (u.isString(t) && (t = t.trim()) && !Fa(t))
      i(xa(t), n);
    else if (u.isObject(t) && u.isSafeIterable(t)) {
      let s = /* @__PURE__ */ Object.create(null), c, m;
      for (const f of t) {
        if (!u.isArray(f))
          throw new TypeError("Object iterator must return a key-value pair");
        m = f[0], u.hasOwnProp(s, m) ? (c = s[m], s[m] = u.isArray(c) ? [...c, f[1]] : [c, f[1]]) : s[m] = f[1];
      }
      i(s, n);
    } else
      t != null && o(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = tt(t), t) {
      const r = u.findKey(this, t);
      if (r) {
        const a = this[r];
        if (!n)
          return a;
        if (n === !0)
          return Aa(a);
        if (u.isFunction(n))
          return n.call(this, a, r);
        if (u.isRegExp(n))
          return n.exec(a);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = tt(t), t) {
      const r = u.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || xt(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let a = !1;
    function o(i) {
      if (i = tt(i), i) {
        const s = u.findKey(r, i);
        s && (!n || xt(r, r[s], s, n)) && (delete r[s], a = !0);
      }
    }
    return u.isArray(t) ? t.forEach(o) : o(t), a;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, a = !1;
    for (; r--; ) {
      const o = n[r];
      (!t || xt(this, this[o], o, t, !0)) && (delete this[o], a = !0);
    }
    return a;
  }
  normalize(t) {
    const n = this, r = {};
    return u.forEach(this, (a, o) => {
      const i = u.findKey(r, o);
      if (i) {
        n[i] = mt(a), delete n[o];
        return;
      }
      const s = t ? Ma(o) : String(o).trim();
      s !== o && delete n[o], n[s] = mt(a), r[s] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return u.forEach(this, (r, a) => {
      r != null && r !== !1 && (n[a] = t && u.isArray(r) ? r.join(", ") : r);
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
    return ja(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((a) => r.set(a)), r;
  }
  static accessor(t) {
    const r = (this[cn] = this[cn] = {
      accessors: {}
    }).accessors, a = this.prototype;
    function o(i) {
      const s = tt(i);
      r[s] || (Ba(a, i), r[s] = !0);
    }
    return u.isArray(t) ? t.forEach(o) : o(t), this;
  }
};
Ce.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
u.reduceDescriptors(Ce.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
u.freezeMethods(Ce);
const gt = "[REDACTED ****]";
function Ua(e) {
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
function qa(e, t) {
  const n = new Set(t.map((o) => String(o).toLowerCase())), r = [], a = (o) => {
    if (o === null || typeof o != "object" || u.isBuffer(o)) return o;
    if (r.indexOf(o) !== -1) return;
    o instanceof Ce && (o = o.toJSON()), r.push(o);
    let i;
    if (u.isArray(o))
      i = [], o.forEach((s, c) => {
        const m = a(s);
        u.isUndefined(m) || (i[c] = m);
      });
    else {
      if (!u.isPlainObject(o) && Ua(o))
        return r.pop(), o;
      i = /* @__PURE__ */ Object.create(null);
      for (const [s, c] of Object.entries(o)) {
        const m = n.has(s.toLowerCase()) ? gt : a(c);
        u.isUndefined(m) || (i[s] = m);
      }
    }
    return r.pop(), i;
  };
  return a(e);
}
function pn(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function Ia(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? pn(n.message) : pn(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let L = class Vn extends Error {
  static from(t, n, r, a, o, i) {
    let s = t.message;
    !s && u.isArray(t.errors) && t.errors.length && (s = Ia(t));
    const c = new Vn(s, n || t.code, r, a, o);
    return Object.defineProperty(c, "cause", {
      __proto__: null,
      value: t,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), c.name = t.name, t.status != null && c.status == null && (c.status = t.status), i && Object.assign(c, i), c;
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
  constructor(t, n, r, a, o) {
    super(t), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: t,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, n && (this.code = n), r && (this.config = r), a && (this.request = a), o && (this.response = o, this.status = o.status);
  }
  toJSON() {
    const t = this.config, n = t && u.hasOwnProp(t, "redact") ? t.redact : void 0, r = u.isArray(n) && n.length > 0 ? qa(t, n) : u.toJSONObject(t);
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
L.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
L.ERR_BAD_OPTION = "ERR_BAD_OPTION";
L.ECONNABORTED = "ECONNABORTED";
L.ETIMEDOUT = "ETIMEDOUT";
L.ECONNREFUSED = "ECONNREFUSED";
L.ERR_NETWORK = "ERR_NETWORK";
L.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
L.ERR_DEPRECATED = "ERR_DEPRECATED";
L.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
L.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
L.ERR_CANCELED = "ERR_CANCELED";
L.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
L.ERR_INVALID_URL = "ERR_INVALID_URL";
L.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const za = null, Gn = 100;
function It(e) {
  return u.isPlainObject(e) || u.isArray(e);
}
function Yn(e) {
  return u.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Rt(e, t, n) {
  return e ? e.concat(t).map(function(a, o) {
    return a = Yn(a), !n && o ? "[" + a + "]" : a;
  }).join(n ? "." : "") : t;
}
function Ha(e) {
  return u.isArray(e) && !e.some(It);
}
const Wa = u.toFlatObject(u, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function _t(e, t, n) {
  if (!u.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = (P, N) => {
    const U = u.getSafeProp(n, P);
    return u.isUndefined(U) ? N : U;
  }, a = r("metaTokens", !0), o = r("visitor") || g, i = r("dots", !1), s = r("indexes", !1), c = r("Blob") || typeof Blob < "u" && Blob, m = r("maxDepth", Gn), f = c && u.isSpecCompliantForm(t), k = [];
  if (!u.isFunction(o))
    throw new TypeError("visitor must be a function");
  function O(P) {
    if (P === null) return "";
    if (u.isDate(P))
      return P.toISOString();
    if (u.isBoolean(P))
      return P.toString();
    if (!f && u.isBlob(P))
      throw new L("Blob is not supported. Use a Buffer instead.");
    if (u.isArrayBuffer(P) || u.isTypedArray(P)) {
      if (f && typeof c == "function")
        return new c([P]);
      throw new L(
        "Blob is not supported. Use a Buffer instead.",
        L.ERR_NOT_SUPPORT
      );
    }
    return P;
  }
  function S(P) {
    if (P > m)
      throw new L(
        "Object is too deeply nested (" + P + " levels). Max depth: " + m,
        L.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function C(P, N) {
    if (m === 1 / 0)
      return JSON.stringify(P);
    const U = [];
    return JSON.stringify(P, function(ce, Z) {
      if (!u.isObject(Z))
        return Z;
      for (; U.length && U[U.length - 1] !== this; )
        U.pop();
      return U.push(Z), S(N + U.length - 1), Z;
    });
  }
  function g(P, N, U) {
    let X = P;
    if (u.isReactNative(t) && u.isReactNativeBlob(P))
      return t.append(Rt(U, N, i), O(P)), !1;
    if (P && !U && typeof P == "object") {
      if (u.endsWith(N, "{}"))
        N = a ? N : N.slice(0, -2), P = C(P, 1);
      else if (u.isArray(P) && Ha(P) || (u.isFileList(P) || u.endsWith(N, "[]")) && (X = u.toArray(P)))
        return N = Yn(N), X.forEach(function(Z, I) {
          !(u.isUndefined(Z) || Z === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            s === !0 ? Rt([N], I, i) : s === null ? N : N + "[]",
            O(Z)
          );
        }), !1;
    }
    return It(P) ? !0 : (t.append(Rt(U, N, i), O(P)), !1);
  }
  const F = Object.assign(Wa, {
    defaultVisitor: g,
    convertValue: O,
    isVisitable: It
  });
  function y(P, N, U = 0) {
    if (!u.isUndefined(P)) {
      if (S(U), k.indexOf(P) !== -1)
        throw new Error("Circular reference detected in " + N.join("."));
      k.push(P), u.forEach(P, function(ce, Z) {
        (!(u.isUndefined(ce) || ce === null) && o.call(t, ce, u.isString(Z) ? Z.trim() : Z, N, F)) === !0 && y(ce, N ? N.concat(Z) : [Z], U + 1);
      }), k.pop();
    }
  }
  if (!u.isObject(e))
    throw new TypeError("data must be an object");
  return y(e), t;
}
function fn(e) {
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
function Zt(e, t) {
  this._pairs = [], e && _t(e, this, t);
}
const Jn = Zt.prototype;
Jn.append = function(t, n) {
  this._pairs.push([t, n]);
};
Jn.toString = function(t) {
  const n = t ? (r) => t.call(this, r, fn) : fn;
  return this._pairs.map(function(a) {
    return n(a[0]) + "=" + n(a[1]);
  }, "").join("&");
};
function Va(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Qn(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = u.isFunction(n) ? {
    serialize: n
  } : n, a = u.getSafeProp(r, "encode") || Va, o = u.getSafeProp(r, "serialize");
  let i;
  if (o ? i = o(t, r) : i = u.isURLSearchParams(t) ? t.toString() : new Zt(t, r).toString(a), i) {
    const s = e.indexOf("#");
    s !== -1 && (e = e.slice(0, s)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
const nt = Symbol("internals");
function Kn(e) {
  return e ? e.length : 0;
}
function mn(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function rt(e, t) {
  const n = e.handlers, r = Kn(n);
  n !== t.handlersRef ? (t.handlersRef = n, t.handlerEntries.clear()) : r !== t.handlersLength && (r ? t.handlerEntries.forEach(function(o, i) {
    n[o.index] !== o.handler && t.handlerEntries.delete(i);
  }) : t.handlerEntries.clear()), t.handlersLength = r;
}
class hn {
  constructor() {
    this.handlers = [], this[nt] = {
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
    const a = {
      fulfilled: t,
      rejected: n,
      synchronous: r ? r.synchronous : !1,
      runWhen: r ? r.runWhen : null
    }, o = this[nt];
    this.handlers == null && (this.handlers = []), rt(this, o);
    const i = o.nextId++;
    return this.handlers.push(a), o.handlerEntries.set(i, {
      handler: a,
      index: this.handlers.length - 1
    }), o.handlersLength = this.handlers.length, i;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(t) {
    const n = this[nt];
    rt(this, n);
    const r = n.handlerEntries.get(t);
    if (r) {
      if (n.handlerEntries.delete(t), this.handlers[r.index] !== r.handler)
        return;
      this.handlers[r.index] = null, n.iterationDepth || (mn(this.handlers), n.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], rt(this, this[nt]));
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
    const n = this[nt];
    rt(this, n), n.iterationDepth++;
    try {
      u.forEach(this.handlers, function(a) {
        a !== null && t(a);
      });
    } finally {
      --n.iterationDepth || (rt(this, n), mn(this.handlers), n.handlersLength = Kn(this.handlers));
    }
  }
}
const en = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, Ga = typeof URLSearchParams < "u" ? URLSearchParams : Zt, Ya = typeof FormData < "u" ? FormData : null, Ja = typeof Blob < "u" ? Blob : null, Qa = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Ga,
    FormData: Ya,
    Blob: Ja
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, tn = typeof window < "u" && typeof document < "u", zt = typeof navigator == "object" && navigator || void 0, Ka = tn && (!zt || ["ReactNative", "NativeScript", "NS"].indexOf(zt.product) < 0), Xa = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Za = tn && window.location.href || "http://localhost", eo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: tn,
  hasStandardBrowserEnv: Ka,
  hasStandardBrowserWebWorkerEnv: Xa,
  navigator: zt,
  origin: Za
}, Symbol.toStringTag, { value: "Module" })), Se = {
  ...eo,
  ...Qa
};
function to(e, t) {
  return _t(e, new Se.classes.URLSearchParams(), {
    visitor: function(n, r, a, o) {
      return Se.isNode && u.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : o.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const wn = Gn;
function Xn(e) {
  if (e > wn)
    throw new L(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + wn,
      L.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function no(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    Xn(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function ro(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const a = n.length;
  let o;
  for (r = 0; r < a; r++)
    o = n[r], t[o] = e[o];
  return t;
}
function Zn(e) {
  function t(n, r, a, o) {
    Xn(o);
    let i = n[o++];
    if (i === "__proto__") return !0;
    const s = Number.isFinite(+i), c = o >= n.length;
    return i = !i && u.isArray(a) ? a.length : i, c ? (u.hasOwnProp(a, i) ? a[i] = u.isArray(a[i]) ? a[i].concat(r) : [a[i], r] : a[i] = r, !s) : ((!u.hasOwnProp(a, i) || !u.isObject(a[i])) && (a[i] = []), t(n, r, a[i], o) && u.isArray(a[i]) && (a[i] = ro(a[i])), !s);
  }
  if (u.isFormData(e) && u.isFunction(e.entries)) {
    const n = {};
    return u.forEachEntry(e, (r, a) => {
      t(no(r), a, n, 0);
    }), n;
  }
  return null;
}
const er = Object.freeze([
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
]), We = (e, t) => e != null && u.hasOwnProp(e, t) ? e[t] : void 0;
function ao(e, t, n) {
  if (u.isString(e))
    try {
      return (t || JSON.parse)(e), u.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const lt = {
  transitional: en,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", a = r.indexOf("application/json") > -1, o = u.isObject(t);
      if (o && u.isHTMLForm(t) && (t = new FormData(t)), u.isFormData(t))
        return a ? JSON.stringify(Zn(t)) : t;
      if (u.isArrayBuffer(t) || u.isBuffer(t) || u.isStream(t) || u.isFile(t) || u.isBlob(t) || u.isReadableStream(t))
        return t;
      if (u.isArrayBufferView(t))
        return t.buffer;
      if (u.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let s;
      if (o) {
        const c = We(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return to(t, c).toString();
        if ((s = u.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const m = We(this, "env"), f = m && m.FormData;
          return _t(
            s ? { "files[]": t } : t,
            f && new f(),
            c
          );
        }
      }
      return o || a ? (n.setContentType("application/json", !1), ao(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = We(this, "transitional") || lt.transitional, r = n && n.forcedJSONParsing, a = We(this, "responseType"), o = a === "json";
      if (u.isResponse(t) || u.isReadableStream(t))
        return t;
      if (t && u.isString(t) && (r && !a || o)) {
        const s = !(n && n.silentJSONParsing) && o;
        try {
          return JSON.parse(t, We(this, "parseReviver"));
        } catch (c) {
          if (s)
            throw c.name === "SyntaxError" ? L.from(c, L.ERR_BAD_RESPONSE, this, null, We(this, "response")) : c;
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
    FormData: Se.classes.FormData,
    Blob: Se.classes.Blob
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
u.forEach(er, (e) => {
  lt.headers[e] = {};
});
function Ct(e, t) {
  const n = this || lt, r = t || n, a = Ce.from(r.headers);
  let o = r.data;
  return u.forEach(e, function(s) {
    o = s.call(n, o, a.normalize(), t ? t.status : void 0);
  }), a.normalize(), o;
}
function tr(e) {
  return !!(e && e.__CANCEL__);
}
let dt = class extends L {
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
    super(t ?? "canceled", L.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function nr(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new L(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? L.ERR_BAD_REQUEST : L.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
const oo = /[\t\n\r]/g;
function rr(e) {
  if (typeof e != "string")
    return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t).replace(oo, "");
}
function Pt(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1] || "";
}
function io(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let a = 0, o = 0, i;
  return t = t !== void 0 ? t : 1e3, function(c) {
    const m = Date.now(), f = r[o];
    i || (i = m), n[a] = c, r[a] = m;
    let k = o, O = 0;
    for (; k !== a; )
      O += n[k++], k = k % e;
    if (a = (a + 1) % e, a === o && (o = (o + 1) % e), m - i < t)
      return;
    const S = f && m - f;
    return S ? Math.round(O * 1e3 / S) : void 0;
  };
}
function so(e, t) {
  let n = 0, r = 1e3 / t, a, o;
  const i = (f, k = Date.now()) => {
    n = k, a = null, o && (clearTimeout(o), o = null), e(...f);
  };
  return [(...f) => {
    const k = Date.now(), O = k - n;
    O >= r ? i(f, k) : (a = f, o || (o = setTimeout(() => {
      o = null, i(a);
    }, r - O)));
  }, () => a && i(a), (...f) => i(f)];
}
const yt = (e, t, n = 3) => {
  let r = 0;
  const a = io(50, 250);
  return so((o) => {
    if (!o || !u.isNumber(o.loaded))
      return;
    const i = o.loaded, s = o.lengthComputable ? o.total : void 0, c = Math.max(0, s != null ? Math.min(i, s) : i), m = Math.max(0, c - r), f = a(m);
    r = Math.max(r, c);
    const k = {
      loaded: c,
      total: s,
      progress: s ? c / s : void 0,
      bytes: m,
      rate: f || void 0,
      estimated: f && s ? (s - c) / f : void 0,
      event: o,
      lengthComputable: s != null,
      [t ? "download" : "upload"]: !0
    };
    e(k);
  }, n);
}, gn = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, yn = (e, t = u.asap) => (...n) => t(() => e(...n)), lo = Se.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, Se.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(Se.origin),
  Se.navigator && /(msie|trident)/i.test(Se.navigator.userAgent)
) : () => !0, uo = Se.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, a, o, i) {
      if (typeof document > "u") return;
      const s = [`${e}=${encodeURIComponent(t)}`];
      u.isNumber(n) && s.push(`expires=${new Date(n).toUTCString()}`), u.isString(r) && s.push(`path=${r}`), u.isString(a) && s.push(`domain=${a}`), o === !0 && s.push("secure"), u.isString(i) && s.push(`SameSite=${i}`), document.cookie = s.join("; ");
    },
    read(e) {
      if (typeof document > "u") return null;
      const t = document.cookie.split(";");
      for (let n = 0; n < t.length; n++) {
        const r = t[n].replace(/^\s+/, ""), a = r.indexOf("=");
        if (a !== -1 && r.slice(0, a) === e)
          try {
            return decodeURIComponent(r.slice(a + 1));
          } catch {
            return r.slice(a + 1);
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
function co(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function po(e, t) {
  if (!t)
    return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; )
    n--;
  return e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const fo = /^https?:(?!\/\/)/i;
function mo(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${gt}`);
}
function ho(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${gt}@`), n = t.indexOf("#"), a = (n === -1 ? t : t.slice(0, n)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${gt}`
  );
  return n === -1 ? a : `${a}#${mo(t.slice(n + 1))}`;
}
function bn(e, t) {
  if (typeof e == "string") {
    const n = rr(e);
    if (fo.test(n))
      throw new L(
        `Invalid URL ${JSON.stringify(ho(n))}: missing "//" after protocol`,
        L.ERR_INVALID_URL,
        t
      );
  }
}
function ar(e, t, n, r) {
  bn(t, r);
  let a = !co(t);
  return e && (a || n === !1) ? (bn(e, r), po(e, t)) : t;
}
const vn = (e) => e instanceof Ce ? { ...e } : e, wo = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter(
    (t) => Object.getOwnPropertyDescriptor(e, t).enumerable
  )
) : Object.keys(e);
function ze(e, t) {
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
  function r(f, k, O, S) {
    return u.isPlainObject(f) && u.isPlainObject(k) ? u.merge.call({ caseless: S }, f, k) : u.isPlainObject(k) ? u.merge({}, k) : u.isArray(k) ? k.slice() : k;
  }
  function a(f, k, O, S) {
    if (u.isUndefined(k)) {
      if (!u.isUndefined(f))
        return r(void 0, f, O, S);
    } else return r(f, k, O, S);
  }
  function o(f, k) {
    if (!u.isUndefined(k))
      return r(void 0, k);
  }
  function i(f, k) {
    if (u.isUndefined(k)) {
      if (!u.isUndefined(f))
        return r(void 0, f);
    } else return r(void 0, k);
  }
  function s(f) {
    const k = u.hasOwnProp(t, "transitional") ? t.transitional : void 0;
    if (!u.isUndefined(k))
      if (u.isPlainObject(k)) {
        if (u.hasOwnProp(k, f))
          return k[f];
      } else
        return;
    const O = u.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (u.isPlainObject(O) && u.hasOwnProp(O, f))
      return O[f];
  }
  function c(f, k, O) {
    if (u.hasOwnProp(t, O))
      return r(f, k);
    if (u.hasOwnProp(e, O))
      return r(void 0, f);
  }
  const m = {
    url: o,
    method: o,
    data: o,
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
    validateStatus: c,
    headers: (f, k, O) => a(vn(f), vn(k), O, !0)
  };
  return u.forEach(wo({ ...e, ...t }), function(k) {
    if (k === "__proto__" || k === "constructor" || k === "prototype") return;
    const O = u.hasOwnProp(m, k) ? m[k] : a, S = u.hasOwnProp(e, k) ? e[k] : void 0, C = u.hasOwnProp(t, k) ? t[k] : void 0, g = O(S, C, k);
    u.isUndefined(g) && O !== c || (n[k] = g);
  }), u.hasOwnProp(t, "validateStatus") && u.isUndefined(t.validateStatus) && s("validateStatusUndefinedResolves") === !1 && (u.hasOwnProp(e, "validateStatus") ? n.validateStatus = r(void 0, e.validateStatus) : delete n.validateStatus), n;
}
const go = ["content-type", "content-length"];
function yo(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, a]) => {
    go.includes(r.toLowerCase()) && e.set(r, a);
  });
}
const bo = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
);
function or(e) {
  const t = ze({}, e), n = (O) => u.hasOwnProp(t, O) ? t[O] : void 0, r = n("data");
  let a = n("withXSRFToken");
  const o = n("xsrfHeaderName"), i = n("xsrfCookieName");
  let s = n("headers");
  const c = n("auth"), m = n("baseURL"), f = n("allowAbsoluteUrls"), k = n("url");
  if (t.headers = s = Ce.from(s), t.url = Qn(
    ar(m, k, f, t),
    n("params"),
    n("paramsSerializer")
  ), c) {
    const O = u.getSafeProp(c, "username") || "", S = u.getSafeProp(c, "password") || "";
    try {
      s.set(
        "Authorization",
        "Basic " + btoa(O + ":" + (S ? bo(S) : ""))
      );
    } catch (C) {
      throw L.from(C, L.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (u.isFormData(r)) {
    const O = u.getSafeProp(r, "getHeaders");
    Se.hasStandardBrowserEnv || Se.hasStandardBrowserWebWorkerEnv || u.isReactNative(r) ? s.setContentType(void 0) : u.isFunction(O) && yo(s, O.call(r), n("formDataHeaderPolicy"));
  }
  if (Se.hasStandardBrowserEnv && (u.isFunction(a) && (a = a(t)), a === !0 || a == null && lo(t.url))) {
    const S = o && i && uo.read(i);
    S && s.set(o, S);
  }
  return t;
}
const vo = typeof XMLHttpRequest < "u", ko = vo && function(e) {
  return new Promise(function(n, r) {
    const a = or(e);
    let o = a.data;
    const i = Ce.from(a.headers).normalize();
    let { responseType: s, onUploadProgress: c, onDownloadProgress: m } = a, f, k, O, S, C, g;
    function F() {
      S && S(), C && C(), a.cancelToken && a.cancelToken.unsubscribe(f), a.signal && a.signal.removeEventListener("abort", f);
    }
    let y = new XMLHttpRequest();
    y.open(a.method.toUpperCase(), a.url, !0), y.timeout = a.timeout;
    function P(U) {
      if (!y)
        return;
      if (y.status === 0 && (Pt(rr(a.url)) || Pt(Se.origin)) !== "file" && !(y.responseURL && y.responseURL.startsWith("file:"))) {
        r(new L("Request aborted", L.ECONNABORTED, e, y)), F(), y = null;
        return;
      }
      try {
        U ? g && g(U) : C && C();
      } catch (I) {
        setTimeout(() => {
          throw I;
        });
      }
      if (!y)
        return;
      const X = Ce.from(
        "getAllResponseHeaders" in y && y.getAllResponseHeaders()
      ), Z = {
        data: !s || s === "text" || s === "json" ? y.responseText : y.response,
        status: y.status,
        statusText: y.statusText,
        headers: X,
        config: e,
        request: y
      };
      nr(
        function(H) {
          n(H), F();
        },
        function(H) {
          r(H), F();
        },
        Z
      ), y = null;
    }
    "onloadend" in y ? y.onloadend = P : y.onreadystatechange = function() {
      !y || y.readyState !== 4 || y.status === 0 && !(y.responseURL && y.responseURL.startsWith("file:")) || setTimeout(P);
    }, y.onabort = function() {
      y && (r(new L("Request aborted", L.ECONNABORTED, e, y)), F(), y = null);
    }, y.onerror = function(X) {
      const ce = X && X.message ? X.message : "Network Error", Z = new L(ce, L.ERR_NETWORK, e, y);
      Z.event = X || null, r(Z), F(), y = null;
    }, y.ontimeout = function() {
      let X = a.timeout ? "timeout of " + a.timeout + "ms exceeded" : "timeout exceeded";
      const ce = a.transitional || en;
      a.timeoutErrorMessage && (X = a.timeoutErrorMessage), r(
        new L(
          X,
          ce.clarifyTimeoutError ? L.ETIMEDOUT : L.ECONNABORTED,
          e,
          y
        )
      ), F(), y = null;
    }, o === void 0 && i.setContentType(null), "setRequestHeader" in y && u.forEach(Wn(i), function(X, ce) {
      y.setRequestHeader(ce, X);
    }), u.isUndefined(a.withCredentials) || (y.withCredentials = !!a.withCredentials), s && s !== "json" && (y.responseType = a.responseType), m && ([O, C, g] = yt(
      m,
      !0
    ), y.addEventListener("progress", O)), c && y.upload && ([k, S] = yt(c), y.upload.addEventListener("progress", k), y.upload.addEventListener("loadend", S)), (a.cancelToken || a.signal) && (f = (U) => {
      y && (r(!U || U.type ? new dt(null, e, y) : U), y.abort(), F(), y = null);
    }, a.cancelToken && a.cancelToken.subscribe(f), a.signal && (a.signal.aborted ? f() : a.signal.addEventListener("abort", f)));
    const N = Pt(a.url);
    if (N && !Se.protocols.includes(N)) {
      r(
        new L(
          "Unsupported protocol " + N + ":",
          L.ERR_BAD_REQUEST,
          e
        )
      ), F();
      return;
    }
    y.send(o || null);
  });
}, _o = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const a = function(c) {
    if (!r) {
      r = !0, i();
      const m = c instanceof Error ? c : this.reason;
      n.abort(
        m instanceof L ? m : new dt(m instanceof Error ? m.message : m)
      );
    }
  };
  let o = t && setTimeout(() => {
    o = null, a(new L(`timeout of ${t}ms exceeded`, L.ETIMEDOUT));
  }, t);
  const i = () => {
    e && (o && clearTimeout(o), o = null, e.forEach((c) => {
      c.unsubscribe ? c.unsubscribe(a) : c.removeEventListener("abort", a);
    }), e = null);
  };
  e.forEach((c) => {
    if (!r) {
      if (c.aborted) {
        a.call(c);
        return;
      }
      c.addEventListener("abort", a, { once: !0 });
    }
  });
  const { signal: s } = n;
  return s.unsubscribe = () => u.asap(i), s;
}, Eo = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, a;
  for (; r < n; )
    a = r + t, yield e.slice(r, a), r = a;
}, So = async function* (e, t) {
  for await (const n of Do(e))
    yield* Eo(n, t);
}, Do = async function* (e) {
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
}, kn = (e, t, n, r) => {
  const a = So(e, t);
  let o = 0, i, s = (c) => {
    i || (i = !0, r && r(c));
  };
  return new ReadableStream(
    {
      async pull(c) {
        try {
          const { done: m, value: f } = await a.next();
          if (m) {
            s(), c.close();
            return;
          }
          let k = f.byteLength;
          if (n) {
            let O = o += k;
            n(O);
          }
          c.enqueue(new Uint8Array(f));
        } catch (m) {
          throw s(m), m;
        }
      },
      cancel(c) {
        return s(c), a.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, _n = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, ir = (e, t, n) => t + 2 < n && _n(e.charCodeAt(t + 1)) && _n(e.charCodeAt(t + 2)), En = (e) => e <= 57 ? e - 48 : (e & 223) - 55, Oo = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, xo = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, Ro = (e) => {
  const t = Math.floor(e / 4), n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, Co = (e) => {
  const t = e.length;
  let n = 0;
  return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, Po = (e) => {
  const t = e.length;
  let n = 0, r = 0, a = !1;
  for (let o = 0; o < t; o++) {
    let i = e.charCodeAt(o);
    if (i === 37 && ir(e, o, t) && (i = En(e.charCodeAt(o + 1)) * 16 + En(e.charCodeAt(o + 2)), o += 2), !xo(i)) {
      if (i === 61) {
        r++;
        continue;
      }
      if (!Oo(i) || r > 0) {
        a = !0;
        continue;
      }
      n++;
    }
  }
  return a || r > 2 || r > 0 && (n + r) % 4 !== 0 || n % 4 === 1 ? Co(e) : Ro(n);
}, To = (e, t) => {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const n = e.indexOf(",");
  if (n < 0) return 0;
  const r = e.slice(5, n), a = e.slice(n + 1);
  if (/;base64/i.test(r))
    return t(a);
  let i = 0;
  for (let s = 0, c = a.length; s < c; s++) {
    const m = a.charCodeAt(s);
    if (m === 37 && ir(a, s, c))
      i += 1, s += 2;
    else if (m < 128)
      i += 1;
    else if (m < 2048)
      i += 2;
    else if (m >= 55296 && m <= 56319 && s + 1 < c) {
      const f = a.charCodeAt(s + 1);
      f >= 56320 && f <= 57343 ? (i += 4, s++) : i += 3;
    } else
      i += 3;
  }
  return i;
};
function $o(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return To(
    t === -1 ? e : e.slice(0, t),
    Po
  );
}
const nn = "1.20.0", Sn = 64 * 1024, Ao = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: ct } = u, Lo = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), Dn = (e) => {
  if (!u.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, On = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, No = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, jo = (e) => {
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
  const { fetch: a, Request: o, Response: i } = e, s = a ? ct(a) : typeof fetch == "function", c = ct(o), m = ct(i);
  if (!s)
    return !1;
  const f = s && ct(n), k = s && (typeof r == "function" ? /* @__PURE__ */ ((y) => (P) => y.encode(P))(new r()) : async (y) => new Uint8Array(await new o(y).arrayBuffer())), O = c && f && On(() => {
    let y = !1;
    const P = new o(Se.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return y = !0, "half";
      }
    }), N = P.headers.has("Content-Type");
    return P.body != null && P.body.cancel(), y && !N;
  }), S = m && f && On(() => u.isReadableStream(new i("").body)), C = {
    stream: S && ((y) => y.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((y) => {
    !C[y] && (C[y] = (P, N) => {
      let U = P && P[y];
      if (U)
        return U.call(P);
      throw new L(
        `Response type '${y}' is not supported`,
        L.ERR_NOT_SUPPORT,
        N
      );
    });
  });
  const g = async (y) => {
    if (y == null)
      return 0;
    if (u.isBlob(y))
      return y.size;
    if (u.isSpecCompliantForm(y))
      return (await new o(Se.origin, {
        method: "POST",
        body: y
      }).arrayBuffer()).byteLength;
    if (u.isArrayBufferView(y) || u.isArrayBuffer(y))
      return y.byteLength;
    if (u.isURLSearchParams(y) && (y = y + ""), u.isString(y))
      return (await k(y)).byteLength;
  }, F = async (y, P) => {
    const N = u.toFiniteNumber(y.getContentLength());
    return N ?? g(P);
  };
  return async (y) => {
    let {
      url: P,
      method: N,
      data: U,
      signal: X,
      cancelToken: ce,
      timeout: Z,
      onDownloadProgress: I,
      onUploadProgress: H,
      responseType: G,
      headers: pe,
      withCredentials: oe = "same-origin",
      fetchOptions: ee,
      maxContentLength: $,
      maxBodyLength: _,
      maxRedirects: M
    } = or(y);
    const fe = u.isNumber($) && $ > -1, K = u.isNumber(_) && _ > -1, ge = (W) => u.hasOwnProp(y, W) ? y[W] : void 0;
    let te = a || fetch;
    G = G ? (G + "").toLowerCase() : "text";
    let ie = _o(
      [X, ce && ce.toAbortSignal()],
      Z
    ), Y = null;
    const ae = ie && ie.unsubscribe && (() => {
      ie.unsubscribe();
    });
    let be, Ee = null;
    const De = () => new L(
      "Request body larger than maxBodyLength limit",
      L.ERR_BAD_REQUEST,
      y,
      Y
    );
    try {
      let W;
      const he = ge("auth");
      if (he) {
        const R = u.getSafeProp(he, "username") || "", V = u.getSafeProp(he, "password") || "";
        W = {
          username: R,
          password: V
        };
      }
      if (No(P)) {
        const R = new URL(P, Se.origin);
        if (!W && (R.username || R.password)) {
          const V = Dn(R.username), ne = Dn(R.password);
          W = {
            username: V,
            password: ne
          };
        }
        (R.username || R.password) && (R.username = "", R.password = "", P = R.href);
      }
      if (W && (pe.delete("authorization"), pe.set(
        "Authorization",
        "Basic " + btoa(Lo((W.username || "") + ":" + (W.password || "")))
      )), fe && typeof P == "string" && P.startsWith("data:") && $o(P) > $)
        throw new L(
          "maxContentLength size of " + $ + " exceeded",
          L.ERR_BAD_RESPONSE,
          y,
          Y
        );
      if (K && N !== "get" && N !== "head") {
        const R = await g(U);
        if (typeof R == "number" && isFinite(R) && (be = R, R > _))
          throw De();
      }
      const v = K && (u.isReadableStream(U) || u.isStream(U)), p = (R, V, ne) => kn(
        R,
        Sn,
        (ue) => {
          if (K && ue > _)
            throw Ee = De();
          V && V(ue);
        },
        ne
      );
      if (O && N !== "get" && N !== "head" && (H || v)) {
        if (be = be ?? await F(pe, U), be !== 0 || v) {
          let R = new o(P, {
            method: "POST",
            body: U,
            duplex: "half"
          }), V;
          if (u.isFormData(U) && (V = R.headers.get("content-type")) && pe.setContentType(V), R.body) {
            const [ne, ue] = H && gn(
              be,
              yt(yn(H))
            ) || [];
            U = p(R.body, ne, ue);
          }
        }
      } else if (v && !c && f && N !== "get" && N !== "head")
        U = p(U);
      else if (v && c && !O && N !== "get" && N !== "head")
        throw new L(
          "Stream request bodies are not supported by the current fetch implementation",
          L.ERR_NOT_SUPPORT,
          y,
          Y
        );
      u.isString(oe) || (oe = oe ? "include" : "omit");
      const T = c && "credentials" in o.prototype;
      if (u.isFormData(U)) {
        const R = pe.getContentType();
        R && /^multipart\/form-data/i.test(R) && !/boundary=/i.test(R) && pe.delete("content-type");
      }
      pe.set("User-Agent", "axios/" + nn, !1);
      const d = ee == null ? ee : Object.assign(/* @__PURE__ */ Object.create(null), ee);
      d && (delete d.body, delete d.headers, delete d.method, delete d.signal, delete d.duplex, delete d.credentials);
      const D = Object.assign(/* @__PURE__ */ Object.create(null), d, {
        signal: ie,
        method: N.toUpperCase(),
        headers: Wn(pe.normalize()),
        body: U,
        duplex: "half",
        credentials: T ? oe : void 0
      });
      c && (u.forEach(Ao, (R, V) => {
        D[V] === void 0 && (D[V] = R);
      }), D.signal === void 0 && (D.signal = null), D.body === void 0 && (D.body = null)), M === 0 && (D.redirect = "manual", d && (d.redirect = "manual")), Y = c && new o(P, D);
      let h = await (c ? te(Y, d) : te(P, D));
      const A = Ce.from(h.headers);
      if (fe) {
        const R = u.toFiniteNumber(A.getContentLength());
        if (R != null && R > $)
          throw new L(
            "maxContentLength size of " + $ + " exceeded",
            L.ERR_BAD_RESPONSE,
            y,
            Y
          );
      }
      const B = S && (G === "stream" || G === "response");
      if (S && h.body && (I || fe || B && ae)) {
        const R = {};
        ["status", "statusText", "headers"].forEach((Xe) => {
          R[Xe] = h[Xe];
        });
        const V = u.toFiniteNumber(A.getContentLength()), [ne, ue] = I && gn(
          V,
          yt(yn(I), !0)
        ) || [];
        let se = 0;
        const Te = (Xe) => {
          if (fe && (se = Xe, se > $))
            throw new L(
              "maxContentLength size of " + $ + " exceeded",
              L.ERR_BAD_RESPONSE,
              y,
              Y
            );
          ne && ne(Xe);
        };
        h = new i(
          kn(h.body, Sn, Te, () => {
            ue && ue(), ae && ae();
          }),
          R
        );
      }
      G = G || "text";
      let x = await C[u.findKey(C, G) || "text"](
        h,
        y
      );
      if (fe && !S && !B) {
        let R;
        if (x != null && (typeof x.byteLength == "number" ? R = x.byteLength : typeof x.size == "number" ? R = x.size : typeof x == "string" && (R = typeof r == "function" ? new r().encode(x).byteLength : x.length)), typeof R == "number" && R > $)
          throw new L(
            "maxContentLength size of " + $ + " exceeded",
            L.ERR_BAD_RESPONSE,
            y,
            Y
          );
      }
      return !B && ae && ae(), await new Promise((R, V) => {
        nr(R, V, {
          data: x,
          headers: Ce.from(h.headers),
          status: h.status,
          statusText: h.statusText,
          config: y,
          request: Y
        });
      });
    } catch (W) {
      if (ae && ae(), ie && ie.aborted && ie.reason instanceof L) {
        const he = ie.reason;
        throw he.config = y, Y && (he.request = Y), W !== he && Object.defineProperty(he, "cause", {
          __proto__: null,
          value: W,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), he;
      }
      if (Ee)
        throw Y && !Ee.request && (Ee.request = Y), Ee;
      if (W instanceof L)
        throw Y && !W.request && (W.request = Y), W;
      if (W && W.name === "TypeError" && /Load failed|fetch/i.test(W.message)) {
        const he = new L(
          "Network Error",
          L.ERR_NETWORK,
          y,
          Y,
          W && W.response
        );
        throw Object.defineProperty(he, "cause", {
          __proto__: null,
          value: W.cause || W,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), he;
      }
      throw L.from(W, W && W.code, y, Y, W && W.response);
    }
  };
}, Fo = /* @__PURE__ */ new Map(), sr = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: a } = t, o = [r, a, n];
  let i = o.length, s = i, c, m, f = Fo;
  for (; s--; )
    c = o[s], m = f.get(c), m === void 0 && f.set(c, m = s ? /* @__PURE__ */ new Map() : jo(t)), f = m;
  return m;
};
sr();
const rn = {
  http: za,
  xhr: ko,
  fetch: {
    get: sr
  }
};
u.forEach(rn, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const xn = (e) => `- ${e}`, Mo = (e) => u.isFunction(e) || e === null || e === !1;
function Bo(e, t) {
  e = u.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, a;
  const o = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let s;
    if (a = r, !Mo(r) && (a = rn[(s = String(r)).toLowerCase()], a === void 0))
      throw new L(`Unknown adapter '${s}'`);
    if (a && (u.isFunction(a) || (a = a.get(t))))
      break;
    o[s || "#" + i] = a;
  }
  if (!a) {
    const i = Object.entries(o).map(
      ([c, m]) => `adapter ${c} ` + (m === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let s = n ? i.length > 1 ? `since :
` + i.map(xn).join(`
`) : " " + xn(i[0]) : "as no adapter specified";
    throw new L(
      "There is no suitable adapter to dispatch the request " + s,
      L.ERR_NOT_SUPPORT
    );
  }
  return a;
}
const lr = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Bo,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: rn
};
function Tt(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new dt(null, e);
}
function $t(e) {
  const t = u.toSafeFlatObject(e);
  return Tt(t), t.headers = Ce.from(u.getSafeProp(t, "headers")), t.data = Ct.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", !1), lr.getAdapter(t.adapter || lt.adapter, t)(t).then(
    function(a) {
      Tt(t), t.response = a;
      try {
        a.data = Ct.call(t, t.transformResponse, a);
      } finally {
        delete t.response;
      }
      return a.headers = Ce.from(a.headers), a;
    },
    function(a) {
      if (!tr(a) && (Tt(t), a && a.response)) {
        t.response = a.response;
        try {
          a.response.data = Ct.call(
            t,
            t.transformResponse,
            a.response
          );
        } finally {
          delete t.response;
        }
        a.response.headers = Ce.from(a.response.headers);
      }
      return Promise.reject(a);
    }
  );
}
const Et = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Et[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Rn = {};
Et.transitional = function(t, n, r) {
  function a(o, i) {
    return "[Axios v" + nn + "] Transitional option '" + o + "'" + i + (r ? ". " + r : "");
  }
  return (o, i, s) => {
    if (t === !1)
      throw new L(
        a(i, " has been removed" + (n ? " in " + n : "")),
        L.ERR_DEPRECATED
      );
    return n && !Rn[i] && (Rn[i] = !0, console.warn(
      a(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(o, i, s) : !0;
  };
};
Et.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function Uo(e, t, n) {
  if (typeof e != "object" || e === null)
    throw new L("options must be an object", L.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let a = r.length;
  for (; a-- > 0; ) {
    const o = r[a], i = Object.prototype.hasOwnProperty.call(t, o) ? t[o] : void 0;
    if (i) {
      const s = e[o], c = s === void 0 || i(s, o, e);
      if (c !== !0)
        throw new L(
          "option " + o + " must be " + c,
          L.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new L("Unknown option " + o, L.ERR_BAD_OPTION);
  }
}
const ht = {
  assertOptions: Uo,
  validators: Et
}, Re = ht.validators;
let Ue = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new hn(),
      response: new hn()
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
          let a = {};
          Error.captureStackTrace ? Error.captureStackTrace(a) : a = new Error();
          const o = a.stack;
          let i = "";
          if (typeof o == "string") {
            const s = o.indexOf(`
`);
            i = s === -1 ? "" : o.slice(s + 1);
          }
          if (!r.stack)
            r.stack = i;
          else if (i) {
            const s = i.indexOf(`
`), c = s === -1 ? -1 : i.indexOf(`
`, s + 1), m = c === -1 ? "" : i.slice(c + 1);
            String(r.stack).endsWith(m) || (r.stack += `
` + i);
          }
        } catch {
        }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = ze(this.defaults, n);
    const { transitional: r, paramsSerializer: a, headers: o } = n;
    r !== void 0 && ht.assertOptions(
      r,
      {
        silentJSONParsing: Re.transitional(Re.boolean),
        forcedJSONParsing: Re.transitional(Re.boolean),
        clarifyTimeoutError: Re.transitional(Re.boolean),
        legacyInterceptorReqResOrdering: Re.transitional(Re.boolean),
        advertiseZstdAcceptEncoding: Re.transitional(Re.boolean),
        validateStatusUndefinedResolves: Re.transitional(Re.boolean)
      },
      !1
    ), a != null && (u.isFunction(a) ? n.paramsSerializer = {
      serialize: a
    } : ht.assertOptions(
      a,
      {
        encode: Re.function,
        serialize: Re.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), ht.assertOptions(
      n,
      {
        baseUrl: Re.spelling("baseURL"),
        withXsrfToken: Re.spelling("withXSRFToken")
      },
      !0
    ), n.method = (u.getSafeProp(n, "method") || u.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let i = o && u.merge(o.common, o[n.method]);
    o && u.forEach(er.concat("common"), (C) => {
      delete o[C];
    }), n.headers = Ce.concat(i, o);
    const s = [];
    let c = !0;
    this.interceptors.request.forEach(function(g) {
      if (typeof g.runWhen == "function" && g.runWhen(n) === !1)
        return;
      c = c && g.synchronous;
      const F = n.transitional || en;
      F && F.legacyInterceptorReqResOrdering ? s.unshift(g.fulfilled, g.rejected) : s.push(g.fulfilled, g.rejected);
    });
    const m = [];
    this.interceptors.response.forEach(function(g) {
      m.push(g.fulfilled, g.rejected);
    });
    let f, k = 0, O;
    if (!c) {
      const C = [$t.bind(this), void 0];
      for (C.unshift(...s), C.push(...m), O = C.length, f = Promise.resolve(n); k < O; )
        f = f.then(C[k++], C[k++]);
      return f;
    }
    O = s.length;
    let S = n;
    for (; k < O; ) {
      const C = s[k++], g = s[k++];
      try {
        S = C ? C(S) : S;
      } catch (F) {
        if (!g) {
          f = Promise.reject(F);
          break;
        }
        try {
          const y = g.call(this, F);
          u.isThenable(y) && (f = Promise.resolve(y).then(
            () => $t.call(this, S)
          ));
        } catch (y) {
          f = Promise.reject(y);
        }
        break;
      }
    }
    if (!f)
      try {
        f = $t.call(this, S);
      } catch (C) {
        f = Promise.reject(C);
      }
    for (k = 0, O = m.length; k < O; )
      f = f.then(m[k++], m[k++]);
    return f;
  }
  getUri(t) {
    t = ze(this.defaults, t);
    const n = ar(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return Qn(n, t.params, t.paramsSerializer);
  }
};
u.forEach(["delete", "get", "head", "options"], function(t) {
  Ue.prototype[t] = function(n, r) {
    return this.request(
      ze(r || {}, {
        method: t,
        url: n,
        data: r && u.hasOwnProp(r, "data") ? r.data : void 0
      })
    );
  };
});
u.forEach(["post", "put", "patch", "query"], function(t) {
  function n(r) {
    return function(o, i, s) {
      return this.request(
        ze(s || {}, {
          method: t,
          headers: r ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: o,
          data: i
        })
      );
    };
  }
  Ue.prototype[t] = n(), t !== "query" && (Ue.prototype[t + "Form"] = n(!0));
});
let qo = class dr {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(o) {
      n = o;
    });
    const r = this;
    this.promise.then((a) => {
      if (!r._listeners) return;
      let o = r._listeners.length;
      for (; o-- > 0; )
        r._listeners[o](a);
      r._listeners = null;
    }), this.promise.then = (a) => {
      let o;
      const i = new Promise((s) => {
        r.subscribe(s), o = s;
      }).then(a);
      return i.cancel = function() {
        r.unsubscribe(o);
      }, i;
    }, t(function(o, i, s) {
      r.reason || (r.reason = new dt(o, i, s), n(r.reason));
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
      token: new dr(function(a) {
        t = a;
      }),
      cancel: t
    };
  }
};
function Io(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function zo(e) {
  return u.isObject(e) && e.isAxiosError === !0;
}
const wt = {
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
Object.entries(wt).forEach(([e, t]) => {
  wt[t] === void 0 && (wt[t] = e);
});
function ur(e) {
  const t = new Ue(e), n = Ln(Ue.prototype.request, t);
  return u.extend(n, Ue.prototype, t, { allOwnKeys: !0 }), u.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(a) {
    return ur(ze(e, a));
  }, n;
}
const _e = ur(lt);
_e.Axios = Ue;
_e.CanceledError = dt;
_e.CancelToken = qo;
_e.isCancel = tr;
_e.VERSION = nn;
_e.toFormData = _t;
_e.AxiosError = L;
_e.Cancel = _e.CanceledError;
_e.all = function(t) {
  return Promise.all(t);
};
_e.spread = Io;
_e.isAxiosError = zo;
_e.mergeConfig = ze;
_e.AxiosHeaders = Ce;
_e.formToJSON = (e) => Zn(u.isHTMLForm(e) ? new FormData(e) : e);
_e.getAdapter = lr.getAdapter;
_e.HttpStatusCode = wt;
_e.default = _e;
const {
  Axios: Od,
  AxiosError: xd,
  CanceledError: Rd,
  isCancel: Cd,
  CancelToken: Pd,
  VERSION: Td,
  all: $d,
  Cancel: Ad,
  isAxiosError: Ld,
  spread: Nd,
  toFormData: jd,
  AxiosHeaders: Fd,
  HttpStatusCode: Md,
  formToJSON: Bd,
  getAdapter: Ud,
  mergeConfig: qd,
  create: Id
} = _e, St = _e.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function Cn() {
  const e = "csrftoken=", n = decodeURIComponent(document.cookie).split(";");
  for (let r of n)
    if (r = r.trim(), r.indexOf(e) === 0)
      return r.substring(e.length);
  return "";
}
St.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
St.interceptors.response.use(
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
function Pn(e, t = {}) {
  const n = Bt(e), r = Q(null), a = Q(null), o = Q(!0), i = St.get(n, {
    headers: t
  }).then((s) => (a.value = s.data, o.value = !1, { loading: o, backendError: r, responseData: a })).catch((s) => (r.value = s, o.value = !1, { loading: o, backendError: r, responseData: a }));
  return {
    loading: o,
    backendError: r,
    responseData: a,
    then: (s, c) => i.then(s, c)
  };
}
function Ht(e, t, n = {}) {
  const r = Bt(e), a = Q(null), o = Q(null), i = Q(!0), s = St.post(r, Bt(t), {
    headers: n
  }).then((c) => (o.value = c.data, i.value = !1, { loading: i, backendError: a, responseData: o })).catch((c) => (a.value = c, i.value = !1, { loading: i, backendError: a, responseData: o }));
  return {
    loading: i,
    backendError: a,
    responseData: o,
    then: (c, m) => s.then(c, m)
  };
}
const Ve = {
  async wspost(e, t, n = {}) {
    const r = {
      Authorization: "Bearer " + window.service_token
    }, { loading: a, backendError: o, responseData: i } = await Ht(
      window.service_url + e,
      t,
      { ...r, ...n }
    );
    if (o.value)
      throw new Error(o.value);
    return { loading: a, responseData: i };
  },
  async wsget(e, t = {}) {
    const n = {
      Authorization: "Bearer " + window.service_token
    }, { loading: r, backendError: a, responseData: o } = await Pn(
      window.service_url + e,
      { ...n, ...t }
    );
    if (a.value)
      throw new Error(a.value);
    return { loading: r, responseData: o };
  },
  async post(e, t, n = {}) {
    const r = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": Cn(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: a, backendError: o, responseData: i } = await Ht(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      t,
      { ...r, ...n }
    );
    if (o.value)
      throw new Error(o.value);
    return { loading: a, responseData: i };
  },
  async get(e, t = {}) {
    const n = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": Cn(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: r, backendError: a, responseData: o } = await Pn(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      { ...n, ...t }
    );
    if (a.value)
      throw new Error(a.value);
    return { loading: r, responseData: o };
  }
}, Ho = {
  async getOperationplanDetails(e) {
    return Ve.get("operationplan/?reference=" + encodeURIComponent(e.reference), {});
  },
  async getOperationplanDetailsBatch(e) {
    const t = e.map((n) => "reference=" + encodeURIComponent(n)).join("&");
    return Ve.get("operationplan/?" + t, {});
  },
  async postToEngine(e) {
    const t = {
      Authorization: "Bearer " + window.service_token
    }, { backendError: n } = await Ht(
      (window.svc_url || window.service_url) + "operationplan/",
      e,
      t
    );
    if (n.value)
      throw new Error(n.value);
  },
  async postOperationplanDetails(e) {
    return Ve.wspost("operationplan/", e);
  },
  async exportToERP(e) {
    return Ve.post("erp/upload/", JSON.stringify(e));
  },
  async getKanbanData(e) {
    const t = new URLSearchParams(e).toString(), n = (location.pathname.startsWith(window.url_prefix) ? location.pathname.substring(window.url_prefix.length) : location.pathname) + "?" + t;
    return Ve.get(n.startsWith("/") ? n.substring(1) : n, {});
  },
  async getCalendarData(e) {
    return Ve.get(e, {});
  }
};
function At(e, t) {
  const n = { key: e, fallback: t };
  return document.dispatchEvent(new CustomEvent("preferences:get", { detail: n })), n.value;
}
function Lt(e) {
  document.dispatchEvent(new CustomEvent("preferences:set", { detail: { patch: e } }));
}
const Wo = 864e5;
function Dt() {
  return typeof window < "u" ? window.moment : void 0;
}
function Ke(e) {
  const t = Dt();
  if (!t) return null;
  const n = t(e);
  return typeof n.locale == "function" ? n.locale("en") : n;
}
function bt(e) {
  return String(e).padStart(2, "0");
}
function Tn(e) {
  const t = Dt();
  return t ? t(e).format("YYYY-MM-DD HH:MM:SS") : `${e.getFullYear()}-${bt(e.getMonth() + 1)}-${bt(e.getDate())} 00:00:00`;
}
function Ge(e) {
  const t = new Date(e);
  return t.setHours(0, 0, 0, 0), t;
}
function je(e, t) {
  return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function Nt(e) {
  return `${e.getFullYear()}-${bt(e.getMonth() + 1)}-${bt(e.getDate())}`;
}
const Vo = {
  calendarmonth: { months: 1 },
  calendarweek: { days: 7 },
  calendarday: { days: 1 }
};
function Go(e, t, n) {
  const r = Vo[e] || { days: 1 }, a = new Date(t), o = a.getFullYear() + n * (r.years || 0), i = a.getMonth() + n * (r.months || 0), s = a.getDate() + n * (r.days || 0);
  if (a.setFullYear(o, i, s), e === "calendarmonth") {
    const c = new Date(o, i + 1, 1);
    if (c.getTime() <= a.getTime())
      return new Date(c - Wo);
  }
  return a;
}
function Yo(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = new Date(t, n, 1), a = 1 - r.getDay(), o = a > 0 ? 7 - a : -a, i = new Date(r);
  o > 0 && i.setDate(-o + 1);
  const s = new Date(i);
  return s.setDate(s.getDate() + 42), { start: i, end: s };
}
function Jo(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate(), a = e.getDay(), o = new Date(t, n, r - a), i = new Date(t, n, r - a + 7);
  return { start: o, end: i };
}
function Qo(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate();
  return { start: new Date(t, n, r), end: new Date(t, n, r + 1) };
}
function Ko(e, t) {
  return e === "calendarmonth" ? Yo(t) : e === "calendarweek" ? Jo(t) : Qo(t);
}
function jt(e, t) {
  const n = new Array(t), r = new Date(e);
  r.setHours(12);
  let a = 0;
  for (; a < t; )
    n[a++] = new Date(r), r.setDate(r.getDate() + 1);
  return n;
}
function Xo(e) {
  const t = new Date(e.getFullYear(), 0, 1).getDay(), n = new Date(e.getFullYear(), 0, (t <= 4 ? 5 : 12) - t), a = new Date(e.getFullYear(), e.getMonth(), e.getDate() + (4 - e.getDay())) - n;
  return 1 + Math.round(a / 6048e5);
}
function Zo(e) {
  const t = e.start, n = t.getDate(), r = (t.getMonth() + (n !== 1 ? 1 : 0)) % 12, a = t.getFullYear() + (n !== 1 && r === 0 ? 1 : 0), o = new Date(a, r, 1), i = Ke(o);
  return i ? i.format("MMMM YYYY") : o.toDateString();
}
function ei(e) {
  const t = new Date(e), n = new Date(t.getFullYear(), 0, 1), r = new Date(t.getFullYear(), t.getMonth(), t.getDate() + (4 - t.getDay()));
  return 1 + Math.round((r - n) / 6048e5);
}
function ti(e) {
  const t = Ke(e.start);
  return `${t ? t.format("MMMM YYYY") : e.start.toDateString()}, Week ${ei(e.start)}`;
}
function ni(e) {
  const t = Ke(e.start);
  return t ? t.format("MMMM DD, YYYY") : e.start.toDateString();
}
function ri(e, t) {
  return e === "calendarmonth" ? Zo(t) : e === "calendarweek" ? ti(t) : ni(t);
}
function ai(e) {
  const t = Ke(e);
  return t ? t.format("ddd") : e.toDateString().slice(0, 3);
}
function oi(e) {
  const t = Ke(e);
  return t ? t.format("D") : String(e.getDate());
}
function ii(e) {
  const t = Ke(e);
  return t ? t.format("ddd D") : e.toDateString();
}
function cr(e) {
  if (!e) return "";
  const t = Dt();
  return t ? t(e).format(window.dateformat || "YYYY-MM-DD") : new Date(e).toLocaleDateString();
}
function si(e) {
  if (!e) return "";
  const t = Dt();
  if (!t) return new Date(e).toLocaleString();
  const n = t(e);
  return n.year() > 1971 ? n.format(window.datetimeformat || "YYYY-MM-DD HH:mm:ss") : "";
}
function Wt(e, t = 6) {
  if (e == null || e === "") return "";
  const n = typeof window < "u" ? window.grid : void 0;
  if (n && typeof n.formatNumber == "function") return n.formatNumber(e, t);
  const r = Number(e);
  return Number.isNaN(r) ? String(e) : String(r);
}
function li(e) {
  if (e.color === void 0 || e.color === "") return [void 0, ""];
  const t = parseInt(e.color);
  if (e.inventory_item || e.leadtime) {
    if (!Number.isNaN(t))
      return t >= 100 && t < 999999 ? ["rgba(0,128,0,0.5)", Math.round(e.computed_color) + "%"] : t === 0 ? ["rgba(255,0,0,0.5)", Math.round(e.computed_color) + "%"] : t === 999999 ? [void 0, ""] : ["rgba(255," + Math.round(t / 100 * 255) + ",0,0.5)", Math.round(e.computed_color) + "%"];
  } else {
    let n = Math.round(parseInt(e.delay) / 8640) / 10;
    if (Number.isNaN(n) && (n = Math.round(parseInt(e.operationplan__delay) / 8640) / 10), parseInt(e.criticality) === 999 || parseInt(e.operationplan__criticality) === 999)
      return [void 0, ""];
    if (n < 0)
      return ["rgba(0,128,0,0.5)", -n + " " + pt("days early")];
    if (n === 0)
      return ["rgba(0,128,0,0.5)", pt("on time")];
    if (n > 0)
      return t > 100 || t < 0 ? ["rgba(255,0,0,0.5)", n + " " + pt("days late")] : ["rgba(255," + Math.round(t / 100 * 255) + ",0,0.5)", n + " " + pt("days late")];
  }
  return [void 0, ""];
}
function pt(e) {
  try {
    if (typeof window < "u" && typeof window.gettext == "function") return window.gettext(e);
  } catch {
  }
  return e;
}
function He(e) {
  return e.startdate || e.operationplan__startdate || null;
}
function vt(e) {
  return e.enddate || e.operationplan__enddate || null;
}
function di(e, t) {
  const n = He(e);
  if (!n) return !1;
  const r = new Date(n);
  return t instanceof Date ? je(r, t) : je(r, t.date);
}
function ui(e, t) {
  let n = vt(e);
  if (!n) return !1;
  n = new Date(n);
  const r = He(e);
  return r && n > new Date(r) && (n = new Date(n - 1)), t instanceof Date ? je(n, t) : je(n, t.date);
}
function ci(e, t, n, r = null) {
  const a = t instanceof Date ? t : t.date, o = He(e), i = vt(e), s = () => {
    if (!i) return null;
    const c = new Date(i);
    return o && c > new Date(o) ? new Date(c - 1) : c;
  };
  switch (n) {
    case "start":
      return o ? je(new Date(o), a) : !1;
    case "end": {
      const c = s();
      return c ? je(c, a) : !1;
    }
    case "start_end": {
      const c = s();
      return (o ? je(new Date(o), a) : !1) || (c ? je(c, a) : !1);
    }
    case "duration": {
      const c = r && r.start ? new Date(r.start) : null, m = o ? new Date(o) : c ? new Date(c) : null;
      if (!m) return !1;
      const f = c && m < c ? new Date(c) : m, k = i ? new Date(i) : new Date(m);
      let O = k;
      k > m && (O = new Date(k.getTime() - 1));
      const S = Ge(f), C = Ge(O), g = Ge(new Date(a));
      return g.getTime() >= S.getTime() && g.getTime() <= C.getTime();
    }
    default:
      return !0;
  }
}
function pi(e, t) {
  const n = He(e) ? new Date(He(e)) : null, r = vt(e) ? new Date(vt(e)) : null, a = t.start, o = t.end;
  return !((r || n) <= a || (n || r) >= o);
}
function fi(e, t) {
  const n = He(e), r = He(t);
  return (n ? new Date(n).getTime() : 0) - (r ? new Date(r).getTime() : 0);
}
const mi = ["value"], hi = ["value"], wi = ["value"], gi = ["value"], yi = { key: 1 }, $e = {
  __name: "CardField",
  props: {
    opplan: { type: Object, required: !0 },
    field: { type: String, required: !0 },
    kind: { type: String, default: "quantity" },
    editable: { type: Boolean, default: !1 },
    changeCard: { type: Function, required: !0 }
  },
  setup(e) {
    const t = e, n = Q(void 0), r = de(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__" + t.field) ? "operationplan__" + t.field : t.field
    ), a = de(() => !!t.opplan.selected), o = de(
      () => !!(t.opplan.__dirty && t.opplan.__dirty[r.value])
    ), i = de(() => t.opplan[r.value]), s = de(() => t.kind !== "remark" ? !0 : !!(i.value || t.editable && a.value)), c = de(() => t.kind === "quantity" ? Wt(i.value !== void 0 ? i.value : 0) : t.kind === "datetime" ? si(i.value) : cr(i.value));
    function m(O) {
      return String(O).padStart(2, "0");
    }
    function f(O) {
      if (!O) return "";
      const S = new Date(O);
      if (Number.isNaN(S.getTime())) return "";
      const C = `${S.getFullYear()}-${m(S.getMonth() + 1)}-${m(S.getDate())}`;
      return t.kind === "date" ? C : `${C}T${m(S.getHours())}:${m(S.getMinutes())}`;
    }
    function k(O) {
      t.changeCard(t.opplan, r.value, n.value, O);
    }
    return (O, S) => s.value ? (w(), b("p", {
      key: 0,
      class: ke({ dirty: o.value })
    }, [
      e.editable && a.value ? (w(), b(me, { key: 0 }, [
        e.kind === "quantity" ? (w(), b("input", {
          key: 0,
          class: "form-control",
          type: "number",
          step: "0",
          min: "0",
          value: i.value,
          onFocus: S[0] || (S[0] = (C) => n.value = i.value),
          onChange: S[1] || (S[1] = (C) => k(C.target.value))
        }, null, 40, mi)) : e.kind === "date" ? (w(), b("input", {
          key: 1,
          class: "form-control",
          type: "date",
          value: f(i.value),
          onFocus: S[2] || (S[2] = (C) => n.value = i.value),
          onChange: S[3] || (S[3] = (C) => k(C.target.value))
        }, null, 40, hi)) : e.kind === "datetime" ? (w(), b("input", {
          key: 2,
          class: "form-control",
          type: "datetime-local",
          value: f(i.value),
          onFocus: S[4] || (S[4] = (C) => n.value = i.value),
          onChange: S[5] || (S[5] = (C) => k(C.target.value))
        }, null, 40, wi)) : (w(), b("input", {
          key: 3,
          class: "form-control",
          value: i.value,
          onFocus: S[6] || (S[6] = (C) => n.value = i.value),
          onChange: S[7] || (S[7] = (C) => k(C.target.value))
        }, null, 40, gi))
      ], 64)) : (w(), b("span", yi, j(c.value), 1))
    ], 2)) : z("", !0);
  }
}, bi = ["data-reference", "draggable"], vi = { key: 0 }, ki = {
  key: 0,
  class: "badge bg-danger float-end"
}, _i = {
  key: 1,
  class: "fa fa-step-backward"
}, Ei = ["title"], Si = {
  key: 2,
  class: "fa fa-step-forward"
}, Di = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Oi = ["title", "onClick"], xi = ["title", "onClick"], Ri = ["href"], Ci = { key: 0 }, Pi = ["href"], Ti = ["href"], $i = { key: 1 }, Ai = {
  key: 0,
  class: "badge bg-danger float-end"
}, Li = {
  key: 1,
  class: "fa fa-step-backward"
}, Ni = ["title"], ji = {
  key: 2,
  class: "fa fa-step-forward"
}, Fi = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Mi = ["title", "onClick"], Bi = ["title", "onClick"], Ui = ["href"], qi = { key: 0 }, Ii = ["href"], zi = ["href"], Hi = { key: 2 }, Wi = {
  key: 0,
  class: "badge bg-danger float-end"
}, Vi = {
  key: 1,
  class: "fa fa-step-backward"
}, Gi = ["title"], Yi = {
  key: 2,
  class: "fa fa-step-forward"
}, Ji = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Qi = ["title", "onClick"], Ki = ["title", "onClick"], Xi = { key: 0 }, Zi = ["href"], es = { key: 1 }, ts = ["href"], ns = { key: 2 }, rs = {
  key: 3,
  "data-no-drag": ""
}, as = ["title"], os = ["href"], is = { key: 0 }, ss = {
  key: 4,
  "data-no-drag": ""
}, ls = ["title"], ds = { key: 0 }, us = ["href"], cs = { key: 1 }, ps = ["href"], Ft = {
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
    const t = e, n = ["proposed", "approved", "confirmed", "completed", "closed"], r = de(() => t.opplan.type || t.opplan.operationplan__type), a = de(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__status")
    ), o = de(() => t.editable && !!t.opplan.selected);
    function i(C) {
      return q(C);
    }
    function s(C, g) {
      return di(C, g);
    }
    function c(C, g) {
      return ui(C, g);
    }
    function m(C) {
      switch (C) {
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
    const f = de(() => m(t.opplan.status || t.opplan.operationplan__status));
    function k(C) {
      return typeof window < "u" && typeof window.admin_escape == "function" ? window.admin_escape(C) : encodeURIComponent(C ?? "");
    }
    function O(C, g) {
      return `${typeof window < "u" && window.url_prefix || ""}/detail/input/${C}/${k(g)}/`;
    }
    function S(C, g, F) {
      t.changeCard(t.opplan, C, g, F);
    }
    return (C, g) => (w(), b("div", {
      class: ke(["card", {
        "calendar-event-inner": (e.mode === "calendarweek" || e.mode === "calendarday") && e.calendarmode === "duration",
        active: !!e.opplan.selected,
        dirty: !!e.opplan.dirty
      }]),
      style: Me({ "overflow-y": "hidden", "background-color": e.opplan.color }),
      "data-reference": e.opplan.id || e.opplan.reference,
      draggable: e.editable
    }, [
      r.value === "PO" ? (w(), b("div", vi, [
        l("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (w(), b("span", ki, j(i("unsaved")), 1)) : z("", !0),
          s(e.opplan, e.dt) ? (w(), b("i", _i)) : z("", !0),
          g[11] || (g[11] = J("  ", -1)),
          l("i", {
            class: "fa fa-shopping-cart",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Purchase Order")
          }, null, 8, Ei),
          g[12] || (g[12] = J("  ", -1)),
          l("strong", null, j(e.opplan.operationplan__reference || e.opplan.reference), 1),
          g[13] || (g[13] = J("  ", -1)),
          c(e.opplan, e.dt) ? (w(), b("i", Si)) : z("", !0),
          g[14] || (g[14] = J("  ", -1)),
          o.value ? z("", !0) : (w(), b("i", {
            key: 3,
            class: ke(f.value),
            "aria-hidden": "true"
          }, null, 2)),
          o.value ? (w(), b("span", Di, [
            (w(), b(me, null, xe(n, (F) => (w(), b(me, { key: F }, [
              a.value ? (w(), b("button", {
                key: 1,
                type: "button",
                class: ke(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === F }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(F),
                onClick: ye((y) => S("operationplan__status", e.opplan.operationplan__status, F), ["stop"])
              }, [
                l("i", {
                  class: ke(m(F))
                }, null, 2)
              ], 10, xi)) : (w(), b("button", {
                key: 0,
                type: "button",
                class: ke(["btn btn-sm btn-primary", { active: e.opplan.status === F }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(F),
                onClick: ye((y) => S("status", e.opplan.status, F), ["stop"])
              }, [
                l("i", {
                  class: ke(m(F))
                }, null, 2)
              ], 10, Oi))
            ], 64))), 64))
          ])) : z("", !0)
        ]),
        l("p", null, [
          J(j(e.opplan.item__name || e.opplan.item) + "  ", 1),
          l("a", {
            href: O("item", e.opplan.item__name || e.opplan.item),
            onClick: g[0] || (g[0] = ye(() => {
            }, ["stop"]))
          }, [...g[15] || (g[15] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ri)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (w(), b("p", Ci, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : z("", !0),
        l("p", null, [
          J(j(e.opplan.location) + "  ", 1),
          l("a", {
            href: O("location", e.opplan.location),
            onClick: g[1] || (g[1] = ye(() => {
            }, ["stop"]))
          }, [...g[16] || (g[16] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Pi)
        ]),
        l("p", null, [
          J(j(e.opplan.operationplan__supplier || e.opplan.supplier) + "  ", 1),
          l("a", {
            href: O("supplier", e.opplan.supplier),
            onClick: g[2] || (g[2] = ye(() => {
            }, ["stop"]))
          }, [...g[17] || (g[17] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ti)
        ]),
        Oe($e, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Oe($e, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Oe($e, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Oe($e, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "DO" ? (w(), b("div", $i, [
        l("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (w(), b("span", Ai, j(i("unsaved")), 1)) : z("", !0),
          s(e.opplan, e.dt) ? (w(), b("i", Li)) : z("", !0),
          g[18] || (g[18] = J("  ", -1)),
          l("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Distribution Order")
          }, null, 8, Ni),
          g[19] || (g[19] = J("  ", -1)),
          l("strong", null, j(e.opplan.operationplan__reference || e.opplan.reference), 1),
          g[20] || (g[20] = J("  ", -1)),
          c(e.opplan, e.dt) ? (w(), b("i", ji)) : z("", !0),
          g[21] || (g[21] = J("  ", -1)),
          o.value ? z("", !0) : (w(), b("i", {
            key: 3,
            class: ke(f.value),
            "aria-hidden": "true"
          }, null, 2)),
          o.value ? (w(), b("span", Fi, [
            (w(), b(me, null, xe(n, (F) => (w(), b(me, { key: F }, [
              a.value ? (w(), b("button", {
                key: 1,
                type: "button",
                class: ke(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === F }]),
                title: i(F),
                onClick: ye((y) => S("operationplan__status", e.opplan.operationplan__status, F), ["stop"])
              }, [
                l("i", {
                  class: ke(m(F))
                }, null, 2)
              ], 10, Bi)) : (w(), b("button", {
                key: 0,
                type: "button",
                class: ke(["btn btn-sm btn-primary", { active: e.opplan.status === F }]),
                title: i(F),
                onClick: ye((y) => S("status", e.opplan.status, F), ["stop"])
              }, [
                l("i", {
                  class: ke(m(F))
                }, null, 2)
              ], 10, Mi))
            ], 64))), 64))
          ])) : z("", !0)
        ]),
        l("p", null, [
          J(j(e.opplan.item__name || e.opplan.item) + "  ", 1),
          l("a", {
            href: O("item", e.opplan.item__name || e.opplan.item),
            onClick: g[3] || (g[3] = ye(() => {
            }, ["stop"]))
          }, [...g[22] || (g[22] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ui)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (w(), b("p", qi, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : z("", !0),
        l("p", null, [
          J(j(e.opplan.operationplan__origin || e.opplan.origin) + "  ", 1),
          l("a", {
            href: O("location", e.opplan.operationplan__origin || e.opplan.origin),
            onClick: g[4] || (g[4] = ye(() => {
            }, ["stop"]))
          }, [...g[23] || (g[23] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ii)
        ]),
        l("p", null, [
          J(j(e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location) + "  ", 1),
          l("a", {
            href: O("location", e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location),
            onClick: g[5] || (g[5] = ye(() => {
            }, ["stop"]))
          }, [...g[24] || (g[24] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, zi)
        ]),
        Oe($e, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Oe($e, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Oe($e, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Oe($e, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "MO" || r.value === "WO" ? (w(), b("div", Hi, [
        l("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (w(), b("span", Wi, j(i("unsaved")), 1)) : z("", !0),
          s(e.opplan, e.dt) ? (w(), b("i", Vi)) : z("", !0),
          g[25] || (g[25] = J("  ", -1)),
          l("i", {
            class: "fa fa-wrench",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Manufacturing Order")
          }, null, 8, Gi),
          g[26] || (g[26] = J("  ", -1)),
          l("strong", null, j(e.opplan.operationplan__reference || e.opplan.reference), 1),
          g[27] || (g[27] = J("  ", -1)),
          c(e.opplan, e.dt) ? (w(), b("i", Yi)) : z("", !0),
          g[28] || (g[28] = J("  ", -1)),
          o.value ? z("", !0) : (w(), b("i", {
            key: 3,
            class: ke(f.value),
            "aria-hidden": "true"
          }, null, 2)),
          o.value ? (w(), b("span", Ji, [
            (w(), b(me, null, xe(n, (F) => (w(), b(me, { key: F }, [
              a.value ? (w(), b("button", {
                key: 1,
                type: "button",
                class: ke(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === F }]),
                title: i(F),
                onClick: ye((y) => S("operationplan__status", e.opplan.operationplan__status, F), ["stop"])
              }, [
                l("i", {
                  class: ke(m(F))
                }, null, 2)
              ], 10, Ki)) : (w(), b("button", {
                key: 0,
                type: "button",
                class: ke(["btn btn-sm btn-primary", { active: e.opplan.status === F }]),
                title: i(F),
                onClick: ye((y) => S("status", e.opplan.status, F), ["stop"])
              }, [
                l("i", {
                  class: ke(m(F))
                }, null, 2)
              ], 10, Qi))
            ], 64))), 64))
          ])) : z("", !0)
        ]),
        e.opplan.item__name || e.opplan.operationplan__item__name ? (w(), b("p", Xi, [
          J(j(e.opplan.item__name || e.opplan.operationplan__item__name) + "  ", 1),
          l("a", {
            href: O("item", e.opplan.item__name || e.opplan.operationplan__item__name),
            onClick: g[6] || (g[6] = ye(() => {
            }, ["stop"]))
          }, [...g[29] || (g[29] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Zi)
        ])) : z("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (w(), b("p", es, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : z("", !0),
        l("p", null, [
          J(j(e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation) + "  ", 1),
          l("a", {
            href: O("operation", e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation),
            onClick: g[7] || (g[7] = ye(() => {
            }, ["stop"]))
          }, [...g[30] || (g[30] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, ts)
        ]),
        e.opplan.operation__description || e.opplan.operationplan__operation__description ? (w(), b("p", ns, j(e.opplan.operation__description || e.opplan.operationplan__operation__description) + "  ", 1)) : z("", !0),
        Oe($e, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Oe($e, {
          field: "quantity_completed",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Oe($e, {
          field: "startdate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Oe($e, {
          field: "enddate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Oe($e, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "STCK" ? (w(), b("div", rs, [
        l("p", null, [
          l("i", {
            class: "fa fa-box",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Stock")
          }, null, 8, as),
          g[32] || (g[32] = J("  ", -1)),
          l("strong", null, j(e.opplan.item__name) + " @ " + j(e.opplan.location), 1),
          g[33] || (g[33] = J("  ", -1)),
          l("a", {
            href: O("buffer", (e.opplan.item__name || e.opplan.item) + " @ " + e.opplan.location),
            onClick: g[8] || (g[8] = ye(() => {
            }, ["stop"]))
          }, [...g[31] || (g[31] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, os)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (w(), b("p", is, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : z("", !0),
        l("p", null, j(E(Wt)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : r.value === "DLVR" ? (w(), b("div", ss, [
        l("p", null, [
          l("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Delivery")
          }, null, 8, ls),
          g[34] || (g[34] = J("  ", -1)),
          l("strong", null, j(e.opplan.demands && e.opplan.demands[0] ? e.opplan.demands[0][1] : ""), 1)
        ]),
        e.opplan.item__name ? (w(), b("p", ds, [
          J(j(e.opplan.item) + "  ", 1),
          l("a", {
            href: O("item", e.opplan.item__name),
            onClick: g[9] || (g[9] = ye(() => {
            }, ["stop"]))
          }, [...g[35] || (g[35] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, us)
        ])) : z("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (w(), b("p", cs, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : z("", !0),
        l("p", null, [
          J(j(e.opplan.location) + "  ", 1),
          l("a", {
            href: O("location", e.opplan.location),
            onClick: g[10] || (g[10] = ye(() => {
            }, ["stop"]))
          }, [...g[36] || (g[36] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, ps)
        ]),
        l("p", null, j(E(cr)(e.opplan.operationplan__enddate || e.opplan.enddate)), 1),
        l("p", null, j(E(Wt)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : z("", !0)
    ], 14, bi));
  }
}, fs = {
  key: 0,
  class: "text-center mt-3"
}, ms = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, hs = { key: 2 }, ws = { class: "row calendar-navbar" }, gs = { class: "col-auto me-auto ver-align-middle" }, ys = { key: 0 }, bs = {
  class: "dropdown-toggle form-control",
  style: { width: "auto" },
  type: "button",
  name: "grouping",
  "data-bs-toggle": "dropdown"
}, vs = {
  class: "dropdown-menu",
  "aria-labelledby": "grouping"
}, ks = ["onClick"], _s = { class: "col-1 hor-align-right ver-align-middle" }, Es = { class: "calendar-header col-2" }, Ss = { class: "badge bg-primary" }, Ds = {
  key: 0,
  style: { "font-size": "65%" }
}, Os = { class: "col-1 alignleft ver-align-middle" }, xs = { class: "col-auto ms-auto ver-align-middle" }, Rs = { class: "dropdown" }, Cs = {
  class: "form-control dropdown-toggle w-auto",
  type: "button",
  "aria-expanded": "false",
  name: "calmode",
  "data-bs-toggle": "dropdown"
}, Ps = {
  class: "dropdown-menu",
  "aria-labelledby": "calmode"
}, Ts = { key: 0 }, $s = { class: "table table-bordered table-fixed monthview-datetable" }, As = {
  class: "calendar-week-column text-center",
  title: "week number"
}, Ls = { class: "table table-bordered table-fixed monthview-datetable" }, Ns = ["data-row"], js = ["rowspan"], Fs = { class: "calendar-week-column text-center" }, Ms = ["data-date", "onDrop"], Bs = ["onClick", "onDragstart"], Us = { key: 1 }, qs = { class: "table table-bordered table-fixed weekview-header" }, Is = { class: "table table-bordered table-fixed" }, zs = ["data-row"], Hs = { key: 0 }, Ws = ["data-date", "onDrop"], Vs = ["onClick", "onDragstart"], Gs = { key: 2 }, Ys = { class: "table table-bordered table-fixed" }, Js = ["data-row"], Qs = { key: 0 }, Ks = ["data-date"], Xs = ["onClick"], Zs = {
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
    const t = e, n = de(() => "calendar" + t.calendarMode), r = Q(!0), a = Q(null), o = Q([]), i = Q(0), s = Q(null), c = Q(oe()), m = Q(!0), f = Q({}), k = de(() => Object.keys(f.value).length > 0), O = typeof window < "u" && window.preferences || {}, S = Q(O.grouping ?? At("grouping", null) ?? null), C = Q(O.groupingdir || At("groupingdir", "asc") || "asc"), g = Q(
      O.calendarmode || At("calendarmode", null) || t.defaultCalendarmode || "duration"
    ), F = de(() => ({
      start: q("View start events"),
      end: q("View end events"),
      start_end: q("View start and end events"),
      duration: q("View full duration")
    }));
    function y() {
      if (t.anchorDate) {
        const v = new Date(t.anchorDate);
        if (!Number.isNaN(v.getTime())) return Ge(v);
      }
      if (typeof window < "u" && window.currentdate) {
        const v = new Date(window.currentdate);
        if (!Number.isNaN(v.getTime())) return Ge(v);
      }
      return Ge(/* @__PURE__ */ new Date());
    }
    const P = Q(y()), N = de(() => Ko(n.value, P.value)), U = de(() => ri(n.value, N.value)), X = de(() => N.value.start), ce = de(() => jt(N.value.start, 7).map((v) => ai(v))), Z = de(
      () => jt(N.value.start, 7).map((v) => ({ date: v, key: Nt(v), label: ii(v) }))
    ), I = de(() => {
      const v = jt(N.value.start, 42), p = N.value.start, T = p.getDate(), d = (p.getMonth() + (T !== 1 ? 1 : 0)) % 12, D = v.map((A) => ({
        date: A,
        key: Nt(A),
        label: oi(A),
        secondary: A.getMonth() !== d
      })), h = [];
      for (let A = 0; A < 6; A++) {
        const B = D.slice(A * 7, A * 7 + 7);
        h.push({ days: B, week: Xo(B[3].date) });
      }
      return h;
    }), H = de(() => o.value.filter((v) => pi(v, N.value))), G = de(() => {
      if (!S.value) return ["dummy"];
      const v = [];
      for (const p of H.value) {
        const T = p[S.value];
        T !== void 0 && !v.includes(T) && v.push(T);
      }
      return C.value === "desc" ? v.sort().reverse() : v.sort();
    });
    function pe(v, p) {
      return v instanceof Date ? H.value.filter(
        (T) => (!S.value || (T[S.value] || "") === (p || "")) && ci(T, v, g.value, N.value)
      ).sort(fi) : [];
    }
    function oe() {
      try {
        const v = document.createElement("div");
        v.style.visibility = "hidden", v.style.width = "100px", v.style.msOverflowStyle = "scrollbar", document.body.appendChild(v);
        const p = v.offsetWidth;
        v.style.overflow = "scroll";
        const T = document.createElement("div");
        T.style.width = "100%", v.appendChild(T);
        const d = T.offsetWidth;
        return v.parentNode.removeChild(v), p - d;
      } catch {
        return 0;
      }
    }
    function ee(v) {
      if (t.height)
        return Math.max(150, t.height - v);
      const p = typeof window < "u" && window.preferences || {}, T = typeof window < "u" ? window.jQuery : void 0;
      if (p.details && p.details !== "bottom" && T) {
        const d = T("#content-main");
        return Math.max(150, T(window).height() - d.offset().top - v - 40);
      } else if (p && p.height)
        return p.height - v;
      return 220 - v;
    }
    function $() {
      const v = t.store && t.store.base || "/spa", p = t.store && t.store.prefix || "";
      return t.reportPath === v || t.reportPath.startsWith(v + "/") ? p + t.reportPath.slice(v.length) : p + t.reportPath;
    }
    function _(v) {
      const p = { ...v };
      return p.type = p.operationplan__type || p.type || (typeof window < "u" ? window.default_operationplan_type : void 0), Object.prototype.hasOwnProperty.call(p, "enddate") && (p.enddate = new Date(p.enddate)), Object.prototype.hasOwnProperty.call(p, "operationplan__enddate") && (p.operationplan__enddate = new Date(p.operationplan__enddate), p.enddate = p.operationplan__enddate), Object.prototype.hasOwnProperty.call(p, "startdate") && (p.startdate = new Date(p.startdate)), Object.prototype.hasOwnProperty.call(p, "operationplan__startdate") && (p.operationplan__startdate = new Date(p.operationplan__startdate), p.startdate = p.operationplan__startdate), Object.prototype.hasOwnProperty.call(p, "quantity") && (p.quantity = parseFloat(p.quantity)), Object.prototype.hasOwnProperty.call(p, "operationplan__quantity") && (p.operationplan__quantity = parseFloat(p.operationplan__quantity)), Object.prototype.hasOwnProperty.call(p, "quantity_completed") && (p.quantity_completed = parseFloat(p.quantity_completed)), Object.prototype.hasOwnProperty.call(p, "operationplan__quantity_completed") && (p.operationplan__quantity_completed = parseFloat(p.operationplan__quantity_completed)), Object.prototype.hasOwnProperty.call(p, "operationplan__status") && (p.status = p.operationplan__status), Object.prototype.hasOwnProperty.call(p, "operationplan__origin") && (p.origin = p.operationplan__origin), [p.color, p.inventory_status] = li(p), p.id === void 0 && p.operationplan__reference !== void 0 && (p.id = p.operationplan__reference), p.reference === void 0 && p.operationplan__reference !== void 0 && (p.reference = p.operationplan__reference), p;
    }
    async function M() {
      r.value = !0, a.value = null;
      try {
        const v = t.search || "", p = new URLSearchParams(v.startsWith("?") ? v.slice(1) : v);
        p.set("format", "calendar"), p.set("calendarstart", Tn(N.value.start)), p.set("calendarend", Tn(N.value.end));
        const T = typeof window < "u" && window.preferences || {};
        if (!p.has("sidx") && T.sidx && p.set("sidx", T.sidx), !p.has("sord") && T.sord && p.set("sord", T.sord), !p.has("filters")) {
          const x = typeof window < "u" && (window.thefilter || window.initialfilter) || null;
          x && p.set("filters", typeof x == "string" ? x : JSON.stringify(x));
        }
        const d = `${$()}?${p.toString()}`.replace(/^\//, ""), D = await Ho.getCalendarData(d), h = D && D.responseData ? D.responseData : D, A = h && h.value !== void 0 ? h.value : h, B = A && A.rows || [];
        i.value = A && A.records || B.length, o.value = B.map(_).filter((x) => x.reference || x.id), s.value && !o.value.some((x) => x === s.value) && (s.value = null);
      } catch (v) {
        a.value = v;
      } finally {
        r.value = !1;
      }
    }
    function fe(v) {
      P.value = Go(n.value, P.value, v), M();
    }
    function K(v) {
      S.value = v, Lt({ grouping: v }), M();
    }
    function ge(v) {
      C.value = v, Lt({ groupingdir: v });
    }
    function te(v) {
      g.value = v, Lt({ calendarmode: v });
    }
    function ie() {
      if (typeof document > "u") return;
      const v = document.getElementById("save"), p = document.getElementById("undo");
      v && (v.classList.remove("btn-primary", "btn-danger"), v.classList.add("btn-danger"), v.disabled = !1), p && (p.classList.remove("btn-primary", "btn-danger"), p.classList.add("btn-danger"), p.disabled = !1);
    }
    function Y(v, p, T, d) {
      Object.prototype.hasOwnProperty.call(v, p + "Original") || (v[p + "Original"] = T), v.dirty = !0, v.__dirty || (v.__dirty = {}), v.__dirty[p] = !0, d !== void 0 && (v[p] = d);
      const D = v.id || v.reference;
      xr(D, p, d, {
        hasOperationplanReference: Object.prototype.hasOwnProperty.call(v, "operationplan__reference")
      }), ie();
    }
    function ae(v) {
      if (s.value) {
        if (s.value.reference && s.value.reference === v.reference && v.selected || s.value.operationplan__reference && s.value.operationplan__reference === v.reference && v.selected)
          return;
        delete s.value.selected;
      }
      v.selected = !0, s.value = v;
      const p = v.reference || v.id, T = typeof document < "u" ? document.getElementById("app") : null;
      T && T.dispatchEvent(
        new CustomEvent("singleSelect", {
          detail: {
            execute: "displayInfo",
            reference: p,
            selectedRows: [p],
            selectedReferences: [p],
            status: !0
          }
        })
      );
      for (const d of ["delete_selected", "copy_selected", "edit_selected"]) {
        const D = document.getElementById(d);
        D && (D.disabled = !1);
      }
    }
    function be(v, p, T) {
      if (!t.editable || t.calendarMode === "day") {
        v.preventDefault();
        return;
      }
      v.dataTransfer.effectAllowed = "move", v.dataTransfer.setData("dragstart", T), v.dataTransfer.setData("dragreference", String(p.id || p.reference));
      const d = v.target && v.target.closest ? v.target.closest("[data-row]") : null;
      v.dataTransfer.setData("dragrow", d ? d.getAttribute("data-row") : ""), v.stopPropagation();
    }
    function Ee(v, p) {
      if (!t.editable || t.calendarMode === "day") return;
      const T = new Date(v.dataTransfer.getData("dragstart")), d = new Date(p), D = v.dataTransfer.getData("dragreference"), h = v.dataTransfer.getData("dragrow"), A = v.target && v.target.closest ? v.target.closest("[data-row]") : null;
      let B = A ? A.getAttribute("data-row") : h;
      if (S.value === "resource" && h === B && T.getTime() === d.getTime()) {
        v.preventDefault();
        return;
      } else if (S.value !== "resource" && T.getTime() === d.getTime()) {
        v.preventDefault(), B = h;
        return;
      }
      for (const x of o.value) {
        if ((x.id || x.reference) != D) continue;
        const R = (ue) => Object.prototype.hasOwnProperty.call(x, ue), V = De(x, T), ne = W(x, T);
        if (V)
          R("operationplan__startdate") ? (Y(x, "operationplan__startdate", x.operationplan__startdate, d), x.operationplan__startdate = d, x.startdate = d, x.operationplan__enddate < d && (x.operationplan__enddate = d)) : R("startdate") && (Y(x, "startdate", x.startdate, d), x.startdate = d, x.enddate < d && (x.enddate = d));
        else if (ne)
          R("operationplan__enddate") ? (Y(x, "operationplan__enddate", x.operationplan__enddate, d), x.operationplan__enddate = d, x.enddate = d, x.operationplan__startdate > d && (x.operationplan__startdate = d)) : R("enddate") && (Y(x, "enddate", x.enddate, d), x.enddate = d, x.startdate > d && (x.startdate = d));
        else {
          const ue = (d - T) / 864e5;
          if (R("operationplan__startdate")) {
            const se = new Date(x.operationplan__startdate);
            se.setDate(x.operationplan__startdate.getDate() + ue), Y(x, "operationplan__startdate", x.operationplan__startdate, se), x.operationplan__startdate = se, x.startdate = se, x.operationplan__enddate < se && (x.operationplan__enddate = d);
          } else if (R("startdate")) {
            const se = new Date(x.startdate);
            se.setDate(x.startdate.getDate() + ue), Y(x, "startdate", x.startdate, se), x.startdate = se, x.enddate < se && (x.enddate = se);
          }
        }
        h !== B && x.resource == h && (Y(x, "resource", x.resource, B), x.resource = B);
        break;
      }
      v.preventDefault();
    }
    function De(v, p) {
      const T = v.startdate || v.operationplan__startdate;
      if (!T) return !1;
      const d = new Date(T);
      return d.getFullYear() === p.getFullYear() && d.getMonth() === p.getMonth() && d.getDate() === p.getDate();
    }
    function W(v, p) {
      let T = v.enddate || v.operationplan__enddate;
      if (!T) return !1;
      T = new Date(T);
      const d = v.startdate || v.operationplan__startdate;
      return d && T > new Date(d) && (T = new Date(T - 1)), T.getFullYear() === p.getFullYear() && T.getMonth() === p.getMonth() && T.getDate() === p.getDate();
    }
    function he() {
      M();
    }
    return Ut(
      () => t.calendarMode,
      () => {
        P.value = y(), M();
      }
    ), Ut(
      () => t.search,
      () => M()
    ), Vt(() => {
      f.value = typeof window < "u" && window.groupingcfg || {}, c.value = oe(), window.addEventListener("spa-board-reload", he), M();
    }), Gt(() => {
      window.removeEventListener("spa-board-reload", he);
    }), (v, p) => (w(), b("div", null, [
      r.value ? (w(), b("div", fs, [...p[13] || (p[13] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : a.value ? (w(), b("div", ms, [
        J(j(E(q)("Failed to load calendar data.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: ye(M, ["prevent"])
        }, j(E(q)("Retry")), 1)
      ])) : (w(), b("div", hs, [
        l("div", ws, [
          l("div", gs, [
            k.value ? (w(), b("span", ys, [
              l("button", bs, [
                J(j(S.value ? E(q)("Group by") + " " + f.value[S.value] : E(q)("No grouping")) + "  ", 1),
                p[14] || (p[14] = l("i", { class: "caret" }, null, -1))
              ]),
              l("ul", vs, [
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[0] || (p[0] = (T) => K(null))
                  }, j(E(q)("No grouping")), 1)
                ]),
                (w(!0), b(me, null, xe(f.value, (T, d) => (w(), b("li", { key: d }, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: (D) => K(d)
                  }, j(E(q)("Group by")) + " " + j(T), 9, ks)
                ]))), 128))
              ])
            ])) : z("", !0)
          ]),
          l("div", _s, [
            l("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: p[1] || (p[1] = (T) => fe(-1))
            }, [...p[15] || (p[15] = [
              l("i", { class: "fa fa-chevron-left" }, null, -1)
            ])])
          ]),
          l("div", Es, [
            J(j(U.value) + " ", 1),
            l("span", Ss, [
              J(j(i.value) + " ", 1),
              i.value > o.value.length ? (w(), b("span", Ds, j(o.value.length) + " " + j(E(q)("shown")), 1)) : z("", !0)
            ])
          ]),
          l("div", Os, [
            l("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: p[2] || (p[2] = (T) => fe(1))
            }, [...p[16] || (p[16] = [
              l("i", { class: "fa fa-chevron-right" }, null, -1)
            ])])
          ]),
          l("div", xs, [
            l("div", Rs, [
              l("button", Cs, [
                J(j(F.value[g.value]) + "  ", 1),
                p[17] || (p[17] = l("i", { class: "caret" }, null, -1))
              ]),
              l("ul", Ps, [
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[3] || (p[3] = (T) => te("start"))
                  }, j(F.value.start), 1)
                ]),
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[4] || (p[4] = (T) => te("end"))
                  }, j(F.value.end), 1)
                ]),
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[5] || (p[5] = (T) => te("start_end"))
                  }, j(F.value.start_end), 1)
                ]),
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[6] || (p[6] = (T) => te("duration"))
                  }, j(F.value.duration), 1)
                ])
              ])
            ])
          ])
        ]),
        e.calendarMode === "month" ? (w(), b("div", Ts, [
          l("div", null, [
            l("table", $s, [
              l("thead", null, [
                l("tr", null, [
                  S.value && C.value !== "desc" ? (w(), b("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: p[7] || (p[7] = (T) => ge("desc"))
                  }, [
                    J(j(f.value[S.value]) + " ", 1),
                    p[18] || (p[18] = l("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : z("", !0),
                  S.value && C.value === "desc" ? (w(), b("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: p[8] || (p[8] = (T) => ge("asc"))
                  }, [
                    J(j(f.value[S.value]) + " ", 1),
                    p[19] || (p[19] = l("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : z("", !0),
                  we(l("th", As, "#", 512), [
                    [an, m.value]
                  ]),
                  (w(!0), b(me, null, xe(ce.value, (T, d) => (w(), b("th", {
                    key: d,
                    class: "text-center"
                  }, [
                    l("small", null, j(T), 1)
                  ]))), 128)),
                  l("th", {
                    class: "gutter-column",
                    style: Me({ width: c.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          l("div", {
            id: "scrollmonthview",
            class: "scrollable",
            style: Me({ height: ee(45) + "px" })
          }, [
            l("table", Ls, [
              (w(!0), b(me, null, xe(G.value, (T) => (w(), b("tbody", { key: T }, [
                (w(!0), b(me, null, xe(I.value, (d, D) => (w(), b("tr", {
                  key: D,
                  "data-row": T
                }, [
                  S.value && D === 0 ? (w(), b("td", {
                    key: 0,
                    rowspan: I.value.length
                  }, j(T), 9, js)) : z("", !0),
                  we(l("td", Fs, [
                    l("small", null, j(d.week), 1)
                  ], 512), [
                    [an, m.value]
                  ]),
                  (w(!0), b(me, null, xe(d.days, (h) => (w(), b("td", {
                    key: h.key,
                    class: ke(["text-center datecell", { "calendar-outside": h.secondary }]),
                    "data-date": h.key,
                    onDragover: p[9] || (p[9] = ye(() => {
                    }, ["prevent"])),
                    onDrop: (A) => Ee(A, h.key)
                  }, [
                    l("div", null, [
                      l("p", null, [
                        l("strong", null, j(h.label), 1)
                      ]),
                      (w(!0), b(me, null, xe(pe(h.date, T), (A) => (w(), b("div", {
                        key: A.id || A.reference,
                        class: "card-month",
                        onClick: (B) => ae(A),
                        onDragstart: (B) => be(B, A, h.key)
                      }, [
                        Oe(Ft, {
                          opplan: A,
                          mode: n.value,
                          calendarmode: g.value,
                          editable: e.editable,
                          dt: h,
                          "change-card": Y
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 40, Bs))), 128))
                    ])
                  ], 42, Ms))), 128))
                ], 8, Ns))), 128))
              ]))), 128))
            ])
          ], 4)
        ])) : e.calendarMode === "week" ? (w(), b("div", Us, [
          l("div", null, [
            l("table", qs, [
              l("thead", null, [
                l("tr", null, [
                  S.value && C.value !== "desc" ? (w(), b("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: p[10] || (p[10] = (T) => ge("desc"))
                  }, [
                    J(j(f.value[S.value]) + " ", 1),
                    p[20] || (p[20] = l("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : z("", !0),
                  S.value && C.value === "desc" ? (w(), b("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: p[11] || (p[11] = (T) => ge("asc"))
                  }, [
                    J(j(f.value[S.value]) + " ", 1),
                    p[21] || (p[21] = l("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : z("", !0),
                  (w(!0), b(me, null, xe(Z.value, (T) => (w(), b("th", {
                    key: T.key,
                    class: "text-center weekview-header-label"
                  }, j(T.label), 1))), 128)),
                  l("th", {
                    class: "gutter-column",
                    style: Me({ width: c.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          l("div", {
            id: "scrollweekview",
            class: "scrollable",
            style: Me({ height: ee(60) + "px" })
          }, [
            l("table", Is, [
              l("tbody", null, [
                (w(!0), b(me, null, xe(G.value, (T) => (w(), b("tr", {
                  key: T,
                  "data-row": T
                }, [
                  S.value ? (w(), b("td", Hs, j(T), 1)) : z("", !0),
                  (w(!0), b(me, null, xe(Z.value, (d) => (w(), b("td", {
                    key: d.key,
                    class: "datecell",
                    "data-date": d.key,
                    onDragover: p[12] || (p[12] = ye(() => {
                    }, ["prevent"])),
                    onDrop: (D) => Ee(D, d.key)
                  }, [
                    (w(!0), b(me, null, xe(pe(d.date, T), (D) => (w(), b("div", {
                      key: D.id || D.reference,
                      class: "card-month",
                      onClick: (h) => ae(D),
                      onDragstart: (h) => be(h, D, d.key)
                    }, [
                      Oe(Ft, {
                        opplan: D,
                        mode: n.value,
                        calendarmode: g.value,
                        editable: e.editable,
                        dt: d,
                        "change-card": Y
                      }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                    ], 40, Vs))), 128))
                  ], 40, Ws))), 128))
                ], 8, zs))), 128))
              ])
            ])
          ], 4)
        ])) : (w(), b("div", Gs, [
          l("div", {
            id: "scrolldayview",
            class: "scrollable",
            style: Me({ height: ee(25) + "px" })
          }, [
            l("table", Ys, [
              l("tbody", null, [
                (w(!0), b(me, null, xe(G.value, (T) => (w(), b("tr", {
                  key: T,
                  "data-row": T
                }, [
                  S.value ? (w(), b("td", Qs, j(T), 1)) : z("", !0),
                  l("td", {
                    class: "datecell",
                    "data-date": E(Nt)(X.value)
                  }, [
                    l("div", null, [
                      (w(!0), b(me, null, xe(pe(X.value, T), (d) => (w(), b("div", {
                        key: d.id || d.reference,
                        class: "card-month",
                        onClick: (D) => ae(d)
                      }, [
                        Oe(Ft, {
                          opplan: d,
                          mode: n.value,
                          calendarmode: g.value,
                          editable: e.editable,
                          dt: { date: X.value },
                          "change-card": Y
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 8, Xs))), 128))
                    ])
                  ], 8, Ks)
                ], 8, Js))), 128))
              ])
            ])
          ], 4)
        ]))
      ]))
    ]));
  }
}, el = {
  key: 0,
  id: "filterform"
}, tl = { class: "input-group d-inline-flex w-auto" }, nl = ["placeholder"], rl = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, al = { class: "row" }, ol = {
  id: "save_undo",
  class: "col-auto"
}, il = { class: "d-inline-block" }, sl = {
  class: "btn btn-primary",
  disabled: "",
  id: "save"
}, ll = { class: "d-inline-block" }, dl = {
  class: "btn btn-primary",
  disabled: "",
  id: "undo"
}, ul = ["value"], cl = ["name"], pl = { class: "dropdown d-inline" }, fl = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, ml = {
  class: "dropdown-menu",
  id: "actionsul"
}, hl = ["name"], wl = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, gl = {
  class: "btn-group me-1",
  role: "group"
}, yl = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "gridmode",
  name: "mode"
}, bl = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "kanbanmode",
  name: "mode"
}, vl = {
  class: "btn-group dropdown",
  "data-bs-placement": "top"
}, kl = { class: "dropdown-menu" }, _l = {
  class: "dropdown-item",
  id: "calendarmonth"
}, El = { href: "#" }, Sl = {
  class: "dropdown-item",
  id: "calendarweek"
}, Dl = { href: "#" }, Ol = {
  class: "dropdown-item",
  id: "calendarday"
}, xl = { href: "#" }, Rl = { class: "d-inline-block" }, Cl = { class: "d-inline-block" }, Pl = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomin",
  "data-bs-placement": "top"
}, Tl = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomout",
  "data-bs-placement": "top"
}, $l = { class: "row text-center" }, Al = {
  id: "content-main",
  class: "col-md-12",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, Ll = { style: { "min-height": "120px" } }, Nl = {
  key: 0,
  class: "text-center py-4"
}, jl = {
  key: 1,
  class: "alert alert-warning py-2 mt-2"
}, Fl = {
  __name: "OperationPlanView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = gr(), r = $n(), a = Q(0), o = de(() => t.meta.report || {}), i = de(() => t.meta.permissions || {}), s = de(() => t.meta.actions || []), c = de(() => !!(o.value.editable && i.value.haschangeperm)), m = de(() => n.path), f = $r({
      meta: t.meta,
      origin: { path: t.origin, prefix: "", search: t.search },
      store: r,
      t: q
    }), k = f.contentHeight, O = f.mode, S = f.widgetStatus, C = de(() => String(O.value).startsWith("calendar")), g = de(() => O.value === "calendarweek" ? "week" : O.value === "calendarday" ? "day" : "month");
    Ut(
      () => Object.keys(Ye.dirty).length,
      (ee) => {
        const $ = document.getElementById("save"), _ = document.getElementById("undo");
        $ && (ee > 0 ? ($.classList.remove("btn-primary"), $.classList.add("btn-danger"), $.disabled = !1, _ && (_.classList.remove("btn-primary"), _.classList.add("btn-danger"), _.disabled = !1)) : ($.classList.add("btn-primary"), $.classList.remove("btn-danger"), $.disabled = !0, _ && (_.classList.add("btn-primary"), _.classList.remove("btn-danger"), _.disabled = !0)));
      }
    );
    function F() {
      a.value += 1;
    }
    function y(ee) {
      window.grid.showFieldList(ee.target);
    }
    function P(ee) {
      window.grid.keyDownSearch(ee);
    }
    function N() {
      window.grid.showFilter();
    }
    function U() {
      window.grid.resetFilter();
    }
    function X() {
      window.grid.showBucket();
    }
    function ce() {
      window.grid.showExport(!0, t.meta.scenario_permissions);
    }
    function Z() {
      window.grid.showCustomize(!1);
    }
    function I() {
      f.init().catch(() => {
      });
    }
    function H() {
      window.import_show("", void 0, !0);
    }
    function G() {
      const ee = t.meta.model;
      ee && (window.location.href = `${r.prefix}/data/${ee.app_label}/${ee.model_name}/add/`);
    }
    function pe() {
      const ee = document.getElementById("app");
      ee ? ee.dispatchEvent(new CustomEvent("triggerCopy")) : window.grid.showCopy();
    }
    function oe() {
      const ee = t.meta.model, $ = ee ? `${r.prefix}/data/${ee.app_label}/${ee.model_name}/` : "", _ = document.getElementById("app");
      _ ? _.dispatchEvent(new CustomEvent("triggerDelete", { detail: { url: $ } })) : window.grid.showDelete($);
    }
    return Vt(async () => {
      await fr(), await f.init(), window.addEventListener("spa-board-reload", F);
    }), Gt(() => {
      window.removeEventListener("spa-board-reload", F), f.destroy();
    }), (ee, $) => {
      const _ = mr("tooltip");
      return w(), b("div", null, [
        Oe(E(br), { meta: e.meta }, {
          filter: Yt(() => [
            $[3] || ($[3] = J(" ", -1)),
            o.value.filterable ? (w(), b("span", el, [
              $[1] || ($[1] = l("span", { id: "curfilter" }, null, -1)),
              $[2] || ($[2] = J("   ", -1)),
              l("div", tl, [
                l("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: E(q)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: y,
                  onKeydown: P
                }, null, 40, nl),
                we((w(), b("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: N
                }, [...$[0] || ($[0] = [
                  l("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [_, E(q)("Filter editor")]
                ])
              ]),
              we((w(), b("div", rl, [
                l("div", null, [
                  l("i", {
                    id: "resetfilter",
                    onClick: U,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [_, E(le)(E(q)("clear filters"))]
              ])
            ])) : z("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        l("div", al, [
          l("div", ol, [
            !e.meta.is_popup && o.value.editable && i.value.haschangeperm ? (w(), b(me, { key: 0 }, [
              we((w(), b("span", il, [
                l("button", sl, [
                  $[4] || ($[4] = l("i", { class: "fa fa-spinner fa-spin d-none" }, null, -1)),
                  J(" " + j(E(le)(E(q)("Save"))), 1)
                ])
              ])), [
                [_, E(le)(E(q)("save changes"))]
              ]),
              we((w(), b("span", ll, [
                l("button", dl, j(E(le)(E(q)("Undo"))), 1)
              ])), [
                [_, E(le)(E(q)("undo changes"))]
              ]),
              s.value.length ? (w(), b(me, { key: 0 }, [
                s.value.length === 1 ? (w(), b(me, { key: 0 }, [
                  l("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: s.value[0].name
                  }, null, 8, ul),
                  l("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: s.value[0].name
                  }, j(E(le)(s.value[0].label)), 9, cl)
                ], 64)) : (w(), b(me, { key: 1 }, [
                  $[5] || ($[5] = l("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  l("div", pl, [
                    l("button", fl, [
                      l("span", null, j(E(le)(E(q)("select action"))), 1)
                    ]),
                    l("ul", ml, [
                      (w(!0), b(me, null, xe(s.value, (M) => (w(), b("li", {
                        key: M.name
                      }, [
                        l("a", {
                          class: "dropdown-item",
                          name: M.name
                        }, j(E(le)(M.label)), 9, hl)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : z("", !0)
            ], 64)) : z("", !0)
          ]),
          l("div", wl, [
            l("div", gl, [
              we((w(), b("button", yl, [...$[6] || ($[6] = [
                l("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [_, E(le)(E(q)("display table"))]
              ]),
              we((w(), b("button", bl, [...$[7] || ($[7] = [
                l("span", {
                  class: "fa fa-columns fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [_, E(le)(E(q)("display kanban cards"))]
              ]),
              we((w(), b("div", vl, [
                $[8] || ($[8] = l("button", {
                  type: "button",
                  id: "calendarmode",
                  name: "mode",
                  class: "btn btn-sm btn-primary dropdown-toggle",
                  "data-bs-toggle": "dropdown",
                  "aria-haspopup": "true",
                  "aria-expanded": "false"
                }, [
                  l("span", { class: "fa fa-calendar-o" }),
                  l("span", { class: "caret" })
                ], -1)),
                l("ul", kl, [
                  l("li", _l, [
                    l("a", El, j(E(le)(E(q)("month"))), 1)
                  ]),
                  l("li", Sl, [
                    l("a", Dl, j(E(le)(E(q)("week"))), 1)
                  ]),
                  l("li", Ol, [
                    l("a", xl, j(E(le)(E(q)("day"))), 1)
                  ])
                ])
              ])), [
                [_, E(le)(E(q)("display calendar"))]
              ])
            ]),
            i.value.hasaddperm ? we((w(), b("button", {
              key: 0,
              class: "btn btn-sm btn-primary me-1",
              onClick: G,
              "data-bs-placement": "top"
            }, [...$[9] || ($[9] = [
              l("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [_, E(q)("Create new object")]
            ]) : z("", !0),
            we((w(), b("span", Rl, [
              i.value.hasaddperm && !e.meta.is_popup && o.value.canDuplicate ? (w(), b("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "copy_selected",
                onClick: pe,
                "data-bs-placement": "top"
              }, [...$[10] || ($[10] = [
                l("span", { class: "fa fa-copy" }, null, -1)
              ])])) : z("", !0)
            ])), [
              [_, E(le)(E(q)("Copy selected objects"))]
            ]),
            we((w(), b("span", Cl, [
              i.value.hasdeleteperm && !e.meta.is_popup ? (w(), b("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "delete_selected",
                onClick: oe,
                "data-bs-placement": "top"
              }, [...$[11] || ($[11] = [
                l("span", { class: "fa fa-minus" }, null, -1)
              ])])) : z("", !0)
            ])), [
              [_, E(le)(E(q)("Delete selected objects"))]
            ]),
            o.value.hasTimeBuckets ? we((w(), b("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: X,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...$[12] || ($[12] = [
              l("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [_, E(le)(E(q)("set time horizon"))]
            ]) : z("", !0),
            we((w(), b("button", Pl, [...$[13] || ($[13] = [
              l("span", { class: "fa fa-search-plus" }, null, -1)
            ])])), [
              [_, E(le)(E(q)("Zoom in"))]
            ]),
            we((w(), b("button", Tl, [...$[14] || ($[14] = [
              l("span", { class: "fa fa-search-minus" }, null, -1)
            ])])), [
              [_, E(le)(E(q)("Zoom out"))]
            ]),
            i.value.hasaddperm ? we((w(), b("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: H
            }, [...$[15] || ($[15] = [
              l("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [_, E(le)(E(q)("Import CSV or Excel file"))]
            ]) : z("", !0),
            we((w(), b("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: ce,
              "data-bs-placement": "top"
            }, [...$[16] || ($[16] = [
              l("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [_, E(le)(E(q)("export as CSV or Excel file"))]
            ]),
            we((w(), b("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: Z,
              "data-bs-placement": "top"
            }, [...$[17] || ($[17] = [
              l("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [_, E(le)(E(q)("customize"))]
            ])
          ])
        ]),
        l("div", null, [
          l("div", $l, [
            l("div", Al, [
              l("div", {
                id: "tablemode",
                class: ke({ "d-none": E(O) !== "table" })
              }, [...$[18] || ($[18] = [
                l("table", {
                  id: "grid",
                  class: "table table-striped",
                  style: { "background-color": "white" }
                }, null, -1),
                l("div", { id: "gridpager" }, null, -1)
              ])], 2),
              l("div", {
                id: "calendar",
                class: ke(["col-md-12", { "d-none": !C.value }])
              }, [
                C.value ? (w(), Ne(Zs, {
                  key: "cal-" + a.value,
                  height: E(k),
                  "report-path": m.value,
                  search: e.search,
                  "calendar-mode": g.value,
                  "anchor-date": e.meta.current_date,
                  "default-calendarmode": o.value.calendarmode,
                  "horizon-start": e.meta.report_startdate,
                  "horizon-end": e.meta.report_enddate,
                  editable: c.value,
                  store: E(r)
                }, null, 8, ["height", "report-path", "search", "calendar-mode", "anchor-date", "default-calendarmode", "horizon-start", "horizon-end", "editable", "store"])) : z("", !0)
              ], 2),
              l("div", {
                id: "kanban",
                class: ke(["row", { "d-none": E(O) !== "kanban" }])
              }, null, 2)
            ])
          ]),
          $[19] || ($[19] = hr('<div class="row" style="text-align:center;"><div class="col"><span id="resize-handle" class="fa fa-bars handle" style="display:inline-block;touch-action:none;cursor:ns-resize;"></span></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
        ]),
        l("div", Ll, [
          E(S) === "loading" ? (w(), b("div", Nl, [...$[20] || ($[20] = [
            l("div", {
              class: "spinner-border",
              role: "status",
              "aria-hidden": "true"
            }, null, -1)
          ])])) : E(S) === "error" ? (w(), b("div", jl, [
            $[21] || ($[21] = J(" Detail panel failed to load ", -1)),
            l("button", {
              class: "btn btn-sm btn-outline-secondary ms-2",
              type: "button",
              onClick: I
            }, "Retry")
          ])) : z("", !0),
          $[22] || ($[22] = l("div", { id: "app" }, null, -1))
        ]),
        $[23] || ($[23] = l("div", {
          id: "popup",
          class: "modal fade in",
          role: "dialog",
          style: { "z-index": "10000" }
        }, null, -1))
      ]);
    };
  }
}, Ml = {
  key: 0,
  class: "text-center mt-5"
}, Bl = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Ul = {
  __name: "OperationPlanReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: a, reload: o, origin: i, search: s } = Jt(["operationplan"]);
    return (c, m) => (w(), b("div", null, [
      E(n) ? (w(), b("div", Ml, [...m[1] || (m[1] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : E(a) ? (w(), Ne(E(Qt), { key: 1 })) : E(r) ? (w(), b("div", Bl, [
        J(j(E(q)("Failed to load this report.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: m[0] || (m[0] = ye((...f) => E(o) && E(o)(...f), ["prevent"]))
        }, j(E(q)("Retry")), 1)
      ])) : E(t) ? (w(), Ne(Fl, {
        key: 3,
        meta: E(t),
        origin: E(i),
        search: E(s)
      }, null, 8, ["meta", "origin", "search"])) : z("", !0)
    ]));
  }
};
function ql({ t: e = (a) => a, onViewChange: t = null, d3: n = null, graph: r = null } = {}) {
  let a = [], o = /* @__PURE__ */ new Date(), i = /* @__PURE__ */ new Date(), s = /* @__PURE__ */ new Date(), c = /* @__PURE__ */ new Date(), m = 0, f = 0, k = null, O = null, S = null, C = null, g = null, F = null, y = null, P = null, N = null;
  function U(_) {
    var fe, K, ge;
    const M = _ === "focus" ? P : N;
    if (M) {
      if (M.nodeType === 1) {
        if ((fe = M.matches) != null && fe.call(M, "#focusgraph,#contextgraph,[data-d3-focus],[data-d3-context]")) return M;
        const te = _ === "focus" ? "#focusgraph,[data-d3-focus]" : "#contextgraph,[data-d3-context]", ie = (K = M.querySelector) == null ? void 0 : K.call(M, te);
        return ie || M;
      }
      if (typeof M == "object" && ((ge = M.el) == null ? void 0 : ge.nodeType) === 1) return M.el;
    }
    return typeof document < "u" ? document.getElementById(_ === "focus" ? "focusgraph" : "contextgraph") : null;
  }
  const X = () => U("context"), ce = () => U("focus"), Z = (_) => _ ? _.clientWidth : 0, I = (_) => _ ? _.clientHeight : 0, H = (_) => {
    _ && (_.innerHTML = "");
  };
  function G() {
    for (const _ of a)
      _[0] = new Date(_[0]), _[1] = new Date(_[1]), k || (k = _[0]), O = _[1], _[3] < m && (m = _[3]), _[3] > f && (f = _[3]), _[5] < m && (m = _[5]), _[5] > f && (f = _[5]);
  }
  function pe() {
    t && t(s, c);
  }
  function oe() {
    const _ = n;
    if (!_ || !_.scale || typeof _.scale.linear != "function") return;
    const M = X(), fe = Z(M), K = I(M);
    H(M);
    const ge = _.select(M).append("svg").attr("width", fe).attr("height", K), te = _.scale.linear().rangeRound([50, fe]).domain([k, O]), ie = _.scale.linear().rangeRound([0, K]).domain([f, m]), Y = [];
    let ae = null, be = 0;
    for (const W of a) {
      ae === null && (Y.push([te(s), ie(0)]), ae = ie(W[5]), Y.push([te(s), ae]));
      const he = te(W[1]);
      Y.push([he, ae !== null ? ae : ie(m)]), ae = ie(W[3]), Y.push([he, ae]), be = he;
    }
    Y.push([be, ie(0)]), Y.push([te(o), ie(0)]);
    const Ee = _.svg.line().x((W) => W[0]).y((W) => W[1]);
    ge.append("svg:path").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("stroke-width", 0).attr("d", Ee(Y)), S = _.svg.brush().x(te).extent([s, c]).on("brush", function() {
      if (S.empty())
        s = new Date(o.getTime()), c = new Date(i.getTime());
      else {
        const W = S.extent();
        s = new Date(W[0]), c = new Date(W[1]);
      }
      pe(), ee();
    });
    const De = ge.append("g").call(S);
    De.selectAll(".extent").attr("x", te(s)).attr("width", te(c) - te(s)).attr("y", K / 4).attr("fill", "gray").attr("opacity", 0.4).attr("height", K / 2), De.selectAll(".resize").append("rect").attr("width", 4).attr("fill", "gray").attr("transform", "translate(-2," + K / 4 + ")").attr("rx", 2).attr("ry", 2).attr("height", K / 2);
  }
  function ee(_ = null) {
    const M = n;
    if (!M || !M.scale || typeof M.scale.linear != "function") return;
    const fe = ce(), K = Z(fe), ge = I(fe), te = r;
    let ie = _;
    if (!ie && typeof window < "u" && window.jQuery)
      try {
        ie = window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || [];
      } catch {
        ie = [];
      }
    ie = ie || [], H(fe);
    const Y = M.select(fe).append("svg").attr("width", K).attr("height", ge).append("g").attr("transform", "translate(50,10)");
    Y.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", K - 50).attr("height", ge);
    const ae = M.scale.linear().rangeRound([0, K - 50]).domain([s, c]), be = M.scale.linear().rangeRound([0, ge - 30]).domain([f, m]), Ee = [];
    let De = null, W = 0;
    for (const h of a) {
      const A = ae(h[1]);
      De === null && (Ee.push([ae(s), be(0)]), De = be(h[5]), Ee.push([ae(s), De])), Ee.push([A, De !== null ? De : be(m)]), De = be(h[3]), Ee.push([A, De]), W = A;
    }
    Ee.push([W, be(0)]), Ee.push([ae(s), be(0)]);
    const he = M.svg.line().x((h) => h[0]).y((h) => h[1]);
    Y.append("svg:path").attr("stroke", "#E68BBA00").attr("stroke-width", 0).attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("clip-path", "url(#clip)").attr("d", he(Ee)), Y.selectAll("g").data(a).enter().append("rect").filter((h) => h[1] >= s && h[0] <= c).attr("x", (h) => ae(h[0])).attr("width", (h) => ae(h[1]) - ae(h[0])).attr("y", 0).attr("fill", "black").attr("height", ge - 20).attr("opacity", (h) => ie.includes("" + h[4]) ? 0.2 : 0).attr("clip-path", "url(#clip)").on("mouseenter", function(h) {
      if (typeof window < "u" && window.jQuery)
        try {
          window.jQuery("#grid").jqGrid("resetSelection"), h[4] && window.jQuery("#grid").jqGrid("setSelection", h[4], !1);
        } catch {
        }
      const A = typeof window < "u" && window.gettext || ((ne) => ne), B = typeof window < "u" ? window.datetimeformat : void 0, x = typeof window < "u" ? window.moment : null, R = (ne) => x ? x(ne).format(B) : String(ne), V = typeof window < "u" && window.interpolate || ((ne, ue) => ue.reduce((se, Te) => se.replace("%s", Te), ne));
      h[4] ? te && te.showTooltip(
        V(A("Between %s<br>and %s<br>the entry %s<br>sets value %s"), [
          R(h[0]),
          R(h[1]),
          h[4],
          h[5]
        ])
      ) : te && te.showTooltip(
        V(A("Between %s<br>and %s<br>the default value %s is set"), [
          R(h[0]),
          R(h[1]),
          h[5]
        ])
      );
    }).on("mouseleave", () => te && te.hideTooltip()).on("mousemove", () => te && te.moveTooltip());
    const v = M.svg.axis().scale(be).orient("left").ticks(4).tickFormat(M.format("s"));
    Y.append("g").attr("class", "y axis").call(v);
    const p = [], T = Math.max((c - s) / 10, 864e5);
    let d = new Date(s.getTime() + 864e5);
    for (; d < c; )
      d = new Date(d.getFullYear(), d.getMonth(), d.getDate()), p.push(d), d = new Date(d.getTime() + T);
    const D = M.svg.axis().scale(ae).orient("bottom").tickValues(p).tickFormat((h) => {
      const A = typeof window < "u" ? window.moment : null;
      return A ? A(new Date(h)).format(typeof window < "u" ? window.dateformat : void 0) : new Date(h).toLocaleDateString();
    });
    Y.append("g").attr("class", "x axis").attr("transform", "translate(0," + (ge - 30) + ")").call(D), C = M.behavior.zoom().x(ae).on("zoom", function() {
      const h = F.getTime() - g.getTime(), A = h / M.event.scale - h, B = 0;
      s = new Date(g.getTime() - A / 2 + B), c = new Date(F.getTime() + A / 2 + B), s < o && (s = new Date(o.getTime())), c > i && (c = new Date(i.getTime())), S.extent([s, c]), pe(), oe(), ee();
    }).on("zoomstart", function() {
      g = new Date(s.getTime()), F = new Date(c.getTime());
    }), Y.call(C);
  }
  function $() {
    oe(), ee();
  }
  return {
    // Vue-idiomatic mount: D3Chart passes the container element (or an object
    // { focus, context }). Classic pages keep calling init() with globals.
    mount(_, M = null, fe = null) {
      var ge, te;
      const K = fe || M;
      if (_ && (_.nodeType === 1 ? (P = ((ge = _.querySelector) == null ? void 0 : ge.call(_, "[data-d3-focus],#focusgraph")) || _, N = ((te = _.querySelector) == null ? void 0 : te.call(_, "[data-d3-context],#contextgraph")) || _, P === N && _.childElementCount > 1 && (P = _.children[0], N = _.children[1] || _)) : typeof _ == "object" && (_.focus && (P = _.focus), _.context && (N = _.context), _.focusEl && (P = _.focusEl), _.contextEl && (N = _.contextEl))), K && typeof K == "object" && (K.focus && (P = K.focus), K.context && (N = K.context), K.events)) {
        this.setEvents(K.events);
        return;
      }
      if (M && M.events) {
        this.setEvents(M.events);
        return;
      }
      $();
    },
    update(_) {
      _ && _.events ? this.setEvents(_.events) : $();
    },
    init(_, M, fe) {
      a = _ || [], o = M, i = fe, s = new Date(o.getTime()), c = new Date((o.getTime() + i.getTime()) / 2), m = 0, f = 0, k = null, O = null, G(), $(), pe(), y = () => $();
      try {
        typeof window < "u" && window.jQuery ? window.jQuery(window).resize(y) : typeof window < "u" && window.addEventListener("resize", y);
      } catch {
      }
    },
    drawFocus: ee,
    /** Replace the timeline after the data changed, keeping the view range. */
    setEvents(_) {
      a = _ || [], m = 0, f = 0, k = null, O = null, G(), $();
    },
    destroy(_ = null) {
      if (y) {
        try {
          typeof window < "u" && window.jQuery ? window.jQuery(window).off("resize", y) : window.removeEventListener("resize", y);
        } catch {
        }
        y = null;
      }
      try {
        ut(_ || P), ut(_ || N), _ || (ut(typeof document < "u" ? document.getElementById("focusgraph") : null), ut(typeof document < "u" ? document.getElementById("contextgraph") : null));
      } catch {
      }
      P = null, N = null;
    }
  };
}
const Il = { class: "row" }, zl = { class: "row" }, Hl = { key: 0 }, Wl = {
  class: "row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly",
  style: { "max-width": "1400px" }
}, Vl = { class: "col-auto d-flex align-items-center" }, Gl = { class: "d-inline-block me-3" }, Yl = ["disabled"], Jl = { class: "d-inline-block me-2" }, Ql = { class: "mt-1 help-block" }, Kl = { class: "d-inline-block me-2" }, Xl = { class: "mt-1 help-block" }, Zl = { class: "d-inline-block me-2" }, ed = { class: "mt-1 help-block" }, td = { class: "col-auto d-flex align-items-center" }, nd = ["id", "onUpdate:modelValue"], rd = { class: "mt-1 help-block" }, ad = { class: "col-auto d-flex align-items-center" }, od = { class: "d-inline-block ms-2 me-2" }, id = { class: "mt-1 help-block" }, sd = { class: "d-inline-block" }, ld = { class: "mt-1 help-block" }, dd = {
  __name: "CalendarDetailView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = $n(), r = Q(null), a = Q(null), o = Q(null), i = de(() => !!(t.meta.permissions && t.meta.permissions.hasaddperm)), s = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], c = Q(s.map(() => !0)), m = Q(""), f = Q(""), k = Q(""), O = Q("00:00:00"), S = Q("23:59:59");
    function C(I, H) {
      if (!I) return H;
      const G = new Date(typeof I == "string" ? I.replace(" ", "T") : I);
      return isNaN(G.getTime()) ? H : G;
    }
    function g(I) {
      const H = (G) => ("0" + G).slice(-2);
      return `${I.getFullYear()}-${H(I.getMonth() + 1)}-${H(I.getDate())}T00:00`;
    }
    function F(I, H) {
      m.value = g(I), f.value = g(H);
    }
    function y() {
      return {
        events: (t.meta.extra || {}).events || [],
        horizonStart: C(t.meta.report_startdate, /* @__PURE__ */ new Date()),
        horizonEnd: C(t.meta.report_enddate, /* @__PURE__ */ new Date())
      };
    }
    const { renderer: P, mount: N } = vr({
      el: r,
      autoResize: !1,
      enabled: !1,
      factory: ({ d3: I, graph: H }) => ql({
        t: q,
        onViewChange: F,
        d3: I,
        graph: H
      }),
      mountArgs: () => ({ focus: a.value, context: o.value }),
      prepare: (I) => {
        const H = y();
        I.init(H.events, H.horizonStart, H.horizonEnd);
      }
    });
    function U() {
      N();
    }
    function X() {
      var I;
      (I = P.value) == null || I.drawFocus();
    }
    async function ce() {
      try {
        const I = n.prefix || "", H = I && t.origin.startsWith(I) ? t.origin.slice(I.length) : t.origin, G = await on(`${H}?format=events`, {}, n);
        P.value && G && G.events && P.value.setEvents(G.events);
      } catch (I) {
        console.error("Failed to refresh calendar events", I);
      }
      window.jQuery && window.jQuery("#grid").trigger("reloadGrid");
    }
    async function Z() {
      if (!P.value) return;
      const I = t.meta.extra || {}, H = [
        {
          calendar: I.calendar,
          startdate: m.value,
          enddate: f.value,
          value: k.value,
          priority: I.minpriority,
          monday: c.value[0],
          tuesday: c.value[1],
          wednesday: c.value[2],
          thursday: c.value[3],
          friday: c.value[4],
          saturday: c.value[5],
          sunday: c.value[6],
          starttime: O.value,
          endtime: S.value
        }
      ];
      try {
        await on(
          "/api/input/calendarbucket/",
          { method: "POST", body: JSON.stringify(H), headers: { "Content-Type": "application/json" } },
          n
        ), await ce();
      } catch (G) {
        console.error("Failed to add calendar bucket", G);
      }
    }
    return (I, H) => (w(), Ne(E(An), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "save-callback": ce,
      onGridReady: U,
      onRowSelected: X
    }, {
      "before-table": Yt(() => [
        l("div", {
          ref_key: "chartHostEl",
          ref: r
        }, [
          l("div", Il, [
            l("div", {
              ref_key: "focusGraphEl",
              ref: a,
              "data-d3-focus": "",
              id: "focusgraph",
              style: { clear: "both", height: "210px", padding: "10px" }
            }, null, 512)
          ]),
          l("div", zl, [
            l("div", {
              ref_key: "contextGraphEl",
              ref: o,
              "data-d3-context": "",
              id: "contextgraph",
              style: { clear: "both", height: "50px", padding: "10px" }
            }, null, 512)
          ])
        ], 512),
        i.value ? (w(), b("form", Hl, [
          l("div", Wl, [
            l("div", Vl, [
              l("div", Gl, [
                l("button", {
                  type: "button",
                  class: "btn btn-primary d-block",
                  id: "add_button",
                  disabled: !k.value,
                  onClick: Z
                }, j(E(le)(E(q)("Add"))), 9, Yl)
              ]),
              l("div", Jl, [
                we(l("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_start_date",
                  "onUpdate:modelValue": H[0] || (H[0] = (G) => m.value = G)
                }, null, 512), [
                  [Ze, m.value]
                ]),
                l("div", Ql, j(E(le)(E(q)("start date"))), 1)
              ]),
              l("div", Kl, [
                we(l("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_end_date",
                  "onUpdate:modelValue": H[1] || (H[1] = (G) => f.value = G)
                }, null, 512), [
                  [Ze, f.value]
                ]),
                l("div", Xl, j(E(le)(E(q)("end date"))), 1)
              ]),
              l("div", Zl, [
                we(l("input", {
                  type: "number",
                  style: { width: "6em" },
                  class: "form-control d-inline",
                  id: "add_value",
                  "onUpdate:modelValue": H[2] || (H[2] = (G) => k.value = G)
                }, null, 512), [
                  [Ze, k.value]
                ]),
                l("div", ed, j(E(le)(E(q)("value"))), 1)
              ])
            ]),
            l("div", td, [
              (w(), b(me, null, xe(s, (G, pe) => l("div", {
                key: G,
                class: "d-inline-block",
                style: { "text-align": "center" }
              }, [
                we(l("input", {
                  class: "form-check-input",
                  type: "checkbox",
                  id: "add_" + G,
                  "onUpdate:modelValue": (oe) => c.value[pe] = oe
                }, null, 8, nd), [
                  [wr, c.value[pe]]
                ]),
                l("div", rd, " " + j(E(le)(E(q)(G))) + " ", 1)
              ])), 64))
            ]),
            l("div", ad, [
              l("div", od, [
                we(l("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_start_time",
                  "onUpdate:modelValue": H[3] || (H[3] = (G) => O.value = G)
                }, null, 512), [
                  [Ze, O.value]
                ]),
                l("div", id, j(E(le)(E(q)("start time"))), 1)
              ]),
              l("div", sd, [
                we(l("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_end_time",
                  "onUpdate:modelValue": H[4] || (H[4] = (G) => S.value = G)
                }, null, 512), [
                  [Ze, S.value]
                ]),
                l("div", ld, j(E(le)(E(q)("end time"))), 1)
              ])
            ])
          ])
        ])) : z("", !0)
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, ud = {
  key: 0,
  class: "text-center mt-5"
}, cd = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, pd = {
  __name: "CalendarDetailReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: a, reload: o, origin: i, search: s } = Jt(["calendardetail"]);
    return (c, m) => (w(), b("div", null, [
      E(n) ? (w(), b("div", ud, [...m[1] || (m[1] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : E(a) ? (w(), Ne(E(Qt), { key: 1 })) : E(r) ? (w(), b("div", cd, [
        J(j(E(q)("Failed to load this report.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: m[0] || (m[0] = ye((...f) => E(o) && E(o)(...f), ["prevent"]))
        }, j(E(q)("Retry")), 1)
      ])) : E(t) ? (w(), Ne(dd, {
        key: 3,
        meta: E(t),
        origin: E(i),
        search: E(s)
      }, null, 8, ["meta", "origin", "search"])) : z("", !0)
    ]));
  }
}, fd = { style: { "text-align": "center" } }, Mt = 150, md = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = Q(null);
    function n() {
      return typeof window > "u" ? 345 : Math.max(Mt, Math.min(345, window.innerHeight - 340));
    }
    function r() {
      return typeof window > "u" ? 1 / 0 : Math.max(Mt, window.innerHeight - 150);
    }
    const a = Q(n());
    let o = !1, i = 0, s = 0;
    function c(O) {
      o = !0, i = O.clientY, s = a.value;
      try {
        O.target.setPointerCapture(O.pointerId);
      } catch {
      }
      O.preventDefault();
    }
    function m(O) {
      if (!o) return;
      const S = s + (O.clientY - i);
      a.value = Math.max(Mt, Math.min(r(), S));
    }
    function f() {
      o = !1;
    }
    function k() {
      a.value > r() && (a.value = r());
    }
    return Vt(() => {
      window.addEventListener("pointermove", m), window.addEventListener("pointerup", f), window.addEventListener("resize", k);
    }), Gt(() => {
      window.removeEventListener("pointermove", m), window.removeEventListener("pointerup", f), window.removeEventListener("resize", k);
    }), (O, S) => (w(), Ne(E(An), {
      meta: e.meta,
      origin: e.origin,
      search: e.search
    }, {
      "before-table": Yt(() => [
        l("div", {
          ref_key: "graphHost",
          ref: t,
          "data-d3-path": "",
          id: "svggraph",
          style: Me({ clear: "both", height: a.value + "px", overflow: "hidden" })
        }, null, 4),
        l("div", fd, [
          l("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: c
          }, null, 32)
        ]),
        S[0] || (S[0] = l("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, hd = {
  key: 0,
  class: "text-center mt-5"
}, wd = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, gd = {
  __name: "PathReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: a, reload: o, origin: i, search: s } = Jt(["path"]);
    return (c, m) => (w(), b("div", null, [
      E(n) ? (w(), b("div", hd, [...m[1] || (m[1] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : E(a) ? (w(), Ne(E(Qt), { key: 1 })) : E(r) ? (w(), b("div", wd, [
        J(j(E(q)("Failed to load this report.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: m[0] || (m[0] = ye((...f) => E(o) && E(o)(...f), ["prevent"]))
        }, j(E(q)("Retry")), 1)
      ])) : E(t) ? (w(), Ne(md, {
        key: 3,
        meta: E(t),
        origin: E(i),
        search: E(s)
      }, null, 8, ["meta", "origin", "search"])) : z("", !0)
    ]));
  }
}, ve = (e, t, n) => ({
  path: e,
  name: t,
  component: kr,
  meta: { app: "input", reportKey: n }
}), re = (e, t, n) => ({
  path: e,
  name: t,
  component: Ul,
  meta: { app: "input", reportKey: n }
}), Le = (e, t, n) => ({
  path: e,
  name: t,
  component: gd,
  meta: { app: "input", reportKey: n }
}), yd = [
  // Master data grids.
  ve("/data/input/buffer/", "input-buffer-list", "freppledb.input.views.inventory.BufferList"),
  ve("/data/input/calendar/", "input-calendar-list", "freppledb.input.views.manufacturing.CalendarList"),
  ve("/data/input/calendarbucket/", "input-calendarbucket-list", "freppledb.input.views.manufacturing.CalendarBucketList"),
  ve("/data/input/customer/", "input-customer-list", "freppledb.input.views.sales.CustomerList"),
  ve("/data/input/deliveryorder/", "input-deliveryorder-list", "freppledb.input.views.sales.DeliveryOrderList"),
  ve("/data/input/demand/", "input-demand-list", "freppledb.input.views.sales.DemandList"),
  ve("/data/input/item/", "input-item-list", "freppledb.input.views.sales.ItemList"),
  ve("/data/input/itemdistribution/", "input-itemdistribution-list", "freppledb.input.views.inventory.ItemDistributionList"),
  ve("/data/input/itemsupplier/", "input-itemsupplier-list", "freppledb.input.views.purchasing.ItemSupplierList"),
  ve("/data/input/location/", "input-location-list", "freppledb.input.views.sales.LocationList"),
  ve("/data/input/operation/", "input-operation-list", "freppledb.input.views.manufacturing.OperationList"),
  ve("/data/input/operationdependency/", "input-operationdependency-list", "freppledb.input.views.manufacturing.OperationDependencyList"),
  ve("/data/input/operationmaterial/", "input-operationmaterial-list", "freppledb.input.views.manufacturing.OperationMaterialList"),
  ve("/data/input/operationresource/", "input-operationresource-list", "freppledb.input.views.manufacturing.OperationResourceList"),
  ve("/data/input/resourceskill/", "input-resourceskill-list", "freppledb.input.views.capacity.ResourceSkillList"),
  ve("/data/input/setupmatrix/", "input-setupmatrix-list", "freppledb.input.views.capacity.SetupMatrixList"),
  ve("/data/input/setuprule/", "input-setuprule-list", "freppledb.input.views.capacity.SetupRuleList"),
  ve("/data/input/skill/", "input-skill-list", "freppledb.input.views.capacity.SkillList"),
  ve("/data/input/supplier/", "input-supplier-list", "freppledb.input.views.purchasing.SupplierList"),
  ve("/data/input/deliveryorder/item/:name(.+)/", "input-deliveryorder-item", "freppledb.input.views.sales.DeliveryOrderList"),
  ve("/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-deliveryorder-consumed", "freppledb.input.views.sales.DeliveryOrderList"),
  ve("/data/input/resource/", "input-resource-list", "freppledb.input.views.capacity.ResourceList"),
  // Work orders.
  re("/data/input/workorder/", "input-workorder-list", "freppledb.input.views.manufacturing.WorkOrderList"),
  re("/data/input/workorder/item/:name(.+)/", "input-workorder-item", "freppledb.input.views.manufacturing.WorkOrderList"),
  re("/data/input/workorder/location/:name(.+)/", "input-workorder-location", "freppledb.input.views.manufacturing.WorkOrderList"),
  re("/data/input/workorder/operation/:name(.+)/", "input-workorder-operation", "freppledb.input.views.manufacturing.WorkOrderList"),
  re("/data/input/workorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-workorder-consumed", "freppledb.input.views.manufacturing.WorkOrderList"),
  re("/data/input/workorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-workorder-produced", "freppledb.input.views.manufacturing.WorkOrderList"),
  re("/data/input/workorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-workorder-operationplanmaterial", "freppledb.input.views.manufacturing.WorkOrderList"),
  // Purchase orders.
  re("/data/input/purchaseorder/", "input-purchaseorder-list", "freppledb.input.views.purchasing.PurchaseOrderList"),
  re("/data/input/purchaseorder/item/:name(.+)/", "input-purchaseorder-item", "freppledb.input.views.purchasing.PurchaseOrderList"),
  re("/data/input/purchaseorder/location/:name(.+)/", "input-purchaseorder-location", "freppledb.input.views.purchasing.PurchaseOrderList"),
  re("/data/input/purchaseorder/supplier/:name(.+)/", "input-purchaseorder-supplier", "freppledb.input.views.purchasing.PurchaseOrderList"),
  re("/data/input/purchaseorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-purchaseorder-produced", "freppledb.input.views.purchasing.PurchaseOrderList"),
  re("/data/input/purchaseorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-purchaseorder-operationplanmaterial", "freppledb.input.views.purchasing.PurchaseOrderList"),
  // Manufacturing orders.
  re("/data/input/manufacturingorder/", "input-manufacturingorder-list", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  re("/data/input/manufacturingorder/item/:name(.+)/", "input-manufacturingorder-item", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  re("/data/input/manufacturingorder/location/:name(.+)/", "input-manufacturingorder-location", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  re("/data/input/manufacturingorder/operation/:name(.+)/", "input-manufacturingorder-operation", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  re("/data/input/manufacturingorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-manufacturingorder-consumed", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  re("/data/input/manufacturingorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-manufacturingorder-produced", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  re("/data/input/manufacturingorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-manufacturingorder-operationplanmaterial", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  // Distribution orders.
  re("/data/input/distributionorder/", "input-distributionorder-list", "freppledb.input.views.inventory.DistributionOrderList"),
  re("/data/input/distributionorder/item/:name(.+)/", "input-distributionorder-item", "freppledb.input.views.inventory.DistributionOrderList"),
  re("/data/input/distributionorder/location/:name(.+)/in/", "input-distributionorder-location-in", "freppledb.input.views.inventory.DistributionOrderList"),
  re("/data/input/distributionorder/location/:name(.+)/out/", "input-distributionorder-location-out", "freppledb.input.views.inventory.DistributionOrderList"),
  re("/data/input/distributionorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-distributionorder-consumed", "freppledb.input.views.inventory.DistributionOrderList"),
  re("/data/input/distributionorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-distributionorder-produced", "freppledb.input.views.inventory.DistributionOrderList"),
  re("/data/input/distributionorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-distributionorder-operationplanmaterial", "freppledb.input.views.inventory.DistributionOrderList"),
  // Operationplan detail screens.
  re("/data/input/operationplanmaterial/", "input-operationplanmaterial-list", "freppledb.input.views.inventory.InventoryDetail"),
  re("/data/input/operationplanmaterial/buffer/:name(.+)/", "input-operationplanmaterial-buffer", "freppledb.input.views.inventory.InventoryDetail"),
  re("/data/input/operationplanmaterial/item/:name(.+)/", "input-operationplanmaterial-item", "freppledb.input.views.inventory.InventoryDetail"),
  re("/data/input/operationplanresource/", "input-operationplanresource-list", "freppledb.input.views.capacity.ResourceDetail"),
  re("/data/input/operationplanresource/resource/:name(.+)/", "input-operationplanresource-resource", "freppledb.input.views.capacity.ResourceDetail"),
  // The calendar detail screen.
  {
    path: "/data/input/calendardetail/:name(.+)/",
    name: "input-calendardetail",
    component: pd,
    meta: { app: "input", reportKey: "freppledb.input.views.manufacturing.CalendarDetail" }
  },
  // Supply path (upstream) and where-used (downstream) trees.
  Le("/supplypath/buffer/:name(.+)/", "input-supplypath-buffer", "freppledb.input.views.utils.UpstreamBufferPath"),
  Le("/supplypath/demand/:name(.+)/", "input-supplypath-demand", "freppledb.input.views.utils.UpstreamDemandPath"),
  Le("/supplypath/item/:name(.+)/", "input-supplypath-item", "freppledb.input.views.utils.UpstreamItemPath"),
  Le("/supplypath/operation/:name(.+)/", "input-supplypath-operation", "freppledb.input.views.utils.UpstreamOperationPath"),
  Le("/supplypath/resource/:name(.+)/", "input-supplypath-resource", "freppledb.input.views.utils.UpstreamResourcePath"),
  Le("/whereused/buffer/:name(.+)/", "input-whereused-buffer", "freppledb.input.views.utils.DownstreamBufferPath"),
  Le("/whereused/item/:name(.+)/", "input-whereused-item", "freppledb.input.views.utils.DownstreamItemPath"),
  Le("/whereused/operation/:name(.+)/", "input-whereused-operation", "freppledb.input.views.utils.DownstreamOperationPath"),
  Le("/whereused/resource/:name(.+)/", "input-whereused-resource", "freppledb.input.views.utils.DownstreamResourcePath")
], bd = "/spa/api/input/context/", zd = { app: "input", routes: yd, contextPath: bd };
export {
  bd as contextPath,
  zd as default,
  yd as routes
};
