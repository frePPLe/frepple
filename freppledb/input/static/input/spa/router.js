import { reactive as co, ref as me, toValue as kn, computed as xe, openBlock as v, createElementBlock as x, normalizeClass as Le, Fragment as Ce, toDisplayString as H, createCommentVNode as te, normalizeStyle as ft, createElementVNode as d, createTextVNode as ae, renderList as ze, withModifiers as $e, createVNode as He, unref as C, watch as _n, onMounted as Rn, onBeforeUnmount as Cn, withDirectives as Pe, vShow as Qn, nextTick as po, resolveDirective as fo, withCtx as Ye, createBlock as ot, createStaticVNode as mo, vModelText as Rt, vModelCheckbox as ho, provide as Tn, renderSlot as tt, normalizeProps as nt, guardReactiveProps as rt } from "vue";
import { useRoute as go } from "vue-router";
import { callWidget as Jn, publishPreferences as wo, t as X, useSpaStore as _r, DetailHeader as yo, capfirst as _e, useReportScreen as Pn, NotFound as $n, clearScopedSvgs as qt, useD3Chart as bo, FreppleGrid as xr, apiFetch as Kn, TreeCreatorKey as vo, FormatterCreatorKey as Sr, GridReportView as An } from "@spa";
const ko = "operationplan:mount-request", _o = "operationplan:mounted", xo = "operationplan:unmount-request", So = "operationplan:unmounted", St = co({
  dirty: {}
});
function Ct(e) {
  return String(e).padStart(2, "0");
}
function Eo(e) {
  const t = e instanceof Date ? e : new Date(e);
  return `${t.getFullYear()}-${Ct(t.getMonth() + 1)}-${Ct(t.getDate())} ${Ct(t.getHours())}:${Ct(t.getMinutes())}:${Ct(t.getSeconds())}`;
}
function Oo(e, t, n, r = {}) {
  if (!e || !t) return;
  const o = n instanceof Date ? Eo(n) : n, a = St.dirty[e] || { id: e };
  r.hasOperationplanReference && (a.operationplan__reference = e), a[t] = o, St.dirty[e] = a;
}
function Xn() {
  St.dirty = {};
}
function Do() {
  return Object.values(St.dirty);
}
function Ro() {
  return Object.keys(St.dirty).length > 0;
}
const Co = [
  { src: "/static/common/src/preferencesService.js" },
  { src: "/static/common/src/favoritesService.js" },
  // The widget is an ES module build: as a module it keeps its top-level
  // bindings private (a classic script leaks them as globals).
  { src: "/static/input/main.js", module: !0 },
  { src: "/static/js/frepple-favoritedetails.min.js" }
];
function To(e, t = !1) {
  return new Promise((n, r) => {
    if (document.querySelector(`script[data-spa-op="${e}"]`)) {
      n();
      return;
    }
    const a = document.createElement("script");
    t && (a.type = "module"), a.src = e, a.dataset.spaOp = e, a.onload = () => n(), a.onerror = () => r(new Error(`failed to load ${e}`)), document.head.appendChild(a);
  });
}
function Po({ meta: e, origin: t, store: n, t: r }) {
  let o = "table";
  const a = me("table");
  let i = "duration", s = "asc", l = null, g = null, f = !1;
  const _ = me("idle"), E = me(null), R = me(null);
  let $ = 0;
  const b = e.extra && e.extra.proxied ? `/svc/${n.database}/` : `${location.protocol}//${e.extra && e.extra.port}/`, B = e.extra && e.extra.token || "";
  let k = e.filters || void 0, A = k;
  const U = e.report || {}, W = e.permissions || {}, ie = !!(U.editable && W.haschangeperm);
  function ce() {
    window.reportkey = e.reportkey, wo(e), window.initialfilter = k, window.default_sort = e.default_sort || "", window.currency = "", window.editable = ie, window.service_url = b, window.svc_url = b, window.operationplanChanges = {}, window.isDataSaved = !1, window.mode = o, window.service_token = B, window.groupingcfg = e.extra && e.extra.groupingcfg || null, window.groupBy = e.extra && e.extra.groupBy || null, window.default_operationplan_type = e.extra && e.extra.default_operationplan_type || null, window.language = n.language, window.currentdate = e.extra && e.extra.currentdate, window.actions = {};
    for (const T of e.actions || [])
      try {
        window.actions[T.name] = new Function(T.function);
      } catch {
      }
    let u = null;
    try {
      u = new URLSearchParams(t.search || "").get("mode");
    } catch {
    }
    u && ["table", "kanban", "calendarmonth", "calendarweek", "calendarday"].includes(u) ? o = u : (o = e.preferences && e.preferences.mode || "table", o === "gantt" && (o = "table")), i = e.preferences && e.preferences.calendarmode || U.calendarmode || "duration", l = e.preferences && e.preferences.grouping || null, s = e.preferences && e.preferences.groupingdir || "asc", window.mode = o, a.value = o;
  }
  function oe(u, T) {
    return !u || !u.trim() ? T : new Function("return [" + u + "];")();
  }
  function Q() {
    const u = t.search && t.search.length > 0;
    return t.path + t.prefix + (t.search || "") + (u ? "&format=json" : "?format=json");
  }
  function K(u) {
    for (const T of ["#gridmode", "#kanbanmode", "#calendarmode"])
      window.jQuery(T).removeClass("active");
    window.jQuery(`#${u}`).addClass("active");
  }
  function J(u) {
    window.__spaOpMode = u;
  }
  let pe = [];
  function se(u, T) {
    const y = document.getElementById("app"), M = { detail: T };
    if (_.value === "ready" && y) {
      y.dispatchEvent(new CustomEvent(u, M));
      return;
    }
    pe.push({ name: u, payload: M });
  }
  function re() {
    const u = document.getElementById("app");
    if (u)
      for (; pe.length; ) {
        const T = pe.shift();
        u.dispatchEvent(new CustomEvent(T.name, T.payload));
      }
  }
  function j(u, T) {
    se("attemptModeChange", { mode: u, modeChangeFunction: T });
  }
  function D(u, T) {
    window.preferences.height = Math.floor(window.jQuery("#content-main").height()), o = u, window.mode = u, window.preferences.mode = u, a.value = u, se("setMode", { mode: u }), J(u), K(T), window.grid.saveColumnConfiguration();
  }
  function z() {
    const u = window.jQuery, T = u("#grid").jqGrid && u("#grid").jqGrid("getDataIDs") || [], y = window.upload.selectedReferences || [];
    return y.length === 0 ? window.upload.selectedRows = [] : window.upload.selectedRows = T.filter((M) => {
      const V = u("#grid").getRowData(M);
      return y.includes(V.operationplan__reference);
    }), window.upload.selectedRows;
  }
  window.getVisibleSelectedIds = z;
  function be(u, T, y) {
    const M = window.jQuery;
    M("#" + u).removeClass("edited").addClass("edited");
    const V = T.includes("__") ? T.substring(T.lastIndexOf("__") + 2) : T;
    if (V === "startdate" || V === "enddate" || V === "quantity" || V === "quantity_completed" || V === "remark" || V === "status" && ["proposed", "approved", "confirmed", "completed", "closed"].indexOf(y) > -1) {
      let N = V;
      const L = M("#grid").jqGrid("getGridParam", "colModel") || [];
      let ee = null;
      const fe = "operationplan__" + V;
      for (const ve of L)
        if (ve.name === T) {
          N = T, ee = T;
          break;
        }
      if (!ee)
        for (const ve of L) {
          if (ve.name === fe) {
            ee = fe;
            break;
          }
          ve.name === V && (ee = V);
        }
      ee && (N = ee), M("#grid").jqGrid("setCell", u, N, y, "dirty-cell"), M("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
    }
  }
  window.displayongrid = be;
  function de(u, T) {
    const y = window.jQuery, M = T && T.height ? T.height() : y("#content-main").height();
    y("#grid").setGridWidth(y("#content-main").width()), y("#grid").setGridHeight(M - 60), y(".column-body").removeClass("d-none").css("height", M - 60);
  }
  window.setHeights = de;
  function De() {
    const u = window.jQuery, T = {
      height: Math.floor(u("#content-main").height()),
      width: Math.floor(u("#fields").width() || 0),
      mode: o,
      calendarmode: i,
      columns: window.preferences && window.preferences.columns || void 0,
      grouping: l,
      groupingdir: s,
      detailwidth: Math.floor(u("#detailspanel").width() || 0),
      widgets: window.preferences && window.preferences.widgets !== void 0 ? window.preferences.widgets : void 0
    }, y = document.getElementById("app");
    if (y)
      try {
        const M = new CustomEvent("collect-preferences", { detail: T });
        y.dispatchEvent(M);
        const V = M.detail;
        V && typeof V == "object" && Object.assign(T, V);
      } catch (M) {
        console.warn("Failed to collect preferences from Vue", M);
      }
    return T;
  }
  window.extraPreference = De;
  function ue(u) {
    return A = u, k = u, !!(window.preferences && window.preferences.mode === "kanban" || window.preferences && window.preferences.mode && window.preferences.mode.startsWith("calendar"));
  }
  window.extraSearchUpdate = ue;
  function he() {
    const u = window.jQuery;
    if (o === "kanban" || String(o).startsWith("calendar")) {
      k = A;
      return;
    }
    const T = u("#grid").getChangedCells("dirty");
    for (const y of T) {
      const M = u("#grid").jqGrid("getCell", y.id, "operationplan__reference");
      M && (y.operationplan__reference = M);
    }
    return T;
  }
  window.getDirtyData = he;
  function ne(u, T) {
    const y = window.jQuery;
    y.ajax({
      url: b + "operationplan/",
      data: JSON.stringify(u),
      type: "POST",
      headers: { Authorization: "Bearer " + B },
      contentType: "application/json",
      success: function() {
        se("triggerUndo", { execute: "undo" }), window.upload.undo(), y("#save i").addClass("hidden"), y(".ng-dirty").removeClass("ng-dirty"), typeof T < "u" && T(), window.isDataSaved = !0, o === "table" && y("#grid").jqGrid("setGridParam", { datatype: "json" }).trigger("reloadGrid");
      },
      error: window.ajaxerror
    }), window.operationplanChanges = {};
  }
  window.saveData = ne;
  function ge() {
    const u = window.jQuery, T = U.editable && U.multiselect && !e.is_popup && W.hasaddperm, y = {
      url: Q(),
      datatype: o === "table" ? "json" : "local",
      jsonReader: { repeatitems: !1 },
      colModel: oe(e.colmodel, []),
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
      onPaging: (M) => window.grid.saveColumnConfiguration(M),
      resizeStop: () => window.grid.saveColumnConfiguration(),
      autowidth: !0,
      shrinkToFit: !1,
      height: U.height ? U.height : Math.max(150, u(window).height() - u("#grid").offset().top - (U.heightmargin || 85)),
      onSelectRow: function(M, V) {
        const N = u("#grid").getRowData(M), L = N.operationplan__reference ? N.operationplan__reference : M, fe = (u("#grid").jqGrid("getGridParam", "selarrrow") || []).filter((le) => String(le) !== "cb"), ve = fe.map((le) => {
          const We = u("#grid").getRowData(le);
          return We && We.operationplan__reference ? We.operationplan__reference : le;
        });
        se("singleSelect", {
          execute: "displayInfo",
          reference: L,
          status: V,
          selectedRows: fe,
          selectedReferences: ve
        }), window.upload.selectedRows = fe, window.upload.selectedReferences = ve;
      },
      onSelectAll: function(M, V) {
        se("allSelect", { execute: "displayInfo", status: V, selectedRows: M }), u("#actions1").prop("disabled", !V);
        const N = u("#grid").jqGrid("getGridParam", "selarrrow") || [];
        window.upload.selectedRows = N.filter((L) => L.id !== "cb"), window.upload.selectedReferences = window.upload.selectedRows.map((L) => u("#grid").getRowData(L).operationplan__reference || L);
      },
      afterSaveCell: function(M, V, N) {
        const L = u("#grid").getRowData(M), ee = L.operationplan__reference ? L.operationplan__reference : M;
        se("displayonpanel", { rowid: M, reference: ee, field: V, value: N }), window.isDataSaved = !1;
      },
      multiboxonly: !1,
      loadComplete: function(M) {
        Te();
      }
    };
    return ie && (y.cellEdit = !0, y.cellsubmit = "clientArray", y.editurl = t.path + t.prefix, y.afterEditCell = window.grid.afterEditCell, y.beforeSaveCell = window.upload.select), T && (y.multiselect = !0, y.noCellSelection = !0, y.formatCell = function(M, V, N, L, ee) {
      return window.editrow = L, window.editcol = ee, N;
    }), e.filters && (y.postData = { filters: JSON.stringify(e.filters) }), y;
  }
  function Te(u) {
    const T = window.jQuery, y = z(), M = Object.keys(window.operationplanChanges || {});
    if (M.length > 0) {
      for (const L of M)
        if (y.includes(L))
          for (const ee of Object.keys(window.operationplanChanges[L]))
            try {
              const fe = T("#grid").jqGrid("getGridParam", "selarrrow") || [];
              let ve = L;
              const le = fe.find(
                (We) => String(We) === String(L) || T("#grid").jqGrid("getCell", We, "operationplan__reference") === L
              );
              le && (ve = le), be(ve, ee, window.operationplanChanges[L][ee]);
            } catch {
            }
    }
    T("#curerror").html(""), z().forEach((L) => T("#grid").jqGrid("setSelection", L, !1));
    const V = z()[0];
    V && T("#" + V).length && T("#grid").closest(".ui-jqgrid-bdiv").scrollTop(T("#" + V).position().top);
    const N = z()[0];
    if (z().length === 1) {
      const L = T("#grid").getRowData(N), ee = L.operationplan__reference ? L.operationplan__reference : N;
      se("displayonpanel", L), se("singleSelect", {
        execute: "displayInfo",
        reference: ee,
        selectedRows: [N],
        selectedReferences: [ee]
      });
    } else if (z().length > 1) {
      const L = [];
      for (const ee of z()) L.push(T("#grid").getRowData(ee));
      se("processAggregatedInfo", {
        selectiondata: L,
        colModel: T("#grid").jqGrid("getGridParam", "colModel")
      });
    } else
      se("allSelect", { execute: "displayInfo", status: !1, selectedRows: [] });
  }
  function Ae() {
    const u = window.jQuery;
    u("#grid").jqGrid(ge()), U.frozenColumns > 0 && u("#grid").jqGrid("setFrozenColumns"), ie && u("th").bindFirst("click", window.upload.validateSort), e.filters && window.grid.getFilterGroup(u("#grid"), e.filters, !0, u("#curfilter")), u("#grid").jqGrid("setGridParam", { singleSelectClickMode: "selectonly" });
  }
  function je() {
    return window.kanban_card_template ? (window.kanban_card_template_promise = Promise.resolve(window.kanban_card_template), window.kanban_card_template_promise) : (window.kanban_card_template_promise = fetch(`${n.prefix}/input/kanbancard.html/`, {
      credentials: "same-origin"
    }).then((u) => u.ok ? u.text() : "").then((u) => {
      const T = u.replace(/\{%\s*verbatim\s*%\}/g, "").replace(/\{%\s*endverbatim\s*%\}/g, "");
      return window.kanban_card_template = T, T;
    }).catch(() => ""), window.kanban_card_template_promise);
  }
  async function Z() {
    const u = window.jQuery;
    if (f || !u) return;
    f = !0;
    const T = ++$;
    ce(), await je(), _.value = "loading", E.value = null;
    try {
      await Promise.all(
        Co.map((y) => To(y.src, y.module))
      );
    } catch (y) {
      if (T !== $) return;
      _.value = "error", E.value = y && y.message || String(y), f = !1;
      return;
    }
    if (T === $) {
      try {
        await Jn(ko, _o, { target: document.getElementById("app") });
      } catch (y) {
        if (T !== $) return;
        _.value = "error", E.value = y && y.message || "Detail panel failed to load", f = !1;
        return;
      }
      if (T === $) {
        if (_.value = "ready", E.value = null, re(), Ae(), window.preferences && window.preferences.height) {
          const y = Math.max(150, Math.floor(window.preferences.height));
          u("#content-main").css("height", y + "px"), R.value = y, setTimeout(de, 100);
        } else
          R.value = Math.max(150, u("#content-main").height() || 220);
        S(), K(o === "table" ? "gridmode" : o === "kanban" ? "kanbanmode" : "calendarmode"), J(o);
        try {
          const y = document.getElementById("resize-handle"), M = document.getElementById("content-main");
          if (y && M) {
            let V = !1, N = 0, L = 0;
            const ee = (le) => {
              if (!V) return;
              const We = Math.max(150, L + (le.clientY - N));
              M.style.height = We + "px", R.value = We, de();
            }, fe = () => {
              V && (V = !1, typeof window.preferences < "u" && (window.preferences.height = Math.floor(M.getBoundingClientRect().height)), R.value = Math.floor(M.getBoundingClientRect().height), window.grid && typeof window.grid.saveColumnConfiguration == "function" && window.grid.saveColumnConfiguration(), window.removeEventListener("pointermove", ee), window.removeEventListener("pointerup", fe));
            }, ve = (le) => {
              V = !0, N = le.clientY, L = M.getBoundingClientRect().height;
              try {
                le.target.setPointerCapture(le.pointerId);
              } catch {
              }
              window.addEventListener("pointermove", ee), window.addEventListener("pointerup", fe);
            };
            y.addEventListener("pointerdown", ve), window.__opPlanResizeCleanup = () => {
              y.removeEventListener("pointerdown", ve), window.removeEventListener("pointermove", ee), window.removeEventListener("pointerup", fe);
            };
          }
        } catch (y) {
          console.warn("Failed to bind resizable", y);
        }
        window.addEventListener("resize", m);
      }
    }
  }
  function Ee(u) {
    return String(u).startsWith("calendar");
  }
  function S() {
    const u = window.jQuery;
    u("#gridmode").off("click").on(
      "click",
      () => j("table", () => D("table", "gridmode"))
    ), u("#kanbanmode").off("click").on(
      "click",
      () => j("kanban", () => D("kanban", "kanbanmode"))
    ), u("#calendarmonth").off("click").on(
      "click",
      () => j("calendarmonth", () => D("calendarmonth", "calendarmode"))
    ), u("#calendarweek").off("click").on(
      "click",
      () => j("calendarweek", () => D("calendarweek", "calendarmode"))
    ), u("#calendarday").off("click").on(
      "click",
      () => j("calendarday", () => D("calendarday", "calendarmode"))
    ), u("#save").off("click").on("click", (T) => {
      T.stopImmediatePropagation(), o === "kanban" ? se("triggerSave", { execute: "triggerSave" }) : Ee(o) ? Ro() && (u("#save i").removeClass("d-none").addClass("d-inline"), window.saveData(Do(), () => {
        Xn(), u("#save i").addClass("d-none"), u("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload"));
      })) : window.upload.save();
    }), u("#undo").off("click").on("click", () => {
      if (Ee(o)) {
        Xn(), u("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload")), se("triggerUndo", { execute: "undo" });
        return;
      }
      se("triggerUndo", { execute: "undo" }), window.upload.undo();
    }), u("#actionsul li a, button#actions1").off("click").on("click", function(T) {
      let y = u(this).attr("name") || u(this).prop("name");
      y || (y = u(this).parent().attr("name") || u(this).parent().prop("name")), !y && u("#actions").length && (y = u("#actions").val()), (o === "kanban" || String(o).startsWith("calendar")) && y === "erp_incr_export" ? se("triggerERPExport", { mode: o }) : y && (se("refreshStatus", { execute: "refreshStatus", status: y }), o === "table" && (u("#actions1 span").text(u(this).text()), u("#actions").val(y), window.grid.runAction(y))), T.stopImmediatePropagation(), T.preventDefault();
    }), u("#zoomin").on("click", () => window.zoom && window.zoom(0.5)), u("#zoomout").on("click", () => window.zoom && window.zoom(2));
  }
  function m() {
    const u = window.jQuery;
    if (o === "kanban" || String(o).startsWith("calendar")) {
      const T = u("#workarea").width() - u("#detailspanel").width() - u("#resize-handle").parent().width();
      u("#grid").setGridWidth(T), u("#kanban").css("width", T - 25);
    } else o === "table" && u("#grid").setGridWidth(u("#content-main").width());
  }
  async function F() {
    const u = window.jQuery;
    if (++$, _.value = "idle", pe = [], !!u) {
      window.removeEventListener("resize", m), clearTimeout(g);
      try {
        await Jn(xo, So, {}, 2e3);
      } catch {
      }
      try {
        typeof window.__opPlanResizeCleanup == "function" && window.__opPlanResizeCleanup(), delete window.__opPlanResizeCleanup;
      } catch {
      }
      try {
        u("#content-main").off(".rsz");
      } catch {
      }
      try {
        u("#grid").data("jqGrid") && u("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.extraPreference && delete window.extraPreference, window.extraSearchUpdate && delete window.extraSearchUpdate, window.setHeights && delete window.setHeights, window.reportkey = void 0, f = !1;
    }
  }
  return { init: Z, destroy: F, mode: a, editable: ie, getDirtyData: he, widgetStatus: _, widgetError: E, contentHeight: R };
}
function Er(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: $o } = Object.prototype, { getPrototypeOf: ut } = Object, { iterator: Nt, toStringTag: Or } = Symbol, At = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), Dr = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), Rr = (e, t, n) => e === Object.prototype || !n && t === null, Ao = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const t = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every((n) => {
    if (Dr(n))
      return !1;
    const r = Object.getOwnPropertyDescriptor(e, n);
    return !!r && r.configurable && r.writable === !0;
  });
}, Lt = (e, t) => {
  let n = e;
  const r = [];
  for (; n != null; ) {
    if (r.indexOf(n) !== -1)
      return !1;
    r.push(n);
    const o = ut(n);
    if (Rr(n, o, n === e))
      return !1;
    if (At(n, t))
      return !0;
    n = o;
  }
  return !1;
}, Lo = (e, t) => e != null && Lt(e, t) ? e[t] : void 0, No = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const t = ut(e);
  if (t === null && Ao(e))
    return e;
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), o = [];
  let a = e;
  for (; a != null && o.indexOf(a) === -1; ) {
    o.push(a);
    const i = a === e ? t : ut(a);
    if (Rr(a, i, a === e))
      break;
    const s = Object.getOwnPropertyNames(a);
    Object.getOwnPropertySymbols && s.push(...Object.getOwnPropertySymbols(a));
    for (const l of s)
      Dr(l) || At(r, l) || (n[l] = e[l], r[l] = !0);
    a = i;
  }
  return n;
}, Ln = /* @__PURE__ */ ((e) => (t) => {
  const n = $o.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), at = (e) => (e = e.toLowerCase(), (t) => Ln(t) === e), Xt = (e) => (t) => typeof t === e, { isArray: gt } = Array, wt = Xt("undefined");
function Et(e) {
  return e !== null && !wt(e) && e.constructor !== null && !wt(e.constructor) && Ke(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Cr = at("ArrayBuffer");
function Fo(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Cr(e.buffer), t;
}
const jo = Xt("string"), Ke = Xt("function"), Tr = Xt("number"), Ot = (e) => e !== null && typeof e == "object", Mo = (e) => e === !0 || e === !1, zt = (e) => {
  if (!Ot(e))
    return !1;
  const t = ut(e);
  return (t === null || t === Object.prototype || ut(t) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !Lt(e, Or) && !Lt(e, Nt);
}, Bo = (e) => {
  if (!Ot(e) || Et(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Uo = at("Date"), qo = at("File"), Io = (e) => !!(e && typeof e.uri < "u"), Ho = (e) => e && typeof e.getParts < "u", zo = at("Blob"), Wo = at("FileList"), Vo = at("Set"), Go = (e) => Ot(e) && Ke(e.pipe);
function Yo() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Zn = Yo(), er = typeof Zn.FormData < "u" ? Zn.FormData : void 0, Qo = (e) => {
  if (!e) return !1;
  if (er && e instanceof er) return !0;
  const t = ut(e);
  if (!t || t === Object.prototype || !Ke(e.append)) return !1;
  const n = Ln(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && Ke(e.toString) && e.toString() === "[object FormData]";
}, Jo = at("URLSearchParams"), [Ko, Xo, Zo, ea] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(at), ta = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Ft(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, o;
  if (typeof e != "object" && (e = [e]), gt(e))
    for (r = 0, o = e.length; r < o; r++)
      t.call(null, e[r], r, e);
  else {
    if (Et(e))
      return;
    const a = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = a.length;
    let s;
    for (r = 0; r < i; r++)
      s = a[r], t.call(null, e[s], s, e);
  }
}
function Pr(e, t) {
  if (Et(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, o;
  for (; r-- > 0; )
    if (o = n[r], t === o.toLowerCase())
      return o;
  return null;
}
const mt = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, $r = (e) => !wt(e) && e !== mt;
function xn(...e) {
  const { caseless: t, skipUndefined: n } = $r(this) && this || {}, r = {}, o = (a, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype")
      return;
    const s = t && typeof i == "string" && Pr(r, i) || i, l = At(r, s) ? r[s] : void 0;
    zt(l) && zt(a) ? r[s] = xn(l, a) : zt(a) ? r[s] = xn({}, a) : gt(a) ? r[s] = a.slice() : (!n || !wt(a)) && (r[s] = a);
  };
  for (let a = 0, i = e.length; a < i; a++) {
    const s = e[a];
    if (!s || Et(s) || (Ft(s, o), typeof s != "object" || gt(s)))
      continue;
    const l = Object.getOwnPropertySymbols(s);
    for (let g = 0; g < l.length; g++) {
      const f = l[g];
      fa.call(s, f) && o(s[f], f);
    }
  }
  return r;
}
const na = (e, t, n, { allOwnKeys: r } = {}) => (Ft(
  t,
  (o, a) => {
    n && Ke(o) ? Object.defineProperty(e, a, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: Er(o, n),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, a, {
      __proto__: null,
      value: o,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: r }
), e), ra = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), oa = (e, t, n, r) => {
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
}, aa = (e, t, n, r) => {
  let o, a, i;
  const s = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), a = o.length; a-- > 0; )
      i = o[a], (!r || r(i, e, t)) && !s[i] && (t[i] = e[i], s[i] = !0);
    e = n !== !1 && ut(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, ia = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, sa = (e) => {
  if (!e) return null;
  if (gt(e)) return e;
  let t = e.length;
  if (!Tr(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, la = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && ut(Uint8Array)), da = (e, t) => {
  const r = (e && e[Nt]).call(e);
  let o;
  for (; (o = r.next()) && !o.done; ) {
    const a = o.value;
    t.call(e, a[0], a[1]);
  }
}, ua = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, ca = at("HTMLFormElement"), pa = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, o) {
  return r.toUpperCase() + o;
}), { propertyIsEnumerable: fa } = Object.prototype, ma = at("RegExp"), Ar = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  Ft(n, (o, a) => {
    let i;
    (i = t(o, a, e)) !== !1 && (r[a] = i || o);
  }), Object.defineProperties(e, r);
}, ha = (e) => {
  Ar(e, (t, n) => {
    if (Ke(e) && ["arguments", "caller", "callee"].includes(n))
      return !1;
    const r = e[n];
    if (Ke(r)) {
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
  const n = {}, r = (o) => {
    o.forEach((a) => {
      n[a] = !0;
    });
  };
  return gt(e) ? r(e) : r(String(e).split(t)), n;
}, wa = () => {
}, ya = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function ba(e) {
  return !!(e && Ke(e.append) && e[Or] === "FormData" && e[Nt]);
}
const va = (e) => {
  const t = /* @__PURE__ */ new WeakSet(), n = (r) => {
    if (Ot(r)) {
      if (t.has(r))
        return;
      if (Et(r))
        return r;
      if (!("toJSON" in r)) {
        t.add(r);
        let o;
        if (Vo(r)) {
          o = [];
          for (const a of r) {
            const i = n(a);
            !wt(i) && o.push(i);
          }
        } else
          o = gt(r) ? [] : {}, Ft(r, (a, i) => {
            const s = n(a);
            !wt(s) && (o[i] = s);
          });
        return t.delete(r), o;
      }
    }
    return r;
  };
  return n(e);
}, ka = at("AsyncFunction"), _a = (e) => e && (Ot(e) || Ke(e)) && Ke(e.then) && Ke(e.catch), Lr = ((e, t) => e ? setImmediate : t ? ((n, r) => (mt.addEventListener(
  "message",
  ({ source: o, data: a }) => {
    o === mt && a === n && r.length && r.shift()();
  },
  !1
), (o) => {
  r.push(o), mt.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", Ke(mt.postMessage)), xa = typeof queueMicrotask < "u" ? queueMicrotask.bind(mt) : typeof process < "u" && process.nextTick || Lr, Nr = (e) => e != null && Ke(e[Nt]), Sa = (e) => e != null && Lt(e, Nt) && Nr(e), c = {
  isArray: gt,
  isArrayBuffer: Cr,
  isBuffer: Et,
  isFormData: Qo,
  isArrayBufferView: Fo,
  isString: jo,
  isNumber: Tr,
  isBoolean: Mo,
  isObject: Ot,
  isPlainObject: zt,
  isEmptyObject: Bo,
  isReadableStream: Ko,
  isRequest: Xo,
  isResponse: Zo,
  isHeaders: ea,
  isUndefined: wt,
  isDate: Uo,
  isFile: qo,
  isReactNativeBlob: Io,
  isReactNative: Ho,
  isBlob: zo,
  isRegExp: ma,
  isFunction: Ke,
  isStream: Go,
  isURLSearchParams: Jo,
  isTypedArray: la,
  isFileList: Wo,
  forEach: Ft,
  merge: xn,
  extend: na,
  trim: ta,
  stripBOM: ra,
  inherits: oa,
  toFlatObject: aa,
  kindOf: Ln,
  kindOfTest: at,
  endsWith: ia,
  toArray: sa,
  forEachEntry: da,
  matchAll: ua,
  isHTMLForm: ca,
  hasOwnProperty: At,
  hasOwnProp: At,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: Lt,
  getSafeProp: Lo,
  toSafeFlatObject: No,
  reduceDescriptors: Ar,
  freezeMethods: ha,
  toObjectSet: ga,
  toCamelCase: pa,
  noop: wa,
  toFiniteNumber: ya,
  findKey: Pr,
  global: mt,
  isContextDefined: $r,
  isSpecCompliantForm: ba,
  toJSONObject: va,
  isAsyncFn: ka,
  isThenable: _a,
  setImmediate: Lr,
  asap: xa,
  isIterable: Nr,
  isSafeIterable: Sa
}, Ea = c.toObjectSet([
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
  let n, r, o;
  return e && e.split(`
`).forEach(function(i) {
    o = i.indexOf(":"), n = i.substring(0, o).trim().toLowerCase(), r = i.substring(o + 1).trim();
    const s = c.hasOwnProp(t, n);
    !n || s && c.hasOwnProp(Ea, n) || (n === "set-cookie" ? s ? t[n].push(r) : t[n] = [r] : t[n] = s ? t[n] + ", " + r : r);
  }), t;
};
function Da(e) {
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
function Nn(e, t) {
  return c.isArray(e) ? e.map((n) => Nn(n, t)) : Da(String(e).replace(t, ""));
}
const Ta = (e) => Nn(e, Ra), Pa = (e) => Nn(e, Ca);
function Fr(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return c.forEach(e.toJSON(), (n, r) => {
    t[r] = Pa(n);
  }), t;
}
const tr = Symbol("internals");
function Tt(e) {
  return e && String(e).trim().toLowerCase();
}
function Wt(e) {
  return e === !1 || e == null ? e : c.isArray(e) ? e.map(Wt) : Ta(String(e));
}
function $a(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Aa = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function sn(e) {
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
    const o = e.charCodeAt(r);
    if (o === 34 || o === 92 && (r += 1, r >= t))
      return e;
    n += e[r];
  }
  return n;
}
function Na(e) {
  const t = /* @__PURE__ */ Object.create(null), n = String(e);
  let r = 0, o = !1, a = !1;
  function i(s) {
    const l = sn(n.slice(r, s)), g = l.indexOf("=");
    if (g < 1)
      return;
    const f = sn(l.slice(0, g));
    if (!Aa.test(f))
      return;
    const _ = f.toLowerCase();
    if (_ === "__proto__" || _ === "constructor" || _ === "prototype")
      return;
    const E = sn(l.slice(g + 1));
    t[_] = La(E);
  }
  for (let s = 0; s < n.length; s++) {
    const l = n.charCodeAt(s);
    o ? a ? a = !1 : l === 92 ? a = !0 : l === 34 && (o = !1) : l === 34 ? o = !0 : (l === 44 || l === 59) && (i(s), r = s + 1);
  }
  return i(n.length), t;
}
const Fa = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function ln(e, t, n, r, o) {
  if (c.isFunction(r))
    return r.call(this, t, n);
  if (o && (t = n), !!c.isString(t)) {
    if (c.isString(r))
      return t.indexOf(r) !== -1;
    if (c.isRegExp(r))
      return r.test(t);
  }
}
function ja(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function Ma(e, t) {
  const n = c.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(o, a, i) {
        return this[r].call(this, t, o, a, i);
      },
      configurable: !0
    });
  });
}
let Ge = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const o = this;
    function a(s, l, g) {
      const f = Tt(l);
      if (!f)
        return;
      const _ = c.findKey(o, f);
      (!_ || o[_] === void 0 || g === !0 || g === void 0 && o[_] !== !1) && (o[_ || l] = Wt(s));
    }
    const i = (s, l) => c.forEach(s, (g, f) => a(g, f, l));
    if (c.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (c.isString(t) && (t = t.trim()) && !Fa(t))
      i(Oa(t), n);
    else if (c.isObject(t) && c.isSafeIterable(t)) {
      let s = /* @__PURE__ */ Object.create(null), l, g;
      for (const f of t) {
        if (!c.isArray(f))
          throw new TypeError("Object iterator must return a key-value pair");
        g = f[0], c.hasOwnProp(s, g) ? (l = s[g], s[g] = c.isArray(l) ? [...l, f[1]] : [l, f[1]]) : s[g] = f[1];
      }
      i(s, n);
    } else
      t != null && a(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = Tt(t), t) {
      const r = c.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n)
          return o;
        if (n === !0)
          return $a(o);
        if (c.isFunction(n))
          return n.call(this, o, r);
        if (c.isRegExp(n))
          return n.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = Tt(t), t) {
      const r = c.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || ln(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function a(i) {
      if (i = Tt(i), i) {
        const s = c.findKey(r, i);
        s && (!n || ln(r, r[s], s, n)) && (delete r[s], o = !0);
      }
    }
    return c.isArray(t) ? t.forEach(a) : a(t), o;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, o = !1;
    for (; r--; ) {
      const a = n[r];
      (!t || ln(this, this[a], a, t, !0)) && (delete this[a], o = !0);
    }
    return o;
  }
  normalize(t) {
    const n = this, r = {};
    return c.forEach(this, (o, a) => {
      const i = c.findKey(r, a);
      if (i) {
        n[i] = Wt(o), delete n[a];
        return;
      }
      const s = t ? ja(a) : String(a).trim();
      s !== a && delete n[a], n[s] = Wt(o), r[s] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return c.forEach(this, (r, o) => {
      r != null && r !== !1 && (n[o] = t && c.isArray(r) ? r.join(", ") : r);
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
    return c.isArray(t) ? t : t == null || t === !1 ? [] : [t];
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
    return n.forEach((o) => r.set(o)), r;
  }
  static accessor(t) {
    const r = (this[tr] = this[tr] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function a(i) {
      const s = Tt(i);
      r[s] || (Ma(o, i), r[s] = !0);
    }
    return c.isArray(t) ? t.forEach(a) : a(t), this;
  }
};
Ge.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
c.reduceDescriptors(Ge.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
c.freezeMethods(Ge);
const Yt = "[REDACTED ****]";
function Ba(e) {
  if (c.hasOwnProp(e, "toJSON"))
    return !0;
  let t = Object.getPrototypeOf(e);
  for (; t && t !== Object.prototype; ) {
    if (c.hasOwnProp(t, "toJSON"))
      return !0;
    t = Object.getPrototypeOf(t);
  }
  return !1;
}
function Ua(e, t) {
  const n = new Set(t.map((a) => String(a).toLowerCase())), r = [], o = (a) => {
    if (a === null || typeof a != "object" || c.isBuffer(a)) return a;
    if (r.indexOf(a) !== -1) return;
    a instanceof Ge && (a = a.toJSON()), r.push(a);
    let i;
    if (c.isArray(a))
      i = [], a.forEach((s, l) => {
        const g = o(s);
        c.isUndefined(g) || (i[l] = g);
      });
    else {
      if (!c.isPlainObject(a) && Ba(a))
        return r.pop(), a;
      i = /* @__PURE__ */ Object.create(null);
      for (const [s, l] of Object.entries(a)) {
        const g = n.has(s.toLowerCase()) ? Yt : o(l);
        c.isUndefined(g) || (i[s] = g);
      }
    }
    return r.pop(), i;
  };
  return o(e);
}
function nr(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function qa(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? nr(n.message) : nr(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let q = class jr extends Error {
  static from(t, n, r, o, a, i) {
    let s = t.message;
    !s && c.isArray(t.errors) && t.errors.length && (s = qa(t));
    const l = new jr(s, n || t.code, r, o, a);
    return Object.defineProperty(l, "cause", {
      __proto__: null,
      value: t,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), l.name = t.name, t.status != null && l.status == null && (l.status = t.status), i && Object.assign(l, i), l;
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
  constructor(t, n, r, o, a) {
    super(t), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: t,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, n && (this.code = n), r && (this.config = r), o && (this.request = o), a && (this.response = a, this.status = a.status);
  }
  toJSON() {
    const t = this.config, n = t && c.hasOwnProp(t, "redact") ? t.redact : void 0, r = c.isArray(n) && n.length > 0 ? Ua(t, n) : c.toJSONObject(t);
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
q.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
q.ERR_BAD_OPTION = "ERR_BAD_OPTION";
q.ECONNABORTED = "ECONNABORTED";
q.ETIMEDOUT = "ETIMEDOUT";
q.ECONNREFUSED = "ECONNREFUSED";
q.ERR_NETWORK = "ERR_NETWORK";
q.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
q.ERR_DEPRECATED = "ERR_DEPRECATED";
q.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
q.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
q.ERR_CANCELED = "ERR_CANCELED";
q.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
q.ERR_INVALID_URL = "ERR_INVALID_URL";
q.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const Ia = null, Mr = 100;
function Sn(e) {
  return c.isPlainObject(e) || c.isArray(e);
}
function Br(e) {
  return c.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function dn(e, t, n) {
  return e ? e.concat(t).map(function(o, a) {
    return o = Br(o), !n && a ? "[" + o + "]" : o;
  }).join(n ? "." : "") : t;
}
function Ha(e) {
  return c.isArray(e) && !e.some(Sn);
}
const za = c.toFlatObject(c, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Zt(e, t, n) {
  if (!c.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = (A, U) => {
    const W = c.getSafeProp(n, A);
    return c.isUndefined(W) ? U : W;
  }, o = r("metaTokens", !0), a = r("visitor") || b, i = r("dots", !1), s = r("indexes", !1), l = r("Blob") || typeof Blob < "u" && Blob, g = r("maxDepth", Mr), f = l && c.isSpecCompliantForm(t), _ = [];
  if (!c.isFunction(a))
    throw new TypeError("visitor must be a function");
  function E(A) {
    if (A === null) return "";
    if (c.isDate(A))
      return A.toISOString();
    if (c.isBoolean(A))
      return A.toString();
    if (!f && c.isBlob(A))
      throw new q("Blob is not supported. Use a Buffer instead.");
    if (c.isArrayBuffer(A) || c.isTypedArray(A)) {
      if (f && typeof l == "function")
        return new l([A]);
      throw new q(
        "Blob is not supported. Use a Buffer instead.",
        q.ERR_NOT_SUPPORT
      );
    }
    return A;
  }
  function R(A) {
    if (A > g)
      throw new q(
        "Object is too deeply nested (" + A + " levels). Max depth: " + g,
        q.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function $(A, U) {
    if (g === 1 / 0)
      return JSON.stringify(A);
    const W = [];
    return JSON.stringify(A, function(ce, oe) {
      if (!c.isObject(oe))
        return oe;
      for (; W.length && W[W.length - 1] !== this; )
        W.pop();
      return W.push(oe), R(U + W.length - 1), oe;
    });
  }
  function b(A, U, W) {
    let ie = A;
    if (c.isReactNative(t) && c.isReactNativeBlob(A))
      return t.append(dn(W, U, i), E(A)), !1;
    if (A && !W && typeof A == "object") {
      if (c.endsWith(U, "{}"))
        U = o ? U : U.slice(0, -2), A = $(A, 1);
      else if (c.isArray(A) && Ha(A) || (c.isFileList(A) || c.endsWith(U, "[]")) && (ie = c.toArray(A)))
        return U = Br(U), ie.forEach(function(oe, Q) {
          !(c.isUndefined(oe) || oe === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            s === !0 ? dn([U], Q, i) : s === null ? U : U + "[]",
            E(oe)
          );
        }), !1;
    }
    return Sn(A) ? !0 : (t.append(dn(W, U, i), E(A)), !1);
  }
  const B = Object.assign(za, {
    defaultVisitor: b,
    convertValue: E,
    isVisitable: Sn
  });
  function k(A, U, W = 0) {
    if (!c.isUndefined(A)) {
      if (R(W), _.indexOf(A) !== -1)
        throw new Error("Circular reference detected in " + U.join("."));
      _.push(A), c.forEach(A, function(ce, oe) {
        (!(c.isUndefined(ce) || ce === null) && a.call(t, ce, c.isString(oe) ? oe.trim() : oe, U, B)) === !0 && k(ce, U ? U.concat(oe) : [oe], W + 1);
      }), _.pop();
    }
  }
  if (!c.isObject(e))
    throw new TypeError("data must be an object");
  return k(e), t;
}
function rr(e) {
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
function Fn(e, t) {
  this._pairs = [], e && Zt(e, this, t);
}
const Ur = Fn.prototype;
Ur.append = function(t, n) {
  this._pairs.push([t, n]);
};
Ur.toString = function(t) {
  const n = t ? (r) => t.call(this, r, rr) : rr;
  return this._pairs.map(function(o) {
    return n(o[0]) + "=" + n(o[1]);
  }, "").join("&");
};
function Wa(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function qr(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = c.isFunction(n) ? {
    serialize: n
  } : n, o = c.getSafeProp(r, "encode") || Wa, a = c.getSafeProp(r, "serialize");
  let i;
  if (a ? i = a(t, r) : i = c.isURLSearchParams(t) ? t.toString() : new Fn(t, r).toString(o), i) {
    const s = e.indexOf("#");
    s !== -1 && (e = e.slice(0, s)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
const Pt = Symbol("internals");
function Ir(e) {
  return e ? e.length : 0;
}
function or(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function $t(e, t) {
  const n = e.handlers, r = Ir(n);
  n !== t.handlersRef ? (t.handlersRef = n, t.handlerEntries.clear()) : r !== t.handlersLength && (r ? t.handlerEntries.forEach(function(a, i) {
    n[a.index] !== a.handler && t.handlerEntries.delete(i);
  }) : t.handlerEntries.clear()), t.handlersLength = r;
}
class ar {
  constructor() {
    this.handlers = [], this[Pt] = {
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
    const o = {
      fulfilled: t,
      rejected: n,
      synchronous: r ? r.synchronous : !1,
      runWhen: r ? r.runWhen : null
    }, a = this[Pt];
    this.handlers == null && (this.handlers = []), $t(this, a);
    const i = a.nextId++;
    return this.handlers.push(o), a.handlerEntries.set(i, {
      handler: o,
      index: this.handlers.length - 1
    }), a.handlersLength = this.handlers.length, i;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(t) {
    const n = this[Pt];
    $t(this, n);
    const r = n.handlerEntries.get(t);
    if (r) {
      if (n.handlerEntries.delete(t), this.handlers[r.index] !== r.handler)
        return;
      this.handlers[r.index] = null, n.iterationDepth || (or(this.handlers), n.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], $t(this, this[Pt]));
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
    const n = this[Pt];
    $t(this, n), n.iterationDepth++;
    try {
      c.forEach(this.handlers, function(o) {
        o !== null && t(o);
      });
    } finally {
      --n.iterationDepth || ($t(this, n), or(this.handlers), n.handlersLength = Ir(this.handlers));
    }
  }
}
const jn = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, Va = typeof URLSearchParams < "u" ? URLSearchParams : Fn, Ga = typeof FormData < "u" ? FormData : null, Ya = typeof Blob < "u" ? Blob : null, Qa = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Va,
    FormData: Ga,
    Blob: Ya
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Mn = typeof window < "u" && typeof document < "u", En = typeof navigator == "object" && navigator || void 0, Ja = Mn && (!En || ["ReactNative", "NativeScript", "NS"].indexOf(En.product) < 0), Ka = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Xa = Mn && window.location.href || "http://localhost", Za = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Mn,
  hasStandardBrowserEnv: Ja,
  hasStandardBrowserWebWorkerEnv: Ka,
  navigator: En,
  origin: Xa
}, Symbol.toStringTag, { value: "Module" })), Be = {
  ...Za,
  ...Qa
};
function ei(e, t) {
  return Zt(e, new Be.classes.URLSearchParams(), {
    visitor: function(n, r, o, a) {
      return Be.isNode && c.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : a.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const ir = Mr;
function Hr(e) {
  if (e > ir)
    throw new q(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + ir,
      q.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function ti(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    Hr(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function ni(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const o = n.length;
  let a;
  for (r = 0; r < o; r++)
    a = n[r], t[a] = e[a];
  return t;
}
function zr(e) {
  function t(n, r, o, a) {
    Hr(a);
    let i = n[a++];
    if (i === "__proto__") return !0;
    const s = Number.isFinite(+i), l = a >= n.length;
    return i = !i && c.isArray(o) ? o.length : i, l ? (c.hasOwnProp(o, i) ? o[i] = c.isArray(o[i]) ? o[i].concat(r) : [o[i], r] : o[i] = r, !s) : ((!c.hasOwnProp(o, i) || !c.isObject(o[i])) && (o[i] = []), t(n, r, o[i], a) && c.isArray(o[i]) && (o[i] = ni(o[i])), !s);
  }
  if (c.isFormData(e) && c.isFunction(e.entries)) {
    const n = {};
    return c.forEachEntry(e, (r, o) => {
      t(ti(r), o, n, 0);
    }), n;
  }
  return null;
}
const Wr = Object.freeze([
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
]), kt = (e, t) => e != null && c.hasOwnProp(e, t) ? e[t] : void 0;
function ri(e, t, n) {
  if (c.isString(e))
    try {
      return (t || JSON.parse)(e), c.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const jt = {
  transitional: jn,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", o = r.indexOf("application/json") > -1, a = c.isObject(t);
      if (a && c.isHTMLForm(t) && (t = new FormData(t)), c.isFormData(t))
        return o ? JSON.stringify(zr(t)) : t;
      if (c.isArrayBuffer(t) || c.isBuffer(t) || c.isStream(t) || c.isFile(t) || c.isBlob(t) || c.isReadableStream(t))
        return t;
      if (c.isArrayBufferView(t))
        return t.buffer;
      if (c.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let s;
      if (a) {
        const l = kt(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return ei(t, l).toString();
        if ((s = c.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const g = kt(this, "env"), f = g && g.FormData;
          return Zt(
            s ? { "files[]": t } : t,
            f && new f(),
            l
          );
        }
      }
      return a || o ? (n.setContentType("application/json", !1), ri(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = kt(this, "transitional") || jt.transitional, r = n && n.forcedJSONParsing, o = kt(this, "responseType"), a = o === "json";
      if (c.isResponse(t) || c.isReadableStream(t))
        return t;
      if (t && c.isString(t) && (r && !o || a)) {
        const s = !(n && n.silentJSONParsing) && a;
        try {
          return JSON.parse(t, kt(this, "parseReviver"));
        } catch (l) {
          if (s)
            throw l.name === "SyntaxError" ? q.from(l, q.ERR_BAD_RESPONSE, this, null, kt(this, "response")) : l;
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
    FormData: Be.classes.FormData,
    Blob: Be.classes.Blob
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
c.forEach(Wr, (e) => {
  jt.headers[e] = {};
});
function un(e, t) {
  const n = this || jt, r = t || n, o = Ge.from(r.headers);
  let a = r.data;
  return c.forEach(e, function(s) {
    a = s.call(n, a, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), a;
}
function Vr(e) {
  return !!(e && e.__CANCEL__);
}
let Mt = class extends q {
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
    super(t ?? "canceled", q.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function Gr(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new q(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? q.ERR_BAD_REQUEST : q.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
const oi = /[\t\n\r]/g;
function Yr(e) {
  if (typeof e != "string")
    return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t).replace(oi, "");
}
function cn(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1] || "";
}
function ai(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let o = 0, a = 0, i;
  return t = t !== void 0 ? t : 1e3, function(l) {
    const g = Date.now(), f = r[a];
    i || (i = g), n[o] = l, r[o] = g;
    let _ = a, E = 0;
    for (; _ !== o; )
      E += n[_++], _ = _ % e;
    if (o = (o + 1) % e, o === a && (a = (a + 1) % e), g - i < t)
      return;
    const R = f && g - f;
    return R ? Math.round(E * 1e3 / R) : void 0;
  };
}
function ii(e, t) {
  let n = 0, r = 1e3 / t, o, a;
  const i = (f, _ = Date.now()) => {
    n = _, o = null, a && (clearTimeout(a), a = null), e(...f);
  };
  return [(...f) => {
    const _ = Date.now(), E = _ - n;
    E >= r ? i(f, _) : (o = f, a || (a = setTimeout(() => {
      a = null, i(o);
    }, r - E)));
  }, () => o && i(o), (...f) => i(f)];
}
const Qt = (e, t, n = 3) => {
  let r = 0;
  const o = ai(50, 250);
  return ii((a) => {
    if (!a || !c.isNumber(a.loaded))
      return;
    const i = a.loaded, s = a.lengthComputable ? a.total : void 0, l = Math.max(0, s != null ? Math.min(i, s) : i), g = Math.max(0, l - r), f = o(g);
    r = Math.max(r, l);
    const _ = {
      loaded: l,
      total: s,
      progress: s ? l / s : void 0,
      bytes: g,
      rate: f || void 0,
      estimated: f && s ? (s - l) / f : void 0,
      event: a,
      lengthComputable: s != null,
      [t ? "download" : "upload"]: !0
    };
    e(_);
  }, n);
}, sr = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, lr = (e, t = c.asap) => (...n) => t(() => e(...n)), si = Be.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, Be.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(Be.origin),
  Be.navigator && /(msie|trident)/i.test(Be.navigator.userAgent)
) : () => !0, li = Be.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, o, a, i) {
      if (typeof document > "u") return;
      const s = [`${e}=${encodeURIComponent(t)}`];
      c.isNumber(n) && s.push(`expires=${new Date(n).toUTCString()}`), c.isString(r) && s.push(`path=${r}`), c.isString(o) && s.push(`domain=${o}`), a === !0 && s.push("secure"), c.isString(i) && s.push(`SameSite=${i}`), document.cookie = s.join("; ");
    },
    read(e) {
      if (typeof document > "u") return null;
      const t = document.cookie.split(";");
      for (let n = 0; n < t.length; n++) {
        const r = t[n].replace(/^\s+/, ""), o = r.indexOf("=");
        if (o !== -1 && r.slice(0, o) === e)
          try {
            return decodeURIComponent(r.slice(o + 1));
          } catch {
            return r.slice(o + 1);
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
function di(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function ui(e, t) {
  if (!t)
    return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; )
    n--;
  return e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const ci = /^https?:(?!\/\/)/i;
function pi(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${Yt}`);
}
function fi(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Yt}@`), n = t.indexOf("#"), o = (n === -1 ? t : t.slice(0, n)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${Yt}`
  );
  return n === -1 ? o : `${o}#${pi(t.slice(n + 1))}`;
}
function dr(e, t) {
  if (typeof e == "string") {
    const n = Yr(e);
    if (ci.test(n))
      throw new q(
        `Invalid URL ${JSON.stringify(fi(n))}: missing "//" after protocol`,
        q.ERR_INVALID_URL,
        t
      );
  }
}
function Qr(e, t, n, r) {
  dr(t, r);
  let o = !di(t);
  return e && (o || n === !1) ? (dr(e, r), ui(e, t)) : t;
}
const ur = (e) => e instanceof Ge ? { ...e } : e, mi = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter(
    (t) => Object.getOwnPropertyDescriptor(e, t).enumerable
  )
) : Object.keys(e);
function yt(e, t) {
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
  function r(f, _, E, R) {
    return c.isPlainObject(f) && c.isPlainObject(_) ? c.merge.call({ caseless: R }, f, _) : c.isPlainObject(_) ? c.merge({}, _) : c.isArray(_) ? _.slice() : _;
  }
  function o(f, _, E, R) {
    if (c.isUndefined(_)) {
      if (!c.isUndefined(f))
        return r(void 0, f, E, R);
    } else return r(f, _, E, R);
  }
  function a(f, _) {
    if (!c.isUndefined(_))
      return r(void 0, _);
  }
  function i(f, _) {
    if (c.isUndefined(_)) {
      if (!c.isUndefined(f))
        return r(void 0, f);
    } else return r(void 0, _);
  }
  function s(f) {
    const _ = c.hasOwnProp(t, "transitional") ? t.transitional : void 0;
    if (!c.isUndefined(_))
      if (c.isPlainObject(_)) {
        if (c.hasOwnProp(_, f))
          return _[f];
      } else
        return;
    const E = c.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (c.isPlainObject(E) && c.hasOwnProp(E, f))
      return E[f];
  }
  function l(f, _, E) {
    if (c.hasOwnProp(t, E))
      return r(f, _);
    if (c.hasOwnProp(e, E))
      return r(void 0, f);
  }
  const g = {
    url: a,
    method: a,
    data: a,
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
    validateStatus: l,
    headers: (f, _, E) => o(ur(f), ur(_), E, !0)
  };
  return c.forEach(mi({ ...e, ...t }), function(_) {
    if (_ === "__proto__" || _ === "constructor" || _ === "prototype") return;
    const E = c.hasOwnProp(g, _) ? g[_] : o, R = c.hasOwnProp(e, _) ? e[_] : void 0, $ = c.hasOwnProp(t, _) ? t[_] : void 0, b = E(R, $, _);
    c.isUndefined(b) && E !== l || (n[_] = b);
  }), c.hasOwnProp(t, "validateStatus") && c.isUndefined(t.validateStatus) && s("validateStatusUndefinedResolves") === !1 && (c.hasOwnProp(e, "validateStatus") ? n.validateStatus = r(void 0, e.validateStatus) : delete n.validateStatus), n;
}
const hi = ["content-type", "content-length"];
function gi(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, o]) => {
    hi.includes(r.toLowerCase()) && e.set(r, o);
  });
}
const wi = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
);
function Jr(e) {
  const t = yt({}, e), n = (E) => c.hasOwnProp(t, E) ? t[E] : void 0, r = n("data");
  let o = n("withXSRFToken");
  const a = n("xsrfHeaderName"), i = n("xsrfCookieName");
  let s = n("headers");
  const l = n("auth"), g = n("baseURL"), f = n("allowAbsoluteUrls"), _ = n("url");
  if (t.headers = s = Ge.from(s), t.url = qr(
    Qr(g, _, f, t),
    n("params"),
    n("paramsSerializer")
  ), l) {
    const E = c.getSafeProp(l, "username") || "", R = c.getSafeProp(l, "password") || "";
    try {
      s.set(
        "Authorization",
        "Basic " + btoa(E + ":" + (R ? wi(R) : ""))
      );
    } catch ($) {
      throw q.from($, q.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (c.isFormData(r)) {
    const E = c.getSafeProp(r, "getHeaders");
    Be.hasStandardBrowserEnv || Be.hasStandardBrowserWebWorkerEnv || c.isReactNative(r) ? s.setContentType(void 0) : c.isFunction(E) && gi(s, E.call(r), n("formDataHeaderPolicy"));
  }
  if (Be.hasStandardBrowserEnv && (c.isFunction(o) && (o = o(t)), o === !0 || o == null && si(t.url))) {
    const R = a && i && li.read(i);
    R && s.set(a, R);
  }
  return t;
}
const yi = typeof XMLHttpRequest < "u", bi = yi && function(e) {
  return new Promise(function(n, r) {
    const o = Jr(e);
    let a = o.data;
    const i = Ge.from(o.headers).normalize();
    let { responseType: s, onUploadProgress: l, onDownloadProgress: g } = o, f, _, E, R, $, b;
    function B() {
      R && R(), $ && $(), o.cancelToken && o.cancelToken.unsubscribe(f), o.signal && o.signal.removeEventListener("abort", f);
    }
    let k = new XMLHttpRequest();
    k.open(o.method.toUpperCase(), o.url, !0), k.timeout = o.timeout;
    function A(W) {
      if (!k)
        return;
      if (k.status === 0 && (cn(Yr(o.url)) || cn(Be.origin)) !== "file" && !(k.responseURL && k.responseURL.startsWith("file:"))) {
        r(new q("Request aborted", q.ECONNABORTED, e, k)), B(), k = null;
        return;
      }
      try {
        W ? b && b(W) : $ && $();
      } catch (Q) {
        setTimeout(() => {
          throw Q;
        });
      }
      if (!k)
        return;
      const ie = Ge.from(
        "getAllResponseHeaders" in k && k.getAllResponseHeaders()
      ), oe = {
        data: !s || s === "text" || s === "json" ? k.responseText : k.response,
        status: k.status,
        statusText: k.statusText,
        headers: ie,
        config: e,
        request: k
      };
      Gr(
        function(K) {
          n(K), B();
        },
        function(K) {
          r(K), B();
        },
        oe
      ), k = null;
    }
    "onloadend" in k ? k.onloadend = A : k.onreadystatechange = function() {
      !k || k.readyState !== 4 || k.status === 0 && !(k.responseURL && k.responseURL.startsWith("file:")) || setTimeout(A);
    }, k.onabort = function() {
      k && (r(new q("Request aborted", q.ECONNABORTED, e, k)), B(), k = null);
    }, k.onerror = function(ie) {
      const ce = ie && ie.message ? ie.message : "Network Error", oe = new q(ce, q.ERR_NETWORK, e, k);
      oe.event = ie || null, r(oe), B(), k = null;
    }, k.ontimeout = function() {
      let ie = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const ce = o.transitional || jn;
      o.timeoutErrorMessage && (ie = o.timeoutErrorMessage), r(
        new q(
          ie,
          ce.clarifyTimeoutError ? q.ETIMEDOUT : q.ECONNABORTED,
          e,
          k
        )
      ), B(), k = null;
    }, a === void 0 && i.setContentType(null), "setRequestHeader" in k && c.forEach(Fr(i), function(ie, ce) {
      k.setRequestHeader(ce, ie);
    }), c.isUndefined(o.withCredentials) || (k.withCredentials = !!o.withCredentials), s && s !== "json" && (k.responseType = o.responseType), g && ([E, $, b] = Qt(
      g,
      !0
    ), k.addEventListener("progress", E)), l && k.upload && ([_, R] = Qt(l), k.upload.addEventListener("progress", _), k.upload.addEventListener("loadend", R)), (o.cancelToken || o.signal) && (f = (W) => {
      k && (r(!W || W.type ? new Mt(null, e, k) : W), k.abort(), B(), k = null);
    }, o.cancelToken && o.cancelToken.subscribe(f), o.signal && (o.signal.aborted ? f() : o.signal.addEventListener("abort", f)));
    const U = cn(o.url);
    if (U && !Be.protocols.includes(U)) {
      r(
        new q(
          "Unsupported protocol " + U + ":",
          q.ERR_BAD_REQUEST,
          e
        )
      ), B();
      return;
    }
    k.send(a || null);
  });
}, vi = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const o = function(l) {
    if (!r) {
      r = !0, i();
      const g = l instanceof Error ? l : this.reason;
      n.abort(
        g instanceof q ? g : new Mt(g instanceof Error ? g.message : g)
      );
    }
  };
  let a = t && setTimeout(() => {
    a = null, o(new q(`timeout of ${t}ms exceeded`, q.ETIMEDOUT));
  }, t);
  const i = () => {
    e && (a && clearTimeout(a), a = null, e.forEach((l) => {
      l.unsubscribe ? l.unsubscribe(o) : l.removeEventListener("abort", o);
    }), e = null);
  };
  e.forEach((l) => {
    if (!r) {
      if (l.aborted) {
        o.call(l);
        return;
      }
      l.addEventListener("abort", o, { once: !0 });
    }
  });
  const { signal: s } = n;
  return s.unsubscribe = () => c.asap(i), s;
}, ki = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, o;
  for (; r < n; )
    o = r + t, yield e.slice(r, o), r = o;
}, _i = async function* (e, t) {
  for await (const n of xi(e))
    yield* ki(n, t);
}, xi = async function* (e) {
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
}, cr = (e, t, n, r) => {
  const o = _i(e, t);
  let a = 0, i, s = (l) => {
    i || (i = !0, r && r(l));
  };
  return new ReadableStream(
    {
      async pull(l) {
        try {
          const { done: g, value: f } = await o.next();
          if (g) {
            s(), l.close();
            return;
          }
          let _ = f.byteLength;
          if (n) {
            let E = a += _;
            n(E);
          }
          l.enqueue(new Uint8Array(f));
        } catch (g) {
          throw s(g), g;
        }
      },
      cancel(l) {
        return s(l), o.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, pr = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, Kr = (e, t, n) => t + 2 < n && pr(e.charCodeAt(t + 1)) && pr(e.charCodeAt(t + 2)), fr = (e) => e <= 57 ? e - 48 : (e & 223) - 55, Si = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, Ei = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, Oi = (e) => {
  const t = Math.floor(e / 4), n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, Di = (e) => {
  const t = e.length;
  let n = 0;
  return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, Ri = (e) => {
  const t = e.length;
  let n = 0, r = 0, o = !1;
  for (let a = 0; a < t; a++) {
    let i = e.charCodeAt(a);
    if (i === 37 && Kr(e, a, t) && (i = fr(e.charCodeAt(a + 1)) * 16 + fr(e.charCodeAt(a + 2)), a += 2), !Ei(i)) {
      if (i === 61) {
        r++;
        continue;
      }
      if (!Si(i) || r > 0) {
        o = !0;
        continue;
      }
      n++;
    }
  }
  return o || r > 2 || r > 0 && (n + r) % 4 !== 0 || n % 4 === 1 ? Di(e) : Oi(n);
}, Ci = (e, t) => {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const n = e.indexOf(",");
  if (n < 0) return 0;
  const r = e.slice(5, n), o = e.slice(n + 1);
  if (/;base64/i.test(r))
    return t(o);
  let i = 0;
  for (let s = 0, l = o.length; s < l; s++) {
    const g = o.charCodeAt(s);
    if (g === 37 && Kr(o, s, l))
      i += 1, s += 2;
    else if (g < 128)
      i += 1;
    else if (g < 2048)
      i += 2;
    else if (g >= 55296 && g <= 56319 && s + 1 < l) {
      const f = o.charCodeAt(s + 1);
      f >= 56320 && f <= 57343 ? (i += 4, s++) : i += 3;
    } else
      i += 3;
  }
  return i;
};
function Ti(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return Ci(
    t === -1 ? e : e.slice(0, t),
    Ri
  );
}
const Bn = "1.20.0", mr = 64 * 1024, Pi = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: It } = c, $i = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), hr = (e) => {
  if (!c.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, gr = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Ai = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, Li = (e) => {
  const t = c.global !== void 0 && c.global !== null ? c.global : globalThis, { ReadableStream: n, TextEncoder: r } = t;
  e = c.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: t.Request,
      Response: t.Response
    },
    e
  );
  const { fetch: o, Request: a, Response: i } = e, s = o ? It(o) : typeof fetch == "function", l = It(a), g = It(i);
  if (!s)
    return !1;
  const f = s && It(n), _ = s && (typeof r == "function" ? /* @__PURE__ */ ((k) => (A) => k.encode(A))(new r()) : async (k) => new Uint8Array(await new a(k).arrayBuffer())), E = l && f && gr(() => {
    let k = !1;
    const A = new a(Be.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return k = !0, "half";
      }
    }), U = A.headers.has("Content-Type");
    return A.body != null && A.body.cancel(), k && !U;
  }), R = g && f && gr(() => c.isReadableStream(new i("").body)), $ = {
    stream: R && ((k) => k.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((k) => {
    !$[k] && ($[k] = (A, U) => {
      let W = A && A[k];
      if (W)
        return W.call(A);
      throw new q(
        `Response type '${k}' is not supported`,
        q.ERR_NOT_SUPPORT,
        U
      );
    });
  });
  const b = async (k) => {
    if (k == null)
      return 0;
    if (c.isBlob(k))
      return k.size;
    if (c.isSpecCompliantForm(k))
      return (await new a(Be.origin, {
        method: "POST",
        body: k
      }).arrayBuffer()).byteLength;
    if (c.isArrayBufferView(k) || c.isArrayBuffer(k))
      return k.byteLength;
    if (c.isURLSearchParams(k) && (k = k + ""), c.isString(k))
      return (await _(k)).byteLength;
  }, B = async (k, A) => {
    const U = c.toFiniteNumber(k.getContentLength());
    return U ?? b(A);
  };
  return async (k) => {
    let {
      url: A,
      method: U,
      data: W,
      signal: ie,
      cancelToken: ce,
      timeout: oe,
      onDownloadProgress: Q,
      onUploadProgress: K,
      responseType: J,
      headers: pe,
      withCredentials: se = "same-origin",
      fetchOptions: re,
      maxContentLength: j,
      maxBodyLength: D,
      maxRedirects: z
    } = Jr(k);
    const be = c.isNumber(j) && j > -1, de = c.isNumber(D) && D > -1, De = (Z) => c.hasOwnProp(k, Z) ? k[Z] : void 0;
    let ue = o || fetch;
    J = J ? (J + "").toLowerCase() : "text";
    let he = vi(
      [ie, ce && ce.toAbortSignal()],
      oe
    ), ne = null;
    const ge = he && he.unsubscribe && (() => {
      he.unsubscribe();
    });
    let Te, Ae = null;
    const je = () => new q(
      "Request body larger than maxBodyLength limit",
      q.ERR_BAD_REQUEST,
      k,
      ne
    );
    try {
      let Z;
      const Ee = De("auth");
      if (Ee) {
        const L = c.getSafeProp(Ee, "username") || "", ee = c.getSafeProp(Ee, "password") || "";
        Z = {
          username: L,
          password: ee
        };
      }
      if (Ai(A)) {
        const L = new URL(A, Be.origin);
        if (!Z && (L.username || L.password)) {
          const ee = hr(L.username), fe = hr(L.password);
          Z = {
            username: ee,
            password: fe
          };
        }
        (L.username || L.password) && (L.username = "", L.password = "", A = L.href);
      }
      if (Z && (pe.delete("authorization"), pe.set(
        "Authorization",
        "Basic " + btoa($i((Z.username || "") + ":" + (Z.password || "")))
      )), be && typeof A == "string" && A.startsWith("data:") && Ti(A) > j)
        throw new q(
          "maxContentLength size of " + j + " exceeded",
          q.ERR_BAD_RESPONSE,
          k,
          ne
        );
      if (de && U !== "get" && U !== "head") {
        const L = await b(W);
        if (typeof L == "number" && isFinite(L) && (Te = L, L > D))
          throw je();
      }
      const S = de && (c.isReadableStream(W) || c.isStream(W)), m = (L, ee, fe) => cr(
        L,
        mr,
        (ve) => {
          if (de && ve > D)
            throw Ae = je();
          ee && ee(ve);
        },
        fe
      );
      if (E && U !== "get" && U !== "head" && (K || S)) {
        if (Te = Te ?? await B(pe, W), Te !== 0 || S) {
          let L = new a(A, {
            method: "POST",
            body: W,
            duplex: "half"
          }), ee;
          if (c.isFormData(W) && (ee = L.headers.get("content-type")) && pe.setContentType(ee), L.body) {
            const [fe, ve] = K && sr(
              Te,
              Qt(lr(K))
            ) || [];
            W = m(L.body, fe, ve);
          }
        }
      } else if (S && !l && f && U !== "get" && U !== "head")
        W = m(W);
      else if (S && l && !E && U !== "get" && U !== "head")
        throw new q(
          "Stream request bodies are not supported by the current fetch implementation",
          q.ERR_NOT_SUPPORT,
          k,
          ne
        );
      c.isString(se) || (se = se ? "include" : "omit");
      const F = l && "credentials" in a.prototype;
      if (c.isFormData(W)) {
        const L = pe.getContentType();
        L && /^multipart\/form-data/i.test(L) && !/boundary=/i.test(L) && pe.delete("content-type");
      }
      pe.set("User-Agent", "axios/" + Bn, !1);
      const u = re == null ? re : Object.assign(/* @__PURE__ */ Object.create(null), re);
      u && (delete u.body, delete u.headers, delete u.method, delete u.signal, delete u.duplex, delete u.credentials);
      const T = Object.assign(/* @__PURE__ */ Object.create(null), u, {
        signal: he,
        method: U.toUpperCase(),
        headers: Fr(pe.normalize()),
        body: W,
        duplex: "half",
        credentials: F ? se : void 0
      });
      l && (c.forEach(Pi, (L, ee) => {
        T[ee] === void 0 && (T[ee] = L);
      }), T.signal === void 0 && (T.signal = null), T.body === void 0 && (T.body = null)), z === 0 && (T.redirect = "manual", u && (u.redirect = "manual")), ne = l && new a(A, T);
      let y = await (l ? ue(ne, u) : ue(A, T));
      const M = Ge.from(y.headers);
      if (be) {
        const L = c.toFiniteNumber(M.getContentLength());
        if (L != null && L > j)
          throw new q(
            "maxContentLength size of " + j + " exceeded",
            q.ERR_BAD_RESPONSE,
            k,
            ne
          );
      }
      const V = R && (J === "stream" || J === "response");
      if (R && y.body && (Q || be || V && ge)) {
        const L = {};
        ["status", "statusText", "headers"].forEach((st) => {
          L[st] = y[st];
        });
        const ee = c.toFiniteNumber(M.getContentLength()), [fe, ve] = Q && sr(
          ee,
          Qt(lr(Q), !0)
        ) || [];
        let le = 0;
        const We = (st) => {
          if (be && (le = st, le > j))
            throw new q(
              "maxContentLength size of " + j + " exceeded",
              q.ERR_BAD_RESPONSE,
              k,
              ne
            );
          fe && fe(st);
        };
        y = new i(
          cr(y.body, mr, We, () => {
            ve && ve(), ge && ge();
          }),
          L
        );
      }
      J = J || "text";
      let N = await $[c.findKey($, J) || "text"](
        y,
        k
      );
      if (be && !R && !V) {
        let L;
        if (N != null && (typeof N.byteLength == "number" ? L = N.byteLength : typeof N.size == "number" ? L = N.size : typeof N == "string" && (L = typeof r == "function" ? new r().encode(N).byteLength : N.length)), typeof L == "number" && L > j)
          throw new q(
            "maxContentLength size of " + j + " exceeded",
            q.ERR_BAD_RESPONSE,
            k,
            ne
          );
      }
      return !V && ge && ge(), await new Promise((L, ee) => {
        Gr(L, ee, {
          data: N,
          headers: Ge.from(y.headers),
          status: y.status,
          statusText: y.statusText,
          config: k,
          request: ne
        });
      });
    } catch (Z) {
      if (ge && ge(), he && he.aborted && he.reason instanceof q) {
        const Ee = he.reason;
        throw Ee.config = k, ne && (Ee.request = ne), Z !== Ee && Object.defineProperty(Ee, "cause", {
          __proto__: null,
          value: Z,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), Ee;
      }
      if (Ae)
        throw ne && !Ae.request && (Ae.request = ne), Ae;
      if (Z instanceof q)
        throw ne && !Z.request && (Z.request = ne), Z;
      if (Z && Z.name === "TypeError" && /Load failed|fetch/i.test(Z.message)) {
        const Ee = new q(
          "Network Error",
          q.ERR_NETWORK,
          k,
          ne,
          Z && Z.response
        );
        throw Object.defineProperty(Ee, "cause", {
          __proto__: null,
          value: Z.cause || Z,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), Ee;
      }
      throw q.from(Z, Z && Z.code, k, ne, Z && Z.response);
    }
  };
}, Ni = /* @__PURE__ */ new Map(), Xr = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: o } = t, a = [r, o, n];
  let i = a.length, s = i, l, g, f = Ni;
  for (; s--; )
    l = a[s], g = f.get(l), g === void 0 && f.set(l, g = s ? /* @__PURE__ */ new Map() : Li(t)), f = g;
  return g;
};
Xr();
const Un = {
  http: Ia,
  xhr: bi,
  fetch: {
    get: Xr
  }
};
c.forEach(Un, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const wr = (e) => `- ${e}`, Fi = (e) => c.isFunction(e) || e === null || e === !1;
function ji(e, t) {
  e = c.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const a = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let s;
    if (o = r, !Fi(r) && (o = Un[(s = String(r)).toLowerCase()], o === void 0))
      throw new q(`Unknown adapter '${s}'`);
    if (o && (c.isFunction(o) || (o = o.get(t))))
      break;
    a[s || "#" + i] = o;
  }
  if (!o) {
    const i = Object.entries(a).map(
      ([l, g]) => `adapter ${l} ` + (g === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let s = n ? i.length > 1 ? `since :
` + i.map(wr).join(`
`) : " " + wr(i[0]) : "as no adapter specified";
    throw new q(
      "There is no suitable adapter to dispatch the request " + s,
      q.ERR_NOT_SUPPORT
    );
  }
  return o;
}
const Zr = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: ji,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Un
};
function pn(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Mt(null, e);
}
function fn(e) {
  const t = c.toSafeFlatObject(e);
  return pn(t), t.headers = Ge.from(c.getSafeProp(t, "headers")), t.data = un.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", !1), Zr.getAdapter(t.adapter || jt.adapter, t)(t).then(
    function(o) {
      pn(t), t.response = o;
      try {
        o.data = un.call(t, t.transformResponse, o);
      } finally {
        delete t.response;
      }
      return o.headers = Ge.from(o.headers), o;
    },
    function(o) {
      if (!Vr(o) && (pn(t), o && o.response)) {
        t.response = o.response;
        try {
          o.response.data = un.call(
            t,
            t.transformResponse,
            o.response
          );
        } finally {
          delete t.response;
        }
        o.response.headers = Ge.from(o.response.headers);
      }
      return Promise.reject(o);
    }
  );
}
const en = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  en[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const yr = {};
en.transitional = function(t, n, r) {
  function o(a, i) {
    return "[Axios v" + Bn + "] Transitional option '" + a + "'" + i + (r ? ". " + r : "");
  }
  return (a, i, s) => {
    if (t === !1)
      throw new q(
        o(i, " has been removed" + (n ? " in " + n : "")),
        q.ERR_DEPRECATED
      );
    return n && !yr[i] && (yr[i] = !0, console.warn(
      o(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(a, i, s) : !0;
  };
};
en.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function Mi(e, t, n) {
  if (typeof e != "object" || e === null)
    throw new q("options must be an object", q.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let o = r.length;
  for (; o-- > 0; ) {
    const a = r[o], i = Object.prototype.hasOwnProperty.call(t, a) ? t[a] : void 0;
    if (i) {
      const s = e[a], l = s === void 0 || i(s, a, e);
      if (l !== !0)
        throw new q(
          "option " + a + " must be " + l,
          q.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new q("Unknown option " + a, q.ERR_BAD_OPTION);
  }
}
const Vt = {
  assertOptions: Mi,
  validators: en
}, Ve = Vt.validators;
let ht = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new ar(),
      response: new ar()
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
          let o = {};
          Error.captureStackTrace ? Error.captureStackTrace(o) : o = new Error();
          const a = o.stack;
          let i = "";
          if (typeof a == "string") {
            const s = a.indexOf(`
`);
            i = s === -1 ? "" : a.slice(s + 1);
          }
          if (!r.stack)
            r.stack = i;
          else if (i) {
            const s = i.indexOf(`
`), l = s === -1 ? -1 : i.indexOf(`
`, s + 1), g = l === -1 ? "" : i.slice(l + 1);
            String(r.stack).endsWith(g) || (r.stack += `
` + i);
          }
        } catch {
        }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = yt(this.defaults, n);
    const { transitional: r, paramsSerializer: o, headers: a } = n;
    r !== void 0 && Vt.assertOptions(
      r,
      {
        silentJSONParsing: Ve.transitional(Ve.boolean),
        forcedJSONParsing: Ve.transitional(Ve.boolean),
        clarifyTimeoutError: Ve.transitional(Ve.boolean),
        legacyInterceptorReqResOrdering: Ve.transitional(Ve.boolean),
        advertiseZstdAcceptEncoding: Ve.transitional(Ve.boolean),
        validateStatusUndefinedResolves: Ve.transitional(Ve.boolean)
      },
      !1
    ), o != null && (c.isFunction(o) ? n.paramsSerializer = {
      serialize: o
    } : Vt.assertOptions(
      o,
      {
        encode: Ve.function,
        serialize: Ve.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), Vt.assertOptions(
      n,
      {
        baseUrl: Ve.spelling("baseURL"),
        withXsrfToken: Ve.spelling("withXSRFToken")
      },
      !0
    ), n.method = (c.getSafeProp(n, "method") || c.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let i = a && c.merge(a.common, a[n.method]);
    a && c.forEach(Wr.concat("common"), ($) => {
      delete a[$];
    }), n.headers = Ge.concat(i, a);
    const s = [];
    let l = !0;
    this.interceptors.request.forEach(function(b) {
      if (typeof b.runWhen == "function" && b.runWhen(n) === !1)
        return;
      l = l && b.synchronous;
      const B = n.transitional || jn;
      B && B.legacyInterceptorReqResOrdering ? s.unshift(b.fulfilled, b.rejected) : s.push(b.fulfilled, b.rejected);
    });
    const g = [];
    this.interceptors.response.forEach(function(b) {
      g.push(b.fulfilled, b.rejected);
    });
    let f, _ = 0, E;
    if (!l) {
      const $ = [fn.bind(this), void 0];
      for ($.unshift(...s), $.push(...g), E = $.length, f = Promise.resolve(n); _ < E; )
        f = f.then($[_++], $[_++]);
      return f;
    }
    E = s.length;
    let R = n;
    for (; _ < E; ) {
      const $ = s[_++], b = s[_++];
      try {
        R = $ ? $(R) : R;
      } catch (B) {
        if (!b) {
          f = Promise.reject(B);
          break;
        }
        try {
          const k = b.call(this, B);
          c.isThenable(k) && (f = Promise.resolve(k).then(
            () => fn.call(this, R)
          ));
        } catch (k) {
          f = Promise.reject(k);
        }
        break;
      }
    }
    if (!f)
      try {
        f = fn.call(this, R);
      } catch ($) {
        f = Promise.reject($);
      }
    for (_ = 0, E = g.length; _ < E; )
      f = f.then(g[_++], g[_++]);
    return f;
  }
  getUri(t) {
    t = yt(this.defaults, t);
    const n = Qr(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return qr(n, t.params, t.paramsSerializer);
  }
};
c.forEach(["delete", "get", "head", "options"], function(t) {
  ht.prototype[t] = function(n, r) {
    return this.request(
      yt(r || {}, {
        method: t,
        url: n,
        data: r && c.hasOwnProp(r, "data") ? r.data : void 0
      })
    );
  };
});
c.forEach(["post", "put", "patch", "query"], function(t) {
  function n(r) {
    return function(a, i, s) {
      return this.request(
        yt(s || {}, {
          method: t,
          headers: r ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: a,
          data: i
        })
      );
    };
  }
  ht.prototype[t] = n(), t !== "query" && (ht.prototype[t + "Form"] = n(!0));
});
let Bi = class eo {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(a) {
      n = a;
    });
    const r = this;
    this.promise.then((o) => {
      if (!r._listeners) return;
      let a = r._listeners.length;
      for (; a-- > 0; )
        r._listeners[a](o);
      r._listeners = null;
    }), this.promise.then = (o) => {
      let a;
      const i = new Promise((s) => {
        r.subscribe(s), a = s;
      }).then(o);
      return i.cancel = function() {
        r.unsubscribe(a);
      }, i;
    }, t(function(a, i, s) {
      r.reason || (r.reason = new Mt(a, i, s), n(r.reason));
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
      token: new eo(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function Ui(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function qi(e) {
  return c.isObject(e) && e.isAxiosError === !0;
}
const Gt = {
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
Object.entries(Gt).forEach(([e, t]) => {
  Gt[t] === void 0 && (Gt[t] = e);
});
function to(e) {
  const t = new ht(e), n = Er(ht.prototype.request, t);
  return c.extend(n, ht.prototype, t, { allOwnKeys: !0 }), c.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(o) {
    return to(yt(e, o));
  }, n;
}
const Ne = to(jt);
Ne.Axios = ht;
Ne.CanceledError = Mt;
Ne.CancelToken = Bi;
Ne.isCancel = Vr;
Ne.VERSION = Bn;
Ne.toFormData = Zt;
Ne.AxiosError = q;
Ne.Cancel = Ne.CanceledError;
Ne.all = function(t) {
  return Promise.all(t);
};
Ne.spread = Ui;
Ne.isAxiosError = qi;
Ne.mergeConfig = yt;
Ne.AxiosHeaders = Ge;
Ne.formToJSON = (e) => zr(c.isHTMLForm(e) ? new FormData(e) : e);
Ne.getAdapter = Zr.getAdapter;
Ne.HttpStatusCode = Gt;
Ne.default = Ne;
const {
  Axios: Nu,
  AxiosError: Fu,
  CanceledError: ju,
  isCancel: Mu,
  CancelToken: Bu,
  VERSION: Uu,
  all: qu,
  Cancel: Iu,
  isAxiosError: Hu,
  spread: zu,
  toFormData: Wu,
  AxiosHeaders: Vu,
  HttpStatusCode: Gu,
  formToJSON: Yu,
  getAdapter: Qu,
  mergeConfig: Ju,
  create: Ku
} = Ne, tn = Ne.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function br() {
  const e = "csrftoken=", n = decodeURIComponent(document.cookie).split(";");
  for (let r of n)
    if (r = r.trim(), r.indexOf(e) === 0)
      return r.substring(e.length);
  return "";
}
tn.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
tn.interceptors.response.use(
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
function vr(e, t = {}) {
  const n = kn(e), r = me(null), o = me(null), a = me(!0), i = tn.get(n, {
    headers: t
  }).then((s) => (o.value = s.data, a.value = !1, { loading: a, backendError: r, responseData: o })).catch((s) => (r.value = s, a.value = !1, { loading: a, backendError: r, responseData: o }));
  return {
    loading: a,
    backendError: r,
    responseData: o,
    then: (s, l) => i.then(s, l)
  };
}
function On(e, t, n = {}) {
  const r = kn(e), o = me(null), a = me(null), i = me(!0), s = tn.post(r, kn(t), {
    headers: n
  }).then((l) => (a.value = l.data, i.value = !1, { loading: i, backendError: o, responseData: a })).catch((l) => (o.value = l, i.value = !1, { loading: i, backendError: o, responseData: a }));
  return {
    loading: i,
    backendError: o,
    responseData: a,
    then: (l, g) => s.then(l, g)
  };
}
const _t = {
  async wspost(e, t, n = {}) {
    const r = {
      Authorization: "Bearer " + window.service_token
    }, { loading: o, backendError: a, responseData: i } = await On(
      window.service_url + e,
      t,
      { ...r, ...n }
    );
    if (a.value)
      throw new Error(a.value);
    return { loading: o, responseData: i };
  },
  async wsget(e, t = {}) {
    const n = {
      Authorization: "Bearer " + window.service_token
    }, { loading: r, backendError: o, responseData: a } = await vr(
      window.service_url + e,
      { ...n, ...t }
    );
    if (o.value)
      throw new Error(o.value);
    return { loading: r, responseData: a };
  },
  async post(e, t, n = {}) {
    const r = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": br(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: o, backendError: a, responseData: i } = await On(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      t,
      { ...r, ...n }
    );
    if (a.value)
      throw new Error(a.value);
    return { loading: o, responseData: i };
  },
  async get(e, t = {}) {
    const n = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": br(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: r, backendError: o, responseData: a } = await vr(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      { ...n, ...t }
    );
    if (o.value)
      throw new Error(o.value);
    return { loading: r, responseData: a };
  }
}, Ii = {
  async getOperationplanDetails(e) {
    return _t.get("operationplan/?reference=" + encodeURIComponent(e.reference), {});
  },
  async getOperationplanDetailsBatch(e) {
    const t = e.map((n) => "reference=" + encodeURIComponent(n)).join("&");
    return _t.get("operationplan/?" + t, {});
  },
  async postToEngine(e) {
    const t = {
      Authorization: "Bearer " + window.service_token
    }, { backendError: n } = await On(
      (window.svc_url || window.service_url) + "operationplan/",
      e,
      t
    );
    if (n.value)
      throw new Error(n.value);
  },
  async postOperationplanDetails(e) {
    return _t.wspost("operationplan/", e);
  },
  async exportToERP(e) {
    return _t.post("erp/upload/", JSON.stringify(e));
  },
  async getKanbanData(e) {
    const t = new URLSearchParams(e).toString(), n = (location.pathname.startsWith(window.url_prefix) ? location.pathname.substring(window.url_prefix.length) : location.pathname) + "?" + t;
    return _t.get(n.startsWith("/") ? n.substring(1) : n, {});
  },
  async getCalendarData(e) {
    return _t.get(e, {});
  }
};
function mn(e, t) {
  const n = { key: e, fallback: t };
  return document.dispatchEvent(new CustomEvent("preferences:get", { detail: n })), n.value;
}
function hn(e) {
  document.dispatchEvent(new CustomEvent("preferences:set", { detail: { patch: e } }));
}
const Hi = 864e5;
function nn() {
  return typeof window < "u" ? window.moment : void 0;
}
function Dt(e) {
  const t = nn();
  if (!t) return null;
  const n = t(e);
  return typeof n.locale == "function" ? n.locale("en") : n;
}
function Jt(e) {
  return String(e).padStart(2, "0");
}
function kr(e) {
  const t = nn();
  return t ? t(e).format("YYYY-MM-DD HH:MM:SS") : `${e.getFullYear()}-${Jt(e.getMonth() + 1)}-${Jt(e.getDate())} 00:00:00`;
}
function xt(e) {
  const t = new Date(e);
  return t.setHours(0, 0, 0, 0), t;
}
function dt(e, t) {
  return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function gn(e) {
  return `${e.getFullYear()}-${Jt(e.getMonth() + 1)}-${Jt(e.getDate())}`;
}
const zi = {
  calendarmonth: { months: 1 },
  calendarweek: { days: 7 },
  calendarday: { days: 1 }
};
function Wi(e, t, n) {
  const r = zi[e] || { days: 1 }, o = new Date(t), a = o.getFullYear() + n * (r.years || 0), i = o.getMonth() + n * (r.months || 0), s = o.getDate() + n * (r.days || 0);
  if (o.setFullYear(a, i, s), e === "calendarmonth") {
    const l = new Date(a, i + 1, 1);
    if (l.getTime() <= o.getTime())
      return new Date(l - Hi);
  }
  return o;
}
function Vi(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = new Date(t, n, 1), o = 1 - r.getDay(), a = o > 0 ? 7 - o : -o, i = new Date(r);
  a > 0 && i.setDate(-a + 1);
  const s = new Date(i);
  return s.setDate(s.getDate() + 42), { start: i, end: s };
}
function Gi(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate(), o = e.getDay(), a = new Date(t, n, r - o), i = new Date(t, n, r - o + 7);
  return { start: a, end: i };
}
function Yi(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate();
  return { start: new Date(t, n, r), end: new Date(t, n, r + 1) };
}
function Qi(e, t) {
  return e === "calendarmonth" ? Vi(t) : e === "calendarweek" ? Gi(t) : Yi(t);
}
function wn(e, t) {
  const n = new Array(t), r = new Date(e);
  r.setHours(12);
  let o = 0;
  for (; o < t; )
    n[o++] = new Date(r), r.setDate(r.getDate() + 1);
  return n;
}
function Ji(e) {
  const t = new Date(e.getFullYear(), 0, 1).getDay(), n = new Date(e.getFullYear(), 0, (t <= 4 ? 5 : 12) - t), o = new Date(e.getFullYear(), e.getMonth(), e.getDate() + (4 - e.getDay())) - n;
  return 1 + Math.round(o / 6048e5);
}
function Ki(e) {
  const t = e.start, n = t.getDate(), r = (t.getMonth() + (n !== 1 ? 1 : 0)) % 12, o = t.getFullYear() + (n !== 1 && r === 0 ? 1 : 0), a = new Date(o, r, 1), i = Dt(a);
  return i ? i.format("MMMM YYYY") : a.toDateString();
}
function Xi(e) {
  const t = new Date(e), n = new Date(t.getFullYear(), 0, 1), r = new Date(t.getFullYear(), t.getMonth(), t.getDate() + (4 - t.getDay()));
  return 1 + Math.round((r - n) / 6048e5);
}
function Zi(e) {
  const t = Dt(e.start);
  return `${t ? t.format("MMMM YYYY") : e.start.toDateString()}, Week ${Xi(e.start)}`;
}
function es(e) {
  const t = Dt(e.start);
  return t ? t.format("MMMM DD, YYYY") : e.start.toDateString();
}
function ts(e, t) {
  return e === "calendarmonth" ? Ki(t) : e === "calendarweek" ? Zi(t) : es(t);
}
function ns(e) {
  const t = Dt(e);
  return t ? t.format("ddd") : e.toDateString().slice(0, 3);
}
function rs(e) {
  const t = Dt(e);
  return t ? t.format("D") : String(e.getDate());
}
function os(e) {
  const t = Dt(e);
  return t ? t.format("ddd D") : e.toDateString();
}
function no(e) {
  if (!e) return "";
  const t = nn();
  return t ? t(e).format(window.dateformat || "YYYY-MM-DD") : new Date(e).toLocaleDateString();
}
function as(e) {
  if (!e) return "";
  const t = nn();
  if (!t) return new Date(e).toLocaleString();
  const n = t(e);
  return n.year() > 1971 ? n.format(window.datetimeformat || "YYYY-MM-DD HH:mm:ss") : "";
}
function Dn(e, t = 6) {
  if (e == null || e === "") return "";
  const n = typeof window < "u" ? window.grid : void 0;
  if (n && typeof n.formatNumber == "function") return n.formatNumber(e, t);
  const r = Number(e);
  return Number.isNaN(r) ? String(e) : String(r);
}
function is(e) {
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
      return ["rgba(0,128,0,0.5)", -n + " " + Ht("days early")];
    if (n === 0)
      return ["rgba(0,128,0,0.5)", Ht("on time")];
    if (n > 0)
      return t > 100 || t < 0 ? ["rgba(255,0,0,0.5)", n + " " + Ht("days late")] : ["rgba(255," + Math.round(t / 100 * 255) + ",0,0.5)", n + " " + Ht("days late")];
  }
  return [void 0, ""];
}
function Ht(e) {
  try {
    if (typeof window < "u" && typeof window.gettext == "function") return window.gettext(e);
  } catch {
  }
  return e;
}
function bt(e) {
  return e.startdate || e.operationplan__startdate || null;
}
function Kt(e) {
  return e.enddate || e.operationplan__enddate || null;
}
function ss(e, t) {
  const n = bt(e);
  if (!n) return !1;
  const r = new Date(n);
  return t instanceof Date ? dt(r, t) : dt(r, t.date);
}
function ls(e, t) {
  let n = Kt(e);
  if (!n) return !1;
  n = new Date(n);
  const r = bt(e);
  return r && n > new Date(r) && (n = new Date(n - 1)), t instanceof Date ? dt(n, t) : dt(n, t.date);
}
function ds(e, t, n, r = null) {
  const o = t instanceof Date ? t : t.date, a = bt(e), i = Kt(e), s = () => {
    if (!i) return null;
    const l = new Date(i);
    return a && l > new Date(a) ? new Date(l - 1) : l;
  };
  switch (n) {
    case "start":
      return a ? dt(new Date(a), o) : !1;
    case "end": {
      const l = s();
      return l ? dt(l, o) : !1;
    }
    case "start_end": {
      const l = s();
      return (a ? dt(new Date(a), o) : !1) || (l ? dt(l, o) : !1);
    }
    case "duration": {
      const l = r && r.start ? new Date(r.start) : null, g = a ? new Date(a) : l ? new Date(l) : null;
      if (!g) return !1;
      const f = l && g < l ? new Date(l) : g, _ = i ? new Date(i) : new Date(g);
      let E = _;
      _ > g && (E = new Date(_.getTime() - 1));
      const R = xt(f), $ = xt(E), b = xt(new Date(o));
      return b.getTime() >= R.getTime() && b.getTime() <= $.getTime();
    }
    default:
      return !0;
  }
}
function us(e, t) {
  const n = bt(e) ? new Date(bt(e)) : null, r = Kt(e) ? new Date(Kt(e)) : null, o = t.start, a = t.end;
  return !((r || n) <= o || (n || r) >= a);
}
function cs(e, t) {
  const n = bt(e), r = bt(t);
  return (n ? new Date(n).getTime() : 0) - (r ? new Date(r).getTime() : 0);
}
const ps = ["value"], fs = ["value"], ms = ["value"], hs = ["value"], gs = { key: 1 }, Xe = {
  __name: "CardField",
  props: {
    opplan: { type: Object, required: !0 },
    field: { type: String, required: !0 },
    kind: { type: String, default: "quantity" },
    editable: { type: Boolean, default: !1 },
    changeCard: { type: Function, required: !0 }
  },
  setup(e) {
    const t = e, n = me(void 0), r = xe(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__" + t.field) ? "operationplan__" + t.field : t.field
    ), o = xe(() => !!t.opplan.selected), a = xe(
      () => !!(t.opplan.__dirty && t.opplan.__dirty[r.value])
    ), i = xe(() => t.opplan[r.value]), s = xe(() => t.kind !== "remark" ? !0 : !!(i.value || t.editable && o.value)), l = xe(() => t.kind === "quantity" ? Dn(i.value !== void 0 ? i.value : 0) : t.kind === "datetime" ? as(i.value) : no(i.value));
    function g(E) {
      return String(E).padStart(2, "0");
    }
    function f(E) {
      if (!E) return "";
      const R = new Date(E);
      if (Number.isNaN(R.getTime())) return "";
      const $ = `${R.getFullYear()}-${g(R.getMonth() + 1)}-${g(R.getDate())}`;
      return t.kind === "date" ? $ : `${$}T${g(R.getHours())}:${g(R.getMinutes())}`;
    }
    function _(E) {
      t.changeCard(t.opplan, r.value, n.value, E);
    }
    return (E, R) => s.value ? (v(), x("p", {
      key: 0,
      class: Le({ dirty: a.value })
    }, [
      e.editable && o.value ? (v(), x(Ce, { key: 0 }, [
        e.kind === "quantity" ? (v(), x("input", {
          key: 0,
          class: "form-control",
          type: "number",
          step: "0",
          min: "0",
          value: i.value,
          onFocus: R[0] || (R[0] = ($) => n.value = i.value),
          onChange: R[1] || (R[1] = ($) => _($.target.value))
        }, null, 40, ps)) : e.kind === "date" ? (v(), x("input", {
          key: 1,
          class: "form-control",
          type: "date",
          value: f(i.value),
          onFocus: R[2] || (R[2] = ($) => n.value = i.value),
          onChange: R[3] || (R[3] = ($) => _($.target.value))
        }, null, 40, fs)) : e.kind === "datetime" ? (v(), x("input", {
          key: 2,
          class: "form-control",
          type: "datetime-local",
          value: f(i.value),
          onFocus: R[4] || (R[4] = ($) => n.value = i.value),
          onChange: R[5] || (R[5] = ($) => _($.target.value))
        }, null, 40, ms)) : (v(), x("input", {
          key: 3,
          class: "form-control",
          value: i.value,
          onFocus: R[6] || (R[6] = ($) => n.value = i.value),
          onChange: R[7] || (R[7] = ($) => _($.target.value))
        }, null, 40, hs))
      ], 64)) : (v(), x("span", gs, H(l.value), 1))
    ], 2)) : te("", !0);
  }
}, ws = ["data-reference", "draggable"], ys = { key: 0 }, bs = {
  key: 0,
  class: "badge bg-danger float-end"
}, vs = {
  key: 1,
  class: "fa fa-step-backward"
}, ks = ["title"], _s = {
  key: 2,
  class: "fa fa-step-forward"
}, xs = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Ss = ["title", "onClick"], Es = ["title", "onClick"], Os = ["href"], Ds = { key: 0 }, Rs = ["href"], Cs = ["href"], Ts = { key: 1 }, Ps = {
  key: 0,
  class: "badge bg-danger float-end"
}, $s = {
  key: 1,
  class: "fa fa-step-backward"
}, As = ["title"], Ls = {
  key: 2,
  class: "fa fa-step-forward"
}, Ns = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Fs = ["title", "onClick"], js = ["title", "onClick"], Ms = ["href"], Bs = { key: 0 }, Us = ["href"], qs = ["href"], Is = { key: 2 }, Hs = {
  key: 0,
  class: "badge bg-danger float-end"
}, zs = {
  key: 1,
  class: "fa fa-step-backward"
}, Ws = ["title"], Vs = {
  key: 2,
  class: "fa fa-step-forward"
}, Gs = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Ys = ["title", "onClick"], Qs = ["title", "onClick"], Js = { key: 0 }, Ks = ["href"], Xs = { key: 1 }, Zs = ["href"], el = { key: 2 }, tl = {
  key: 3,
  "data-no-drag": ""
}, nl = ["title"], rl = ["href"], ol = { key: 0 }, al = {
  key: 4,
  "data-no-drag": ""
}, il = ["title"], sl = { key: 0 }, ll = ["href"], dl = { key: 1 }, ul = ["href"], yn = {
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
    const t = e, n = ["proposed", "approved", "confirmed", "completed", "closed"], r = xe(() => t.opplan.type || t.opplan.operationplan__type), o = xe(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__status")
    ), a = xe(() => t.editable && !!t.opplan.selected);
    function i($) {
      return X($);
    }
    function s($, b) {
      return ss($, b);
    }
    function l($, b) {
      return ls($, b);
    }
    function g($) {
      switch ($) {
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
    const f = xe(() => g(t.opplan.status || t.opplan.operationplan__status));
    function _($) {
      return typeof window < "u" && typeof window.admin_escape == "function" ? window.admin_escape($) : encodeURIComponent($ ?? "");
    }
    function E($, b) {
      return `${typeof window < "u" && window.url_prefix || ""}/detail/input/${$}/${_(b)}/`;
    }
    function R($, b, B) {
      t.changeCard(t.opplan, $, b, B);
    }
    return ($, b) => (v(), x("div", {
      class: Le(["card", {
        "calendar-event-inner": (e.mode === "calendarweek" || e.mode === "calendarday") && e.calendarmode === "duration",
        active: !!e.opplan.selected,
        dirty: !!e.opplan.dirty
      }]),
      style: ft({ "overflow-y": "hidden", "background-color": e.opplan.color }),
      "data-reference": e.opplan.id || e.opplan.reference,
      draggable: e.editable
    }, [
      r.value === "PO" ? (v(), x("div", ys, [
        d("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (v(), x("span", bs, H(i("unsaved")), 1)) : te("", !0),
          s(e.opplan, e.dt) ? (v(), x("i", vs)) : te("", !0),
          b[11] || (b[11] = ae("  ", -1)),
          d("i", {
            class: "fa fa-shopping-cart",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Purchase Order")
          }, null, 8, ks),
          b[12] || (b[12] = ae("  ", -1)),
          d("strong", null, H(e.opplan.operationplan__reference || e.opplan.reference), 1),
          b[13] || (b[13] = ae("  ", -1)),
          l(e.opplan, e.dt) ? (v(), x("i", _s)) : te("", !0),
          b[14] || (b[14] = ae("  ", -1)),
          a.value ? te("", !0) : (v(), x("i", {
            key: 3,
            class: Le(f.value),
            "aria-hidden": "true"
          }, null, 2)),
          a.value ? (v(), x("span", xs, [
            (v(), x(Ce, null, ze(n, (B) => (v(), x(Ce, { key: B }, [
              o.value ? (v(), x("button", {
                key: 1,
                type: "button",
                class: Le(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === B }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(B),
                onClick: $e((k) => R("operationplan__status", e.opplan.operationplan__status, B), ["stop"])
              }, [
                d("i", {
                  class: Le(g(B))
                }, null, 2)
              ], 10, Es)) : (v(), x("button", {
                key: 0,
                type: "button",
                class: Le(["btn btn-sm btn-primary", { active: e.opplan.status === B }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(B),
                onClick: $e((k) => R("status", e.opplan.status, B), ["stop"])
              }, [
                d("i", {
                  class: Le(g(B))
                }, null, 2)
              ], 10, Ss))
            ], 64))), 64))
          ])) : te("", !0)
        ]),
        d("p", null, [
          ae(H(e.opplan.item__name || e.opplan.item) + "  ", 1),
          d("a", {
            href: E("item", e.opplan.item__name || e.opplan.item),
            onClick: b[0] || (b[0] = $e(() => {
            }, ["stop"]))
          }, [...b[15] || (b[15] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Os)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), x("p", Ds, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, [
          ae(H(e.opplan.location) + "  ", 1),
          d("a", {
            href: E("location", e.opplan.location),
            onClick: b[1] || (b[1] = $e(() => {
            }, ["stop"]))
          }, [...b[16] || (b[16] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Rs)
        ]),
        d("p", null, [
          ae(H(e.opplan.operationplan__supplier || e.opplan.supplier) + "  ", 1),
          d("a", {
            href: E("supplier", e.opplan.supplier),
            onClick: b[2] || (b[2] = $e(() => {
            }, ["stop"]))
          }, [...b[17] || (b[17] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Cs)
        ]),
        He(Xe, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        He(Xe, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        He(Xe, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        He(Xe, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "DO" ? (v(), x("div", Ts, [
        d("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (v(), x("span", Ps, H(i("unsaved")), 1)) : te("", !0),
          s(e.opplan, e.dt) ? (v(), x("i", $s)) : te("", !0),
          b[18] || (b[18] = ae("  ", -1)),
          d("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Distribution Order")
          }, null, 8, As),
          b[19] || (b[19] = ae("  ", -1)),
          d("strong", null, H(e.opplan.operationplan__reference || e.opplan.reference), 1),
          b[20] || (b[20] = ae("  ", -1)),
          l(e.opplan, e.dt) ? (v(), x("i", Ls)) : te("", !0),
          b[21] || (b[21] = ae("  ", -1)),
          a.value ? te("", !0) : (v(), x("i", {
            key: 3,
            class: Le(f.value),
            "aria-hidden": "true"
          }, null, 2)),
          a.value ? (v(), x("span", Ns, [
            (v(), x(Ce, null, ze(n, (B) => (v(), x(Ce, { key: B }, [
              o.value ? (v(), x("button", {
                key: 1,
                type: "button",
                class: Le(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === B }]),
                title: i(B),
                onClick: $e((k) => R("operationplan__status", e.opplan.operationplan__status, B), ["stop"])
              }, [
                d("i", {
                  class: Le(g(B))
                }, null, 2)
              ], 10, js)) : (v(), x("button", {
                key: 0,
                type: "button",
                class: Le(["btn btn-sm btn-primary", { active: e.opplan.status === B }]),
                title: i(B),
                onClick: $e((k) => R("status", e.opplan.status, B), ["stop"])
              }, [
                d("i", {
                  class: Le(g(B))
                }, null, 2)
              ], 10, Fs))
            ], 64))), 64))
          ])) : te("", !0)
        ]),
        d("p", null, [
          ae(H(e.opplan.item__name || e.opplan.item) + "  ", 1),
          d("a", {
            href: E("item", e.opplan.item__name || e.opplan.item),
            onClick: b[3] || (b[3] = $e(() => {
            }, ["stop"]))
          }, [...b[22] || (b[22] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ms)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), x("p", Bs, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, [
          ae(H(e.opplan.operationplan__origin || e.opplan.origin) + "  ", 1),
          d("a", {
            href: E("location", e.opplan.operationplan__origin || e.opplan.origin),
            onClick: b[4] || (b[4] = $e(() => {
            }, ["stop"]))
          }, [...b[23] || (b[23] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Us)
        ]),
        d("p", null, [
          ae(H(e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location) + "  ", 1),
          d("a", {
            href: E("location", e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location),
            onClick: b[5] || (b[5] = $e(() => {
            }, ["stop"]))
          }, [...b[24] || (b[24] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, qs)
        ]),
        He(Xe, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        He(Xe, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        He(Xe, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        He(Xe, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "MO" || r.value === "WO" ? (v(), x("div", Is, [
        d("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (v(), x("span", Hs, H(i("unsaved")), 1)) : te("", !0),
          s(e.opplan, e.dt) ? (v(), x("i", zs)) : te("", !0),
          b[25] || (b[25] = ae("  ", -1)),
          d("i", {
            class: "fa fa-wrench",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Manufacturing Order")
          }, null, 8, Ws),
          b[26] || (b[26] = ae("  ", -1)),
          d("strong", null, H(e.opplan.operationplan__reference || e.opplan.reference), 1),
          b[27] || (b[27] = ae("  ", -1)),
          l(e.opplan, e.dt) ? (v(), x("i", Vs)) : te("", !0),
          b[28] || (b[28] = ae("  ", -1)),
          a.value ? te("", !0) : (v(), x("i", {
            key: 3,
            class: Le(f.value),
            "aria-hidden": "true"
          }, null, 2)),
          a.value ? (v(), x("span", Gs, [
            (v(), x(Ce, null, ze(n, (B) => (v(), x(Ce, { key: B }, [
              o.value ? (v(), x("button", {
                key: 1,
                type: "button",
                class: Le(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === B }]),
                title: i(B),
                onClick: $e((k) => R("operationplan__status", e.opplan.operationplan__status, B), ["stop"])
              }, [
                d("i", {
                  class: Le(g(B))
                }, null, 2)
              ], 10, Qs)) : (v(), x("button", {
                key: 0,
                type: "button",
                class: Le(["btn btn-sm btn-primary", { active: e.opplan.status === B }]),
                title: i(B),
                onClick: $e((k) => R("status", e.opplan.status, B), ["stop"])
              }, [
                d("i", {
                  class: Le(g(B))
                }, null, 2)
              ], 10, Ys))
            ], 64))), 64))
          ])) : te("", !0)
        ]),
        e.opplan.item__name || e.opplan.operationplan__item__name ? (v(), x("p", Js, [
          ae(H(e.opplan.item__name || e.opplan.operationplan__item__name) + "  ", 1),
          d("a", {
            href: E("item", e.opplan.item__name || e.opplan.operationplan__item__name),
            onClick: b[6] || (b[6] = $e(() => {
            }, ["stop"]))
          }, [...b[29] || (b[29] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ks)
        ])) : te("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), x("p", Xs, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, [
          ae(H(e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation) + "  ", 1),
          d("a", {
            href: E("operation", e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation),
            onClick: b[7] || (b[7] = $e(() => {
            }, ["stop"]))
          }, [...b[30] || (b[30] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Zs)
        ]),
        e.opplan.operation__description || e.opplan.operationplan__operation__description ? (v(), x("p", el, H(e.opplan.operation__description || e.opplan.operationplan__operation__description) + "  ", 1)) : te("", !0),
        He(Xe, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        He(Xe, {
          field: "quantity_completed",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        He(Xe, {
          field: "startdate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        He(Xe, {
          field: "enddate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        He(Xe, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "STCK" ? (v(), x("div", tl, [
        d("p", null, [
          d("i", {
            class: "fa fa-box",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Stock")
          }, null, 8, nl),
          b[32] || (b[32] = ae("  ", -1)),
          d("strong", null, H(e.opplan.item__name) + " @ " + H(e.opplan.location), 1),
          b[33] || (b[33] = ae("  ", -1)),
          d("a", {
            href: E("buffer", (e.opplan.item__name || e.opplan.item) + " @ " + e.opplan.location),
            onClick: b[8] || (b[8] = $e(() => {
            }, ["stop"]))
          }, [...b[31] || (b[31] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, rl)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), x("p", ol, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, H(C(Dn)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : r.value === "DLVR" ? (v(), x("div", al, [
        d("p", null, [
          d("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Delivery")
          }, null, 8, il),
          b[34] || (b[34] = ae("  ", -1)),
          d("strong", null, H(e.opplan.demands && e.opplan.demands[0] ? e.opplan.demands[0][1] : ""), 1)
        ]),
        e.opplan.item__name ? (v(), x("p", sl, [
          ae(H(e.opplan.item) + "  ", 1),
          d("a", {
            href: E("item", e.opplan.item__name),
            onClick: b[9] || (b[9] = $e(() => {
            }, ["stop"]))
          }, [...b[35] || (b[35] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, ll)
        ])) : te("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), x("p", dl, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, [
          ae(H(e.opplan.location) + "  ", 1),
          d("a", {
            href: E("location", e.opplan.location),
            onClick: b[10] || (b[10] = $e(() => {
            }, ["stop"]))
          }, [...b[36] || (b[36] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, ul)
        ]),
        d("p", null, H(C(no)(e.opplan.operationplan__enddate || e.opplan.enddate)), 1),
        d("p", null, H(C(Dn)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : te("", !0)
    ], 14, ws));
  }
}, cl = {
  key: 0,
  class: "text-center mt-3"
}, pl = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, fl = { key: 2 }, ml = { class: "row calendar-navbar" }, hl = { class: "col-auto me-auto ver-align-middle" }, gl = { key: 0 }, wl = {
  class: "dropdown-toggle form-control",
  style: { width: "auto" },
  type: "button",
  name: "grouping",
  "data-bs-toggle": "dropdown"
}, yl = {
  class: "dropdown-menu",
  "aria-labelledby": "grouping"
}, bl = ["onClick"], vl = { class: "col-1 hor-align-right ver-align-middle" }, kl = { class: "calendar-header col-2" }, _l = { class: "badge bg-primary" }, xl = {
  key: 0,
  style: { "font-size": "65%" }
}, Sl = { class: "col-1 alignleft ver-align-middle" }, El = { class: "col-auto ms-auto ver-align-middle" }, Ol = { class: "dropdown" }, Dl = {
  class: "form-control dropdown-toggle w-auto",
  type: "button",
  "aria-expanded": "false",
  name: "calmode",
  "data-bs-toggle": "dropdown"
}, Rl = {
  class: "dropdown-menu",
  "aria-labelledby": "calmode"
}, Cl = { key: 0 }, Tl = { class: "table table-bordered table-fixed monthview-datetable" }, Pl = {
  class: "calendar-week-column text-center",
  title: "week number"
}, $l = { class: "table table-bordered table-fixed monthview-datetable" }, Al = ["data-row"], Ll = ["rowspan"], Nl = { class: "calendar-week-column text-center" }, Fl = ["data-date", "onDrop"], jl = ["onClick", "onDragstart"], Ml = { key: 1 }, Bl = { class: "table table-bordered table-fixed weekview-header" }, Ul = { class: "table table-bordered table-fixed" }, ql = ["data-row"], Il = { key: 0 }, Hl = ["data-date", "onDrop"], zl = ["onClick", "onDragstart"], Wl = { key: 2 }, Vl = { class: "table table-bordered table-fixed" }, Gl = ["data-row"], Yl = { key: 0 }, Ql = ["data-date"], Jl = ["onClick"], Kl = {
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
    const t = e, n = xe(() => "calendar" + t.calendarMode), r = me(!0), o = me(null), a = me([]), i = me(0), s = me(null), l = me(se()), g = me(!0), f = me({}), _ = xe(() => Object.keys(f.value).length > 0), E = typeof window < "u" && window.preferences || {}, R = me(E.grouping ?? mn("grouping", null) ?? null), $ = me(E.groupingdir || mn("groupingdir", "asc") || "asc"), b = me(
      E.calendarmode || mn("calendarmode", null) || t.defaultCalendarmode || "duration"
    ), B = xe(() => ({
      start: X("View start events"),
      end: X("View end events"),
      start_end: X("View start and end events"),
      duration: X("View full duration")
    }));
    function k() {
      if (t.anchorDate) {
        const S = new Date(t.anchorDate);
        if (!Number.isNaN(S.getTime())) return xt(S);
      }
      if (typeof window < "u" && window.currentdate) {
        const S = new Date(window.currentdate);
        if (!Number.isNaN(S.getTime())) return xt(S);
      }
      return xt(/* @__PURE__ */ new Date());
    }
    const A = me(k()), U = xe(() => Qi(n.value, A.value)), W = xe(() => ts(n.value, U.value)), ie = xe(() => U.value.start), ce = xe(() => wn(U.value.start, 7).map((S) => ns(S))), oe = xe(
      () => wn(U.value.start, 7).map((S) => ({ date: S, key: gn(S), label: os(S) }))
    ), Q = xe(() => {
      const S = wn(U.value.start, 42), m = U.value.start, F = m.getDate(), u = (m.getMonth() + (F !== 1 ? 1 : 0)) % 12, T = S.map((M) => ({
        date: M,
        key: gn(M),
        label: rs(M),
        secondary: M.getMonth() !== u
      })), y = [];
      for (let M = 0; M < 6; M++) {
        const V = T.slice(M * 7, M * 7 + 7);
        y.push({ days: V, week: Ji(V[3].date) });
      }
      return y;
    }), K = xe(() => a.value.filter((S) => us(S, U.value))), J = xe(() => {
      if (!R.value) return ["dummy"];
      const S = [];
      for (const m of K.value) {
        const F = m[R.value];
        F !== void 0 && !S.includes(F) && S.push(F);
      }
      return $.value === "desc" ? S.sort().reverse() : S.sort();
    });
    function pe(S, m) {
      return S instanceof Date ? K.value.filter(
        (F) => (!R.value || (F[R.value] || "") === (m || "")) && ds(F, S, b.value, U.value)
      ).sort(cs) : [];
    }
    function se() {
      try {
        const S = document.createElement("div");
        S.style.visibility = "hidden", S.style.width = "100px", S.style.msOverflowStyle = "scrollbar", document.body.appendChild(S);
        const m = S.offsetWidth;
        S.style.overflow = "scroll";
        const F = document.createElement("div");
        F.style.width = "100%", S.appendChild(F);
        const u = F.offsetWidth;
        return S.parentNode.removeChild(S), m - u;
      } catch {
        return 0;
      }
    }
    function re(S) {
      if (t.height)
        return Math.max(150, t.height - S);
      const m = typeof window < "u" && window.preferences || {}, F = typeof window < "u" ? window.jQuery : void 0;
      if (m.details && m.details !== "bottom" && F) {
        const u = F("#content-main");
        return Math.max(150, F(window).height() - u.offset().top - S - 40);
      } else if (m && m.height)
        return m.height - S;
      return 220 - S;
    }
    function j() {
      const S = t.store && t.store.base || "/spa", m = t.store && t.store.prefix || "";
      return t.reportPath === S || t.reportPath.startsWith(S + "/") ? m + t.reportPath.slice(S.length) : m + t.reportPath;
    }
    function D(S) {
      const m = { ...S };
      return m.type = m.operationplan__type || m.type || (typeof window < "u" ? window.default_operationplan_type : void 0), Object.prototype.hasOwnProperty.call(m, "enddate") && (m.enddate = new Date(m.enddate)), Object.prototype.hasOwnProperty.call(m, "operationplan__enddate") && (m.operationplan__enddate = new Date(m.operationplan__enddate), m.enddate = m.operationplan__enddate), Object.prototype.hasOwnProperty.call(m, "startdate") && (m.startdate = new Date(m.startdate)), Object.prototype.hasOwnProperty.call(m, "operationplan__startdate") && (m.operationplan__startdate = new Date(m.operationplan__startdate), m.startdate = m.operationplan__startdate), Object.prototype.hasOwnProperty.call(m, "quantity") && (m.quantity = parseFloat(m.quantity)), Object.prototype.hasOwnProperty.call(m, "operationplan__quantity") && (m.operationplan__quantity = parseFloat(m.operationplan__quantity)), Object.prototype.hasOwnProperty.call(m, "quantity_completed") && (m.quantity_completed = parseFloat(m.quantity_completed)), Object.prototype.hasOwnProperty.call(m, "operationplan__quantity_completed") && (m.operationplan__quantity_completed = parseFloat(m.operationplan__quantity_completed)), Object.prototype.hasOwnProperty.call(m, "operationplan__status") && (m.status = m.operationplan__status), Object.prototype.hasOwnProperty.call(m, "operationplan__origin") && (m.origin = m.operationplan__origin), [m.color, m.inventory_status] = is(m), m.id === void 0 && m.operationplan__reference !== void 0 && (m.id = m.operationplan__reference), m.reference === void 0 && m.operationplan__reference !== void 0 && (m.reference = m.operationplan__reference), m;
    }
    async function z() {
      r.value = !0, o.value = null;
      try {
        const S = t.search || "", m = new URLSearchParams(S.startsWith("?") ? S.slice(1) : S);
        m.set("format", "calendar"), m.set("calendarstart", kr(U.value.start)), m.set("calendarend", kr(U.value.end));
        const F = typeof window < "u" && window.preferences || {};
        if (!m.has("sidx") && F.sidx && m.set("sidx", F.sidx), !m.has("sord") && F.sord && m.set("sord", F.sord), !m.has("filters")) {
          const N = typeof window < "u" && (window.thefilter || window.initialfilter) || null;
          N && m.set("filters", typeof N == "string" ? N : JSON.stringify(N));
        }
        const u = `${j()}?${m.toString()}`.replace(/^\//, ""), T = await Ii.getCalendarData(u), y = T && T.responseData ? T.responseData : T, M = y && y.value !== void 0 ? y.value : y, V = M && M.rows || [];
        i.value = M && M.records || V.length, a.value = V.map(D).filter((N) => N.reference || N.id), s.value && !a.value.some((N) => N === s.value) && (s.value = null);
      } catch (S) {
        o.value = S;
      } finally {
        r.value = !1;
      }
    }
    function be(S) {
      A.value = Wi(n.value, A.value, S), z();
    }
    function de(S) {
      R.value = S, hn({ grouping: S }), z();
    }
    function De(S) {
      $.value = S, hn({ groupingdir: S });
    }
    function ue(S) {
      b.value = S, hn({ calendarmode: S });
    }
    function he() {
      if (typeof document > "u") return;
      const S = document.getElementById("save"), m = document.getElementById("undo");
      S && (S.classList.remove("btn-primary", "btn-danger"), S.classList.add("btn-danger"), S.disabled = !1), m && (m.classList.remove("btn-primary", "btn-danger"), m.classList.add("btn-danger"), m.disabled = !1);
    }
    function ne(S, m, F, u) {
      Object.prototype.hasOwnProperty.call(S, m + "Original") || (S[m + "Original"] = F), S.dirty = !0, S.__dirty || (S.__dirty = {}), S.__dirty[m] = !0, u !== void 0 && (S[m] = u);
      const T = S.id || S.reference;
      Oo(T, m, u, {
        hasOperationplanReference: Object.prototype.hasOwnProperty.call(S, "operationplan__reference")
      }), he();
    }
    function ge(S) {
      if (s.value) {
        if (s.value.reference && s.value.reference === S.reference && S.selected || s.value.operationplan__reference && s.value.operationplan__reference === S.reference && S.selected)
          return;
        delete s.value.selected;
      }
      S.selected = !0, s.value = S;
      const m = S.reference || S.id, F = typeof document < "u" ? document.getElementById("app") : null;
      F && F.dispatchEvent(
        new CustomEvent("singleSelect", {
          detail: {
            execute: "displayInfo",
            reference: m,
            selectedRows: [m],
            selectedReferences: [m],
            status: !0
          }
        })
      );
      for (const u of ["delete_selected", "copy_selected", "edit_selected"]) {
        const T = document.getElementById(u);
        T && (T.disabled = !1);
      }
    }
    function Te(S, m, F) {
      if (!t.editable || t.calendarMode === "day") {
        S.preventDefault();
        return;
      }
      S.dataTransfer.effectAllowed = "move", S.dataTransfer.setData("dragstart", F), S.dataTransfer.setData("dragreference", String(m.id || m.reference));
      const u = S.target && S.target.closest ? S.target.closest("[data-row]") : null;
      S.dataTransfer.setData("dragrow", u ? u.getAttribute("data-row") : ""), S.stopPropagation();
    }
    function Ae(S, m) {
      if (!t.editable || t.calendarMode === "day") return;
      const F = new Date(S.dataTransfer.getData("dragstart")), u = new Date(m), T = S.dataTransfer.getData("dragreference"), y = S.dataTransfer.getData("dragrow"), M = S.target && S.target.closest ? S.target.closest("[data-row]") : null;
      let V = M ? M.getAttribute("data-row") : y;
      if (R.value === "resource" && y === V && F.getTime() === u.getTime()) {
        S.preventDefault();
        return;
      } else if (R.value !== "resource" && F.getTime() === u.getTime()) {
        S.preventDefault(), V = y;
        return;
      }
      for (const N of a.value) {
        if ((N.id || N.reference) != T) continue;
        const L = (ve) => Object.prototype.hasOwnProperty.call(N, ve), ee = je(N, F), fe = Z(N, F);
        if (ee)
          L("operationplan__startdate") ? (ne(N, "operationplan__startdate", N.operationplan__startdate, u), N.operationplan__startdate = u, N.startdate = u, N.operationplan__enddate < u && (N.operationplan__enddate = u)) : L("startdate") && (ne(N, "startdate", N.startdate, u), N.startdate = u, N.enddate < u && (N.enddate = u));
        else if (fe)
          L("operationplan__enddate") ? (ne(N, "operationplan__enddate", N.operationplan__enddate, u), N.operationplan__enddate = u, N.enddate = u, N.operationplan__startdate > u && (N.operationplan__startdate = u)) : L("enddate") && (ne(N, "enddate", N.enddate, u), N.enddate = u, N.startdate > u && (N.startdate = u));
        else {
          const ve = (u - F) / 864e5;
          if (L("operationplan__startdate")) {
            const le = new Date(N.operationplan__startdate);
            le.setDate(N.operationplan__startdate.getDate() + ve), ne(N, "operationplan__startdate", N.operationplan__startdate, le), N.operationplan__startdate = le, N.startdate = le, N.operationplan__enddate < le && (N.operationplan__enddate = u);
          } else if (L("startdate")) {
            const le = new Date(N.startdate);
            le.setDate(N.startdate.getDate() + ve), ne(N, "startdate", N.startdate, le), N.startdate = le, N.enddate < le && (N.enddate = le);
          }
        }
        y !== V && N.resource == y && (ne(N, "resource", N.resource, V), N.resource = V);
        break;
      }
      S.preventDefault();
    }
    function je(S, m) {
      const F = S.startdate || S.operationplan__startdate;
      if (!F) return !1;
      const u = new Date(F);
      return u.getFullYear() === m.getFullYear() && u.getMonth() === m.getMonth() && u.getDate() === m.getDate();
    }
    function Z(S, m) {
      let F = S.enddate || S.operationplan__enddate;
      if (!F) return !1;
      F = new Date(F);
      const u = S.startdate || S.operationplan__startdate;
      return u && F > new Date(u) && (F = new Date(F - 1)), F.getFullYear() === m.getFullYear() && F.getMonth() === m.getMonth() && F.getDate() === m.getDate();
    }
    function Ee() {
      z();
    }
    return _n(
      () => t.calendarMode,
      () => {
        A.value = k(), z();
      }
    ), _n(
      () => t.search,
      () => z()
    ), Rn(() => {
      f.value = typeof window < "u" && window.groupingcfg || {}, l.value = se(), window.addEventListener("spa-board-reload", Ee), z();
    }), Cn(() => {
      window.removeEventListener("spa-board-reload", Ee);
    }), (S, m) => (v(), x("div", null, [
      r.value ? (v(), x("div", cl, [...m[13] || (m[13] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : o.value ? (v(), x("div", pl, [
        ae(H(C(X)("Failed to load calendar data.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: $e(z, ["prevent"])
        }, H(C(X)("Retry")), 1)
      ])) : (v(), x("div", fl, [
        d("div", ml, [
          d("div", hl, [
            _.value ? (v(), x("span", gl, [
              d("button", wl, [
                ae(H(R.value ? C(X)("Group by") + " " + f.value[R.value] : C(X)("No grouping")) + "  ", 1),
                m[14] || (m[14] = d("i", { class: "caret" }, null, -1))
              ]),
              d("ul", yl, [
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[0] || (m[0] = (F) => de(null))
                  }, H(C(X)("No grouping")), 1)
                ]),
                (v(!0), x(Ce, null, ze(f.value, (F, u) => (v(), x("li", { key: u }, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: (T) => de(u)
                  }, H(C(X)("Group by")) + " " + H(F), 9, bl)
                ]))), 128))
              ])
            ])) : te("", !0)
          ]),
          d("div", vl, [
            d("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: m[1] || (m[1] = (F) => be(-1))
            }, [...m[15] || (m[15] = [
              d("i", { class: "fa fa-chevron-left" }, null, -1)
            ])])
          ]),
          d("div", kl, [
            ae(H(W.value) + " ", 1),
            d("span", _l, [
              ae(H(i.value) + " ", 1),
              i.value > a.value.length ? (v(), x("span", xl, H(a.value.length) + " " + H(C(X)("shown")), 1)) : te("", !0)
            ])
          ]),
          d("div", Sl, [
            d("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: m[2] || (m[2] = (F) => be(1))
            }, [...m[16] || (m[16] = [
              d("i", { class: "fa fa-chevron-right" }, null, -1)
            ])])
          ]),
          d("div", El, [
            d("div", Ol, [
              d("button", Dl, [
                ae(H(B.value[b.value]) + "  ", 1),
                m[17] || (m[17] = d("i", { class: "caret" }, null, -1))
              ]),
              d("ul", Rl, [
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[3] || (m[3] = (F) => ue("start"))
                  }, H(B.value.start), 1)
                ]),
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[4] || (m[4] = (F) => ue("end"))
                  }, H(B.value.end), 1)
                ]),
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[5] || (m[5] = (F) => ue("start_end"))
                  }, H(B.value.start_end), 1)
                ]),
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[6] || (m[6] = (F) => ue("duration"))
                  }, H(B.value.duration), 1)
                ])
              ])
            ])
          ])
        ]),
        e.calendarMode === "month" ? (v(), x("div", Cl, [
          d("div", null, [
            d("table", Tl, [
              d("thead", null, [
                d("tr", null, [
                  R.value && $.value !== "desc" ? (v(), x("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: m[7] || (m[7] = (F) => De("desc"))
                  }, [
                    ae(H(f.value[R.value]) + " ", 1),
                    m[18] || (m[18] = d("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : te("", !0),
                  R.value && $.value === "desc" ? (v(), x("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: m[8] || (m[8] = (F) => De("asc"))
                  }, [
                    ae(H(f.value[R.value]) + " ", 1),
                    m[19] || (m[19] = d("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : te("", !0),
                  Pe(d("th", Pl, "#", 512), [
                    [Qn, g.value]
                  ]),
                  (v(!0), x(Ce, null, ze(ce.value, (F, u) => (v(), x("th", {
                    key: u,
                    class: "text-center"
                  }, [
                    d("small", null, H(F), 1)
                  ]))), 128)),
                  d("th", {
                    class: "gutter-column",
                    style: ft({ width: l.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          d("div", {
            id: "scrollmonthview",
            class: "scrollable",
            style: ft({ height: re(45) + "px" })
          }, [
            d("table", $l, [
              (v(!0), x(Ce, null, ze(J.value, (F) => (v(), x("tbody", { key: F }, [
                (v(!0), x(Ce, null, ze(Q.value, (u, T) => (v(), x("tr", {
                  key: T,
                  "data-row": F
                }, [
                  R.value && T === 0 ? (v(), x("td", {
                    key: 0,
                    rowspan: Q.value.length
                  }, H(F), 9, Ll)) : te("", !0),
                  Pe(d("td", Nl, [
                    d("small", null, H(u.week), 1)
                  ], 512), [
                    [Qn, g.value]
                  ]),
                  (v(!0), x(Ce, null, ze(u.days, (y) => (v(), x("td", {
                    key: y.key,
                    class: Le(["text-center datecell", { "calendar-outside": y.secondary }]),
                    "data-date": y.key,
                    onDragover: m[9] || (m[9] = $e(() => {
                    }, ["prevent"])),
                    onDrop: (M) => Ae(M, y.key)
                  }, [
                    d("div", null, [
                      d("p", null, [
                        d("strong", null, H(y.label), 1)
                      ]),
                      (v(!0), x(Ce, null, ze(pe(y.date, F), (M) => (v(), x("div", {
                        key: M.id || M.reference,
                        class: "card-month",
                        onClick: (V) => ge(M),
                        onDragstart: (V) => Te(V, M, y.key)
                      }, [
                        He(yn, {
                          opplan: M,
                          mode: n.value,
                          calendarmode: b.value,
                          editable: e.editable,
                          dt: y,
                          "change-card": ne
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 40, jl))), 128))
                    ])
                  ], 42, Fl))), 128))
                ], 8, Al))), 128))
              ]))), 128))
            ])
          ], 4)
        ])) : e.calendarMode === "week" ? (v(), x("div", Ml, [
          d("div", null, [
            d("table", Bl, [
              d("thead", null, [
                d("tr", null, [
                  R.value && $.value !== "desc" ? (v(), x("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: m[10] || (m[10] = (F) => De("desc"))
                  }, [
                    ae(H(f.value[R.value]) + " ", 1),
                    m[20] || (m[20] = d("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : te("", !0),
                  R.value && $.value === "desc" ? (v(), x("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: m[11] || (m[11] = (F) => De("asc"))
                  }, [
                    ae(H(f.value[R.value]) + " ", 1),
                    m[21] || (m[21] = d("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : te("", !0),
                  (v(!0), x(Ce, null, ze(oe.value, (F) => (v(), x("th", {
                    key: F.key,
                    class: "text-center weekview-header-label"
                  }, H(F.label), 1))), 128)),
                  d("th", {
                    class: "gutter-column",
                    style: ft({ width: l.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          d("div", {
            id: "scrollweekview",
            class: "scrollable",
            style: ft({ height: re(60) + "px" })
          }, [
            d("table", Ul, [
              d("tbody", null, [
                (v(!0), x(Ce, null, ze(J.value, (F) => (v(), x("tr", {
                  key: F,
                  "data-row": F
                }, [
                  R.value ? (v(), x("td", Il, H(F), 1)) : te("", !0),
                  (v(!0), x(Ce, null, ze(oe.value, (u) => (v(), x("td", {
                    key: u.key,
                    class: "datecell",
                    "data-date": u.key,
                    onDragover: m[12] || (m[12] = $e(() => {
                    }, ["prevent"])),
                    onDrop: (T) => Ae(T, u.key)
                  }, [
                    (v(!0), x(Ce, null, ze(pe(u.date, F), (T) => (v(), x("div", {
                      key: T.id || T.reference,
                      class: "card-month",
                      onClick: (y) => ge(T),
                      onDragstart: (y) => Te(y, T, u.key)
                    }, [
                      He(yn, {
                        opplan: T,
                        mode: n.value,
                        calendarmode: b.value,
                        editable: e.editable,
                        dt: u,
                        "change-card": ne
                      }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                    ], 40, zl))), 128))
                  ], 40, Hl))), 128))
                ], 8, ql))), 128))
              ])
            ])
          ], 4)
        ])) : (v(), x("div", Wl, [
          d("div", {
            id: "scrolldayview",
            class: "scrollable",
            style: ft({ height: re(25) + "px" })
          }, [
            d("table", Vl, [
              d("tbody", null, [
                (v(!0), x(Ce, null, ze(J.value, (F) => (v(), x("tr", {
                  key: F,
                  "data-row": F
                }, [
                  R.value ? (v(), x("td", Yl, H(F), 1)) : te("", !0),
                  d("td", {
                    class: "datecell",
                    "data-date": C(gn)(ie.value)
                  }, [
                    d("div", null, [
                      (v(!0), x(Ce, null, ze(pe(ie.value, F), (u) => (v(), x("div", {
                        key: u.id || u.reference,
                        class: "card-month",
                        onClick: (T) => ge(u)
                      }, [
                        He(yn, {
                          opplan: u,
                          mode: n.value,
                          calendarmode: b.value,
                          editable: e.editable,
                          dt: { date: ie.value },
                          "change-card": ne
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 8, Jl))), 128))
                    ])
                  ], 8, Ql)
                ], 8, Gl))), 128))
              ])
            ])
          ], 4)
        ]))
      ]))
    ]));
  }
}, Xl = {
  key: 0,
  id: "filterform"
}, Zl = { class: "input-group d-inline-flex w-auto" }, ed = ["placeholder"], td = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, nd = { class: "row" }, rd = {
  id: "save_undo",
  class: "col-auto"
}, od = { class: "d-inline-block" }, ad = {
  class: "btn btn-primary",
  disabled: "",
  id: "save"
}, id = { class: "d-inline-block" }, sd = {
  class: "btn btn-primary",
  disabled: "",
  id: "undo"
}, ld = ["value"], dd = ["name"], ud = { class: "dropdown d-inline" }, cd = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, pd = {
  class: "dropdown-menu",
  id: "actionsul"
}, fd = ["name"], md = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, hd = {
  class: "btn-group me-1",
  role: "group"
}, gd = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "gridmode",
  name: "mode"
}, wd = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "kanbanmode",
  name: "mode"
}, yd = {
  class: "btn-group dropdown",
  "data-bs-placement": "top"
}, bd = { class: "dropdown-menu" }, vd = {
  class: "dropdown-item",
  id: "calendarmonth"
}, kd = { href: "#" }, _d = {
  class: "dropdown-item",
  id: "calendarweek"
}, xd = { href: "#" }, Sd = {
  class: "dropdown-item",
  id: "calendarday"
}, Ed = { href: "#" }, Od = { class: "d-inline-block" }, Dd = { class: "d-inline-block" }, Rd = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomin",
  "data-bs-placement": "top"
}, Cd = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomout",
  "data-bs-placement": "top"
}, Td = { class: "row text-center" }, Pd = {
  id: "content-main",
  class: "col-md-12",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, $d = { style: { "min-height": "120px" } }, Ad = {
  key: 0,
  class: "text-center py-4"
}, Ld = {
  key: 1,
  class: "alert alert-warning py-2 mt-2"
}, Nd = {
  __name: "OperationPlanView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = go(), r = _r(), o = me(0), a = xe(() => t.meta.report || {}), i = xe(() => t.meta.permissions || {}), s = xe(() => t.meta.actions || []), l = xe(() => !!(a.value.editable && i.value.haschangeperm)), g = xe(() => n.path), f = Po({
      meta: t.meta,
      origin: { path: t.origin, prefix: "", search: t.search },
      store: r,
      t: X
    }), _ = f.contentHeight, E = f.mode, R = f.widgetStatus, $ = xe(() => String(E.value).startsWith("calendar")), b = xe(() => E.value === "calendarweek" ? "week" : E.value === "calendarday" ? "day" : "month");
    _n(
      () => Object.keys(St.dirty).length,
      (re) => {
        const j = document.getElementById("save"), D = document.getElementById("undo");
        j && (re > 0 ? (j.classList.remove("btn-primary"), j.classList.add("btn-danger"), j.disabled = !1, D && (D.classList.remove("btn-primary"), D.classList.add("btn-danger"), D.disabled = !1)) : (j.classList.add("btn-primary"), j.classList.remove("btn-danger"), j.disabled = !0, D && (D.classList.add("btn-primary"), D.classList.remove("btn-danger"), D.disabled = !0)));
      }
    );
    function B() {
      o.value += 1;
    }
    function k(re) {
      window.grid.showFieldList(re.target);
    }
    function A(re) {
      window.grid.keyDownSearch(re);
    }
    function U() {
      window.grid.showFilter();
    }
    function W() {
      window.grid.resetFilter();
    }
    function ie() {
      window.grid.showBucket();
    }
    function ce() {
      window.grid.showExport(!0, t.meta.scenario_permissions);
    }
    function oe() {
      window.grid.showCustomize(!1);
    }
    function Q() {
      f.init().catch(() => {
      });
    }
    function K() {
      window.import_show("", void 0, !0);
    }
    function J() {
      const re = t.meta.model;
      re && (window.location.href = `${r.prefix}/data/${re.app_label}/${re.model_name}/add/`);
    }
    function pe() {
      const re = document.getElementById("app");
      re ? re.dispatchEvent(new CustomEvent("triggerCopy")) : window.grid.showCopy();
    }
    function se() {
      const re = t.meta.model, j = re ? `${r.prefix}/data/${re.app_label}/${re.model_name}/` : "", D = document.getElementById("app");
      D ? D.dispatchEvent(new CustomEvent("triggerDelete", { detail: { url: j } })) : window.grid.showDelete(j);
    }
    return Rn(async () => {
      await po(), await f.init(), window.addEventListener("spa-board-reload", B);
    }), Cn(() => {
      window.removeEventListener("spa-board-reload", B), f.destroy();
    }), (re, j) => {
      const D = fo("tooltip");
      return v(), x("div", null, [
        He(C(yo), { meta: e.meta }, {
          filter: Ye(() => [
            j[3] || (j[3] = ae(" ", -1)),
            a.value.filterable ? (v(), x("span", Xl, [
              j[1] || (j[1] = d("span", { id: "curfilter" }, null, -1)),
              j[2] || (j[2] = ae("   ", -1)),
              d("div", Zl, [
                d("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: C(X)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: k,
                  onKeydown: A
                }, null, 40, ed),
                Pe((v(), x("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: U
                }, [...j[0] || (j[0] = [
                  d("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [D, C(X)("Filter editor")]
                ])
              ]),
              Pe((v(), x("div", td, [
                d("div", null, [
                  d("i", {
                    id: "resetfilter",
                    onClick: W,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [D, C(_e)(C(X)("clear filters"))]
              ])
            ])) : te("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        d("div", nd, [
          d("div", rd, [
            !e.meta.is_popup && a.value.editable && i.value.haschangeperm ? (v(), x(Ce, { key: 0 }, [
              Pe((v(), x("span", od, [
                d("button", ad, [
                  j[4] || (j[4] = d("i", { class: "fa fa-spinner fa-spin d-none" }, null, -1)),
                  ae(" " + H(C(_e)(C(X)("Save"))), 1)
                ])
              ])), [
                [D, C(_e)(C(X)("save changes"))]
              ]),
              Pe((v(), x("span", id, [
                d("button", sd, H(C(_e)(C(X)("Undo"))), 1)
              ])), [
                [D, C(_e)(C(X)("undo changes"))]
              ]),
              s.value.length ? (v(), x(Ce, { key: 0 }, [
                s.value.length === 1 ? (v(), x(Ce, { key: 0 }, [
                  d("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: s.value[0].name
                  }, null, 8, ld),
                  d("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: s.value[0].name
                  }, H(C(_e)(s.value[0].label)), 9, dd)
                ], 64)) : (v(), x(Ce, { key: 1 }, [
                  j[5] || (j[5] = d("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  d("div", ud, [
                    d("button", cd, [
                      d("span", null, H(C(_e)(C(X)("select action"))), 1)
                    ]),
                    d("ul", pd, [
                      (v(!0), x(Ce, null, ze(s.value, (z) => (v(), x("li", {
                        key: z.name
                      }, [
                        d("a", {
                          class: "dropdown-item",
                          name: z.name
                        }, H(C(_e)(z.label)), 9, fd)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : te("", !0)
            ], 64)) : te("", !0)
          ]),
          d("div", md, [
            d("div", hd, [
              Pe((v(), x("button", gd, [...j[6] || (j[6] = [
                d("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [D, C(_e)(C(X)("display table"))]
              ]),
              Pe((v(), x("button", wd, [...j[7] || (j[7] = [
                d("span", {
                  class: "fa fa-columns fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [D, C(_e)(C(X)("display kanban cards"))]
              ]),
              Pe((v(), x("div", yd, [
                j[8] || (j[8] = d("button", {
                  type: "button",
                  id: "calendarmode",
                  name: "mode",
                  class: "btn btn-sm btn-primary dropdown-toggle",
                  "data-bs-toggle": "dropdown",
                  "aria-haspopup": "true",
                  "aria-expanded": "false"
                }, [
                  d("span", { class: "fa fa-calendar-o" }),
                  d("span", { class: "caret" })
                ], -1)),
                d("ul", bd, [
                  d("li", vd, [
                    d("a", kd, H(C(_e)(C(X)("month"))), 1)
                  ]),
                  d("li", _d, [
                    d("a", xd, H(C(_e)(C(X)("week"))), 1)
                  ]),
                  d("li", Sd, [
                    d("a", Ed, H(C(_e)(C(X)("day"))), 1)
                  ])
                ])
              ])), [
                [D, C(_e)(C(X)("display calendar"))]
              ])
            ]),
            i.value.hasaddperm ? Pe((v(), x("button", {
              key: 0,
              class: "btn btn-sm btn-primary me-1",
              onClick: J,
              "data-bs-placement": "top"
            }, [...j[9] || (j[9] = [
              d("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [D, C(X)("Create new object")]
            ]) : te("", !0),
            Pe((v(), x("span", Od, [
              i.value.hasaddperm && !e.meta.is_popup && a.value.canDuplicate ? (v(), x("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "copy_selected",
                onClick: pe,
                "data-bs-placement": "top"
              }, [...j[10] || (j[10] = [
                d("span", { class: "fa fa-copy" }, null, -1)
              ])])) : te("", !0)
            ])), [
              [D, C(_e)(C(X)("Copy selected objects"))]
            ]),
            Pe((v(), x("span", Dd, [
              i.value.hasdeleteperm && !e.meta.is_popup ? (v(), x("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "delete_selected",
                onClick: se,
                "data-bs-placement": "top"
              }, [...j[11] || (j[11] = [
                d("span", { class: "fa fa-minus" }, null, -1)
              ])])) : te("", !0)
            ])), [
              [D, C(_e)(C(X)("Delete selected objects"))]
            ]),
            a.value.hasTimeBuckets ? Pe((v(), x("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: ie,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...j[12] || (j[12] = [
              d("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [D, C(_e)(C(X)("set time horizon"))]
            ]) : te("", !0),
            Pe((v(), x("button", Rd, [...j[13] || (j[13] = [
              d("span", { class: "fa fa-search-plus" }, null, -1)
            ])])), [
              [D, C(_e)(C(X)("Zoom in"))]
            ]),
            Pe((v(), x("button", Cd, [...j[14] || (j[14] = [
              d("span", { class: "fa fa-search-minus" }, null, -1)
            ])])), [
              [D, C(_e)(C(X)("Zoom out"))]
            ]),
            i.value.hasaddperm ? Pe((v(), x("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: K
            }, [...j[15] || (j[15] = [
              d("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [D, C(_e)(C(X)("Import CSV or Excel file"))]
            ]) : te("", !0),
            Pe((v(), x("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: ce,
              "data-bs-placement": "top"
            }, [...j[16] || (j[16] = [
              d("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [D, C(_e)(C(X)("export as CSV or Excel file"))]
            ]),
            Pe((v(), x("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: oe,
              "data-bs-placement": "top"
            }, [...j[17] || (j[17] = [
              d("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [D, C(_e)(C(X)("customize"))]
            ])
          ])
        ]),
        d("div", null, [
          d("div", Td, [
            d("div", Pd, [
              d("div", {
                id: "tablemode",
                class: Le({ "d-none": C(E) !== "table" })
              }, [...j[18] || (j[18] = [
                d("table", {
                  id: "grid",
                  class: "table table-striped",
                  style: { "background-color": "white" }
                }, null, -1),
                d("div", { id: "gridpager" }, null, -1)
              ])], 2),
              d("div", {
                id: "calendar",
                class: Le(["col-md-12", { "d-none": !$.value }])
              }, [
                $.value ? (v(), ot(Kl, {
                  key: "cal-" + o.value,
                  height: C(_),
                  "report-path": g.value,
                  search: e.search,
                  "calendar-mode": b.value,
                  "anchor-date": e.meta.current_date,
                  "default-calendarmode": a.value.calendarmode,
                  "horizon-start": e.meta.report_startdate,
                  "horizon-end": e.meta.report_enddate,
                  editable: l.value,
                  store: C(r)
                }, null, 8, ["height", "report-path", "search", "calendar-mode", "anchor-date", "default-calendarmode", "horizon-start", "horizon-end", "editable", "store"])) : te("", !0)
              ], 2),
              d("div", {
                id: "kanban",
                class: Le(["row", { "d-none": C(E) !== "kanban" }])
              }, null, 2)
            ])
          ]),
          j[19] || (j[19] = mo('<div class="row" style="text-align:center;"><div class="col"><span id="resize-handle" class="fa fa-bars handle" style="display:inline-block;touch-action:none;cursor:ns-resize;"></span></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
        ]),
        d("div", $d, [
          C(R) === "loading" ? (v(), x("div", Ad, [...j[20] || (j[20] = [
            d("div", {
              class: "spinner-border",
              role: "status",
              "aria-hidden": "true"
            }, null, -1)
          ])])) : C(R) === "error" ? (v(), x("div", Ld, [
            j[21] || (j[21] = ae(" Detail panel failed to load ", -1)),
            d("button", {
              class: "btn btn-sm btn-outline-secondary ms-2",
              type: "button",
              onClick: Q
            }, "Retry")
          ])) : te("", !0),
          j[22] || (j[22] = d("div", { id: "app" }, null, -1))
        ]),
        j[23] || (j[23] = d("div", {
          id: "popup",
          class: "modal fade in",
          role: "dialog",
          style: { "z-index": "10000" }
        }, null, -1))
      ]);
    };
  }
}, Fd = {
  key: 0,
  class: "text-center mt-5"
}, jd = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Md = {
  __name: "OperationPlanReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: o, reload: a, origin: i, search: s } = Pn(["operationplan"]);
    return (l, g) => (v(), x("div", null, [
      C(n) ? (v(), x("div", Fd, [...g[1] || (g[1] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : C(o) ? (v(), ot(C($n), { key: 1 })) : C(r) ? (v(), x("div", jd, [
        ae(H(C(X)("Failed to load this report.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: g[0] || (g[0] = $e((...f) => C(a) && C(a)(...f), ["prevent"]))
        }, H(C(X)("Retry")), 1)
      ])) : C(t) ? (v(), ot(Nd, {
        key: 3,
        meta: C(t),
        origin: C(i),
        search: C(s)
      }, null, 8, ["meta", "origin", "search"])) : te("", !0)
    ]));
  }
};
function Bd({ t: e = (o) => o, onViewChange: t = null, d3: n = null, graph: r = null } = {}) {
  let o = [], a = /* @__PURE__ */ new Date(), i = /* @__PURE__ */ new Date(), s = /* @__PURE__ */ new Date(), l = /* @__PURE__ */ new Date(), g = 0, f = 0, _ = null, E = null, R = null, $ = null, b = null, B = null, k = null, A = null, U = null;
  function W(D) {
    var be, de, De;
    const z = D === "focus" ? A : U;
    if (z) {
      if (z.nodeType === 1) {
        if ((be = z.matches) != null && be.call(z, "#focusgraph,#contextgraph,[data-d3-focus],[data-d3-context]")) return z;
        const ue = D === "focus" ? "#focusgraph,[data-d3-focus]" : "#contextgraph,[data-d3-context]", he = (de = z.querySelector) == null ? void 0 : de.call(z, ue);
        return he || z;
      }
      if (typeof z == "object" && ((De = z.el) == null ? void 0 : De.nodeType) === 1) return z.el;
    }
    return typeof document < "u" ? document.getElementById(D === "focus" ? "focusgraph" : "contextgraph") : null;
  }
  const ie = () => W("context"), ce = () => W("focus"), oe = (D) => D ? D.clientWidth : 0, Q = (D) => D ? D.clientHeight : 0, K = (D) => {
    D && (D.innerHTML = "");
  };
  function J() {
    for (const D of o)
      D[0] = new Date(D[0]), D[1] = new Date(D[1]), _ || (_ = D[0]), E = D[1], D[3] < g && (g = D[3]), D[3] > f && (f = D[3]), D[5] < g && (g = D[5]), D[5] > f && (f = D[5]);
  }
  function pe() {
    t && t(s, l);
  }
  function se() {
    const D = n;
    if (!D || !D.scale || typeof D.scale.linear != "function") return;
    const z = ie(), be = oe(z), de = Q(z);
    K(z);
    const De = D.select(z).append("svg").attr("width", be).attr("height", de), ue = D.scale.linear().rangeRound([50, be]).domain([_, E]), he = D.scale.linear().rangeRound([0, de]).domain([f, g]), ne = [];
    let ge = null, Te = 0;
    for (const Z of o) {
      ge === null && (ne.push([ue(s), he(0)]), ge = he(Z[5]), ne.push([ue(s), ge]));
      const Ee = ue(Z[1]);
      ne.push([Ee, ge !== null ? ge : he(g)]), ge = he(Z[3]), ne.push([Ee, ge]), Te = Ee;
    }
    ne.push([Te, he(0)]), ne.push([ue(a), he(0)]);
    const Ae = D.svg.line().x((Z) => Z[0]).y((Z) => Z[1]);
    De.append("svg:path").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("stroke-width", 0).attr("d", Ae(ne)), R = D.svg.brush().x(ue).extent([s, l]).on("brush", function() {
      if (R.empty())
        s = new Date(a.getTime()), l = new Date(i.getTime());
      else {
        const Z = R.extent();
        s = new Date(Z[0]), l = new Date(Z[1]);
      }
      pe(), re();
    });
    const je = De.append("g").call(R);
    je.selectAll(".extent").attr("x", ue(s)).attr("width", ue(l) - ue(s)).attr("y", de / 4).attr("fill", "gray").attr("opacity", 0.4).attr("height", de / 2), je.selectAll(".resize").append("rect").attr("width", 4).attr("fill", "gray").attr("transform", "translate(-2," + de / 4 + ")").attr("rx", 2).attr("ry", 2).attr("height", de / 2);
  }
  function re(D = null) {
    const z = n;
    if (!z || !z.scale || typeof z.scale.linear != "function") return;
    const be = ce(), de = oe(be), De = Q(be), ue = r;
    let he = D;
    if (!he && typeof window < "u" && window.jQuery)
      try {
        he = window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || [];
      } catch {
        he = [];
      }
    he = he || [], K(be);
    const ne = z.select(be).append("svg").attr("width", de).attr("height", De).append("g").attr("transform", "translate(50,10)");
    ne.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", de - 50).attr("height", De);
    const ge = z.scale.linear().rangeRound([0, de - 50]).domain([s, l]), Te = z.scale.linear().rangeRound([0, De - 30]).domain([f, g]), Ae = [];
    let je = null, Z = 0;
    for (const y of o) {
      const M = ge(y[1]);
      je === null && (Ae.push([ge(s), Te(0)]), je = Te(y[5]), Ae.push([ge(s), je])), Ae.push([M, je !== null ? je : Te(g)]), je = Te(y[3]), Ae.push([M, je]), Z = M;
    }
    Ae.push([Z, Te(0)]), Ae.push([ge(s), Te(0)]);
    const Ee = z.svg.line().x((y) => y[0]).y((y) => y[1]);
    ne.append("svg:path").attr("stroke", "#E68BBA00").attr("stroke-width", 0).attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("clip-path", "url(#clip)").attr("d", Ee(Ae)), ne.selectAll("g").data(o).enter().append("rect").filter((y) => y[1] >= s && y[0] <= l).attr("x", (y) => ge(y[0])).attr("width", (y) => ge(y[1]) - ge(y[0])).attr("y", 0).attr("fill", "black").attr("height", De - 20).attr("opacity", (y) => he.includes("" + y[4]) ? 0.2 : 0).attr("clip-path", "url(#clip)").on("mouseenter", function(y) {
      if (typeof window < "u" && window.jQuery)
        try {
          window.jQuery("#grid").jqGrid("resetSelection"), y[4] && window.jQuery("#grid").jqGrid("setSelection", y[4], !1);
        } catch {
        }
      const M = typeof window < "u" && window.gettext || ((fe) => fe), V = typeof window < "u" ? window.datetimeformat : void 0, N = typeof window < "u" ? window.moment : null, L = (fe) => N ? N(fe).format(V) : String(fe), ee = typeof window < "u" && window.interpolate || ((fe, ve) => ve.reduce((le, We) => le.replace("%s", We), fe));
      y[4] ? ue && ue.showTooltip(
        ee(M("Between %s<br>and %s<br>the entry %s<br>sets value %s"), [
          L(y[0]),
          L(y[1]),
          y[4],
          y[5]
        ])
      ) : ue && ue.showTooltip(
        ee(M("Between %s<br>and %s<br>the default value %s is set"), [
          L(y[0]),
          L(y[1]),
          y[5]
        ])
      );
    }).on("mouseleave", () => ue && ue.hideTooltip()).on("mousemove", () => ue && ue.moveTooltip());
    const S = z.svg.axis().scale(Te).orient("left").ticks(4).tickFormat(z.format("s"));
    ne.append("g").attr("class", "y axis").call(S);
    const m = [], F = Math.max((l - s) / 10, 864e5);
    let u = new Date(s.getTime() + 864e5);
    for (; u < l; )
      u = new Date(u.getFullYear(), u.getMonth(), u.getDate()), m.push(u), u = new Date(u.getTime() + F);
    const T = z.svg.axis().scale(ge).orient("bottom").tickValues(m).tickFormat((y) => {
      const M = typeof window < "u" ? window.moment : null;
      return M ? M(new Date(y)).format(typeof window < "u" ? window.dateformat : void 0) : new Date(y).toLocaleDateString();
    });
    ne.append("g").attr("class", "x axis").attr("transform", "translate(0," + (De - 30) + ")").call(T), $ = z.behavior.zoom().x(ge).on("zoom", function() {
      const y = B.getTime() - b.getTime(), M = y / z.event.scale - y, V = 0;
      s = new Date(b.getTime() - M / 2 + V), l = new Date(B.getTime() + M / 2 + V), s < a && (s = new Date(a.getTime())), l > i && (l = new Date(i.getTime())), R.extent([s, l]), pe(), se(), re();
    }).on("zoomstart", function() {
      b = new Date(s.getTime()), B = new Date(l.getTime());
    }), ne.call($);
  }
  function j() {
    se(), re();
  }
  return {
    // Vue-idiomatic mount: D3Chart passes the container element (or an object
    // { focus, context }). Classic pages keep calling init() with globals.
    mount(D, z = null, be = null) {
      var De, ue;
      const de = be || z;
      if (D && (D.nodeType === 1 ? (A = ((De = D.querySelector) == null ? void 0 : De.call(D, "[data-d3-focus],#focusgraph")) || D, U = ((ue = D.querySelector) == null ? void 0 : ue.call(D, "[data-d3-context],#contextgraph")) || D, A === U && D.childElementCount > 1 && (A = D.children[0], U = D.children[1] || D)) : typeof D == "object" && (D.focus && (A = D.focus), D.context && (U = D.context), D.focusEl && (A = D.focusEl), D.contextEl && (U = D.contextEl))), de && typeof de == "object" && (de.focus && (A = de.focus), de.context && (U = de.context), de.events)) {
        this.setEvents(de.events);
        return;
      }
      if (z && z.events) {
        this.setEvents(z.events);
        return;
      }
      j();
    },
    update(D) {
      D && D.events ? this.setEvents(D.events) : j();
    },
    init(D, z, be) {
      o = D || [], a = z, i = be, s = new Date(a.getTime()), l = new Date((a.getTime() + i.getTime()) / 2), g = 0, f = 0, _ = null, E = null, J(), j(), pe(), k = () => j();
      try {
        typeof window < "u" && window.jQuery ? window.jQuery(window).resize(k) : typeof window < "u" && window.addEventListener("resize", k);
      } catch {
      }
    },
    drawFocus: re,
    /** Replace the timeline after the data changed, keeping the view range. */
    setEvents(D) {
      o = D || [], g = 0, f = 0, _ = null, E = null, J(), j();
    },
    destroy(D = null) {
      if (k) {
        try {
          typeof window < "u" && window.jQuery ? window.jQuery(window).off("resize", k) : window.removeEventListener("resize", k);
        } catch {
        }
        k = null;
      }
      try {
        qt(D || A), qt(D || U), D || (qt(typeof document < "u" ? document.getElementById("focusgraph") : null), qt(typeof document < "u" ? document.getElementById("contextgraph") : null));
      } catch {
      }
      A = null, U = null;
    }
  };
}
const Ud = { class: "row" }, qd = { class: "row" }, Id = { key: 0 }, Hd = {
  class: "row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly",
  style: { "max-width": "1400px" }
}, zd = { class: "col-auto d-flex align-items-center" }, Wd = { class: "d-inline-block me-3" }, Vd = ["disabled"], Gd = { class: "d-inline-block me-2" }, Yd = { class: "mt-1 help-block" }, Qd = { class: "d-inline-block me-2" }, Jd = { class: "mt-1 help-block" }, Kd = { class: "d-inline-block me-2" }, Xd = { class: "mt-1 help-block" }, Zd = { class: "col-auto d-flex align-items-center" }, eu = ["id", "onUpdate:modelValue"], tu = { class: "mt-1 help-block" }, nu = { class: "col-auto d-flex align-items-center" }, ru = { class: "d-inline-block ms-2 me-2" }, ou = { class: "mt-1 help-block" }, au = { class: "d-inline-block" }, iu = { class: "mt-1 help-block" }, su = {
  __name: "CalendarDetailView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = _r(), r = me(null), o = me(null), a = me(null), i = xe(() => !!(t.meta.permissions && t.meta.permissions.hasaddperm)), s = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], l = me(s.map(() => !0)), g = me(""), f = me(""), _ = me(""), E = me("00:00:00"), R = me("23:59:59");
    function $(Q, K) {
      if (!Q) return K;
      const J = new Date(typeof Q == "string" ? Q.replace(" ", "T") : Q);
      return isNaN(J.getTime()) ? K : J;
    }
    function b(Q) {
      const K = (J) => ("0" + J).slice(-2);
      return `${Q.getFullYear()}-${K(Q.getMonth() + 1)}-${K(Q.getDate())}T00:00`;
    }
    function B(Q, K) {
      g.value = b(Q), f.value = b(K);
    }
    function k() {
      return {
        events: (t.meta.extra || {}).events || [],
        horizonStart: $(t.meta.report_startdate, /* @__PURE__ */ new Date()),
        horizonEnd: $(t.meta.report_enddate, /* @__PURE__ */ new Date())
      };
    }
    const { renderer: A, mount: U } = bo({
      el: r,
      autoResize: !1,
      enabled: !1,
      factory: ({ d3: Q, graph: K }) => Bd({
        t: X,
        onViewChange: B,
        d3: Q,
        graph: K
      }),
      mountArgs: () => ({ focus: o.value, context: a.value }),
      prepare: (Q) => {
        const K = k();
        Q.init(K.events, K.horizonStart, K.horizonEnd);
      }
    });
    function W() {
      U();
    }
    function ie() {
      var Q;
      (Q = A.value) == null || Q.drawFocus();
    }
    async function ce() {
      try {
        const Q = n.prefix || "", K = Q && t.origin.startsWith(Q) ? t.origin.slice(Q.length) : t.origin, J = await Kn(`${K}?format=events`, {}, n);
        A.value && J && J.events && A.value.setEvents(J.events);
      } catch (Q) {
        console.error("Failed to refresh calendar events", Q);
      }
      window.jQuery && window.jQuery("#grid").trigger("reloadGrid");
    }
    async function oe() {
      if (!A.value) return;
      const Q = t.meta.extra || {}, K = [
        {
          calendar: Q.calendar,
          startdate: g.value,
          enddate: f.value,
          value: _.value,
          priority: Q.minpriority,
          monday: l.value[0],
          tuesday: l.value[1],
          wednesday: l.value[2],
          thursday: l.value[3],
          friday: l.value[4],
          saturday: l.value[5],
          sunday: l.value[6],
          starttime: E.value,
          endtime: R.value
        }
      ];
      try {
        await Kn(
          "/api/input/calendarbucket/",
          { method: "POST", body: JSON.stringify(K), headers: { "Content-Type": "application/json" } },
          n
        ), await ce();
      } catch (J) {
        console.error("Failed to add calendar bucket", J);
      }
    }
    return (Q, K) => (v(), ot(C(xr), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "save-callback": ce,
      onGridReady: W,
      onRowSelected: ie
    }, {
      "before-table": Ye(() => [
        d("div", {
          ref_key: "chartHostEl",
          ref: r
        }, [
          d("div", Ud, [
            d("div", {
              ref_key: "focusGraphEl",
              ref: o,
              "data-d3-focus": "",
              id: "focusgraph",
              style: { clear: "both", height: "210px", padding: "10px" }
            }, null, 512)
          ]),
          d("div", qd, [
            d("div", {
              ref_key: "contextGraphEl",
              ref: a,
              "data-d3-context": "",
              id: "contextgraph",
              style: { clear: "both", height: "50px", padding: "10px" }
            }, null, 512)
          ])
        ], 512),
        i.value ? (v(), x("form", Id, [
          d("div", Hd, [
            d("div", zd, [
              d("div", Wd, [
                d("button", {
                  type: "button",
                  class: "btn btn-primary d-block",
                  id: "add_button",
                  disabled: !_.value,
                  onClick: oe
                }, H(C(_e)(C(X)("Add"))), 9, Vd)
              ]),
              d("div", Gd, [
                Pe(d("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_start_date",
                  "onUpdate:modelValue": K[0] || (K[0] = (J) => g.value = J)
                }, null, 512), [
                  [Rt, g.value]
                ]),
                d("div", Yd, H(C(_e)(C(X)("start date"))), 1)
              ]),
              d("div", Qd, [
                Pe(d("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_end_date",
                  "onUpdate:modelValue": K[1] || (K[1] = (J) => f.value = J)
                }, null, 512), [
                  [Rt, f.value]
                ]),
                d("div", Jd, H(C(_e)(C(X)("end date"))), 1)
              ]),
              d("div", Kd, [
                Pe(d("input", {
                  type: "number",
                  style: { width: "6em" },
                  class: "form-control d-inline",
                  id: "add_value",
                  "onUpdate:modelValue": K[2] || (K[2] = (J) => _.value = J)
                }, null, 512), [
                  [Rt, _.value]
                ]),
                d("div", Xd, H(C(_e)(C(X)("value"))), 1)
              ])
            ]),
            d("div", Zd, [
              (v(), x(Ce, null, ze(s, (J, pe) => d("div", {
                key: J,
                class: "d-inline-block",
                style: { "text-align": "center" }
              }, [
                Pe(d("input", {
                  class: "form-check-input",
                  type: "checkbox",
                  id: "add_" + J,
                  "onUpdate:modelValue": (se) => l.value[pe] = se
                }, null, 8, eu), [
                  [ho, l.value[pe]]
                ]),
                d("div", tu, " " + H(C(_e)(C(X)(J))) + " ", 1)
              ])), 64))
            ]),
            d("div", nu, [
              d("div", ru, [
                Pe(d("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_start_time",
                  "onUpdate:modelValue": K[3] || (K[3] = (J) => E.value = J)
                }, null, 512), [
                  [Rt, E.value]
                ]),
                d("div", ou, H(C(_e)(C(X)("start time"))), 1)
              ]),
              d("div", au, [
                Pe(d("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_end_time",
                  "onUpdate:modelValue": K[4] || (K[4] = (J) => R.value = J)
                }, null, 512), [
                  [Rt, R.value]
                ]),
                d("div", iu, H(C(_e)(C(X)("end time"))), 1)
              ])
            ])
          ])
        ])) : te("", !0)
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, lu = {
  key: 0,
  class: "text-center mt-5"
}, du = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, uu = {
  __name: "CalendarDetailReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: o, reload: a, origin: i, search: s } = Pn(["calendardetail"]);
    return (l, g) => (v(), x("div", null, [
      C(n) ? (v(), x("div", lu, [...g[1] || (g[1] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : C(o) ? (v(), ot(C($n), { key: 1 })) : C(r) ? (v(), x("div", du, [
        ae(H(C(X)("Failed to load this report.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: g[0] || (g[0] = $e((...f) => C(a) && C(a)(...f), ["prevent"]))
        }, H(C(X)("Retry")), 1)
      ])) : C(t) ? (v(), ot(su, {
        key: 3,
        meta: C(t),
        origin: C(i),
        search: C(s)
      }, null, 8, ["meta", "origin", "search"])) : te("", !0)
    ]));
  }
}, cu = { style: { "text-align": "center" } }, bn = 150, pu = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = me(null);
    function n() {
      return typeof window > "u" ? 345 : Math.max(bn, Math.min(345, window.innerHeight - 340));
    }
    function r() {
      return typeof window > "u" ? 1 / 0 : Math.max(bn, window.innerHeight - 150);
    }
    const o = me(n());
    let a = !1, i = 0, s = 0;
    function l(E) {
      a = !0, i = E.clientY, s = o.value;
      try {
        E.target.setPointerCapture(E.pointerId);
      } catch {
      }
      E.preventDefault();
    }
    function g(E) {
      if (!a) return;
      const R = s + (E.clientY - i);
      o.value = Math.max(bn, Math.min(r(), R));
    }
    function f() {
      a = !1;
    }
    function _() {
      o.value > r() && (o.value = r());
    }
    return Rn(() => {
      window.addEventListener("pointermove", g), window.addEventListener("pointerup", f), window.addEventListener("resize", _);
    }), Cn(() => {
      window.removeEventListener("pointermove", g), window.removeEventListener("pointerup", f), window.removeEventListener("resize", _);
    }), (E, R) => (v(), ot(C(xr), {
      meta: e.meta,
      origin: e.origin,
      search: e.search
    }, {
      "before-table": Ye(() => [
        d("div", {
          ref_key: "graphHost",
          ref: t,
          "data-d3-path": "",
          id: "svggraph",
          style: ft({ clear: "both", height: o.value + "px", overflow: "hidden" })
        }, null, 4),
        d("div", cu, [
          d("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: l
          }, null, 32)
        ]),
        R[0] || (R[0] = d("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
};
function fu(e) {
  const t = e || (typeof document < "u" ? document : null);
  if (!(!t || typeof t.querySelectorAll != "function"))
    try {
      t.querySelectorAll("svg").forEach((n) => n.remove());
    } catch {
    }
}
function mu({
  prefix: e = "",
  t = (r) => r,
  d3: n = null
} = {}) {
  let r = [], o = [], a = {}, i = {}, s = {}, l = {}, g = 0, f = 0, _ = 150, E = null, R = null, $ = null, b = null, B = null, k = null, A = null, U = null, W = { translate: [0, 0], scale: 1 }, ie = null, ce = null, oe = null, Q = null, K = !1;
  const J = {}, pe = {}, se = {};
  let re = null;
  function j() {
    if (typeof document > "u" || document.getElementById("frepple-path-styles")) return;
    const p = document.createElement("style");
    p.id = "frepple-path-styles", p.textContent = `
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
`, document.head.appendChild(p);
  }
  const D = () => {
    var p, O;
    if (re) {
      if ((p = re.matches) != null && p.call(re, "#svggraph,[data-d3-single]")) return re;
      const w = (O = re.querySelector) == null ? void 0 : O.call(re, "#svggraph,[data-d3-path]");
      return w || re;
    }
    return typeof document < "u" ? document.getElementById("svggraph") : null;
  };
  function z(p) {
    return p && [
      "operation",
      "operation_alternate",
      "routing",
      "split",
      "alternate",
      "itemsupplier",
      "itemdistribution",
      "itemdistribution_alternate"
    ].includes(p.type);
  }
  function be(p) {
    switch (p) {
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
  function de(p) {
    if (p === void 0 || p === "") return "";
    let O = "";
    for (const w in p) {
      const h = Array.isArray(p[w]) ? p[w][0] : p[w];
      O += h + `<a href="${e}/detail/input/resource/` + window.admin_escape(String(h)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return O;
  }
  function De(p) {
    return p.type === "resource" ? "resource" : p.type === "buffer" ? "buffer" : "operation";
  }
  function ue() {
    return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
  }
  function he(p) {
    if (!p || !p.operation || typeof document > "u") return "";
    const O = document.createElement("div");
    return O.innerHTML = p.operation, (O.textContent || "").trim();
  }
  function ne() {
    const p = typeof window < "u" ? window.jQuery : null;
    if (!p) return { jq: null, grid: null, ids: [] };
    const O = p("#grid");
    if (!O.length) return { jq: p, grid: null, ids: [] };
    try {
      return { jq: p, grid: O, ids: O.jqGrid("getDataIDs") || [] };
    } catch {
      return { jq: p, grid: null, ids: [] };
    }
  }
  function ge() {
    const p = typeof window < "u" ? window.jQuery : null;
    p && p("#grid").find(".table-success").removeClass("table-success");
  }
  function Te(p) {
    const { jq: O, grid: w, ids: h } = ne();
    if (!O || !w) return;
    let I = null;
    for (const Qe of h) {
      const Se = he(w.jqGrid("getRowData", Qe));
      if (Se && p.indexOf(Se) >= 0) {
        const Je = w.find("#" + O.escapeSelector(String(Qe)));
        Je.addClass("table-success"), I || (I = Je);
      }
    }
    if (!I) return;
    const G = I.closest(".ui-jqgrid-bdiv");
    if (!G.length) return;
    const Y = I[0].offsetTop, ke = G.scrollTop(), Re = G.height(), Ue = I.outerHeight();
    (Y < ke || Y + Ue > ke + Re) && G.stop().animate({ scrollTop: Y - Re / 2 + Ue / 2 }, 200);
  }
  function Ae(p) {
    const O = ue();
    O && (O.textContent = p.tooltip ? p.tooltip.join(`
`) : p.name, O.style.display = "block"), Te(p.operationNames || [p.name]);
  }
  function je() {
    const p = ue(), O = typeof window < "u" ? window.jQuery : null, w = n.event;
    if (!p || !O || !w) return;
    const h = O(p).outerWidth(), I = O(p).outerHeight();
    let G = w.clientX + 10, Y = w.clientY - 32;
    G + h > window.innerWidth && (G = w.clientX - h - 10), Y + I > window.innerHeight && (Y = w.clientY - I - 8), Y < 0 && (Y = w.clientY + 16), p.style.left = G + "px", p.style.top = Y + "px";
  }
  function Z() {
    const p = ue();
    p && (p.style.display = "none"), ge();
  }
  function Ee(p) {
    if (!E || !A) return;
    const O = E.attr("viewBox");
    if (!O) return;
    const [w, h, I, G] = O.split(/[\s,]+/).map(Number), Y = W.scale || 1, [ke, Re] = W.translate || [0, 0], Ue = p.x * Y + ke, Qe = p.y * Y + Re, Se = 60;
    if (Ue > w + Se && Ue < w + I - Se && Qe > h + Se && Qe < h + G - Se)
      return;
    const Je = w + I / 2 - p.x * Y, Ze = h + G / 2 - p.y * Y;
    A.translate([Je, Ze]), W = { translate: [Je, Ze], scale: Y };
    const Bt = "translate(" + Je + "," + Ze + ") scale(" + Y + ")";
    for (const Ut of [R, U])
      Ut && Ut.transition().duration(300).attr("transform", Bt);
  }
  function S(p, O) {
    $ && $.each(function(w) {
      if (!w || !(w.id === p.id || w.operationNames && w.operationNames.indexOf(O) >= 0)) return;
      const I = n.select(this);
      this.style.setProperty(
        "--node-translate",
        I.attr("transform") || "translate(0,0)"
      ), I.classed("path-node-highlight", !0);
    });
  }
  function m() {
    $ && n.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
  }
  function F(p) {
    const O = typeof window < "u" ? window.jQuery : null;
    if (!O) return;
    const w = O("#grid").jqGrid("getRowData", O(p).attr("id")), h = he(w);
    if (!h || !(h in a)) return;
    const I = r[a[h]];
    I && (Ee(I), S(I, h));
  }
  function u(p) {
    const O = p.currentTarget;
    oe && clearTimeout(oe), Q = O, oe = setTimeout(() => {
      oe = null, Q === O && F(O);
    }, 1e3);
  }
  function T() {
    oe && (clearTimeout(oe), oe = null), Q = null, m();
  }
  function y() {
    const p = typeof window < "u" ? window.jQuery : null;
    !p || K || (p(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", u), p(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", T), K = !0);
  }
  function M() {
    const p = typeof window < "u" ? window.jQuery : null;
    !p || !K || (p(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), p(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), K = !1);
  }
  function V() {
    const p = D();
    if (!p) return null;
    const O = typeof getComputedStyle == "function" ? getComputedStyle(p) : null, w = O ? (parseFloat(O.paddingLeft) || 0) + (parseFloat(O.paddingRight) || 0) : 0, h = O ? (parseFloat(O.paddingTop) || 0) + (parseFloat(O.paddingBottom) || 0) : 0;
    return {
      el: p,
      width: Math.max(200, (p.clientWidth || 800) - w),
      height: Math.max(150, (p.clientHeight || 400) - h)
    };
  }
  function N(p) {
    let O = p.halfW || 52, w = p.halfH || 14;
    return (p.type === "routing" || p.type === "alternate" || p.type === "split") && p.numsuboperations > 0 && (p.type === "alternate" || p.type === "split" ? w = 13 * (2 + p.numsuboperations) : w = 13 * 1.4), [O, w];
  }
  function L() {
    if (!E) return;
    const p = V();
    if (!p) return;
    let O = 1 / 0, w = -1 / 0, h = 1 / 0, I = -1 / 0;
    for (const Se of r) {
      if (!se[Se.id]) continue;
      const [Je, Ze] = N(Se);
      Se.x - Je < O && (O = Se.x - Je), Se.x + Je > w && (w = Se.x + Je), Se.y - Ze < h && (h = Se.y - Ze), Se.y + Ze > I && (I = Se.y + Ze);
    }
    if (!isFinite(O) || !isFinite(h)) return;
    h -= 50;
    const G = 40;
    let Y = O - G, ke = h - G, Re = w - O + 2 * G, Ue = I - h + 2 * G;
    const Qe = p.width / p.height;
    if (Re / Ue < Qe) {
      const Se = Ue * Qe;
      Y -= (Se - Re) / 2, Re = Se;
    } else {
      const Se = Re / Qe;
      ke -= (Se - Ue) / 2, Ue = Se;
    }
    E.attr("width", p.width).attr("height", p.height).attr("viewBox", Y + " " + ke + " " + Re + " " + Ue), p.el.scrollTop = 0, p.el.scrollLeft = 0;
  }
  function ee() {
    if (!E) return;
    const p = V();
    p && (E.attr("width", p.width), L());
  }
  function fe() {
    if (ce && (clearTimeout(ce), ce = null), !!ie) {
      try {
        ie.disconnect();
      } catch {
      }
      ie = null;
    }
  }
  function ve() {
    fe();
    const p = D();
    !p || typeof ResizeObserver > "u" || (ie = new ResizeObserver(() => {
      ce && clearTimeout(ce), ce = setTimeout(() => {
        ce = null, ee();
      }, 120);
    }), ie.observe(p));
  }
  function le(p, O) {
    const w = {}, h = [p];
    for (w[p] = !0; h.length; ) {
      const I = h.pop();
      for (const G of o) {
        const Y = G.source.id, ke = G.target.id;
        let Re = -1;
        O ? ke === I && (Re = Y) : Y === I && (Re = ke), Re >= 0 && !w[Re] && (w[Re] = !0, h.push(Re));
      }
    }
    return w;
  }
  function We(p) {
    const O = {};
    for (const w of r) w.level === p && (O[w.id] = !0);
    return O;
  }
  function st(p, O) {
    let w = !0;
    for (; w; ) {
      w = !1;
      for (const h of r) {
        if (!p[h.id] || h.parent < 0) continue;
        const I = r[h.parent];
        if (!(!I || I.type !== "routing")) {
          p[I.id] || (p[I.id] = !0, w = !0);
          for (const G of r)
            if (G.parent === I.id) {
              p[G.id] || (p[G.id] = !0, w = !0);
              const Y = le(G.id, O);
              for (const ke in Y)
                p[ke] || (p[ke] = !0, w = !0);
            }
        }
      }
    }
    return p;
  }
  function ro(p, O) {
    let w = !0;
    for (; w; ) {
      w = !1;
      for (const h of r) {
        if (!p[h.id] || h.parent < 0) continue;
        const I = r[h.parent];
        if (!I || I.type !== "routing") continue;
        const G = le(h.id, !0);
        for (const Y in G) {
          const ke = r[parseInt(Y)];
          ke && ke.type === "buffer" && !O[Y] && !p[Y] && (p[Y] = !0, w = !0);
        }
      }
    }
    return p;
  }
  function oo(p, O) {
    let w = !0;
    for (; w; ) {
      w = !1;
      for (const h of r) {
        if (!p[h.id] || !z(h)) continue;
        const I = le(h.id, !0);
        for (const G in I)
          !O[G] && !p[G] && (p[G] = !0, w = !0);
      }
    }
    return p;
  }
  function qn(p, O) {
    for (const w of r) {
      if (w.type !== "resource" || O && O[w.id]) continue;
      let h = !0, I = !1;
      for (const G of o)
        if (G.type === "load" && G.target.id === w.id && (I = !0, !p[G.source.id])) {
          h = !1;
          break;
        }
      I && h && (p[w.id] = !0);
    }
    return p;
  }
  function In(p, O) {
    let w = !0;
    for (; w; ) {
      w = !1;
      for (const h of r) {
        if (p[h.id] || O && O[h.id] || !z(h)) continue;
        let I = !1, G = !0;
        for (const Y of o) {
          if (Y.type !== "flow") continue;
          let ke = null;
          if (Y.source.id === h.id && Y.target.type === "buffer" ? ke = Y.target : Y.target.id === h.id && Y.source.type === "buffer" && (ke = Y.source), !!ke && (I = !0, !p[ke.id])) {
            G = !1;
            break;
          }
        }
        I && G && (p[h.id] = !0, w = !0);
      }
    }
    return p;
  }
  function Hn(p, O) {
    for (const w of r) {
      if (w.type !== "buffer" || O[w.id]) continue;
      let h = !1, I = !0;
      for (const G of o)
        if (G.type === "flow" && G.target.id === w.id && z(G.source) && (h = !0, !p[G.source.id])) {
          I = !1;
          break;
        }
      h && I && (p[w.id] = !0);
    }
    return p;
  }
  function zn() {
    for (const h of r) se[h.id] = !0;
    const p = {};
    let O = null, w = null;
    for (const h in J)
      J[h] && (O === null || parseFloat(h) < O) && (O = parseFloat(h));
    for (const h in pe)
      pe[h] && (w === null || parseFloat(h) > w) && (w = parseFloat(h));
    if (O !== null) {
      let h = {};
      const I = We(O);
      for (const G in I) p[G] = !0;
      for (const G in I) {
        const Y = le(parseInt(G), !0);
        for (const ke in Y) I[ke] || (h[ke] = !0);
      }
      h = st(h, !0), h = Hn(h, p), h = In(h, p), h = qn(h, p);
      for (const G in h)
        p[G] || (se[G] = !1);
    }
    if (w !== null) {
      let h = {};
      const I = We(w), G = {};
      for (const Y in I) {
        p[Y] = !0;
        const ke = le(parseInt(Y), !0);
        for (const Re in ke) G[Re] = !0;
      }
      for (const Y in I) {
        const ke = le(parseInt(Y), !1);
        for (const Re in ke) I[Re] || (h[Re] = !0);
      }
      h = st(h, !1), h = oo(h, G), h = ro(h, G), h = Hn(h, p), h = In(h, p), h = qn(h, p);
      for (const Y in h)
        p[Y] || (se[Y] = !1);
    }
    $ && $.style("display", (h) => se[h.id] ? null : "none"), b && b.style(
      "display",
      (h) => se[h.source.id] && se[h.target.id] ? null : "none"
    ), B && (B.style("display", (h) => {
      for (const I in J)
        if (J[I] && h.level > parseFloat(I)) return "none";
      for (const I in pe)
        if (pe[I] && h.level < parseFloat(I)) return "none";
      return null;
    }), B.selectAll("line.level-upstream-vertical").style(
      "display",
      (h) => h.show_upstream && !J[h.level] ? null : "none"
    ), B.selectAll("line.level-downstream-vertical").style(
      "display",
      (h) => h.show_downstream && !pe[h.level] ? null : "none"
    )), Wn();
  }
  function ao(p, O) {
    const w = O === "upstream" ? J : pe;
    if (w[p]) delete w[p];
    else {
      for (const h in w) w[h] && delete w[h];
      w[p] = !0;
    }
    zn();
  }
  function vt(p, O) {
    n.event.stopPropagation(), ao(p.level, O);
  }
  function io(p) {
    if (p.parent >= 0 && p.suboperindex >= 0) {
      const O = r[p.parent], w = O && O.halfW ? 2 * O.halfW : 105, h = O && O.numsuboperations > 0 ? O.numsuboperations : 1, I = 8, G = 4, Y = (w - 2 * I) / h;
      p._subopW = Y - 2 * G;
    }
    return "translate(" + p.x + " " + p.y + ")";
  }
  function so(p) {
    const O = 2 * p.alpha / 10;
    $.attr("transform", (w) => {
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
      ].includes(w.type))
        if (w.parent >= 0)
          if (w.suboperindex < 0)
            w.x = r[w.parent].x, w.y = r[w.parent].y + (w.suboperindex + r[w.parent].numsuboperations + 1) * 30 - 5;
          else {
            const h = r[w.parent], I = h && h.halfW ? 2 * h.halfW : 105, G = I / 2, Y = 8;
            w.y = r[w.parent].y, w.x = r[w.parent].x - G + Y + (w.suboperindex - 0.5) * (I - 2 * Y) / r[w.parent].numsuboperations;
          }
        else
          w.x = _ * (0.5 + f - w.level), w.type !== "buffer" && (w.y += (1e3 - w.y) * O);
      else w.parent < 0 && (w.type !== "resource" && (w.x = _ * (0.5 + f - w.level)), w.y += (1e3 - w.y) * O);
      return io(w);
    }), lo();
  }
  function lo() {
    b && b.attr("d", function(p) {
      const O = p.source, w = p.target, h = (O.x + w.x) / 2;
      return `M${O.x},${O.y} C${h},${O.y} ${h},${w.y} ${w.x},${w.y}`;
    });
  }
  function Wn() {
    if (!B) return;
    let p = 1 / 0;
    for (const w of r) {
      let h = w.y;
      w.type === "resource" ? h = w.y - (w.halfH || 14) : (w.type === "routing" || w.type === "alternate" || w.type === "split") && w.numsuboperations && (h = w.type === "routing" ? w.y - 40 : w.y - 13), h < p && (p = h);
    }
    isFinite(p) || (p = 60);
    const O = p - 40;
    B.attr("transform", (w) => "translate(" + w.x + " " + O + ")");
  }
  function Vn(p) {
    const O = n, w = D();
    if (!O || !w) return;
    r = [], o = [], a = {}, i = {}, s = {}, l = {}, g = 0, f = 0;
    for (const P in J) delete J[P];
    for (const P in pe) delete pe[P];
    const h = p && p.rows || [];
    let I = -1;
    const G = {};
    for (const P of h) {
      const ye = P.operation || P.item || P.id;
      if (!ye || ye in a && P.type !== "purchase") continue;
      const qe = parseInt(P.realdepth) || 0;
      l[qe] = !0, qe < g && (g = qe), qe > f && (f = qe);
      let ct = -1;
      P.parentoper != null && P.parentoper in a && (ct = a[P.parentoper]);
      let et = "operation";
      (P.alternate === "true" || P.alternate === !0) && (et = "operation_alternate"), ["alternate", "routing", "split"].includes(P.type) ? et = P.type : P.type === "purchase" ? et = "itemsupplier" : P.type === "distribution" && (et = P.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const on = P.numsuboperations != null ? Math.abs(parseInt(P.numsuboperations)) : 0;
      let Ie = -1;
      if (et === "itemsupplier" && Array.isArray(P.buffers)) {
        const Oe = P.buffers.map((Fe) => Fe[0]).sort().join("|");
        Oe && Oe in G && (Ie = G[Oe]);
      }
      if (Ie < 0)
        I += 1, Ie = r.push({
          id: I,
          level: qe,
          name: ye,
          operationNames: [ye],
          item: P.item || ye,
          tooltip: P.type === "purchase" ? [ye.replace(" from ", ` from:
`) + " (" + (P.priority || 1) + ")"] : [ye],
          weight: 1,
          type: et,
          parent: ct,
          suboperindex: P.suboperation != null ? parseInt(P.suboperation) : 0,
          numsuboperations: on,
          halfW: 52,
          halfH: 13,
          y: 1e3 + I,
          charge: ct > -1 ? 0 : -200
        }) - 1;
      else if (et === "itemsupplier") {
        const Oe = ye.split(" from "), Fe = (Oe.length > 1 ? Oe[1] : ye) + " (" + (P.priority || 1) + ")", lt = r[Ie];
        lt.tooltip.indexOf(Fe) < 0 && lt.tooltip.push(Fe), lt.operationNames.indexOf(ye) < 0 && lt.operationNames.push(ye);
      }
      if (a[ye] = r[Ie].id, Array.isArray(P.blockedby))
        for (const Oe of P.blockedby)
          Oe && Oe[0] in a && o.push({ source: r[a[Oe[0]]], target: r[Ie], type: "depends" });
      if (Array.isArray(P.blocking))
        for (const Oe of P.blocking)
          Oe && Oe[0] in a && o.push({ source: r[Ie], target: r[a[Oe[0]]], type: "depends" });
      if (Array.isArray(P.resources))
        for (const Oe of P.resources) {
          const Fe = Oe && Oe[0];
          Fe && (Fe in i || (I += 1, i[Fe] = r.push({
            id: I,
            level: qe,
            name: Fe,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + I,
            charge: -200
          }) - 1), o.push({ source: r[Ie], target: r[i[Fe]], type: "load" }));
        }
      if (Array.isArray(P.buffers))
        for (const Oe of P.buffers) {
          const Fe = Oe && Oe[0];
          if (!Fe) continue;
          const lt = Oe[1] > 0, Yn = Oe[2] === "infinite", pt = lt ? qe - 0.5 : qe + 0.5;
          if (pt < g && (g = pt), pt > f && (f = pt), Fe in s) {
            const an = r[s[Fe]];
            an.level < pt && (an.level = pt), Yn && (an.infinite = !0), lt ? o.push({ source: r[Ie], target: r[s[Fe]], type: "flow" }) : o.push({ source: r[s[Fe]], target: r[Ie], type: "flow" });
          } else
            I += 1, s[Fe] = r.push({
              id: I,
              level: pt,
              name: Fe,
              weight: 1,
              type: "buffer",
              infinite: Yn,
              parent: -1,
              suboperindex: 0,
              numsuboperations: 0,
              halfW: 30,
              halfH: 10,
              y: 1050,
              charge: -200
            }) - 1, lt ? o.push({ source: r[Ie], target: r[s[Fe]], type: "flow" }) : o.push({ source: r[s[Fe]], target: r[Ie], type: "flow" });
        }
    }
    if (!r.length) return;
    let Y = !0, ke = 50;
    for (; Y && ke-- > 0; ) {
      Y = !1;
      for (const P of o) {
        if (P.type !== "flow" && P.type !== "depends") continue;
        const ye = P.source, qe = P.target;
        if (P.type === "depends" && ye.parent >= 0 && ye.parent === qe.parent) continue;
        let ct = ye.level;
        ye.parent >= 0 && r[ye.parent] && (ct = Math.max(ct, r[ye.parent].level));
        let et = qe.level;
        if (qe.parent >= 0 && r[qe.parent] && (et = Math.max(et, r[qe.parent].level)), ct > et) continue;
        const on = ye.type === "buffer" || qe.type === "buffer" ? 0.5 : 1, Ie = et + on;
        let Oe = ye;
        ye.parent >= 0 && r[ye.parent] && (Oe = r[ye.parent]), Oe.level < Ie && (Oe.level = Ie, Ie > f && (f = Ie), Y = !0);
      }
    }
    const Re = {};
    for (const P of r) Re[P.level] = !0;
    const Ue = Object.keys(Re).map(parseFloat).sort((P, ye) => P - ye), Qe = {};
    for (let P = 0; P < Ue.length; P++) Qe[Ue[P]] = P * 0.5;
    for (const P of r) P.level = Qe[P.level];
    const Se = {};
    for (const P in l) {
      const ye = parseFloat(P);
      Qe[ye] !== void 0 && (Se[Qe[ye]] = !0);
    }
    l = Se, g = Ue.length > 0 ? 0 : g, f = Ue.length > 0 ? (Ue.length - 1) * 0.5 : f, w.innerHTML = "", j();
    const Je = V(), Ze = Je ? Je.width : w.clientWidth || 800, Bt = 2e3;
    _ = Ze / (f - g + 1), _ < 500 && (_ = 500);
    for (const P of r) P.x = _ * (0.5 + f - P.level);
    k = O.layout.force().charge((P) => P.charge || -200).linkDistance(70).size([Ze, Bt]).nodes(r).links(o).start(), E = O.select(w).append("svg").attr("width", Ze).attr("height", Bt).attr("preserveAspectRatio", "xMinYMin meet"), R = E.append("g");
    const Ut = E.append("defs"), Gn = (P, ye) => {
      Ut.append("marker").attr("id", P).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", ye);
    };
    Gn("path-arrow", "#475569"), Gn("path-arrow-load", "#94a3b8"), b = R.selectAll("path.graphlink").data(o).enter().append("path").attr("class", (P) => "graphlink " + P.type).attr("fill", "none").attr(
      "stroke",
      (P) => P.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (P) => P.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (P) => P.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (P) => P.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), $ = R.selectAll("g.path-node").data(r).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(P) {
      O.event && O.event.defaultPrevented || (window.location.href = `${e}/detail/input/${De(P)}/${window.admin_escape(P.name)}/`);
    }).on("mouseover", function(P) {
      Ae(P);
    }).on("mousemove", function() {
      je();
    }).on("mouseout", function() {
      const P = n.event;
      P && P.relatedTarget && this.contains(P.relatedTarget) || Z();
    }).call(k.drag), $.filter((P) => P.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (P) => be(P.type)), $.filter((P) => P.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (P) => be(P.type)), $.filter((P) => P.type !== "resource" && P.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (P) => be(P.type)), $.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((P) => P.name && P.name.length > 16 ? P.name.slice(0, 15) + "…" : P.name), k.on("tick", so), uo(), A = O.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
      W = {
        translate: [O.event.translate[0], O.event.translate[1]],
        scale: O.event.scale
      };
      const P = "translate(" + W.translate + ") scale(" + W.scale + ")";
      R.attr("transform", P), U && U.attr("transform", P);
    }), E.call(A).on("dblclick.zoom", null), zn(), y(), ve(), L();
  }
  function uo(p) {
    const O = [];
    for (const h in l) O.push(parseFloat(h));
    O.sort((h, I) => h - I);
    const w = [];
    for (let h = 0; h < O.length; h++)
      w.push({
        level: O[h],
        x: _ * (0.5 + f - O[h]),
        y: 900,
        show_upstream: h < O.length - 1,
        show_downstream: h > 0
      });
    U = E.append("svg:g"), B = U.selectAll("g.level-control").data(w).enter().append("svg:g").attr("class", "level-control").attr("transform", (h) => "translate(" + h.x + " " + h.y + ")"), B.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (h) => h.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (h) => vt(h, "upstream")).append("svg:title").text(t("Collapse/expand upstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (h) => h.show_upstream ? null : "none").on("click", (h) => vt(h, "upstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (h) => h.show_upstream ? null : "none").on("click", (h) => vt(h, "upstream")), B.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (h) => h.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (h) => vt(h, "downstream")).append("svg:title").text(t("Collapse/expand downstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (h) => h.show_downstream ? null : "none").on("click", (h) => vt(h, "downstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (h) => h.show_downstream ? null : "none").on("click", (h) => vt(h, "downstream")), Wn();
  }
  return {
    id: "path",
    globals: { reslistfmt: de },
    mount(p, O) {
      if (p && (re = p), O)
        try {
          Vn(O);
        } catch (w) {
          console.error("Failed to draw the supply path graph", w);
        }
    },
    update(p) {
      if (p)
        try {
          Vn(p);
        } catch (O) {
          console.error("Failed to draw the supply path graph", O);
        }
    },
    resize: ee,
    destroy(p = null) {
      if (M(), fe(), oe && (clearTimeout(oe), oe = null), Q = null, Z(), m(), k && k.stop(), E)
        try {
          E.remove();
        } catch {
        }
      try {
        fu(p || re);
      } catch {
      }
      $ = null, b = null, B = null, U = null, E = null, R = null, W = { translate: [0, 0], scale: 1 }, (!p || p === re) && (re = null);
    }
  };
}
const hu = {
  key: 0,
  class: "text-center mt-5"
}, gu = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, wu = {
  __name: "PathReportView",
  setup(e) {
    Tn(vo, mu);
    const { meta: t, loading: n, error: r, isNotFound: o, reload: a, origin: i, search: s } = Pn(["path"]);
    return (l, g) => (v(), x("div", null, [
      C(n) ? (v(), x("div", hu, [...g[1] || (g[1] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : C(o) ? (v(), ot(C($n), { key: 1 })) : C(r) ? (v(), x("div", gu, [
        ae(H(C(X)("Failed to load this report.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: g[0] || (g[0] = $e((...f) => C(a) && C(a)(...f), ["prevent"]))
        }, H(C(X)("Retry")), 1)
      ])) : C(t) ? (v(), ot(pu, {
        key: 3,
        meta: C(t),
        origin: C(i),
        search: C(s)
      }, null, 8, ["meta", "origin", "search"])) : te("", !0)
    ]));
  }
};
function yu(e, t, n) {
  const r = window.gettext ? window.gettext("days") : "days";
  let o = 0, a = 0, i, s = [], l = [];
  if (e === void 0 || e === "" || e === null) return "";
  if (typeof e == "number")
    a = e, i = Math.sign(a);
  else
    switch (i = e.indexOf("-") > -1 ? -1 : 1, s = e.replace(/ +/g, " ").split(" "), s.length === 1 ? (l = e.split(":"), o = 0) : (l = s[1].split(":"), o = s[0] !== "" ? parseFloat(s[0]) : 0), l.length) {
      case 0:
        a = Math.abs(o) * 86400;
        break;
      case 1:
        a = Math.abs(o) * 86400 + (l[0] !== "" ? Math.abs(parseFloat(l[0])) : 0);
        break;
      case 2:
        a = Math.abs(o) * 86400 + (l[0] !== "" ? Math.abs(parseFloat(l[0])) : 0) * 60 + (l[1] !== "" ? parseFloat(l[1]) : 0);
        break;
      default:
        a = Math.abs(o) * 86400 + (l[0] !== "" ? Math.abs(parseFloat(l[0])) : 0) * 3600 + (l[1] !== "" ? parseFloat(l[1]) : 0) * 60 + (l[2] !== "" ? parseFloat(l[2]) : 0);
    }
  a = Math.abs(a), o = i < 0 ? Math.floor(a / 86400) : Math.ceil(a / 86400);
  let g = "";
  const f = i * o;
  return f <= 0 ? g = '<div class="invStatus" style="background-color: #008000">' : f > 7 ? g = '<div class="invStatus" style="background-color: #f00">' : g = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - f / 7) * 255) + ',0)">', g + (i * o).toString() + " " + r + "</div>";
}
function bu(e, t, n) {
  const r = parseFloat(n.plannedquantity);
  return (isNaN(r) || parseFloat(n.quantity) - r > 0) && n.status !== "closed" && n.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(e) + "</div>" : window.grid.formatNumber(e);
}
function vu(e, t, n) {
  const r = parseFloat(n.delay);
  return isNaN(r) || n.status === "closed" || n.status === "canceled" ? "" : r <= 0 ? 'style="background-color: #008000"' : r > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - r / 7) * 255) + ',0)"';
}
function ku() {
  return { globals: { delayfmt: yu, plannedquantitycellattr: bu } };
}
function _u() {
  return { globals: { enddatecellattr: vu } };
}
const xu = {
  __name: "DemandListView",
  setup(e) {
    return Tn(Sr, ku), (t, n) => (v(), ot(C(An), null, {
      save_undo_buttons: Ye((r) => [
        tt(t.$slots, "save_undo_buttons", nt(rt(r)))
      ]),
      toolicons: Ye((r) => [
        tt(t.$slots, "toolicons", nt(rt(r)))
      ]),
      "toolicons-extra": Ye((r) => [
        tt(t.$slots, "toolicons-extra", nt(rt(r)))
      ]),
      after_table: Ye((r) => [
        tt(t.$slots, "after_table", nt(rt(r)))
      ]),
      _: 3
    }));
  }
}, Su = {
  __name: "DeliveryOrderListView",
  setup(e) {
    return Tn(Sr, _u), (t, n) => (v(), ot(C(An), null, {
      save_undo_buttons: Ye((r) => [
        tt(t.$slots, "save_undo_buttons", nt(rt(r)))
      ]),
      toolicons: Ye((r) => [
        tt(t.$slots, "toolicons", nt(rt(r)))
      ]),
      "toolicons-extra": Ye((r) => [
        tt(t.$slots, "toolicons-extra", nt(rt(r)))
      ]),
      after_table: Ye((r) => [
        tt(t.$slots, "after_table", nt(rt(r)))
      ]),
      _: 3
    }));
  }
}, Eu = {
  __name: "InputGridReportView",
  setup(e) {
    return (t, n) => (v(), ot(C(An), null, {
      save_undo_buttons: Ye((r) => [
        tt(t.$slots, "save_undo_buttons", nt(rt(r)))
      ]),
      toolicons: Ye((r) => [
        tt(t.$slots, "toolicons", nt(rt(r)))
      ]),
      "toolicons-extra": Ye((r) => [
        tt(t.$slots, "toolicons-extra", nt(rt(r)))
      ]),
      after_table: Ye((r) => [
        tt(t.$slots, "after_table", nt(rt(r)))
      ]),
      _: 3
    }));
  }
}, rn = (e) => (t, n, r) => ({
  path: t,
  name: n,
  component: e,
  meta: { app: "input", reportKey: r }
}), Me = rn(Eu), Ou = rn(xu), vn = rn(Su), we = (e, t, n) => ({
  path: e,
  name: t,
  component: Md,
  meta: { app: "input", reportKey: n }
}), it = rn(wu), Du = [
  // Master data grids.
  Me("/data/input/buffer/", "input-buffer-list", "freppledb.input.views.inventory.BufferList"),
  Me("/data/input/calendar/", "input-calendar-list", "freppledb.input.views.manufacturing.CalendarList"),
  Me("/data/input/calendarbucket/", "input-calendarbucket-list", "freppledb.input.views.manufacturing.CalendarBucketList"),
  Me("/data/input/customer/", "input-customer-list", "freppledb.input.views.sales.CustomerList"),
  vn("/data/input/deliveryorder/", "input-deliveryorder-list", "freppledb.input.views.sales.DeliveryOrderList"),
  Ou("/data/input/demand/", "input-demand-list", "freppledb.input.views.sales.DemandList"),
  Me("/data/input/item/", "input-item-list", "freppledb.input.views.sales.ItemList"),
  Me("/data/input/itemdistribution/", "input-itemdistribution-list", "freppledb.input.views.inventory.ItemDistributionList"),
  Me("/data/input/itemsupplier/", "input-itemsupplier-list", "freppledb.input.views.purchasing.ItemSupplierList"),
  Me("/data/input/location/", "input-location-list", "freppledb.input.views.sales.LocationList"),
  Me("/data/input/operation/", "input-operation-list", "freppledb.input.views.manufacturing.OperationList"),
  Me("/data/input/operationdependency/", "input-operationdependency-list", "freppledb.input.views.manufacturing.OperationDependencyList"),
  Me("/data/input/operationmaterial/", "input-operationmaterial-list", "freppledb.input.views.manufacturing.OperationMaterialList"),
  Me("/data/input/operationresource/", "input-operationresource-list", "freppledb.input.views.manufacturing.OperationResourceList"),
  Me("/data/input/resourceskill/", "input-resourceskill-list", "freppledb.input.views.capacity.ResourceSkillList"),
  Me("/data/input/setupmatrix/", "input-setupmatrix-list", "freppledb.input.views.capacity.SetupMatrixList"),
  Me("/data/input/setuprule/", "input-setuprule-list", "freppledb.input.views.capacity.SetupRuleList"),
  Me("/data/input/skill/", "input-skill-list", "freppledb.input.views.capacity.SkillList"),
  Me("/data/input/supplier/", "input-supplier-list", "freppledb.input.views.purchasing.SupplierList"),
  vn("/data/input/deliveryorder/item/:name(.+)/", "input-deliveryorder-item", "freppledb.input.views.sales.DeliveryOrderList"),
  vn("/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-deliveryorder-consumed", "freppledb.input.views.sales.DeliveryOrderList"),
  Me("/data/input/resource/", "input-resource-list", "freppledb.input.views.capacity.ResourceList"),
  // Work orders.
  we("/data/input/workorder/", "input-workorder-list", "freppledb.input.views.manufacturing.WorkOrderList"),
  we("/data/input/workorder/item/:name(.+)/", "input-workorder-item", "freppledb.input.views.manufacturing.WorkOrderList"),
  we("/data/input/workorder/location/:name(.+)/", "input-workorder-location", "freppledb.input.views.manufacturing.WorkOrderList"),
  we("/data/input/workorder/operation/:name(.+)/", "input-workorder-operation", "freppledb.input.views.manufacturing.WorkOrderList"),
  we("/data/input/workorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-workorder-consumed", "freppledb.input.views.manufacturing.WorkOrderList"),
  we("/data/input/workorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-workorder-produced", "freppledb.input.views.manufacturing.WorkOrderList"),
  we("/data/input/workorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-workorder-operationplanmaterial", "freppledb.input.views.manufacturing.WorkOrderList"),
  // Purchase orders.
  we("/data/input/purchaseorder/", "input-purchaseorder-list", "freppledb.input.views.purchasing.PurchaseOrderList"),
  we("/data/input/purchaseorder/item/:name(.+)/", "input-purchaseorder-item", "freppledb.input.views.purchasing.PurchaseOrderList"),
  we("/data/input/purchaseorder/location/:name(.+)/", "input-purchaseorder-location", "freppledb.input.views.purchasing.PurchaseOrderList"),
  we("/data/input/purchaseorder/supplier/:name(.+)/", "input-purchaseorder-supplier", "freppledb.input.views.purchasing.PurchaseOrderList"),
  we("/data/input/purchaseorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-purchaseorder-produced", "freppledb.input.views.purchasing.PurchaseOrderList"),
  we("/data/input/purchaseorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-purchaseorder-operationplanmaterial", "freppledb.input.views.purchasing.PurchaseOrderList"),
  // Manufacturing orders.
  we("/data/input/manufacturingorder/", "input-manufacturingorder-list", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  we("/data/input/manufacturingorder/item/:name(.+)/", "input-manufacturingorder-item", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  we("/data/input/manufacturingorder/location/:name(.+)/", "input-manufacturingorder-location", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  we("/data/input/manufacturingorder/operation/:name(.+)/", "input-manufacturingorder-operation", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  we("/data/input/manufacturingorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-manufacturingorder-consumed", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  we("/data/input/manufacturingorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-manufacturingorder-produced", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  we("/data/input/manufacturingorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-manufacturingorder-operationplanmaterial", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  // Distribution orders.
  we("/data/input/distributionorder/", "input-distributionorder-list", "freppledb.input.views.inventory.DistributionOrderList"),
  we("/data/input/distributionorder/item/:name(.+)/", "input-distributionorder-item", "freppledb.input.views.inventory.DistributionOrderList"),
  we("/data/input/distributionorder/location/:name(.+)/in/", "input-distributionorder-location-in", "freppledb.input.views.inventory.DistributionOrderList"),
  we("/data/input/distributionorder/location/:name(.+)/out/", "input-distributionorder-location-out", "freppledb.input.views.inventory.DistributionOrderList"),
  we("/data/input/distributionorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-distributionorder-consumed", "freppledb.input.views.inventory.DistributionOrderList"),
  we("/data/input/distributionorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-distributionorder-produced", "freppledb.input.views.inventory.DistributionOrderList"),
  we("/data/input/distributionorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-distributionorder-operationplanmaterial", "freppledb.input.views.inventory.DistributionOrderList"),
  // Operationplan detail screens.
  we("/data/input/operationplanmaterial/", "input-operationplanmaterial-list", "freppledb.input.views.inventory.InventoryDetail"),
  we("/data/input/operationplanmaterial/buffer/:name(.+)/", "input-operationplanmaterial-buffer", "freppledb.input.views.inventory.InventoryDetail"),
  we("/data/input/operationplanmaterial/item/:name(.+)/", "input-operationplanmaterial-item", "freppledb.input.views.inventory.InventoryDetail"),
  we("/data/input/operationplanresource/", "input-operationplanresource-list", "freppledb.input.views.capacity.ResourceDetail"),
  we("/data/input/operationplanresource/resource/:name(.+)/", "input-operationplanresource-resource", "freppledb.input.views.capacity.ResourceDetail"),
  // The calendar detail screen.
  {
    path: "/data/input/calendardetail/:name(.+)/",
    name: "input-calendardetail",
    component: uu,
    meta: { app: "input", reportKey: "freppledb.input.views.manufacturing.CalendarDetail" }
  },
  // Supply path (upstream) and where-used (downstream) trees.
  // PathReportView imports the D3 path renderer.
  it("/supplypath/buffer/:name(.+)/", "input-supplypath-buffer", "freppledb.input.views.utils.UpstreamBufferPath"),
  it("/supplypath/demand/:name(.+)/", "input-supplypath-demand", "freppledb.input.views.utils.UpstreamDemandPath"),
  it("/supplypath/item/:name(.+)/", "input-supplypath-item", "freppledb.input.views.utils.UpstreamItemPath"),
  it("/supplypath/operation/:name(.+)/", "input-supplypath-operation", "freppledb.input.views.utils.UpstreamOperationPath"),
  it("/supplypath/resource/:name(.+)/", "input-supplypath-resource", "freppledb.input.views.utils.UpstreamResourcePath"),
  it("/whereused/buffer/:name(.+)/", "input-whereused-buffer", "freppledb.input.views.utils.DownstreamBufferPath"),
  it("/whereused/item/:name(.+)/", "input-whereused-item", "freppledb.input.views.utils.DownstreamItemPath"),
  it("/whereused/operation/:name(.+)/", "input-whereused-operation", "freppledb.input.views.utils.DownstreamOperationPath"),
  it("/whereused/resource/:name(.+)/", "input-whereused-resource", "freppledb.input.views.utils.DownstreamResourcePath")
], Ru = "/spa/api/input/context/", Xu = { app: "input", routes: Du, contextPath: Ru };
export {
  Ru as contextPath,
  Xu as default,
  Du as routes
};
