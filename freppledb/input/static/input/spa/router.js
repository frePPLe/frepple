import { reactive as fr, ref as ee, toValue as Mt, computed as ae, openBlock as g, createElementBlock as b, normalizeClass as ve, Fragment as he, toDisplayString as $, createCommentVNode as W, normalizeStyle as Ve, createElementVNode as l, createTextVNode as J, renderList as De, withModifiers as be, createVNode as xe, unref as k, watch as Bt, onMounted as Cn, onBeforeUnmount as Wt, withDirectives as me, vShow as tn, nextTick as mr, resolveDirective as hr, createBlock as Le, withCtx as Pn, vModelText as Ke, vModelCheckbox as wr } from "vue";
import { useRoute as gr } from "vue-router";
import { publishPreferences as yr, t as I, useSpaStore as Tn, capfirst as re, useReportScreen as Vt, NotFound as Gt, useD3 as br, FreppleGrid as $n, apiFetch as nn, GridReportView as vr } from "@spa";
const kr = "operationplan:mount-request", _r = "operationplan:mounted", Sr = "operationplan:unmount-request", Er = "operationplan:unmounted";
function rn(e, t, n = {}, r = 8e3) {
  return new Promise((a, o) => {
    const i = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let s = null;
    function c(m) {
      const h = m && m.detail ? m.detail : {};
      h.requestId === i && (s && clearTimeout(s), document.removeEventListener(t, c), h.ok ? a(h) : o(new Error(h.error || `operationplan widget ${e} failed`)));
    }
    document.addEventListener(t, c), s = setTimeout(() => {
      document.removeEventListener(t, c), o(new Error(`operationplan widget ${e} timed out`));
    }, r), document.dispatchEvent(new CustomEvent(e, { detail: { ...n, requestId: i } }));
  });
}
const Ge = fr({
  dirty: {}
});
function Xe(e) {
  return String(e).padStart(2, "0");
}
function Dr(e) {
  const t = e instanceof Date ? e : new Date(e);
  return `${t.getFullYear()}-${Xe(t.getMonth() + 1)}-${Xe(t.getDate())} ${Xe(t.getHours())}:${Xe(t.getMinutes())}:${Xe(t.getSeconds())}`;
}
function Or(e, t, n, r = {}) {
  if (!e || !t) return;
  const a = n instanceof Date ? Dr(n) : n, o = Ge.dirty[e] || { id: e };
  r.hasOperationplanReference && (o.operationplan__reference = e), o[t] = a, Ge.dirty[e] = o;
}
function an() {
  Ge.dirty = {};
}
function xr() {
  return Object.values(Ge.dirty);
}
function Rr() {
  return Object.keys(Ge.dirty).length > 0;
}
const Cr = [
  { src: "/static/common/src/preferencesService.js" },
  { src: "/static/common/src/favoritesService.js" },
  // The widget is an ES module build: as a module it keeps its top-level
  // bindings private (a classic script leaks them as globals).
  { src: "/static/input/main.js", module: !0 },
  { src: "/static/js/frepple-favoritedetails.min.js" }
];
function Pr(e, t = !1) {
  return new Promise((n, r) => {
    if (document.querySelector(`script[data-spa-op="${e}"]`)) {
      n();
      return;
    }
    const o = document.createElement("script");
    t && (o.type = "module"), o.src = e, o.dataset.spaOp = e, o.onload = () => n(), o.onerror = () => r(new Error(`failed to load ${e}`)), document.head.appendChild(o);
  });
}
function Tr({ meta: e, origin: t, store: n, t: r }) {
  let a = "table";
  const o = ee("table");
  let i = "duration", s = "asc", c = null, m = null, h = !1;
  const _ = ee("idle"), O = ee(null);
  let E = 0;
  const P = e.extra && e.extra.proxied ? `/svc/${n.database}/` : `${location.protocol}//${e.extra && e.extra.port}/`, w = e.extra && e.extra.token || "";
  let N = e.filters || void 0, v = N;
  const x = e.report || {}, F = e.permissions || {}, B = !!(x.editable && F.haschangeperm);
  function te() {
    window.reportkey = e.reportkey, yr(e), window.initialfilter = N, window.default_sort = e.default_sort || "", window.currency = "", window.editable = B, window.service_url = P, window.svc_url = P, window.operationplanChanges = {}, window.isDataSaved = !1, window.mode = a, window.service_token = w, window.groupingcfg = e.extra && e.extra.groupingcfg || null, window.groupBy = e.extra && e.extra.groupBy || null, window.default_operationplan_type = e.extra && e.extra.default_operationplan_type || null, window.language = n.language, window.currentdate = e.extra && e.extra.currentdate, window.actions = {};
    for (const f of e.actions || [])
      try {
        window.actions[f.name] = new Function(f.function);
      } catch {
      }
    let d = null;
    try {
      d = new URLSearchParams(t.search || "").get("mode");
    } catch {
    }
    d && ["table", "kanban", "calendarmonth", "calendarweek", "calendarday"].includes(d) ? a = d : (a = e.preferences && e.preferences.mode || "table", a === "gantt" && (a = "table")), i = e.preferences && e.preferences.calendarmode || x.calendarmode || "duration", c = e.preferences && e.preferences.grouping || null, s = e.preferences && e.preferences.groupingdir || "asc", window.mode = a, o.value = a;
  }
  function de(d, f) {
    return !d || !d.trim() ? f : new Function("return [" + d + "];")();
  }
  function U() {
    const d = t.search && t.search.length > 0;
    return t.path + t.prefix + (t.search || "") + (d ? "&format=json" : "?format=json");
  }
  function V(d) {
    for (const f of ["#gridmode", "#kanbanmode", "#calendarmode"])
      window.jQuery(f).removeClass("active");
    window.jQuery(`#${d}`).addClass("active");
  }
  function G(d) {
    window.__spaOpMode = d;
  }
  let fe = [];
  function K(d, f) {
    const D = document.getElementById("app"), T = { detail: f };
    if (_.value === "ready" && D) {
      D.dispatchEvent(new CustomEvent(d, T));
      return;
    }
    fe.push({ name: d, payload: T });
  }
  function Ce() {
    const d = document.getElementById("app");
    if (d)
      for (; fe.length; ) {
        const f = fe.shift();
        d.dispatchEvent(new CustomEvent(f.name, f.payload));
      }
  }
  function _e(d, f) {
    K("attemptModeChange", { mode: d, modeChangeFunction: f });
  }
  function Q(d, f) {
    window.preferences.height = Math.floor(window.jQuery("#content-main").height()), a = d, window.mode = d, window.preferences.mode = d, o.value = d, K("setMode", { mode: d }), G(d), V(f), window.grid.saveColumnConfiguration();
  }
  function C() {
    const d = window.jQuery, f = d("#grid").jqGrid && d("#grid").jqGrid("getDataIDs") || [], D = window.upload.selectedReferences || [];
    return D.length === 0 ? window.upload.selectedRows = [] : window.upload.selectedRows = f.filter((T) => {
      const M = d("#grid").getRowData(T);
      return D.includes(M.operationplan__reference);
    }), window.upload.selectedRows;
  }
  window.getVisibleSelectedIds = C;
  function z(d, f, D) {
    const T = window.jQuery;
    T("#" + d).removeClass("edited").addClass("edited");
    const M = f.includes("__") ? f.substring(f.lastIndexOf("__") + 2) : f;
    if (M === "startdate" || M === "enddate" || M === "quantity" || M === "quantity_completed" || M === "remark" || M === "status" && ["proposed", "approved", "confirmed", "completed", "closed"].indexOf(D) > -1) {
      let j = M;
      const S = T("#grid").jqGrid("getGridParam", "colModel") || [];
      let L = null;
      const ne = "operationplan__" + M;
      for (const pe of S)
        if (pe.name === f) {
          j = f, L = f;
          break;
        }
      if (!L)
        for (const pe of S) {
          if (pe.name === ne) {
            L = ne;
            break;
          }
          pe.name === M && (L = M);
        }
      L && (j = L), T("#grid").jqGrid("setCell", d, j, D, "dirty-cell"), T("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
    }
  }
  window.displayongrid = z;
  function R(d, f) {
    const D = window.jQuery, T = f && f.height ? f.height() : D("#content-main").height();
    D("#grid").setGridWidth(D("#content-main").width()), D("#grid").setGridHeight(T - 60), D(".column-body").removeClass("d-none").css("height", T - 60);
  }
  window.setHeights = R;
  function H() {
    const d = window.jQuery, f = {
      height: Math.floor(d("#content-main").height()),
      width: Math.floor(d("#fields").width() || 0),
      mode: a,
      calendarmode: i,
      columns: window.preferences && window.preferences.columns || void 0,
      grouping: c,
      groupingdir: s,
      detailwidth: Math.floor(d("#detailspanel").width() || 0),
      widgets: window.preferences && window.preferences.widgets !== void 0 ? window.preferences.widgets : void 0
    }, D = document.getElementById("app");
    if (D)
      try {
        const T = new CustomEvent("collect-preferences", { detail: f });
        D.dispatchEvent(T);
        const M = T.detail;
        M && typeof M == "object" && Object.assign(f, M);
      } catch (T) {
        console.warn("Failed to collect preferences from Vue", T);
      }
    return f;
  }
  window.extraPreference = H;
  function we(d) {
    return v = d, N = d, !!(window.preferences && window.preferences.mode === "kanban" || window.preferences && window.preferences.mode && window.preferences.mode.startsWith("calendar"));
  }
  window.extraSearchUpdate = we;
  function X() {
    const d = window.jQuery;
    if (a === "kanban" || String(a).startsWith("calendar")) {
      N = v;
      return;
    }
    const f = d("#grid").getChangedCells("dirty");
    for (const D of f) {
      const T = d("#grid").jqGrid("getCell", D.id, "operationplan__reference");
      T && (D.operationplan__reference = T);
    }
    return f;
  }
  window.getDirtyData = X;
  function ue(d, f) {
    const D = window.jQuery;
    D.ajax({
      url: P + "operationplan/",
      data: JSON.stringify(d),
      type: "POST",
      headers: { Authorization: "Bearer " + w },
      contentType: "application/json",
      success: function() {
        K("triggerUndo", { execute: "undo" }), window.upload.undo(), D("#save i").addClass("hidden"), D(".ng-dirty").removeClass("ng-dirty"), typeof f < "u" && f(), window.isDataSaved = !0, a === "table" && D("#grid").jqGrid("setGridParam", { datatype: "json" }).trigger("reloadGrid");
      },
      error: window.ajaxerror
    }), window.operationplanChanges = {};
  }
  window.saveData = ue;
  function q() {
    const d = window.jQuery, f = x.editable && x.multiselect && !e.is_popup && F.hasaddperm, D = {
      url: U(),
      datatype: a === "table" ? "json" : "local",
      jsonReader: { repeatitems: !1 },
      colModel: de(e.colmodel, []),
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
      onPaging: (T) => window.grid.saveColumnConfiguration(T),
      resizeStop: () => window.grid.saveColumnConfiguration(),
      autowidth: !0,
      shrinkToFit: !1,
      height: x.height ? x.height : Math.max(150, d(window).height() - d("#grid").offset().top - (x.heightmargin || 85)),
      onSelectRow: function(T, M) {
        const j = d("#grid").getRowData(T), S = j.operationplan__reference ? j.operationplan__reference : T, ne = (d("#grid").jqGrid("getGridParam", "selarrrow") || []).filter((ge) => String(ge) !== "cb"), pe = ne.map((ge) => {
          const ie = d("#grid").getRowData(ge);
          return ie && ie.operationplan__reference ? ie.operationplan__reference : ge;
        });
        K("singleSelect", {
          execute: "displayInfo",
          reference: S,
          status: M,
          selectedRows: ne,
          selectedReferences: pe
        }), window.upload.selectedRows = ne, window.upload.selectedReferences = pe;
      },
      onSelectAll: function(T, M) {
        K("allSelect", { execute: "displayInfo", status: M, selectedRows: T }), d("#actions1").prop("disabled", !M);
        const j = d("#grid").jqGrid("getGridParam", "selarrrow") || [];
        window.upload.selectedRows = j.filter((S) => S.id !== "cb"), window.upload.selectedReferences = window.upload.selectedRows.map((S) => d("#grid").getRowData(S).operationplan__reference || S);
      },
      afterSaveCell: function(T, M, j) {
        const S = d("#grid").getRowData(T), L = S.operationplan__reference ? S.operationplan__reference : T;
        K("displayonpanel", { rowid: T, reference: L, field: M, value: j }), window.isDataSaved = !1;
      },
      multiboxonly: !1,
      loadComplete: function(T) {
        oe();
      }
    };
    return B && (D.cellEdit = !0, D.cellsubmit = "clientArray", D.editurl = t.path + t.prefix, D.afterEditCell = window.grid.afterEditCell, D.beforeSaveCell = window.upload.select), f && (D.multiselect = !0, D.noCellSelection = !0, D.formatCell = function(T, M, j, S, L) {
      return window.editrow = S, window.editcol = L, j;
    }), e.filters && (D.postData = { filters: JSON.stringify(e.filters) }), D;
  }
  function oe(d) {
    const f = window.jQuery, D = C(), T = Object.keys(window.operationplanChanges || {});
    if (T.length > 0) {
      for (const S of T)
        if (D.includes(S))
          for (const L of Object.keys(window.operationplanChanges[S]))
            try {
              const ne = f("#grid").jqGrid("getGridParam", "selarrrow") || [];
              let pe = S;
              const ge = ne.find(
                (ie) => String(ie) === String(S) || f("#grid").jqGrid("getCell", ie, "operationplan__reference") === S
              );
              ge && (pe = ge), z(pe, L, window.operationplanChanges[S][L]);
            } catch {
            }
    }
    f("#curerror").html(""), C().forEach((S) => f("#grid").jqGrid("setSelection", S, !1));
    const M = C()[0];
    M && f("#" + M).length && f("#grid").closest(".ui-jqgrid-bdiv").scrollTop(f("#" + M).position().top);
    const j = C()[0];
    if (C().length === 1) {
      const S = f("#grid").getRowData(j), L = S.operationplan__reference ? S.operationplan__reference : j;
      K("displayonpanel", S), K("singleSelect", {
        execute: "displayInfo",
        reference: L,
        selectedRows: [j],
        selectedReferences: [L]
      });
    } else if (C().length > 1) {
      const S = [];
      for (const L of C()) S.push(f("#grid").getRowData(L));
      K("processAggregatedInfo", {
        selectiondata: S,
        colModel: f("#grid").jqGrid("getGridParam", "colModel")
      });
    } else
      K("allSelect", { execute: "displayInfo", status: !1, selectedRows: [] });
  }
  function ce() {
    const d = window.jQuery;
    d("#grid").jqGrid(q()), x.frozenColumns > 0 && d("#grid").jqGrid("setFrozenColumns"), B && d("th").bindFirst("click", window.upload.validateSort), e.filters && window.grid.getFilterGroup(d("#grid"), e.filters, !0, d("#curfilter")), d("#grid").jqGrid("setGridParam", { singleSelectClickMode: "selectonly" });
  }
  function se() {
    return window.kanban_card_template_promise = fetch(`${n.prefix}/input/kanbancard.html/`, {
      credentials: "same-origin"
    }).then((d) => d.ok ? d.text() : "").then((d) => {
      const f = d.replace(/\{%\s*verbatim\s*%\}/g, "").replace(/\{%\s*endverbatim\s*%\}/g, "");
      return window.kanban_card_template = f, f;
    }).catch(() => ""), window.kanban_card_template_promise;
  }
  async function Ee() {
    const d = window.jQuery;
    if (h || !d) return;
    h = !0;
    const f = ++E;
    te(), await se(), _.value = "loading", O.value = null;
    try {
      await Promise.all(
        Cr.map((D) => Pr(D.src, D.module))
      );
    } catch (D) {
      if (f !== E) return;
      _.value = "error", O.value = D && D.message || String(D), h = !1;
      return;
    }
    if (f === E) {
      try {
        await rn(kr, _r, { target: document.getElementById("app") });
      } catch (D) {
        if (f !== E) return;
        _.value = "error", O.value = D && D.message || "Detail panel failed to load", h = !1;
        return;
      }
      if (f === E) {
        if (_.value = "ready", O.value = null, Ce(), ce(), window.preferences && window.preferences.height) {
          const D = Math.max(150, Math.floor(window.preferences.height));
          d("#content-main").css("height", D + "px"), setTimeout(R, 100);
        }
        le(), V(a === "table" ? "gridmode" : a === "kanban" ? "kanbanmode" : "calendarmode"), G(a);
        try {
          d("#content-main").resizable({
            handleSelector: "#resize-handle",
            resizeWidth: !1,
            resizeHeight: !0,
            onDrag: R,
            onDragEnd: function() {
              typeof window.preferences < "u" && (window.preferences.height = Math.floor(d("#content-main").height())), window.grid && typeof window.grid.saveColumnConfiguration == "function" && window.grid.saveColumnConfiguration();
            }
          });
        } catch (D) {
          console.warn("Failed to bind resizable", D);
        }
        window.addEventListener("resize", y);
      }
    }
  }
  function Y(d) {
    return String(d).startsWith("calendar");
  }
  function le() {
    const d = window.jQuery;
    d("#gridmode").off("click").on(
      "click",
      () => _e("table", () => Q("table", "gridmode"))
    ), d("#kanbanmode").off("click").on(
      "click",
      () => _e("kanban", () => Q("kanban", "kanbanmode"))
    ), d("#calendarmonth").off("click").on(
      "click",
      () => _e("calendarmonth", () => Q("calendarmonth", "calendarmode"))
    ), d("#calendarweek").off("click").on(
      "click",
      () => _e("calendarweek", () => Q("calendarweek", "calendarmode"))
    ), d("#calendarday").off("click").on(
      "click",
      () => _e("calendarday", () => Q("calendarday", "calendarmode"))
    ), d("#save").off("click").on("click", (f) => {
      f.stopImmediatePropagation(), a === "kanban" ? K("triggerSave", { execute: "triggerSave" }) : Y(a) ? Rr() && (d("#save i").removeClass("d-none").addClass("d-inline"), window.saveData(xr(), () => {
        an(), d("#save i").addClass("d-none"), d("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload"));
      })) : window.upload.save();
    }), d("#undo").off("click").on("click", () => {
      if (Y(a)) {
        an(), d("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload")), K("triggerUndo", { execute: "undo" });
        return;
      }
      K("triggerUndo", { execute: "undo" }), window.upload.undo();
    }), d("#actionsul li a, button#actions1").off("click").on("click", function(f) {
      let D = d(this).attr("name") || d(this).prop("name");
      D || (D = d(this).parent().attr("name") || d(this).parent().prop("name")), !D && d("#actions").length && (D = d("#actions").val()), (a === "kanban" || String(a).startsWith("calendar")) && D === "erp_incr_export" ? K("triggerERPExport", { mode: a }) : D && (K("refreshStatus", { execute: "refreshStatus", status: D }), a === "table" && (d("#actions1 span").text(d(this).text()), d("#actions").val(D), window.grid.runAction(D))), f.stopImmediatePropagation(), f.preventDefault();
    }), d("#zoomin").on("click", () => window.zoom && window.zoom(0.5)), d("#zoomout").on("click", () => window.zoom && window.zoom(2));
  }
  function y() {
    const d = window.jQuery;
    if (a === "kanban" || String(a).startsWith("calendar")) {
      const f = d("#workarea").width() - d("#detailspanel").width() - d("#resize-handle").parent().width();
      d("#grid").setGridWidth(f), d("#kanban").css("width", f - 25);
    } else a === "table" && d("#grid").setGridWidth(d("#content-main").width());
  }
  async function p() {
    const d = window.jQuery;
    if (++E, _.value = "idle", fe = [], !!d) {
      window.removeEventListener("resize", y), clearTimeout(m);
      try {
        await rn(Sr, Er, {}, 2e3);
      } catch {
      }
      try {
        d("#content-main").data && d("#content-main").data("resizable") && d("#content-main").resizable("destroy");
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
      window.extraPreference && delete window.extraPreference, window.extraSearchUpdate && delete window.extraSearchUpdate, window.setHeights && delete window.setHeights, window.reportkey = void 0, h = !1;
    }
  }
  return { init: Ee, destroy: p, mode: o, editable: B, getDirtyData: X, widgetStatus: _, widgetError: O };
}
function An(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: $r } = Object.prototype, { getPrototypeOf: je } = Object, { iterator: at, toStringTag: Ln } = Symbol, nt = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), Nn = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), jn = (e, t, n) => e === Object.prototype || !n && t === null, Ar = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const t = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every((n) => {
    if (Nn(n))
      return !1;
    const r = Object.getOwnPropertyDescriptor(e, n);
    return !!r && r.configurable && r.writable === !0;
  });
}, rt = (e, t) => {
  let n = e;
  const r = [];
  for (; n != null; ) {
    if (r.indexOf(n) !== -1)
      return !1;
    r.push(n);
    const a = je(n);
    if (jn(n, a, n === e))
      return !1;
    if (nt(n, t))
      return !0;
    n = a;
  }
  return !1;
}, Lr = (e, t) => e != null && rt(e, t) ? e[t] : void 0, Nr = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const t = je(e);
  if (t === null && Ar(e))
    return e;
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), a = [];
  let o = e;
  for (; o != null && a.indexOf(o) === -1; ) {
    a.push(o);
    const i = o === e ? t : je(o);
    if (jn(o, i, o === e))
      break;
    const s = Object.getOwnPropertyNames(o);
    Object.getOwnPropertySymbols && s.push(...Object.getOwnPropertySymbols(o));
    for (const c of s)
      Nn(c) || nt(r, c) || (n[c] = e[c], r[c] = !0);
    o = i;
  }
  return n;
}, Yt = /* @__PURE__ */ ((e) => (t) => {
  const n = $r.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), $e = (e) => (e = e.toLowerCase(), (t) => Yt(t) === e), bt = (e) => (t) => typeof t === e, { isArray: Ue } = Array, qe = bt("undefined");
function Ye(e) {
  return e !== null && !qe(e) && e.constructor !== null && !qe(e.constructor) && Pe(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Fn = $e("ArrayBuffer");
function jr(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Fn(e.buffer), t;
}
const Fr = bt("string"), Pe = bt("function"), Mn = bt("number"), Je = (e) => e !== null && typeof e == "object", Mr = (e) => e === !0 || e === !1, ct = (e) => {
  if (!Je(e))
    return !1;
  const t = je(e);
  return (t === null || t === Object.prototype || je(t) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !rt(e, Ln) && !rt(e, at);
}, Br = (e) => {
  if (!Je(e) || Ye(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Ur = $e("Date"), qr = $e("File"), Ir = (e) => !!(e && typeof e.uri < "u"), zr = (e) => e && typeof e.getParts < "u", Hr = $e("Blob"), Wr = $e("FileList"), Vr = $e("Set"), Gr = (e) => Je(e) && Pe(e.pipe);
function Yr() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const on = Yr(), sn = typeof on.FormData < "u" ? on.FormData : void 0, Jr = (e) => {
  if (!e) return !1;
  if (sn && e instanceof sn) return !0;
  const t = je(e);
  if (!t || t === Object.prototype || !Pe(e.append)) return !1;
  const n = Yt(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && Pe(e.toString) && e.toString() === "[object FormData]";
}, Qr = $e("URLSearchParams"), [Kr, Xr, Zr, ea] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map($e), ta = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function ot(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, a;
  if (typeof e != "object" && (e = [e]), Ue(e))
    for (r = 0, a = e.length; r < a; r++)
      t.call(null, e[r], r, e);
  else {
    if (Ye(e))
      return;
    const o = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = o.length;
    let s;
    for (r = 0; r < i; r++)
      s = o[r], t.call(null, e[s], s, e);
  }
}
function Bn(e, t) {
  if (Ye(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, a;
  for (; r-- > 0; )
    if (a = n[r], t === a.toLowerCase())
      return a;
  return null;
}
const Me = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Un = (e) => !qe(e) && e !== Me;
function Ut(...e) {
  const { caseless: t, skipUndefined: n } = Un(this) && this || {}, r = {}, a = (o, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype")
      return;
    const s = t && typeof i == "string" && Bn(r, i) || i, c = nt(r, s) ? r[s] : void 0;
    ct(c) && ct(o) ? r[s] = Ut(c, o) : ct(o) ? r[s] = Ut({}, o) : Ue(o) ? r[s] = o.slice() : (!n || !qe(o)) && (r[s] = o);
  };
  for (let o = 0, i = e.length; o < i; o++) {
    const s = e[o];
    if (!s || Ye(s) || (ot(s, a), typeof s != "object" || Ue(s)))
      continue;
    const c = Object.getOwnPropertySymbols(s);
    for (let m = 0; m < c.length; m++) {
      const h = c[m];
      fa.call(s, h) && a(s[h], h);
    }
  }
  return r;
}
const na = (e, t, n, { allOwnKeys: r } = {}) => (ot(
  t,
  (a, o) => {
    n && Pe(a) ? Object.defineProperty(e, o, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: An(a, n),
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
), e), ra = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), aa = (e, t, n, r) => {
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
}, oa = (e, t, n, r) => {
  let a, o, i;
  const s = {};
  if (t = t || {}, e == null) return t;
  do {
    for (a = Object.getOwnPropertyNames(e), o = a.length; o-- > 0; )
      i = a[o], (!r || r(i, e, t)) && !s[i] && (t[i] = e[i], s[i] = !0);
    e = n !== !1 && je(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, ia = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, sa = (e) => {
  if (!e) return null;
  if (Ue(e)) return e;
  let t = e.length;
  if (!Mn(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, la = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && je(Uint8Array)), da = (e, t) => {
  const r = (e && e[at]).call(e);
  let a;
  for (; (a = r.next()) && !a.done; ) {
    const o = a.value;
    t.call(e, o[0], o[1]);
  }
}, ua = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, ca = $e("HTMLFormElement"), pa = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, a) {
  return r.toUpperCase() + a;
}), { propertyIsEnumerable: fa } = Object.prototype, ma = $e("RegExp"), qn = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  ot(n, (a, o) => {
    let i;
    (i = t(a, o, e)) !== !1 && (r[o] = i || a);
  }), Object.defineProperties(e, r);
}, ha = (e) => {
  qn(e, (t, n) => {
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
}, wa = (e, t) => {
  const n = {}, r = (a) => {
    a.forEach((o) => {
      n[o] = !0;
    });
  };
  return Ue(e) ? r(e) : r(String(e).split(t)), n;
}, ga = () => {
}, ya = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function ba(e) {
  return !!(e && Pe(e.append) && e[Ln] === "FormData" && e[at]);
}
const va = (e) => {
  const t = /* @__PURE__ */ new WeakSet(), n = (r) => {
    if (Je(r)) {
      if (t.has(r))
        return;
      if (Ye(r))
        return r;
      if (!("toJSON" in r)) {
        t.add(r);
        let a;
        if (Vr(r)) {
          a = [];
          for (const o of r) {
            const i = n(o);
            !qe(i) && a.push(i);
          }
        } else
          a = Ue(r) ? [] : {}, ot(r, (o, i) => {
            const s = n(o);
            !qe(s) && (a[i] = s);
          });
        return t.delete(r), a;
      }
    }
    return r;
  };
  return n(e);
}, ka = $e("AsyncFunction"), _a = (e) => e && (Je(e) || Pe(e)) && Pe(e.then) && Pe(e.catch), In = ((e, t) => e ? setImmediate : t ? ((n, r) => (Me.addEventListener(
  "message",
  ({ source: a, data: o }) => {
    a === Me && o === n && r.length && r.shift()();
  },
  !1
), (a) => {
  r.push(a), Me.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", Pe(Me.postMessage)), Sa = typeof queueMicrotask < "u" ? queueMicrotask.bind(Me) : typeof process < "u" && process.nextTick || In, zn = (e) => e != null && Pe(e[at]), Ea = (e) => e != null && rt(e, at) && zn(e), u = {
  isArray: Ue,
  isArrayBuffer: Fn,
  isBuffer: Ye,
  isFormData: Jr,
  isArrayBufferView: jr,
  isString: Fr,
  isNumber: Mn,
  isBoolean: Mr,
  isObject: Je,
  isPlainObject: ct,
  isEmptyObject: Br,
  isReadableStream: Kr,
  isRequest: Xr,
  isResponse: Zr,
  isHeaders: ea,
  isUndefined: qe,
  isDate: Ur,
  isFile: qr,
  isReactNativeBlob: Ir,
  isReactNative: zr,
  isBlob: Hr,
  isRegExp: ma,
  isFunction: Pe,
  isStream: Gr,
  isURLSearchParams: Qr,
  isTypedArray: la,
  isFileList: Wr,
  forEach: ot,
  merge: Ut,
  extend: na,
  trim: ta,
  stripBOM: ra,
  inherits: aa,
  toFlatObject: oa,
  kindOf: Yt,
  kindOfTest: $e,
  endsWith: ia,
  toArray: sa,
  forEachEntry: da,
  matchAll: ua,
  isHTMLForm: ca,
  hasOwnProperty: nt,
  hasOwnProp: nt,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: rt,
  getSafeProp: Lr,
  toSafeFlatObject: Nr,
  reduceDescriptors: qn,
  freezeMethods: ha,
  toObjectSet: wa,
  toCamelCase: pa,
  noop: ga,
  toFiniteNumber: ya,
  findKey: Bn,
  global: Me,
  isContextDefined: Un,
  isSpecCompliantForm: ba,
  toJSONObject: va,
  isAsyncFn: ka,
  isThenable: _a,
  setImmediate: In,
  asap: Sa,
  isIterable: zn,
  isSafeIterable: Ea
}, Da = u.toObjectSet([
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
]), Oa = (e) => {
  const t = {};
  let n, r, a;
  return e && e.split(`
`).forEach(function(i) {
    a = i.indexOf(":"), n = i.substring(0, a).trim().toLowerCase(), r = i.substring(a + 1).trim();
    const s = u.hasOwnProp(t, n);
    !n || s && u.hasOwnProp(Da, n) || (n === "set-cookie" ? s ? t[n].push(r) : t[n] = [r] : t[n] = s ? t[n] + ", " + r : r);
  }), t;
};
function xa(e) {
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
const Ra = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), Ca = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function Jt(e, t) {
  return u.isArray(e) ? e.map((n) => Jt(n, t)) : xa(String(e).replace(t, ""));
}
const Pa = (e) => Jt(e, Ra), Ta = (e) => Jt(e, Ca);
function Hn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return u.forEach(e.toJSON(), (n, r) => {
    t[r] = Ta(n);
  }), t;
}
const ln = Symbol("internals");
function Ze(e) {
  return e && String(e).trim().toLowerCase();
}
function pt(e) {
  return e === !1 || e == null ? e : u.isArray(e) ? e.map(pt) : Pa(String(e));
}
function $a(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Aa = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function Dt(e) {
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
function La(e) {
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
function Na(e) {
  const t = /* @__PURE__ */ Object.create(null), n = String(e);
  let r = 0, a = !1, o = !1;
  function i(s) {
    const c = Dt(n.slice(r, s)), m = c.indexOf("=");
    if (m < 1)
      return;
    const h = Dt(c.slice(0, m));
    if (!Aa.test(h))
      return;
    const _ = h.toLowerCase();
    if (_ === "__proto__" || _ === "constructor" || _ === "prototype")
      return;
    const O = Dt(c.slice(m + 1));
    t[_] = La(O);
  }
  for (let s = 0; s < n.length; s++) {
    const c = n.charCodeAt(s);
    a ? o ? o = !1 : c === 92 ? o = !0 : c === 34 && (a = !1) : c === 34 ? a = !0 : (c === 44 || c === 59) && (i(s), r = s + 1);
  }
  return i(n.length), t;
}
const ja = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Ot(e, t, n, r, a) {
  if (u.isFunction(r))
    return r.call(this, t, n);
  if (a && (t = n), !!u.isString(t)) {
    if (u.isString(r))
      return t.indexOf(r) !== -1;
    if (u.isRegExp(r))
      return r.test(t);
  }
}
function Fa(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function Ma(e, t) {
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
let Re = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const a = this;
    function o(s, c, m) {
      const h = Ze(c);
      if (!h)
        return;
      const _ = u.findKey(a, h);
      (!_ || a[_] === void 0 || m === !0 || m === void 0 && a[_] !== !1) && (a[_ || c] = pt(s));
    }
    const i = (s, c) => u.forEach(s, (m, h) => o(m, h, c));
    if (u.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (u.isString(t) && (t = t.trim()) && !ja(t))
      i(Oa(t), n);
    else if (u.isObject(t) && u.isSafeIterable(t)) {
      let s = /* @__PURE__ */ Object.create(null), c, m;
      for (const h of t) {
        if (!u.isArray(h))
          throw new TypeError("Object iterator must return a key-value pair");
        m = h[0], u.hasOwnProp(s, m) ? (c = s[m], s[m] = u.isArray(c) ? [...c, h[1]] : [c, h[1]]) : s[m] = h[1];
      }
      i(s, n);
    } else
      t != null && o(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = Ze(t), t) {
      const r = u.findKey(this, t);
      if (r) {
        const a = this[r];
        if (!n)
          return a;
        if (n === !0)
          return $a(a);
        if (u.isFunction(n))
          return n.call(this, a, r);
        if (u.isRegExp(n))
          return n.exec(a);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = Ze(t), t) {
      const r = u.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || Ot(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let a = !1;
    function o(i) {
      if (i = Ze(i), i) {
        const s = u.findKey(r, i);
        s && (!n || Ot(r, r[s], s, n)) && (delete r[s], a = !0);
      }
    }
    return u.isArray(t) ? t.forEach(o) : o(t), a;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, a = !1;
    for (; r--; ) {
      const o = n[r];
      (!t || Ot(this, this[o], o, t, !0)) && (delete this[o], a = !0);
    }
    return a;
  }
  normalize(t) {
    const n = this, r = {};
    return u.forEach(this, (a, o) => {
      const i = u.findKey(r, o);
      if (i) {
        n[i] = pt(a), delete n[o];
        return;
      }
      const s = t ? Fa(o) : String(o).trim();
      s !== o && delete n[o], n[s] = pt(a), r[s] = !0;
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
    return Na(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((a) => r.set(a)), r;
  }
  static accessor(t) {
    const r = (this[ln] = this[ln] = {
      accessors: {}
    }).accessors, a = this.prototype;
    function o(i) {
      const s = Ze(i);
      r[s] || (Ma(a, i), r[s] = !0);
    }
    return u.isArray(t) ? t.forEach(o) : o(t), this;
  }
};
Re.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
u.reduceDescriptors(Re.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
u.freezeMethods(Re);
const ht = "[REDACTED ****]";
function Ba(e) {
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
function Ua(e, t) {
  const n = new Set(t.map((o) => String(o).toLowerCase())), r = [], a = (o) => {
    if (o === null || typeof o != "object" || u.isBuffer(o)) return o;
    if (r.indexOf(o) !== -1) return;
    o instanceof Re && (o = o.toJSON()), r.push(o);
    let i;
    if (u.isArray(o))
      i = [], o.forEach((s, c) => {
        const m = a(s);
        u.isUndefined(m) || (i[c] = m);
      });
    else {
      if (!u.isPlainObject(o) && Ba(o))
        return r.pop(), o;
      i = /* @__PURE__ */ Object.create(null);
      for (const [s, c] of Object.entries(o)) {
        const m = n.has(s.toLowerCase()) ? ht : a(c);
        u.isUndefined(m) || (i[s] = m);
      }
    }
    return r.pop(), i;
  };
  return a(e);
}
function dn(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function qa(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? dn(n.message) : dn(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let A = class Wn extends Error {
  static from(t, n, r, a, o, i) {
    let s = t.message;
    !s && u.isArray(t.errors) && t.errors.length && (s = qa(t));
    const c = new Wn(s, n || t.code, r, a, o);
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
    const t = this.config, n = t && u.hasOwnProp(t, "redact") ? t.redact : void 0, r = u.isArray(n) && n.length > 0 ? Ua(t, n) : u.toJSONObject(t);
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
A.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
A.ERR_BAD_OPTION = "ERR_BAD_OPTION";
A.ECONNABORTED = "ECONNABORTED";
A.ETIMEDOUT = "ETIMEDOUT";
A.ECONNREFUSED = "ECONNREFUSED";
A.ERR_NETWORK = "ERR_NETWORK";
A.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
A.ERR_DEPRECATED = "ERR_DEPRECATED";
A.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
A.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
A.ERR_CANCELED = "ERR_CANCELED";
A.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
A.ERR_INVALID_URL = "ERR_INVALID_URL";
A.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const Ia = null, Vn = 100;
function qt(e) {
  return u.isPlainObject(e) || u.isArray(e);
}
function Gn(e) {
  return u.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function xt(e, t, n) {
  return e ? e.concat(t).map(function(a, o) {
    return a = Gn(a), !n && o ? "[" + a + "]" : a;
  }).join(n ? "." : "") : t;
}
function za(e) {
  return u.isArray(e) && !e.some(qt);
}
const Ha = u.toFlatObject(u, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function vt(e, t, n) {
  if (!u.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = (x, F) => {
    const B = u.getSafeProp(n, x);
    return u.isUndefined(B) ? F : B;
  }, a = r("metaTokens", !0), o = r("visitor") || w, i = r("dots", !1), s = r("indexes", !1), c = r("Blob") || typeof Blob < "u" && Blob, m = r("maxDepth", Vn), h = c && u.isSpecCompliantForm(t), _ = [];
  if (!u.isFunction(o))
    throw new TypeError("visitor must be a function");
  function O(x) {
    if (x === null) return "";
    if (u.isDate(x))
      return x.toISOString();
    if (u.isBoolean(x))
      return x.toString();
    if (!h && u.isBlob(x))
      throw new A("Blob is not supported. Use a Buffer instead.");
    if (u.isArrayBuffer(x) || u.isTypedArray(x)) {
      if (h && typeof c == "function")
        return new c([x]);
      throw new A(
        "Blob is not supported. Use a Buffer instead.",
        A.ERR_NOT_SUPPORT
      );
    }
    return x;
  }
  function E(x) {
    if (x > m)
      throw new A(
        "Object is too deeply nested (" + x + " levels). Max depth: " + m,
        A.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function P(x, F) {
    if (m === 1 / 0)
      return JSON.stringify(x);
    const B = [];
    return JSON.stringify(x, function(de, U) {
      if (!u.isObject(U))
        return U;
      for (; B.length && B[B.length - 1] !== this; )
        B.pop();
      return B.push(U), E(F + B.length - 1), U;
    });
  }
  function w(x, F, B) {
    let te = x;
    if (u.isReactNative(t) && u.isReactNativeBlob(x))
      return t.append(xt(B, F, i), O(x)), !1;
    if (x && !B && typeof x == "object") {
      if (u.endsWith(F, "{}"))
        F = a ? F : F.slice(0, -2), x = P(x, 1);
      else if (u.isArray(x) && za(x) || (u.isFileList(x) || u.endsWith(F, "[]")) && (te = u.toArray(x)))
        return F = Gn(F), te.forEach(function(U, V) {
          !(u.isUndefined(U) || U === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            s === !0 ? xt([F], V, i) : s === null ? F : F + "[]",
            O(U)
          );
        }), !1;
    }
    return qt(x) ? !0 : (t.append(xt(B, F, i), O(x)), !1);
  }
  const N = Object.assign(Ha, {
    defaultVisitor: w,
    convertValue: O,
    isVisitable: qt
  });
  function v(x, F, B = 0) {
    if (!u.isUndefined(x)) {
      if (E(B), _.indexOf(x) !== -1)
        throw new Error("Circular reference detected in " + F.join("."));
      _.push(x), u.forEach(x, function(de, U) {
        (!(u.isUndefined(de) || de === null) && o.call(t, de, u.isString(U) ? U.trim() : U, F, N)) === !0 && v(de, F ? F.concat(U) : [U], B + 1);
      }), _.pop();
    }
  }
  if (!u.isObject(e))
    throw new TypeError("data must be an object");
  return v(e), t;
}
function un(e) {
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
function Qt(e, t) {
  this._pairs = [], e && vt(e, this, t);
}
const Yn = Qt.prototype;
Yn.append = function(t, n) {
  this._pairs.push([t, n]);
};
Yn.toString = function(t) {
  const n = t ? (r) => t.call(this, r, un) : un;
  return this._pairs.map(function(a) {
    return n(a[0]) + "=" + n(a[1]);
  }, "").join("&");
};
function Wa(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Jn(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = u.isFunction(n) ? {
    serialize: n
  } : n, a = u.getSafeProp(r, "encode") || Wa, o = u.getSafeProp(r, "serialize");
  let i;
  if (o ? i = o(t, r) : i = u.isURLSearchParams(t) ? t.toString() : new Qt(t, r).toString(a), i) {
    const s = e.indexOf("#");
    s !== -1 && (e = e.slice(0, s)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
const et = Symbol("internals");
function Qn(e) {
  return e ? e.length : 0;
}
function cn(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function tt(e, t) {
  const n = e.handlers, r = Qn(n);
  n !== t.handlersRef ? (t.handlersRef = n, t.handlerEntries.clear()) : r !== t.handlersLength && (r ? t.handlerEntries.forEach(function(o, i) {
    n[o.index] !== o.handler && t.handlerEntries.delete(i);
  }) : t.handlerEntries.clear()), t.handlersLength = r;
}
class pn {
  constructor() {
    this.handlers = [], this[et] = {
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
    }, o = this[et];
    this.handlers == null && (this.handlers = []), tt(this, o);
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
    const n = this[et];
    tt(this, n);
    const r = n.handlerEntries.get(t);
    if (r) {
      if (n.handlerEntries.delete(t), this.handlers[r.index] !== r.handler)
        return;
      this.handlers[r.index] = null, n.iterationDepth || (cn(this.handlers), n.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], tt(this, this[et]));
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
    const n = this[et];
    tt(this, n), n.iterationDepth++;
    try {
      u.forEach(this.handlers, function(a) {
        a !== null && t(a);
      });
    } finally {
      --n.iterationDepth || (tt(this, n), cn(this.handlers), n.handlersLength = Qn(this.handlers));
    }
  }
}
const Kt = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, Va = typeof URLSearchParams < "u" ? URLSearchParams : Qt, Ga = typeof FormData < "u" ? FormData : null, Ya = typeof Blob < "u" ? Blob : null, Ja = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Va,
    FormData: Ga,
    Blob: Ya
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Xt = typeof window < "u" && typeof document < "u", It = typeof navigator == "object" && navigator || void 0, Qa = Xt && (!It || ["ReactNative", "NativeScript", "NS"].indexOf(It.product) < 0), Ka = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Xa = Xt && window.location.href || "http://localhost", Za = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Xt,
  hasStandardBrowserEnv: Qa,
  hasStandardBrowserWebWorkerEnv: Ka,
  navigator: It,
  origin: Xa
}, Symbol.toStringTag, { value: "Module" })), Se = {
  ...Za,
  ...Ja
};
function eo(e, t) {
  return vt(e, new Se.classes.URLSearchParams(), {
    visitor: function(n, r, a, o) {
      return Se.isNode && u.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : o.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const fn = Vn;
function Kn(e) {
  if (e > fn)
    throw new A(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + fn,
      A.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function to(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    Kn(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function no(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const a = n.length;
  let o;
  for (r = 0; r < a; r++)
    o = n[r], t[o] = e[o];
  return t;
}
function Xn(e) {
  function t(n, r, a, o) {
    Kn(o);
    let i = n[o++];
    if (i === "__proto__") return !0;
    const s = Number.isFinite(+i), c = o >= n.length;
    return i = !i && u.isArray(a) ? a.length : i, c ? (u.hasOwnProp(a, i) ? a[i] = u.isArray(a[i]) ? a[i].concat(r) : [a[i], r] : a[i] = r, !s) : ((!u.hasOwnProp(a, i) || !u.isObject(a[i])) && (a[i] = []), t(n, r, a[i], o) && u.isArray(a[i]) && (a[i] = no(a[i])), !s);
  }
  if (u.isFormData(e) && u.isFunction(e.entries)) {
    const n = {};
    return u.forEachEntry(e, (r, a) => {
      t(to(r), a, n, 0);
    }), n;
  }
  return null;
}
const Zn = Object.freeze([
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
]), He = (e, t) => e != null && u.hasOwnProp(e, t) ? e[t] : void 0;
function ro(e, t, n) {
  if (u.isString(e))
    try {
      return (t || JSON.parse)(e), u.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const it = {
  transitional: Kt,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", a = r.indexOf("application/json") > -1, o = u.isObject(t);
      if (o && u.isHTMLForm(t) && (t = new FormData(t)), u.isFormData(t))
        return a ? JSON.stringify(Xn(t)) : t;
      if (u.isArrayBuffer(t) || u.isBuffer(t) || u.isStream(t) || u.isFile(t) || u.isBlob(t) || u.isReadableStream(t))
        return t;
      if (u.isArrayBufferView(t))
        return t.buffer;
      if (u.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let s;
      if (o) {
        const c = He(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return eo(t, c).toString();
        if ((s = u.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const m = He(this, "env"), h = m && m.FormData;
          return vt(
            s ? { "files[]": t } : t,
            h && new h(),
            c
          );
        }
      }
      return o || a ? (n.setContentType("application/json", !1), ro(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = He(this, "transitional") || it.transitional, r = n && n.forcedJSONParsing, a = He(this, "responseType"), o = a === "json";
      if (u.isResponse(t) || u.isReadableStream(t))
        return t;
      if (t && u.isString(t) && (r && !a || o)) {
        const s = !(n && n.silentJSONParsing) && o;
        try {
          return JSON.parse(t, He(this, "parseReviver"));
        } catch (c) {
          if (s)
            throw c.name === "SyntaxError" ? A.from(c, A.ERR_BAD_RESPONSE, this, null, He(this, "response")) : c;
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
u.forEach(Zn, (e) => {
  it.headers[e] = {};
});
function Rt(e, t) {
  const n = this || it, r = t || n, a = Re.from(r.headers);
  let o = r.data;
  return u.forEach(e, function(s) {
    o = s.call(n, o, a.normalize(), t ? t.status : void 0);
  }), a.normalize(), o;
}
function er(e) {
  return !!(e && e.__CANCEL__);
}
let st = class extends A {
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
    super(t ?? "canceled", A.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function tr(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new A(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? A.ERR_BAD_REQUEST : A.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
const ao = /[\t\n\r]/g;
function nr(e) {
  if (typeof e != "string")
    return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t).replace(ao, "");
}
function Ct(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1] || "";
}
function oo(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let a = 0, o = 0, i;
  return t = t !== void 0 ? t : 1e3, function(c) {
    const m = Date.now(), h = r[o];
    i || (i = m), n[a] = c, r[a] = m;
    let _ = o, O = 0;
    for (; _ !== a; )
      O += n[_++], _ = _ % e;
    if (a = (a + 1) % e, a === o && (o = (o + 1) % e), m - i < t)
      return;
    const E = h && m - h;
    return E ? Math.round(O * 1e3 / E) : void 0;
  };
}
function io(e, t) {
  let n = 0, r = 1e3 / t, a, o;
  const i = (h, _ = Date.now()) => {
    n = _, a = null, o && (clearTimeout(o), o = null), e(...h);
  };
  return [(...h) => {
    const _ = Date.now(), O = _ - n;
    O >= r ? i(h, _) : (a = h, o || (o = setTimeout(() => {
      o = null, i(a);
    }, r - O)));
  }, () => a && i(a), (...h) => i(h)];
}
const wt = (e, t, n = 3) => {
  let r = 0;
  const a = oo(50, 250);
  return io((o) => {
    if (!o || !u.isNumber(o.loaded))
      return;
    const i = o.loaded, s = o.lengthComputable ? o.total : void 0, c = Math.max(0, s != null ? Math.min(i, s) : i), m = Math.max(0, c - r), h = a(m);
    r = Math.max(r, c);
    const _ = {
      loaded: c,
      total: s,
      progress: s ? c / s : void 0,
      bytes: m,
      rate: h || void 0,
      estimated: h && s ? (s - c) / h : void 0,
      event: o,
      lengthComputable: s != null,
      [t ? "download" : "upload"]: !0
    };
    e(_);
  }, n);
}, mn = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, hn = (e, t = u.asap) => (...n) => t(() => e(...n)), so = Se.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, Se.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(Se.origin),
  Se.navigator && /(msie|trident)/i.test(Se.navigator.userAgent)
) : () => !0, lo = Se.hasStandardBrowserEnv ? (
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
function uo(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function co(e, t) {
  if (!t)
    return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; )
    n--;
  return e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const po = /^https?:(?!\/\/)/i;
function fo(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${ht}`);
}
function mo(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${ht}@`), n = t.indexOf("#"), a = (n === -1 ? t : t.slice(0, n)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${ht}`
  );
  return n === -1 ? a : `${a}#${fo(t.slice(n + 1))}`;
}
function wn(e, t) {
  if (typeof e == "string") {
    const n = nr(e);
    if (po.test(n))
      throw new A(
        `Invalid URL ${JSON.stringify(mo(n))}: missing "//" after protocol`,
        A.ERR_INVALID_URL,
        t
      );
  }
}
function rr(e, t, n, r) {
  wn(t, r);
  let a = !uo(t);
  return e && (a || n === !1) ? (wn(e, r), co(e, t)) : t;
}
const gn = (e) => e instanceof Re ? { ...e } : e, ho = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter(
    (t) => Object.getOwnPropertyDescriptor(e, t).enumerable
  )
) : Object.keys(e);
function Ie(e, t) {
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
  function r(h, _, O, E) {
    return u.isPlainObject(h) && u.isPlainObject(_) ? u.merge.call({ caseless: E }, h, _) : u.isPlainObject(_) ? u.merge({}, _) : u.isArray(_) ? _.slice() : _;
  }
  function a(h, _, O, E) {
    if (u.isUndefined(_)) {
      if (!u.isUndefined(h))
        return r(void 0, h, O, E);
    } else return r(h, _, O, E);
  }
  function o(h, _) {
    if (!u.isUndefined(_))
      return r(void 0, _);
  }
  function i(h, _) {
    if (u.isUndefined(_)) {
      if (!u.isUndefined(h))
        return r(void 0, h);
    } else return r(void 0, _);
  }
  function s(h) {
    const _ = u.hasOwnProp(t, "transitional") ? t.transitional : void 0;
    if (!u.isUndefined(_))
      if (u.isPlainObject(_)) {
        if (u.hasOwnProp(_, h))
          return _[h];
      } else
        return;
    const O = u.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (u.isPlainObject(O) && u.hasOwnProp(O, h))
      return O[h];
  }
  function c(h, _, O) {
    if (u.hasOwnProp(t, O))
      return r(h, _);
    if (u.hasOwnProp(e, O))
      return r(void 0, h);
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
    headers: (h, _, O) => a(gn(h), gn(_), O, !0)
  };
  return u.forEach(ho({ ...e, ...t }), function(_) {
    if (_ === "__proto__" || _ === "constructor" || _ === "prototype") return;
    const O = u.hasOwnProp(m, _) ? m[_] : a, E = u.hasOwnProp(e, _) ? e[_] : void 0, P = u.hasOwnProp(t, _) ? t[_] : void 0, w = O(E, P, _);
    u.isUndefined(w) && O !== c || (n[_] = w);
  }), u.hasOwnProp(t, "validateStatus") && u.isUndefined(t.validateStatus) && s("validateStatusUndefinedResolves") === !1 && (u.hasOwnProp(e, "validateStatus") ? n.validateStatus = r(void 0, e.validateStatus) : delete n.validateStatus), n;
}
const wo = ["content-type", "content-length"];
function go(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, a]) => {
    wo.includes(r.toLowerCase()) && e.set(r, a);
  });
}
const yo = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
);
function ar(e) {
  const t = Ie({}, e), n = (O) => u.hasOwnProp(t, O) ? t[O] : void 0, r = n("data");
  let a = n("withXSRFToken");
  const o = n("xsrfHeaderName"), i = n("xsrfCookieName");
  let s = n("headers");
  const c = n("auth"), m = n("baseURL"), h = n("allowAbsoluteUrls"), _ = n("url");
  if (t.headers = s = Re.from(s), t.url = Jn(
    rr(m, _, h, t),
    n("params"),
    n("paramsSerializer")
  ), c) {
    const O = u.getSafeProp(c, "username") || "", E = u.getSafeProp(c, "password") || "";
    try {
      s.set(
        "Authorization",
        "Basic " + btoa(O + ":" + (E ? yo(E) : ""))
      );
    } catch (P) {
      throw A.from(P, A.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (u.isFormData(r)) {
    const O = u.getSafeProp(r, "getHeaders");
    Se.hasStandardBrowserEnv || Se.hasStandardBrowserWebWorkerEnv || u.isReactNative(r) ? s.setContentType(void 0) : u.isFunction(O) && go(s, O.call(r), n("formDataHeaderPolicy"));
  }
  if (Se.hasStandardBrowserEnv && (u.isFunction(a) && (a = a(t)), a === !0 || a == null && so(t.url))) {
    const E = o && i && lo.read(i);
    E && s.set(o, E);
  }
  return t;
}
const bo = typeof XMLHttpRequest < "u", vo = bo && function(e) {
  return new Promise(function(n, r) {
    const a = ar(e);
    let o = a.data;
    const i = Re.from(a.headers).normalize();
    let { responseType: s, onUploadProgress: c, onDownloadProgress: m } = a, h, _, O, E, P, w;
    function N() {
      E && E(), P && P(), a.cancelToken && a.cancelToken.unsubscribe(h), a.signal && a.signal.removeEventListener("abort", h);
    }
    let v = new XMLHttpRequest();
    v.open(a.method.toUpperCase(), a.url, !0), v.timeout = a.timeout;
    function x(B) {
      if (!v)
        return;
      if (v.status === 0 && (Ct(nr(a.url)) || Ct(Se.origin)) !== "file" && !(v.responseURL && v.responseURL.startsWith("file:"))) {
        r(new A("Request aborted", A.ECONNABORTED, e, v)), N(), v = null;
        return;
      }
      try {
        B ? w && w(B) : P && P();
      } catch (V) {
        setTimeout(() => {
          throw V;
        });
      }
      if (!v)
        return;
      const te = Re.from(
        "getAllResponseHeaders" in v && v.getAllResponseHeaders()
      ), U = {
        data: !s || s === "text" || s === "json" ? v.responseText : v.response,
        status: v.status,
        statusText: v.statusText,
        headers: te,
        config: e,
        request: v
      };
      tr(
        function(G) {
          n(G), N();
        },
        function(G) {
          r(G), N();
        },
        U
      ), v = null;
    }
    "onloadend" in v ? v.onloadend = x : v.onreadystatechange = function() {
      !v || v.readyState !== 4 || v.status === 0 && !(v.responseURL && v.responseURL.startsWith("file:")) || setTimeout(x);
    }, v.onabort = function() {
      v && (r(new A("Request aborted", A.ECONNABORTED, e, v)), N(), v = null);
    }, v.onerror = function(te) {
      const de = te && te.message ? te.message : "Network Error", U = new A(de, A.ERR_NETWORK, e, v);
      U.event = te || null, r(U), N(), v = null;
    }, v.ontimeout = function() {
      let te = a.timeout ? "timeout of " + a.timeout + "ms exceeded" : "timeout exceeded";
      const de = a.transitional || Kt;
      a.timeoutErrorMessage && (te = a.timeoutErrorMessage), r(
        new A(
          te,
          de.clarifyTimeoutError ? A.ETIMEDOUT : A.ECONNABORTED,
          e,
          v
        )
      ), N(), v = null;
    }, o === void 0 && i.setContentType(null), "setRequestHeader" in v && u.forEach(Hn(i), function(te, de) {
      v.setRequestHeader(de, te);
    }), u.isUndefined(a.withCredentials) || (v.withCredentials = !!a.withCredentials), s && s !== "json" && (v.responseType = a.responseType), m && ([O, P, w] = wt(
      m,
      !0
    ), v.addEventListener("progress", O)), c && v.upload && ([_, E] = wt(c), v.upload.addEventListener("progress", _), v.upload.addEventListener("loadend", E)), (a.cancelToken || a.signal) && (h = (B) => {
      v && (r(!B || B.type ? new st(null, e, v) : B), v.abort(), N(), v = null);
    }, a.cancelToken && a.cancelToken.subscribe(h), a.signal && (a.signal.aborted ? h() : a.signal.addEventListener("abort", h)));
    const F = Ct(a.url);
    if (F && !Se.protocols.includes(F)) {
      r(
        new A(
          "Unsupported protocol " + F + ":",
          A.ERR_BAD_REQUEST,
          e
        )
      ), N();
      return;
    }
    v.send(o || null);
  });
}, ko = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const a = function(c) {
    if (!r) {
      r = !0, i();
      const m = c instanceof Error ? c : this.reason;
      n.abort(
        m instanceof A ? m : new st(m instanceof Error ? m.message : m)
      );
    }
  };
  let o = t && setTimeout(() => {
    o = null, a(new A(`timeout of ${t}ms exceeded`, A.ETIMEDOUT));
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
}, _o = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, a;
  for (; r < n; )
    a = r + t, yield e.slice(r, a), r = a;
}, So = async function* (e, t) {
  for await (const n of Eo(e))
    yield* _o(n, t);
}, Eo = async function* (e) {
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
}, yn = (e, t, n, r) => {
  const a = So(e, t);
  let o = 0, i, s = (c) => {
    i || (i = !0, r && r(c));
  };
  return new ReadableStream(
    {
      async pull(c) {
        try {
          const { done: m, value: h } = await a.next();
          if (m) {
            s(), c.close();
            return;
          }
          let _ = h.byteLength;
          if (n) {
            let O = o += _;
            n(O);
          }
          c.enqueue(new Uint8Array(h));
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
}, bn = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, or = (e, t, n) => t + 2 < n && bn(e.charCodeAt(t + 1)) && bn(e.charCodeAt(t + 2)), vn = (e) => e <= 57 ? e - 48 : (e & 223) - 55, Do = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, Oo = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, xo = (e) => {
  const t = Math.floor(e / 4), n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, Ro = (e) => {
  const t = e.length;
  let n = 0;
  return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, Co = (e) => {
  const t = e.length;
  let n = 0, r = 0, a = !1;
  for (let o = 0; o < t; o++) {
    let i = e.charCodeAt(o);
    if (i === 37 && or(e, o, t) && (i = vn(e.charCodeAt(o + 1)) * 16 + vn(e.charCodeAt(o + 2)), o += 2), !Oo(i)) {
      if (i === 61) {
        r++;
        continue;
      }
      if (!Do(i) || r > 0) {
        a = !0;
        continue;
      }
      n++;
    }
  }
  return a || r > 2 || r > 0 && (n + r) % 4 !== 0 || n % 4 === 1 ? Ro(e) : xo(n);
}, Po = (e, t) => {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const n = e.indexOf(",");
  if (n < 0) return 0;
  const r = e.slice(5, n), a = e.slice(n + 1);
  if (/;base64/i.test(r))
    return t(a);
  let i = 0;
  for (let s = 0, c = a.length; s < c; s++) {
    const m = a.charCodeAt(s);
    if (m === 37 && or(a, s, c))
      i += 1, s += 2;
    else if (m < 128)
      i += 1;
    else if (m < 2048)
      i += 2;
    else if (m >= 55296 && m <= 56319 && s + 1 < c) {
      const h = a.charCodeAt(s + 1);
      h >= 56320 && h <= 57343 ? (i += 4, s++) : i += 3;
    } else
      i += 3;
  }
  return i;
};
function To(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return Po(
    t === -1 ? e : e.slice(0, t),
    Co
  );
}
const Zt = "1.20.0", kn = 64 * 1024, $o = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: lt } = u, Ao = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), _n = (e) => {
  if (!u.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Sn = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Lo = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, No = (e) => {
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
  const { fetch: a, Request: o, Response: i } = e, s = a ? lt(a) : typeof fetch == "function", c = lt(o), m = lt(i);
  if (!s)
    return !1;
  const h = s && lt(n), _ = s && (typeof r == "function" ? /* @__PURE__ */ ((v) => (x) => v.encode(x))(new r()) : async (v) => new Uint8Array(await new o(v).arrayBuffer())), O = c && h && Sn(() => {
    let v = !1;
    const x = new o(Se.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return v = !0, "half";
      }
    }), F = x.headers.has("Content-Type");
    return x.body != null && x.body.cancel(), v && !F;
  }), E = m && h && Sn(() => u.isReadableStream(new i("").body)), P = {
    stream: E && ((v) => v.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((v) => {
    !P[v] && (P[v] = (x, F) => {
      let B = x && x[v];
      if (B)
        return B.call(x);
      throw new A(
        `Response type '${v}' is not supported`,
        A.ERR_NOT_SUPPORT,
        F
      );
    });
  });
  const w = async (v) => {
    if (v == null)
      return 0;
    if (u.isBlob(v))
      return v.size;
    if (u.isSpecCompliantForm(v))
      return (await new o(Se.origin, {
        method: "POST",
        body: v
      }).arrayBuffer()).byteLength;
    if (u.isArrayBufferView(v) || u.isArrayBuffer(v))
      return v.byteLength;
    if (u.isURLSearchParams(v) && (v = v + ""), u.isString(v))
      return (await _(v)).byteLength;
  }, N = async (v, x) => {
    const F = u.toFiniteNumber(v.getContentLength());
    return F ?? w(x);
  };
  return async (v) => {
    let {
      url: x,
      method: F,
      data: B,
      signal: te,
      cancelToken: de,
      timeout: U,
      onDownloadProgress: V,
      onUploadProgress: G,
      responseType: fe,
      headers: K,
      withCredentials: Ce = "same-origin",
      fetchOptions: _e,
      maxContentLength: Q,
      maxBodyLength: C,
      maxRedirects: z
    } = ar(v);
    const R = u.isNumber(Q) && Q > -1, H = u.isNumber(C) && C > -1, we = (Y) => u.hasOwnProp(v, Y) ? v[Y] : void 0;
    let X = a || fetch;
    fe = fe ? (fe + "").toLowerCase() : "text";
    let ue = ko(
      [te, de && de.toAbortSignal()],
      U
    ), q = null;
    const oe = ue && ue.unsubscribe && (() => {
      ue.unsubscribe();
    });
    let ce, se = null;
    const Ee = () => new A(
      "Request body larger than maxBodyLength limit",
      A.ERR_BAD_REQUEST,
      v,
      q
    );
    try {
      let Y;
      const le = we("auth");
      if (le) {
        const L = u.getSafeProp(le, "username") || "", ne = u.getSafeProp(le, "password") || "";
        Y = {
          username: L,
          password: ne
        };
      }
      if (Lo(x)) {
        const L = new URL(x, Se.origin);
        if (!Y && (L.username || L.password)) {
          const ne = _n(L.username), pe = _n(L.password);
          Y = {
            username: ne,
            password: pe
          };
        }
        (L.username || L.password) && (L.username = "", L.password = "", x = L.href);
      }
      if (Y && (K.delete("authorization"), K.set(
        "Authorization",
        "Basic " + btoa(Ao((Y.username || "") + ":" + (Y.password || "")))
      )), R && typeof x == "string" && x.startsWith("data:") && To(x) > Q)
        throw new A(
          "maxContentLength size of " + Q + " exceeded",
          A.ERR_BAD_RESPONSE,
          v,
          q
        );
      if (H && F !== "get" && F !== "head") {
        const L = await w(B);
        if (typeof L == "number" && isFinite(L) && (ce = L, L > C))
          throw Ee();
      }
      const y = H && (u.isReadableStream(B) || u.isStream(B)), p = (L, ne, pe) => yn(
        L,
        kn,
        (ge) => {
          if (H && ge > C)
            throw se = Ee();
          ne && ne(ge);
        },
        pe
      );
      if (O && F !== "get" && F !== "head" && (G || y)) {
        if (ce = ce ?? await N(K, B), ce !== 0 || y) {
          let L = new o(x, {
            method: "POST",
            body: B,
            duplex: "half"
          }), ne;
          if (u.isFormData(B) && (ne = L.headers.get("content-type")) && K.setContentType(ne), L.body) {
            const [pe, ge] = G && mn(
              ce,
              wt(hn(G))
            ) || [];
            B = p(L.body, pe, ge);
          }
        }
      } else if (y && !c && h && F !== "get" && F !== "head")
        B = p(B);
      else if (y && c && !O && F !== "get" && F !== "head")
        throw new A(
          "Stream request bodies are not supported by the current fetch implementation",
          A.ERR_NOT_SUPPORT,
          v,
          q
        );
      u.isString(Ce) || (Ce = Ce ? "include" : "omit");
      const d = c && "credentials" in o.prototype;
      if (u.isFormData(B)) {
        const L = K.getContentType();
        L && /^multipart\/form-data/i.test(L) && !/boundary=/i.test(L) && K.delete("content-type");
      }
      K.set("User-Agent", "axios/" + Zt, !1);
      const f = _e == null ? _e : Object.assign(/* @__PURE__ */ Object.create(null), _e);
      f && (delete f.body, delete f.headers, delete f.method, delete f.signal, delete f.duplex, delete f.credentials);
      const D = Object.assign(/* @__PURE__ */ Object.create(null), f, {
        signal: ue,
        method: F.toUpperCase(),
        headers: Hn(K.normalize()),
        body: B,
        duplex: "half",
        credentials: d ? Ce : void 0
      });
      c && (u.forEach($o, (L, ne) => {
        D[ne] === void 0 && (D[ne] = L);
      }), D.signal === void 0 && (D.signal = null), D.body === void 0 && (D.body = null)), z === 0 && (D.redirect = "manual", f && (f.redirect = "manual")), q = c && new o(x, D);
      let T = await (c ? X(q, f) : X(x, D));
      const M = Re.from(T.headers);
      if (R) {
        const L = u.toFiniteNumber(M.getContentLength());
        if (L != null && L > Q)
          throw new A(
            "maxContentLength size of " + Q + " exceeded",
            A.ERR_BAD_RESPONSE,
            v,
            q
          );
      }
      const j = E && (fe === "stream" || fe === "response");
      if (E && T.body && (V || R || j && oe)) {
        const L = {};
        ["status", "statusText", "headers"].forEach((Fe) => {
          L[Fe] = T[Fe];
        });
        const ne = u.toFiniteNumber(M.getContentLength()), [pe, ge] = V && mn(
          ne,
          wt(hn(V), !0)
        ) || [];
        let ie = 0;
        const Et = (Fe) => {
          if (R && (ie = Fe, ie > Q))
            throw new A(
              "maxContentLength size of " + Q + " exceeded",
              A.ERR_BAD_RESPONSE,
              v,
              q
            );
          pe && pe(Fe);
        };
        T = new i(
          yn(T.body, kn, Et, () => {
            ge && ge(), oe && oe();
          }),
          L
        );
      }
      fe = fe || "text";
      let S = await P[u.findKey(P, fe) || "text"](
        T,
        v
      );
      if (R && !E && !j) {
        let L;
        if (S != null && (typeof S.byteLength == "number" ? L = S.byteLength : typeof S.size == "number" ? L = S.size : typeof S == "string" && (L = typeof r == "function" ? new r().encode(S).byteLength : S.length)), typeof L == "number" && L > Q)
          throw new A(
            "maxContentLength size of " + Q + " exceeded",
            A.ERR_BAD_RESPONSE,
            v,
            q
          );
      }
      return !j && oe && oe(), await new Promise((L, ne) => {
        tr(L, ne, {
          data: S,
          headers: Re.from(T.headers),
          status: T.status,
          statusText: T.statusText,
          config: v,
          request: q
        });
      });
    } catch (Y) {
      if (oe && oe(), ue && ue.aborted && ue.reason instanceof A) {
        const le = ue.reason;
        throw le.config = v, q && (le.request = q), Y !== le && Object.defineProperty(le, "cause", {
          __proto__: null,
          value: Y,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), le;
      }
      if (se)
        throw q && !se.request && (se.request = q), se;
      if (Y instanceof A)
        throw q && !Y.request && (Y.request = q), Y;
      if (Y && Y.name === "TypeError" && /Load failed|fetch/i.test(Y.message)) {
        const le = new A(
          "Network Error",
          A.ERR_NETWORK,
          v,
          q,
          Y && Y.response
        );
        throw Object.defineProperty(le, "cause", {
          __proto__: null,
          value: Y.cause || Y,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), le;
      }
      throw A.from(Y, Y && Y.code, v, q, Y && Y.response);
    }
  };
}, jo = /* @__PURE__ */ new Map(), ir = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: a } = t, o = [r, a, n];
  let i = o.length, s = i, c, m, h = jo;
  for (; s--; )
    c = o[s], m = h.get(c), m === void 0 && h.set(c, m = s ? /* @__PURE__ */ new Map() : No(t)), h = m;
  return m;
};
ir();
const en = {
  http: Ia,
  xhr: vo,
  fetch: {
    get: ir
  }
};
u.forEach(en, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const En = (e) => `- ${e}`, Fo = (e) => u.isFunction(e) || e === null || e === !1;
function Mo(e, t) {
  e = u.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, a;
  const o = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let s;
    if (a = r, !Fo(r) && (a = en[(s = String(r)).toLowerCase()], a === void 0))
      throw new A(`Unknown adapter '${s}'`);
    if (a && (u.isFunction(a) || (a = a.get(t))))
      break;
    o[s || "#" + i] = a;
  }
  if (!a) {
    const i = Object.entries(o).map(
      ([c, m]) => `adapter ${c} ` + (m === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let s = n ? i.length > 1 ? `since :
` + i.map(En).join(`
`) : " " + En(i[0]) : "as no adapter specified";
    throw new A(
      "There is no suitable adapter to dispatch the request " + s,
      A.ERR_NOT_SUPPORT
    );
  }
  return a;
}
const sr = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Mo,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: en
};
function Pt(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new st(null, e);
}
function Tt(e) {
  const t = u.toSafeFlatObject(e);
  return Pt(t), t.headers = Re.from(u.getSafeProp(t, "headers")), t.data = Rt.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", !1), sr.getAdapter(t.adapter || it.adapter, t)(t).then(
    function(a) {
      Pt(t), t.response = a;
      try {
        a.data = Rt.call(t, t.transformResponse, a);
      } finally {
        delete t.response;
      }
      return a.headers = Re.from(a.headers), a;
    },
    function(a) {
      if (!er(a) && (Pt(t), a && a.response)) {
        t.response = a.response;
        try {
          a.response.data = Rt.call(
            t,
            t.transformResponse,
            a.response
          );
        } finally {
          delete t.response;
        }
        a.response.headers = Re.from(a.response.headers);
      }
      return Promise.reject(a);
    }
  );
}
const kt = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  kt[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Dn = {};
kt.transitional = function(t, n, r) {
  function a(o, i) {
    return "[Axios v" + Zt + "] Transitional option '" + o + "'" + i + (r ? ". " + r : "");
  }
  return (o, i, s) => {
    if (t === !1)
      throw new A(
        a(i, " has been removed" + (n ? " in " + n : "")),
        A.ERR_DEPRECATED
      );
    return n && !Dn[i] && (Dn[i] = !0, console.warn(
      a(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(o, i, s) : !0;
  };
};
kt.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function Bo(e, t, n) {
  if (typeof e != "object" || e === null)
    throw new A("options must be an object", A.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let a = r.length;
  for (; a-- > 0; ) {
    const o = r[a], i = Object.prototype.hasOwnProperty.call(t, o) ? t[o] : void 0;
    if (i) {
      const s = e[o], c = s === void 0 || i(s, o, e);
      if (c !== !0)
        throw new A(
          "option " + o + " must be " + c,
          A.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new A("Unknown option " + o, A.ERR_BAD_OPTION);
  }
}
const ft = {
  assertOptions: Bo,
  validators: kt
}, Oe = ft.validators;
let Be = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new pn(),
      response: new pn()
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
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = Ie(this.defaults, n);
    const { transitional: r, paramsSerializer: a, headers: o } = n;
    r !== void 0 && ft.assertOptions(
      r,
      {
        silentJSONParsing: Oe.transitional(Oe.boolean),
        forcedJSONParsing: Oe.transitional(Oe.boolean),
        clarifyTimeoutError: Oe.transitional(Oe.boolean),
        legacyInterceptorReqResOrdering: Oe.transitional(Oe.boolean),
        advertiseZstdAcceptEncoding: Oe.transitional(Oe.boolean),
        validateStatusUndefinedResolves: Oe.transitional(Oe.boolean)
      },
      !1
    ), a != null && (u.isFunction(a) ? n.paramsSerializer = {
      serialize: a
    } : ft.assertOptions(
      a,
      {
        encode: Oe.function,
        serialize: Oe.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), ft.assertOptions(
      n,
      {
        baseUrl: Oe.spelling("baseURL"),
        withXsrfToken: Oe.spelling("withXSRFToken")
      },
      !0
    ), n.method = (u.getSafeProp(n, "method") || u.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let i = o && u.merge(o.common, o[n.method]);
    o && u.forEach(Zn.concat("common"), (P) => {
      delete o[P];
    }), n.headers = Re.concat(i, o);
    const s = [];
    let c = !0;
    this.interceptors.request.forEach(function(w) {
      if (typeof w.runWhen == "function" && w.runWhen(n) === !1)
        return;
      c = c && w.synchronous;
      const N = n.transitional || Kt;
      N && N.legacyInterceptorReqResOrdering ? s.unshift(w.fulfilled, w.rejected) : s.push(w.fulfilled, w.rejected);
    });
    const m = [];
    this.interceptors.response.forEach(function(w) {
      m.push(w.fulfilled, w.rejected);
    });
    let h, _ = 0, O;
    if (!c) {
      const P = [Tt.bind(this), void 0];
      for (P.unshift(...s), P.push(...m), O = P.length, h = Promise.resolve(n); _ < O; )
        h = h.then(P[_++], P[_++]);
      return h;
    }
    O = s.length;
    let E = n;
    for (; _ < O; ) {
      const P = s[_++], w = s[_++];
      try {
        E = P ? P(E) : E;
      } catch (N) {
        if (!w) {
          h = Promise.reject(N);
          break;
        }
        try {
          const v = w.call(this, N);
          u.isThenable(v) && (h = Promise.resolve(v).then(
            () => Tt.call(this, E)
          ));
        } catch (v) {
          h = Promise.reject(v);
        }
        break;
      }
    }
    if (!h)
      try {
        h = Tt.call(this, E);
      } catch (P) {
        h = Promise.reject(P);
      }
    for (_ = 0, O = m.length; _ < O; )
      h = h.then(m[_++], m[_++]);
    return h;
  }
  getUri(t) {
    t = Ie(this.defaults, t);
    const n = rr(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return Jn(n, t.params, t.paramsSerializer);
  }
};
u.forEach(["delete", "get", "head", "options"], function(t) {
  Be.prototype[t] = function(n, r) {
    return this.request(
      Ie(r || {}, {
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
        Ie(s || {}, {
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
  Be.prototype[t] = n(), t !== "query" && (Be.prototype[t + "Form"] = n(!0));
});
let Uo = class lr {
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
      r.reason || (r.reason = new st(o, i, s), n(r.reason));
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
      token: new lr(function(a) {
        t = a;
      }),
      cancel: t
    };
  }
};
function qo(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function Io(e) {
  return u.isObject(e) && e.isAxiosError === !0;
}
const mt = {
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
Object.entries(mt).forEach(([e, t]) => {
  mt[t] === void 0 && (mt[t] = e);
});
function dr(e) {
  const t = new Be(e), n = An(Be.prototype.request, t);
  return u.extend(n, Be.prototype, t, { allOwnKeys: !0 }), u.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(a) {
    return dr(Ie(e, a));
  }, n;
}
const ke = dr(it);
ke.Axios = Be;
ke.CanceledError = st;
ke.CancelToken = Uo;
ke.isCancel = er;
ke.VERSION = Zt;
ke.toFormData = vt;
ke.AxiosError = A;
ke.Cancel = ke.CanceledError;
ke.all = function(t) {
  return Promise.all(t);
};
ke.spread = qo;
ke.isAxiosError = Io;
ke.mergeConfig = Ie;
ke.AxiosHeaders = Re;
ke.formToJSON = (e) => Xn(u.isHTMLForm(e) ? new FormData(e) : e);
ke.getAdapter = sr.getAdapter;
ke.HttpStatusCode = mt;
ke.default = ke;
const {
  Axios: Ld,
  AxiosError: Nd,
  CanceledError: jd,
  isCancel: Fd,
  CancelToken: Md,
  VERSION: Bd,
  all: Ud,
  Cancel: qd,
  isAxiosError: Id,
  spread: zd,
  toFormData: Hd,
  AxiosHeaders: Wd,
  HttpStatusCode: Vd,
  formToJSON: Gd,
  getAdapter: Yd,
  mergeConfig: Jd,
  create: Qd
} = ke, _t = ke.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function On() {
  const e = "csrftoken=", n = decodeURIComponent(document.cookie).split(";");
  for (let r of n)
    if (r = r.trim(), r.indexOf(e) === 0)
      return r.substring(e.length);
  return "";
}
_t.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
_t.interceptors.response.use(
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
function xn(e, t = {}) {
  const n = Mt(e), r = ee(null), a = ee(null), o = ee(!0), i = _t.get(n, {
    headers: t
  }).then((s) => (a.value = s.data, o.value = !1, { loading: o, backendError: r, responseData: a })).catch((s) => (r.value = s, o.value = !1, { loading: o, backendError: r, responseData: a }));
  return {
    loading: o,
    backendError: r,
    responseData: a,
    then: (s, c) => i.then(s, c)
  };
}
function zt(e, t, n = {}) {
  const r = Mt(e), a = ee(null), o = ee(null), i = ee(!0), s = _t.post(r, Mt(t), {
    headers: n
  }).then((c) => (o.value = c.data, i.value = !1, { loading: i, backendError: a, responseData: o })).catch((c) => (a.value = c, i.value = !1, { loading: i, backendError: a, responseData: o }));
  return {
    loading: i,
    backendError: a,
    responseData: o,
    then: (c, m) => s.then(c, m)
  };
}
const We = {
  async wspost(e, t, n = {}) {
    const r = {
      Authorization: "Bearer " + window.service_token
    }, { loading: a, backendError: o, responseData: i } = await zt(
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
    }, { loading: r, backendError: a, responseData: o } = await xn(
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
      "X-CSRFToken": On(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: a, backendError: o, responseData: i } = await zt(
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
      "X-CSRFToken": On(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: r, backendError: a, responseData: o } = await xn(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      { ...n, ...t }
    );
    if (a.value)
      throw new Error(a.value);
    return { loading: r, responseData: o };
  }
}, zo = {
  async getOperationplanDetails(e) {
    return We.get("operationplan/?reference=" + encodeURIComponent(e.reference), {});
  },
  async getOperationplanDetailsBatch(e) {
    const t = e.map((n) => "reference=" + encodeURIComponent(n)).join("&");
    return We.get("operationplan/?" + t, {});
  },
  async postToEngine(e) {
    const t = {
      Authorization: "Bearer " + window.service_token
    }, { backendError: n } = await zt(
      (window.svc_url || window.service_url) + "operationplan/",
      e,
      t
    );
    if (n.value)
      throw new Error(n.value);
  },
  async postOperationplanDetails(e) {
    return We.wspost("operationplan/", e);
  },
  async exportToERP(e) {
    return We.post("erp/upload/", JSON.stringify(e));
  },
  async getKanbanData(e) {
    const t = new URLSearchParams(e).toString(), n = (location.pathname.startsWith(window.url_prefix) ? location.pathname.substring(window.url_prefix.length) : location.pathname) + "?" + t;
    return We.get(n.startsWith("/") ? n.substring(1) : n, {});
  },
  async getCalendarData(e) {
    return We.get(e, {});
  }
};
function $t(e, t) {
  const n = { key: e, fallback: t };
  return document.dispatchEvent(new CustomEvent("preferences:get", { detail: n })), n.value;
}
function At(e) {
  document.dispatchEvent(new CustomEvent("preferences:set", { detail: { patch: e } }));
}
const Ho = 864e5;
function St() {
  return typeof window < "u" ? window.moment : void 0;
}
function Qe(e) {
  const t = St();
  if (!t) return null;
  const n = t(e);
  return typeof n.locale == "function" ? n.locale("en") : n;
}
function gt(e) {
  return String(e).padStart(2, "0");
}
function Rn(e) {
  const t = St();
  return t ? t(e).format("YYYY-MM-DD HH:MM:SS") : `${e.getFullYear()}-${gt(e.getMonth() + 1)}-${gt(e.getDate())} 00:00:00`;
}
function Lt(e) {
  const t = new Date(e);
  return t.setHours(0, 0, 0, 0), t;
}
function Ne(e, t) {
  return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function Nt(e) {
  return `${e.getFullYear()}-${gt(e.getMonth() + 1)}-${gt(e.getDate())}`;
}
const Wo = {
  calendarmonth: { months: 1 },
  calendarweek: { days: 7 },
  calendarday: { days: 1 }
};
function Vo(e, t, n) {
  const r = Wo[e] || { days: 1 }, a = new Date(t), o = a.getFullYear() + n * (r.years || 0), i = a.getMonth() + n * (r.months || 0), s = a.getDate() + n * (r.days || 0);
  if (a.setFullYear(o, i, s), e === "calendarmonth") {
    const c = new Date(o, i + 1, 1);
    if (c.getTime() <= a.getTime())
      return new Date(c - Ho);
  }
  return a;
}
function Go(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = new Date(t, n, 1), a = 1 - r.getDay(), o = a > 0 ? 7 - a : -a, i = new Date(r);
  o > 0 && i.setDate(-o + 1);
  const s = new Date(i);
  return s.setDate(s.getDate() + 42), { start: i, end: s };
}
function Yo(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate(), a = e.getDay(), o = new Date(t, n, r - a), i = new Date(t, n, r - a + 7);
  return { start: o, end: i };
}
function Jo(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate();
  return { start: new Date(t, n, r), end: new Date(t, n, r + 1) };
}
function Qo(e, t) {
  return e === "calendarmonth" ? Go(t) : e === "calendarweek" ? Yo(t) : Jo(t);
}
function jt(e, t) {
  const n = new Array(t), r = new Date(e);
  r.setHours(12);
  let a = 0;
  for (; a < t; )
    n[a++] = new Date(r), r.setDate(r.getDate() + 1);
  return n;
}
function Ko(e) {
  const t = new Date(e.getFullYear(), 0, 1).getDay(), n = new Date(e.getFullYear(), 0, (t <= 4 ? 5 : 12) - t), a = new Date(e.getFullYear(), e.getMonth(), e.getDate() + (4 - e.getDay())) - n;
  return 1 + Math.round(a / 6048e5);
}
function Xo(e) {
  const t = e.start, n = t.getDate(), r = (t.getMonth() + (n !== 1 ? 1 : 0)) % 12, a = t.getFullYear() + (n !== 1 && r === 0 ? 1 : 0), o = new Date(a, r, 1), i = Qe(o);
  return i ? i.format("MMMM YYYY") : o.toDateString();
}
function Zo(e) {
  const t = new Date(e), n = new Date(t.getFullYear(), 0, 1), r = new Date(t.getFullYear(), t.getMonth(), t.getDate() + (4 - t.getDay()));
  return 1 + Math.round((r - n) / 6048e5);
}
function ei(e) {
  const t = Qe(e.start);
  return `${t ? t.format("MMMM YYYY") : e.start.toDateString()}, Week ${Zo(e.start)}`;
}
function ti(e) {
  const t = Qe(e.start);
  return t ? t.format("MMMM DD, YYYY") : e.start.toDateString();
}
function ni(e, t) {
  return e === "calendarmonth" ? Xo(t) : e === "calendarweek" ? ei(t) : ti(t);
}
function ri(e) {
  const t = Qe(e);
  return t ? t.format("ddd") : e.toDateString().slice(0, 3);
}
function ai(e) {
  const t = Qe(e);
  return t ? t.format("D") : String(e.getDate());
}
function oi(e) {
  const t = Qe(e);
  return t ? t.format("ddd D") : e.toDateString();
}
function ur(e) {
  if (!e) return "";
  const t = St();
  return t ? t(e).format(window.dateformat || "YYYY-MM-DD") : new Date(e).toLocaleDateString();
}
function ii(e) {
  if (!e) return "";
  const t = St();
  if (!t) return new Date(e).toLocaleString();
  const n = t(e);
  return n.year() > 1971 ? n.format(window.datetimeformat || "YYYY-MM-DD HH:mm:ss") : "";
}
function Ht(e, t = 6) {
  if (e == null || e === "") return "";
  const n = typeof window < "u" ? window.grid : void 0;
  if (n && typeof n.formatNumber == "function") return n.formatNumber(e, t);
  const r = Number(e);
  return Number.isNaN(r) ? String(e) : String(r);
}
function si(e) {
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
      return ["rgba(0,128,0,0.5)", -n + " " + dt("days early")];
    if (n === 0)
      return ["rgba(0,128,0,0.5)", dt("on time")];
    if (n > 0)
      return t > 100 || t < 0 ? ["rgba(255,0,0,0.5)", n + " " + dt("days late")] : ["rgba(255," + Math.round(t / 100 * 255) + ",0,0.5)", n + " " + dt("days late")];
  }
  return [void 0, ""];
}
function dt(e) {
  try {
    if (typeof window < "u" && typeof window.gettext == "function") return window.gettext(e);
  } catch {
  }
  return e;
}
function ze(e) {
  return e.startdate || e.operationplan__startdate || null;
}
function yt(e) {
  return e.enddate || e.operationplan__enddate || null;
}
function li(e, t) {
  const n = ze(e);
  if (!n) return !1;
  const r = new Date(n);
  return t instanceof Date ? Ne(r, t) : Ne(r, t.date);
}
function di(e, t) {
  let n = yt(e);
  if (!n) return !1;
  n = new Date(n);
  const r = ze(e);
  return r && n > new Date(r) && (n = new Date(n - 1)), t instanceof Date ? Ne(n, t) : Ne(n, t.date);
}
function ui(e, t, n) {
  const r = t instanceof Date ? t : t.date, a = ze(e), o = yt(e), i = () => {
    if (!o) return null;
    const s = new Date(o);
    return a && s > new Date(a) ? new Date(s - 1) : s;
  };
  switch (n) {
    case "start":
      return a ? Ne(new Date(a), r) : !1;
    case "end": {
      const s = i();
      return s ? Ne(s, r) : !1;
    }
    case "start_end": {
      const s = i();
      return (a ? Ne(new Date(a), r) : !1) || (s ? Ne(s, r) : !1);
    }
    default:
      return !0;
  }
}
function ci(e, t) {
  const n = ze(e) ? new Date(ze(e)) : null, r = yt(e) ? new Date(yt(e)) : null, a = t.start, o = t.end;
  return !((r || n) <= a || (n || r) >= o);
}
function pi(e, t) {
  const n = ze(e), r = ze(t);
  return (n ? new Date(n).getTime() : 0) - (r ? new Date(r).getTime() : 0);
}
const fi = ["value"], mi = ["value"], hi = ["value"], wi = ["value"], gi = { key: 1 }, Te = {
  __name: "CardField",
  props: {
    opplan: { type: Object, required: !0 },
    field: { type: String, required: !0 },
    kind: { type: String, default: "quantity" },
    editable: { type: Boolean, default: !1 },
    changeCard: { type: Function, required: !0 }
  },
  setup(e) {
    const t = e, n = ee(void 0), r = ae(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__" + t.field) ? "operationplan__" + t.field : t.field
    ), a = ae(() => !!t.opplan.selected), o = ae(
      () => !!(t.opplan.__dirty && t.opplan.__dirty[r.value])
    ), i = ae(() => t.opplan[r.value]), s = ae(() => t.kind !== "remark" ? !0 : !!(i.value || t.editable && a.value)), c = ae(() => t.kind === "quantity" ? Ht(i.value !== void 0 ? i.value : 0) : t.kind === "datetime" ? ii(i.value) : ur(i.value));
    function m(O) {
      return String(O).padStart(2, "0");
    }
    function h(O) {
      if (!O) return "";
      const E = new Date(O);
      if (Number.isNaN(E.getTime())) return "";
      const P = `${E.getFullYear()}-${m(E.getMonth() + 1)}-${m(E.getDate())}`;
      return t.kind === "date" ? P : `${P}T${m(E.getHours())}:${m(E.getMinutes())}`;
    }
    function _(O) {
      t.changeCard(t.opplan, r.value, n.value, O);
    }
    return (O, E) => s.value ? (g(), b("p", {
      key: 0,
      class: ve({ dirty: o.value })
    }, [
      e.editable && a.value ? (g(), b(he, { key: 0 }, [
        e.kind === "quantity" ? (g(), b("input", {
          key: 0,
          class: "form-control",
          type: "number",
          step: "0",
          min: "0",
          value: i.value,
          onFocus: E[0] || (E[0] = (P) => n.value = i.value),
          onChange: E[1] || (E[1] = (P) => _(P.target.value))
        }, null, 40, fi)) : e.kind === "date" ? (g(), b("input", {
          key: 1,
          class: "form-control",
          type: "date",
          value: h(i.value),
          onFocus: E[2] || (E[2] = (P) => n.value = i.value),
          onChange: E[3] || (E[3] = (P) => _(P.target.value))
        }, null, 40, mi)) : e.kind === "datetime" ? (g(), b("input", {
          key: 2,
          class: "form-control",
          type: "datetime-local",
          value: h(i.value),
          onFocus: E[4] || (E[4] = (P) => n.value = i.value),
          onChange: E[5] || (E[5] = (P) => _(P.target.value))
        }, null, 40, hi)) : (g(), b("input", {
          key: 3,
          class: "form-control",
          value: i.value,
          onFocus: E[6] || (E[6] = (P) => n.value = i.value),
          onChange: E[7] || (E[7] = (P) => _(P.target.value))
        }, null, 40, wi))
      ], 64)) : (g(), b("span", gi, $(c.value), 1))
    ], 2)) : W("", !0);
  }
}, yi = ["data-reference", "draggable"], bi = { key: 0 }, vi = {
  key: 0,
  class: "badge bg-danger float-end"
}, ki = {
  key: 1,
  class: "fa fa-step-backward"
}, _i = ["title"], Si = {
  key: 2,
  class: "fa fa-step-forward"
}, Ei = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Di = ["title", "onClick"], Oi = ["title", "onClick"], xi = ["href"], Ri = { key: 0 }, Ci = ["href"], Pi = ["href"], Ti = { key: 1 }, $i = {
  key: 0,
  class: "badge bg-danger float-end"
}, Ai = {
  key: 1,
  class: "fa fa-step-backward"
}, Li = ["title"], Ni = {
  key: 2,
  class: "fa fa-step-forward"
}, ji = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Fi = ["title", "onClick"], Mi = ["title", "onClick"], Bi = ["href"], Ui = { key: 0 }, qi = ["href"], Ii = ["href"], zi = { key: 2 }, Hi = {
  key: 0,
  class: "badge bg-danger float-end"
}, Wi = {
  key: 1,
  class: "fa fa-step-backward"
}, Vi = ["title"], Gi = {
  key: 2,
  class: "fa fa-step-forward"
}, Yi = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Ji = ["title", "onClick"], Qi = ["title", "onClick"], Ki = { key: 0 }, Xi = ["href"], Zi = { key: 1 }, es = ["href"], ts = { key: 2 }, ns = {
  key: 3,
  "data-no-drag": ""
}, rs = ["title"], as = ["href"], os = { key: 0 }, is = {
  key: 4,
  "data-no-drag": ""
}, ss = ["title"], ls = { key: 0 }, ds = ["href"], us = { key: 1 }, cs = ["href"], Ft = {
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
    const t = e, n = ["proposed", "approved", "confirmed", "completed", "closed"], r = ae(() => t.opplan.type || t.opplan.operationplan__type), a = ae(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__status")
    ), o = ae(() => t.editable && !!t.opplan.selected);
    function i(P) {
      return I(P);
    }
    function s(P, w) {
      return li(P, w);
    }
    function c(P, w) {
      return di(P, w);
    }
    function m(P) {
      switch (P) {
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
    const h = ae(() => m(t.opplan.status || t.opplan.operationplan__status));
    function _(P) {
      return typeof window < "u" && typeof window.admin_escape == "function" ? window.admin_escape(P) : encodeURIComponent(P ?? "");
    }
    function O(P, w) {
      return `${typeof window < "u" && window.url_prefix || ""}/detail/input/${P}/${_(w)}/`;
    }
    function E(P, w, N) {
      t.changeCard(t.opplan, P, w, N);
    }
    return (P, w) => (g(), b("div", {
      class: ve(["card", {
        "calendar-event-inner": (e.mode === "calendarweek" || e.mode === "calendarday") && e.calendarmode === "duration",
        active: !!e.opplan.selected,
        dirty: !!e.opplan.dirty
      }]),
      style: Ve({ "overflow-y": "hidden", "background-color": e.opplan.color }),
      "data-reference": e.opplan.id || e.opplan.reference,
      draggable: e.editable
    }, [
      r.value === "PO" ? (g(), b("div", bi, [
        l("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (g(), b("span", vi, $(i("unsaved")), 1)) : W("", !0),
          s(e.opplan, e.dt) ? (g(), b("i", ki)) : W("", !0),
          w[11] || (w[11] = J("  ", -1)),
          l("i", {
            class: "fa fa-shopping-cart",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Purchase Order")
          }, null, 8, _i),
          w[12] || (w[12] = J("  ", -1)),
          l("strong", null, $(e.opplan.operationplan__reference || e.opplan.reference), 1),
          w[13] || (w[13] = J("  ", -1)),
          c(e.opplan, e.dt) ? (g(), b("i", Si)) : W("", !0),
          w[14] || (w[14] = J("  ", -1)),
          o.value ? W("", !0) : (g(), b("i", {
            key: 3,
            class: ve(h.value),
            "aria-hidden": "true"
          }, null, 2)),
          o.value ? (g(), b("span", Ei, [
            (g(), b(he, null, De(n, (N) => (g(), b(he, { key: N }, [
              a.value ? (g(), b("button", {
                key: 1,
                type: "button",
                class: ve(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === N }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(N),
                onClick: be((v) => E("operationplan__status", e.opplan.operationplan__status, N), ["stop"])
              }, [
                l("i", {
                  class: ve(m(N))
                }, null, 2)
              ], 10, Oi)) : (g(), b("button", {
                key: 0,
                type: "button",
                class: ve(["btn btn-sm btn-primary", { active: e.opplan.status === N }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(N),
                onClick: be((v) => E("status", e.opplan.status, N), ["stop"])
              }, [
                l("i", {
                  class: ve(m(N))
                }, null, 2)
              ], 10, Di))
            ], 64))), 64))
          ])) : W("", !0)
        ]),
        l("p", null, [
          J($(e.opplan.item__name || e.opplan.item) + "  ", 1),
          l("a", {
            href: O("item", e.opplan.item__name || e.opplan.item),
            onClick: w[0] || (w[0] = be(() => {
            }, ["stop"]))
          }, [...w[15] || (w[15] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, xi)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (g(), b("p", Ri, $(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : W("", !0),
        l("p", null, [
          J($(e.opplan.location) + "  ", 1),
          l("a", {
            href: O("location", e.opplan.location),
            onClick: w[1] || (w[1] = be(() => {
            }, ["stop"]))
          }, [...w[16] || (w[16] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ci)
        ]),
        l("p", null, [
          J($(e.opplan.operationplan__supplier || e.opplan.supplier) + "  ", 1),
          l("a", {
            href: O("supplier", e.opplan.supplier),
            onClick: w[2] || (w[2] = be(() => {
            }, ["stop"]))
          }, [...w[17] || (w[17] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Pi)
        ]),
        xe(Te, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        xe(Te, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        xe(Te, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        xe(Te, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "DO" ? (g(), b("div", Ti, [
        l("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (g(), b("span", $i, $(i("unsaved")), 1)) : W("", !0),
          s(e.opplan, e.dt) ? (g(), b("i", Ai)) : W("", !0),
          w[18] || (w[18] = J("  ", -1)),
          l("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Distribution Order")
          }, null, 8, Li),
          w[19] || (w[19] = J("  ", -1)),
          l("strong", null, $(e.opplan.operationplan__reference || e.opplan.reference), 1),
          w[20] || (w[20] = J("  ", -1)),
          c(e.opplan, e.dt) ? (g(), b("i", Ni)) : W("", !0),
          w[21] || (w[21] = J("  ", -1)),
          o.value ? W("", !0) : (g(), b("i", {
            key: 3,
            class: ve(h.value),
            "aria-hidden": "true"
          }, null, 2)),
          o.value ? (g(), b("span", ji, [
            (g(), b(he, null, De(n, (N) => (g(), b(he, { key: N }, [
              a.value ? (g(), b("button", {
                key: 1,
                type: "button",
                class: ve(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === N }]),
                title: i(N),
                onClick: be((v) => E("operationplan__status", e.opplan.operationplan__status, N), ["stop"])
              }, [
                l("i", {
                  class: ve(m(N))
                }, null, 2)
              ], 10, Mi)) : (g(), b("button", {
                key: 0,
                type: "button",
                class: ve(["btn btn-sm btn-primary", { active: e.opplan.status === N }]),
                title: i(N),
                onClick: be((v) => E("status", e.opplan.status, N), ["stop"])
              }, [
                l("i", {
                  class: ve(m(N))
                }, null, 2)
              ], 10, Fi))
            ], 64))), 64))
          ])) : W("", !0)
        ]),
        l("p", null, [
          J($(e.opplan.item__name || e.opplan.item) + "  ", 1),
          l("a", {
            href: O("item", e.opplan.item__name || e.opplan.item),
            onClick: w[3] || (w[3] = be(() => {
            }, ["stop"]))
          }, [...w[22] || (w[22] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Bi)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (g(), b("p", Ui, $(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : W("", !0),
        l("p", null, [
          J($(e.opplan.operationplan__origin || e.opplan.origin) + "  ", 1),
          l("a", {
            href: O("location", e.opplan.operationplan__origin || e.opplan.origin),
            onClick: w[4] || (w[4] = be(() => {
            }, ["stop"]))
          }, [...w[23] || (w[23] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, qi)
        ]),
        l("p", null, [
          J($(e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location) + "  ", 1),
          l("a", {
            href: O("location", e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location),
            onClick: w[5] || (w[5] = be(() => {
            }, ["stop"]))
          }, [...w[24] || (w[24] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ii)
        ]),
        xe(Te, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        xe(Te, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        xe(Te, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        xe(Te, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "MO" || r.value === "WO" ? (g(), b("div", zi, [
        l("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (g(), b("span", Hi, $(i("unsaved")), 1)) : W("", !0),
          s(e.opplan, e.dt) ? (g(), b("i", Wi)) : W("", !0),
          w[25] || (w[25] = J("  ", -1)),
          l("i", {
            class: "fa fa-wrench",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Manufacturing Order")
          }, null, 8, Vi),
          w[26] || (w[26] = J("  ", -1)),
          l("strong", null, $(e.opplan.operationplan__reference || e.opplan.reference), 1),
          w[27] || (w[27] = J("  ", -1)),
          c(e.opplan, e.dt) ? (g(), b("i", Gi)) : W("", !0),
          w[28] || (w[28] = J("  ", -1)),
          o.value ? W("", !0) : (g(), b("i", {
            key: 3,
            class: ve(h.value),
            "aria-hidden": "true"
          }, null, 2)),
          o.value ? (g(), b("span", Yi, [
            (g(), b(he, null, De(n, (N) => (g(), b(he, { key: N }, [
              a.value ? (g(), b("button", {
                key: 1,
                type: "button",
                class: ve(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === N }]),
                title: i(N),
                onClick: be((v) => E("operationplan__status", e.opplan.operationplan__status, N), ["stop"])
              }, [
                l("i", {
                  class: ve(m(N))
                }, null, 2)
              ], 10, Qi)) : (g(), b("button", {
                key: 0,
                type: "button",
                class: ve(["btn btn-sm btn-primary", { active: e.opplan.status === N }]),
                title: i(N),
                onClick: be((v) => E("status", e.opplan.status, N), ["stop"])
              }, [
                l("i", {
                  class: ve(m(N))
                }, null, 2)
              ], 10, Ji))
            ], 64))), 64))
          ])) : W("", !0)
        ]),
        e.opplan.item__name || e.opplan.operationplan__item__name ? (g(), b("p", Ki, [
          J($(e.opplan.item__name || e.opplan.operationplan__item__name) + "  ", 1),
          l("a", {
            href: O("item", e.opplan.item__name || e.opplan.operationplan__item__name),
            onClick: w[6] || (w[6] = be(() => {
            }, ["stop"]))
          }, [...w[29] || (w[29] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Xi)
        ])) : W("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (g(), b("p", Zi, $(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : W("", !0),
        l("p", null, [
          J($(e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation) + "  ", 1),
          l("a", {
            href: O("operation", e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation),
            onClick: w[7] || (w[7] = be(() => {
            }, ["stop"]))
          }, [...w[30] || (w[30] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, es)
        ]),
        e.opplan.operation__description || e.opplan.operationplan__operation__description ? (g(), b("p", ts, $(e.opplan.operation__description || e.opplan.operationplan__operation__description) + "  ", 1)) : W("", !0),
        xe(Te, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        xe(Te, {
          field: "quantity_completed",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        xe(Te, {
          field: "startdate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        xe(Te, {
          field: "enddate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        xe(Te, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "STCK" ? (g(), b("div", ns, [
        l("p", null, [
          l("i", {
            class: "fa fa-box",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Stock")
          }, null, 8, rs),
          w[32] || (w[32] = J("  ", -1)),
          l("strong", null, $(e.opplan.item__name) + " @ " + $(e.opplan.location), 1),
          w[33] || (w[33] = J("  ", -1)),
          l("a", {
            href: O("buffer", (e.opplan.item__name || e.opplan.item) + " @ " + e.opplan.location),
            onClick: w[8] || (w[8] = be(() => {
            }, ["stop"]))
          }, [...w[31] || (w[31] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, as)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (g(), b("p", os, $(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : W("", !0),
        l("p", null, $(k(Ht)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : r.value === "DLVR" ? (g(), b("div", is, [
        l("p", null, [
          l("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Delivery")
          }, null, 8, ss),
          w[34] || (w[34] = J("  ", -1)),
          l("strong", null, $(e.opplan.demands && e.opplan.demands[0] ? e.opplan.demands[0][1] : ""), 1)
        ]),
        e.opplan.item__name ? (g(), b("p", ls, [
          J($(e.opplan.item) + "  ", 1),
          l("a", {
            href: O("item", e.opplan.item__name),
            onClick: w[9] || (w[9] = be(() => {
            }, ["stop"]))
          }, [...w[35] || (w[35] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, ds)
        ])) : W("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (g(), b("p", us, $(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : W("", !0),
        l("p", null, [
          J($(e.opplan.location) + "  ", 1),
          l("a", {
            href: O("location", e.opplan.location),
            onClick: w[10] || (w[10] = be(() => {
            }, ["stop"]))
          }, [...w[36] || (w[36] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, cs)
        ]),
        l("p", null, $(k(ur)(e.opplan.operationplan__enddate || e.opplan.enddate)), 1),
        l("p", null, $(k(Ht)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : W("", !0)
    ], 14, yi));
  }
}, ps = {
  key: 0,
  class: "text-center mt-3"
}, fs = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, ms = { key: 2 }, hs = { class: "row calendar-navbar" }, ws = { class: "col-auto me-auto ver-align-middle" }, gs = { key: 0 }, ys = {
  class: "dropdown-toggle form-control",
  style: { width: "auto" },
  type: "button",
  name: "grouping",
  "data-bs-toggle": "dropdown"
}, bs = {
  class: "dropdown-menu",
  "aria-labelledby": "grouping"
}, vs = ["onClick"], ks = { class: "col-1 hor-align-right ver-align-middle" }, _s = { class: "calendar-header col-2" }, Ss = { class: "badge bg-primary" }, Es = {
  key: 0,
  style: { "font-size": "65%" }
}, Ds = { class: "col-1 alignleft ver-align-middle" }, Os = { class: "col-auto ms-auto ver-align-middle" }, xs = { class: "dropdown" }, Rs = {
  class: "form-control dropdown-toggle w-auto",
  type: "button",
  "aria-expanded": "false",
  name: "calmode",
  "data-bs-toggle": "dropdown"
}, Cs = {
  class: "dropdown-menu",
  "aria-labelledby": "calmode"
}, Ps = { key: 0 }, Ts = { class: "table table-bordered table-fixed monthview-datetable" }, $s = {
  class: "calendar-week-column text-center",
  title: "week number"
}, As = { class: "table table-bordered table-fixed monthview-datetable" }, Ls = ["data-row"], Ns = ["rowspan"], js = { class: "calendar-week-column text-center" }, Fs = ["data-date", "onDrop"], Ms = ["onClick", "onDragstart"], Bs = { key: 1 }, Us = { class: "table table-bordered table-fixed weekview-header" }, qs = { class: "table table-bordered table-fixed" }, Is = ["data-row"], zs = { key: 0 }, Hs = ["data-date", "onDrop"], Ws = ["onClick", "onDragstart"], Vs = { key: 2 }, Gs = { class: "table table-bordered table-fixed" }, Ys = ["data-row"], Js = { key: 0 }, Qs = ["data-date"], Ks = ["onClick"], Xs = {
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
    store: { type: Object, default: null }
  },
  setup(e) {
    const t = e, n = ae(() => "calendar" + t.calendarMode), r = ee(!0), a = ee(null), o = ee([]), i = ee(0), s = ee(null), c = ee(Ce()), m = ee(!0), h = ee({}), _ = ae(() => Object.keys(h.value).length > 0), O = typeof window < "u" && window.preferences || {}, E = ee(O.grouping ?? $t("grouping", null) ?? null), P = ee(O.groupingdir || $t("groupingdir", "asc") || "asc"), w = ee(
      O.calendarmode || $t("calendarmode", null) || t.defaultCalendarmode || "duration"
    ), N = ae(() => ({
      start: I("View start events"),
      end: I("View end events"),
      start_end: I("View start and end events"),
      duration: I("View full duration")
    }));
    function v() {
      if (t.anchorDate) {
        const y = new Date(t.anchorDate);
        if (!Number.isNaN(y.getTime())) return Lt(y);
      }
      if (typeof window < "u" && window.currentdate) {
        const y = new Date(window.currentdate);
        if (!Number.isNaN(y.getTime())) return Lt(y);
      }
      return Lt(/* @__PURE__ */ new Date());
    }
    const x = ee(v()), F = ae(() => Qo(n.value, x.value)), B = ae(() => ni(n.value, F.value)), te = ae(() => F.value.start), de = ae(() => jt(F.value.start, 7).map((y) => ri(y))), U = ae(
      () => jt(F.value.start, 7).map((y) => ({ date: y, key: Nt(y), label: oi(y) }))
    ), V = ae(() => {
      const y = jt(F.value.start, 42), p = F.value.start, d = p.getDate(), f = (p.getMonth() + (d !== 1 ? 1 : 0)) % 12, D = y.map((M) => ({
        date: M,
        key: Nt(M),
        label: ai(M),
        secondary: M.getMonth() !== f
      })), T = [];
      for (let M = 0; M < 6; M++) {
        const j = D.slice(M * 7, M * 7 + 7);
        T.push({ days: j, week: Ko(j[3].date) });
      }
      return T;
    }), G = ae(() => o.value.filter((y) => ci(y, F.value))), fe = ae(() => {
      if (!E.value) return ["dummy"];
      const y = [];
      for (const p of G.value) {
        const d = p[E.value];
        d !== void 0 && !y.includes(d) && y.push(d);
      }
      return P.value === "desc" ? y.sort().reverse() : y.sort();
    });
    function K(y, p) {
      return y instanceof Date ? G.value.filter(
        (d) => (!E.value || (d[E.value] || "") === (p || "")) && ui(d, y, w.value)
      ).sort(pi) : [];
    }
    function Ce() {
      try {
        const y = document.createElement("div");
        y.style.visibility = "hidden", y.style.width = "100px", y.style.msOverflowStyle = "scrollbar", document.body.appendChild(y);
        const p = y.offsetWidth;
        y.style.overflow = "scroll";
        const d = document.createElement("div");
        d.style.width = "100%", y.appendChild(d);
        const f = d.offsetWidth;
        return y.parentNode.removeChild(y), p - f;
      } catch {
        return 0;
      }
    }
    function _e(y) {
      const p = typeof window < "u" && window.preferences || {}, d = typeof window < "u" ? window.jQuery : void 0;
      if (p.details && p.details !== "bottom" && d) {
        const f = d("#content-main");
        return Math.max(150, d(window).height() - f.offset().top - y - 40);
      } else if (p && p.height)
        return p.height - y;
      return 220 - y;
    }
    function Q() {
      const y = t.store && t.store.base || "/spa", p = t.store && t.store.prefix || "";
      return t.reportPath === y || t.reportPath.startsWith(y + "/") ? p + t.reportPath.slice(y.length) : p + t.reportPath;
    }
    function C(y) {
      const p = { ...y };
      return p.type = p.operationplan__type || p.type || (typeof window < "u" ? window.default_operationplan_type : void 0), Object.prototype.hasOwnProperty.call(p, "enddate") && (p.enddate = new Date(p.enddate)), Object.prototype.hasOwnProperty.call(p, "operationplan__enddate") && (p.operationplan__enddate = new Date(p.operationplan__enddate), p.enddate = p.operationplan__enddate), Object.prototype.hasOwnProperty.call(p, "startdate") && (p.startdate = new Date(p.startdate)), Object.prototype.hasOwnProperty.call(p, "operationplan__startdate") && (p.operationplan__startdate = new Date(p.operationplan__startdate), p.startdate = p.operationplan__startdate), Object.prototype.hasOwnProperty.call(p, "quantity") && (p.quantity = parseFloat(p.quantity)), Object.prototype.hasOwnProperty.call(p, "operationplan__quantity") && (p.operationplan__quantity = parseFloat(p.operationplan__quantity)), Object.prototype.hasOwnProperty.call(p, "quantity_completed") && (p.quantity_completed = parseFloat(p.quantity_completed)), Object.prototype.hasOwnProperty.call(p, "operationplan__quantity_completed") && (p.operationplan__quantity_completed = parseFloat(p.operationplan__quantity_completed)), Object.prototype.hasOwnProperty.call(p, "operationplan__status") && (p.status = p.operationplan__status), Object.prototype.hasOwnProperty.call(p, "operationplan__origin") && (p.origin = p.operationplan__origin), [p.color, p.inventory_status] = si(p), p.id === void 0 && p.operationplan__reference !== void 0 && (p.id = p.operationplan__reference), p.reference === void 0 && p.operationplan__reference !== void 0 && (p.reference = p.operationplan__reference), p;
    }
    async function z() {
      r.value = !0, a.value = null;
      try {
        const y = t.search || "", p = new URLSearchParams(y.startsWith("?") ? y.slice(1) : y);
        p.set("format", "calendar"), p.set("calendarstart", Rn(F.value.start)), p.set("calendarend", Rn(F.value.end));
        const d = typeof window < "u" && window.preferences || {};
        if (!p.has("sidx") && d.sidx && p.set("sidx", d.sidx), !p.has("sord") && d.sord && p.set("sord", d.sord), !p.has("filters")) {
          const S = typeof window < "u" && (window.thefilter || window.initialfilter) || null;
          S && p.set("filters", typeof S == "string" ? S : JSON.stringify(S));
        }
        const f = `${Q()}?${p.toString()}`.replace(/^\//, ""), D = await zo.getCalendarData(f), T = D && D.responseData ? D.responseData : D, M = T && T.value !== void 0 ? T.value : T, j = M && M.rows || [];
        i.value = M && M.records || j.length, o.value = j.map(C).filter((S) => S.reference || S.id), s.value && !o.value.some((S) => S === s.value) && (s.value = null);
      } catch (y) {
        a.value = y;
      } finally {
        r.value = !1;
      }
    }
    function R(y) {
      x.value = Vo(n.value, x.value, y), z();
    }
    function H(y) {
      E.value = y, At({ grouping: y }), z();
    }
    function we(y) {
      P.value = y, At({ groupingdir: y });
    }
    function X(y) {
      w.value = y, At({ calendarmode: y });
    }
    function ue() {
      if (typeof document > "u") return;
      const y = document.getElementById("save"), p = document.getElementById("undo");
      y && (y.classList.remove("btn-primary", "btn-danger"), y.classList.add("btn-danger"), y.disabled = !1), p && (p.classList.remove("btn-primary", "btn-danger"), p.classList.add("btn-danger"), p.disabled = !1);
    }
    function q(y, p, d, f) {
      Object.prototype.hasOwnProperty.call(y, p + "Original") || (y[p + "Original"] = d), y.dirty = !0, y.__dirty || (y.__dirty = {}), y.__dirty[p] = !0, f !== void 0 && (y[p] = f);
      const D = y.id || y.reference;
      Or(D, p, f, {
        hasOperationplanReference: Object.prototype.hasOwnProperty.call(y, "operationplan__reference")
      }), ue();
    }
    function oe(y) {
      if (s.value) {
        if (s.value.reference && s.value.reference === y.reference && y.selected || s.value.operationplan__reference && s.value.operationplan__reference === y.reference && y.selected)
          return;
        delete s.value.selected;
      }
      y.selected = !0, s.value = y;
      const p = y.reference || y.id, d = typeof document < "u" ? document.getElementById("app") : null;
      d && d.dispatchEvent(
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
      for (const f of ["delete_selected", "copy_selected", "edit_selected"]) {
        const D = document.getElementById(f);
        D && (D.disabled = !1);
      }
    }
    function ce(y, p, d) {
      if (!t.editable || t.calendarMode === "day") {
        y.preventDefault();
        return;
      }
      y.dataTransfer.effectAllowed = "move", y.dataTransfer.setData("dragstart", d), y.dataTransfer.setData("dragreference", String(p.id || p.reference));
      const f = y.target && y.target.closest ? y.target.closest("[data-row]") : null;
      y.dataTransfer.setData("dragrow", f ? f.getAttribute("data-row") : ""), y.stopPropagation();
    }
    function se(y, p) {
      if (!t.editable || t.calendarMode === "day") return;
      const d = new Date(y.dataTransfer.getData("dragstart")), f = new Date(p), D = y.dataTransfer.getData("dragreference"), T = y.dataTransfer.getData("dragrow"), M = y.target && y.target.closest ? y.target.closest("[data-row]") : null;
      let j = M ? M.getAttribute("data-row") : T;
      if (E.value === "resource" && T === j && d.getTime() === f.getTime()) {
        y.preventDefault();
        return;
      } else if (E.value !== "resource" && d.getTime() === f.getTime()) {
        y.preventDefault(), j = T;
        return;
      }
      for (const S of o.value) {
        if ((S.id || S.reference) != D) continue;
        const L = (ge) => Object.prototype.hasOwnProperty.call(S, ge), ne = Ee(S, d), pe = Y(S, d);
        if (ne)
          L("operationplan__startdate") ? (q(S, "operationplan__startdate", S.operationplan__startdate, f), S.operationplan__startdate = f, S.startdate = f, S.operationplan__enddate < f && (S.operationplan__enddate = f)) : L("startdate") && (q(S, "startdate", S.startdate, f), S.startdate = f, S.enddate < f && (S.enddate = f));
        else if (pe)
          L("operationplan__enddate") ? (q(S, "operationplan__enddate", S.operationplan__enddate, f), S.operationplan__enddate = f, S.enddate = f, S.operationplan__startdate > f && (S.operationplan__startdate = f)) : L("enddate") && (q(S, "enddate", S.enddate, f), S.enddate = f, S.startdate > f && (S.startdate = f));
        else {
          const ge = (f - d) / 864e5;
          if (L("operationplan__startdate")) {
            const ie = new Date(S.operationplan__startdate);
            ie.setDate(S.operationplan__startdate.getDate() + ge), q(S, "operationplan__startdate", S.operationplan__startdate, ie), S.operationplan__startdate = ie, S.startdate = ie, S.operationplan__enddate < ie && (S.operationplan__enddate = f);
          } else if (L("startdate")) {
            const ie = new Date(S.startdate);
            ie.setDate(S.startdate.getDate() + ge), q(S, "startdate", S.startdate, ie), S.startdate = ie, S.enddate < ie && (S.enddate = ie);
          }
        }
        T !== j && S.resource == T && (q(S, "resource", S.resource, j), S.resource = j);
        break;
      }
      y.preventDefault();
    }
    function Ee(y, p) {
      const d = y.startdate || y.operationplan__startdate;
      if (!d) return !1;
      const f = new Date(d);
      return f.getFullYear() === p.getFullYear() && f.getMonth() === p.getMonth() && f.getDate() === p.getDate();
    }
    function Y(y, p) {
      let d = y.enddate || y.operationplan__enddate;
      if (!d) return !1;
      d = new Date(d);
      const f = y.startdate || y.operationplan__startdate;
      return f && d > new Date(f) && (d = new Date(d - 1)), d.getFullYear() === p.getFullYear() && d.getMonth() === p.getMonth() && d.getDate() === p.getDate();
    }
    function le() {
      z();
    }
    return Bt(
      () => t.calendarMode,
      () => {
        x.value = v(), z();
      }
    ), Bt(
      () => t.search,
      () => z()
    ), Cn(() => {
      h.value = typeof window < "u" && window.groupingcfg || {}, c.value = Ce(), window.addEventListener("spa-board-reload", le), z();
    }), Wt(() => {
      window.removeEventListener("spa-board-reload", le);
    }), (y, p) => (g(), b("div", null, [
      r.value ? (g(), b("div", ps, [...p[13] || (p[13] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : a.value ? (g(), b("div", fs, [
        J($(k(I)("Failed to load calendar data.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: be(z, ["prevent"])
        }, $(k(I)("Retry")), 1)
      ])) : (g(), b("div", ms, [
        l("div", hs, [
          l("div", ws, [
            _.value ? (g(), b("span", gs, [
              l("button", ys, [
                J($(E.value ? k(I)("Group by") + " " + h.value[E.value] : k(I)("No grouping")) + "  ", 1),
                p[14] || (p[14] = l("i", { class: "caret" }, null, -1))
              ]),
              l("ul", bs, [
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[0] || (p[0] = (d) => H(null))
                  }, $(k(I)("No grouping")), 1)
                ]),
                (g(!0), b(he, null, De(h.value, (d, f) => (g(), b("li", { key: f }, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: (D) => H(f)
                  }, $(k(I)("Group by")) + " " + $(d), 9, vs)
                ]))), 128))
              ])
            ])) : W("", !0)
          ]),
          l("div", ks, [
            l("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: p[1] || (p[1] = (d) => R(-1))
            }, [...p[15] || (p[15] = [
              l("i", { class: "fa fa-chevron-left" }, null, -1)
            ])])
          ]),
          l("div", _s, [
            J($(B.value) + " ", 1),
            l("span", Ss, [
              J($(i.value) + " ", 1),
              i.value > o.value.length ? (g(), b("span", Es, $(o.value.length) + " " + $(k(I)("shown")), 1)) : W("", !0)
            ])
          ]),
          l("div", Ds, [
            l("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: p[2] || (p[2] = (d) => R(1))
            }, [...p[16] || (p[16] = [
              l("i", { class: "fa fa-chevron-right" }, null, -1)
            ])])
          ]),
          l("div", Os, [
            l("div", xs, [
              l("button", Rs, [
                J($(N.value[w.value]) + "  ", 1),
                p[17] || (p[17] = l("i", { class: "caret" }, null, -1))
              ]),
              l("ul", Cs, [
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[3] || (p[3] = (d) => X("start"))
                  }, $(N.value.start), 1)
                ]),
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[4] || (p[4] = (d) => X("end"))
                  }, $(N.value.end), 1)
                ]),
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[5] || (p[5] = (d) => X("start_end"))
                  }, $(N.value.start_end), 1)
                ]),
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[6] || (p[6] = (d) => X("duration"))
                  }, $(N.value.duration), 1)
                ])
              ])
            ])
          ])
        ]),
        e.calendarMode === "month" ? (g(), b("div", Ps, [
          l("div", null, [
            l("table", Ts, [
              l("thead", null, [
                l("tr", null, [
                  E.value && P.value !== "desc" ? (g(), b("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: p[7] || (p[7] = (d) => we("desc"))
                  }, [
                    J($(h.value[E.value]) + " ", 1),
                    p[18] || (p[18] = l("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : W("", !0),
                  E.value && P.value === "desc" ? (g(), b("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: p[8] || (p[8] = (d) => we("asc"))
                  }, [
                    J($(h.value[E.value]) + " ", 1),
                    p[19] || (p[19] = l("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : W("", !0),
                  me(l("th", $s, "#", 512), [
                    [tn, m.value]
                  ]),
                  (g(!0), b(he, null, De(de.value, (d, f) => (g(), b("th", {
                    key: f,
                    class: "text-center"
                  }, [
                    l("small", null, $(d), 1)
                  ]))), 128)),
                  l("th", {
                    class: "gutter-column",
                    style: Ve({ width: c.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          l("div", {
            id: "scrollmonthview",
            class: "scrollable",
            style: Ve({ height: _e(45) + "px" })
          }, [
            l("table", As, [
              (g(!0), b(he, null, De(fe.value, (d) => (g(), b("tbody", { key: d }, [
                (g(!0), b(he, null, De(V.value, (f, D) => (g(), b("tr", {
                  key: D,
                  "data-row": d
                }, [
                  E.value && D === 0 ? (g(), b("td", {
                    key: 0,
                    rowspan: V.value.length
                  }, $(d), 9, Ns)) : W("", !0),
                  me(l("td", js, [
                    l("small", null, $(f.week), 1)
                  ], 512), [
                    [tn, m.value]
                  ]),
                  (g(!0), b(he, null, De(f.days, (T) => (g(), b("td", {
                    key: T.key,
                    class: ve(["text-center datecell", { "calendar-outside": T.secondary }]),
                    "data-date": T.key,
                    onDragover: p[9] || (p[9] = be(() => {
                    }, ["prevent"])),
                    onDrop: (M) => se(M, T.key)
                  }, [
                    l("div", null, [
                      l("p", null, [
                        l("strong", null, $(T.label), 1)
                      ]),
                      (g(!0), b(he, null, De(K(T.date, d), (M) => (g(), b("div", {
                        key: M.id || M.reference,
                        class: "card-month",
                        onClick: (j) => oe(M),
                        onDragstart: (j) => ce(j, M, T.key)
                      }, [
                        xe(Ft, {
                          opplan: M,
                          mode: n.value,
                          calendarmode: w.value,
                          editable: e.editable,
                          dt: T,
                          "change-card": q
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 40, Ms))), 128))
                    ])
                  ], 42, Fs))), 128))
                ], 8, Ls))), 128))
              ]))), 128))
            ])
          ], 4)
        ])) : e.calendarMode === "week" ? (g(), b("div", Bs, [
          l("div", null, [
            l("table", Us, [
              l("thead", null, [
                l("tr", null, [
                  E.value && P.value !== "desc" ? (g(), b("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: p[10] || (p[10] = (d) => we("desc"))
                  }, [
                    J($(h.value[E.value]) + " ", 1),
                    p[20] || (p[20] = l("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : W("", !0),
                  E.value && P.value === "desc" ? (g(), b("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: p[11] || (p[11] = (d) => we("asc"))
                  }, [
                    J($(h.value[E.value]) + " ", 1),
                    p[21] || (p[21] = l("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : W("", !0),
                  (g(!0), b(he, null, De(U.value, (d) => (g(), b("th", {
                    key: d.key,
                    class: "text-center weekview-header-label"
                  }, $(d.label), 1))), 128)),
                  l("th", {
                    class: "gutter-column",
                    style: Ve({ width: c.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          l("div", {
            id: "scrollweekview",
            class: "scrollable",
            style: Ve({ height: _e(60) + "px" })
          }, [
            l("table", qs, [
              l("tbody", null, [
                (g(!0), b(he, null, De(fe.value, (d) => (g(), b("tr", {
                  key: d,
                  "data-row": d
                }, [
                  E.value ? (g(), b("td", zs, $(d), 1)) : W("", !0),
                  (g(!0), b(he, null, De(U.value, (f) => (g(), b("td", {
                    key: f.key,
                    class: "datecell",
                    "data-date": f.key,
                    onDragover: p[12] || (p[12] = be(() => {
                    }, ["prevent"])),
                    onDrop: (D) => se(D, f.key)
                  }, [
                    (g(!0), b(he, null, De(K(f.date, d), (D) => (g(), b("div", {
                      key: D.id || D.reference,
                      class: "card-month",
                      onClick: (T) => oe(D),
                      onDragstart: (T) => ce(T, D, f.key)
                    }, [
                      xe(Ft, {
                        opplan: D,
                        mode: n.value,
                        calendarmode: w.value,
                        editable: e.editable,
                        dt: f,
                        "change-card": q
                      }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                    ], 40, Ws))), 128))
                  ], 40, Hs))), 128))
                ], 8, Is))), 128))
              ])
            ])
          ], 4)
        ])) : (g(), b("div", Vs, [
          l("div", {
            id: "scrolldayview",
            class: "scrollable",
            style: Ve({ height: _e(25) + "px" })
          }, [
            l("table", Gs, [
              l("tbody", null, [
                (g(!0), b(he, null, De(fe.value, (d) => (g(), b("tr", {
                  key: d,
                  "data-row": d
                }, [
                  E.value ? (g(), b("td", Js, $(d), 1)) : W("", !0),
                  l("td", {
                    class: "datecell",
                    "data-date": k(Nt)(te.value)
                  }, [
                    l("div", null, [
                      (g(!0), b(he, null, De(K(te.value, d), (f) => (g(), b("div", {
                        key: f.id || f.reference,
                        class: "card-month",
                        onClick: (D) => oe(f)
                      }, [
                        xe(Ft, {
                          opplan: f,
                          mode: n.value,
                          calendarmode: w.value,
                          editable: e.editable,
                          dt: { date: te.value },
                          "change-card": q
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 8, Ks))), 128))
                    ])
                  ], 8, Qs)
                ], 8, Ys))), 128))
              ])
            ])
          ], 4)
        ]))
      ]))
    ]));
  }
}, Zs = { class: "row mt-3" }, el = { class: "col" }, tl = { style: { position: "relative" } }, nl = {
  key: 0,
  id: "filterform"
}, rl = { class: "input-group d-inline-flex w-auto" }, al = ["placeholder"], ol = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, il = { class: "col-auto d-flex ms-auto" }, sl = { key: 0 }, ll = ["href"], dl = { class: "row" }, ul = {
  id: "save_undo",
  class: "col-auto"
}, cl = { class: "d-inline-block" }, pl = {
  class: "btn btn-primary",
  disabled: "",
  id: "save"
}, fl = { class: "d-inline-block" }, ml = {
  class: "btn btn-primary",
  disabled: "",
  id: "undo"
}, hl = ["value"], wl = ["name"], gl = { class: "dropdown d-inline" }, yl = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, bl = {
  class: "dropdown-menu",
  id: "actionsul"
}, vl = ["name"], kl = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, _l = {
  class: "btn-group",
  role: "group"
}, Sl = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "gridmode",
  name: "mode"
}, El = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "kanbanmode",
  name: "mode"
}, Dl = {
  class: "btn-group dropdown",
  "data-bs-placement": "top"
}, Ol = { class: "dropdown-menu" }, xl = {
  class: "dropdown-item",
  id: "calendarmonth"
}, Rl = { href: "#" }, Cl = {
  class: "dropdown-item",
  id: "calendarweek"
}, Pl = { href: "#" }, Tl = {
  class: "dropdown-item",
  id: "calendarday"
}, $l = { href: "#" }, Al = { class: "d-inline-block" }, Ll = { class: "d-inline-block" }, Nl = {
  class: "btn d-none btn-sm btn-primary",
  id: "zoomin",
  "data-bs-placement": "top"
}, jl = {
  class: "btn d-none btn-sm btn-primary",
  id: "zoomout",
  "data-bs-placement": "top"
}, Fl = { class: "row text-center" }, Ml = {
  id: "content-main",
  class: "col-md-12",
  style: { "min-height": "150px", "margin-top": "0.7em" }
}, Bl = { style: { "min-height": "120px" } }, Ul = {
  key: 0,
  class: "text-center py-4"
}, ql = {
  key: 1,
  class: "alert alert-warning py-2 mt-2"
}, Il = {
  __name: "OperationPlanView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = gr(), r = Tn(), a = ee(0), o = ae(() => t.meta.report || {}), i = ae(() => t.meta.permissions || {}), s = ae(() => t.meta.actions || []), c = ae(() => re(t.meta.post_title || t.meta.title || "")), m = ae(() => t.meta.help_url), h = ae(() => !!(o.value.editable && i.value.haschangeperm)), _ = ae(() => n.path), O = Tr({
      meta: t.meta,
      origin: { path: t.origin, prefix: "", search: t.search },
      store: r,
      t: I
    }), E = O.mode, P = O.widgetStatus, w = ae(() => String(E.value).startsWith("calendar")), N = ae(() => E.value === "calendarweek" ? "week" : E.value === "calendarday" ? "day" : "month");
    Bt(
      () => Object.keys(Ge.dirty).length,
      (Q) => {
        const C = document.getElementById("save"), z = document.getElementById("undo");
        C && (Q > 0 ? (C.classList.remove("btn-primary"), C.classList.add("btn-danger"), C.disabled = !1, z && (z.classList.remove("btn-primary"), z.classList.add("btn-danger"), z.disabled = !1)) : (C.classList.add("btn-primary"), C.classList.remove("btn-danger"), C.disabled = !0, z && (z.classList.add("btn-primary"), z.classList.remove("btn-danger"), z.disabled = !0)));
      }
    );
    function v() {
      a.value += 1;
    }
    function x(Q) {
      window.grid.showFieldList(Q.target);
    }
    function F(Q) {
      window.grid.keyDownSearch(Q);
    }
    function B() {
      window.grid.showFilter();
    }
    function te() {
      window.grid.resetFilter();
    }
    function de() {
      window.grid.showBucket();
    }
    function U() {
      window.grid.showExport(!0, t.meta.scenario_permissions);
    }
    function V() {
      window.grid.showCustomize(!1);
    }
    function G() {
      O.init().catch(() => {
      });
    }
    function fe() {
      window.import_show("", void 0, !0);
    }
    function K() {
      const Q = t.meta.model;
      Q && (window.location.href = `${r.prefix}/data/${Q.app_label}/${Q.model_name}/add/`);
    }
    function Ce() {
      const Q = document.getElementById("app");
      Q ? Q.dispatchEvent(new CustomEvent("triggerCopy")) : window.grid.showCopy();
    }
    function _e() {
      const Q = t.meta.model, C = Q ? `${r.prefix}/data/${Q.app_label}/${Q.model_name}/` : "", z = document.getElementById("app");
      z ? z.dispatchEvent(new CustomEvent("triggerDelete", { detail: { url: C } })) : window.grid.showDelete(C);
    }
    return Cn(async () => {
      await mr(), await O.init(), window.addEventListener("spa-board-reload", v);
    }), Wt(() => {
      window.removeEventListener("spa-board-reload", v), O.destroy();
    }), (Q, C) => {
      const z = hr("tooltip");
      return g(), b("div", null, [
        l("div", Zs, [
          l("div", el, [
            l("h1", tl, [
              J($(c.value), 1),
              l("small", null, [
                C[3] || (C[3] = J("  ", -1)),
                o.value.filterable ? (g(), b("span", nl, [
                  C[1] || (C[1] = l("span", { id: "curfilter" }, null, -1)),
                  C[2] || (C[2] = J("   ", -1)),
                  l("div", rl, [
                    l("input", {
                      id: "addsearch",
                      class: "form-control ps-2 pe-2",
                      placeholder: k(I)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: x,
                      onKeydown: F
                    }, null, 40, al),
                    me((g(), b("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: B
                    }, [...C[0] || (C[0] = [
                      l("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [z, k(I)("Filter editor")]
                    ])
                  ]),
                  me((g(), b("div", ol, [
                    l("div", null, [
                      l("i", {
                        id: "resetfilter",
                        onClick: te,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [z, k(re)(k(I)("clear filters"))]
                  ])
                ])) : W("", !0),
                C[4] || (C[4] = J("   ", -1)),
                C[5] || (C[5] = l("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          l("div", il, [
            m.value ? (g(), b("h1", sl, [
              me((g(), b("a", {
                class: "ms-1",
                href: "/static/doc/" + m.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...C[6] || (C[6] = [
                l("span", { class: "fa fa-question" }, null, -1)
              ])], 8, ll)), [
                [z, k(re)(k(I)("help"))]
              ])
            ])) : W("", !0)
          ])
        ]),
        l("div", dl, [
          l("div", ul, [
            !e.meta.is_popup && o.value.editable && i.value.haschangeperm ? (g(), b(he, { key: 0 }, [
              me((g(), b("span", cl, [
                l("button", pl, [
                  C[7] || (C[7] = l("i", { class: "fa fa-spinner fa-spin d-none" }, null, -1)),
                  J(" " + $(k(re)(k(I)("Save"))), 1)
                ])
              ])), [
                [z, k(re)(k(I)("save changes"))]
              ]),
              me((g(), b("span", fl, [
                l("button", ml, $(k(re)(k(I)("Undo"))), 1)
              ])), [
                [z, k(re)(k(I)("undo changes"))]
              ]),
              s.value.length ? (g(), b(he, { key: 0 }, [
                s.value.length === 1 ? (g(), b(he, { key: 0 }, [
                  l("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: s.value[0].name
                  }, null, 8, hl),
                  l("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: s.value[0].name
                  }, $(k(re)(s.value[0].label)), 9, wl)
                ], 64)) : (g(), b(he, { key: 1 }, [
                  C[8] || (C[8] = l("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  l("div", gl, [
                    l("button", yl, [
                      l("span", null, $(k(re)(k(I)("select action"))), 1)
                    ]),
                    l("ul", bl, [
                      (g(!0), b(he, null, De(s.value, (R) => (g(), b("li", {
                        key: R.name
                      }, [
                        l("a", {
                          class: "dropdown-item",
                          name: R.name
                        }, $(k(re)(R.label)), 9, vl)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : W("", !0)
            ], 64)) : W("", !0)
          ]),
          l("div", kl, [
            l("div", _l, [
              me((g(), b("button", Sl, [...C[9] || (C[9] = [
                l("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [z, k(re)(k(I)("display table"))]
              ]),
              me((g(), b("button", El, [...C[10] || (C[10] = [
                l("span", {
                  class: "fa fa-columns fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [z, k(re)(k(I)("display kanban cards"))]
              ]),
              me((g(), b("div", Dl, [
                C[11] || (C[11] = l("button", {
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
                l("ul", Ol, [
                  l("li", xl, [
                    l("a", Rl, $(k(re)(k(I)("month"))), 1)
                  ]),
                  l("li", Cl, [
                    l("a", Pl, $(k(re)(k(I)("week"))), 1)
                  ]),
                  l("li", Tl, [
                    l("a", $l, $(k(re)(k(I)("day"))), 1)
                  ])
                ])
              ])), [
                [z, k(re)(k(I)("display calendar"))]
              ])
            ]),
            i.value.hasaddperm ? me((g(), b("button", {
              key: 0,
              class: "btn btn-sm btn-primary",
              onClick: K,
              "data-bs-placement": "top"
            }, [...C[12] || (C[12] = [
              l("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [z, k(I)("Create new object")]
            ]) : W("", !0),
            me((g(), b("span", Al, [
              i.value.hasaddperm && !e.meta.is_popup && o.value.canDuplicate ? (g(), b("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                disabled: "",
                id: "copy_selected",
                onClick: Ce,
                "data-bs-placement": "top"
              }, [...C[13] || (C[13] = [
                l("span", { class: "fa fa-copy" }, null, -1)
              ])])) : W("", !0)
            ])), [
              [z, k(re)(k(I)("Copy selected objects"))]
            ]),
            me((g(), b("span", Ll, [
              i.value.hasdeleteperm && !e.meta.is_popup ? (g(), b("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                disabled: "",
                id: "delete_selected",
                onClick: _e,
                "data-bs-placement": "top"
              }, [...C[14] || (C[14] = [
                l("span", { class: "fa fa-minus" }, null, -1)
              ])])) : W("", !0)
            ])), [
              [z, k(re)(k(I)("Delete selected objects"))]
            ]),
            o.value.hasTimeBuckets ? me((g(), b("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: de,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...C[15] || (C[15] = [
              l("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [z, k(re)(k(I)("set time horizon"))]
            ]) : W("", !0),
            me((g(), b("button", Nl, [...C[16] || (C[16] = [
              l("span", { class: "fa fa-search-plus" }, null, -1)
            ])])), [
              [z, k(re)(k(I)("Zoom in"))]
            ]),
            me((g(), b("button", jl, [...C[17] || (C[17] = [
              l("span", { class: "fa fa-search-minus" }, null, -1)
            ])])), [
              [z, k(re)(k(I)("Zoom out"))]
            ]),
            i.value.hasaddperm ? me((g(), b("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: fe
            }, [...C[18] || (C[18] = [
              l("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [z, k(re)(k(I)("Import CSV or Excel file"))]
            ]) : W("", !0),
            me((g(), b("button", {
              class: "btn btn-sm btn-primary",
              onClick: U,
              "data-bs-placement": "top"
            }, [...C[19] || (C[19] = [
              l("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [z, k(re)(k(I)("export as CSV or Excel file"))]
            ]),
            me((g(), b("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: V,
              "data-bs-placement": "top"
            }, [...C[20] || (C[20] = [
              l("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [z, k(re)(k(I)("customize"))]
            ])
          ])
        ]),
        l("div", null, [
          l("div", Fl, [
            l("div", Ml, [
              l("div", {
                id: "tablemode",
                class: ve({ "d-none": k(E) !== "table" })
              }, [...C[21] || (C[21] = [
                l("table", {
                  id: "grid",
                  class: "table table-striped",
                  style: { "background-color": "white" }
                }, null, -1),
                l("div", { id: "gridpager" }, null, -1)
              ])], 2),
              l("div", {
                id: "calendar",
                class: ve(["col-md-12", { "d-none": !w.value }])
              }, [
                w.value ? (g(), Le(Xs, {
                  key: "cal-" + a.value,
                  "report-path": _.value,
                  search: e.search,
                  "calendar-mode": N.value,
                  "anchor-date": e.meta.current_date,
                  "default-calendarmode": o.value.calendarmode,
                  "horizon-start": e.meta.report_startdate,
                  "horizon-end": e.meta.report_enddate,
                  editable: h.value,
                  store: k(r)
                }, null, 8, ["report-path", "search", "calendar-mode", "anchor-date", "default-calendarmode", "horizon-start", "horizon-end", "editable", "store"])) : W("", !0)
              ], 2),
              l("div", {
                id: "kanban",
                class: ve(["row", { "d-none": k(E) !== "kanban" }])
              }, null, 2)
            ]),
            C[22] || (C[22] = l("span", {
              id: "resize-handle",
              class: "fa fa-bars handle",
              style: { display: "inline-block" }
            }, null, -1))
          ]),
          C[23] || (C[23] = l("svg", {
            width: "0",
            height: "0"
          }, [
            l("defs", { id: "gradients" })
          ], -1))
        ]),
        l("div", Bl, [
          k(P) === "loading" ? (g(), b("div", Ul, [...C[24] || (C[24] = [
            l("div", {
              class: "spinner-border",
              role: "status",
              "aria-hidden": "true"
            }, null, -1)
          ])])) : k(P) === "error" ? (g(), b("div", ql, [
            C[25] || (C[25] = J(" Detail panel failed to load ", -1)),
            l("button", {
              class: "btn btn-sm btn-outline-secondary ms-2",
              type: "button",
              onClick: G
            }, "Retry")
          ])) : W("", !0),
          C[26] || (C[26] = l("div", { id: "app" }, null, -1))
        ]),
        C[27] || (C[27] = l("div", {
          id: "popup",
          class: "modal fade in",
          role: "dialog",
          style: { "z-index": "10000" }
        }, null, -1))
      ]);
    };
  }
}, zl = {
  key: 0,
  class: "text-center mt-5"
}, Hl = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Wl = {
  __name: "OperationPlanReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: a, reload: o, origin: i, search: s } = Vt(["operationplan"]);
    return (c, m) => (g(), b("div", null, [
      k(n) ? (g(), b("div", zl, [...m[1] || (m[1] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : k(a) ? (g(), Le(k(Gt), { key: 1 })) : k(r) ? (g(), b("div", Hl, [
        J($(k(I)("Failed to load this report.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: m[0] || (m[0] = be((...h) => k(o) && k(o)(...h), ["prevent"]))
        }, $(k(I)("Retry")), 1)
      ])) : k(t) ? (g(), Le(Il, {
        key: 3,
        meta: k(t),
        origin: k(i),
        search: k(s)
      }, null, 8, ["meta", "origin", "search"])) : W("", !0)
    ]));
  }
};
function Vl() {
  return typeof window > "u" ? null : window.d3 || null;
}
function cr(e) {
  return !e || !e.scale ? !1 : typeof e.scale.ordinal == "function" && typeof e.scale.linear == "function" && typeof e.select == "function" && typeof (e.svg && e.svg.axis) == "function" && typeof (e.svg && e.svg.line) == "function";
}
function Gl() {
  const e = Vl();
  return cr(e) ? e : null;
}
function Yl(e) {
  return e && cr(e) ? e : Gl();
}
function Jl(e) {
  return e || typeof window < "u" && window.graph || null;
}
function ut(e) {
  const t = e || (typeof document < "u" ? document : null);
  if (!(!t || typeof t.querySelectorAll != "function"))
    try {
      t.querySelectorAll("svg").forEach((n) => n.remove());
    } catch {
    }
}
function Ql({ t: e = (a) => a, onViewChange: t = null, d3: n = null, graph: r = null } = {}) {
  let a = [], o = /* @__PURE__ */ new Date(), i = /* @__PURE__ */ new Date(), s = /* @__PURE__ */ new Date(), c = /* @__PURE__ */ new Date(), m = 0, h = 0, _ = null, O = null, E = null, P = null, w = null, N = null, v = null, x = null, F = null;
  const B = () => Yl(n), te = () => Jl(r);
  function de(R) {
    var we, X, ue;
    const H = R === "focus" ? x : F;
    if (H) {
      if (H.nodeType === 1) {
        if ((we = H.matches) != null && we.call(H, "#focusgraph,#contextgraph,[data-d3-focus],[data-d3-context]")) return H;
        const q = R === "focus" ? "#focusgraph,[data-d3-focus]" : "#contextgraph,[data-d3-context]", oe = (X = H.querySelector) == null ? void 0 : X.call(H, q);
        return oe || H;
      }
      if (typeof H == "object" && ((ue = H.el) == null ? void 0 : ue.nodeType) === 1) return H.el;
    }
    return typeof document < "u" ? document.getElementById(R === "focus" ? "focusgraph" : "contextgraph") : null;
  }
  const U = () => de("context"), V = () => de("focus"), G = (R) => R ? R.clientWidth : 0, fe = (R) => R ? R.clientHeight : 0, K = (R) => {
    R && (R.innerHTML = "");
  };
  function Ce() {
    for (const R of a)
      R[0] = new Date(R[0]), R[1] = new Date(R[1]), _ || (_ = R[0]), O = R[1], R[3] < m && (m = R[3]), R[3] > h && (h = R[3]), R[5] < m && (m = R[5]), R[5] > h && (h = R[5]);
  }
  function _e() {
    t && t(s, c);
  }
  function Q() {
    const R = B();
    if (!R || !R.scale || typeof R.scale.linear != "function") return;
    const H = U(), we = G(H), X = fe(H);
    K(H);
    const ue = R.select(H).append("svg").attr("width", we).attr("height", X), q = R.scale.linear().rangeRound([50, we]).domain([_, O]), oe = R.scale.linear().rangeRound([0, X]).domain([h, m]), ce = [];
    let se = null, Ee = 0;
    for (const y of a) {
      se === null && (ce.push([q(s), oe(0)]), se = oe(y[5]), ce.push([q(s), se]));
      const p = q(y[1]);
      ce.push([p, se !== null ? se : oe(m)]), se = oe(y[3]), ce.push([p, se]), Ee = p;
    }
    ce.push([Ee, oe(0)]), ce.push([q(o), oe(0)]);
    const Y = R.svg.line().x((y) => y[0]).y((y) => y[1]);
    ue.append("svg:path").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("stroke-width", 0).attr("d", Y(ce)), E = R.svg.brush().x(q).extent([s, c]).on("brush", function() {
      if (E.empty())
        s = new Date(o.getTime()), c = new Date(i.getTime());
      else {
        const y = E.extent();
        s = new Date(y[0]), c = new Date(y[1]);
      }
      _e(), C();
    });
    const le = ue.append("g").call(E);
    le.selectAll(".extent").attr("x", q(s)).attr("width", q(c) - q(s)).attr("y", X / 4).attr("fill", "gray").attr("opacity", 0.4).attr("height", X / 2), le.selectAll(".resize").append("rect").attr("width", 4).attr("fill", "gray").attr("transform", "translate(-2," + X / 4 + ")").attr("rx", 2).attr("ry", 2).attr("height", X / 2);
  }
  function C(R = null) {
    const H = B();
    if (!H || !H.scale || typeof H.scale.linear != "function") return;
    const we = V(), X = G(we), ue = fe(we), q = te();
    let oe = R;
    if (!oe && typeof window < "u" && window.jQuery)
      try {
        oe = window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || [];
      } catch {
        oe = [];
      }
    oe = oe || [], K(we);
    const ce = H.select(we).append("svg").attr("width", X).attr("height", ue).append("g").attr("transform", "translate(50,10)");
    ce.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", X - 50).attr("height", ue);
    const se = H.scale.linear().rangeRound([0, X - 50]).domain([s, c]), Ee = H.scale.linear().rangeRound([0, ue - 30]).domain([h, m]), Y = [];
    let le = null, y = 0;
    for (const j of a) {
      const S = se(j[1]);
      le === null && (Y.push([se(s), Ee(0)]), le = Ee(j[5]), Y.push([se(s), le])), Y.push([S, le !== null ? le : Ee(m)]), le = Ee(j[3]), Y.push([S, le]), y = S;
    }
    Y.push([y, Ee(0)]), Y.push([se(s), Ee(0)]);
    const p = H.svg.line().x((j) => j[0]).y((j) => j[1]);
    ce.append("svg:path").attr("stroke", "#E68BBA00").attr("stroke-width", 0).attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("clip-path", "url(#clip)").attr("d", p(Y)), ce.selectAll("g").data(a).enter().append("rect").filter((j) => j[1] >= s && j[0] <= c).attr("x", (j) => se(j[0])).attr("width", (j) => se(j[1]) - se(j[0])).attr("y", 0).attr("fill", "black").attr("height", ue - 20).attr("opacity", (j) => oe.includes("" + j[4]) ? 0.2 : 0).attr("clip-path", "url(#clip)").on("mouseenter", function(j) {
      if (typeof window < "u" && window.jQuery)
        try {
          window.jQuery("#grid").jqGrid("resetSelection"), j[4] && window.jQuery("#grid").jqGrid("setSelection", j[4], !1);
        } catch {
        }
      const S = typeof window < "u" && window.gettext || ((ie) => ie), L = typeof window < "u" ? window.datetimeformat : void 0, ne = typeof window < "u" ? window.moment : null, pe = (ie) => ne ? ne(ie).format(L) : String(ie), ge = typeof window < "u" && window.interpolate || ((ie, Et) => Et.reduce((Fe, pr) => Fe.replace("%s", pr), ie));
      j[4] ? q && q.showTooltip(
        ge(S("Between %s<br>and %s<br>the entry %s<br>sets value %s"), [
          pe(j[0]),
          pe(j[1]),
          j[4],
          j[5]
        ])
      ) : q && q.showTooltip(
        ge(S("Between %s<br>and %s<br>the default value %s is set"), [
          pe(j[0]),
          pe(j[1]),
          j[5]
        ])
      );
    }).on("mouseleave", () => q && q.hideTooltip()).on("mousemove", () => q && q.moveTooltip());
    const d = H.svg.axis().scale(Ee).orient("left").ticks(4).tickFormat(H.format("s"));
    ce.append("g").attr("class", "y axis").call(d);
    const f = [], D = Math.max((c - s) / 10, 864e5);
    let T = new Date(s.getTime() + 864e5);
    for (; T < c; )
      T = new Date(T.getFullYear(), T.getMonth(), T.getDate()), f.push(T), T = new Date(T.getTime() + D);
    const M = H.svg.axis().scale(se).orient("bottom").tickValues(f).tickFormat((j) => {
      const S = typeof window < "u" ? window.moment : null;
      return S ? S(new Date(j)).format(typeof window < "u" ? window.dateformat : void 0) : new Date(j).toLocaleDateString();
    });
    ce.append("g").attr("class", "x axis").attr("transform", "translate(0," + (ue - 30) + ")").call(M), P = H.behavior.zoom().x(se).on("zoom", function() {
      const j = N.getTime() - w.getTime(), S = j / H.event.scale - j, L = 0;
      s = new Date(w.getTime() - S / 2 + L), c = new Date(N.getTime() + S / 2 + L), s < o && (s = new Date(o.getTime())), c > i && (c = new Date(i.getTime())), E.extent([s, c]), _e(), Q(), C();
    }).on("zoomstart", function() {
      w = new Date(s.getTime()), N = new Date(c.getTime());
    }), ce.call(P);
  }
  function z() {
    Q(), C();
  }
  return {
    // Vue-idiomatic mount: D3Chart passes the container element (or an object
    // { focus, context }). Classic pages keep calling init() with globals.
    mount(R, H = null, we = null) {
      var ue, q;
      const X = we || H;
      if (R && (R.nodeType === 1 ? (x = ((ue = R.querySelector) == null ? void 0 : ue.call(R, "[data-d3-focus],#focusgraph")) || R, F = ((q = R.querySelector) == null ? void 0 : q.call(R, "[data-d3-context],#contextgraph")) || R, x === F && R.childElementCount > 1 && (x = R.children[0], F = R.children[1] || R)) : typeof R == "object" && (R.focus && (x = R.focus), R.context && (F = R.context), R.focusEl && (x = R.focusEl), R.contextEl && (F = R.contextEl))), X && typeof X == "object" && (X.focus && (x = X.focus), X.context && (F = X.context), X.events)) {
        setEvents(X.events);
        return;
      }
      if (H && H.events) {
        setEvents(H.events);
        return;
      }
      z();
    },
    update(R) {
      R && R.events ? setEvents(R.events) : z();
    },
    init(R, H, we) {
      a = R || [], o = H, i = we, s = new Date(o.getTime()), c = new Date((o.getTime() + i.getTime()) / 2), m = 0, h = 0, _ = null, O = null, Ce(), z(), _e(), v = () => z();
      try {
        typeof window < "u" && window.jQuery ? window.jQuery(window).resize(v) : typeof window < "u" && window.addEventListener("resize", v);
      } catch {
      }
    },
    drawFocus: C,
    drawGraphs: C,
    redraw: z,
    /** Replace the timeline after the data changed, keeping the view range. */
    setEvents(R) {
      a = R || [], m = 0, h = 0, _ = null, O = null, Ce(), z();
    },
    destroy(R = null) {
      if (v) {
        try {
          typeof window < "u" && window.jQuery ? window.jQuery(window).off("resize", v) : window.removeEventListener("resize", v);
        } catch {
        }
        v = null;
      }
      try {
        ut(R || x), ut(R || F), R || (ut(typeof document < "u" ? document.getElementById("focusgraph") : null), ut(typeof document < "u" ? document.getElementById("contextgraph") : null));
      } catch {
      }
      x = null, F = null;
    }
  };
}
const Kl = { class: "row" }, Xl = { class: "row" }, Zl = { key: 0 }, ed = {
  class: "row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly",
  style: { "max-width": "1400px" }
}, td = { class: "col-auto d-flex align-items-center" }, nd = { class: "d-inline-block me-3" }, rd = ["disabled"], ad = { class: "d-inline-block me-2" }, od = { class: "mt-1 help-block" }, id = { class: "d-inline-block me-2" }, sd = { class: "mt-1 help-block" }, ld = { class: "d-inline-block me-2" }, dd = { class: "mt-1 help-block" }, ud = { class: "col-auto d-flex align-items-center" }, cd = ["id", "onUpdate:modelValue"], pd = { class: "mt-1 help-block" }, fd = { class: "col-auto d-flex align-items-center" }, md = { class: "d-inline-block ms-2 me-2" }, hd = { class: "mt-1 help-block" }, wd = { class: "d-inline-block" }, gd = { class: "mt-1 help-block" }, yd = {
  __name: "CalendarDetailView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = Tn(), { d3: r, graph: a } = br(), o = ee(null), i = ee(null), s = ae(() => !!(t.meta.permissions && t.meta.permissions.hasaddperm)), c = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], m = ee(c.map(() => !0)), h = ee(""), _ = ee(""), O = ee(""), E = ee("00:00:00"), P = ee("23:59:59");
    let w = null;
    function N(U, V) {
      if (!U) return V;
      const G = new Date(typeof U == "string" ? U.replace(" ", "T") : U);
      return isNaN(G.getTime()) ? V : G;
    }
    function v(U) {
      const V = (G) => ("0" + G).slice(-2);
      return `${U.getFullYear()}-${V(U.getMonth() + 1)}-${V(U.getDate())}T00:00`;
    }
    function x(U, V) {
      h.value = v(U), _.value = v(V);
    }
    function F() {
      const U = t.meta.extra || {}, V = N(t.meta.report_startdate, /* @__PURE__ */ new Date()), G = N(t.meta.report_enddate, /* @__PURE__ */ new Date());
      w = Ql({
        t: I,
        onViewChange: x,
        d3: r.value,
        graph: a.value || (typeof window < "u" ? window.graph : null)
      }), typeof w.mount == "function" && w.mount(
        { focus: o.value, context: i.value },
        { events: U.events || [] }
      ), w.init(U.events || [], V, G), typeof w.mount == "function" && w.mount({ focus: o.value, context: i.value });
    }
    function B() {
      w && w.drawFocus();
    }
    async function te() {
      try {
        const U = n.prefix || "", V = U && t.origin.startsWith(U) ? t.origin.slice(U.length) : t.origin, G = await nn(`${V}?format=events`, {}, n);
        w && G && G.events && w.setEvents(G.events);
      } catch (U) {
        console.error("Failed to refresh calendar events", U);
      }
      window.jQuery && window.jQuery("#grid").trigger("reloadGrid");
    }
    async function de() {
      if (!w) return;
      const U = t.meta.extra || {}, V = [
        {
          calendar: U.calendar,
          startdate: h.value,
          enddate: _.value,
          value: O.value,
          priority: U.minpriority,
          monday: m.value[0],
          tuesday: m.value[1],
          wednesday: m.value[2],
          thursday: m.value[3],
          friday: m.value[4],
          saturday: m.value[5],
          sunday: m.value[6],
          starttime: E.value,
          endtime: P.value
        }
      ];
      try {
        await nn(
          "/api/input/calendarbucket/",
          { method: "POST", body: JSON.stringify(V), headers: { "Content-Type": "application/json" } },
          n
        ), await te();
      } catch (G) {
        console.error("Failed to add calendar bucket", G);
      }
    }
    return Wt(() => {
      if (w) {
        try {
          w.destroy({ focus: o.value, context: i.value });
        } catch {
          try {
            w.destroy();
          } catch {
          }
        }
        w = null;
      }
    }), (U, V) => (g(), Le(k($n), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "save-callback": te,
      onGridReady: F,
      onRowSelected: B
    }, {
      "before-table": Pn(() => [
        l("div", Kl, [
          l("div", {
            ref_key: "focusGraphEl",
            ref: o,
            "data-d3-focus": "",
            id: "focusgraph",
            style: { clear: "both", height: "210px", padding: "10px" }
          }, null, 512)
        ]),
        l("div", Xl, [
          l("div", {
            ref_key: "contextGraphEl",
            ref: i,
            "data-d3-context": "",
            id: "contextgraph",
            style: { clear: "both", height: "50px", padding: "10px" }
          }, null, 512)
        ]),
        s.value ? (g(), b("form", Zl, [
          l("div", ed, [
            l("div", td, [
              l("div", nd, [
                l("button", {
                  type: "button",
                  class: "btn btn-primary d-block",
                  id: "add_button",
                  disabled: !O.value,
                  onClick: de
                }, $(k(re)(k(I)("Add"))), 9, rd)
              ]),
              l("div", ad, [
                me(l("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_start_date",
                  "onUpdate:modelValue": V[0] || (V[0] = (G) => h.value = G)
                }, null, 512), [
                  [Ke, h.value]
                ]),
                l("div", od, $(k(re)(k(I)("start date"))), 1)
              ]),
              l("div", id, [
                me(l("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_end_date",
                  "onUpdate:modelValue": V[1] || (V[1] = (G) => _.value = G)
                }, null, 512), [
                  [Ke, _.value]
                ]),
                l("div", sd, $(k(re)(k(I)("end date"))), 1)
              ]),
              l("div", ld, [
                me(l("input", {
                  type: "number",
                  style: { width: "6em" },
                  class: "form-control d-inline",
                  id: "add_value",
                  "onUpdate:modelValue": V[2] || (V[2] = (G) => O.value = G)
                }, null, 512), [
                  [Ke, O.value]
                ]),
                l("div", dd, $(k(re)(k(I)("value"))), 1)
              ])
            ]),
            l("div", ud, [
              (g(), b(he, null, De(c, (G, fe) => l("div", {
                key: G,
                class: "d-inline-block",
                style: { "text-align": "center" }
              }, [
                me(l("input", {
                  class: "form-check-input",
                  type: "checkbox",
                  id: "add_" + G,
                  "onUpdate:modelValue": (K) => m.value[fe] = K
                }, null, 8, cd), [
                  [wr, m.value[fe]]
                ]),
                l("div", pd, " " + $(k(re)(k(I)(G))) + " ", 1)
              ])), 64))
            ]),
            l("div", fd, [
              l("div", md, [
                me(l("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_start_time",
                  "onUpdate:modelValue": V[3] || (V[3] = (G) => E.value = G)
                }, null, 512), [
                  [Ke, E.value]
                ]),
                l("div", hd, $(k(re)(k(I)("start time"))), 1)
              ]),
              l("div", wd, [
                me(l("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_end_time",
                  "onUpdate:modelValue": V[4] || (V[4] = (G) => P.value = G)
                }, null, 512), [
                  [Ke, P.value]
                ]),
                l("div", gd, $(k(re)(k(I)("end time"))), 1)
              ])
            ])
          ])
        ])) : W("", !0)
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, bd = {
  key: 0,
  class: "text-center mt-5"
}, vd = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, kd = {
  __name: "CalendarDetailReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: a, reload: o, origin: i, search: s } = Vt(["calendardetail"]);
    return (c, m) => (g(), b("div", null, [
      k(n) ? (g(), b("div", bd, [...m[1] || (m[1] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : k(a) ? (g(), Le(k(Gt), { key: 1 })) : k(r) ? (g(), b("div", vd, [
        J($(k(I)("Failed to load this report.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: m[0] || (m[0] = be((...h) => k(o) && k(o)(...h), ["prevent"]))
        }, $(k(I)("Retry")), 1)
      ])) : k(t) ? (g(), Le(yd, {
        key: 3,
        meta: k(t),
        origin: k(i),
        search: k(s)
      }, null, 8, ["meta", "origin", "search"])) : W("", !0)
    ]));
  }
}, _d = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = ee(null);
    return (n, r) => (g(), Le(k($n), {
      meta: e.meta,
      origin: e.origin,
      search: e.search
    }, {
      "before-table": Pn(() => [
        l("div", {
          ref_key: "graphHost",
          ref: t,
          "data-d3-path": "",
          id: "svggraph",
          style: { clear: "both", height: "400px", padding: "10px", overflow: "auto" }
        }, null, 512)
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, Sd = {
  key: 0,
  class: "text-center mt-5"
}, Ed = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Dd = {
  __name: "PathReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: a, reload: o, origin: i, search: s } = Vt(["path"]);
    return (c, m) => (g(), b("div", null, [
      k(n) ? (g(), b("div", Sd, [...m[1] || (m[1] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : k(a) ? (g(), Le(k(Gt), { key: 1 })) : k(r) ? (g(), b("div", Ed, [
        J($(k(I)("Failed to load this report.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: m[0] || (m[0] = be((...h) => k(o) && k(o)(...h), ["prevent"]))
        }, $(k(I)("Retry")), 1)
      ])) : k(t) ? (g(), Le(_d, {
        key: 3,
        meta: k(t),
        origin: k(i),
        search: k(s)
      }, null, 8, ["meta", "origin", "search"])) : W("", !0)
    ]));
  }
}, ye = (e, t, n) => ({
  path: e,
  name: t,
  component: vr,
  meta: { app: "input", reportKey: n }
}), Z = (e, t, n) => ({
  path: e,
  name: t,
  component: Wl,
  meta: { app: "input", reportKey: n }
}), Ae = (e, t, n) => ({
  path: e,
  name: t,
  component: Dd,
  meta: { app: "input", reportKey: n }
}), Od = [
  // Master data grids.
  ye("/data/input/buffer/", "input-buffer-list", "freppledb.input.views.inventory.BufferList"),
  ye("/data/input/calendar/", "input-calendar-list", "freppledb.input.views.manufacturing.CalendarList"),
  ye("/data/input/calendarbucket/", "input-calendarbucket-list", "freppledb.input.views.manufacturing.CalendarBucketList"),
  ye("/data/input/customer/", "input-customer-list", "freppledb.input.views.sales.CustomerList"),
  ye("/data/input/deliveryorder/", "input-deliveryorder-list", "freppledb.input.views.sales.DeliveryOrderList"),
  ye("/data/input/demand/", "input-demand-list", "freppledb.input.views.sales.DemandList"),
  ye("/data/input/item/", "input-item-list", "freppledb.input.views.sales.ItemList"),
  ye("/data/input/itemdistribution/", "input-itemdistribution-list", "freppledb.input.views.inventory.ItemDistributionList"),
  ye("/data/input/itemsupplier/", "input-itemsupplier-list", "freppledb.input.views.purchasing.ItemSupplierList"),
  ye("/data/input/location/", "input-location-list", "freppledb.input.views.sales.LocationList"),
  ye("/data/input/operation/", "input-operation-list", "freppledb.input.views.manufacturing.OperationList"),
  ye("/data/input/operationdependency/", "input-operationdependency-list", "freppledb.input.views.manufacturing.OperationDependencyList"),
  ye("/data/input/operationmaterial/", "input-operationmaterial-list", "freppledb.input.views.manufacturing.OperationMaterialList"),
  ye("/data/input/operationresource/", "input-operationresource-list", "freppledb.input.views.manufacturing.OperationResourceList"),
  ye("/data/input/resourceskill/", "input-resourceskill-list", "freppledb.input.views.capacity.ResourceSkillList"),
  ye("/data/input/setupmatrix/", "input-setupmatrix-list", "freppledb.input.views.capacity.SetupMatrixList"),
  ye("/data/input/setuprule/", "input-setuprule-list", "freppledb.input.views.capacity.SetupRuleList"),
  ye("/data/input/skill/", "input-skill-list", "freppledb.input.views.capacity.SkillList"),
  ye("/data/input/suboperation/", "input-suboperation-list", "freppledb.input.views.manufacturing.SubOperationList"),
  ye("/data/input/supplier/", "input-supplier-list", "freppledb.input.views.purchasing.SupplierList"),
  ye("/data/input/deliveryorder/item/:name(.+)/", "input-deliveryorder-item", "freppledb.input.views.sales.DeliveryOrderList"),
  ye("/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-deliveryorder-consumed", "freppledb.input.views.sales.DeliveryOrderList"),
  ye("/data/input/resource/", "input-resource-list", "freppledb.input.views.capacity.ResourceList"),
  // Work orders.
  Z("/data/input/workorder/", "input-workorder-list", "freppledb.input.views.manufacturing.WorkOrderList"),
  Z("/data/input/workorder/item/:name(.+)/", "input-workorder-item", "freppledb.input.views.manufacturing.WorkOrderList"),
  Z("/data/input/workorder/location/:name(.+)/", "input-workorder-location", "freppledb.input.views.manufacturing.WorkOrderList"),
  Z("/data/input/workorder/operation/:name(.+)/", "input-workorder-operation", "freppledb.input.views.manufacturing.WorkOrderList"),
  Z("/data/input/workorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-workorder-consumed", "freppledb.input.views.manufacturing.WorkOrderList"),
  Z("/data/input/workorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-workorder-produced", "freppledb.input.views.manufacturing.WorkOrderList"),
  Z("/data/input/workorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-workorder-operationplanmaterial", "freppledb.input.views.manufacturing.WorkOrderList"),
  // Purchase orders.
  Z("/data/input/purchaseorder/", "input-purchaseorder-list", "freppledb.input.views.purchasing.PurchaseOrderList"),
  Z("/data/input/purchaseorder/item/:name(.+)/", "input-purchaseorder-item", "freppledb.input.views.purchasing.PurchaseOrderList"),
  Z("/data/input/purchaseorder/location/:name(.+)/", "input-purchaseorder-location", "freppledb.input.views.purchasing.PurchaseOrderList"),
  Z("/data/input/purchaseorder/supplier/:name(.+)/", "input-purchaseorder-supplier", "freppledb.input.views.purchasing.PurchaseOrderList"),
  Z("/data/input/purchaseorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-purchaseorder-produced", "freppledb.input.views.purchasing.PurchaseOrderList"),
  Z("/data/input/purchaseorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-purchaseorder-operationplanmaterial", "freppledb.input.views.purchasing.PurchaseOrderList"),
  // Manufacturing orders.
  Z("/data/input/manufacturingorder/", "input-manufacturingorder-list", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  Z("/data/input/manufacturingorder/item/:name(.+)/", "input-manufacturingorder-item", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  Z("/data/input/manufacturingorder/location/:name(.+)/", "input-manufacturingorder-location", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  Z("/data/input/manufacturingorder/operation/:name(.+)/", "input-manufacturingorder-operation", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  Z("/data/input/manufacturingorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-manufacturingorder-consumed", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  Z("/data/input/manufacturingorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-manufacturingorder-produced", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  Z("/data/input/manufacturingorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-manufacturingorder-operationplanmaterial", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  // Distribution orders.
  Z("/data/input/distributionorder/", "input-distributionorder-list", "freppledb.input.views.inventory.DistributionOrderList"),
  Z("/data/input/distributionorder/item/:name(.+)/", "input-distributionorder-item", "freppledb.input.views.inventory.DistributionOrderList"),
  Z("/data/input/distributionorder/location/:name(.+)/in/", "input-distributionorder-location-in", "freppledb.input.views.inventory.DistributionOrderList"),
  Z("/data/input/distributionorder/location/:name(.+)/out/", "input-distributionorder-location-out", "freppledb.input.views.inventory.DistributionOrderList"),
  Z("/data/input/distributionorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-distributionorder-consumed", "freppledb.input.views.inventory.DistributionOrderList"),
  Z("/data/input/distributionorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-distributionorder-produced", "freppledb.input.views.inventory.DistributionOrderList"),
  Z("/data/input/distributionorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-distributionorder-operationplanmaterial", "freppledb.input.views.inventory.DistributionOrderList"),
  // Operationplan detail screens.
  Z("/data/input/operationplanmaterial/", "input-operationplanmaterial-list", "freppledb.input.views.inventory.InventoryDetail"),
  Z("/data/input/operationplanmaterial/buffer/:name(.+)/", "input-operationplanmaterial-buffer", "freppledb.input.views.inventory.InventoryDetail"),
  Z("/data/input/operationplanmaterial/item/:name(.+)/", "input-operationplanmaterial-item", "freppledb.input.views.inventory.InventoryDetail"),
  Z("/data/input/operationplanresource/", "input-operationplanresource-list", "freppledb.input.views.capacity.ResourceDetail"),
  Z("/data/input/operationplanresource/resource/:name(.+)/", "input-operationplanresource-resource", "freppledb.input.views.capacity.ResourceDetail"),
  // The calendar detail screen.
  {
    path: "/data/input/calendardetail/:name(.+)/",
    name: "input-calendardetail",
    component: kd,
    meta: { app: "input", reportKey: "freppledb.input.views.manufacturing.CalendarDetail" }
  },
  // Supply path (upstream) and where-used (downstream) trees.
  Ae("/supplypath/buffer/:name(.+)/", "input-supplypath-buffer", "freppledb.input.views.utils.UpstreamBufferPath"),
  Ae("/supplypath/demand/:name(.+)/", "input-supplypath-demand", "freppledb.input.views.utils.UpstreamDemandPath"),
  Ae("/supplypath/item/:name(.+)/", "input-supplypath-item", "freppledb.input.views.utils.UpstreamItemPath"),
  Ae("/supplypath/operation/:name(.+)/", "input-supplypath-operation", "freppledb.input.views.utils.UpstreamOperationPath"),
  Ae("/supplypath/resource/:name(.+)/", "input-supplypath-resource", "freppledb.input.views.utils.UpstreamResourcePath"),
  Ae("/whereused/buffer/:name(.+)/", "input-whereused-buffer", "freppledb.input.views.utils.DownstreamBufferPath"),
  Ae("/whereused/item/:name(.+)/", "input-whereused-item", "freppledb.input.views.utils.DownstreamItemPath"),
  Ae("/whereused/operation/:name(.+)/", "input-whereused-operation", "freppledb.input.views.utils.DownstreamOperationPath"),
  Ae("/whereused/resource/:name(.+)/", "input-whereused-resource", "freppledb.input.views.utils.DownstreamResourcePath")
], xd = "/spa/api/input/context/", Kd = { app: "input", routes: Od, contextPath: xd };
export {
  xd as contextPath,
  Kd as default,
  Od as routes
};
