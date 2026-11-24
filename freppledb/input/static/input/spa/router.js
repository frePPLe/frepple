import { reactive as pr, ref as K, toValue as Bt, computed as oe, openBlock as w, createElementBlock as y, normalizeClass as ve, Fragment as me, toDisplayString as L, createCommentVNode as z, normalizeStyle as Me, createElementVNode as l, createTextVNode as J, renderList as De, withModifiers as ge, createVNode as Re, unref as E, watch as Ut, onMounted as Vt, onBeforeUnmount as Gt, withDirectives as fe, vShow as rn, nextTick as fr, resolveDirective as mr, createBlock as Ne, createStaticVNode as hr, withCtx as Tn, vModelText as Ze, vModelCheckbox as wr } from "vue";
import { useRoute as gr } from "vue-router";
import { publishPreferences as yr, t as q, useSpaStore as $n, capfirst as ae, useReportScreen as Yt, NotFound as Jt, clearScopedSvgs as ut, useD3Chart as br, FreppleGrid as An, apiFetch as an, GridReportView as vr } from "@spa";
const kr = "operationplan:mount-request", _r = "operationplan:mounted", Er = "operationplan:unmount-request", Sr = "operationplan:unmounted";
function on(e, t, n = {}, r = 8e3) {
  return new Promise((a, o) => {
    const i = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let s = null;
    function c(f) {
      const m = f && f.detail ? f.detail : {};
      m.requestId === i && (s && clearTimeout(s), document.removeEventListener(t, c), m.ok ? a(m) : o(new Error(m.error || `operationplan widget ${e} failed`)));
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
function Dr(e) {
  const t = e instanceof Date ? e : new Date(e);
  return `${t.getFullYear()}-${et(t.getMonth() + 1)}-${et(t.getDate())} ${et(t.getHours())}:${et(t.getMinutes())}:${et(t.getSeconds())}`;
}
function Or(e, t, n, r = {}) {
  if (!e || !t) return;
  const a = n instanceof Date ? Dr(n) : n, o = Ye.dirty[e] || { id: e };
  r.hasOperationplanReference && (o.operationplan__reference = e), o[t] = a, Ye.dirty[e] = o;
}
function sn() {
  Ye.dirty = {};
}
function xr() {
  return Object.values(Ye.dirty);
}
function Rr() {
  return Object.keys(Ye.dirty).length > 0;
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
  const o = K("table");
  let i = "duration", s = "asc", c = null, f = null, m = !1;
  const _ = K("idle"), O = K(null), D = K(null);
  let R = 0;
  const g = e.extra && e.extra.proxied ? `/svc/${n.database}/` : `${location.protocol}//${e.extra && e.extra.port}/`, F = e.extra && e.extra.token || "";
  let b = e.filters || void 0, C = b;
  const j = e.report || {}, U = e.permissions || {}, X = !!(j.editable && U.haschangeperm);
  function ue() {
    window.reportkey = e.reportkey, yr(e), window.initialfilter = b, window.default_sort = e.default_sort || "", window.currency = "", window.editable = X, window.service_url = g, window.svc_url = g, window.operationplanChanges = {}, window.isDataSaved = !1, window.mode = a, window.service_token = F, window.groupingcfg = e.extra && e.extra.groupingcfg || null, window.groupBy = e.extra && e.extra.groupBy || null, window.default_operationplan_type = e.extra && e.extra.default_operationplan_type || null, window.language = n.language, window.currentdate = e.extra && e.extra.currentdate, window.actions = {};
    for (const S of e.actions || [])
      try {
        window.actions[S.name] = new Function(S.function);
      } catch {
      }
    let d = null;
    try {
      d = new URLSearchParams(t.search || "").get("mode");
    } catch {
    }
    d && ["table", "kanban", "calendarmonth", "calendarweek", "calendarday"].includes(d) ? a = d : (a = e.preferences && e.preferences.mode || "table", a === "gantt" && (a = "table")), i = e.preferences && e.preferences.calendarmode || j.calendarmode || "duration", c = e.preferences && e.preferences.grouping || null, s = e.preferences && e.preferences.groupingdir || "asc", window.mode = a, o.value = a;
  }
  function Z(d, S) {
    return !d || !d.trim() ? S : new Function("return [" + d + "];")();
  }
  function I() {
    const d = t.search && t.search.length > 0;
    return t.path + t.prefix + (t.search || "") + (d ? "&format=json" : "?format=json");
  }
  function H(d) {
    for (const S of ["#gridmode", "#kanbanmode", "#calendarmode"])
      window.jQuery(S).removeClass("active");
    window.jQuery(`#${d}`).addClass("active");
  }
  function G(d) {
    window.__spaOpMode = d;
  }
  let ce = [];
  function ie(d, S) {
    const h = document.getElementById("app"), A = { detail: S };
    if (_.value === "ready" && h) {
      h.dispatchEvent(new CustomEvent(d, A));
      return;
    }
    ce.push({ name: d, payload: A });
  }
  function Oe() {
    const d = document.getElementById("app");
    if (d)
      for (; ce.length; ) {
        const S = ce.shift();
        d.dispatchEvent(new CustomEvent(S.name, S.payload));
      }
  }
  function pe(d, S) {
    ie("attemptModeChange", { mode: d, modeChangeFunction: S });
  }
  function x(d, S) {
    window.preferences.height = Math.floor(window.jQuery("#content-main").height()), a = d, window.mode = d, window.preferences.mode = d, o.value = d, ie("setMode", { mode: d }), G(d), H(S), window.grid.saveColumnConfiguration();
  }
  function v() {
    const d = window.jQuery, S = d("#grid").jqGrid && d("#grid").jqGrid("getDataIDs") || [], h = window.upload.selectedReferences || [];
    return h.length === 0 ? window.upload.selectedRows = [] : window.upload.selectedRows = S.filter((A) => {
      const M = d("#grid").getRowData(A);
      return h.includes(M.operationplan__reference);
    }), window.upload.selectedRows;
  }
  window.getVisibleSelectedIds = v;
  function B(d, S, h) {
    const A = window.jQuery;
    A("#" + d).removeClass("edited").addClass("edited");
    const M = S.includes("__") ? S.substring(S.lastIndexOf("__") + 2) : S;
    if (M === "startdate" || M === "enddate" || M === "quantity" || M === "quantity_completed" || M === "remark" || M === "status" && ["proposed", "approved", "confirmed", "completed", "closed"].indexOf(h) > -1) {
      let P = M;
      const T = A("#grid").jqGrid("getGridParam", "colModel") || [];
      let V = null;
      const te = "operationplan__" + M;
      for (const de of T)
        if (de.name === S) {
          P = S, V = S;
          break;
        }
      if (!V)
        for (const de of T) {
          if (de.name === te) {
            V = te;
            break;
          }
          de.name === M && (V = M);
        }
      V && (P = V), A("#grid").jqGrid("setCell", d, P, h, "dirty-cell"), A("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
    }
  }
  window.displayongrid = B;
  function Q(d, S) {
    const h = window.jQuery, A = S && S.height ? S.height() : h("#content-main").height();
    h("#grid").setGridWidth(h("#content-main").width()), h("#grid").setGridHeight(A - 60), h(".column-body").removeClass("d-none").css("height", A - 60);
  }
  window.setHeights = Q;
  function we() {
    const d = window.jQuery, S = {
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
        const A = new CustomEvent("collect-preferences", { detail: S });
        h.dispatchEvent(A);
        const M = A.detail;
        M && typeof M == "object" && Object.assign(S, M);
      } catch (A) {
        console.warn("Failed to collect preferences from Vue", A);
      }
    return S;
  }
  window.extraPreference = we;
  function ee(d) {
    return C = d, b = d, !!(window.preferences && window.preferences.mode === "kanban" || window.preferences && window.preferences.mode && window.preferences.mode.startsWith("calendar"));
  }
  window.extraSearchUpdate = ee;
  function se() {
    const d = window.jQuery;
    if (a === "kanban" || String(a).startsWith("calendar")) {
      b = C;
      return;
    }
    const S = d("#grid").getChangedCells("dirty");
    for (const h of S) {
      const A = d("#grid").jqGrid("getCell", h.id, "operationplan__reference");
      A && (h.operationplan__reference = A);
    }
    return S;
  }
  window.getDirtyData = se;
  function Y(d, S) {
    const h = window.jQuery;
    h.ajax({
      url: g + "operationplan/",
      data: JSON.stringify(d),
      type: "POST",
      headers: { Authorization: "Bearer " + F },
      contentType: "application/json",
      success: function() {
        ie("triggerUndo", { execute: "undo" }), window.upload.undo(), h("#save i").addClass("hidden"), h(".ng-dirty").removeClass("ng-dirty"), typeof S < "u" && S(), window.isDataSaved = !0, a === "table" && h("#grid").jqGrid("setGridParam", { datatype: "json" }).trigger("reloadGrid");
      },
      error: window.ajaxerror
    }), window.operationplanChanges = {};
  }
  window.saveData = Y;
  function re() {
    const d = window.jQuery, S = j.editable && j.multiselect && !e.is_popup && U.hasaddperm, h = {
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
      height: j.height ? j.height : Math.max(150, d(window).height() - d("#grid").offset().top - (j.heightmargin || 85)),
      onSelectRow: function(A, M) {
        const P = d("#grid").getRowData(A), T = P.operationplan__reference ? P.operationplan__reference : A, te = (d("#grid").jqGrid("getGridParam", "selarrrow") || []).filter((le) => String(le) !== "cb"), de = te.map((le) => {
          const Te = d("#grid").getRowData(le);
          return Te && Te.operationplan__reference ? Te.operationplan__reference : le;
        });
        ie("singleSelect", {
          execute: "displayInfo",
          reference: T,
          status: M,
          selectedRows: te,
          selectedReferences: de
        }), window.upload.selectedRows = te, window.upload.selectedReferences = de;
      },
      onSelectAll: function(A, M) {
        ie("allSelect", { execute: "displayInfo", status: M, selectedRows: A }), d("#actions1").prop("disabled", !M);
        const P = d("#grid").jqGrid("getGridParam", "selarrrow") || [];
        window.upload.selectedRows = P.filter((T) => T.id !== "cb"), window.upload.selectedReferences = window.upload.selectedRows.map((T) => d("#grid").getRowData(T).operationplan__reference || T);
      },
      afterSaveCell: function(A, M, P) {
        const T = d("#grid").getRowData(A), V = T.operationplan__reference ? T.operationplan__reference : A;
        ie("displayonpanel", { rowid: A, reference: V, field: M, value: P }), window.isDataSaved = !1;
      },
      multiboxonly: !1,
      loadComplete: function(A) {
        ye();
      }
    };
    return X && (h.cellEdit = !0, h.cellsubmit = "clientArray", h.editurl = t.path + t.prefix, h.afterEditCell = window.grid.afterEditCell, h.beforeSaveCell = window.upload.select), S && (h.multiselect = !0, h.noCellSelection = !0, h.formatCell = function(A, M, P, T, V) {
      return window.editrow = T, window.editcol = V, P;
    }), e.filters && (h.postData = { filters: JSON.stringify(e.filters) }), h;
  }
  function ye(d) {
    const S = window.jQuery, h = v(), A = Object.keys(window.operationplanChanges || {});
    if (A.length > 0) {
      for (const T of A)
        if (h.includes(T))
          for (const V of Object.keys(window.operationplanChanges[T]))
            try {
              const te = S("#grid").jqGrid("getGridParam", "selarrrow") || [];
              let de = T;
              const le = te.find(
                (Te) => String(Te) === String(T) || S("#grid").jqGrid("getCell", Te, "operationplan__reference") === T
              );
              le && (de = le), B(de, V, window.operationplanChanges[T][V]);
            } catch {
            }
    }
    S("#curerror").html(""), v().forEach((T) => S("#grid").jqGrid("setSelection", T, !1));
    const M = v()[0];
    M && S("#" + M).length && S("#grid").closest(".ui-jqgrid-bdiv").scrollTop(S("#" + M).position().top);
    const P = v()[0];
    if (v().length === 1) {
      const T = S("#grid").getRowData(P), V = T.operationplan__reference ? T.operationplan__reference : P;
      ie("displayonpanel", T), ie("singleSelect", {
        execute: "displayInfo",
        reference: V,
        selectedRows: [P],
        selectedReferences: [V]
      });
    } else if (v().length > 1) {
      const T = [];
      for (const V of v()) T.push(S("#grid").getRowData(V));
      ie("processAggregatedInfo", {
        selectiondata: T,
        colModel: S("#grid").jqGrid("getGridParam", "colModel")
      });
    } else
      ie("allSelect", { execute: "displayInfo", status: !1, selectedRows: [] });
  }
  function _e() {
    const d = window.jQuery;
    d("#grid").jqGrid(re()), j.frozenColumns > 0 && d("#grid").jqGrid("setFrozenColumns"), X && d("th").bindFirst("click", window.upload.validateSort), e.filters && window.grid.getFilterGroup(d("#grid"), e.filters, !0, d("#curfilter")), d("#grid").jqGrid("setGridParam", { singleSelectClickMode: "selectonly" });
  }
  function Se() {
    return window.kanban_card_template_promise = fetch(`${n.prefix}/input/kanbancard.html/`, {
      credentials: "same-origin"
    }).then((d) => d.ok ? d.text() : "").then((d) => {
      const S = d.replace(/\{%\s*verbatim\s*%\}/g, "").replace(/\{%\s*endverbatim\s*%\}/g, "");
      return window.kanban_card_template = S, S;
    }).catch(() => ""), window.kanban_card_template_promise;
  }
  async function W() {
    const d = window.jQuery;
    if (m || !d) return;
    m = !0;
    const S = ++R;
    ue(), await Se(), _.value = "loading", O.value = null;
    try {
      await Promise.all(
        Cr.map((h) => Pr(h.src, h.module))
      );
    } catch (h) {
      if (S !== R) return;
      _.value = "error", O.value = h && h.message || String(h), m = !1;
      return;
    }
    if (S === R) {
      try {
        await on(kr, _r, { target: document.getElementById("app") });
      } catch (h) {
        if (S !== R) return;
        _.value = "error", O.value = h && h.message || "Detail panel failed to load", m = !1;
        return;
      }
      if (S === R) {
        if (_.value = "ready", O.value = null, Oe(), _e(), window.preferences && window.preferences.height) {
          const h = Math.max(150, Math.floor(window.preferences.height));
          d("#content-main").css("height", h + "px"), D.value = h, setTimeout(Q, 100);
        } else
          D.value = Math.max(150, d("#content-main").height() || 220);
        k(), H(a === "table" ? "gridmode" : a === "kanban" ? "kanbanmode" : "calendarmode"), G(a);
        try {
          const h = document.getElementById("resize-handle"), A = document.getElementById("content-main");
          if (h && A) {
            let M = !1, P = 0, T = 0;
            const V = (le) => {
              if (!M) return;
              const Te = Math.max(150, T + (le.clientY - P));
              A.style.height = Te + "px", D.value = Te, Q();
            }, te = () => {
              M && (M = !1, typeof window.preferences < "u" && (window.preferences.height = Math.floor(A.getBoundingClientRect().height)), D.value = Math.floor(A.getBoundingClientRect().height), window.grid && typeof window.grid.saveColumnConfiguration == "function" && window.grid.saveColumnConfiguration(), window.removeEventListener("pointermove", V), window.removeEventListener("pointerup", te));
            }, de = (le) => {
              M = !0, P = le.clientY, T = A.getBoundingClientRect().height;
              try {
                le.target.setPointerCapture(le.pointerId);
              } catch {
              }
              window.addEventListener("pointermove", V), window.addEventListener("pointerup", te);
            };
            h.addEventListener("pointerdown", de), window.__opPlanResizeCleanup = () => {
              h.removeEventListener("pointerdown", de), window.removeEventListener("pointermove", V), window.removeEventListener("pointerup", te);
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
  function k() {
    const d = window.jQuery;
    d("#gridmode").off("click").on(
      "click",
      () => pe("table", () => x("table", "gridmode"))
    ), d("#kanbanmode").off("click").on(
      "click",
      () => pe("kanban", () => x("kanban", "kanbanmode"))
    ), d("#calendarmonth").off("click").on(
      "click",
      () => pe("calendarmonth", () => x("calendarmonth", "calendarmode"))
    ), d("#calendarweek").off("click").on(
      "click",
      () => pe("calendarweek", () => x("calendarweek", "calendarmode"))
    ), d("#calendarday").off("click").on(
      "click",
      () => pe("calendarday", () => x("calendarday", "calendarmode"))
    ), d("#save").off("click").on("click", (S) => {
      S.stopImmediatePropagation(), a === "kanban" ? ie("triggerSave", { execute: "triggerSave" }) : he(a) ? Rr() && (d("#save i").removeClass("d-none").addClass("d-inline"), window.saveData(xr(), () => {
        sn(), d("#save i").addClass("d-none"), d("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload"));
      })) : window.upload.save();
    }), d("#undo").off("click").on("click", () => {
      if (he(a)) {
        sn(), d("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload")), ie("triggerUndo", { execute: "undo" });
        return;
      }
      ie("triggerUndo", { execute: "undo" }), window.upload.undo();
    }), d("#actionsul li a, button#actions1").off("click").on("click", function(S) {
      let h = d(this).attr("name") || d(this).prop("name");
      h || (h = d(this).parent().attr("name") || d(this).parent().prop("name")), !h && d("#actions").length && (h = d("#actions").val()), (a === "kanban" || String(a).startsWith("calendar")) && h === "erp_incr_export" ? ie("triggerERPExport", { mode: a }) : h && (ie("refreshStatus", { execute: "refreshStatus", status: h }), a === "table" && (d("#actions1 span").text(d(this).text()), d("#actions").val(h), window.grid.runAction(h))), S.stopImmediatePropagation(), S.preventDefault();
    }), d("#zoomin").on("click", () => window.zoom && window.zoom(0.5)), d("#zoomout").on("click", () => window.zoom && window.zoom(2));
  }
  function p() {
    const d = window.jQuery;
    if (a === "kanban" || String(a).startsWith("calendar")) {
      const S = d("#workarea").width() - d("#detailspanel").width() - d("#resize-handle").parent().width();
      d("#grid").setGridWidth(S), d("#kanban").css("width", S - 25);
    } else a === "table" && d("#grid").setGridWidth(d("#content-main").width());
  }
  async function $() {
    const d = window.jQuery;
    if (++R, _.value = "idle", ce = [], !!d) {
      window.removeEventListener("resize", p), clearTimeout(f);
      try {
        await on(Er, Sr, {}, 2e3);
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
      window.extraPreference && delete window.extraPreference, window.extraSearchUpdate && delete window.extraSearchUpdate, window.setHeights && delete window.setHeights, window.reportkey = void 0, m = !1;
    }
  }
  return { init: W, destroy: $, mode: o, editable: X, getDirtyData: se, widgetStatus: _, widgetError: O, contentHeight: D };
}
function Ln(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: $r } = Object.prototype, { getPrototypeOf: Fe } = Object, { iterator: it, toStringTag: Nn } = Symbol, at = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), jn = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), Fn = (e, t, n) => e === Object.prototype || !n && t === null, Ar = (e) => {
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
}, Lr = (e, t) => e != null && ot(e, t) ? e[t] : void 0, Nr = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const t = Fe(e);
  if (t === null && Ar(e))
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
}, Qt = /* @__PURE__ */ ((e) => (t) => {
  const n = $r.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), Ae = (e) => (e = e.toLowerCase(), (t) => Qt(t) === e), kt = (e) => (t) => typeof t === e, { isArray: qe } = Array, Ie = kt("undefined");
function Je(e) {
  return e !== null && !Ie(e) && e.constructor !== null && !Ie(e.constructor) && Pe(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Mn = Ae("ArrayBuffer");
function jr(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Mn(e.buffer), t;
}
const Fr = kt("string"), Pe = kt("function"), Bn = kt("number"), Qe = (e) => e !== null && typeof e == "object", Mr = (e) => e === !0 || e === !1, ft = (e) => {
  if (!Qe(e))
    return !1;
  const t = Fe(e);
  return (t === null || t === Object.prototype || Fe(t) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !ot(e, Nn) && !ot(e, it);
}, Br = (e) => {
  if (!Qe(e) || Je(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Ur = Ae("Date"), qr = Ae("File"), Ir = (e) => !!(e && typeof e.uri < "u"), zr = (e) => e && typeof e.getParts < "u", Hr = Ae("Blob"), Wr = Ae("FileList"), Vr = Ae("Set"), Gr = (e) => Qe(e) && Pe(e.pipe);
function Yr() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const ln = Yr(), dn = typeof ln.FormData < "u" ? ln.FormData : void 0, Jr = (e) => {
  if (!e) return !1;
  if (dn && e instanceof dn) return !0;
  const t = Fe(e);
  if (!t || t === Object.prototype || !Pe(e.append)) return !1;
  const n = Qt(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && Pe(e.toString) && e.toString() === "[object FormData]";
}, Qr = Ae("URLSearchParams"), [Kr, Xr, Zr, ea] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(Ae), ta = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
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
    for (let f = 0; f < c.length; f++) {
      const m = c[f];
      fa.call(s, m) && a(s[m], m);
    }
  }
  return r;
}
const na = (e, t, n, { allOwnKeys: r } = {}) => (st(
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
    e = n !== !1 && Fe(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, ia = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, sa = (e) => {
  if (!e) return null;
  if (qe(e)) return e;
  let t = e.length;
  if (!Bn(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, la = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Fe(Uint8Array)), da = (e, t) => {
  const r = (e && e[it]).call(e);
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
}, ca = Ae("HTMLFormElement"), pa = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, a) {
  return r.toUpperCase() + a;
}), { propertyIsEnumerable: fa } = Object.prototype, ma = Ae("RegExp"), In = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  st(n, (a, o) => {
    let i;
    (i = t(a, o, e)) !== !1 && (r[o] = i || a);
  }), Object.defineProperties(e, r);
}, ha = (e) => {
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
}, wa = (e, t) => {
  const n = {}, r = (a) => {
    a.forEach((o) => {
      n[o] = !0;
    });
  };
  return qe(e) ? r(e) : r(String(e).split(t)), n;
}, ga = () => {
}, ya = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function ba(e) {
  return !!(e && Pe(e.append) && e[Nn] === "FormData" && e[it]);
}
const va = (e) => {
  const t = /* @__PURE__ */ new WeakSet(), n = (r) => {
    if (Qe(r)) {
      if (t.has(r))
        return;
      if (Je(r))
        return r;
      if (!("toJSON" in r)) {
        t.add(r);
        let a;
        if (Vr(r)) {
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
}, ka = Ae("AsyncFunction"), _a = (e) => e && (Qe(e) || Pe(e)) && Pe(e.then) && Pe(e.catch), zn = ((e, t) => e ? setImmediate : t ? ((n, r) => (Be.addEventListener(
  "message",
  ({ source: a, data: o }) => {
    a === Be && o === n && r.length && r.shift()();
  },
  !1
), (a) => {
  r.push(a), Be.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", Pe(Be.postMessage)), Ea = typeof queueMicrotask < "u" ? queueMicrotask.bind(Be) : typeof process < "u" && process.nextTick || zn, Hn = (e) => e != null && Pe(e[it]), Sa = (e) => e != null && ot(e, it) && Hn(e), u = {
  isArray: qe,
  isArrayBuffer: Mn,
  isBuffer: Je,
  isFormData: Jr,
  isArrayBufferView: jr,
  isString: Fr,
  isNumber: Bn,
  isBoolean: Mr,
  isObject: Qe,
  isPlainObject: ft,
  isEmptyObject: Br,
  isReadableStream: Kr,
  isRequest: Xr,
  isResponse: Zr,
  isHeaders: ea,
  isUndefined: Ie,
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
  forEach: st,
  merge: qt,
  extend: na,
  trim: ta,
  stripBOM: ra,
  inherits: aa,
  toFlatObject: oa,
  kindOf: Qt,
  kindOfTest: Ae,
  endsWith: ia,
  toArray: sa,
  forEachEntry: da,
  matchAll: ua,
  isHTMLForm: ca,
  hasOwnProperty: at,
  hasOwnProp: at,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: ot,
  getSafeProp: Lr,
  toSafeFlatObject: Nr,
  reduceDescriptors: In,
  freezeMethods: ha,
  toObjectSet: wa,
  toCamelCase: pa,
  noop: ga,
  toFiniteNumber: ya,
  findKey: Un,
  global: Be,
  isContextDefined: qn,
  isSpecCompliantForm: ba,
  toJSONObject: va,
  isAsyncFn: ka,
  isThenable: _a,
  setImmediate: zn,
  asap: Ea,
  isIterable: Hn,
  isSafeIterable: Sa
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
function Kt(e, t) {
  return u.isArray(e) ? e.map((n) => Kt(n, t)) : xa(String(e).replace(t, ""));
}
const Pa = (e) => Kt(e, Ra), Ta = (e) => Kt(e, Ca);
function Wn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return u.forEach(e.toJSON(), (n, r) => {
    t[r] = Ta(n);
  }), t;
}
const un = Symbol("internals");
function tt(e) {
  return e && String(e).trim().toLowerCase();
}
function mt(e) {
  return e === !1 || e == null ? e : u.isArray(e) ? e.map(mt) : Pa(String(e));
}
function $a(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Aa = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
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
    const c = Ot(n.slice(r, s)), f = c.indexOf("=");
    if (f < 1)
      return;
    const m = Ot(c.slice(0, f));
    if (!Aa.test(m))
      return;
    const _ = m.toLowerCase();
    if (_ === "__proto__" || _ === "constructor" || _ === "prototype")
      return;
    const O = Ot(c.slice(f + 1));
    t[_] = La(O);
  }
  for (let s = 0; s < n.length; s++) {
    const c = n.charCodeAt(s);
    a ? o ? o = !1 : c === 92 ? o = !0 : c === 34 && (a = !1) : c === 34 ? a = !0 : (c === 44 || c === 59) && (i(s), r = s + 1);
  }
  return i(n.length), t;
}
const ja = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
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
let Ce = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const a = this;
    function o(s, c, f) {
      const m = tt(c);
      if (!m)
        return;
      const _ = u.findKey(a, m);
      (!_ || a[_] === void 0 || f === !0 || f === void 0 && a[_] !== !1) && (a[_ || c] = mt(s));
    }
    const i = (s, c) => u.forEach(s, (f, m) => o(f, m, c));
    if (u.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (u.isString(t) && (t = t.trim()) && !ja(t))
      i(Oa(t), n);
    else if (u.isObject(t) && u.isSafeIterable(t)) {
      let s = /* @__PURE__ */ Object.create(null), c, f;
      for (const m of t) {
        if (!u.isArray(m))
          throw new TypeError("Object iterator must return a key-value pair");
        f = m[0], u.hasOwnProp(s, f) ? (c = s[f], s[f] = u.isArray(c) ? [...c, m[1]] : [c, m[1]]) : s[f] = m[1];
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
      const s = t ? Fa(o) : String(o).trim();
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
    return Na(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((a) => r.set(a)), r;
  }
  static accessor(t) {
    const r = (this[un] = this[un] = {
      accessors: {}
    }).accessors, a = this.prototype;
    function o(i) {
      const s = tt(i);
      r[s] || (Ma(a, i), r[s] = !0);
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
    o instanceof Ce && (o = o.toJSON()), r.push(o);
    let i;
    if (u.isArray(o))
      i = [], o.forEach((s, c) => {
        const f = a(s);
        u.isUndefined(f) || (i[c] = f);
      });
    else {
      if (!u.isPlainObject(o) && Ba(o))
        return r.pop(), o;
      i = /* @__PURE__ */ Object.create(null);
      for (const [s, c] of Object.entries(o)) {
        const f = n.has(s.toLowerCase()) ? gt : a(c);
        u.isUndefined(f) || (i[s] = f);
      }
    }
    return r.pop(), i;
  };
  return a(e);
}
function cn(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function qa(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? cn(n.message) : cn(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let N = class Vn extends Error {
  static from(t, n, r, a, o, i) {
    let s = t.message;
    !s && u.isArray(t.errors) && t.errors.length && (s = qa(t));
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
N.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
N.ERR_BAD_OPTION = "ERR_BAD_OPTION";
N.ECONNABORTED = "ECONNABORTED";
N.ETIMEDOUT = "ETIMEDOUT";
N.ECONNREFUSED = "ECONNREFUSED";
N.ERR_NETWORK = "ERR_NETWORK";
N.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
N.ERR_DEPRECATED = "ERR_DEPRECATED";
N.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
N.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
N.ERR_CANCELED = "ERR_CANCELED";
N.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
N.ERR_INVALID_URL = "ERR_INVALID_URL";
N.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const Ia = null, Gn = 100;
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
function za(e) {
  return u.isArray(e) && !e.some(It);
}
const Ha = u.toFlatObject(u, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function _t(e, t, n) {
  if (!u.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = (C, j) => {
    const U = u.getSafeProp(n, C);
    return u.isUndefined(U) ? j : U;
  }, a = r("metaTokens", !0), o = r("visitor") || g, i = r("dots", !1), s = r("indexes", !1), c = r("Blob") || typeof Blob < "u" && Blob, f = r("maxDepth", Gn), m = c && u.isSpecCompliantForm(t), _ = [];
  if (!u.isFunction(o))
    throw new TypeError("visitor must be a function");
  function O(C) {
    if (C === null) return "";
    if (u.isDate(C))
      return C.toISOString();
    if (u.isBoolean(C))
      return C.toString();
    if (!m && u.isBlob(C))
      throw new N("Blob is not supported. Use a Buffer instead.");
    if (u.isArrayBuffer(C) || u.isTypedArray(C)) {
      if (m && typeof c == "function")
        return new c([C]);
      throw new N(
        "Blob is not supported. Use a Buffer instead.",
        N.ERR_NOT_SUPPORT
      );
    }
    return C;
  }
  function D(C) {
    if (C > f)
      throw new N(
        "Object is too deeply nested (" + C + " levels). Max depth: " + f,
        N.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function R(C, j) {
    if (f === 1 / 0)
      return JSON.stringify(C);
    const U = [];
    return JSON.stringify(C, function(ue, Z) {
      if (!u.isObject(Z))
        return Z;
      for (; U.length && U[U.length - 1] !== this; )
        U.pop();
      return U.push(Z), D(j + U.length - 1), Z;
    });
  }
  function g(C, j, U) {
    let X = C;
    if (u.isReactNative(t) && u.isReactNativeBlob(C))
      return t.append(Rt(U, j, i), O(C)), !1;
    if (C && !U && typeof C == "object") {
      if (u.endsWith(j, "{}"))
        j = a ? j : j.slice(0, -2), C = R(C, 1);
      else if (u.isArray(C) && za(C) || (u.isFileList(C) || u.endsWith(j, "[]")) && (X = u.toArray(C)))
        return j = Yn(j), X.forEach(function(Z, I) {
          !(u.isUndefined(Z) || Z === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            s === !0 ? Rt([j], I, i) : s === null ? j : j + "[]",
            O(Z)
          );
        }), !1;
    }
    return It(C) ? !0 : (t.append(Rt(U, j, i), O(C)), !1);
  }
  const F = Object.assign(Ha, {
    defaultVisitor: g,
    convertValue: O,
    isVisitable: It
  });
  function b(C, j, U = 0) {
    if (!u.isUndefined(C)) {
      if (D(U), _.indexOf(C) !== -1)
        throw new Error("Circular reference detected in " + j.join("."));
      _.push(C), u.forEach(C, function(ue, Z) {
        (!(u.isUndefined(ue) || ue === null) && o.call(t, ue, u.isString(Z) ? Z.trim() : Z, j, F)) === !0 && b(ue, j ? j.concat(Z) : [Z], U + 1);
      }), _.pop();
    }
  }
  if (!u.isObject(e))
    throw new TypeError("data must be an object");
  return b(e), t;
}
function pn(e) {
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
function Xt(e, t) {
  this._pairs = [], e && _t(e, this, t);
}
const Jn = Xt.prototype;
Jn.append = function(t, n) {
  this._pairs.push([t, n]);
};
Jn.toString = function(t) {
  const n = t ? (r) => t.call(this, r, pn) : pn;
  return this._pairs.map(function(a) {
    return n(a[0]) + "=" + n(a[1]);
  }, "").join("&");
};
function Wa(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Qn(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = u.isFunction(n) ? {
    serialize: n
  } : n, a = u.getSafeProp(r, "encode") || Wa, o = u.getSafeProp(r, "serialize");
  let i;
  if (o ? i = o(t, r) : i = u.isURLSearchParams(t) ? t.toString() : new Xt(t, r).toString(a), i) {
    const s = e.indexOf("#");
    s !== -1 && (e = e.slice(0, s)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
const nt = Symbol("internals");
function Kn(e) {
  return e ? e.length : 0;
}
function fn(e) {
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
class mn {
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
      this.handlers[r.index] = null, n.iterationDepth || (fn(this.handlers), n.handlersLength = this.handlers.length);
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
      --n.iterationDepth || (rt(this, n), fn(this.handlers), n.handlersLength = Kn(this.handlers));
    }
  }
}
const Zt = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, Va = typeof URLSearchParams < "u" ? URLSearchParams : Xt, Ga = typeof FormData < "u" ? FormData : null, Ya = typeof Blob < "u" ? Blob : null, Ja = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Va,
    FormData: Ga,
    Blob: Ya
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, en = typeof window < "u" && typeof document < "u", zt = typeof navigator == "object" && navigator || void 0, Qa = en && (!zt || ["ReactNative", "NativeScript", "NS"].indexOf(zt.product) < 0), Ka = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Xa = en && window.location.href || "http://localhost", Za = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: en,
  hasStandardBrowserEnv: Qa,
  hasStandardBrowserWebWorkerEnv: Ka,
  navigator: zt,
  origin: Xa
}, Symbol.toStringTag, { value: "Module" })), Ee = {
  ...Za,
  ...Ja
};
function eo(e, t) {
  return _t(e, new Ee.classes.URLSearchParams(), {
    visitor: function(n, r, a, o) {
      return Ee.isNode && u.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : o.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const hn = Gn;
function Xn(e) {
  if (e > hn)
    throw new N(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + hn,
      N.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function to(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    Xn(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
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
function Zn(e) {
  function t(n, r, a, o) {
    Xn(o);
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
const lt = {
  transitional: Zt,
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
          return eo(t, c).toString();
        if ((s = u.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const f = We(this, "env"), m = f && f.FormData;
          return _t(
            s ? { "files[]": t } : t,
            m && new m(),
            c
          );
        }
      }
      return o || a ? (n.setContentType("application/json", !1), ro(t)) : t;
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
            throw c.name === "SyntaxError" ? N.from(c, N.ERR_BAD_RESPONSE, this, null, We(this, "response")) : c;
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
    FormData: Ee.classes.FormData,
    Blob: Ee.classes.Blob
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
let dt = class extends N {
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
    super(t ?? "canceled", N.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function nr(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new N(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? N.ERR_BAD_REQUEST : N.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
const ao = /[\t\n\r]/g;
function rr(e) {
  if (typeof e != "string")
    return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t).replace(ao, "");
}
function Pt(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1] || "";
}
function oo(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let a = 0, o = 0, i;
  return t = t !== void 0 ? t : 1e3, function(c) {
    const f = Date.now(), m = r[o];
    i || (i = f), n[a] = c, r[a] = f;
    let _ = o, O = 0;
    for (; _ !== a; )
      O += n[_++], _ = _ % e;
    if (a = (a + 1) % e, a === o && (o = (o + 1) % e), f - i < t)
      return;
    const D = m && f - m;
    return D ? Math.round(O * 1e3 / D) : void 0;
  };
}
function io(e, t) {
  let n = 0, r = 1e3 / t, a, o;
  const i = (m, _ = Date.now()) => {
    n = _, a = null, o && (clearTimeout(o), o = null), e(...m);
  };
  return [(...m) => {
    const _ = Date.now(), O = _ - n;
    O >= r ? i(m, _) : (a = m, o || (o = setTimeout(() => {
      o = null, i(a);
    }, r - O)));
  }, () => a && i(a), (...m) => i(m)];
}
const yt = (e, t, n = 3) => {
  let r = 0;
  const a = oo(50, 250);
  return io((o) => {
    if (!o || !u.isNumber(o.loaded))
      return;
    const i = o.loaded, s = o.lengthComputable ? o.total : void 0, c = Math.max(0, s != null ? Math.min(i, s) : i), f = Math.max(0, c - r), m = a(f);
    r = Math.max(r, c);
    const _ = {
      loaded: c,
      total: s,
      progress: s ? c / s : void 0,
      bytes: f,
      rate: m || void 0,
      estimated: m && s ? (s - c) / m : void 0,
      event: o,
      lengthComputable: s != null,
      [t ? "download" : "upload"]: !0
    };
    e(_);
  }, n);
}, wn = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, gn = (e, t = u.asap) => (...n) => t(() => e(...n)), so = Ee.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, Ee.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(Ee.origin),
  Ee.navigator && /(msie|trident)/i.test(Ee.navigator.userAgent)
) : () => !0, lo = Ee.hasStandardBrowserEnv ? (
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
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${gt}`);
}
function mo(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${gt}@`), n = t.indexOf("#"), a = (n === -1 ? t : t.slice(0, n)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${gt}`
  );
  return n === -1 ? a : `${a}#${fo(t.slice(n + 1))}`;
}
function yn(e, t) {
  if (typeof e == "string") {
    const n = rr(e);
    if (po.test(n))
      throw new N(
        `Invalid URL ${JSON.stringify(mo(n))}: missing "//" after protocol`,
        N.ERR_INVALID_URL,
        t
      );
  }
}
function ar(e, t, n, r) {
  yn(t, r);
  let a = !uo(t);
  return e && (a || n === !1) ? (yn(e, r), co(e, t)) : t;
}
const bn = (e) => e instanceof Ce ? { ...e } : e, ho = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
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
  function r(m, _, O, D) {
    return u.isPlainObject(m) && u.isPlainObject(_) ? u.merge.call({ caseless: D }, m, _) : u.isPlainObject(_) ? u.merge({}, _) : u.isArray(_) ? _.slice() : _;
  }
  function a(m, _, O, D) {
    if (u.isUndefined(_)) {
      if (!u.isUndefined(m))
        return r(void 0, m, O, D);
    } else return r(m, _, O, D);
  }
  function o(m, _) {
    if (!u.isUndefined(_))
      return r(void 0, _);
  }
  function i(m, _) {
    if (u.isUndefined(_)) {
      if (!u.isUndefined(m))
        return r(void 0, m);
    } else return r(void 0, _);
  }
  function s(m) {
    const _ = u.hasOwnProp(t, "transitional") ? t.transitional : void 0;
    if (!u.isUndefined(_))
      if (u.isPlainObject(_)) {
        if (u.hasOwnProp(_, m))
          return _[m];
      } else
        return;
    const O = u.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (u.isPlainObject(O) && u.hasOwnProp(O, m))
      return O[m];
  }
  function c(m, _, O) {
    if (u.hasOwnProp(t, O))
      return r(m, _);
    if (u.hasOwnProp(e, O))
      return r(void 0, m);
  }
  const f = {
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
    headers: (m, _, O) => a(bn(m), bn(_), O, !0)
  };
  return u.forEach(ho({ ...e, ...t }), function(_) {
    if (_ === "__proto__" || _ === "constructor" || _ === "prototype") return;
    const O = u.hasOwnProp(f, _) ? f[_] : a, D = u.hasOwnProp(e, _) ? e[_] : void 0, R = u.hasOwnProp(t, _) ? t[_] : void 0, g = O(D, R, _);
    u.isUndefined(g) && O !== c || (n[_] = g);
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
function or(e) {
  const t = ze({}, e), n = (O) => u.hasOwnProp(t, O) ? t[O] : void 0, r = n("data");
  let a = n("withXSRFToken");
  const o = n("xsrfHeaderName"), i = n("xsrfCookieName");
  let s = n("headers");
  const c = n("auth"), f = n("baseURL"), m = n("allowAbsoluteUrls"), _ = n("url");
  if (t.headers = s = Ce.from(s), t.url = Qn(
    ar(f, _, m, t),
    n("params"),
    n("paramsSerializer")
  ), c) {
    const O = u.getSafeProp(c, "username") || "", D = u.getSafeProp(c, "password") || "";
    try {
      s.set(
        "Authorization",
        "Basic " + btoa(O + ":" + (D ? yo(D) : ""))
      );
    } catch (R) {
      throw N.from(R, N.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (u.isFormData(r)) {
    const O = u.getSafeProp(r, "getHeaders");
    Ee.hasStandardBrowserEnv || Ee.hasStandardBrowserWebWorkerEnv || u.isReactNative(r) ? s.setContentType(void 0) : u.isFunction(O) && go(s, O.call(r), n("formDataHeaderPolicy"));
  }
  if (Ee.hasStandardBrowserEnv && (u.isFunction(a) && (a = a(t)), a === !0 || a == null && so(t.url))) {
    const D = o && i && lo.read(i);
    D && s.set(o, D);
  }
  return t;
}
const bo = typeof XMLHttpRequest < "u", vo = bo && function(e) {
  return new Promise(function(n, r) {
    const a = or(e);
    let o = a.data;
    const i = Ce.from(a.headers).normalize();
    let { responseType: s, onUploadProgress: c, onDownloadProgress: f } = a, m, _, O, D, R, g;
    function F() {
      D && D(), R && R(), a.cancelToken && a.cancelToken.unsubscribe(m), a.signal && a.signal.removeEventListener("abort", m);
    }
    let b = new XMLHttpRequest();
    b.open(a.method.toUpperCase(), a.url, !0), b.timeout = a.timeout;
    function C(U) {
      if (!b)
        return;
      if (b.status === 0 && (Pt(rr(a.url)) || Pt(Ee.origin)) !== "file" && !(b.responseURL && b.responseURL.startsWith("file:"))) {
        r(new N("Request aborted", N.ECONNABORTED, e, b)), F(), b = null;
        return;
      }
      try {
        U ? g && g(U) : R && R();
      } catch (I) {
        setTimeout(() => {
          throw I;
        });
      }
      if (!b)
        return;
      const X = Ce.from(
        "getAllResponseHeaders" in b && b.getAllResponseHeaders()
      ), Z = {
        data: !s || s === "text" || s === "json" ? b.responseText : b.response,
        status: b.status,
        statusText: b.statusText,
        headers: X,
        config: e,
        request: b
      };
      nr(
        function(H) {
          n(H), F();
        },
        function(H) {
          r(H), F();
        },
        Z
      ), b = null;
    }
    "onloadend" in b ? b.onloadend = C : b.onreadystatechange = function() {
      !b || b.readyState !== 4 || b.status === 0 && !(b.responseURL && b.responseURL.startsWith("file:")) || setTimeout(C);
    }, b.onabort = function() {
      b && (r(new N("Request aborted", N.ECONNABORTED, e, b)), F(), b = null);
    }, b.onerror = function(X) {
      const ue = X && X.message ? X.message : "Network Error", Z = new N(ue, N.ERR_NETWORK, e, b);
      Z.event = X || null, r(Z), F(), b = null;
    }, b.ontimeout = function() {
      let X = a.timeout ? "timeout of " + a.timeout + "ms exceeded" : "timeout exceeded";
      const ue = a.transitional || Zt;
      a.timeoutErrorMessage && (X = a.timeoutErrorMessage), r(
        new N(
          X,
          ue.clarifyTimeoutError ? N.ETIMEDOUT : N.ECONNABORTED,
          e,
          b
        )
      ), F(), b = null;
    }, o === void 0 && i.setContentType(null), "setRequestHeader" in b && u.forEach(Wn(i), function(X, ue) {
      b.setRequestHeader(ue, X);
    }), u.isUndefined(a.withCredentials) || (b.withCredentials = !!a.withCredentials), s && s !== "json" && (b.responseType = a.responseType), f && ([O, R, g] = yt(
      f,
      !0
    ), b.addEventListener("progress", O)), c && b.upload && ([_, D] = yt(c), b.upload.addEventListener("progress", _), b.upload.addEventListener("loadend", D)), (a.cancelToken || a.signal) && (m = (U) => {
      b && (r(!U || U.type ? new dt(null, e, b) : U), b.abort(), F(), b = null);
    }, a.cancelToken && a.cancelToken.subscribe(m), a.signal && (a.signal.aborted ? m() : a.signal.addEventListener("abort", m)));
    const j = Pt(a.url);
    if (j && !Ee.protocols.includes(j)) {
      r(
        new N(
          "Unsupported protocol " + j + ":",
          N.ERR_BAD_REQUEST,
          e
        )
      ), F();
      return;
    }
    b.send(o || null);
  });
}, ko = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const a = function(c) {
    if (!r) {
      r = !0, i();
      const f = c instanceof Error ? c : this.reason;
      n.abort(
        f instanceof N ? f : new dt(f instanceof Error ? f.message : f)
      );
    }
  };
  let o = t && setTimeout(() => {
    o = null, a(new N(`timeout of ${t}ms exceeded`, N.ETIMEDOUT));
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
}, Eo = async function* (e, t) {
  for await (const n of So(e))
    yield* _o(n, t);
}, So = async function* (e) {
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
}, vn = (e, t, n, r) => {
  const a = Eo(e, t);
  let o = 0, i, s = (c) => {
    i || (i = !0, r && r(c));
  };
  return new ReadableStream(
    {
      async pull(c) {
        try {
          const { done: f, value: m } = await a.next();
          if (f) {
            s(), c.close();
            return;
          }
          let _ = m.byteLength;
          if (n) {
            let O = o += _;
            n(O);
          }
          c.enqueue(new Uint8Array(m));
        } catch (f) {
          throw s(f), f;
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
}, kn = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, ir = (e, t, n) => t + 2 < n && kn(e.charCodeAt(t + 1)) && kn(e.charCodeAt(t + 2)), _n = (e) => e <= 57 ? e - 48 : (e & 223) - 55, Do = (e) => e >= 65 && e <= 90 || // A-Z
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
    if (i === 37 && ir(e, o, t) && (i = _n(e.charCodeAt(o + 1)) * 16 + _n(e.charCodeAt(o + 2)), o += 2), !Oo(i)) {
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
    const f = a.charCodeAt(s);
    if (f === 37 && ir(a, s, c))
      i += 1, s += 2;
    else if (f < 128)
      i += 1;
    else if (f < 2048)
      i += 2;
    else if (f >= 55296 && f <= 56319 && s + 1 < c) {
      const m = a.charCodeAt(s + 1);
      m >= 56320 && m <= 57343 ? (i += 4, s++) : i += 3;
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
const tn = "1.20.0", En = 64 * 1024, $o = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: ct } = u, Ao = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), Sn = (e) => {
  if (!u.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Dn = (e, ...t) => {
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
  const { fetch: a, Request: o, Response: i } = e, s = a ? ct(a) : typeof fetch == "function", c = ct(o), f = ct(i);
  if (!s)
    return !1;
  const m = s && ct(n), _ = s && (typeof r == "function" ? /* @__PURE__ */ ((b) => (C) => b.encode(C))(new r()) : async (b) => new Uint8Array(await new o(b).arrayBuffer())), O = c && m && Dn(() => {
    let b = !1;
    const C = new o(Ee.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return b = !0, "half";
      }
    }), j = C.headers.has("Content-Type");
    return C.body != null && C.body.cancel(), b && !j;
  }), D = f && m && Dn(() => u.isReadableStream(new i("").body)), R = {
    stream: D && ((b) => b.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((b) => {
    !R[b] && (R[b] = (C, j) => {
      let U = C && C[b];
      if (U)
        return U.call(C);
      throw new N(
        `Response type '${b}' is not supported`,
        N.ERR_NOT_SUPPORT,
        j
      );
    });
  });
  const g = async (b) => {
    if (b == null)
      return 0;
    if (u.isBlob(b))
      return b.size;
    if (u.isSpecCompliantForm(b))
      return (await new o(Ee.origin, {
        method: "POST",
        body: b
      }).arrayBuffer()).byteLength;
    if (u.isArrayBufferView(b) || u.isArrayBuffer(b))
      return b.byteLength;
    if (u.isURLSearchParams(b) && (b = b + ""), u.isString(b))
      return (await _(b)).byteLength;
  }, F = async (b, C) => {
    const j = u.toFiniteNumber(b.getContentLength());
    return j ?? g(C);
  };
  return async (b) => {
    let {
      url: C,
      method: j,
      data: U,
      signal: X,
      cancelToken: ue,
      timeout: Z,
      onDownloadProgress: I,
      onUploadProgress: H,
      responseType: G,
      headers: ce,
      withCredentials: ie = "same-origin",
      fetchOptions: Oe,
      maxContentLength: pe,
      maxBodyLength: x,
      maxRedirects: v
    } = or(b);
    const B = u.isNumber(pe) && pe > -1, Q = u.isNumber(x) && x > -1, we = (W) => u.hasOwnProp(b, W) ? b[W] : void 0;
    let ee = a || fetch;
    G = G ? (G + "").toLowerCase() : "text";
    let se = ko(
      [X, ue && ue.toAbortSignal()],
      Z
    ), Y = null;
    const re = se && se.unsubscribe && (() => {
      se.unsubscribe();
    });
    let ye, _e = null;
    const Se = () => new N(
      "Request body larger than maxBodyLength limit",
      N.ERR_BAD_REQUEST,
      b,
      Y
    );
    try {
      let W;
      const he = we("auth");
      if (he) {
        const T = u.getSafeProp(he, "username") || "", V = u.getSafeProp(he, "password") || "";
        W = {
          username: T,
          password: V
        };
      }
      if (Lo(C)) {
        const T = new URL(C, Ee.origin);
        if (!W && (T.username || T.password)) {
          const V = Sn(T.username), te = Sn(T.password);
          W = {
            username: V,
            password: te
          };
        }
        (T.username || T.password) && (T.username = "", T.password = "", C = T.href);
      }
      if (W && (ce.delete("authorization"), ce.set(
        "Authorization",
        "Basic " + btoa(Ao((W.username || "") + ":" + (W.password || "")))
      )), B && typeof C == "string" && C.startsWith("data:") && To(C) > pe)
        throw new N(
          "maxContentLength size of " + pe + " exceeded",
          N.ERR_BAD_RESPONSE,
          b,
          Y
        );
      if (Q && j !== "get" && j !== "head") {
        const T = await g(U);
        if (typeof T == "number" && isFinite(T) && (ye = T, T > x))
          throw Se();
      }
      const k = Q && (u.isReadableStream(U) || u.isStream(U)), p = (T, V, te) => vn(
        T,
        En,
        (de) => {
          if (Q && de > x)
            throw _e = Se();
          V && V(de);
        },
        te
      );
      if (O && j !== "get" && j !== "head" && (H || k)) {
        if (ye = ye ?? await F(ce, U), ye !== 0 || k) {
          let T = new o(C, {
            method: "POST",
            body: U,
            duplex: "half"
          }), V;
          if (u.isFormData(U) && (V = T.headers.get("content-type")) && ce.setContentType(V), T.body) {
            const [te, de] = H && wn(
              ye,
              yt(gn(H))
            ) || [];
            U = p(T.body, te, de);
          }
        }
      } else if (k && !c && m && j !== "get" && j !== "head")
        U = p(U);
      else if (k && c && !O && j !== "get" && j !== "head")
        throw new N(
          "Stream request bodies are not supported by the current fetch implementation",
          N.ERR_NOT_SUPPORT,
          b,
          Y
        );
      u.isString(ie) || (ie = ie ? "include" : "omit");
      const $ = c && "credentials" in o.prototype;
      if (u.isFormData(U)) {
        const T = ce.getContentType();
        T && /^multipart\/form-data/i.test(T) && !/boundary=/i.test(T) && ce.delete("content-type");
      }
      ce.set("User-Agent", "axios/" + tn, !1);
      const d = Oe == null ? Oe : Object.assign(/* @__PURE__ */ Object.create(null), Oe);
      d && (delete d.body, delete d.headers, delete d.method, delete d.signal, delete d.duplex, delete d.credentials);
      const S = Object.assign(/* @__PURE__ */ Object.create(null), d, {
        signal: se,
        method: j.toUpperCase(),
        headers: Wn(ce.normalize()),
        body: U,
        duplex: "half",
        credentials: $ ? ie : void 0
      });
      c && (u.forEach($o, (T, V) => {
        S[V] === void 0 && (S[V] = T);
      }), S.signal === void 0 && (S.signal = null), S.body === void 0 && (S.body = null)), v === 0 && (S.redirect = "manual", d && (d.redirect = "manual")), Y = c && new o(C, S);
      let h = await (c ? ee(Y, d) : ee(C, S));
      const A = Ce.from(h.headers);
      if (B) {
        const T = u.toFiniteNumber(A.getContentLength());
        if (T != null && T > pe)
          throw new N(
            "maxContentLength size of " + pe + " exceeded",
            N.ERR_BAD_RESPONSE,
            b,
            Y
          );
      }
      const M = D && (G === "stream" || G === "response");
      if (D && h.body && (I || B || M && re)) {
        const T = {};
        ["status", "statusText", "headers"].forEach((Xe) => {
          T[Xe] = h[Xe];
        });
        const V = u.toFiniteNumber(A.getContentLength()), [te, de] = I && wn(
          V,
          yt(gn(I), !0)
        ) || [];
        let le = 0;
        const Te = (Xe) => {
          if (B && (le = Xe, le > pe))
            throw new N(
              "maxContentLength size of " + pe + " exceeded",
              N.ERR_BAD_RESPONSE,
              b,
              Y
            );
          te && te(Xe);
        };
        h = new i(
          vn(h.body, En, Te, () => {
            de && de(), re && re();
          }),
          T
        );
      }
      G = G || "text";
      let P = await R[u.findKey(R, G) || "text"](
        h,
        b
      );
      if (B && !D && !M) {
        let T;
        if (P != null && (typeof P.byteLength == "number" ? T = P.byteLength : typeof P.size == "number" ? T = P.size : typeof P == "string" && (T = typeof r == "function" ? new r().encode(P).byteLength : P.length)), typeof T == "number" && T > pe)
          throw new N(
            "maxContentLength size of " + pe + " exceeded",
            N.ERR_BAD_RESPONSE,
            b,
            Y
          );
      }
      return !M && re && re(), await new Promise((T, V) => {
        nr(T, V, {
          data: P,
          headers: Ce.from(h.headers),
          status: h.status,
          statusText: h.statusText,
          config: b,
          request: Y
        });
      });
    } catch (W) {
      if (re && re(), se && se.aborted && se.reason instanceof N) {
        const he = se.reason;
        throw he.config = b, Y && (he.request = Y), W !== he && Object.defineProperty(he, "cause", {
          __proto__: null,
          value: W,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), he;
      }
      if (_e)
        throw Y && !_e.request && (_e.request = Y), _e;
      if (W instanceof N)
        throw Y && !W.request && (W.request = Y), W;
      if (W && W.name === "TypeError" && /Load failed|fetch/i.test(W.message)) {
        const he = new N(
          "Network Error",
          N.ERR_NETWORK,
          b,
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
      throw N.from(W, W && W.code, b, Y, W && W.response);
    }
  };
}, jo = /* @__PURE__ */ new Map(), sr = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: a } = t, o = [r, a, n];
  let i = o.length, s = i, c, f, m = jo;
  for (; s--; )
    c = o[s], f = m.get(c), f === void 0 && m.set(c, f = s ? /* @__PURE__ */ new Map() : No(t)), m = f;
  return f;
};
sr();
const nn = {
  http: Ia,
  xhr: vo,
  fetch: {
    get: sr
  }
};
u.forEach(nn, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const On = (e) => `- ${e}`, Fo = (e) => u.isFunction(e) || e === null || e === !1;
function Mo(e, t) {
  e = u.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, a;
  const o = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let s;
    if (a = r, !Fo(r) && (a = nn[(s = String(r)).toLowerCase()], a === void 0))
      throw new N(`Unknown adapter '${s}'`);
    if (a && (u.isFunction(a) || (a = a.get(t))))
      break;
    o[s || "#" + i] = a;
  }
  if (!a) {
    const i = Object.entries(o).map(
      ([c, f]) => `adapter ${c} ` + (f === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let s = n ? i.length > 1 ? `since :
` + i.map(On).join(`
`) : " " + On(i[0]) : "as no adapter specified";
    throw new N(
      "There is no suitable adapter to dispatch the request " + s,
      N.ERR_NOT_SUPPORT
    );
  }
  return a;
}
const lr = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Mo,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: nn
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
const xn = {};
Et.transitional = function(t, n, r) {
  function a(o, i) {
    return "[Axios v" + tn + "] Transitional option '" + o + "'" + i + (r ? ". " + r : "");
  }
  return (o, i, s) => {
    if (t === !1)
      throw new N(
        a(i, " has been removed" + (n ? " in " + n : "")),
        N.ERR_DEPRECATED
      );
    return n && !xn[i] && (xn[i] = !0, console.warn(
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
function Bo(e, t, n) {
  if (typeof e != "object" || e === null)
    throw new N("options must be an object", N.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let a = r.length;
  for (; a-- > 0; ) {
    const o = r[a], i = Object.prototype.hasOwnProperty.call(t, o) ? t[o] : void 0;
    if (i) {
      const s = e[o], c = s === void 0 || i(s, o, e);
      if (c !== !0)
        throw new N(
          "option " + o + " must be " + c,
          N.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new N("Unknown option " + o, N.ERR_BAD_OPTION);
  }
}
const ht = {
  assertOptions: Bo,
  validators: Et
}, xe = ht.validators;
let Ue = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new mn(),
      response: new mn()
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
`, s + 1), f = c === -1 ? "" : i.slice(c + 1);
            String(r.stack).endsWith(f) || (r.stack += `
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
        silentJSONParsing: xe.transitional(xe.boolean),
        forcedJSONParsing: xe.transitional(xe.boolean),
        clarifyTimeoutError: xe.transitional(xe.boolean),
        legacyInterceptorReqResOrdering: xe.transitional(xe.boolean),
        advertiseZstdAcceptEncoding: xe.transitional(xe.boolean),
        validateStatusUndefinedResolves: xe.transitional(xe.boolean)
      },
      !1
    ), a != null && (u.isFunction(a) ? n.paramsSerializer = {
      serialize: a
    } : ht.assertOptions(
      a,
      {
        encode: xe.function,
        serialize: xe.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), ht.assertOptions(
      n,
      {
        baseUrl: xe.spelling("baseURL"),
        withXsrfToken: xe.spelling("withXSRFToken")
      },
      !0
    ), n.method = (u.getSafeProp(n, "method") || u.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let i = o && u.merge(o.common, o[n.method]);
    o && u.forEach(er.concat("common"), (R) => {
      delete o[R];
    }), n.headers = Ce.concat(i, o);
    const s = [];
    let c = !0;
    this.interceptors.request.forEach(function(g) {
      if (typeof g.runWhen == "function" && g.runWhen(n) === !1)
        return;
      c = c && g.synchronous;
      const F = n.transitional || Zt;
      F && F.legacyInterceptorReqResOrdering ? s.unshift(g.fulfilled, g.rejected) : s.push(g.fulfilled, g.rejected);
    });
    const f = [];
    this.interceptors.response.forEach(function(g) {
      f.push(g.fulfilled, g.rejected);
    });
    let m, _ = 0, O;
    if (!c) {
      const R = [$t.bind(this), void 0];
      for (R.unshift(...s), R.push(...f), O = R.length, m = Promise.resolve(n); _ < O; )
        m = m.then(R[_++], R[_++]);
      return m;
    }
    O = s.length;
    let D = n;
    for (; _ < O; ) {
      const R = s[_++], g = s[_++];
      try {
        D = R ? R(D) : D;
      } catch (F) {
        if (!g) {
          m = Promise.reject(F);
          break;
        }
        try {
          const b = g.call(this, F);
          u.isThenable(b) && (m = Promise.resolve(b).then(
            () => $t.call(this, D)
          ));
        } catch (b) {
          m = Promise.reject(b);
        }
        break;
      }
    }
    if (!m)
      try {
        m = $t.call(this, D);
      } catch (R) {
        m = Promise.reject(R);
      }
    for (_ = 0, O = f.length; _ < O; )
      m = m.then(f[_++], f[_++]);
    return m;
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
let Uo = class dr {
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
function qo(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function Io(e) {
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
const ke = ur(lt);
ke.Axios = Ue;
ke.CanceledError = dt;
ke.CancelToken = Uo;
ke.isCancel = tr;
ke.VERSION = tn;
ke.toFormData = _t;
ke.AxiosError = N;
ke.Cancel = ke.CanceledError;
ke.all = function(t) {
  return Promise.all(t);
};
ke.spread = qo;
ke.isAxiosError = Io;
ke.mergeConfig = ze;
ke.AxiosHeaders = Ce;
ke.formToJSON = (e) => Zn(u.isHTMLForm(e) ? new FormData(e) : e);
ke.getAdapter = lr.getAdapter;
ke.HttpStatusCode = wt;
ke.default = ke;
const {
  Axios: Td,
  AxiosError: $d,
  CanceledError: Ad,
  isCancel: Ld,
  CancelToken: Nd,
  VERSION: jd,
  all: Fd,
  Cancel: Md,
  isAxiosError: Bd,
  spread: Ud,
  toFormData: qd,
  AxiosHeaders: Id,
  HttpStatusCode: zd,
  formToJSON: Hd,
  getAdapter: Wd,
  mergeConfig: Vd,
  create: Gd
} = ke, St = ke.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function Rn() {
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
function Cn(e, t = {}) {
  const n = Bt(e), r = K(null), a = K(null), o = K(!0), i = St.get(n, {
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
  const r = Bt(e), a = K(null), o = K(null), i = K(!0), s = St.post(r, Bt(t), {
    headers: n
  }).then((c) => (o.value = c.data, i.value = !1, { loading: i, backendError: a, responseData: o })).catch((c) => (a.value = c, i.value = !1, { loading: i, backendError: a, responseData: o }));
  return {
    loading: i,
    backendError: a,
    responseData: o,
    then: (c, f) => s.then(c, f)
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
    }, { loading: r, backendError: a, responseData: o } = await Cn(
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
      "X-CSRFToken": Rn(),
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
      "X-CSRFToken": Rn(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: r, backendError: a, responseData: o } = await Cn(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      { ...n, ...t }
    );
    if (a.value)
      throw new Error(a.value);
    return { loading: r, responseData: o };
  }
}, zo = {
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
const Ho = 864e5;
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
function Pn(e) {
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
  const t = e.start, n = t.getDate(), r = (t.getMonth() + (n !== 1 ? 1 : 0)) % 12, a = t.getFullYear() + (n !== 1 && r === 0 ? 1 : 0), o = new Date(a, r, 1), i = Ke(o);
  return i ? i.format("MMMM YYYY") : o.toDateString();
}
function Zo(e) {
  const t = new Date(e), n = new Date(t.getFullYear(), 0, 1), r = new Date(t.getFullYear(), t.getMonth(), t.getDate() + (4 - t.getDay()));
  return 1 + Math.round((r - n) / 6048e5);
}
function ei(e) {
  const t = Ke(e.start);
  return `${t ? t.format("MMMM YYYY") : e.start.toDateString()}, Week ${Zo(e.start)}`;
}
function ti(e) {
  const t = Ke(e.start);
  return t ? t.format("MMMM DD, YYYY") : e.start.toDateString();
}
function ni(e, t) {
  return e === "calendarmonth" ? Xo(t) : e === "calendarweek" ? ei(t) : ti(t);
}
function ri(e) {
  const t = Ke(e);
  return t ? t.format("ddd") : e.toDateString().slice(0, 3);
}
function ai(e) {
  const t = Ke(e);
  return t ? t.format("D") : String(e.getDate());
}
function oi(e) {
  const t = Ke(e);
  return t ? t.format("ddd D") : e.toDateString();
}
function cr(e) {
  if (!e) return "";
  const t = Dt();
  return t ? t(e).format(window.dateformat || "YYYY-MM-DD") : new Date(e).toLocaleDateString();
}
function ii(e) {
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
function li(e, t) {
  const n = He(e);
  if (!n) return !1;
  const r = new Date(n);
  return t instanceof Date ? je(r, t) : je(r, t.date);
}
function di(e, t) {
  let n = vt(e);
  if (!n) return !1;
  n = new Date(n);
  const r = He(e);
  return r && n > new Date(r) && (n = new Date(n - 1)), t instanceof Date ? je(n, t) : je(n, t.date);
}
function ui(e, t, n, r = null) {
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
      const c = r && r.start ? new Date(r.start) : null, f = o ? new Date(o) : c ? new Date(c) : null;
      if (!f) return !1;
      const m = c && f < c ? new Date(c) : f, _ = i ? new Date(i) : new Date(f);
      let O = _;
      _ > f && (O = new Date(_.getTime() - 1));
      const D = Ge(m), R = Ge(O), g = Ge(new Date(a));
      return g.getTime() >= D.getTime() && g.getTime() <= R.getTime();
    }
    default:
      return !0;
  }
}
function ci(e, t) {
  const n = He(e) ? new Date(He(e)) : null, r = vt(e) ? new Date(vt(e)) : null, a = t.start, o = t.end;
  return !((r || n) <= a || (n || r) >= o);
}
function pi(e, t) {
  const n = He(e), r = He(t);
  return (n ? new Date(n).getTime() : 0) - (r ? new Date(r).getTime() : 0);
}
const fi = ["value"], mi = ["value"], hi = ["value"], wi = ["value"], gi = { key: 1 }, $e = {
  __name: "CardField",
  props: {
    opplan: { type: Object, required: !0 },
    field: { type: String, required: !0 },
    kind: { type: String, default: "quantity" },
    editable: { type: Boolean, default: !1 },
    changeCard: { type: Function, required: !0 }
  },
  setup(e) {
    const t = e, n = K(void 0), r = oe(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__" + t.field) ? "operationplan__" + t.field : t.field
    ), a = oe(() => !!t.opplan.selected), o = oe(
      () => !!(t.opplan.__dirty && t.opplan.__dirty[r.value])
    ), i = oe(() => t.opplan[r.value]), s = oe(() => t.kind !== "remark" ? !0 : !!(i.value || t.editable && a.value)), c = oe(() => t.kind === "quantity" ? Wt(i.value !== void 0 ? i.value : 0) : t.kind === "datetime" ? ii(i.value) : cr(i.value));
    function f(O) {
      return String(O).padStart(2, "0");
    }
    function m(O) {
      if (!O) return "";
      const D = new Date(O);
      if (Number.isNaN(D.getTime())) return "";
      const R = `${D.getFullYear()}-${f(D.getMonth() + 1)}-${f(D.getDate())}`;
      return t.kind === "date" ? R : `${R}T${f(D.getHours())}:${f(D.getMinutes())}`;
    }
    function _(O) {
      t.changeCard(t.opplan, r.value, n.value, O);
    }
    return (O, D) => s.value ? (w(), y("p", {
      key: 0,
      class: ve({ dirty: o.value })
    }, [
      e.editable && a.value ? (w(), y(me, { key: 0 }, [
        e.kind === "quantity" ? (w(), y("input", {
          key: 0,
          class: "form-control",
          type: "number",
          step: "0",
          min: "0",
          value: i.value,
          onFocus: D[0] || (D[0] = (R) => n.value = i.value),
          onChange: D[1] || (D[1] = (R) => _(R.target.value))
        }, null, 40, fi)) : e.kind === "date" ? (w(), y("input", {
          key: 1,
          class: "form-control",
          type: "date",
          value: m(i.value),
          onFocus: D[2] || (D[2] = (R) => n.value = i.value),
          onChange: D[3] || (D[3] = (R) => _(R.target.value))
        }, null, 40, mi)) : e.kind === "datetime" ? (w(), y("input", {
          key: 2,
          class: "form-control",
          type: "datetime-local",
          value: m(i.value),
          onFocus: D[4] || (D[4] = (R) => n.value = i.value),
          onChange: D[5] || (D[5] = (R) => _(R.target.value))
        }, null, 40, hi)) : (w(), y("input", {
          key: 3,
          class: "form-control",
          value: i.value,
          onFocus: D[6] || (D[6] = (R) => n.value = i.value),
          onChange: D[7] || (D[7] = (R) => _(R.target.value))
        }, null, 40, wi))
      ], 64)) : (w(), y("span", gi, L(c.value), 1))
    ], 2)) : z("", !0);
  }
}, yi = ["data-reference", "draggable"], bi = { key: 0 }, vi = {
  key: 0,
  class: "badge bg-danger float-end"
}, ki = {
  key: 1,
  class: "fa fa-step-backward"
}, _i = ["title"], Ei = {
  key: 2,
  class: "fa fa-step-forward"
}, Si = {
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
    const t = e, n = ["proposed", "approved", "confirmed", "completed", "closed"], r = oe(() => t.opplan.type || t.opplan.operationplan__type), a = oe(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__status")
    ), o = oe(() => t.editable && !!t.opplan.selected);
    function i(R) {
      return q(R);
    }
    function s(R, g) {
      return li(R, g);
    }
    function c(R, g) {
      return di(R, g);
    }
    function f(R) {
      switch (R) {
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
    const m = oe(() => f(t.opplan.status || t.opplan.operationplan__status));
    function _(R) {
      return typeof window < "u" && typeof window.admin_escape == "function" ? window.admin_escape(R) : encodeURIComponent(R ?? "");
    }
    function O(R, g) {
      return `${typeof window < "u" && window.url_prefix || ""}/detail/input/${R}/${_(g)}/`;
    }
    function D(R, g, F) {
      t.changeCard(t.opplan, R, g, F);
    }
    return (R, g) => (w(), y("div", {
      class: ve(["card", {
        "calendar-event-inner": (e.mode === "calendarweek" || e.mode === "calendarday") && e.calendarmode === "duration",
        active: !!e.opplan.selected,
        dirty: !!e.opplan.dirty
      }]),
      style: Me({ "overflow-y": "hidden", "background-color": e.opplan.color }),
      "data-reference": e.opplan.id || e.opplan.reference,
      draggable: e.editable
    }, [
      r.value === "PO" ? (w(), y("div", bi, [
        l("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (w(), y("span", vi, L(i("unsaved")), 1)) : z("", !0),
          s(e.opplan, e.dt) ? (w(), y("i", ki)) : z("", !0),
          g[11] || (g[11] = J("  ", -1)),
          l("i", {
            class: "fa fa-shopping-cart",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Purchase Order")
          }, null, 8, _i),
          g[12] || (g[12] = J("  ", -1)),
          l("strong", null, L(e.opplan.operationplan__reference || e.opplan.reference), 1),
          g[13] || (g[13] = J("  ", -1)),
          c(e.opplan, e.dt) ? (w(), y("i", Ei)) : z("", !0),
          g[14] || (g[14] = J("  ", -1)),
          o.value ? z("", !0) : (w(), y("i", {
            key: 3,
            class: ve(m.value),
            "aria-hidden": "true"
          }, null, 2)),
          o.value ? (w(), y("span", Si, [
            (w(), y(me, null, De(n, (F) => (w(), y(me, { key: F }, [
              a.value ? (w(), y("button", {
                key: 1,
                type: "button",
                class: ve(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === F }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(F),
                onClick: ge((b) => D("operationplan__status", e.opplan.operationplan__status, F), ["stop"])
              }, [
                l("i", {
                  class: ve(f(F))
                }, null, 2)
              ], 10, Oi)) : (w(), y("button", {
                key: 0,
                type: "button",
                class: ve(["btn btn-sm btn-primary", { active: e.opplan.status === F }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(F),
                onClick: ge((b) => D("status", e.opplan.status, F), ["stop"])
              }, [
                l("i", {
                  class: ve(f(F))
                }, null, 2)
              ], 10, Di))
            ], 64))), 64))
          ])) : z("", !0)
        ]),
        l("p", null, [
          J(L(e.opplan.item__name || e.opplan.item) + "  ", 1),
          l("a", {
            href: O("item", e.opplan.item__name || e.opplan.item),
            onClick: g[0] || (g[0] = ge(() => {
            }, ["stop"]))
          }, [...g[15] || (g[15] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, xi)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (w(), y("p", Ri, L(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : z("", !0),
        l("p", null, [
          J(L(e.opplan.location) + "  ", 1),
          l("a", {
            href: O("location", e.opplan.location),
            onClick: g[1] || (g[1] = ge(() => {
            }, ["stop"]))
          }, [...g[16] || (g[16] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ci)
        ]),
        l("p", null, [
          J(L(e.opplan.operationplan__supplier || e.opplan.supplier) + "  ", 1),
          l("a", {
            href: O("supplier", e.opplan.supplier),
            onClick: g[2] || (g[2] = ge(() => {
            }, ["stop"]))
          }, [...g[17] || (g[17] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Pi)
        ]),
        Re($e, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Re($e, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Re($e, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Re($e, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "DO" ? (w(), y("div", Ti, [
        l("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (w(), y("span", $i, L(i("unsaved")), 1)) : z("", !0),
          s(e.opplan, e.dt) ? (w(), y("i", Ai)) : z("", !0),
          g[18] || (g[18] = J("  ", -1)),
          l("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Distribution Order")
          }, null, 8, Li),
          g[19] || (g[19] = J("  ", -1)),
          l("strong", null, L(e.opplan.operationplan__reference || e.opplan.reference), 1),
          g[20] || (g[20] = J("  ", -1)),
          c(e.opplan, e.dt) ? (w(), y("i", Ni)) : z("", !0),
          g[21] || (g[21] = J("  ", -1)),
          o.value ? z("", !0) : (w(), y("i", {
            key: 3,
            class: ve(m.value),
            "aria-hidden": "true"
          }, null, 2)),
          o.value ? (w(), y("span", ji, [
            (w(), y(me, null, De(n, (F) => (w(), y(me, { key: F }, [
              a.value ? (w(), y("button", {
                key: 1,
                type: "button",
                class: ve(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === F }]),
                title: i(F),
                onClick: ge((b) => D("operationplan__status", e.opplan.operationplan__status, F), ["stop"])
              }, [
                l("i", {
                  class: ve(f(F))
                }, null, 2)
              ], 10, Mi)) : (w(), y("button", {
                key: 0,
                type: "button",
                class: ve(["btn btn-sm btn-primary", { active: e.opplan.status === F }]),
                title: i(F),
                onClick: ge((b) => D("status", e.opplan.status, F), ["stop"])
              }, [
                l("i", {
                  class: ve(f(F))
                }, null, 2)
              ], 10, Fi))
            ], 64))), 64))
          ])) : z("", !0)
        ]),
        l("p", null, [
          J(L(e.opplan.item__name || e.opplan.item) + "  ", 1),
          l("a", {
            href: O("item", e.opplan.item__name || e.opplan.item),
            onClick: g[3] || (g[3] = ge(() => {
            }, ["stop"]))
          }, [...g[22] || (g[22] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Bi)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (w(), y("p", Ui, L(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : z("", !0),
        l("p", null, [
          J(L(e.opplan.operationplan__origin || e.opplan.origin) + "  ", 1),
          l("a", {
            href: O("location", e.opplan.operationplan__origin || e.opplan.origin),
            onClick: g[4] || (g[4] = ge(() => {
            }, ["stop"]))
          }, [...g[23] || (g[23] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, qi)
        ]),
        l("p", null, [
          J(L(e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location) + "  ", 1),
          l("a", {
            href: O("location", e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location),
            onClick: g[5] || (g[5] = ge(() => {
            }, ["stop"]))
          }, [...g[24] || (g[24] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ii)
        ]),
        Re($e, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Re($e, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Re($e, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Re($e, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "MO" || r.value === "WO" ? (w(), y("div", zi, [
        l("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (w(), y("span", Hi, L(i("unsaved")), 1)) : z("", !0),
          s(e.opplan, e.dt) ? (w(), y("i", Wi)) : z("", !0),
          g[25] || (g[25] = J("  ", -1)),
          l("i", {
            class: "fa fa-wrench",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Manufacturing Order")
          }, null, 8, Vi),
          g[26] || (g[26] = J("  ", -1)),
          l("strong", null, L(e.opplan.operationplan__reference || e.opplan.reference), 1),
          g[27] || (g[27] = J("  ", -1)),
          c(e.opplan, e.dt) ? (w(), y("i", Gi)) : z("", !0),
          g[28] || (g[28] = J("  ", -1)),
          o.value ? z("", !0) : (w(), y("i", {
            key: 3,
            class: ve(m.value),
            "aria-hidden": "true"
          }, null, 2)),
          o.value ? (w(), y("span", Yi, [
            (w(), y(me, null, De(n, (F) => (w(), y(me, { key: F }, [
              a.value ? (w(), y("button", {
                key: 1,
                type: "button",
                class: ve(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === F }]),
                title: i(F),
                onClick: ge((b) => D("operationplan__status", e.opplan.operationplan__status, F), ["stop"])
              }, [
                l("i", {
                  class: ve(f(F))
                }, null, 2)
              ], 10, Qi)) : (w(), y("button", {
                key: 0,
                type: "button",
                class: ve(["btn btn-sm btn-primary", { active: e.opplan.status === F }]),
                title: i(F),
                onClick: ge((b) => D("status", e.opplan.status, F), ["stop"])
              }, [
                l("i", {
                  class: ve(f(F))
                }, null, 2)
              ], 10, Ji))
            ], 64))), 64))
          ])) : z("", !0)
        ]),
        e.opplan.item__name || e.opplan.operationplan__item__name ? (w(), y("p", Ki, [
          J(L(e.opplan.item__name || e.opplan.operationplan__item__name) + "  ", 1),
          l("a", {
            href: O("item", e.opplan.item__name || e.opplan.operationplan__item__name),
            onClick: g[6] || (g[6] = ge(() => {
            }, ["stop"]))
          }, [...g[29] || (g[29] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Xi)
        ])) : z("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (w(), y("p", Zi, L(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : z("", !0),
        l("p", null, [
          J(L(e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation) + "  ", 1),
          l("a", {
            href: O("operation", e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation),
            onClick: g[7] || (g[7] = ge(() => {
            }, ["stop"]))
          }, [...g[30] || (g[30] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, es)
        ]),
        e.opplan.operation__description || e.opplan.operationplan__operation__description ? (w(), y("p", ts, L(e.opplan.operation__description || e.opplan.operationplan__operation__description) + "  ", 1)) : z("", !0),
        Re($e, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Re($e, {
          field: "quantity_completed",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Re($e, {
          field: "startdate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Re($e, {
          field: "enddate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Re($e, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "STCK" ? (w(), y("div", ns, [
        l("p", null, [
          l("i", {
            class: "fa fa-box",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Stock")
          }, null, 8, rs),
          g[32] || (g[32] = J("  ", -1)),
          l("strong", null, L(e.opplan.item__name) + " @ " + L(e.opplan.location), 1),
          g[33] || (g[33] = J("  ", -1)),
          l("a", {
            href: O("buffer", (e.opplan.item__name || e.opplan.item) + " @ " + e.opplan.location),
            onClick: g[8] || (g[8] = ge(() => {
            }, ["stop"]))
          }, [...g[31] || (g[31] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, as)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (w(), y("p", os, L(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : z("", !0),
        l("p", null, L(E(Wt)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : r.value === "DLVR" ? (w(), y("div", is, [
        l("p", null, [
          l("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Delivery")
          }, null, 8, ss),
          g[34] || (g[34] = J("  ", -1)),
          l("strong", null, L(e.opplan.demands && e.opplan.demands[0] ? e.opplan.demands[0][1] : ""), 1)
        ]),
        e.opplan.item__name ? (w(), y("p", ls, [
          J(L(e.opplan.item) + "  ", 1),
          l("a", {
            href: O("item", e.opplan.item__name),
            onClick: g[9] || (g[9] = ge(() => {
            }, ["stop"]))
          }, [...g[35] || (g[35] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, ds)
        ])) : z("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (w(), y("p", us, L(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : z("", !0),
        l("p", null, [
          J(L(e.opplan.location) + "  ", 1),
          l("a", {
            href: O("location", e.opplan.location),
            onClick: g[10] || (g[10] = ge(() => {
            }, ["stop"]))
          }, [...g[36] || (g[36] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, cs)
        ]),
        l("p", null, L(E(cr)(e.opplan.operationplan__enddate || e.opplan.enddate)), 1),
        l("p", null, L(E(Wt)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : z("", !0)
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
}, vs = ["onClick"], ks = { class: "col-1 hor-align-right ver-align-middle" }, _s = { class: "calendar-header col-2" }, Es = { class: "badge bg-primary" }, Ss = {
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
    store: { type: Object, default: null },
    height: { type: Number, default: null }
  },
  setup(e) {
    const t = e, n = oe(() => "calendar" + t.calendarMode), r = K(!0), a = K(null), o = K([]), i = K(0), s = K(null), c = K(ie()), f = K(!0), m = K({}), _ = oe(() => Object.keys(m.value).length > 0), O = typeof window < "u" && window.preferences || {}, D = K(O.grouping ?? At("grouping", null) ?? null), R = K(O.groupingdir || At("groupingdir", "asc") || "asc"), g = K(
      O.calendarmode || At("calendarmode", null) || t.defaultCalendarmode || "duration"
    ), F = oe(() => ({
      start: q("View start events"),
      end: q("View end events"),
      start_end: q("View start and end events"),
      duration: q("View full duration")
    }));
    function b() {
      if (t.anchorDate) {
        const k = new Date(t.anchorDate);
        if (!Number.isNaN(k.getTime())) return Ge(k);
      }
      if (typeof window < "u" && window.currentdate) {
        const k = new Date(window.currentdate);
        if (!Number.isNaN(k.getTime())) return Ge(k);
      }
      return Ge(/* @__PURE__ */ new Date());
    }
    const C = K(b()), j = oe(() => Qo(n.value, C.value)), U = oe(() => ni(n.value, j.value)), X = oe(() => j.value.start), ue = oe(() => jt(j.value.start, 7).map((k) => ri(k))), Z = oe(
      () => jt(j.value.start, 7).map((k) => ({ date: k, key: Nt(k), label: oi(k) }))
    ), I = oe(() => {
      const k = jt(j.value.start, 42), p = j.value.start, $ = p.getDate(), d = (p.getMonth() + ($ !== 1 ? 1 : 0)) % 12, S = k.map((A) => ({
        date: A,
        key: Nt(A),
        label: ai(A),
        secondary: A.getMonth() !== d
      })), h = [];
      for (let A = 0; A < 6; A++) {
        const M = S.slice(A * 7, A * 7 + 7);
        h.push({ days: M, week: Ko(M[3].date) });
      }
      return h;
    }), H = oe(() => o.value.filter((k) => ci(k, j.value))), G = oe(() => {
      if (!D.value) return ["dummy"];
      const k = [];
      for (const p of H.value) {
        const $ = p[D.value];
        $ !== void 0 && !k.includes($) && k.push($);
      }
      return R.value === "desc" ? k.sort().reverse() : k.sort();
    });
    function ce(k, p) {
      return k instanceof Date ? H.value.filter(
        ($) => (!D.value || ($[D.value] || "") === (p || "")) && ui($, k, g.value, j.value)
      ).sort(pi) : [];
    }
    function ie() {
      try {
        const k = document.createElement("div");
        k.style.visibility = "hidden", k.style.width = "100px", k.style.msOverflowStyle = "scrollbar", document.body.appendChild(k);
        const p = k.offsetWidth;
        k.style.overflow = "scroll";
        const $ = document.createElement("div");
        $.style.width = "100%", k.appendChild($);
        const d = $.offsetWidth;
        return k.parentNode.removeChild(k), p - d;
      } catch {
        return 0;
      }
    }
    function Oe(k) {
      if (t.height)
        return Math.max(150, t.height - k);
      const p = typeof window < "u" && window.preferences || {}, $ = typeof window < "u" ? window.jQuery : void 0;
      if (p.details && p.details !== "bottom" && $) {
        const d = $("#content-main");
        return Math.max(150, $(window).height() - d.offset().top - k - 40);
      } else if (p && p.height)
        return p.height - k;
      return 220 - k;
    }
    function pe() {
      const k = t.store && t.store.base || "/spa", p = t.store && t.store.prefix || "";
      return t.reportPath === k || t.reportPath.startsWith(k + "/") ? p + t.reportPath.slice(k.length) : p + t.reportPath;
    }
    function x(k) {
      const p = { ...k };
      return p.type = p.operationplan__type || p.type || (typeof window < "u" ? window.default_operationplan_type : void 0), Object.prototype.hasOwnProperty.call(p, "enddate") && (p.enddate = new Date(p.enddate)), Object.prototype.hasOwnProperty.call(p, "operationplan__enddate") && (p.operationplan__enddate = new Date(p.operationplan__enddate), p.enddate = p.operationplan__enddate), Object.prototype.hasOwnProperty.call(p, "startdate") && (p.startdate = new Date(p.startdate)), Object.prototype.hasOwnProperty.call(p, "operationplan__startdate") && (p.operationplan__startdate = new Date(p.operationplan__startdate), p.startdate = p.operationplan__startdate), Object.prototype.hasOwnProperty.call(p, "quantity") && (p.quantity = parseFloat(p.quantity)), Object.prototype.hasOwnProperty.call(p, "operationplan__quantity") && (p.operationplan__quantity = parseFloat(p.operationplan__quantity)), Object.prototype.hasOwnProperty.call(p, "quantity_completed") && (p.quantity_completed = parseFloat(p.quantity_completed)), Object.prototype.hasOwnProperty.call(p, "operationplan__quantity_completed") && (p.operationplan__quantity_completed = parseFloat(p.operationplan__quantity_completed)), Object.prototype.hasOwnProperty.call(p, "operationplan__status") && (p.status = p.operationplan__status), Object.prototype.hasOwnProperty.call(p, "operationplan__origin") && (p.origin = p.operationplan__origin), [p.color, p.inventory_status] = si(p), p.id === void 0 && p.operationplan__reference !== void 0 && (p.id = p.operationplan__reference), p.reference === void 0 && p.operationplan__reference !== void 0 && (p.reference = p.operationplan__reference), p;
    }
    async function v() {
      r.value = !0, a.value = null;
      try {
        const k = t.search || "", p = new URLSearchParams(k.startsWith("?") ? k.slice(1) : k);
        p.set("format", "calendar"), p.set("calendarstart", Pn(j.value.start)), p.set("calendarend", Pn(j.value.end));
        const $ = typeof window < "u" && window.preferences || {};
        if (!p.has("sidx") && $.sidx && p.set("sidx", $.sidx), !p.has("sord") && $.sord && p.set("sord", $.sord), !p.has("filters")) {
          const P = typeof window < "u" && (window.thefilter || window.initialfilter) || null;
          P && p.set("filters", typeof P == "string" ? P : JSON.stringify(P));
        }
        const d = `${pe()}?${p.toString()}`.replace(/^\//, ""), S = await zo.getCalendarData(d), h = S && S.responseData ? S.responseData : S, A = h && h.value !== void 0 ? h.value : h, M = A && A.rows || [];
        i.value = A && A.records || M.length, o.value = M.map(x).filter((P) => P.reference || P.id), s.value && !o.value.some((P) => P === s.value) && (s.value = null);
      } catch (k) {
        a.value = k;
      } finally {
        r.value = !1;
      }
    }
    function B(k) {
      C.value = Vo(n.value, C.value, k), v();
    }
    function Q(k) {
      D.value = k, Lt({ grouping: k }), v();
    }
    function we(k) {
      R.value = k, Lt({ groupingdir: k });
    }
    function ee(k) {
      g.value = k, Lt({ calendarmode: k });
    }
    function se() {
      if (typeof document > "u") return;
      const k = document.getElementById("save"), p = document.getElementById("undo");
      k && (k.classList.remove("btn-primary", "btn-danger"), k.classList.add("btn-danger"), k.disabled = !1), p && (p.classList.remove("btn-primary", "btn-danger"), p.classList.add("btn-danger"), p.disabled = !1);
    }
    function Y(k, p, $, d) {
      Object.prototype.hasOwnProperty.call(k, p + "Original") || (k[p + "Original"] = $), k.dirty = !0, k.__dirty || (k.__dirty = {}), k.__dirty[p] = !0, d !== void 0 && (k[p] = d);
      const S = k.id || k.reference;
      Or(S, p, d, {
        hasOperationplanReference: Object.prototype.hasOwnProperty.call(k, "operationplan__reference")
      }), se();
    }
    function re(k) {
      if (s.value) {
        if (s.value.reference && s.value.reference === k.reference && k.selected || s.value.operationplan__reference && s.value.operationplan__reference === k.reference && k.selected)
          return;
        delete s.value.selected;
      }
      k.selected = !0, s.value = k;
      const p = k.reference || k.id, $ = typeof document < "u" ? document.getElementById("app") : null;
      $ && $.dispatchEvent(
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
        const S = document.getElementById(d);
        S && (S.disabled = !1);
      }
    }
    function ye(k, p, $) {
      if (!t.editable || t.calendarMode === "day") {
        k.preventDefault();
        return;
      }
      k.dataTransfer.effectAllowed = "move", k.dataTransfer.setData("dragstart", $), k.dataTransfer.setData("dragreference", String(p.id || p.reference));
      const d = k.target && k.target.closest ? k.target.closest("[data-row]") : null;
      k.dataTransfer.setData("dragrow", d ? d.getAttribute("data-row") : ""), k.stopPropagation();
    }
    function _e(k, p) {
      if (!t.editable || t.calendarMode === "day") return;
      const $ = new Date(k.dataTransfer.getData("dragstart")), d = new Date(p), S = k.dataTransfer.getData("dragreference"), h = k.dataTransfer.getData("dragrow"), A = k.target && k.target.closest ? k.target.closest("[data-row]") : null;
      let M = A ? A.getAttribute("data-row") : h;
      if (D.value === "resource" && h === M && $.getTime() === d.getTime()) {
        k.preventDefault();
        return;
      } else if (D.value !== "resource" && $.getTime() === d.getTime()) {
        k.preventDefault(), M = h;
        return;
      }
      for (const P of o.value) {
        if ((P.id || P.reference) != S) continue;
        const T = (de) => Object.prototype.hasOwnProperty.call(P, de), V = Se(P, $), te = W(P, $);
        if (V)
          T("operationplan__startdate") ? (Y(P, "operationplan__startdate", P.operationplan__startdate, d), P.operationplan__startdate = d, P.startdate = d, P.operationplan__enddate < d && (P.operationplan__enddate = d)) : T("startdate") && (Y(P, "startdate", P.startdate, d), P.startdate = d, P.enddate < d && (P.enddate = d));
        else if (te)
          T("operationplan__enddate") ? (Y(P, "operationplan__enddate", P.operationplan__enddate, d), P.operationplan__enddate = d, P.enddate = d, P.operationplan__startdate > d && (P.operationplan__startdate = d)) : T("enddate") && (Y(P, "enddate", P.enddate, d), P.enddate = d, P.startdate > d && (P.startdate = d));
        else {
          const de = (d - $) / 864e5;
          if (T("operationplan__startdate")) {
            const le = new Date(P.operationplan__startdate);
            le.setDate(P.operationplan__startdate.getDate() + de), Y(P, "operationplan__startdate", P.operationplan__startdate, le), P.operationplan__startdate = le, P.startdate = le, P.operationplan__enddate < le && (P.operationplan__enddate = d);
          } else if (T("startdate")) {
            const le = new Date(P.startdate);
            le.setDate(P.startdate.getDate() + de), Y(P, "startdate", P.startdate, le), P.startdate = le, P.enddate < le && (P.enddate = le);
          }
        }
        h !== M && P.resource == h && (Y(P, "resource", P.resource, M), P.resource = M);
        break;
      }
      k.preventDefault();
    }
    function Se(k, p) {
      const $ = k.startdate || k.operationplan__startdate;
      if (!$) return !1;
      const d = new Date($);
      return d.getFullYear() === p.getFullYear() && d.getMonth() === p.getMonth() && d.getDate() === p.getDate();
    }
    function W(k, p) {
      let $ = k.enddate || k.operationplan__enddate;
      if (!$) return !1;
      $ = new Date($);
      const d = k.startdate || k.operationplan__startdate;
      return d && $ > new Date(d) && ($ = new Date($ - 1)), $.getFullYear() === p.getFullYear() && $.getMonth() === p.getMonth() && $.getDate() === p.getDate();
    }
    function he() {
      v();
    }
    return Ut(
      () => t.calendarMode,
      () => {
        C.value = b(), v();
      }
    ), Ut(
      () => t.search,
      () => v()
    ), Vt(() => {
      m.value = typeof window < "u" && window.groupingcfg || {}, c.value = ie(), window.addEventListener("spa-board-reload", he), v();
    }), Gt(() => {
      window.removeEventListener("spa-board-reload", he);
    }), (k, p) => (w(), y("div", null, [
      r.value ? (w(), y("div", ps, [...p[13] || (p[13] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : a.value ? (w(), y("div", fs, [
        J(L(E(q)("Failed to load calendar data.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: ge(v, ["prevent"])
        }, L(E(q)("Retry")), 1)
      ])) : (w(), y("div", ms, [
        l("div", hs, [
          l("div", ws, [
            _.value ? (w(), y("span", gs, [
              l("button", ys, [
                J(L(D.value ? E(q)("Group by") + " " + m.value[D.value] : E(q)("No grouping")) + "  ", 1),
                p[14] || (p[14] = l("i", { class: "caret" }, null, -1))
              ]),
              l("ul", bs, [
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[0] || (p[0] = ($) => Q(null))
                  }, L(E(q)("No grouping")), 1)
                ]),
                (w(!0), y(me, null, De(m.value, ($, d) => (w(), y("li", { key: d }, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: (S) => Q(d)
                  }, L(E(q)("Group by")) + " " + L($), 9, vs)
                ]))), 128))
              ])
            ])) : z("", !0)
          ]),
          l("div", ks, [
            l("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: p[1] || (p[1] = ($) => B(-1))
            }, [...p[15] || (p[15] = [
              l("i", { class: "fa fa-chevron-left" }, null, -1)
            ])])
          ]),
          l("div", _s, [
            J(L(U.value) + " ", 1),
            l("span", Es, [
              J(L(i.value) + " ", 1),
              i.value > o.value.length ? (w(), y("span", Ss, L(o.value.length) + " " + L(E(q)("shown")), 1)) : z("", !0)
            ])
          ]),
          l("div", Ds, [
            l("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: p[2] || (p[2] = ($) => B(1))
            }, [...p[16] || (p[16] = [
              l("i", { class: "fa fa-chevron-right" }, null, -1)
            ])])
          ]),
          l("div", Os, [
            l("div", xs, [
              l("button", Rs, [
                J(L(F.value[g.value]) + "  ", 1),
                p[17] || (p[17] = l("i", { class: "caret" }, null, -1))
              ]),
              l("ul", Cs, [
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[3] || (p[3] = ($) => ee("start"))
                  }, L(F.value.start), 1)
                ]),
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[4] || (p[4] = ($) => ee("end"))
                  }, L(F.value.end), 1)
                ]),
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[5] || (p[5] = ($) => ee("start_end"))
                  }, L(F.value.start_end), 1)
                ]),
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[6] || (p[6] = ($) => ee("duration"))
                  }, L(F.value.duration), 1)
                ])
              ])
            ])
          ])
        ]),
        e.calendarMode === "month" ? (w(), y("div", Ps, [
          l("div", null, [
            l("table", Ts, [
              l("thead", null, [
                l("tr", null, [
                  D.value && R.value !== "desc" ? (w(), y("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: p[7] || (p[7] = ($) => we("desc"))
                  }, [
                    J(L(m.value[D.value]) + " ", 1),
                    p[18] || (p[18] = l("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : z("", !0),
                  D.value && R.value === "desc" ? (w(), y("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: p[8] || (p[8] = ($) => we("asc"))
                  }, [
                    J(L(m.value[D.value]) + " ", 1),
                    p[19] || (p[19] = l("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : z("", !0),
                  fe(l("th", $s, "#", 512), [
                    [rn, f.value]
                  ]),
                  (w(!0), y(me, null, De(ue.value, ($, d) => (w(), y("th", {
                    key: d,
                    class: "text-center"
                  }, [
                    l("small", null, L($), 1)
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
            style: Me({ height: Oe(45) + "px" })
          }, [
            l("table", As, [
              (w(!0), y(me, null, De(G.value, ($) => (w(), y("tbody", { key: $ }, [
                (w(!0), y(me, null, De(I.value, (d, S) => (w(), y("tr", {
                  key: S,
                  "data-row": $
                }, [
                  D.value && S === 0 ? (w(), y("td", {
                    key: 0,
                    rowspan: I.value.length
                  }, L($), 9, Ns)) : z("", !0),
                  fe(l("td", js, [
                    l("small", null, L(d.week), 1)
                  ], 512), [
                    [rn, f.value]
                  ]),
                  (w(!0), y(me, null, De(d.days, (h) => (w(), y("td", {
                    key: h.key,
                    class: ve(["text-center datecell", { "calendar-outside": h.secondary }]),
                    "data-date": h.key,
                    onDragover: p[9] || (p[9] = ge(() => {
                    }, ["prevent"])),
                    onDrop: (A) => _e(A, h.key)
                  }, [
                    l("div", null, [
                      l("p", null, [
                        l("strong", null, L(h.label), 1)
                      ]),
                      (w(!0), y(me, null, De(ce(h.date, $), (A) => (w(), y("div", {
                        key: A.id || A.reference,
                        class: "card-month",
                        onClick: (M) => re(A),
                        onDragstart: (M) => ye(M, A, h.key)
                      }, [
                        Re(Ft, {
                          opplan: A,
                          mode: n.value,
                          calendarmode: g.value,
                          editable: e.editable,
                          dt: h,
                          "change-card": Y
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 40, Ms))), 128))
                    ])
                  ], 42, Fs))), 128))
                ], 8, Ls))), 128))
              ]))), 128))
            ])
          ], 4)
        ])) : e.calendarMode === "week" ? (w(), y("div", Bs, [
          l("div", null, [
            l("table", Us, [
              l("thead", null, [
                l("tr", null, [
                  D.value && R.value !== "desc" ? (w(), y("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: p[10] || (p[10] = ($) => we("desc"))
                  }, [
                    J(L(m.value[D.value]) + " ", 1),
                    p[20] || (p[20] = l("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : z("", !0),
                  D.value && R.value === "desc" ? (w(), y("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: p[11] || (p[11] = ($) => we("asc"))
                  }, [
                    J(L(m.value[D.value]) + " ", 1),
                    p[21] || (p[21] = l("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : z("", !0),
                  (w(!0), y(me, null, De(Z.value, ($) => (w(), y("th", {
                    key: $.key,
                    class: "text-center weekview-header-label"
                  }, L($.label), 1))), 128)),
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
            style: Me({ height: Oe(60) + "px" })
          }, [
            l("table", qs, [
              l("tbody", null, [
                (w(!0), y(me, null, De(G.value, ($) => (w(), y("tr", {
                  key: $,
                  "data-row": $
                }, [
                  D.value ? (w(), y("td", zs, L($), 1)) : z("", !0),
                  (w(!0), y(me, null, De(Z.value, (d) => (w(), y("td", {
                    key: d.key,
                    class: "datecell",
                    "data-date": d.key,
                    onDragover: p[12] || (p[12] = ge(() => {
                    }, ["prevent"])),
                    onDrop: (S) => _e(S, d.key)
                  }, [
                    (w(!0), y(me, null, De(ce(d.date, $), (S) => (w(), y("div", {
                      key: S.id || S.reference,
                      class: "card-month",
                      onClick: (h) => re(S),
                      onDragstart: (h) => ye(h, S, d.key)
                    }, [
                      Re(Ft, {
                        opplan: S,
                        mode: n.value,
                        calendarmode: g.value,
                        editable: e.editable,
                        dt: d,
                        "change-card": Y
                      }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                    ], 40, Ws))), 128))
                  ], 40, Hs))), 128))
                ], 8, Is))), 128))
              ])
            ])
          ], 4)
        ])) : (w(), y("div", Vs, [
          l("div", {
            id: "scrolldayview",
            class: "scrollable",
            style: Me({ height: Oe(25) + "px" })
          }, [
            l("table", Gs, [
              l("tbody", null, [
                (w(!0), y(me, null, De(G.value, ($) => (w(), y("tr", {
                  key: $,
                  "data-row": $
                }, [
                  D.value ? (w(), y("td", Js, L($), 1)) : z("", !0),
                  l("td", {
                    class: "datecell",
                    "data-date": E(Nt)(X.value)
                  }, [
                    l("div", null, [
                      (w(!0), y(me, null, De(ce(X.value, $), (d) => (w(), y("div", {
                        key: d.id || d.reference,
                        class: "card-month",
                        onClick: (S) => re(d)
                      }, [
                        Re(Ft, {
                          opplan: d,
                          mode: n.value,
                          calendarmode: g.value,
                          editable: e.editable,
                          dt: { date: X.value },
                          "change-card": Y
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
  class: "btn-group me-1",
  role: "group"
}, El = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "gridmode",
  name: "mode"
}, Sl = {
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
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomin",
  "data-bs-placement": "top"
}, jl = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomout",
  "data-bs-placement": "top"
}, Fl = { class: "row text-center" }, Ml = {
  id: "content-main",
  class: "col-md-12",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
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
    const t = e, n = gr(), r = $n(), a = K(0), o = oe(() => t.meta.report || {}), i = oe(() => t.meta.permissions || {}), s = oe(() => t.meta.actions || []), c = oe(() => ae(t.meta.post_title || t.meta.title || "")), f = oe(() => t.meta.help_url), m = oe(() => !!(o.value.editable && i.value.haschangeperm)), _ = oe(() => n.path), O = Tr({
      meta: t.meta,
      origin: { path: t.origin, prefix: "", search: t.search },
      store: r,
      t: q
    }), D = O.contentHeight, R = O.mode, g = O.widgetStatus, F = oe(() => String(R.value).startsWith("calendar")), b = oe(() => R.value === "calendarweek" ? "week" : R.value === "calendarday" ? "day" : "month");
    Ut(
      () => Object.keys(Ye.dirty).length,
      (x) => {
        const v = document.getElementById("save"), B = document.getElementById("undo");
        v && (x > 0 ? (v.classList.remove("btn-primary"), v.classList.add("btn-danger"), v.disabled = !1, B && (B.classList.remove("btn-primary"), B.classList.add("btn-danger"), B.disabled = !1)) : (v.classList.add("btn-primary"), v.classList.remove("btn-danger"), v.disabled = !0, B && (B.classList.add("btn-primary"), B.classList.remove("btn-danger"), B.disabled = !0)));
      }
    );
    function C() {
      a.value += 1;
    }
    function j(x) {
      window.grid.showFieldList(x.target);
    }
    function U(x) {
      window.grid.keyDownSearch(x);
    }
    function X() {
      window.grid.showFilter();
    }
    function ue() {
      window.grid.resetFilter();
    }
    function Z() {
      window.grid.showBucket();
    }
    function I() {
      window.grid.showExport(!0, t.meta.scenario_permissions);
    }
    function H() {
      window.grid.showCustomize(!1);
    }
    function G() {
      O.init().catch(() => {
      });
    }
    function ce() {
      window.import_show("", void 0, !0);
    }
    function ie() {
      const x = t.meta.model;
      x && (window.location.href = `${r.prefix}/data/${x.app_label}/${x.model_name}/add/`);
    }
    function Oe() {
      const x = document.getElementById("app");
      x ? x.dispatchEvent(new CustomEvent("triggerCopy")) : window.grid.showCopy();
    }
    function pe() {
      const x = t.meta.model, v = x ? `${r.prefix}/data/${x.app_label}/${x.model_name}/` : "", B = document.getElementById("app");
      B ? B.dispatchEvent(new CustomEvent("triggerDelete", { detail: { url: v } })) : window.grid.showDelete(v);
    }
    return Vt(async () => {
      await fr(), await O.init(), window.addEventListener("spa-board-reload", C);
    }), Gt(() => {
      window.removeEventListener("spa-board-reload", C), O.destroy();
    }), (x, v) => {
      const B = mr("tooltip");
      return w(), y("div", null, [
        l("div", Zs, [
          l("div", el, [
            l("h1", tl, [
              J(L(c.value), 1),
              l("small", null, [
                v[3] || (v[3] = J("  ", -1)),
                o.value.filterable ? (w(), y("span", nl, [
                  v[1] || (v[1] = l("span", { id: "curfilter" }, null, -1)),
                  v[2] || (v[2] = J("   ", -1)),
                  l("div", rl, [
                    l("input", {
                      id: "addsearch",
                      class: "form-control ps-2 pe-2",
                      placeholder: E(q)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: j,
                      onKeydown: U
                    }, null, 40, al),
                    fe((w(), y("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: X
                    }, [...v[0] || (v[0] = [
                      l("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [B, E(q)("Filter editor")]
                    ])
                  ]),
                  fe((w(), y("div", ol, [
                    l("div", null, [
                      l("i", {
                        id: "resetfilter",
                        onClick: ue,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [B, E(ae)(E(q)("clear filters"))]
                  ])
                ])) : z("", !0),
                v[4] || (v[4] = J("   ", -1)),
                v[5] || (v[5] = l("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          l("div", il, [
            f.value ? (w(), y("h1", sl, [
              fe((w(), y("a", {
                class: "ms-1",
                href: "/static/doc/" + f.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...v[6] || (v[6] = [
                l("span", { class: "fa fa-question" }, null, -1)
              ])], 8, ll)), [
                [B, E(ae)(E(q)("help"))]
              ])
            ])) : z("", !0)
          ])
        ]),
        l("div", dl, [
          l("div", ul, [
            !e.meta.is_popup && o.value.editable && i.value.haschangeperm ? (w(), y(me, { key: 0 }, [
              fe((w(), y("span", cl, [
                l("button", pl, [
                  v[7] || (v[7] = l("i", { class: "fa fa-spinner fa-spin d-none" }, null, -1)),
                  J(" " + L(E(ae)(E(q)("Save"))), 1)
                ])
              ])), [
                [B, E(ae)(E(q)("save changes"))]
              ]),
              fe((w(), y("span", fl, [
                l("button", ml, L(E(ae)(E(q)("Undo"))), 1)
              ])), [
                [B, E(ae)(E(q)("undo changes"))]
              ]),
              s.value.length ? (w(), y(me, { key: 0 }, [
                s.value.length === 1 ? (w(), y(me, { key: 0 }, [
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
                  }, L(E(ae)(s.value[0].label)), 9, wl)
                ], 64)) : (w(), y(me, { key: 1 }, [
                  v[8] || (v[8] = l("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  l("div", gl, [
                    l("button", yl, [
                      l("span", null, L(E(ae)(E(q)("select action"))), 1)
                    ]),
                    l("ul", bl, [
                      (w(!0), y(me, null, De(s.value, (Q) => (w(), y("li", {
                        key: Q.name
                      }, [
                        l("a", {
                          class: "dropdown-item",
                          name: Q.name
                        }, L(E(ae)(Q.label)), 9, vl)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : z("", !0)
            ], 64)) : z("", !0)
          ]),
          l("div", kl, [
            l("div", _l, [
              fe((w(), y("button", El, [...v[9] || (v[9] = [
                l("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [B, E(ae)(E(q)("display table"))]
              ]),
              fe((w(), y("button", Sl, [...v[10] || (v[10] = [
                l("span", {
                  class: "fa fa-columns fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [B, E(ae)(E(q)("display kanban cards"))]
              ]),
              fe((w(), y("div", Dl, [
                v[11] || (v[11] = l("button", {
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
                    l("a", Rl, L(E(ae)(E(q)("month"))), 1)
                  ]),
                  l("li", Cl, [
                    l("a", Pl, L(E(ae)(E(q)("week"))), 1)
                  ]),
                  l("li", Tl, [
                    l("a", $l, L(E(ae)(E(q)("day"))), 1)
                  ])
                ])
              ])), [
                [B, E(ae)(E(q)("display calendar"))]
              ])
            ]),
            i.value.hasaddperm ? fe((w(), y("button", {
              key: 0,
              class: "btn btn-sm btn-primary me-1",
              onClick: ie,
              "data-bs-placement": "top"
            }, [...v[12] || (v[12] = [
              l("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [B, E(q)("Create new object")]
            ]) : z("", !0),
            fe((w(), y("span", Al, [
              i.value.hasaddperm && !e.meta.is_popup && o.value.canDuplicate ? (w(), y("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "copy_selected",
                onClick: Oe,
                "data-bs-placement": "top"
              }, [...v[13] || (v[13] = [
                l("span", { class: "fa fa-copy" }, null, -1)
              ])])) : z("", !0)
            ])), [
              [B, E(ae)(E(q)("Copy selected objects"))]
            ]),
            fe((w(), y("span", Ll, [
              i.value.hasdeleteperm && !e.meta.is_popup ? (w(), y("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "delete_selected",
                onClick: pe,
                "data-bs-placement": "top"
              }, [...v[14] || (v[14] = [
                l("span", { class: "fa fa-minus" }, null, -1)
              ])])) : z("", !0)
            ])), [
              [B, E(ae)(E(q)("Delete selected objects"))]
            ]),
            o.value.hasTimeBuckets ? fe((w(), y("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: Z,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...v[15] || (v[15] = [
              l("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [B, E(ae)(E(q)("set time horizon"))]
            ]) : z("", !0),
            fe((w(), y("button", Nl, [...v[16] || (v[16] = [
              l("span", { class: "fa fa-search-plus" }, null, -1)
            ])])), [
              [B, E(ae)(E(q)("Zoom in"))]
            ]),
            fe((w(), y("button", jl, [...v[17] || (v[17] = [
              l("span", { class: "fa fa-search-minus" }, null, -1)
            ])])), [
              [B, E(ae)(E(q)("Zoom out"))]
            ]),
            i.value.hasaddperm ? fe((w(), y("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: ce
            }, [...v[18] || (v[18] = [
              l("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [B, E(ae)(E(q)("Import CSV or Excel file"))]
            ]) : z("", !0),
            fe((w(), y("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: I,
              "data-bs-placement": "top"
            }, [...v[19] || (v[19] = [
              l("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [B, E(ae)(E(q)("export as CSV or Excel file"))]
            ]),
            fe((w(), y("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: H,
              "data-bs-placement": "top"
            }, [...v[20] || (v[20] = [
              l("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [B, E(ae)(E(q)("customize"))]
            ])
          ])
        ]),
        l("div", null, [
          l("div", Fl, [
            l("div", Ml, [
              l("div", {
                id: "tablemode",
                class: ve({ "d-none": E(R) !== "table" })
              }, [...v[21] || (v[21] = [
                l("table", {
                  id: "grid",
                  class: "table table-striped",
                  style: { "background-color": "white" }
                }, null, -1),
                l("div", { id: "gridpager" }, null, -1)
              ])], 2),
              l("div", {
                id: "calendar",
                class: ve(["col-md-12", { "d-none": !F.value }])
              }, [
                F.value ? (w(), Ne(Xs, {
                  key: "cal-" + a.value,
                  height: E(D),
                  "report-path": _.value,
                  search: e.search,
                  "calendar-mode": b.value,
                  "anchor-date": e.meta.current_date,
                  "default-calendarmode": o.value.calendarmode,
                  "horizon-start": e.meta.report_startdate,
                  "horizon-end": e.meta.report_enddate,
                  editable: m.value,
                  store: E(r)
                }, null, 8, ["height", "report-path", "search", "calendar-mode", "anchor-date", "default-calendarmode", "horizon-start", "horizon-end", "editable", "store"])) : z("", !0)
              ], 2),
              l("div", {
                id: "kanban",
                class: ve(["row", { "d-none": E(R) !== "kanban" }])
              }, null, 2)
            ])
          ]),
          v[22] || (v[22] = hr('<div class="row" style="text-align:center;"><div class="col"><span id="resize-handle" class="fa fa-bars handle" style="display:inline-block;touch-action:none;cursor:ns-resize;"></span></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
        ]),
        l("div", Bl, [
          E(g) === "loading" ? (w(), y("div", Ul, [...v[23] || (v[23] = [
            l("div", {
              class: "spinner-border",
              role: "status",
              "aria-hidden": "true"
            }, null, -1)
          ])])) : E(g) === "error" ? (w(), y("div", ql, [
            v[24] || (v[24] = J(" Detail panel failed to load ", -1)),
            l("button", {
              class: "btn btn-sm btn-outline-secondary ms-2",
              type: "button",
              onClick: G
            }, "Retry")
          ])) : z("", !0),
          v[25] || (v[25] = l("div", { id: "app" }, null, -1))
        ]),
        v[26] || (v[26] = l("div", {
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
    const { meta: t, loading: n, error: r, isNotFound: a, reload: o, origin: i, search: s } = Yt(["operationplan"]);
    return (c, f) => (w(), y("div", null, [
      E(n) ? (w(), y("div", zl, [...f[1] || (f[1] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : E(a) ? (w(), Ne(E(Jt), { key: 1 })) : E(r) ? (w(), y("div", Hl, [
        J(L(E(q)("Failed to load this report.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: f[0] || (f[0] = ge((...m) => E(o) && E(o)(...m), ["prevent"]))
        }, L(E(q)("Retry")), 1)
      ])) : E(t) ? (w(), Ne(Il, {
        key: 3,
        meta: E(t),
        origin: E(i),
        search: E(s)
      }, null, 8, ["meta", "origin", "search"])) : z("", !0)
    ]));
  }
};
function Vl({ t: e = (a) => a, onViewChange: t = null, d3: n = null, graph: r = null } = {}) {
  let a = [], o = /* @__PURE__ */ new Date(), i = /* @__PURE__ */ new Date(), s = /* @__PURE__ */ new Date(), c = /* @__PURE__ */ new Date(), f = 0, m = 0, _ = null, O = null, D = null, R = null, g = null, F = null, b = null, C = null, j = null;
  function U(x) {
    var B, Q, we;
    const v = x === "focus" ? C : j;
    if (v) {
      if (v.nodeType === 1) {
        if ((B = v.matches) != null && B.call(v, "#focusgraph,#contextgraph,[data-d3-focus],[data-d3-context]")) return v;
        const ee = x === "focus" ? "#focusgraph,[data-d3-focus]" : "#contextgraph,[data-d3-context]", se = (Q = v.querySelector) == null ? void 0 : Q.call(v, ee);
        return se || v;
      }
      if (typeof v == "object" && ((we = v.el) == null ? void 0 : we.nodeType) === 1) return v.el;
    }
    return typeof document < "u" ? document.getElementById(x === "focus" ? "focusgraph" : "contextgraph") : null;
  }
  const X = () => U("context"), ue = () => U("focus"), Z = (x) => x ? x.clientWidth : 0, I = (x) => x ? x.clientHeight : 0, H = (x) => {
    x && (x.innerHTML = "");
  };
  function G() {
    for (const x of a)
      x[0] = new Date(x[0]), x[1] = new Date(x[1]), _ || (_ = x[0]), O = x[1], x[3] < f && (f = x[3]), x[3] > m && (m = x[3]), x[5] < f && (f = x[5]), x[5] > m && (m = x[5]);
  }
  function ce() {
    t && t(s, c);
  }
  function ie() {
    const x = n;
    if (!x || !x.scale || typeof x.scale.linear != "function") return;
    const v = X(), B = Z(v), Q = I(v);
    H(v);
    const we = x.select(v).append("svg").attr("width", B).attr("height", Q), ee = x.scale.linear().rangeRound([50, B]).domain([_, O]), se = x.scale.linear().rangeRound([0, Q]).domain([m, f]), Y = [];
    let re = null, ye = 0;
    for (const W of a) {
      re === null && (Y.push([ee(s), se(0)]), re = se(W[5]), Y.push([ee(s), re]));
      const he = ee(W[1]);
      Y.push([he, re !== null ? re : se(f)]), re = se(W[3]), Y.push([he, re]), ye = he;
    }
    Y.push([ye, se(0)]), Y.push([ee(o), se(0)]);
    const _e = x.svg.line().x((W) => W[0]).y((W) => W[1]);
    we.append("svg:path").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("stroke-width", 0).attr("d", _e(Y)), D = x.svg.brush().x(ee).extent([s, c]).on("brush", function() {
      if (D.empty())
        s = new Date(o.getTime()), c = new Date(i.getTime());
      else {
        const W = D.extent();
        s = new Date(W[0]), c = new Date(W[1]);
      }
      ce(), Oe();
    });
    const Se = we.append("g").call(D);
    Se.selectAll(".extent").attr("x", ee(s)).attr("width", ee(c) - ee(s)).attr("y", Q / 4).attr("fill", "gray").attr("opacity", 0.4).attr("height", Q / 2), Se.selectAll(".resize").append("rect").attr("width", 4).attr("fill", "gray").attr("transform", "translate(-2," + Q / 4 + ")").attr("rx", 2).attr("ry", 2).attr("height", Q / 2);
  }
  function Oe(x = null) {
    const v = n;
    if (!v || !v.scale || typeof v.scale.linear != "function") return;
    const B = ue(), Q = Z(B), we = I(B), ee = r;
    let se = x;
    if (!se && typeof window < "u" && window.jQuery)
      try {
        se = window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || [];
      } catch {
        se = [];
      }
    se = se || [], H(B);
    const Y = v.select(B).append("svg").attr("width", Q).attr("height", we).append("g").attr("transform", "translate(50,10)");
    Y.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", Q - 50).attr("height", we);
    const re = v.scale.linear().rangeRound([0, Q - 50]).domain([s, c]), ye = v.scale.linear().rangeRound([0, we - 30]).domain([m, f]), _e = [];
    let Se = null, W = 0;
    for (const h of a) {
      const A = re(h[1]);
      Se === null && (_e.push([re(s), ye(0)]), Se = ye(h[5]), _e.push([re(s), Se])), _e.push([A, Se !== null ? Se : ye(f)]), Se = ye(h[3]), _e.push([A, Se]), W = A;
    }
    _e.push([W, ye(0)]), _e.push([re(s), ye(0)]);
    const he = v.svg.line().x((h) => h[0]).y((h) => h[1]);
    Y.append("svg:path").attr("stroke", "#E68BBA00").attr("stroke-width", 0).attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("clip-path", "url(#clip)").attr("d", he(_e)), Y.selectAll("g").data(a).enter().append("rect").filter((h) => h[1] >= s && h[0] <= c).attr("x", (h) => re(h[0])).attr("width", (h) => re(h[1]) - re(h[0])).attr("y", 0).attr("fill", "black").attr("height", we - 20).attr("opacity", (h) => se.includes("" + h[4]) ? 0.2 : 0).attr("clip-path", "url(#clip)").on("mouseenter", function(h) {
      if (typeof window < "u" && window.jQuery)
        try {
          window.jQuery("#grid").jqGrid("resetSelection"), h[4] && window.jQuery("#grid").jqGrid("setSelection", h[4], !1);
        } catch {
        }
      const A = typeof window < "u" && window.gettext || ((te) => te), M = typeof window < "u" ? window.datetimeformat : void 0, P = typeof window < "u" ? window.moment : null, T = (te) => P ? P(te).format(M) : String(te), V = typeof window < "u" && window.interpolate || ((te, de) => de.reduce((le, Te) => le.replace("%s", Te), te));
      h[4] ? ee && ee.showTooltip(
        V(A("Between %s<br>and %s<br>the entry %s<br>sets value %s"), [
          T(h[0]),
          T(h[1]),
          h[4],
          h[5]
        ])
      ) : ee && ee.showTooltip(
        V(A("Between %s<br>and %s<br>the default value %s is set"), [
          T(h[0]),
          T(h[1]),
          h[5]
        ])
      );
    }).on("mouseleave", () => ee && ee.hideTooltip()).on("mousemove", () => ee && ee.moveTooltip());
    const k = v.svg.axis().scale(ye).orient("left").ticks(4).tickFormat(v.format("s"));
    Y.append("g").attr("class", "y axis").call(k);
    const p = [], $ = Math.max((c - s) / 10, 864e5);
    let d = new Date(s.getTime() + 864e5);
    for (; d < c; )
      d = new Date(d.getFullYear(), d.getMonth(), d.getDate()), p.push(d), d = new Date(d.getTime() + $);
    const S = v.svg.axis().scale(re).orient("bottom").tickValues(p).tickFormat((h) => {
      const A = typeof window < "u" ? window.moment : null;
      return A ? A(new Date(h)).format(typeof window < "u" ? window.dateformat : void 0) : new Date(h).toLocaleDateString();
    });
    Y.append("g").attr("class", "x axis").attr("transform", "translate(0," + (we - 30) + ")").call(S), R = v.behavior.zoom().x(re).on("zoom", function() {
      const h = F.getTime() - g.getTime(), A = h / v.event.scale - h, M = 0;
      s = new Date(g.getTime() - A / 2 + M), c = new Date(F.getTime() + A / 2 + M), s < o && (s = new Date(o.getTime())), c > i && (c = new Date(i.getTime())), D.extent([s, c]), ce(), ie(), Oe();
    }).on("zoomstart", function() {
      g = new Date(s.getTime()), F = new Date(c.getTime());
    }), Y.call(R);
  }
  function pe() {
    ie(), Oe();
  }
  return {
    // Vue-idiomatic mount: D3Chart passes the container element (or an object
    // { focus, context }). Classic pages keep calling init() with globals.
    mount(x, v = null, B = null) {
      var we, ee;
      const Q = B || v;
      if (x && (x.nodeType === 1 ? (C = ((we = x.querySelector) == null ? void 0 : we.call(x, "[data-d3-focus],#focusgraph")) || x, j = ((ee = x.querySelector) == null ? void 0 : ee.call(x, "[data-d3-context],#contextgraph")) || x, C === j && x.childElementCount > 1 && (C = x.children[0], j = x.children[1] || x)) : typeof x == "object" && (x.focus && (C = x.focus), x.context && (j = x.context), x.focusEl && (C = x.focusEl), x.contextEl && (j = x.contextEl))), Q && typeof Q == "object" && (Q.focus && (C = Q.focus), Q.context && (j = Q.context), Q.events)) {
        this.setEvents(Q.events);
        return;
      }
      if (v && v.events) {
        this.setEvents(v.events);
        return;
      }
      pe();
    },
    update(x) {
      x && x.events ? this.setEvents(x.events) : pe();
    },
    init(x, v, B) {
      a = x || [], o = v, i = B, s = new Date(o.getTime()), c = new Date((o.getTime() + i.getTime()) / 2), f = 0, m = 0, _ = null, O = null, G(), pe(), ce(), b = () => pe();
      try {
        typeof window < "u" && window.jQuery ? window.jQuery(window).resize(b) : typeof window < "u" && window.addEventListener("resize", b);
      } catch {
      }
    },
    drawFocus: Oe,
    /** Replace the timeline after the data changed, keeping the view range. */
    setEvents(x) {
      a = x || [], f = 0, m = 0, _ = null, O = null, G(), pe();
    },
    destroy(x = null) {
      if (b) {
        try {
          typeof window < "u" && window.jQuery ? window.jQuery(window).off("resize", b) : window.removeEventListener("resize", b);
        } catch {
        }
        b = null;
      }
      try {
        ut(x || C), ut(x || j), x || (ut(typeof document < "u" ? document.getElementById("focusgraph") : null), ut(typeof document < "u" ? document.getElementById("contextgraph") : null));
      } catch {
      }
      C = null, j = null;
    }
  };
}
const Gl = { class: "row" }, Yl = { class: "row" }, Jl = { key: 0 }, Ql = {
  class: "row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly",
  style: { "max-width": "1400px" }
}, Kl = { class: "col-auto d-flex align-items-center" }, Xl = { class: "d-inline-block me-3" }, Zl = ["disabled"], ed = { class: "d-inline-block me-2" }, td = { class: "mt-1 help-block" }, nd = { class: "d-inline-block me-2" }, rd = { class: "mt-1 help-block" }, ad = { class: "d-inline-block me-2" }, od = { class: "mt-1 help-block" }, id = { class: "col-auto d-flex align-items-center" }, sd = ["id", "onUpdate:modelValue"], ld = { class: "mt-1 help-block" }, dd = { class: "col-auto d-flex align-items-center" }, ud = { class: "d-inline-block ms-2 me-2" }, cd = { class: "mt-1 help-block" }, pd = { class: "d-inline-block" }, fd = { class: "mt-1 help-block" }, md = {
  __name: "CalendarDetailView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = $n(), r = K(null), a = K(null), o = K(null), i = oe(() => !!(t.meta.permissions && t.meta.permissions.hasaddperm)), s = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], c = K(s.map(() => !0)), f = K(""), m = K(""), _ = K(""), O = K("00:00:00"), D = K("23:59:59");
    function R(I, H) {
      if (!I) return H;
      const G = new Date(typeof I == "string" ? I.replace(" ", "T") : I);
      return isNaN(G.getTime()) ? H : G;
    }
    function g(I) {
      const H = (G) => ("0" + G).slice(-2);
      return `${I.getFullYear()}-${H(I.getMonth() + 1)}-${H(I.getDate())}T00:00`;
    }
    function F(I, H) {
      f.value = g(I), m.value = g(H);
    }
    function b() {
      return {
        events: (t.meta.extra || {}).events || [],
        horizonStart: R(t.meta.report_startdate, /* @__PURE__ */ new Date()),
        horizonEnd: R(t.meta.report_enddate, /* @__PURE__ */ new Date())
      };
    }
    const { renderer: C, mount: j } = br({
      el: r,
      autoResize: !1,
      enabled: !1,
      factory: ({ d3: I, graph: H }) => Vl({
        t: q,
        onViewChange: F,
        d3: I,
        graph: H
      }),
      mountArgs: () => ({ focus: a.value, context: o.value }),
      prepare: (I) => {
        const H = b();
        I.init(H.events, H.horizonStart, H.horizonEnd);
      }
    });
    function U() {
      j();
    }
    function X() {
      var I;
      (I = C.value) == null || I.drawFocus();
    }
    async function ue() {
      try {
        const I = n.prefix || "", H = I && t.origin.startsWith(I) ? t.origin.slice(I.length) : t.origin, G = await an(`${H}?format=events`, {}, n);
        C.value && G && G.events && C.value.setEvents(G.events);
      } catch (I) {
        console.error("Failed to refresh calendar events", I);
      }
      window.jQuery && window.jQuery("#grid").trigger("reloadGrid");
    }
    async function Z() {
      if (!C.value) return;
      const I = t.meta.extra || {}, H = [
        {
          calendar: I.calendar,
          startdate: f.value,
          enddate: m.value,
          value: _.value,
          priority: I.minpriority,
          monday: c.value[0],
          tuesday: c.value[1],
          wednesday: c.value[2],
          thursday: c.value[3],
          friday: c.value[4],
          saturday: c.value[5],
          sunday: c.value[6],
          starttime: O.value,
          endtime: D.value
        }
      ];
      try {
        await an(
          "/api/input/calendarbucket/",
          { method: "POST", body: JSON.stringify(H), headers: { "Content-Type": "application/json" } },
          n
        ), await ue();
      } catch (G) {
        console.error("Failed to add calendar bucket", G);
      }
    }
    return (I, H) => (w(), Ne(E(An), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "save-callback": ue,
      onGridReady: U,
      onRowSelected: X
    }, {
      "before-table": Tn(() => [
        l("div", {
          ref_key: "chartHostEl",
          ref: r
        }, [
          l("div", Gl, [
            l("div", {
              ref_key: "focusGraphEl",
              ref: a,
              "data-d3-focus": "",
              id: "focusgraph",
              style: { clear: "both", height: "210px", padding: "10px" }
            }, null, 512)
          ]),
          l("div", Yl, [
            l("div", {
              ref_key: "contextGraphEl",
              ref: o,
              "data-d3-context": "",
              id: "contextgraph",
              style: { clear: "both", height: "50px", padding: "10px" }
            }, null, 512)
          ])
        ], 512),
        i.value ? (w(), y("form", Jl, [
          l("div", Ql, [
            l("div", Kl, [
              l("div", Xl, [
                l("button", {
                  type: "button",
                  class: "btn btn-primary d-block",
                  id: "add_button",
                  disabled: !_.value,
                  onClick: Z
                }, L(E(ae)(E(q)("Add"))), 9, Zl)
              ]),
              l("div", ed, [
                fe(l("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_start_date",
                  "onUpdate:modelValue": H[0] || (H[0] = (G) => f.value = G)
                }, null, 512), [
                  [Ze, f.value]
                ]),
                l("div", td, L(E(ae)(E(q)("start date"))), 1)
              ]),
              l("div", nd, [
                fe(l("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_end_date",
                  "onUpdate:modelValue": H[1] || (H[1] = (G) => m.value = G)
                }, null, 512), [
                  [Ze, m.value]
                ]),
                l("div", rd, L(E(ae)(E(q)("end date"))), 1)
              ]),
              l("div", ad, [
                fe(l("input", {
                  type: "number",
                  style: { width: "6em" },
                  class: "form-control d-inline",
                  id: "add_value",
                  "onUpdate:modelValue": H[2] || (H[2] = (G) => _.value = G)
                }, null, 512), [
                  [Ze, _.value]
                ]),
                l("div", od, L(E(ae)(E(q)("value"))), 1)
              ])
            ]),
            l("div", id, [
              (w(), y(me, null, De(s, (G, ce) => l("div", {
                key: G,
                class: "d-inline-block",
                style: { "text-align": "center" }
              }, [
                fe(l("input", {
                  class: "form-check-input",
                  type: "checkbox",
                  id: "add_" + G,
                  "onUpdate:modelValue": (ie) => c.value[ce] = ie
                }, null, 8, sd), [
                  [wr, c.value[ce]]
                ]),
                l("div", ld, " " + L(E(ae)(E(q)(G))) + " ", 1)
              ])), 64))
            ]),
            l("div", dd, [
              l("div", ud, [
                fe(l("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_start_time",
                  "onUpdate:modelValue": H[3] || (H[3] = (G) => O.value = G)
                }, null, 512), [
                  [Ze, O.value]
                ]),
                l("div", cd, L(E(ae)(E(q)("start time"))), 1)
              ]),
              l("div", pd, [
                fe(l("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_end_time",
                  "onUpdate:modelValue": H[4] || (H[4] = (G) => D.value = G)
                }, null, 512), [
                  [Ze, D.value]
                ]),
                l("div", fd, L(E(ae)(E(q)("end time"))), 1)
              ])
            ])
          ])
        ])) : z("", !0)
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
  __name: "CalendarDetailReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: a, reload: o, origin: i, search: s } = Yt(["calendardetail"]);
    return (c, f) => (w(), y("div", null, [
      E(n) ? (w(), y("div", hd, [...f[1] || (f[1] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : E(a) ? (w(), Ne(E(Jt), { key: 1 })) : E(r) ? (w(), y("div", wd, [
        J(L(E(q)("Failed to load this report.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: f[0] || (f[0] = ge((...m) => E(o) && E(o)(...m), ["prevent"]))
        }, L(E(q)("Retry")), 1)
      ])) : E(t) ? (w(), Ne(md, {
        key: 3,
        meta: E(t),
        origin: E(i),
        search: E(s)
      }, null, 8, ["meta", "origin", "search"])) : z("", !0)
    ]));
  }
}, yd = { style: { "text-align": "center" } }, Mt = 150, bd = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = K(null);
    function n() {
      return typeof window > "u" ? 345 : Math.max(Mt, Math.min(345, window.innerHeight - 340));
    }
    function r() {
      return typeof window > "u" ? 1 / 0 : Math.max(Mt, window.innerHeight - 150);
    }
    const a = K(n());
    let o = !1, i = 0, s = 0;
    function c(O) {
      o = !0, i = O.clientY, s = a.value;
      try {
        O.target.setPointerCapture(O.pointerId);
      } catch {
      }
      O.preventDefault();
    }
    function f(O) {
      if (!o) return;
      const D = s + (O.clientY - i);
      a.value = Math.max(Mt, Math.min(r(), D));
    }
    function m() {
      o = !1;
    }
    function _() {
      a.value > r() && (a.value = r());
    }
    return Vt(() => {
      window.addEventListener("pointermove", f), window.addEventListener("pointerup", m), window.addEventListener("resize", _);
    }), Gt(() => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", m), window.removeEventListener("resize", _);
    }), (O, D) => (w(), Ne(E(An), {
      meta: e.meta,
      origin: e.origin,
      search: e.search
    }, {
      "before-table": Tn(() => [
        l("div", {
          ref_key: "graphHost",
          ref: t,
          "data-d3-path": "",
          id: "svggraph",
          style: Me({ clear: "both", height: a.value + "px", overflow: "hidden" })
        }, null, 4),
        l("div", yd, [
          l("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: c
          }, null, 32)
        ]),
        D[0] || (D[0] = l("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, vd = {
  key: 0,
  class: "text-center mt-5"
}, kd = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, _d = {
  __name: "PathReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: a, reload: o, origin: i, search: s } = Yt(["path"]);
    return (c, f) => (w(), y("div", null, [
      E(n) ? (w(), y("div", vd, [...f[1] || (f[1] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : E(a) ? (w(), Ne(E(Jt), { key: 1 })) : E(r) ? (w(), y("div", kd, [
        J(L(E(q)("Failed to load this report.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: f[0] || (f[0] = ge((...m) => E(o) && E(o)(...m), ["prevent"]))
        }, L(E(q)("Retry")), 1)
      ])) : E(t) ? (w(), Ne(bd, {
        key: 3,
        meta: E(t),
        origin: E(i),
        search: E(s)
      }, null, 8, ["meta", "origin", "search"])) : z("", !0)
    ]));
  }
}, be = (e, t, n) => ({
  path: e,
  name: t,
  component: vr,
  meta: { app: "input", reportKey: n }
}), ne = (e, t, n) => ({
  path: e,
  name: t,
  component: Wl,
  meta: { app: "input", reportKey: n }
}), Le = (e, t, n) => ({
  path: e,
  name: t,
  component: _d,
  meta: { app: "input", reportKey: n }
}), Ed = [
  // Master data grids.
  be("/data/input/buffer/", "input-buffer-list", "freppledb.input.views.inventory.BufferList"),
  be("/data/input/calendar/", "input-calendar-list", "freppledb.input.views.manufacturing.CalendarList"),
  be("/data/input/calendarbucket/", "input-calendarbucket-list", "freppledb.input.views.manufacturing.CalendarBucketList"),
  be("/data/input/customer/", "input-customer-list", "freppledb.input.views.sales.CustomerList"),
  be("/data/input/deliveryorder/", "input-deliveryorder-list", "freppledb.input.views.sales.DeliveryOrderList"),
  be("/data/input/demand/", "input-demand-list", "freppledb.input.views.sales.DemandList"),
  be("/data/input/item/", "input-item-list", "freppledb.input.views.sales.ItemList"),
  be("/data/input/itemdistribution/", "input-itemdistribution-list", "freppledb.input.views.inventory.ItemDistributionList"),
  be("/data/input/itemsupplier/", "input-itemsupplier-list", "freppledb.input.views.purchasing.ItemSupplierList"),
  be("/data/input/location/", "input-location-list", "freppledb.input.views.sales.LocationList"),
  be("/data/input/operation/", "input-operation-list", "freppledb.input.views.manufacturing.OperationList"),
  be("/data/input/operationdependency/", "input-operationdependency-list", "freppledb.input.views.manufacturing.OperationDependencyList"),
  be("/data/input/operationmaterial/", "input-operationmaterial-list", "freppledb.input.views.manufacturing.OperationMaterialList"),
  be("/data/input/operationresource/", "input-operationresource-list", "freppledb.input.views.manufacturing.OperationResourceList"),
  be("/data/input/resourceskill/", "input-resourceskill-list", "freppledb.input.views.capacity.ResourceSkillList"),
  be("/data/input/setupmatrix/", "input-setupmatrix-list", "freppledb.input.views.capacity.SetupMatrixList"),
  be("/data/input/setuprule/", "input-setuprule-list", "freppledb.input.views.capacity.SetupRuleList"),
  be("/data/input/skill/", "input-skill-list", "freppledb.input.views.capacity.SkillList"),
  be("/data/input/supplier/", "input-supplier-list", "freppledb.input.views.purchasing.SupplierList"),
  be("/data/input/deliveryorder/item/:name(.+)/", "input-deliveryorder-item", "freppledb.input.views.sales.DeliveryOrderList"),
  be("/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-deliveryorder-consumed", "freppledb.input.views.sales.DeliveryOrderList"),
  be("/data/input/resource/", "input-resource-list", "freppledb.input.views.capacity.ResourceList"),
  // Work orders.
  ne("/data/input/workorder/", "input-workorder-list", "freppledb.input.views.manufacturing.WorkOrderList"),
  ne("/data/input/workorder/item/:name(.+)/", "input-workorder-item", "freppledb.input.views.manufacturing.WorkOrderList"),
  ne("/data/input/workorder/location/:name(.+)/", "input-workorder-location", "freppledb.input.views.manufacturing.WorkOrderList"),
  ne("/data/input/workorder/operation/:name(.+)/", "input-workorder-operation", "freppledb.input.views.manufacturing.WorkOrderList"),
  ne("/data/input/workorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-workorder-consumed", "freppledb.input.views.manufacturing.WorkOrderList"),
  ne("/data/input/workorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-workorder-produced", "freppledb.input.views.manufacturing.WorkOrderList"),
  ne("/data/input/workorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-workorder-operationplanmaterial", "freppledb.input.views.manufacturing.WorkOrderList"),
  // Purchase orders.
  ne("/data/input/purchaseorder/", "input-purchaseorder-list", "freppledb.input.views.purchasing.PurchaseOrderList"),
  ne("/data/input/purchaseorder/item/:name(.+)/", "input-purchaseorder-item", "freppledb.input.views.purchasing.PurchaseOrderList"),
  ne("/data/input/purchaseorder/location/:name(.+)/", "input-purchaseorder-location", "freppledb.input.views.purchasing.PurchaseOrderList"),
  ne("/data/input/purchaseorder/supplier/:name(.+)/", "input-purchaseorder-supplier", "freppledb.input.views.purchasing.PurchaseOrderList"),
  ne("/data/input/purchaseorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-purchaseorder-produced", "freppledb.input.views.purchasing.PurchaseOrderList"),
  ne("/data/input/purchaseorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-purchaseorder-operationplanmaterial", "freppledb.input.views.purchasing.PurchaseOrderList"),
  // Manufacturing orders.
  ne("/data/input/manufacturingorder/", "input-manufacturingorder-list", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  ne("/data/input/manufacturingorder/item/:name(.+)/", "input-manufacturingorder-item", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  ne("/data/input/manufacturingorder/location/:name(.+)/", "input-manufacturingorder-location", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  ne("/data/input/manufacturingorder/operation/:name(.+)/", "input-manufacturingorder-operation", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  ne("/data/input/manufacturingorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-manufacturingorder-consumed", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  ne("/data/input/manufacturingorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-manufacturingorder-produced", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  ne("/data/input/manufacturingorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-manufacturingorder-operationplanmaterial", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  // Distribution orders.
  ne("/data/input/distributionorder/", "input-distributionorder-list", "freppledb.input.views.inventory.DistributionOrderList"),
  ne("/data/input/distributionorder/item/:name(.+)/", "input-distributionorder-item", "freppledb.input.views.inventory.DistributionOrderList"),
  ne("/data/input/distributionorder/location/:name(.+)/in/", "input-distributionorder-location-in", "freppledb.input.views.inventory.DistributionOrderList"),
  ne("/data/input/distributionorder/location/:name(.+)/out/", "input-distributionorder-location-out", "freppledb.input.views.inventory.DistributionOrderList"),
  ne("/data/input/distributionorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-distributionorder-consumed", "freppledb.input.views.inventory.DistributionOrderList"),
  ne("/data/input/distributionorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-distributionorder-produced", "freppledb.input.views.inventory.DistributionOrderList"),
  ne("/data/input/distributionorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-distributionorder-operationplanmaterial", "freppledb.input.views.inventory.DistributionOrderList"),
  // Operationplan detail screens.
  ne("/data/input/operationplanmaterial/", "input-operationplanmaterial-list", "freppledb.input.views.inventory.InventoryDetail"),
  ne("/data/input/operationplanmaterial/buffer/:name(.+)/", "input-operationplanmaterial-buffer", "freppledb.input.views.inventory.InventoryDetail"),
  ne("/data/input/operationplanmaterial/item/:name(.+)/", "input-operationplanmaterial-item", "freppledb.input.views.inventory.InventoryDetail"),
  ne("/data/input/operationplanresource/", "input-operationplanresource-list", "freppledb.input.views.capacity.ResourceDetail"),
  ne("/data/input/operationplanresource/resource/:name(.+)/", "input-operationplanresource-resource", "freppledb.input.views.capacity.ResourceDetail"),
  // The calendar detail screen.
  {
    path: "/data/input/calendardetail/:name(.+)/",
    name: "input-calendardetail",
    component: gd,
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
], Sd = "/spa/api/input/context/", Yd = { app: "input", routes: Ed, contextPath: Sd };
export {
  Sd as contextPath,
  Yd as default,
  Ed as routes
};
