import { reactive as oo, ref as me, toValue as yn, computed as xe, openBlock as v, createElementBlock as x, normalizeClass as Fe, Fragment as Ce, toDisplayString as H, createCommentVNode as te, normalizeStyle as ut, createElementVNode as d, createTextVNode as ae, renderList as Be, withModifiers as Ae, createVNode as ze, unref as C, watch as bn, onMounted as En, onBeforeUnmount as On, withDirectives as Pe, vShow as zn, nextTick as ao, resolveDirective as io, withCtx as Qt, createBlock as tt, createStaticVNode as so, vModelText as Et, vModelCheckbox as lo, createSlots as uo, renderSlot as co, normalizeProps as po, guardReactiveProps as fo } from "vue";
import { useRoute as mo } from "vue-router";
import { callWidget as Wn, publishPreferences as ho, t as K, useSpaStore as wr, DetailHeader as go, capfirst as _e, useReportScreen as Rn, NotFound as Dn, clearScopedSvgs as Mt, useD3Chart as wo, FreppleGrid as yr, apiFetch as Vn, GridReportView as yo } from "@spa";
const bo = "operationplan:mount-request", vo = "operationplan:mounted", ko = "operationplan:unmount-request", _o = "operationplan:unmounted", kt = oo({
  dirty: {}
});
function Ot(e) {
  return String(e).padStart(2, "0");
}
function xo(e) {
  const t = e instanceof Date ? e : new Date(e);
  return `${t.getFullYear()}-${Ot(t.getMonth() + 1)}-${Ot(t.getDate())} ${Ot(t.getHours())}:${Ot(t.getMinutes())}:${Ot(t.getSeconds())}`;
}
function So(e, t, n, r = {}) {
  if (!e || !t) return;
  const o = n instanceof Date ? xo(n) : n, a = kt.dirty[e] || { id: e };
  r.hasOperationplanReference && (a.operationplan__reference = e), a[t] = o, kt.dirty[e] = a;
}
function Gn() {
  kt.dirty = {};
}
function Eo() {
  return Object.values(kt.dirty);
}
function Oo() {
  return Object.keys(kt.dirty).length > 0;
}
const Ro = [
  { src: "/static/common/src/preferencesService.js" },
  { src: "/static/common/src/favoritesService.js" },
  // The widget is an ES module build: as a module it keeps its top-level
  // bindings private (a classic script leaks them as globals).
  { src: "/static/input/main.js", module: !0 },
  { src: "/static/js/frepple-favoritedetails.min.js" }
];
function Do(e, t = !1) {
  return new Promise((n, r) => {
    if (document.querySelector(`script[data-spa-op="${e}"]`)) {
      n();
      return;
    }
    const a = document.createElement("script");
    t && (a.type = "module"), a.src = e, a.dataset.spaOp = e, a.onload = () => n(), a.onerror = () => r(new Error(`failed to load ${e}`)), document.head.appendChild(a);
  });
}
function Co({ meta: e, origin: t, store: n, t: r }) {
  let o = "table";
  const a = me("table");
  let i = "duration", s = "asc", l = null, g = null, f = !1;
  const _ = me("idle"), E = me(null), D = me(null);
  let A = 0;
  const b = e.extra && e.extra.proxied ? `/svc/${n.database}/` : `${location.protocol}//${e.extra && e.extra.port}/`, B = e.extra && e.extra.token || "";
  let k = e.filters || void 0, $ = k;
  const U = e.report || {}, W = e.permissions || {}, ie = !!(U.editable && W.haschangeperm);
  function ce() {
    window.reportkey = e.reportkey, ho(e), window.initialfilter = k, window.default_sort = e.default_sort || "", window.currency = "", window.editable = ie, window.service_url = b, window.svc_url = b, window.operationplanChanges = {}, window.isDataSaved = !1, window.mode = o, window.service_token = B, window.groupingcfg = e.extra && e.extra.groupingcfg || null, window.groupBy = e.extra && e.extra.groupBy || null, window.default_operationplan_type = e.extra && e.extra.default_operationplan_type || null, window.language = n.language, window.currentdate = e.extra && e.extra.currentdate, window.actions = {};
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
  function X(u) {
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
  function R(u, T) {
    window.preferences.height = Math.floor(window.jQuery("#content-main").height()), o = u, window.mode = u, window.preferences.mode = u, a.value = u, se("setMode", { mode: u }), J(u), X(T), window.grid.saveColumnConfiguration();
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
      let F = V;
      const L = M("#grid").jqGrid("getGridParam", "colModel") || [];
      let ee = null;
      const fe = "operationplan__" + V;
      for (const ve of L)
        if (ve.name === T) {
          F = T, ee = T;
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
      ee && (F = ee), M("#grid").jqGrid("setCell", u, F, y, "dirty-cell"), M("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
    }
  }
  window.displayongrid = be;
  function de(u, T) {
    const y = window.jQuery, M = T && T.height ? T.height() : y("#content-main").height();
    y("#grid").setGridWidth(y("#content-main").width()), y("#grid").setGridHeight(M - 60), y(".column-body").removeClass("d-none").css("height", M - 60);
  }
  window.setHeights = de;
  function Re() {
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
  window.extraPreference = Re;
  function ue(u) {
    return $ = u, k = u, !!(window.preferences && window.preferences.mode === "kanban" || window.preferences && window.preferences.mode && window.preferences.mode.startsWith("calendar"));
  }
  window.extraSearchUpdate = ue;
  function he() {
    const u = window.jQuery;
    if (o === "kanban" || String(o).startsWith("calendar")) {
      k = $;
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
        const F = u("#grid").getRowData(M), L = F.operationplan__reference ? F.operationplan__reference : M, fe = (u("#grid").jqGrid("getGridParam", "selarrrow") || []).filter((le) => String(le) !== "cb"), ve = fe.map((le) => {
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
        const F = u("#grid").jqGrid("getGridParam", "selarrrow") || [];
        window.upload.selectedRows = F.filter((L) => L.id !== "cb"), window.upload.selectedReferences = window.upload.selectedRows.map((L) => u("#grid").getRowData(L).operationplan__reference || L);
      },
      afterSaveCell: function(M, V, F) {
        const L = u("#grid").getRowData(M), ee = L.operationplan__reference ? L.operationplan__reference : M;
        se("displayonpanel", { rowid: M, reference: ee, field: V, value: F }), window.isDataSaved = !1;
      },
      multiboxonly: !1,
      loadComplete: function(M) {
        Te();
      }
    };
    return ie && (y.cellEdit = !0, y.cellsubmit = "clientArray", y.editurl = t.path + t.prefix, y.afterEditCell = window.grid.afterEditCell, y.beforeSaveCell = window.upload.select), T && (y.multiselect = !0, y.noCellSelection = !0, y.formatCell = function(M, V, F, L, ee) {
      return window.editrow = L, window.editcol = ee, F;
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
    const F = z()[0];
    if (z().length === 1) {
      const L = T("#grid").getRowData(F), ee = L.operationplan__reference ? L.operationplan__reference : F;
      se("displayonpanel", L), se("singleSelect", {
        execute: "displayInfo",
        reference: ee,
        selectedRows: [F],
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
  function $e() {
    const u = window.jQuery;
    u("#grid").jqGrid(ge()), U.frozenColumns > 0 && u("#grid").jqGrid("setFrozenColumns"), ie && u("th").bindFirst("click", window.upload.validateSort), e.filters && window.grid.getFilterGroup(u("#grid"), e.filters, !0, u("#curfilter")), u("#grid").jqGrid("setGridParam", { singleSelectClickMode: "selectonly" });
  }
  function Me() {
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
    const T = ++A;
    ce(), await Me(), _.value = "loading", E.value = null;
    try {
      await Promise.all(
        Ro.map((y) => Do(y.src, y.module))
      );
    } catch (y) {
      if (T !== A) return;
      _.value = "error", E.value = y && y.message || String(y), f = !1;
      return;
    }
    if (T === A) {
      try {
        await Wn(bo, vo, { target: document.getElementById("app") });
      } catch (y) {
        if (T !== A) return;
        _.value = "error", E.value = y && y.message || "Detail panel failed to load", f = !1;
        return;
      }
      if (T === A) {
        if (_.value = "ready", E.value = null, re(), $e(), window.preferences && window.preferences.height) {
          const y = Math.max(150, Math.floor(window.preferences.height));
          u("#content-main").css("height", y + "px"), D.value = y, setTimeout(de, 100);
        } else
          D.value = Math.max(150, u("#content-main").height() || 220);
        S(), X(o === "table" ? "gridmode" : o === "kanban" ? "kanbanmode" : "calendarmode"), J(o);
        try {
          const y = document.getElementById("resize-handle"), M = document.getElementById("content-main");
          if (y && M) {
            let V = !1, F = 0, L = 0;
            const ee = (le) => {
              if (!V) return;
              const We = Math.max(150, L + (le.clientY - F));
              M.style.height = We + "px", D.value = We, de();
            }, fe = () => {
              V && (V = !1, typeof window.preferences < "u" && (window.preferences.height = Math.floor(M.getBoundingClientRect().height)), D.value = Math.floor(M.getBoundingClientRect().height), window.grid && typeof window.grid.saveColumnConfiguration == "function" && window.grid.saveColumnConfiguration(), window.removeEventListener("pointermove", ee), window.removeEventListener("pointerup", fe));
            }, ve = (le) => {
              V = !0, F = le.clientY, L = M.getBoundingClientRect().height;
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
      () => j("table", () => R("table", "gridmode"))
    ), u("#kanbanmode").off("click").on(
      "click",
      () => j("kanban", () => R("kanban", "kanbanmode"))
    ), u("#calendarmonth").off("click").on(
      "click",
      () => j("calendarmonth", () => R("calendarmonth", "calendarmode"))
    ), u("#calendarweek").off("click").on(
      "click",
      () => j("calendarweek", () => R("calendarweek", "calendarmode"))
    ), u("#calendarday").off("click").on(
      "click",
      () => j("calendarday", () => R("calendarday", "calendarmode"))
    ), u("#save").off("click").on("click", (T) => {
      T.stopImmediatePropagation(), o === "kanban" ? se("triggerSave", { execute: "triggerSave" }) : Ee(o) ? Oo() && (u("#save i").removeClass("d-none").addClass("d-inline"), window.saveData(Eo(), () => {
        Gn(), u("#save i").addClass("d-none"), u("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload"));
      })) : window.upload.save();
    }), u("#undo").off("click").on("click", () => {
      if (Ee(o)) {
        Gn(), u("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload")), se("triggerUndo", { execute: "undo" });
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
  async function N() {
    const u = window.jQuery;
    if (++A, _.value = "idle", pe = [], !!u) {
      window.removeEventListener("resize", m), clearTimeout(g);
      try {
        await Wn(ko, _o, {}, 2e3);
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
  return { init: Z, destroy: N, mode: a, editable: ie, getDirtyData: he, widgetStatus: _, widgetError: E, contentHeight: D };
}
function br(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: To } = Object.prototype, { getPrototypeOf: st } = Object, { iterator: At, toStringTag: vr } = Symbol, Tt = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), kr = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), _r = (e, t, n) => e === Object.prototype || !n && t === null, Po = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const t = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every((n) => {
    if (kr(n))
      return !1;
    const r = Object.getOwnPropertyDescriptor(e, n);
    return !!r && r.configurable && r.writable === !0;
  });
}, Pt = (e, t) => {
  let n = e;
  const r = [];
  for (; n != null; ) {
    if (r.indexOf(n) !== -1)
      return !1;
    r.push(n);
    const o = st(n);
    if (_r(n, o, n === e))
      return !1;
    if (Tt(n, t))
      return !0;
    n = o;
  }
  return !1;
}, Ao = (e, t) => e != null && Pt(e, t) ? e[t] : void 0, $o = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const t = st(e);
  if (t === null && Po(e))
    return e;
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), o = [];
  let a = e;
  for (; a != null && o.indexOf(a) === -1; ) {
    o.push(a);
    const i = a === e ? t : st(a);
    if (_r(a, i, a === e))
      break;
    const s = Object.getOwnPropertyNames(a);
    Object.getOwnPropertySymbols && s.push(...Object.getOwnPropertySymbols(a));
    for (const l of s)
      kr(l) || Tt(r, l) || (n[l] = e[l], r[l] = !0);
    a = i;
  }
  return n;
}, Cn = /* @__PURE__ */ ((e) => (t) => {
  const n = To.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), et = (e) => (e = e.toLowerCase(), (t) => Cn(t) === e), Jt = (e) => (t) => typeof t === e, { isArray: ft } = Array, mt = Jt("undefined");
function _t(e) {
  return e !== null && !mt(e) && e.constructor !== null && !mt(e.constructor) && Je(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const xr = et("ArrayBuffer");
function Lo(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && xr(e.buffer), t;
}
const Fo = Jt("string"), Je = Jt("function"), Sr = Jt("number"), xt = (e) => e !== null && typeof e == "object", No = (e) => e === !0 || e === !1, qt = (e) => {
  if (!xt(e))
    return !1;
  const t = st(e);
  return (t === null || t === Object.prototype || st(t) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !Pt(e, vr) && !Pt(e, At);
}, jo = (e) => {
  if (!xt(e) || _t(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Mo = et("Date"), Bo = et("File"), Uo = (e) => !!(e && typeof e.uri < "u"), qo = (e) => e && typeof e.getParts < "u", Io = et("Blob"), Ho = et("FileList"), zo = et("Set"), Wo = (e) => xt(e) && Je(e.pipe);
function Vo() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Yn = Vo(), Qn = typeof Yn.FormData < "u" ? Yn.FormData : void 0, Go = (e) => {
  if (!e) return !1;
  if (Qn && e instanceof Qn) return !0;
  const t = st(e);
  if (!t || t === Object.prototype || !Je(e.append)) return !1;
  const n = Cn(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && Je(e.toString) && e.toString() === "[object FormData]";
}, Yo = et("URLSearchParams"), [Qo, Jo, Xo, Ko] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(et), Zo = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function $t(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, o;
  if (typeof e != "object" && (e = [e]), ft(e))
    for (r = 0, o = e.length; r < o; r++)
      t.call(null, e[r], r, e);
  else {
    if (_t(e))
      return;
    const a = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = a.length;
    let s;
    for (r = 0; r < i; r++)
      s = a[r], t.call(null, e[s], s, e);
  }
}
function Er(e, t) {
  if (_t(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, o;
  for (; r-- > 0; )
    if (o = n[r], t === o.toLowerCase())
      return o;
  return null;
}
const ct = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Or = (e) => !mt(e) && e !== ct;
function vn(...e) {
  const { caseless: t, skipUndefined: n } = Or(this) && this || {}, r = {}, o = (a, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype")
      return;
    const s = t && typeof i == "string" && Er(r, i) || i, l = Tt(r, s) ? r[s] : void 0;
    qt(l) && qt(a) ? r[s] = vn(l, a) : qt(a) ? r[s] = vn({}, a) : ft(a) ? r[s] = a.slice() : (!n || !mt(a)) && (r[s] = a);
  };
  for (let a = 0, i = e.length; a < i; a++) {
    const s = e[a];
    if (!s || _t(s) || ($t(s, o), typeof s != "object" || ft(s)))
      continue;
    const l = Object.getOwnPropertySymbols(s);
    for (let g = 0; g < l.length; g++) {
      const f = l[g];
      ca.call(s, f) && o(s[f], f);
    }
  }
  return r;
}
const ea = (e, t, n, { allOwnKeys: r } = {}) => ($t(
  t,
  (o, a) => {
    n && Je(o) ? Object.defineProperty(e, a, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: br(o, n),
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
), e), ta = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), na = (e, t, n, r) => {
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
}, ra = (e, t, n, r) => {
  let o, a, i;
  const s = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), a = o.length; a-- > 0; )
      i = o[a], (!r || r(i, e, t)) && !s[i] && (t[i] = e[i], s[i] = !0);
    e = n !== !1 && st(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, oa = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, aa = (e) => {
  if (!e) return null;
  if (ft(e)) return e;
  let t = e.length;
  if (!Sr(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, ia = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && st(Uint8Array)), sa = (e, t) => {
  const r = (e && e[At]).call(e);
  let o;
  for (; (o = r.next()) && !o.done; ) {
    const a = o.value;
    t.call(e, a[0], a[1]);
  }
}, la = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, da = et("HTMLFormElement"), ua = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, o) {
  return r.toUpperCase() + o;
}), { propertyIsEnumerable: ca } = Object.prototype, pa = et("RegExp"), Rr = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  $t(n, (o, a) => {
    let i;
    (i = t(o, a, e)) !== !1 && (r[a] = i || o);
  }), Object.defineProperties(e, r);
}, fa = (e) => {
  Rr(e, (t, n) => {
    if (Je(e) && ["arguments", "caller", "callee"].includes(n))
      return !1;
    const r = e[n];
    if (Je(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, ma = (e, t) => {
  const n = {}, r = (o) => {
    o.forEach((a) => {
      n[a] = !0;
    });
  };
  return ft(e) ? r(e) : r(String(e).split(t)), n;
}, ha = () => {
}, ga = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function wa(e) {
  return !!(e && Je(e.append) && e[vr] === "FormData" && e[At]);
}
const ya = (e) => {
  const t = /* @__PURE__ */ new WeakSet(), n = (r) => {
    if (xt(r)) {
      if (t.has(r))
        return;
      if (_t(r))
        return r;
      if (!("toJSON" in r)) {
        t.add(r);
        let o;
        if (zo(r)) {
          o = [];
          for (const a of r) {
            const i = n(a);
            !mt(i) && o.push(i);
          }
        } else
          o = ft(r) ? [] : {}, $t(r, (a, i) => {
            const s = n(a);
            !mt(s) && (o[i] = s);
          });
        return t.delete(r), o;
      }
    }
    return r;
  };
  return n(e);
}, ba = et("AsyncFunction"), va = (e) => e && (xt(e) || Je(e)) && Je(e.then) && Je(e.catch), Dr = ((e, t) => e ? setImmediate : t ? ((n, r) => (ct.addEventListener(
  "message",
  ({ source: o, data: a }) => {
    o === ct && a === n && r.length && r.shift()();
  },
  !1
), (o) => {
  r.push(o), ct.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", Je(ct.postMessage)), ka = typeof queueMicrotask < "u" ? queueMicrotask.bind(ct) : typeof process < "u" && process.nextTick || Dr, Cr = (e) => e != null && Je(e[At]), _a = (e) => e != null && Pt(e, At) && Cr(e), c = {
  isArray: ft,
  isArrayBuffer: xr,
  isBuffer: _t,
  isFormData: Go,
  isArrayBufferView: Lo,
  isString: Fo,
  isNumber: Sr,
  isBoolean: No,
  isObject: xt,
  isPlainObject: qt,
  isEmptyObject: jo,
  isReadableStream: Qo,
  isRequest: Jo,
  isResponse: Xo,
  isHeaders: Ko,
  isUndefined: mt,
  isDate: Mo,
  isFile: Bo,
  isReactNativeBlob: Uo,
  isReactNative: qo,
  isBlob: Io,
  isRegExp: pa,
  isFunction: Je,
  isStream: Wo,
  isURLSearchParams: Yo,
  isTypedArray: ia,
  isFileList: Ho,
  forEach: $t,
  merge: vn,
  extend: ea,
  trim: Zo,
  stripBOM: ta,
  inherits: na,
  toFlatObject: ra,
  kindOf: Cn,
  kindOfTest: et,
  endsWith: oa,
  toArray: aa,
  forEachEntry: sa,
  matchAll: la,
  isHTMLForm: da,
  hasOwnProperty: Tt,
  hasOwnProp: Tt,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: Pt,
  getSafeProp: Ao,
  toSafeFlatObject: $o,
  reduceDescriptors: Rr,
  freezeMethods: fa,
  toObjectSet: ma,
  toCamelCase: ua,
  noop: ha,
  toFiniteNumber: ga,
  findKey: Er,
  global: ct,
  isContextDefined: Or,
  isSpecCompliantForm: wa,
  toJSONObject: ya,
  isAsyncFn: ba,
  isThenable: va,
  setImmediate: Dr,
  asap: ka,
  isIterable: Cr,
  isSafeIterable: _a
}, xa = c.toObjectSet([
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
]), Sa = (e) => {
  const t = {};
  let n, r, o;
  return e && e.split(`
`).forEach(function(i) {
    o = i.indexOf(":"), n = i.substring(0, o).trim().toLowerCase(), r = i.substring(o + 1).trim();
    const s = c.hasOwnProp(t, n);
    !n || s && c.hasOwnProp(xa, n) || (n === "set-cookie" ? s ? t[n].push(r) : t[n] = [r] : t[n] = s ? t[n] + ", " + r : r);
  }), t;
};
function Ea(e) {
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
const Oa = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), Ra = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function Tn(e, t) {
  return c.isArray(e) ? e.map((n) => Tn(n, t)) : Ea(String(e).replace(t, ""));
}
const Da = (e) => Tn(e, Oa), Ca = (e) => Tn(e, Ra);
function Tr(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return c.forEach(e.toJSON(), (n, r) => {
    t[r] = Ca(n);
  }), t;
}
const Jn = Symbol("internals");
function Rt(e) {
  return e && String(e).trim().toLowerCase();
}
function It(e) {
  return e === !1 || e == null ? e : c.isArray(e) ? e.map(It) : Da(String(e));
}
function Ta(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Pa = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function rn(e) {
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
function Aa(e) {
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
function $a(e) {
  const t = /* @__PURE__ */ Object.create(null), n = String(e);
  let r = 0, o = !1, a = !1;
  function i(s) {
    const l = rn(n.slice(r, s)), g = l.indexOf("=");
    if (g < 1)
      return;
    const f = rn(l.slice(0, g));
    if (!Pa.test(f))
      return;
    const _ = f.toLowerCase();
    if (_ === "__proto__" || _ === "constructor" || _ === "prototype")
      return;
    const E = rn(l.slice(g + 1));
    t[_] = Aa(E);
  }
  for (let s = 0; s < n.length; s++) {
    const l = n.charCodeAt(s);
    o ? a ? a = !1 : l === 92 ? a = !0 : l === 34 && (o = !1) : l === 34 ? o = !0 : (l === 44 || l === 59) && (i(s), r = s + 1);
  }
  return i(n.length), t;
}
const La = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function on(e, t, n, r, o) {
  if (c.isFunction(r))
    return r.call(this, t, n);
  if (o && (t = n), !!c.isString(t)) {
    if (c.isString(r))
      return t.indexOf(r) !== -1;
    if (c.isRegExp(r))
      return r.test(t);
  }
}
function Fa(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function Na(e, t) {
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
      const f = Rt(l);
      if (!f)
        return;
      const _ = c.findKey(o, f);
      (!_ || o[_] === void 0 || g === !0 || g === void 0 && o[_] !== !1) && (o[_ || l] = It(s));
    }
    const i = (s, l) => c.forEach(s, (g, f) => a(g, f, l));
    if (c.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (c.isString(t) && (t = t.trim()) && !La(t))
      i(Sa(t), n);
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
    if (t = Rt(t), t) {
      const r = c.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n)
          return o;
        if (n === !0)
          return Ta(o);
        if (c.isFunction(n))
          return n.call(this, o, r);
        if (c.isRegExp(n))
          return n.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = Rt(t), t) {
      const r = c.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || on(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function a(i) {
      if (i = Rt(i), i) {
        const s = c.findKey(r, i);
        s && (!n || on(r, r[s], s, n)) && (delete r[s], o = !0);
      }
    }
    return c.isArray(t) ? t.forEach(a) : a(t), o;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, o = !1;
    for (; r--; ) {
      const a = n[r];
      (!t || on(this, this[a], a, t, !0)) && (delete this[a], o = !0);
    }
    return o;
  }
  normalize(t) {
    const n = this, r = {};
    return c.forEach(this, (o, a) => {
      const i = c.findKey(r, a);
      if (i) {
        n[i] = It(o), delete n[a];
        return;
      }
      const s = t ? Fa(a) : String(a).trim();
      s !== a && delete n[a], n[s] = It(o), r[s] = !0;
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
    return $a(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((o) => r.set(o)), r;
  }
  static accessor(t) {
    const r = (this[Jn] = this[Jn] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function a(i) {
      const s = Rt(i);
      r[s] || (Na(o, i), r[s] = !0);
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
const Wt = "[REDACTED ****]";
function ja(e) {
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
function Ma(e, t) {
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
      if (!c.isPlainObject(a) && ja(a))
        return r.pop(), a;
      i = /* @__PURE__ */ Object.create(null);
      for (const [s, l] of Object.entries(a)) {
        const g = n.has(s.toLowerCase()) ? Wt : o(l);
        c.isUndefined(g) || (i[s] = g);
      }
    }
    return r.pop(), i;
  };
  return o(e);
}
function Xn(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function Ba(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? Xn(n.message) : Xn(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let q = class Pr extends Error {
  static from(t, n, r, o, a, i) {
    let s = t.message;
    !s && c.isArray(t.errors) && t.errors.length && (s = Ba(t));
    const l = new Pr(s, n || t.code, r, o, a);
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
    const t = this.config, n = t && c.hasOwnProp(t, "redact") ? t.redact : void 0, r = c.isArray(n) && n.length > 0 ? Ma(t, n) : c.toJSONObject(t);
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
const Ua = null, Ar = 100;
function kn(e) {
  return c.isPlainObject(e) || c.isArray(e);
}
function $r(e) {
  return c.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function an(e, t, n) {
  return e ? e.concat(t).map(function(o, a) {
    return o = $r(o), !n && a ? "[" + o + "]" : o;
  }).join(n ? "." : "") : t;
}
function qa(e) {
  return c.isArray(e) && !e.some(kn);
}
const Ia = c.toFlatObject(c, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Xt(e, t, n) {
  if (!c.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = ($, U) => {
    const W = c.getSafeProp(n, $);
    return c.isUndefined(W) ? U : W;
  }, o = r("metaTokens", !0), a = r("visitor") || b, i = r("dots", !1), s = r("indexes", !1), l = r("Blob") || typeof Blob < "u" && Blob, g = r("maxDepth", Ar), f = l && c.isSpecCompliantForm(t), _ = [];
  if (!c.isFunction(a))
    throw new TypeError("visitor must be a function");
  function E($) {
    if ($ === null) return "";
    if (c.isDate($))
      return $.toISOString();
    if (c.isBoolean($))
      return $.toString();
    if (!f && c.isBlob($))
      throw new q("Blob is not supported. Use a Buffer instead.");
    if (c.isArrayBuffer($) || c.isTypedArray($)) {
      if (f && typeof l == "function")
        return new l([$]);
      throw new q(
        "Blob is not supported. Use a Buffer instead.",
        q.ERR_NOT_SUPPORT
      );
    }
    return $;
  }
  function D($) {
    if ($ > g)
      throw new q(
        "Object is too deeply nested (" + $ + " levels). Max depth: " + g,
        q.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function A($, U) {
    if (g === 1 / 0)
      return JSON.stringify($);
    const W = [];
    return JSON.stringify($, function(ce, oe) {
      if (!c.isObject(oe))
        return oe;
      for (; W.length && W[W.length - 1] !== this; )
        W.pop();
      return W.push(oe), D(U + W.length - 1), oe;
    });
  }
  function b($, U, W) {
    let ie = $;
    if (c.isReactNative(t) && c.isReactNativeBlob($))
      return t.append(an(W, U, i), E($)), !1;
    if ($ && !W && typeof $ == "object") {
      if (c.endsWith(U, "{}"))
        U = o ? U : U.slice(0, -2), $ = A($, 1);
      else if (c.isArray($) && qa($) || (c.isFileList($) || c.endsWith(U, "[]")) && (ie = c.toArray($)))
        return U = $r(U), ie.forEach(function(oe, Q) {
          !(c.isUndefined(oe) || oe === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            s === !0 ? an([U], Q, i) : s === null ? U : U + "[]",
            E(oe)
          );
        }), !1;
    }
    return kn($) ? !0 : (t.append(an(W, U, i), E($)), !1);
  }
  const B = Object.assign(Ia, {
    defaultVisitor: b,
    convertValue: E,
    isVisitable: kn
  });
  function k($, U, W = 0) {
    if (!c.isUndefined($)) {
      if (D(W), _.indexOf($) !== -1)
        throw new Error("Circular reference detected in " + U.join("."));
      _.push($), c.forEach($, function(ce, oe) {
        (!(c.isUndefined(ce) || ce === null) && a.call(t, ce, c.isString(oe) ? oe.trim() : oe, U, B)) === !0 && k(ce, U ? U.concat(oe) : [oe], W + 1);
      }), _.pop();
    }
  }
  if (!c.isObject(e))
    throw new TypeError("data must be an object");
  return k(e), t;
}
function Kn(e) {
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
function Pn(e, t) {
  this._pairs = [], e && Xt(e, this, t);
}
const Lr = Pn.prototype;
Lr.append = function(t, n) {
  this._pairs.push([t, n]);
};
Lr.toString = function(t) {
  const n = t ? (r) => t.call(this, r, Kn) : Kn;
  return this._pairs.map(function(o) {
    return n(o[0]) + "=" + n(o[1]);
  }, "").join("&");
};
function Ha(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Fr(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = c.isFunction(n) ? {
    serialize: n
  } : n, o = c.getSafeProp(r, "encode") || Ha, a = c.getSafeProp(r, "serialize");
  let i;
  if (a ? i = a(t, r) : i = c.isURLSearchParams(t) ? t.toString() : new Pn(t, r).toString(o), i) {
    const s = e.indexOf("#");
    s !== -1 && (e = e.slice(0, s)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
const Dt = Symbol("internals");
function Nr(e) {
  return e ? e.length : 0;
}
function Zn(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function Ct(e, t) {
  const n = e.handlers, r = Nr(n);
  n !== t.handlersRef ? (t.handlersRef = n, t.handlerEntries.clear()) : r !== t.handlersLength && (r ? t.handlerEntries.forEach(function(a, i) {
    n[a.index] !== a.handler && t.handlerEntries.delete(i);
  }) : t.handlerEntries.clear()), t.handlersLength = r;
}
class er {
  constructor() {
    this.handlers = [], this[Dt] = {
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
    }, a = this[Dt];
    this.handlers == null && (this.handlers = []), Ct(this, a);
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
    const n = this[Dt];
    Ct(this, n);
    const r = n.handlerEntries.get(t);
    if (r) {
      if (n.handlerEntries.delete(t), this.handlers[r.index] !== r.handler)
        return;
      this.handlers[r.index] = null, n.iterationDepth || (Zn(this.handlers), n.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], Ct(this, this[Dt]));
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
    const n = this[Dt];
    Ct(this, n), n.iterationDepth++;
    try {
      c.forEach(this.handlers, function(o) {
        o !== null && t(o);
      });
    } finally {
      --n.iterationDepth || (Ct(this, n), Zn(this.handlers), n.handlersLength = Nr(this.handlers));
    }
  }
}
const An = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, za = typeof URLSearchParams < "u" ? URLSearchParams : Pn, Wa = typeof FormData < "u" ? FormData : null, Va = typeof Blob < "u" ? Blob : null, Ga = {
  isBrowser: !0,
  classes: {
    URLSearchParams: za,
    FormData: Wa,
    Blob: Va
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, $n = typeof window < "u" && typeof document < "u", _n = typeof navigator == "object" && navigator || void 0, Ya = $n && (!_n || ["ReactNative", "NativeScript", "NS"].indexOf(_n.product) < 0), Qa = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Ja = $n && window.location.href || "http://localhost", Xa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: $n,
  hasStandardBrowserEnv: Ya,
  hasStandardBrowserWebWorkerEnv: Qa,
  navigator: _n,
  origin: Ja
}, Symbol.toStringTag, { value: "Module" })), Ue = {
  ...Xa,
  ...Ga
};
function Ka(e, t) {
  return Xt(e, new Ue.classes.URLSearchParams(), {
    visitor: function(n, r, o, a) {
      return Ue.isNode && c.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : a.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const tr = Ar;
function jr(e) {
  if (e > tr)
    throw new q(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + tr,
      q.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function Za(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    jr(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function ei(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const o = n.length;
  let a;
  for (r = 0; r < o; r++)
    a = n[r], t[a] = e[a];
  return t;
}
function Mr(e) {
  function t(n, r, o, a) {
    jr(a);
    let i = n[a++];
    if (i === "__proto__") return !0;
    const s = Number.isFinite(+i), l = a >= n.length;
    return i = !i && c.isArray(o) ? o.length : i, l ? (c.hasOwnProp(o, i) ? o[i] = c.isArray(o[i]) ? o[i].concat(r) : [o[i], r] : o[i] = r, !s) : ((!c.hasOwnProp(o, i) || !c.isObject(o[i])) && (o[i] = []), t(n, r, o[i], a) && c.isArray(o[i]) && (o[i] = ei(o[i])), !s);
  }
  if (c.isFormData(e) && c.isFunction(e.entries)) {
    const n = {};
    return c.forEachEntry(e, (r, o) => {
      t(Za(r), o, n, 0);
    }), n;
  }
  return null;
}
const Br = Object.freeze([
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
]), yt = (e, t) => e != null && c.hasOwnProp(e, t) ? e[t] : void 0;
function ti(e, t, n) {
  if (c.isString(e))
    try {
      return (t || JSON.parse)(e), c.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const Lt = {
  transitional: An,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", o = r.indexOf("application/json") > -1, a = c.isObject(t);
      if (a && c.isHTMLForm(t) && (t = new FormData(t)), c.isFormData(t))
        return o ? JSON.stringify(Mr(t)) : t;
      if (c.isArrayBuffer(t) || c.isBuffer(t) || c.isStream(t) || c.isFile(t) || c.isBlob(t) || c.isReadableStream(t))
        return t;
      if (c.isArrayBufferView(t))
        return t.buffer;
      if (c.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let s;
      if (a) {
        const l = yt(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return Ka(t, l).toString();
        if ((s = c.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const g = yt(this, "env"), f = g && g.FormData;
          return Xt(
            s ? { "files[]": t } : t,
            f && new f(),
            l
          );
        }
      }
      return a || o ? (n.setContentType("application/json", !1), ti(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = yt(this, "transitional") || Lt.transitional, r = n && n.forcedJSONParsing, o = yt(this, "responseType"), a = o === "json";
      if (c.isResponse(t) || c.isReadableStream(t))
        return t;
      if (t && c.isString(t) && (r && !o || a)) {
        const s = !(n && n.silentJSONParsing) && a;
        try {
          return JSON.parse(t, yt(this, "parseReviver"));
        } catch (l) {
          if (s)
            throw l.name === "SyntaxError" ? q.from(l, q.ERR_BAD_RESPONSE, this, null, yt(this, "response")) : l;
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
    FormData: Ue.classes.FormData,
    Blob: Ue.classes.Blob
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
c.forEach(Br, (e) => {
  Lt.headers[e] = {};
});
function sn(e, t) {
  const n = this || Lt, r = t || n, o = Ge.from(r.headers);
  let a = r.data;
  return c.forEach(e, function(s) {
    a = s.call(n, a, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), a;
}
function Ur(e) {
  return !!(e && e.__CANCEL__);
}
let Ft = class extends q {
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
function qr(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new q(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? q.ERR_BAD_REQUEST : q.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
const ni = /[\t\n\r]/g;
function Ir(e) {
  if (typeof e != "string")
    return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t).replace(ni, "");
}
function ln(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1] || "";
}
function ri(e, t) {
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
    const D = f && g - f;
    return D ? Math.round(E * 1e3 / D) : void 0;
  };
}
function oi(e, t) {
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
const Vt = (e, t, n = 3) => {
  let r = 0;
  const o = ri(50, 250);
  return oi((a) => {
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
}, nr = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, rr = (e, t = c.asap) => (...n) => t(() => e(...n)), ai = Ue.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, Ue.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(Ue.origin),
  Ue.navigator && /(msie|trident)/i.test(Ue.navigator.userAgent)
) : () => !0, ii = Ue.hasStandardBrowserEnv ? (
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
function si(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function li(e, t) {
  if (!t)
    return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; )
    n--;
  return e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const di = /^https?:(?!\/\/)/i;
function ui(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${Wt}`);
}
function ci(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Wt}@`), n = t.indexOf("#"), o = (n === -1 ? t : t.slice(0, n)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${Wt}`
  );
  return n === -1 ? o : `${o}#${ui(t.slice(n + 1))}`;
}
function or(e, t) {
  if (typeof e == "string") {
    const n = Ir(e);
    if (di.test(n))
      throw new q(
        `Invalid URL ${JSON.stringify(ci(n))}: missing "//" after protocol`,
        q.ERR_INVALID_URL,
        t
      );
  }
}
function Hr(e, t, n, r) {
  or(t, r);
  let o = !si(t);
  return e && (o || n === !1) ? (or(e, r), li(e, t)) : t;
}
const ar = (e) => e instanceof Ge ? { ...e } : e, pi = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter(
    (t) => Object.getOwnPropertyDescriptor(e, t).enumerable
  )
) : Object.keys(e);
function ht(e, t) {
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
  function r(f, _, E, D) {
    return c.isPlainObject(f) && c.isPlainObject(_) ? c.merge.call({ caseless: D }, f, _) : c.isPlainObject(_) ? c.merge({}, _) : c.isArray(_) ? _.slice() : _;
  }
  function o(f, _, E, D) {
    if (c.isUndefined(_)) {
      if (!c.isUndefined(f))
        return r(void 0, f, E, D);
    } else return r(f, _, E, D);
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
    headers: (f, _, E) => o(ar(f), ar(_), E, !0)
  };
  return c.forEach(pi({ ...e, ...t }), function(_) {
    if (_ === "__proto__" || _ === "constructor" || _ === "prototype") return;
    const E = c.hasOwnProp(g, _) ? g[_] : o, D = c.hasOwnProp(e, _) ? e[_] : void 0, A = c.hasOwnProp(t, _) ? t[_] : void 0, b = E(D, A, _);
    c.isUndefined(b) && E !== l || (n[_] = b);
  }), c.hasOwnProp(t, "validateStatus") && c.isUndefined(t.validateStatus) && s("validateStatusUndefinedResolves") === !1 && (c.hasOwnProp(e, "validateStatus") ? n.validateStatus = r(void 0, e.validateStatus) : delete n.validateStatus), n;
}
const fi = ["content-type", "content-length"];
function mi(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, o]) => {
    fi.includes(r.toLowerCase()) && e.set(r, o);
  });
}
const hi = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
);
function zr(e) {
  const t = ht({}, e), n = (E) => c.hasOwnProp(t, E) ? t[E] : void 0, r = n("data");
  let o = n("withXSRFToken");
  const a = n("xsrfHeaderName"), i = n("xsrfCookieName");
  let s = n("headers");
  const l = n("auth"), g = n("baseURL"), f = n("allowAbsoluteUrls"), _ = n("url");
  if (t.headers = s = Ge.from(s), t.url = Fr(
    Hr(g, _, f, t),
    n("params"),
    n("paramsSerializer")
  ), l) {
    const E = c.getSafeProp(l, "username") || "", D = c.getSafeProp(l, "password") || "";
    try {
      s.set(
        "Authorization",
        "Basic " + btoa(E + ":" + (D ? hi(D) : ""))
      );
    } catch (A) {
      throw q.from(A, q.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (c.isFormData(r)) {
    const E = c.getSafeProp(r, "getHeaders");
    Ue.hasStandardBrowserEnv || Ue.hasStandardBrowserWebWorkerEnv || c.isReactNative(r) ? s.setContentType(void 0) : c.isFunction(E) && mi(s, E.call(r), n("formDataHeaderPolicy"));
  }
  if (Ue.hasStandardBrowserEnv && (c.isFunction(o) && (o = o(t)), o === !0 || o == null && ai(t.url))) {
    const D = a && i && ii.read(i);
    D && s.set(a, D);
  }
  return t;
}
const gi = typeof XMLHttpRequest < "u", wi = gi && function(e) {
  return new Promise(function(n, r) {
    const o = zr(e);
    let a = o.data;
    const i = Ge.from(o.headers).normalize();
    let { responseType: s, onUploadProgress: l, onDownloadProgress: g } = o, f, _, E, D, A, b;
    function B() {
      D && D(), A && A(), o.cancelToken && o.cancelToken.unsubscribe(f), o.signal && o.signal.removeEventListener("abort", f);
    }
    let k = new XMLHttpRequest();
    k.open(o.method.toUpperCase(), o.url, !0), k.timeout = o.timeout;
    function $(W) {
      if (!k)
        return;
      if (k.status === 0 && (ln(Ir(o.url)) || ln(Ue.origin)) !== "file" && !(k.responseURL && k.responseURL.startsWith("file:"))) {
        r(new q("Request aborted", q.ECONNABORTED, e, k)), B(), k = null;
        return;
      }
      try {
        W ? b && b(W) : A && A();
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
      qr(
        function(X) {
          n(X), B();
        },
        function(X) {
          r(X), B();
        },
        oe
      ), k = null;
    }
    "onloadend" in k ? k.onloadend = $ : k.onreadystatechange = function() {
      !k || k.readyState !== 4 || k.status === 0 && !(k.responseURL && k.responseURL.startsWith("file:")) || setTimeout($);
    }, k.onabort = function() {
      k && (r(new q("Request aborted", q.ECONNABORTED, e, k)), B(), k = null);
    }, k.onerror = function(ie) {
      const ce = ie && ie.message ? ie.message : "Network Error", oe = new q(ce, q.ERR_NETWORK, e, k);
      oe.event = ie || null, r(oe), B(), k = null;
    }, k.ontimeout = function() {
      let ie = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const ce = o.transitional || An;
      o.timeoutErrorMessage && (ie = o.timeoutErrorMessage), r(
        new q(
          ie,
          ce.clarifyTimeoutError ? q.ETIMEDOUT : q.ECONNABORTED,
          e,
          k
        )
      ), B(), k = null;
    }, a === void 0 && i.setContentType(null), "setRequestHeader" in k && c.forEach(Tr(i), function(ie, ce) {
      k.setRequestHeader(ce, ie);
    }), c.isUndefined(o.withCredentials) || (k.withCredentials = !!o.withCredentials), s && s !== "json" && (k.responseType = o.responseType), g && ([E, A, b] = Vt(
      g,
      !0
    ), k.addEventListener("progress", E)), l && k.upload && ([_, D] = Vt(l), k.upload.addEventListener("progress", _), k.upload.addEventListener("loadend", D)), (o.cancelToken || o.signal) && (f = (W) => {
      k && (r(!W || W.type ? new Ft(null, e, k) : W), k.abort(), B(), k = null);
    }, o.cancelToken && o.cancelToken.subscribe(f), o.signal && (o.signal.aborted ? f() : o.signal.addEventListener("abort", f)));
    const U = ln(o.url);
    if (U && !Ue.protocols.includes(U)) {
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
}, yi = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const o = function(l) {
    if (!r) {
      r = !0, i();
      const g = l instanceof Error ? l : this.reason;
      n.abort(
        g instanceof q ? g : new Ft(g instanceof Error ? g.message : g)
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
}, bi = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, o;
  for (; r < n; )
    o = r + t, yield e.slice(r, o), r = o;
}, vi = async function* (e, t) {
  for await (const n of ki(e))
    yield* bi(n, t);
}, ki = async function* (e) {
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
}, ir = (e, t, n, r) => {
  const o = vi(e, t);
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
}, sr = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, Wr = (e, t, n) => t + 2 < n && sr(e.charCodeAt(t + 1)) && sr(e.charCodeAt(t + 2)), lr = (e) => e <= 57 ? e - 48 : (e & 223) - 55, _i = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, xi = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, Si = (e) => {
  const t = Math.floor(e / 4), n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, Ei = (e) => {
  const t = e.length;
  let n = 0;
  return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, Oi = (e) => {
  const t = e.length;
  let n = 0, r = 0, o = !1;
  for (let a = 0; a < t; a++) {
    let i = e.charCodeAt(a);
    if (i === 37 && Wr(e, a, t) && (i = lr(e.charCodeAt(a + 1)) * 16 + lr(e.charCodeAt(a + 2)), a += 2), !xi(i)) {
      if (i === 61) {
        r++;
        continue;
      }
      if (!_i(i) || r > 0) {
        o = !0;
        continue;
      }
      n++;
    }
  }
  return o || r > 2 || r > 0 && (n + r) % 4 !== 0 || n % 4 === 1 ? Ei(e) : Si(n);
}, Ri = (e, t) => {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const n = e.indexOf(",");
  if (n < 0) return 0;
  const r = e.slice(5, n), o = e.slice(n + 1);
  if (/;base64/i.test(r))
    return t(o);
  let i = 0;
  for (let s = 0, l = o.length; s < l; s++) {
    const g = o.charCodeAt(s);
    if (g === 37 && Wr(o, s, l))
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
function Di(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return Ri(
    t === -1 ? e : e.slice(0, t),
    Oi
  );
}
const Ln = "1.20.0", dr = 64 * 1024, Ci = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: Bt } = c, Ti = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), ur = (e) => {
  if (!c.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, cr = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Pi = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, Ai = (e) => {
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
  const { fetch: o, Request: a, Response: i } = e, s = o ? Bt(o) : typeof fetch == "function", l = Bt(a), g = Bt(i);
  if (!s)
    return !1;
  const f = s && Bt(n), _ = s && (typeof r == "function" ? /* @__PURE__ */ ((k) => ($) => k.encode($))(new r()) : async (k) => new Uint8Array(await new a(k).arrayBuffer())), E = l && f && cr(() => {
    let k = !1;
    const $ = new a(Ue.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return k = !0, "half";
      }
    }), U = $.headers.has("Content-Type");
    return $.body != null && $.body.cancel(), k && !U;
  }), D = g && f && cr(() => c.isReadableStream(new i("").body)), A = {
    stream: D && ((k) => k.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((k) => {
    !A[k] && (A[k] = ($, U) => {
      let W = $ && $[k];
      if (W)
        return W.call($);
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
      return (await new a(Ue.origin, {
        method: "POST",
        body: k
      }).arrayBuffer()).byteLength;
    if (c.isArrayBufferView(k) || c.isArrayBuffer(k))
      return k.byteLength;
    if (c.isURLSearchParams(k) && (k = k + ""), c.isString(k))
      return (await _(k)).byteLength;
  }, B = async (k, $) => {
    const U = c.toFiniteNumber(k.getContentLength());
    return U ?? b($);
  };
  return async (k) => {
    let {
      url: $,
      method: U,
      data: W,
      signal: ie,
      cancelToken: ce,
      timeout: oe,
      onDownloadProgress: Q,
      onUploadProgress: X,
      responseType: J,
      headers: pe,
      withCredentials: se = "same-origin",
      fetchOptions: re,
      maxContentLength: j,
      maxBodyLength: R,
      maxRedirects: z
    } = zr(k);
    const be = c.isNumber(j) && j > -1, de = c.isNumber(R) && R > -1, Re = (Z) => c.hasOwnProp(k, Z) ? k[Z] : void 0;
    let ue = o || fetch;
    J = J ? (J + "").toLowerCase() : "text";
    let he = yi(
      [ie, ce && ce.toAbortSignal()],
      oe
    ), ne = null;
    const ge = he && he.unsubscribe && (() => {
      he.unsubscribe();
    });
    let Te, $e = null;
    const Me = () => new q(
      "Request body larger than maxBodyLength limit",
      q.ERR_BAD_REQUEST,
      k,
      ne
    );
    try {
      let Z;
      const Ee = Re("auth");
      if (Ee) {
        const L = c.getSafeProp(Ee, "username") || "", ee = c.getSafeProp(Ee, "password") || "";
        Z = {
          username: L,
          password: ee
        };
      }
      if (Pi($)) {
        const L = new URL($, Ue.origin);
        if (!Z && (L.username || L.password)) {
          const ee = ur(L.username), fe = ur(L.password);
          Z = {
            username: ee,
            password: fe
          };
        }
        (L.username || L.password) && (L.username = "", L.password = "", $ = L.href);
      }
      if (Z && (pe.delete("authorization"), pe.set(
        "Authorization",
        "Basic " + btoa(Ti((Z.username || "") + ":" + (Z.password || "")))
      )), be && typeof $ == "string" && $.startsWith("data:") && Di($) > j)
        throw new q(
          "maxContentLength size of " + j + " exceeded",
          q.ERR_BAD_RESPONSE,
          k,
          ne
        );
      if (de && U !== "get" && U !== "head") {
        const L = await b(W);
        if (typeof L == "number" && isFinite(L) && (Te = L, L > R))
          throw Me();
      }
      const S = de && (c.isReadableStream(W) || c.isStream(W)), m = (L, ee, fe) => ir(
        L,
        dr,
        (ve) => {
          if (de && ve > R)
            throw $e = Me();
          ee && ee(ve);
        },
        fe
      );
      if (E && U !== "get" && U !== "head" && (X || S)) {
        if (Te = Te ?? await B(pe, W), Te !== 0 || S) {
          let L = new a($, {
            method: "POST",
            body: W,
            duplex: "half"
          }), ee;
          if (c.isFormData(W) && (ee = L.headers.get("content-type")) && pe.setContentType(ee), L.body) {
            const [fe, ve] = X && nr(
              Te,
              Vt(rr(X))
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
      const N = l && "credentials" in a.prototype;
      if (c.isFormData(W)) {
        const L = pe.getContentType();
        L && /^multipart\/form-data/i.test(L) && !/boundary=/i.test(L) && pe.delete("content-type");
      }
      pe.set("User-Agent", "axios/" + Ln, !1);
      const u = re == null ? re : Object.assign(/* @__PURE__ */ Object.create(null), re);
      u && (delete u.body, delete u.headers, delete u.method, delete u.signal, delete u.duplex, delete u.credentials);
      const T = Object.assign(/* @__PURE__ */ Object.create(null), u, {
        signal: he,
        method: U.toUpperCase(),
        headers: Tr(pe.normalize()),
        body: W,
        duplex: "half",
        credentials: N ? se : void 0
      });
      l && (c.forEach(Ci, (L, ee) => {
        T[ee] === void 0 && (T[ee] = L);
      }), T.signal === void 0 && (T.signal = null), T.body === void 0 && (T.body = null)), z === 0 && (T.redirect = "manual", u && (u.redirect = "manual")), ne = l && new a($, T);
      let y = await (l ? ue(ne, u) : ue($, T));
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
      const V = D && (J === "stream" || J === "response");
      if (D && y.body && (Q || be || V && ge)) {
        const L = {};
        ["status", "statusText", "headers"].forEach((ot) => {
          L[ot] = y[ot];
        });
        const ee = c.toFiniteNumber(M.getContentLength()), [fe, ve] = Q && nr(
          ee,
          Vt(rr(Q), !0)
        ) || [];
        let le = 0;
        const We = (ot) => {
          if (be && (le = ot, le > j))
            throw new q(
              "maxContentLength size of " + j + " exceeded",
              q.ERR_BAD_RESPONSE,
              k,
              ne
            );
          fe && fe(ot);
        };
        y = new i(
          ir(y.body, dr, We, () => {
            ve && ve(), ge && ge();
          }),
          L
        );
      }
      J = J || "text";
      let F = await A[c.findKey(A, J) || "text"](
        y,
        k
      );
      if (be && !D && !V) {
        let L;
        if (F != null && (typeof F.byteLength == "number" ? L = F.byteLength : typeof F.size == "number" ? L = F.size : typeof F == "string" && (L = typeof r == "function" ? new r().encode(F).byteLength : F.length)), typeof L == "number" && L > j)
          throw new q(
            "maxContentLength size of " + j + " exceeded",
            q.ERR_BAD_RESPONSE,
            k,
            ne
          );
      }
      return !V && ge && ge(), await new Promise((L, ee) => {
        qr(L, ee, {
          data: F,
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
      if ($e)
        throw ne && !$e.request && ($e.request = ne), $e;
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
}, $i = /* @__PURE__ */ new Map(), Vr = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: o } = t, a = [r, o, n];
  let i = a.length, s = i, l, g, f = $i;
  for (; s--; )
    l = a[s], g = f.get(l), g === void 0 && f.set(l, g = s ? /* @__PURE__ */ new Map() : Ai(t)), f = g;
  return g;
};
Vr();
const Fn = {
  http: Ua,
  xhr: wi,
  fetch: {
    get: Vr
  }
};
c.forEach(Fn, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const pr = (e) => `- ${e}`, Li = (e) => c.isFunction(e) || e === null || e === !1;
function Fi(e, t) {
  e = c.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const a = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let s;
    if (o = r, !Li(r) && (o = Fn[(s = String(r)).toLowerCase()], o === void 0))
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
` + i.map(pr).join(`
`) : " " + pr(i[0]) : "as no adapter specified";
    throw new q(
      "There is no suitable adapter to dispatch the request " + s,
      q.ERR_NOT_SUPPORT
    );
  }
  return o;
}
const Gr = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Fi,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Fn
};
function dn(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Ft(null, e);
}
function un(e) {
  const t = c.toSafeFlatObject(e);
  return dn(t), t.headers = Ge.from(c.getSafeProp(t, "headers")), t.data = sn.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", !1), Gr.getAdapter(t.adapter || Lt.adapter, t)(t).then(
    function(o) {
      dn(t), t.response = o;
      try {
        o.data = sn.call(t, t.transformResponse, o);
      } finally {
        delete t.response;
      }
      return o.headers = Ge.from(o.headers), o;
    },
    function(o) {
      if (!Ur(o) && (dn(t), o && o.response)) {
        t.response = o.response;
        try {
          o.response.data = sn.call(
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
const Kt = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Kt[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const fr = {};
Kt.transitional = function(t, n, r) {
  function o(a, i) {
    return "[Axios v" + Ln + "] Transitional option '" + a + "'" + i + (r ? ". " + r : "");
  }
  return (a, i, s) => {
    if (t === !1)
      throw new q(
        o(i, " has been removed" + (n ? " in " + n : "")),
        q.ERR_DEPRECATED
      );
    return n && !fr[i] && (fr[i] = !0, console.warn(
      o(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(a, i, s) : !0;
  };
};
Kt.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function Ni(e, t, n) {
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
const Ht = {
  assertOptions: Ni,
  validators: Kt
}, Ve = Ht.validators;
let pt = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new er(),
      response: new er()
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
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = ht(this.defaults, n);
    const { transitional: r, paramsSerializer: o, headers: a } = n;
    r !== void 0 && Ht.assertOptions(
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
    } : Ht.assertOptions(
      o,
      {
        encode: Ve.function,
        serialize: Ve.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), Ht.assertOptions(
      n,
      {
        baseUrl: Ve.spelling("baseURL"),
        withXsrfToken: Ve.spelling("withXSRFToken")
      },
      !0
    ), n.method = (c.getSafeProp(n, "method") || c.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let i = a && c.merge(a.common, a[n.method]);
    a && c.forEach(Br.concat("common"), (A) => {
      delete a[A];
    }), n.headers = Ge.concat(i, a);
    const s = [];
    let l = !0;
    this.interceptors.request.forEach(function(b) {
      if (typeof b.runWhen == "function" && b.runWhen(n) === !1)
        return;
      l = l && b.synchronous;
      const B = n.transitional || An;
      B && B.legacyInterceptorReqResOrdering ? s.unshift(b.fulfilled, b.rejected) : s.push(b.fulfilled, b.rejected);
    });
    const g = [];
    this.interceptors.response.forEach(function(b) {
      g.push(b.fulfilled, b.rejected);
    });
    let f, _ = 0, E;
    if (!l) {
      const A = [un.bind(this), void 0];
      for (A.unshift(...s), A.push(...g), E = A.length, f = Promise.resolve(n); _ < E; )
        f = f.then(A[_++], A[_++]);
      return f;
    }
    E = s.length;
    let D = n;
    for (; _ < E; ) {
      const A = s[_++], b = s[_++];
      try {
        D = A ? A(D) : D;
      } catch (B) {
        if (!b) {
          f = Promise.reject(B);
          break;
        }
        try {
          const k = b.call(this, B);
          c.isThenable(k) && (f = Promise.resolve(k).then(
            () => un.call(this, D)
          ));
        } catch (k) {
          f = Promise.reject(k);
        }
        break;
      }
    }
    if (!f)
      try {
        f = un.call(this, D);
      } catch (A) {
        f = Promise.reject(A);
      }
    for (_ = 0, E = g.length; _ < E; )
      f = f.then(g[_++], g[_++]);
    return f;
  }
  getUri(t) {
    t = ht(this.defaults, t);
    const n = Hr(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return Fr(n, t.params, t.paramsSerializer);
  }
};
c.forEach(["delete", "get", "head", "options"], function(t) {
  pt.prototype[t] = function(n, r) {
    return this.request(
      ht(r || {}, {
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
        ht(s || {}, {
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
  pt.prototype[t] = n(), t !== "query" && (pt.prototype[t + "Form"] = n(!0));
});
let ji = class Yr {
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
      r.reason || (r.reason = new Ft(a, i, s), n(r.reason));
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
      token: new Yr(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function Mi(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function Bi(e) {
  return c.isObject(e) && e.isAxiosError === !0;
}
const zt = {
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
Object.entries(zt).forEach(([e, t]) => {
  zt[t] === void 0 && (zt[t] = e);
});
function Qr(e) {
  const t = new pt(e), n = br(pt.prototype.request, t);
  return c.extend(n, pt.prototype, t, { allOwnKeys: !0 }), c.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(o) {
    return Qr(ht(e, o));
  }, n;
}
const Ne = Qr(Lt);
Ne.Axios = pt;
Ne.CanceledError = Ft;
Ne.CancelToken = ji;
Ne.isCancel = Ur;
Ne.VERSION = Ln;
Ne.toFormData = Xt;
Ne.AxiosError = q;
Ne.Cancel = Ne.CanceledError;
Ne.all = function(t) {
  return Promise.all(t);
};
Ne.spread = Mi;
Ne.isAxiosError = Bi;
Ne.mergeConfig = ht;
Ne.AxiosHeaders = Ge;
Ne.formToJSON = (e) => Mr(c.isHTMLForm(e) ? new FormData(e) : e);
Ne.getAdapter = Gr.getAdapter;
Ne.HttpStatusCode = zt;
Ne.default = Ne;
const {
  Axios: Tu,
  AxiosError: Pu,
  CanceledError: Au,
  isCancel: $u,
  CancelToken: Lu,
  VERSION: Fu,
  all: Nu,
  Cancel: ju,
  isAxiosError: Mu,
  spread: Bu,
  toFormData: Uu,
  AxiosHeaders: qu,
  HttpStatusCode: Iu,
  formToJSON: Hu,
  getAdapter: zu,
  mergeConfig: Wu,
  create: Vu
} = Ne, Zt = Ne.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function mr() {
  const e = "csrftoken=", n = decodeURIComponent(document.cookie).split(";");
  for (let r of n)
    if (r = r.trim(), r.indexOf(e) === 0)
      return r.substring(e.length);
  return "";
}
Zt.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
Zt.interceptors.response.use(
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
function hr(e, t = {}) {
  const n = yn(e), r = me(null), o = me(null), a = me(!0), i = Zt.get(n, {
    headers: t
  }).then((s) => (o.value = s.data, a.value = !1, { loading: a, backendError: r, responseData: o })).catch((s) => (r.value = s, a.value = !1, { loading: a, backendError: r, responseData: o }));
  return {
    loading: a,
    backendError: r,
    responseData: o,
    then: (s, l) => i.then(s, l)
  };
}
function xn(e, t, n = {}) {
  const r = yn(e), o = me(null), a = me(null), i = me(!0), s = Zt.post(r, yn(t), {
    headers: n
  }).then((l) => (a.value = l.data, i.value = !1, { loading: i, backendError: o, responseData: a })).catch((l) => (o.value = l, i.value = !1, { loading: i, backendError: o, responseData: a }));
  return {
    loading: i,
    backendError: o,
    responseData: a,
    then: (l, g) => s.then(l, g)
  };
}
const bt = {
  async wspost(e, t, n = {}) {
    const r = {
      Authorization: "Bearer " + window.service_token
    }, { loading: o, backendError: a, responseData: i } = await xn(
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
    }, { loading: r, backendError: o, responseData: a } = await hr(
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
      "X-CSRFToken": mr(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: o, backendError: a, responseData: i } = await xn(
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
      "X-CSRFToken": mr(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: r, backendError: o, responseData: a } = await hr(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      { ...n, ...t }
    );
    if (o.value)
      throw new Error(o.value);
    return { loading: r, responseData: a };
  }
}, Ui = {
  async getOperationplanDetails(e) {
    return bt.get("operationplan/?reference=" + encodeURIComponent(e.reference), {});
  },
  async getOperationplanDetailsBatch(e) {
    const t = e.map((n) => "reference=" + encodeURIComponent(n)).join("&");
    return bt.get("operationplan/?" + t, {});
  },
  async postToEngine(e) {
    const t = {
      Authorization: "Bearer " + window.service_token
    }, { backendError: n } = await xn(
      (window.svc_url || window.service_url) + "operationplan/",
      e,
      t
    );
    if (n.value)
      throw new Error(n.value);
  },
  async postOperationplanDetails(e) {
    return bt.wspost("operationplan/", e);
  },
  async exportToERP(e) {
    return bt.post("erp/upload/", JSON.stringify(e));
  },
  async getKanbanData(e) {
    const t = new URLSearchParams(e).toString(), n = (location.pathname.startsWith(window.url_prefix) ? location.pathname.substring(window.url_prefix.length) : location.pathname) + "?" + t;
    return bt.get(n.startsWith("/") ? n.substring(1) : n, {});
  },
  async getCalendarData(e) {
    return bt.get(e, {});
  }
};
function cn(e, t) {
  const n = { key: e, fallback: t };
  return document.dispatchEvent(new CustomEvent("preferences:get", { detail: n })), n.value;
}
function pn(e) {
  document.dispatchEvent(new CustomEvent("preferences:set", { detail: { patch: e } }));
}
const qi = 864e5;
function en() {
  return typeof window < "u" ? window.moment : void 0;
}
function St(e) {
  const t = en();
  if (!t) return null;
  const n = t(e);
  return typeof n.locale == "function" ? n.locale("en") : n;
}
function Gt(e) {
  return String(e).padStart(2, "0");
}
function gr(e) {
  const t = en();
  return t ? t(e).format("YYYY-MM-DD HH:MM:SS") : `${e.getFullYear()}-${Gt(e.getMonth() + 1)}-${Gt(e.getDate())} 00:00:00`;
}
function vt(e) {
  const t = new Date(e);
  return t.setHours(0, 0, 0, 0), t;
}
function it(e, t) {
  return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function fn(e) {
  return `${e.getFullYear()}-${Gt(e.getMonth() + 1)}-${Gt(e.getDate())}`;
}
const Ii = {
  calendarmonth: { months: 1 },
  calendarweek: { days: 7 },
  calendarday: { days: 1 }
};
function Hi(e, t, n) {
  const r = Ii[e] || { days: 1 }, o = new Date(t), a = o.getFullYear() + n * (r.years || 0), i = o.getMonth() + n * (r.months || 0), s = o.getDate() + n * (r.days || 0);
  if (o.setFullYear(a, i, s), e === "calendarmonth") {
    const l = new Date(a, i + 1, 1);
    if (l.getTime() <= o.getTime())
      return new Date(l - qi);
  }
  return o;
}
function zi(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = new Date(t, n, 1), o = 1 - r.getDay(), a = o > 0 ? 7 - o : -o, i = new Date(r);
  a > 0 && i.setDate(-a + 1);
  const s = new Date(i);
  return s.setDate(s.getDate() + 42), { start: i, end: s };
}
function Wi(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate(), o = e.getDay(), a = new Date(t, n, r - o), i = new Date(t, n, r - o + 7);
  return { start: a, end: i };
}
function Vi(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate();
  return { start: new Date(t, n, r), end: new Date(t, n, r + 1) };
}
function Gi(e, t) {
  return e === "calendarmonth" ? zi(t) : e === "calendarweek" ? Wi(t) : Vi(t);
}
function mn(e, t) {
  const n = new Array(t), r = new Date(e);
  r.setHours(12);
  let o = 0;
  for (; o < t; )
    n[o++] = new Date(r), r.setDate(r.getDate() + 1);
  return n;
}
function Yi(e) {
  const t = new Date(e.getFullYear(), 0, 1).getDay(), n = new Date(e.getFullYear(), 0, (t <= 4 ? 5 : 12) - t), o = new Date(e.getFullYear(), e.getMonth(), e.getDate() + (4 - e.getDay())) - n;
  return 1 + Math.round(o / 6048e5);
}
function Qi(e) {
  const t = e.start, n = t.getDate(), r = (t.getMonth() + (n !== 1 ? 1 : 0)) % 12, o = t.getFullYear() + (n !== 1 && r === 0 ? 1 : 0), a = new Date(o, r, 1), i = St(a);
  return i ? i.format("MMMM YYYY") : a.toDateString();
}
function Ji(e) {
  const t = new Date(e), n = new Date(t.getFullYear(), 0, 1), r = new Date(t.getFullYear(), t.getMonth(), t.getDate() + (4 - t.getDay()));
  return 1 + Math.round((r - n) / 6048e5);
}
function Xi(e) {
  const t = St(e.start);
  return `${t ? t.format("MMMM YYYY") : e.start.toDateString()}, Week ${Ji(e.start)}`;
}
function Ki(e) {
  const t = St(e.start);
  return t ? t.format("MMMM DD, YYYY") : e.start.toDateString();
}
function Zi(e, t) {
  return e === "calendarmonth" ? Qi(t) : e === "calendarweek" ? Xi(t) : Ki(t);
}
function es(e) {
  const t = St(e);
  return t ? t.format("ddd") : e.toDateString().slice(0, 3);
}
function ts(e) {
  const t = St(e);
  return t ? t.format("D") : String(e.getDate());
}
function ns(e) {
  const t = St(e);
  return t ? t.format("ddd D") : e.toDateString();
}
function Jr(e) {
  if (!e) return "";
  const t = en();
  return t ? t(e).format(window.dateformat || "YYYY-MM-DD") : new Date(e).toLocaleDateString();
}
function rs(e) {
  if (!e) return "";
  const t = en();
  if (!t) return new Date(e).toLocaleString();
  const n = t(e);
  return n.year() > 1971 ? n.format(window.datetimeformat || "YYYY-MM-DD HH:mm:ss") : "";
}
function Sn(e, t = 6) {
  if (e == null || e === "") return "";
  const n = typeof window < "u" ? window.grid : void 0;
  if (n && typeof n.formatNumber == "function") return n.formatNumber(e, t);
  const r = Number(e);
  return Number.isNaN(r) ? String(e) : String(r);
}
function os(e) {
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
      return ["rgba(0,128,0,0.5)", -n + " " + Ut("days early")];
    if (n === 0)
      return ["rgba(0,128,0,0.5)", Ut("on time")];
    if (n > 0)
      return t > 100 || t < 0 ? ["rgba(255,0,0,0.5)", n + " " + Ut("days late")] : ["rgba(255," + Math.round(t / 100 * 255) + ",0,0.5)", n + " " + Ut("days late")];
  }
  return [void 0, ""];
}
function Ut(e) {
  try {
    if (typeof window < "u" && typeof window.gettext == "function") return window.gettext(e);
  } catch {
  }
  return e;
}
function gt(e) {
  return e.startdate || e.operationplan__startdate || null;
}
function Yt(e) {
  return e.enddate || e.operationplan__enddate || null;
}
function as(e, t) {
  const n = gt(e);
  if (!n) return !1;
  const r = new Date(n);
  return t instanceof Date ? it(r, t) : it(r, t.date);
}
function is(e, t) {
  let n = Yt(e);
  if (!n) return !1;
  n = new Date(n);
  const r = gt(e);
  return r && n > new Date(r) && (n = new Date(n - 1)), t instanceof Date ? it(n, t) : it(n, t.date);
}
function ss(e, t, n, r = null) {
  const o = t instanceof Date ? t : t.date, a = gt(e), i = Yt(e), s = () => {
    if (!i) return null;
    const l = new Date(i);
    return a && l > new Date(a) ? new Date(l - 1) : l;
  };
  switch (n) {
    case "start":
      return a ? it(new Date(a), o) : !1;
    case "end": {
      const l = s();
      return l ? it(l, o) : !1;
    }
    case "start_end": {
      const l = s();
      return (a ? it(new Date(a), o) : !1) || (l ? it(l, o) : !1);
    }
    case "duration": {
      const l = r && r.start ? new Date(r.start) : null, g = a ? new Date(a) : l ? new Date(l) : null;
      if (!g) return !1;
      const f = l && g < l ? new Date(l) : g, _ = i ? new Date(i) : new Date(g);
      let E = _;
      _ > g && (E = new Date(_.getTime() - 1));
      const D = vt(f), A = vt(E), b = vt(new Date(o));
      return b.getTime() >= D.getTime() && b.getTime() <= A.getTime();
    }
    default:
      return !0;
  }
}
function ls(e, t) {
  const n = gt(e) ? new Date(gt(e)) : null, r = Yt(e) ? new Date(Yt(e)) : null, o = t.start, a = t.end;
  return !((r || n) <= o || (n || r) >= a);
}
function ds(e, t) {
  const n = gt(e), r = gt(t);
  return (n ? new Date(n).getTime() : 0) - (r ? new Date(r).getTime() : 0);
}
const us = ["value"], cs = ["value"], ps = ["value"], fs = ["value"], ms = { key: 1 }, Xe = {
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
    ), i = xe(() => t.opplan[r.value]), s = xe(() => t.kind !== "remark" ? !0 : !!(i.value || t.editable && o.value)), l = xe(() => t.kind === "quantity" ? Sn(i.value !== void 0 ? i.value : 0) : t.kind === "datetime" ? rs(i.value) : Jr(i.value));
    function g(E) {
      return String(E).padStart(2, "0");
    }
    function f(E) {
      if (!E) return "";
      const D = new Date(E);
      if (Number.isNaN(D.getTime())) return "";
      const A = `${D.getFullYear()}-${g(D.getMonth() + 1)}-${g(D.getDate())}`;
      return t.kind === "date" ? A : `${A}T${g(D.getHours())}:${g(D.getMinutes())}`;
    }
    function _(E) {
      t.changeCard(t.opplan, r.value, n.value, E);
    }
    return (E, D) => s.value ? (v(), x("p", {
      key: 0,
      class: Fe({ dirty: a.value })
    }, [
      e.editable && o.value ? (v(), x(Ce, { key: 0 }, [
        e.kind === "quantity" ? (v(), x("input", {
          key: 0,
          class: "form-control",
          type: "number",
          step: "0",
          min: "0",
          value: i.value,
          onFocus: D[0] || (D[0] = (A) => n.value = i.value),
          onChange: D[1] || (D[1] = (A) => _(A.target.value))
        }, null, 40, us)) : e.kind === "date" ? (v(), x("input", {
          key: 1,
          class: "form-control",
          type: "date",
          value: f(i.value),
          onFocus: D[2] || (D[2] = (A) => n.value = i.value),
          onChange: D[3] || (D[3] = (A) => _(A.target.value))
        }, null, 40, cs)) : e.kind === "datetime" ? (v(), x("input", {
          key: 2,
          class: "form-control",
          type: "datetime-local",
          value: f(i.value),
          onFocus: D[4] || (D[4] = (A) => n.value = i.value),
          onChange: D[5] || (D[5] = (A) => _(A.target.value))
        }, null, 40, ps)) : (v(), x("input", {
          key: 3,
          class: "form-control",
          value: i.value,
          onFocus: D[6] || (D[6] = (A) => n.value = i.value),
          onChange: D[7] || (D[7] = (A) => _(A.target.value))
        }, null, 40, fs))
      ], 64)) : (v(), x("span", ms, H(l.value), 1))
    ], 2)) : te("", !0);
  }
}, hs = ["data-reference", "draggable"], gs = { key: 0 }, ws = {
  key: 0,
  class: "badge bg-danger float-end"
}, ys = {
  key: 1,
  class: "fa fa-step-backward"
}, bs = ["title"], vs = {
  key: 2,
  class: "fa fa-step-forward"
}, ks = {
  key: 4,
  class: "btn-group",
  role: "group"
}, _s = ["title", "onClick"], xs = ["title", "onClick"], Ss = ["href"], Es = { key: 0 }, Os = ["href"], Rs = ["href"], Ds = { key: 1 }, Cs = {
  key: 0,
  class: "badge bg-danger float-end"
}, Ts = {
  key: 1,
  class: "fa fa-step-backward"
}, Ps = ["title"], As = {
  key: 2,
  class: "fa fa-step-forward"
}, $s = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Ls = ["title", "onClick"], Fs = ["title", "onClick"], Ns = ["href"], js = { key: 0 }, Ms = ["href"], Bs = ["href"], Us = { key: 2 }, qs = {
  key: 0,
  class: "badge bg-danger float-end"
}, Is = {
  key: 1,
  class: "fa fa-step-backward"
}, Hs = ["title"], zs = {
  key: 2,
  class: "fa fa-step-forward"
}, Ws = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Vs = ["title", "onClick"], Gs = ["title", "onClick"], Ys = { key: 0 }, Qs = ["href"], Js = { key: 1 }, Xs = ["href"], Ks = { key: 2 }, Zs = {
  key: 3,
  "data-no-drag": ""
}, el = ["title"], tl = ["href"], nl = { key: 0 }, rl = {
  key: 4,
  "data-no-drag": ""
}, ol = ["title"], al = { key: 0 }, il = ["href"], sl = { key: 1 }, ll = ["href"], hn = {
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
    function i(A) {
      return K(A);
    }
    function s(A, b) {
      return as(A, b);
    }
    function l(A, b) {
      return is(A, b);
    }
    function g(A) {
      switch (A) {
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
    function _(A) {
      return typeof window < "u" && typeof window.admin_escape == "function" ? window.admin_escape(A) : encodeURIComponent(A ?? "");
    }
    function E(A, b) {
      return `${typeof window < "u" && window.url_prefix || ""}/detail/input/${A}/${_(b)}/`;
    }
    function D(A, b, B) {
      t.changeCard(t.opplan, A, b, B);
    }
    return (A, b) => (v(), x("div", {
      class: Fe(["card", {
        "calendar-event-inner": (e.mode === "calendarweek" || e.mode === "calendarday") && e.calendarmode === "duration",
        active: !!e.opplan.selected,
        dirty: !!e.opplan.dirty
      }]),
      style: ut({ "overflow-y": "hidden", "background-color": e.opplan.color }),
      "data-reference": e.opplan.id || e.opplan.reference,
      draggable: e.editable
    }, [
      r.value === "PO" ? (v(), x("div", gs, [
        d("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (v(), x("span", ws, H(i("unsaved")), 1)) : te("", !0),
          s(e.opplan, e.dt) ? (v(), x("i", ys)) : te("", !0),
          b[11] || (b[11] = ae("  ", -1)),
          d("i", {
            class: "fa fa-shopping-cart",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Purchase Order")
          }, null, 8, bs),
          b[12] || (b[12] = ae("  ", -1)),
          d("strong", null, H(e.opplan.operationplan__reference || e.opplan.reference), 1),
          b[13] || (b[13] = ae("  ", -1)),
          l(e.opplan, e.dt) ? (v(), x("i", vs)) : te("", !0),
          b[14] || (b[14] = ae("  ", -1)),
          a.value ? te("", !0) : (v(), x("i", {
            key: 3,
            class: Fe(f.value),
            "aria-hidden": "true"
          }, null, 2)),
          a.value ? (v(), x("span", ks, [
            (v(), x(Ce, null, Be(n, (B) => (v(), x(Ce, { key: B }, [
              o.value ? (v(), x("button", {
                key: 1,
                type: "button",
                class: Fe(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === B }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(B),
                onClick: Ae((k) => D("operationplan__status", e.opplan.operationplan__status, B), ["stop"])
              }, [
                d("i", {
                  class: Fe(g(B))
                }, null, 2)
              ], 10, xs)) : (v(), x("button", {
                key: 0,
                type: "button",
                class: Fe(["btn btn-sm btn-primary", { active: e.opplan.status === B }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(B),
                onClick: Ae((k) => D("status", e.opplan.status, B), ["stop"])
              }, [
                d("i", {
                  class: Fe(g(B))
                }, null, 2)
              ], 10, _s))
            ], 64))), 64))
          ])) : te("", !0)
        ]),
        d("p", null, [
          ae(H(e.opplan.item__name || e.opplan.item) + "  ", 1),
          d("a", {
            href: E("item", e.opplan.item__name || e.opplan.item),
            onClick: b[0] || (b[0] = Ae(() => {
            }, ["stop"]))
          }, [...b[15] || (b[15] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ss)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), x("p", Es, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, [
          ae(H(e.opplan.location) + "  ", 1),
          d("a", {
            href: E("location", e.opplan.location),
            onClick: b[1] || (b[1] = Ae(() => {
            }, ["stop"]))
          }, [...b[16] || (b[16] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Os)
        ]),
        d("p", null, [
          ae(H(e.opplan.operationplan__supplier || e.opplan.supplier) + "  ", 1),
          d("a", {
            href: E("supplier", e.opplan.supplier),
            onClick: b[2] || (b[2] = Ae(() => {
            }, ["stop"]))
          }, [...b[17] || (b[17] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Rs)
        ]),
        ze(Xe, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        ze(Xe, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        ze(Xe, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        ze(Xe, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "DO" ? (v(), x("div", Ds, [
        d("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (v(), x("span", Cs, H(i("unsaved")), 1)) : te("", !0),
          s(e.opplan, e.dt) ? (v(), x("i", Ts)) : te("", !0),
          b[18] || (b[18] = ae("  ", -1)),
          d("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Distribution Order")
          }, null, 8, Ps),
          b[19] || (b[19] = ae("  ", -1)),
          d("strong", null, H(e.opplan.operationplan__reference || e.opplan.reference), 1),
          b[20] || (b[20] = ae("  ", -1)),
          l(e.opplan, e.dt) ? (v(), x("i", As)) : te("", !0),
          b[21] || (b[21] = ae("  ", -1)),
          a.value ? te("", !0) : (v(), x("i", {
            key: 3,
            class: Fe(f.value),
            "aria-hidden": "true"
          }, null, 2)),
          a.value ? (v(), x("span", $s, [
            (v(), x(Ce, null, Be(n, (B) => (v(), x(Ce, { key: B }, [
              o.value ? (v(), x("button", {
                key: 1,
                type: "button",
                class: Fe(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === B }]),
                title: i(B),
                onClick: Ae((k) => D("operationplan__status", e.opplan.operationplan__status, B), ["stop"])
              }, [
                d("i", {
                  class: Fe(g(B))
                }, null, 2)
              ], 10, Fs)) : (v(), x("button", {
                key: 0,
                type: "button",
                class: Fe(["btn btn-sm btn-primary", { active: e.opplan.status === B }]),
                title: i(B),
                onClick: Ae((k) => D("status", e.opplan.status, B), ["stop"])
              }, [
                d("i", {
                  class: Fe(g(B))
                }, null, 2)
              ], 10, Ls))
            ], 64))), 64))
          ])) : te("", !0)
        ]),
        d("p", null, [
          ae(H(e.opplan.item__name || e.opplan.item) + "  ", 1),
          d("a", {
            href: E("item", e.opplan.item__name || e.opplan.item),
            onClick: b[3] || (b[3] = Ae(() => {
            }, ["stop"]))
          }, [...b[22] || (b[22] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ns)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), x("p", js, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, [
          ae(H(e.opplan.operationplan__origin || e.opplan.origin) + "  ", 1),
          d("a", {
            href: E("location", e.opplan.operationplan__origin || e.opplan.origin),
            onClick: b[4] || (b[4] = Ae(() => {
            }, ["stop"]))
          }, [...b[23] || (b[23] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ms)
        ]),
        d("p", null, [
          ae(H(e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location) + "  ", 1),
          d("a", {
            href: E("location", e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location),
            onClick: b[5] || (b[5] = Ae(() => {
            }, ["stop"]))
          }, [...b[24] || (b[24] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Bs)
        ]),
        ze(Xe, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        ze(Xe, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        ze(Xe, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        ze(Xe, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "MO" || r.value === "WO" ? (v(), x("div", Us, [
        d("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (v(), x("span", qs, H(i("unsaved")), 1)) : te("", !0),
          s(e.opplan, e.dt) ? (v(), x("i", Is)) : te("", !0),
          b[25] || (b[25] = ae("  ", -1)),
          d("i", {
            class: "fa fa-wrench",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Manufacturing Order")
          }, null, 8, Hs),
          b[26] || (b[26] = ae("  ", -1)),
          d("strong", null, H(e.opplan.operationplan__reference || e.opplan.reference), 1),
          b[27] || (b[27] = ae("  ", -1)),
          l(e.opplan, e.dt) ? (v(), x("i", zs)) : te("", !0),
          b[28] || (b[28] = ae("  ", -1)),
          a.value ? te("", !0) : (v(), x("i", {
            key: 3,
            class: Fe(f.value),
            "aria-hidden": "true"
          }, null, 2)),
          a.value ? (v(), x("span", Ws, [
            (v(), x(Ce, null, Be(n, (B) => (v(), x(Ce, { key: B }, [
              o.value ? (v(), x("button", {
                key: 1,
                type: "button",
                class: Fe(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === B }]),
                title: i(B),
                onClick: Ae((k) => D("operationplan__status", e.opplan.operationplan__status, B), ["stop"])
              }, [
                d("i", {
                  class: Fe(g(B))
                }, null, 2)
              ], 10, Gs)) : (v(), x("button", {
                key: 0,
                type: "button",
                class: Fe(["btn btn-sm btn-primary", { active: e.opplan.status === B }]),
                title: i(B),
                onClick: Ae((k) => D("status", e.opplan.status, B), ["stop"])
              }, [
                d("i", {
                  class: Fe(g(B))
                }, null, 2)
              ], 10, Vs))
            ], 64))), 64))
          ])) : te("", !0)
        ]),
        e.opplan.item__name || e.opplan.operationplan__item__name ? (v(), x("p", Ys, [
          ae(H(e.opplan.item__name || e.opplan.operationplan__item__name) + "  ", 1),
          d("a", {
            href: E("item", e.opplan.item__name || e.opplan.operationplan__item__name),
            onClick: b[6] || (b[6] = Ae(() => {
            }, ["stop"]))
          }, [...b[29] || (b[29] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Qs)
        ])) : te("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), x("p", Js, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, [
          ae(H(e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation) + "  ", 1),
          d("a", {
            href: E("operation", e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation),
            onClick: b[7] || (b[7] = Ae(() => {
            }, ["stop"]))
          }, [...b[30] || (b[30] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Xs)
        ]),
        e.opplan.operation__description || e.opplan.operationplan__operation__description ? (v(), x("p", Ks, H(e.opplan.operation__description || e.opplan.operationplan__operation__description) + "  ", 1)) : te("", !0),
        ze(Xe, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        ze(Xe, {
          field: "quantity_completed",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        ze(Xe, {
          field: "startdate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        ze(Xe, {
          field: "enddate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        ze(Xe, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "STCK" ? (v(), x("div", Zs, [
        d("p", null, [
          d("i", {
            class: "fa fa-box",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Stock")
          }, null, 8, el),
          b[32] || (b[32] = ae("  ", -1)),
          d("strong", null, H(e.opplan.item__name) + " @ " + H(e.opplan.location), 1),
          b[33] || (b[33] = ae("  ", -1)),
          d("a", {
            href: E("buffer", (e.opplan.item__name || e.opplan.item) + " @ " + e.opplan.location),
            onClick: b[8] || (b[8] = Ae(() => {
            }, ["stop"]))
          }, [...b[31] || (b[31] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, tl)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), x("p", nl, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, H(C(Sn)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : r.value === "DLVR" ? (v(), x("div", rl, [
        d("p", null, [
          d("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Delivery")
          }, null, 8, ol),
          b[34] || (b[34] = ae("  ", -1)),
          d("strong", null, H(e.opplan.demands && e.opplan.demands[0] ? e.opplan.demands[0][1] : ""), 1)
        ]),
        e.opplan.item__name ? (v(), x("p", al, [
          ae(H(e.opplan.item) + "  ", 1),
          d("a", {
            href: E("item", e.opplan.item__name),
            onClick: b[9] || (b[9] = Ae(() => {
            }, ["stop"]))
          }, [...b[35] || (b[35] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, il)
        ])) : te("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), x("p", sl, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, [
          ae(H(e.opplan.location) + "  ", 1),
          d("a", {
            href: E("location", e.opplan.location),
            onClick: b[10] || (b[10] = Ae(() => {
            }, ["stop"]))
          }, [...b[36] || (b[36] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, ll)
        ]),
        d("p", null, H(C(Jr)(e.opplan.operationplan__enddate || e.opplan.enddate)), 1),
        d("p", null, H(C(Sn)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : te("", !0)
    ], 14, hs));
  }
}, dl = {
  key: 0,
  class: "text-center mt-3"
}, ul = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, cl = { key: 2 }, pl = { class: "row calendar-navbar" }, fl = { class: "col-auto me-auto ver-align-middle" }, ml = { key: 0 }, hl = {
  class: "dropdown-toggle form-control",
  style: { width: "auto" },
  type: "button",
  name: "grouping",
  "data-bs-toggle": "dropdown"
}, gl = {
  class: "dropdown-menu",
  "aria-labelledby": "grouping"
}, wl = ["onClick"], yl = { class: "col-1 hor-align-right ver-align-middle" }, bl = { class: "calendar-header col-2" }, vl = { class: "badge bg-primary" }, kl = {
  key: 0,
  style: { "font-size": "65%" }
}, _l = { class: "col-1 alignleft ver-align-middle" }, xl = { class: "col-auto ms-auto ver-align-middle" }, Sl = { class: "dropdown" }, El = {
  class: "form-control dropdown-toggle w-auto",
  type: "button",
  "aria-expanded": "false",
  name: "calmode",
  "data-bs-toggle": "dropdown"
}, Ol = {
  class: "dropdown-menu",
  "aria-labelledby": "calmode"
}, Rl = { key: 0 }, Dl = { class: "table table-bordered table-fixed monthview-datetable" }, Cl = {
  class: "calendar-week-column text-center",
  title: "week number"
}, Tl = { class: "table table-bordered table-fixed monthview-datetable" }, Pl = ["data-row"], Al = ["rowspan"], $l = { class: "calendar-week-column text-center" }, Ll = ["data-date", "onDrop"], Fl = ["onClick", "onDragstart"], Nl = { key: 1 }, jl = { class: "table table-bordered table-fixed weekview-header" }, Ml = { class: "table table-bordered table-fixed" }, Bl = ["data-row"], Ul = { key: 0 }, ql = ["data-date", "onDrop"], Il = ["onClick", "onDragstart"], Hl = { key: 2 }, zl = { class: "table table-bordered table-fixed" }, Wl = ["data-row"], Vl = { key: 0 }, Gl = ["data-date"], Yl = ["onClick"], Ql = {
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
    const t = e, n = xe(() => "calendar" + t.calendarMode), r = me(!0), o = me(null), a = me([]), i = me(0), s = me(null), l = me(se()), g = me(!0), f = me({}), _ = xe(() => Object.keys(f.value).length > 0), E = typeof window < "u" && window.preferences || {}, D = me(E.grouping ?? cn("grouping", null) ?? null), A = me(E.groupingdir || cn("groupingdir", "asc") || "asc"), b = me(
      E.calendarmode || cn("calendarmode", null) || t.defaultCalendarmode || "duration"
    ), B = xe(() => ({
      start: K("View start events"),
      end: K("View end events"),
      start_end: K("View start and end events"),
      duration: K("View full duration")
    }));
    function k() {
      if (t.anchorDate) {
        const S = new Date(t.anchorDate);
        if (!Number.isNaN(S.getTime())) return vt(S);
      }
      if (typeof window < "u" && window.currentdate) {
        const S = new Date(window.currentdate);
        if (!Number.isNaN(S.getTime())) return vt(S);
      }
      return vt(/* @__PURE__ */ new Date());
    }
    const $ = me(k()), U = xe(() => Gi(n.value, $.value)), W = xe(() => Zi(n.value, U.value)), ie = xe(() => U.value.start), ce = xe(() => mn(U.value.start, 7).map((S) => es(S))), oe = xe(
      () => mn(U.value.start, 7).map((S) => ({ date: S, key: fn(S), label: ns(S) }))
    ), Q = xe(() => {
      const S = mn(U.value.start, 42), m = U.value.start, N = m.getDate(), u = (m.getMonth() + (N !== 1 ? 1 : 0)) % 12, T = S.map((M) => ({
        date: M,
        key: fn(M),
        label: ts(M),
        secondary: M.getMonth() !== u
      })), y = [];
      for (let M = 0; M < 6; M++) {
        const V = T.slice(M * 7, M * 7 + 7);
        y.push({ days: V, week: Yi(V[3].date) });
      }
      return y;
    }), X = xe(() => a.value.filter((S) => ls(S, U.value))), J = xe(() => {
      if (!D.value) return ["dummy"];
      const S = [];
      for (const m of X.value) {
        const N = m[D.value];
        N !== void 0 && !S.includes(N) && S.push(N);
      }
      return A.value === "desc" ? S.sort().reverse() : S.sort();
    });
    function pe(S, m) {
      return S instanceof Date ? X.value.filter(
        (N) => (!D.value || (N[D.value] || "") === (m || "")) && ss(N, S, b.value, U.value)
      ).sort(ds) : [];
    }
    function se() {
      try {
        const S = document.createElement("div");
        S.style.visibility = "hidden", S.style.width = "100px", S.style.msOverflowStyle = "scrollbar", document.body.appendChild(S);
        const m = S.offsetWidth;
        S.style.overflow = "scroll";
        const N = document.createElement("div");
        N.style.width = "100%", S.appendChild(N);
        const u = N.offsetWidth;
        return S.parentNode.removeChild(S), m - u;
      } catch {
        return 0;
      }
    }
    function re(S) {
      if (t.height)
        return Math.max(150, t.height - S);
      const m = typeof window < "u" && window.preferences || {}, N = typeof window < "u" ? window.jQuery : void 0;
      if (m.details && m.details !== "bottom" && N) {
        const u = N("#content-main");
        return Math.max(150, N(window).height() - u.offset().top - S - 40);
      } else if (m && m.height)
        return m.height - S;
      return 220 - S;
    }
    function j() {
      const S = t.store && t.store.base || "/spa", m = t.store && t.store.prefix || "";
      return t.reportPath === S || t.reportPath.startsWith(S + "/") ? m + t.reportPath.slice(S.length) : m + t.reportPath;
    }
    function R(S) {
      const m = { ...S };
      return m.type = m.operationplan__type || m.type || (typeof window < "u" ? window.default_operationplan_type : void 0), Object.prototype.hasOwnProperty.call(m, "enddate") && (m.enddate = new Date(m.enddate)), Object.prototype.hasOwnProperty.call(m, "operationplan__enddate") && (m.operationplan__enddate = new Date(m.operationplan__enddate), m.enddate = m.operationplan__enddate), Object.prototype.hasOwnProperty.call(m, "startdate") && (m.startdate = new Date(m.startdate)), Object.prototype.hasOwnProperty.call(m, "operationplan__startdate") && (m.operationplan__startdate = new Date(m.operationplan__startdate), m.startdate = m.operationplan__startdate), Object.prototype.hasOwnProperty.call(m, "quantity") && (m.quantity = parseFloat(m.quantity)), Object.prototype.hasOwnProperty.call(m, "operationplan__quantity") && (m.operationplan__quantity = parseFloat(m.operationplan__quantity)), Object.prototype.hasOwnProperty.call(m, "quantity_completed") && (m.quantity_completed = parseFloat(m.quantity_completed)), Object.prototype.hasOwnProperty.call(m, "operationplan__quantity_completed") && (m.operationplan__quantity_completed = parseFloat(m.operationplan__quantity_completed)), Object.prototype.hasOwnProperty.call(m, "operationplan__status") && (m.status = m.operationplan__status), Object.prototype.hasOwnProperty.call(m, "operationplan__origin") && (m.origin = m.operationplan__origin), [m.color, m.inventory_status] = os(m), m.id === void 0 && m.operationplan__reference !== void 0 && (m.id = m.operationplan__reference), m.reference === void 0 && m.operationplan__reference !== void 0 && (m.reference = m.operationplan__reference), m;
    }
    async function z() {
      r.value = !0, o.value = null;
      try {
        const S = t.search || "", m = new URLSearchParams(S.startsWith("?") ? S.slice(1) : S);
        m.set("format", "calendar"), m.set("calendarstart", gr(U.value.start)), m.set("calendarend", gr(U.value.end));
        const N = typeof window < "u" && window.preferences || {};
        if (!m.has("sidx") && N.sidx && m.set("sidx", N.sidx), !m.has("sord") && N.sord && m.set("sord", N.sord), !m.has("filters")) {
          const F = typeof window < "u" && (window.thefilter || window.initialfilter) || null;
          F && m.set("filters", typeof F == "string" ? F : JSON.stringify(F));
        }
        const u = `${j()}?${m.toString()}`.replace(/^\//, ""), T = await Ui.getCalendarData(u), y = T && T.responseData ? T.responseData : T, M = y && y.value !== void 0 ? y.value : y, V = M && M.rows || [];
        i.value = M && M.records || V.length, a.value = V.map(R).filter((F) => F.reference || F.id), s.value && !a.value.some((F) => F === s.value) && (s.value = null);
      } catch (S) {
        o.value = S;
      } finally {
        r.value = !1;
      }
    }
    function be(S) {
      $.value = Hi(n.value, $.value, S), z();
    }
    function de(S) {
      D.value = S, pn({ grouping: S }), z();
    }
    function Re(S) {
      A.value = S, pn({ groupingdir: S });
    }
    function ue(S) {
      b.value = S, pn({ calendarmode: S });
    }
    function he() {
      if (typeof document > "u") return;
      const S = document.getElementById("save"), m = document.getElementById("undo");
      S && (S.classList.remove("btn-primary", "btn-danger"), S.classList.add("btn-danger"), S.disabled = !1), m && (m.classList.remove("btn-primary", "btn-danger"), m.classList.add("btn-danger"), m.disabled = !1);
    }
    function ne(S, m, N, u) {
      Object.prototype.hasOwnProperty.call(S, m + "Original") || (S[m + "Original"] = N), S.dirty = !0, S.__dirty || (S.__dirty = {}), S.__dirty[m] = !0, u !== void 0 && (S[m] = u);
      const T = S.id || S.reference;
      So(T, m, u, {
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
      const m = S.reference || S.id, N = typeof document < "u" ? document.getElementById("app") : null;
      N && N.dispatchEvent(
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
    function Te(S, m, N) {
      if (!t.editable || t.calendarMode === "day") {
        S.preventDefault();
        return;
      }
      S.dataTransfer.effectAllowed = "move", S.dataTransfer.setData("dragstart", N), S.dataTransfer.setData("dragreference", String(m.id || m.reference));
      const u = S.target && S.target.closest ? S.target.closest("[data-row]") : null;
      S.dataTransfer.setData("dragrow", u ? u.getAttribute("data-row") : ""), S.stopPropagation();
    }
    function $e(S, m) {
      if (!t.editable || t.calendarMode === "day") return;
      const N = new Date(S.dataTransfer.getData("dragstart")), u = new Date(m), T = S.dataTransfer.getData("dragreference"), y = S.dataTransfer.getData("dragrow"), M = S.target && S.target.closest ? S.target.closest("[data-row]") : null;
      let V = M ? M.getAttribute("data-row") : y;
      if (D.value === "resource" && y === V && N.getTime() === u.getTime()) {
        S.preventDefault();
        return;
      } else if (D.value !== "resource" && N.getTime() === u.getTime()) {
        S.preventDefault(), V = y;
        return;
      }
      for (const F of a.value) {
        if ((F.id || F.reference) != T) continue;
        const L = (ve) => Object.prototype.hasOwnProperty.call(F, ve), ee = Me(F, N), fe = Z(F, N);
        if (ee)
          L("operationplan__startdate") ? (ne(F, "operationplan__startdate", F.operationplan__startdate, u), F.operationplan__startdate = u, F.startdate = u, F.operationplan__enddate < u && (F.operationplan__enddate = u)) : L("startdate") && (ne(F, "startdate", F.startdate, u), F.startdate = u, F.enddate < u && (F.enddate = u));
        else if (fe)
          L("operationplan__enddate") ? (ne(F, "operationplan__enddate", F.operationplan__enddate, u), F.operationplan__enddate = u, F.enddate = u, F.operationplan__startdate > u && (F.operationplan__startdate = u)) : L("enddate") && (ne(F, "enddate", F.enddate, u), F.enddate = u, F.startdate > u && (F.startdate = u));
        else {
          const ve = (u - N) / 864e5;
          if (L("operationplan__startdate")) {
            const le = new Date(F.operationplan__startdate);
            le.setDate(F.operationplan__startdate.getDate() + ve), ne(F, "operationplan__startdate", F.operationplan__startdate, le), F.operationplan__startdate = le, F.startdate = le, F.operationplan__enddate < le && (F.operationplan__enddate = u);
          } else if (L("startdate")) {
            const le = new Date(F.startdate);
            le.setDate(F.startdate.getDate() + ve), ne(F, "startdate", F.startdate, le), F.startdate = le, F.enddate < le && (F.enddate = le);
          }
        }
        y !== V && F.resource == y && (ne(F, "resource", F.resource, V), F.resource = V);
        break;
      }
      S.preventDefault();
    }
    function Me(S, m) {
      const N = S.startdate || S.operationplan__startdate;
      if (!N) return !1;
      const u = new Date(N);
      return u.getFullYear() === m.getFullYear() && u.getMonth() === m.getMonth() && u.getDate() === m.getDate();
    }
    function Z(S, m) {
      let N = S.enddate || S.operationplan__enddate;
      if (!N) return !1;
      N = new Date(N);
      const u = S.startdate || S.operationplan__startdate;
      return u && N > new Date(u) && (N = new Date(N - 1)), N.getFullYear() === m.getFullYear() && N.getMonth() === m.getMonth() && N.getDate() === m.getDate();
    }
    function Ee() {
      z();
    }
    return bn(
      () => t.calendarMode,
      () => {
        $.value = k(), z();
      }
    ), bn(
      () => t.search,
      () => z()
    ), En(() => {
      f.value = typeof window < "u" && window.groupingcfg || {}, l.value = se(), window.addEventListener("spa-board-reload", Ee), z();
    }), On(() => {
      window.removeEventListener("spa-board-reload", Ee);
    }), (S, m) => (v(), x("div", null, [
      r.value ? (v(), x("div", dl, [...m[13] || (m[13] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : o.value ? (v(), x("div", ul, [
        ae(H(C(K)("Failed to load calendar data.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: Ae(z, ["prevent"])
        }, H(C(K)("Retry")), 1)
      ])) : (v(), x("div", cl, [
        d("div", pl, [
          d("div", fl, [
            _.value ? (v(), x("span", ml, [
              d("button", hl, [
                ae(H(D.value ? C(K)("Group by") + " " + f.value[D.value] : C(K)("No grouping")) + "  ", 1),
                m[14] || (m[14] = d("i", { class: "caret" }, null, -1))
              ]),
              d("ul", gl, [
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[0] || (m[0] = (N) => de(null))
                  }, H(C(K)("No grouping")), 1)
                ]),
                (v(!0), x(Ce, null, Be(f.value, (N, u) => (v(), x("li", { key: u }, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: (T) => de(u)
                  }, H(C(K)("Group by")) + " " + H(N), 9, wl)
                ]))), 128))
              ])
            ])) : te("", !0)
          ]),
          d("div", yl, [
            d("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: m[1] || (m[1] = (N) => be(-1))
            }, [...m[15] || (m[15] = [
              d("i", { class: "fa fa-chevron-left" }, null, -1)
            ])])
          ]),
          d("div", bl, [
            ae(H(W.value) + " ", 1),
            d("span", vl, [
              ae(H(i.value) + " ", 1),
              i.value > a.value.length ? (v(), x("span", kl, H(a.value.length) + " " + H(C(K)("shown")), 1)) : te("", !0)
            ])
          ]),
          d("div", _l, [
            d("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: m[2] || (m[2] = (N) => be(1))
            }, [...m[16] || (m[16] = [
              d("i", { class: "fa fa-chevron-right" }, null, -1)
            ])])
          ]),
          d("div", xl, [
            d("div", Sl, [
              d("button", El, [
                ae(H(B.value[b.value]) + "  ", 1),
                m[17] || (m[17] = d("i", { class: "caret" }, null, -1))
              ]),
              d("ul", Ol, [
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[3] || (m[3] = (N) => ue("start"))
                  }, H(B.value.start), 1)
                ]),
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[4] || (m[4] = (N) => ue("end"))
                  }, H(B.value.end), 1)
                ]),
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[5] || (m[5] = (N) => ue("start_end"))
                  }, H(B.value.start_end), 1)
                ]),
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: m[6] || (m[6] = (N) => ue("duration"))
                  }, H(B.value.duration), 1)
                ])
              ])
            ])
          ])
        ]),
        e.calendarMode === "month" ? (v(), x("div", Rl, [
          d("div", null, [
            d("table", Dl, [
              d("thead", null, [
                d("tr", null, [
                  D.value && A.value !== "desc" ? (v(), x("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: m[7] || (m[7] = (N) => Re("desc"))
                  }, [
                    ae(H(f.value[D.value]) + " ", 1),
                    m[18] || (m[18] = d("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : te("", !0),
                  D.value && A.value === "desc" ? (v(), x("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: m[8] || (m[8] = (N) => Re("asc"))
                  }, [
                    ae(H(f.value[D.value]) + " ", 1),
                    m[19] || (m[19] = d("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : te("", !0),
                  Pe(d("th", Cl, "#", 512), [
                    [zn, g.value]
                  ]),
                  (v(!0), x(Ce, null, Be(ce.value, (N, u) => (v(), x("th", {
                    key: u,
                    class: "text-center"
                  }, [
                    d("small", null, H(N), 1)
                  ]))), 128)),
                  d("th", {
                    class: "gutter-column",
                    style: ut({ width: l.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          d("div", {
            id: "scrollmonthview",
            class: "scrollable",
            style: ut({ height: re(45) + "px" })
          }, [
            d("table", Tl, [
              (v(!0), x(Ce, null, Be(J.value, (N) => (v(), x("tbody", { key: N }, [
                (v(!0), x(Ce, null, Be(Q.value, (u, T) => (v(), x("tr", {
                  key: T,
                  "data-row": N
                }, [
                  D.value && T === 0 ? (v(), x("td", {
                    key: 0,
                    rowspan: Q.value.length
                  }, H(N), 9, Al)) : te("", !0),
                  Pe(d("td", $l, [
                    d("small", null, H(u.week), 1)
                  ], 512), [
                    [zn, g.value]
                  ]),
                  (v(!0), x(Ce, null, Be(u.days, (y) => (v(), x("td", {
                    key: y.key,
                    class: Fe(["text-center datecell", { "calendar-outside": y.secondary }]),
                    "data-date": y.key,
                    onDragover: m[9] || (m[9] = Ae(() => {
                    }, ["prevent"])),
                    onDrop: (M) => $e(M, y.key)
                  }, [
                    d("div", null, [
                      d("p", null, [
                        d("strong", null, H(y.label), 1)
                      ]),
                      (v(!0), x(Ce, null, Be(pe(y.date, N), (M) => (v(), x("div", {
                        key: M.id || M.reference,
                        class: "card-month",
                        onClick: (V) => ge(M),
                        onDragstart: (V) => Te(V, M, y.key)
                      }, [
                        ze(hn, {
                          opplan: M,
                          mode: n.value,
                          calendarmode: b.value,
                          editable: e.editable,
                          dt: y,
                          "change-card": ne
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 40, Fl))), 128))
                    ])
                  ], 42, Ll))), 128))
                ], 8, Pl))), 128))
              ]))), 128))
            ])
          ], 4)
        ])) : e.calendarMode === "week" ? (v(), x("div", Nl, [
          d("div", null, [
            d("table", jl, [
              d("thead", null, [
                d("tr", null, [
                  D.value && A.value !== "desc" ? (v(), x("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: m[10] || (m[10] = (N) => Re("desc"))
                  }, [
                    ae(H(f.value[D.value]) + " ", 1),
                    m[20] || (m[20] = d("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : te("", !0),
                  D.value && A.value === "desc" ? (v(), x("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: m[11] || (m[11] = (N) => Re("asc"))
                  }, [
                    ae(H(f.value[D.value]) + " ", 1),
                    m[21] || (m[21] = d("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : te("", !0),
                  (v(!0), x(Ce, null, Be(oe.value, (N) => (v(), x("th", {
                    key: N.key,
                    class: "text-center weekview-header-label"
                  }, H(N.label), 1))), 128)),
                  d("th", {
                    class: "gutter-column",
                    style: ut({ width: l.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          d("div", {
            id: "scrollweekview",
            class: "scrollable",
            style: ut({ height: re(60) + "px" })
          }, [
            d("table", Ml, [
              d("tbody", null, [
                (v(!0), x(Ce, null, Be(J.value, (N) => (v(), x("tr", {
                  key: N,
                  "data-row": N
                }, [
                  D.value ? (v(), x("td", Ul, H(N), 1)) : te("", !0),
                  (v(!0), x(Ce, null, Be(oe.value, (u) => (v(), x("td", {
                    key: u.key,
                    class: "datecell",
                    "data-date": u.key,
                    onDragover: m[12] || (m[12] = Ae(() => {
                    }, ["prevent"])),
                    onDrop: (T) => $e(T, u.key)
                  }, [
                    (v(!0), x(Ce, null, Be(pe(u.date, N), (T) => (v(), x("div", {
                      key: T.id || T.reference,
                      class: "card-month",
                      onClick: (y) => ge(T),
                      onDragstart: (y) => Te(y, T, u.key)
                    }, [
                      ze(hn, {
                        opplan: T,
                        mode: n.value,
                        calendarmode: b.value,
                        editable: e.editable,
                        dt: u,
                        "change-card": ne
                      }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                    ], 40, Il))), 128))
                  ], 40, ql))), 128))
                ], 8, Bl))), 128))
              ])
            ])
          ], 4)
        ])) : (v(), x("div", Hl, [
          d("div", {
            id: "scrolldayview",
            class: "scrollable",
            style: ut({ height: re(25) + "px" })
          }, [
            d("table", zl, [
              d("tbody", null, [
                (v(!0), x(Ce, null, Be(J.value, (N) => (v(), x("tr", {
                  key: N,
                  "data-row": N
                }, [
                  D.value ? (v(), x("td", Vl, H(N), 1)) : te("", !0),
                  d("td", {
                    class: "datecell",
                    "data-date": C(fn)(ie.value)
                  }, [
                    d("div", null, [
                      (v(!0), x(Ce, null, Be(pe(ie.value, N), (u) => (v(), x("div", {
                        key: u.id || u.reference,
                        class: "card-month",
                        onClick: (T) => ge(u)
                      }, [
                        ze(hn, {
                          opplan: u,
                          mode: n.value,
                          calendarmode: b.value,
                          editable: e.editable,
                          dt: { date: ie.value },
                          "change-card": ne
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 8, Yl))), 128))
                    ])
                  ], 8, Gl)
                ], 8, Wl))), 128))
              ])
            ])
          ], 4)
        ]))
      ]))
    ]));
  }
}, Jl = {
  key: 0,
  id: "filterform"
}, Xl = { class: "input-group d-inline-flex w-auto" }, Kl = ["placeholder"], Zl = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, ed = { class: "row" }, td = {
  id: "save_undo",
  class: "col-auto"
}, nd = { class: "d-inline-block" }, rd = {
  class: "btn btn-primary",
  disabled: "",
  id: "save"
}, od = { class: "d-inline-block" }, ad = {
  class: "btn btn-primary",
  disabled: "",
  id: "undo"
}, id = ["value"], sd = ["name"], ld = { class: "dropdown d-inline" }, dd = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, ud = {
  class: "dropdown-menu",
  id: "actionsul"
}, cd = ["name"], pd = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, fd = {
  class: "btn-group me-1",
  role: "group"
}, md = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "gridmode",
  name: "mode"
}, hd = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "kanbanmode",
  name: "mode"
}, gd = {
  class: "btn-group dropdown",
  "data-bs-placement": "top"
}, wd = { class: "dropdown-menu" }, yd = {
  class: "dropdown-item",
  id: "calendarmonth"
}, bd = { href: "#" }, vd = {
  class: "dropdown-item",
  id: "calendarweek"
}, kd = { href: "#" }, _d = {
  class: "dropdown-item",
  id: "calendarday"
}, xd = { href: "#" }, Sd = { class: "d-inline-block" }, Ed = { class: "d-inline-block" }, Od = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomin",
  "data-bs-placement": "top"
}, Rd = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomout",
  "data-bs-placement": "top"
}, Dd = { class: "row text-center" }, Cd = {
  id: "content-main",
  class: "col-md-12",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, Td = { style: { "min-height": "120px" } }, Pd = {
  key: 0,
  class: "text-center py-4"
}, Ad = {
  key: 1,
  class: "alert alert-warning py-2 mt-2"
}, $d = {
  __name: "OperationPlanView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = mo(), r = wr(), o = me(0), a = xe(() => t.meta.report || {}), i = xe(() => t.meta.permissions || {}), s = xe(() => t.meta.actions || []), l = xe(() => !!(a.value.editable && i.value.haschangeperm)), g = xe(() => n.path), f = Co({
      meta: t.meta,
      origin: { path: t.origin, prefix: "", search: t.search },
      store: r,
      t: K
    }), _ = f.contentHeight, E = f.mode, D = f.widgetStatus, A = xe(() => String(E.value).startsWith("calendar")), b = xe(() => E.value === "calendarweek" ? "week" : E.value === "calendarday" ? "day" : "month");
    bn(
      () => Object.keys(kt.dirty).length,
      (re) => {
        const j = document.getElementById("save"), R = document.getElementById("undo");
        j && (re > 0 ? (j.classList.remove("btn-primary"), j.classList.add("btn-danger"), j.disabled = !1, R && (R.classList.remove("btn-primary"), R.classList.add("btn-danger"), R.disabled = !1)) : (j.classList.add("btn-primary"), j.classList.remove("btn-danger"), j.disabled = !0, R && (R.classList.add("btn-primary"), R.classList.remove("btn-danger"), R.disabled = !0)));
      }
    );
    function B() {
      o.value += 1;
    }
    function k(re) {
      window.grid.showFieldList(re.target);
    }
    function $(re) {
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
    function X() {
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
      const re = t.meta.model, j = re ? `${r.prefix}/data/${re.app_label}/${re.model_name}/` : "", R = document.getElementById("app");
      R ? R.dispatchEvent(new CustomEvent("triggerDelete", { detail: { url: j } })) : window.grid.showDelete(j);
    }
    return En(async () => {
      await ao(), await f.init(), window.addEventListener("spa-board-reload", B);
    }), On(() => {
      window.removeEventListener("spa-board-reload", B), f.destroy();
    }), (re, j) => {
      const R = io("tooltip");
      return v(), x("div", null, [
        ze(C(go), { meta: e.meta }, {
          filter: Qt(() => [
            j[3] || (j[3] = ae(" ", -1)),
            a.value.filterable ? (v(), x("span", Jl, [
              j[1] || (j[1] = d("span", { id: "curfilter" }, null, -1)),
              j[2] || (j[2] = ae("   ", -1)),
              d("div", Xl, [
                d("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: C(K)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: k,
                  onKeydown: $
                }, null, 40, Kl),
                Pe((v(), x("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: U
                }, [...j[0] || (j[0] = [
                  d("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [R, C(K)("Filter editor")]
                ])
              ]),
              Pe((v(), x("div", Zl, [
                d("div", null, [
                  d("i", {
                    id: "resetfilter",
                    onClick: W,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [R, C(_e)(C(K)("clear filters"))]
              ])
            ])) : te("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        d("div", ed, [
          d("div", td, [
            !e.meta.is_popup && a.value.editable && i.value.haschangeperm ? (v(), x(Ce, { key: 0 }, [
              Pe((v(), x("span", nd, [
                d("button", rd, [
                  j[4] || (j[4] = d("i", { class: "fa fa-spinner fa-spin d-none" }, null, -1)),
                  ae(" " + H(C(_e)(C(K)("Save"))), 1)
                ])
              ])), [
                [R, C(_e)(C(K)("save changes"))]
              ]),
              Pe((v(), x("span", od, [
                d("button", ad, H(C(_e)(C(K)("Undo"))), 1)
              ])), [
                [R, C(_e)(C(K)("undo changes"))]
              ]),
              s.value.length ? (v(), x(Ce, { key: 0 }, [
                s.value.length === 1 ? (v(), x(Ce, { key: 0 }, [
                  d("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: s.value[0].name
                  }, null, 8, id),
                  d("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: s.value[0].name
                  }, H(C(_e)(s.value[0].label)), 9, sd)
                ], 64)) : (v(), x(Ce, { key: 1 }, [
                  j[5] || (j[5] = d("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  d("div", ld, [
                    d("button", dd, [
                      d("span", null, H(C(_e)(C(K)("select action"))), 1)
                    ]),
                    d("ul", ud, [
                      (v(!0), x(Ce, null, Be(s.value, (z) => (v(), x("li", {
                        key: z.name
                      }, [
                        d("a", {
                          class: "dropdown-item",
                          name: z.name
                        }, H(C(_e)(z.label)), 9, cd)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : te("", !0)
            ], 64)) : te("", !0)
          ]),
          d("div", pd, [
            d("div", fd, [
              Pe((v(), x("button", md, [...j[6] || (j[6] = [
                d("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [R, C(_e)(C(K)("display table"))]
              ]),
              Pe((v(), x("button", hd, [...j[7] || (j[7] = [
                d("span", {
                  class: "fa fa-columns fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [R, C(_e)(C(K)("display kanban cards"))]
              ]),
              Pe((v(), x("div", gd, [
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
                d("ul", wd, [
                  d("li", yd, [
                    d("a", bd, H(C(_e)(C(K)("month"))), 1)
                  ]),
                  d("li", vd, [
                    d("a", kd, H(C(_e)(C(K)("week"))), 1)
                  ]),
                  d("li", _d, [
                    d("a", xd, H(C(_e)(C(K)("day"))), 1)
                  ])
                ])
              ])), [
                [R, C(_e)(C(K)("display calendar"))]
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
              [R, C(K)("Create new object")]
            ]) : te("", !0),
            Pe((v(), x("span", Sd, [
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
              [R, C(_e)(C(K)("Copy selected objects"))]
            ]),
            Pe((v(), x("span", Ed, [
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
              [R, C(_e)(C(K)("Delete selected objects"))]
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
              [R, C(_e)(C(K)("set time horizon"))]
            ]) : te("", !0),
            Pe((v(), x("button", Od, [...j[13] || (j[13] = [
              d("span", { class: "fa fa-search-plus" }, null, -1)
            ])])), [
              [R, C(_e)(C(K)("Zoom in"))]
            ]),
            Pe((v(), x("button", Rd, [...j[14] || (j[14] = [
              d("span", { class: "fa fa-search-minus" }, null, -1)
            ])])), [
              [R, C(_e)(C(K)("Zoom out"))]
            ]),
            i.value.hasaddperm ? Pe((v(), x("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: X
            }, [...j[15] || (j[15] = [
              d("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [R, C(_e)(C(K)("Import CSV or Excel file"))]
            ]) : te("", !0),
            Pe((v(), x("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: ce,
              "data-bs-placement": "top"
            }, [...j[16] || (j[16] = [
              d("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [R, C(_e)(C(K)("export as CSV or Excel file"))]
            ]),
            Pe((v(), x("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: oe,
              "data-bs-placement": "top"
            }, [...j[17] || (j[17] = [
              d("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [R, C(_e)(C(K)("customize"))]
            ])
          ])
        ]),
        d("div", null, [
          d("div", Dd, [
            d("div", Cd, [
              d("div", {
                id: "tablemode",
                class: Fe({ "d-none": C(E) !== "table" })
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
                class: Fe(["col-md-12", { "d-none": !A.value }])
              }, [
                A.value ? (v(), tt(Ql, {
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
                class: Fe(["row", { "d-none": C(E) !== "kanban" }])
              }, null, 2)
            ])
          ]),
          j[19] || (j[19] = so('<div class="row" style="text-align:center;"><div class="col"><span id="resize-handle" class="fa fa-bars handle" style="display:inline-block;touch-action:none;cursor:ns-resize;"></span></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
        ]),
        d("div", Td, [
          C(D) === "loading" ? (v(), x("div", Pd, [...j[20] || (j[20] = [
            d("div", {
              class: "spinner-border",
              role: "status",
              "aria-hidden": "true"
            }, null, -1)
          ])])) : C(D) === "error" ? (v(), x("div", Ad, [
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
}, Ld = {
  key: 0,
  class: "text-center mt-5"
}, Fd = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Nd = {
  __name: "OperationPlanReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: o, reload: a, origin: i, search: s } = Rn(["operationplan"]);
    return (l, g) => (v(), x("div", null, [
      C(n) ? (v(), x("div", Ld, [...g[1] || (g[1] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : C(o) ? (v(), tt(C(Dn), { key: 1 })) : C(r) ? (v(), x("div", Fd, [
        ae(H(C(K)("Failed to load this report.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: g[0] || (g[0] = Ae((...f) => C(a) && C(a)(...f), ["prevent"]))
        }, H(C(K)("Retry")), 1)
      ])) : C(t) ? (v(), tt($d, {
        key: 3,
        meta: C(t),
        origin: C(i),
        search: C(s)
      }, null, 8, ["meta", "origin", "search"])) : te("", !0)
    ]));
  }
};
function jd({ t: e = (o) => o, onViewChange: t = null, d3: n = null, graph: r = null } = {}) {
  let o = [], a = /* @__PURE__ */ new Date(), i = /* @__PURE__ */ new Date(), s = /* @__PURE__ */ new Date(), l = /* @__PURE__ */ new Date(), g = 0, f = 0, _ = null, E = null, D = null, A = null, b = null, B = null, k = null, $ = null, U = null;
  function W(R) {
    var be, de, Re;
    const z = R === "focus" ? $ : U;
    if (z) {
      if (z.nodeType === 1) {
        if ((be = z.matches) != null && be.call(z, "#focusgraph,#contextgraph,[data-d3-focus],[data-d3-context]")) return z;
        const ue = R === "focus" ? "#focusgraph,[data-d3-focus]" : "#contextgraph,[data-d3-context]", he = (de = z.querySelector) == null ? void 0 : de.call(z, ue);
        return he || z;
      }
      if (typeof z == "object" && ((Re = z.el) == null ? void 0 : Re.nodeType) === 1) return z.el;
    }
    return typeof document < "u" ? document.getElementById(R === "focus" ? "focusgraph" : "contextgraph") : null;
  }
  const ie = () => W("context"), ce = () => W("focus"), oe = (R) => R ? R.clientWidth : 0, Q = (R) => R ? R.clientHeight : 0, X = (R) => {
    R && (R.innerHTML = "");
  };
  function J() {
    for (const R of o)
      R[0] = new Date(R[0]), R[1] = new Date(R[1]), _ || (_ = R[0]), E = R[1], R[3] < g && (g = R[3]), R[3] > f && (f = R[3]), R[5] < g && (g = R[5]), R[5] > f && (f = R[5]);
  }
  function pe() {
    t && t(s, l);
  }
  function se() {
    const R = n;
    if (!R || !R.scale || typeof R.scale.linear != "function") return;
    const z = ie(), be = oe(z), de = Q(z);
    X(z);
    const Re = R.select(z).append("svg").attr("width", be).attr("height", de), ue = R.scale.linear().rangeRound([50, be]).domain([_, E]), he = R.scale.linear().rangeRound([0, de]).domain([f, g]), ne = [];
    let ge = null, Te = 0;
    for (const Z of o) {
      ge === null && (ne.push([ue(s), he(0)]), ge = he(Z[5]), ne.push([ue(s), ge]));
      const Ee = ue(Z[1]);
      ne.push([Ee, ge !== null ? ge : he(g)]), ge = he(Z[3]), ne.push([Ee, ge]), Te = Ee;
    }
    ne.push([Te, he(0)]), ne.push([ue(a), he(0)]);
    const $e = R.svg.line().x((Z) => Z[0]).y((Z) => Z[1]);
    Re.append("svg:path").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("stroke-width", 0).attr("d", $e(ne)), D = R.svg.brush().x(ue).extent([s, l]).on("brush", function() {
      if (D.empty())
        s = new Date(a.getTime()), l = new Date(i.getTime());
      else {
        const Z = D.extent();
        s = new Date(Z[0]), l = new Date(Z[1]);
      }
      pe(), re();
    });
    const Me = Re.append("g").call(D);
    Me.selectAll(".extent").attr("x", ue(s)).attr("width", ue(l) - ue(s)).attr("y", de / 4).attr("fill", "gray").attr("opacity", 0.4).attr("height", de / 2), Me.selectAll(".resize").append("rect").attr("width", 4).attr("fill", "gray").attr("transform", "translate(-2," + de / 4 + ")").attr("rx", 2).attr("ry", 2).attr("height", de / 2);
  }
  function re(R = null) {
    const z = n;
    if (!z || !z.scale || typeof z.scale.linear != "function") return;
    const be = ce(), de = oe(be), Re = Q(be), ue = r;
    let he = R;
    if (!he && typeof window < "u" && window.jQuery)
      try {
        he = window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || [];
      } catch {
        he = [];
      }
    he = he || [], X(be);
    const ne = z.select(be).append("svg").attr("width", de).attr("height", Re).append("g").attr("transform", "translate(50,10)");
    ne.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", de - 50).attr("height", Re);
    const ge = z.scale.linear().rangeRound([0, de - 50]).domain([s, l]), Te = z.scale.linear().rangeRound([0, Re - 30]).domain([f, g]), $e = [];
    let Me = null, Z = 0;
    for (const y of o) {
      const M = ge(y[1]);
      Me === null && ($e.push([ge(s), Te(0)]), Me = Te(y[5]), $e.push([ge(s), Me])), $e.push([M, Me !== null ? Me : Te(g)]), Me = Te(y[3]), $e.push([M, Me]), Z = M;
    }
    $e.push([Z, Te(0)]), $e.push([ge(s), Te(0)]);
    const Ee = z.svg.line().x((y) => y[0]).y((y) => y[1]);
    ne.append("svg:path").attr("stroke", "#E68BBA00").attr("stroke-width", 0).attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("clip-path", "url(#clip)").attr("d", Ee($e)), ne.selectAll("g").data(o).enter().append("rect").filter((y) => y[1] >= s && y[0] <= l).attr("x", (y) => ge(y[0])).attr("width", (y) => ge(y[1]) - ge(y[0])).attr("y", 0).attr("fill", "black").attr("height", Re - 20).attr("opacity", (y) => he.includes("" + y[4]) ? 0.2 : 0).attr("clip-path", "url(#clip)").on("mouseenter", function(y) {
      if (typeof window < "u" && window.jQuery)
        try {
          window.jQuery("#grid").jqGrid("resetSelection"), y[4] && window.jQuery("#grid").jqGrid("setSelection", y[4], !1);
        } catch {
        }
      const M = typeof window < "u" && window.gettext || ((fe) => fe), V = typeof window < "u" ? window.datetimeformat : void 0, F = typeof window < "u" ? window.moment : null, L = (fe) => F ? F(fe).format(V) : String(fe), ee = typeof window < "u" && window.interpolate || ((fe, ve) => ve.reduce((le, We) => le.replace("%s", We), fe));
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
    const m = [], N = Math.max((l - s) / 10, 864e5);
    let u = new Date(s.getTime() + 864e5);
    for (; u < l; )
      u = new Date(u.getFullYear(), u.getMonth(), u.getDate()), m.push(u), u = new Date(u.getTime() + N);
    const T = z.svg.axis().scale(ge).orient("bottom").tickValues(m).tickFormat((y) => {
      const M = typeof window < "u" ? window.moment : null;
      return M ? M(new Date(y)).format(typeof window < "u" ? window.dateformat : void 0) : new Date(y).toLocaleDateString();
    });
    ne.append("g").attr("class", "x axis").attr("transform", "translate(0," + (Re - 30) + ")").call(T), A = z.behavior.zoom().x(ge).on("zoom", function() {
      const y = B.getTime() - b.getTime(), M = y / z.event.scale - y, V = 0;
      s = new Date(b.getTime() - M / 2 + V), l = new Date(B.getTime() + M / 2 + V), s < a && (s = new Date(a.getTime())), l > i && (l = new Date(i.getTime())), D.extent([s, l]), pe(), se(), re();
    }).on("zoomstart", function() {
      b = new Date(s.getTime()), B = new Date(l.getTime());
    }), ne.call(A);
  }
  function j() {
    se(), re();
  }
  return {
    // Vue-idiomatic mount: D3Chart passes the container element (or an object
    // { focus, context }). Classic pages keep calling init() with globals.
    mount(R, z = null, be = null) {
      var Re, ue;
      const de = be || z;
      if (R && (R.nodeType === 1 ? ($ = ((Re = R.querySelector) == null ? void 0 : Re.call(R, "[data-d3-focus],#focusgraph")) || R, U = ((ue = R.querySelector) == null ? void 0 : ue.call(R, "[data-d3-context],#contextgraph")) || R, $ === U && R.childElementCount > 1 && ($ = R.children[0], U = R.children[1] || R)) : typeof R == "object" && (R.focus && ($ = R.focus), R.context && (U = R.context), R.focusEl && ($ = R.focusEl), R.contextEl && (U = R.contextEl))), de && typeof de == "object" && (de.focus && ($ = de.focus), de.context && (U = de.context), de.events)) {
        this.setEvents(de.events);
        return;
      }
      if (z && z.events) {
        this.setEvents(z.events);
        return;
      }
      j();
    },
    update(R) {
      R && R.events ? this.setEvents(R.events) : j();
    },
    init(R, z, be) {
      o = R || [], a = z, i = be, s = new Date(a.getTime()), l = new Date((a.getTime() + i.getTime()) / 2), g = 0, f = 0, _ = null, E = null, J(), j(), pe(), k = () => j();
      try {
        typeof window < "u" && window.jQuery ? window.jQuery(window).resize(k) : typeof window < "u" && window.addEventListener("resize", k);
      } catch {
      }
    },
    drawFocus: re,
    /** Replace the timeline after the data changed, keeping the view range. */
    setEvents(R) {
      o = R || [], g = 0, f = 0, _ = null, E = null, J(), j();
    },
    destroy(R = null) {
      if (k) {
        try {
          typeof window < "u" && window.jQuery ? window.jQuery(window).off("resize", k) : window.removeEventListener("resize", k);
        } catch {
        }
        k = null;
      }
      try {
        Mt(R || $), Mt(R || U), R || (Mt(typeof document < "u" ? document.getElementById("focusgraph") : null), Mt(typeof document < "u" ? document.getElementById("contextgraph") : null));
      } catch {
      }
      $ = null, U = null;
    }
  };
}
const Md = { class: "row" }, Bd = { class: "row" }, Ud = { key: 0 }, qd = {
  class: "row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly",
  style: { "max-width": "1400px" }
}, Id = { class: "col-auto d-flex align-items-center" }, Hd = { class: "d-inline-block me-3" }, zd = ["disabled"], Wd = { class: "d-inline-block me-2" }, Vd = { class: "mt-1 help-block" }, Gd = { class: "d-inline-block me-2" }, Yd = { class: "mt-1 help-block" }, Qd = { class: "d-inline-block me-2" }, Jd = { class: "mt-1 help-block" }, Xd = { class: "col-auto d-flex align-items-center" }, Kd = ["id", "onUpdate:modelValue"], Zd = { class: "mt-1 help-block" }, eu = { class: "col-auto d-flex align-items-center" }, tu = { class: "d-inline-block ms-2 me-2" }, nu = { class: "mt-1 help-block" }, ru = { class: "d-inline-block" }, ou = { class: "mt-1 help-block" }, au = {
  __name: "CalendarDetailView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = wr(), r = me(null), o = me(null), a = me(null), i = xe(() => !!(t.meta.permissions && t.meta.permissions.hasaddperm)), s = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], l = me(s.map(() => !0)), g = me(""), f = me(""), _ = me(""), E = me("00:00:00"), D = me("23:59:59");
    function A(Q, X) {
      if (!Q) return X;
      const J = new Date(typeof Q == "string" ? Q.replace(" ", "T") : Q);
      return isNaN(J.getTime()) ? X : J;
    }
    function b(Q) {
      const X = (J) => ("0" + J).slice(-2);
      return `${Q.getFullYear()}-${X(Q.getMonth() + 1)}-${X(Q.getDate())}T00:00`;
    }
    function B(Q, X) {
      g.value = b(Q), f.value = b(X);
    }
    function k() {
      return {
        events: (t.meta.extra || {}).events || [],
        horizonStart: A(t.meta.report_startdate, /* @__PURE__ */ new Date()),
        horizonEnd: A(t.meta.report_enddate, /* @__PURE__ */ new Date())
      };
    }
    const { renderer: $, mount: U } = wo({
      el: r,
      autoResize: !1,
      enabled: !1,
      factory: ({ d3: Q, graph: X }) => jd({
        t: K,
        onViewChange: B,
        d3: Q,
        graph: X
      }),
      mountArgs: () => ({ focus: o.value, context: a.value }),
      prepare: (Q) => {
        const X = k();
        Q.init(X.events, X.horizonStart, X.horizonEnd);
      }
    });
    function W() {
      U();
    }
    function ie() {
      var Q;
      (Q = $.value) == null || Q.drawFocus();
    }
    async function ce() {
      try {
        const Q = n.prefix || "", X = Q && t.origin.startsWith(Q) ? t.origin.slice(Q.length) : t.origin, J = await Vn(`${X}?format=events`, {}, n);
        $.value && J && J.events && $.value.setEvents(J.events);
      } catch (Q) {
        console.error("Failed to refresh calendar events", Q);
      }
      window.jQuery && window.jQuery("#grid").trigger("reloadGrid");
    }
    async function oe() {
      if (!$.value) return;
      const Q = t.meta.extra || {}, X = [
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
          endtime: D.value
        }
      ];
      try {
        await Vn(
          "/api/input/calendarbucket/",
          { method: "POST", body: JSON.stringify(X), headers: { "Content-Type": "application/json" } },
          n
        ), await ce();
      } catch (J) {
        console.error("Failed to add calendar bucket", J);
      }
    }
    return (Q, X) => (v(), tt(C(yr), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "save-callback": ce,
      onGridReady: W,
      onRowSelected: ie
    }, {
      "before-table": Qt(() => [
        d("div", {
          ref_key: "chartHostEl",
          ref: r
        }, [
          d("div", Md, [
            d("div", {
              ref_key: "focusGraphEl",
              ref: o,
              "data-d3-focus": "",
              id: "focusgraph",
              style: { clear: "both", height: "210px", padding: "10px" }
            }, null, 512)
          ]),
          d("div", Bd, [
            d("div", {
              ref_key: "contextGraphEl",
              ref: a,
              "data-d3-context": "",
              id: "contextgraph",
              style: { clear: "both", height: "50px", padding: "10px" }
            }, null, 512)
          ])
        ], 512),
        i.value ? (v(), x("form", Ud, [
          d("div", qd, [
            d("div", Id, [
              d("div", Hd, [
                d("button", {
                  type: "button",
                  class: "btn btn-primary d-block",
                  id: "add_button",
                  disabled: !_.value,
                  onClick: oe
                }, H(C(_e)(C(K)("Add"))), 9, zd)
              ]),
              d("div", Wd, [
                Pe(d("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_start_date",
                  "onUpdate:modelValue": X[0] || (X[0] = (J) => g.value = J)
                }, null, 512), [
                  [Et, g.value]
                ]),
                d("div", Vd, H(C(_e)(C(K)("start date"))), 1)
              ]),
              d("div", Gd, [
                Pe(d("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_end_date",
                  "onUpdate:modelValue": X[1] || (X[1] = (J) => f.value = J)
                }, null, 512), [
                  [Et, f.value]
                ]),
                d("div", Yd, H(C(_e)(C(K)("end date"))), 1)
              ]),
              d("div", Qd, [
                Pe(d("input", {
                  type: "number",
                  style: { width: "6em" },
                  class: "form-control d-inline",
                  id: "add_value",
                  "onUpdate:modelValue": X[2] || (X[2] = (J) => _.value = J)
                }, null, 512), [
                  [Et, _.value]
                ]),
                d("div", Jd, H(C(_e)(C(K)("value"))), 1)
              ])
            ]),
            d("div", Xd, [
              (v(), x(Ce, null, Be(s, (J, pe) => d("div", {
                key: J,
                class: "d-inline-block",
                style: { "text-align": "center" }
              }, [
                Pe(d("input", {
                  class: "form-check-input",
                  type: "checkbox",
                  id: "add_" + J,
                  "onUpdate:modelValue": (se) => l.value[pe] = se
                }, null, 8, Kd), [
                  [lo, l.value[pe]]
                ]),
                d("div", Zd, " " + H(C(_e)(C(K)(J))) + " ", 1)
              ])), 64))
            ]),
            d("div", eu, [
              d("div", tu, [
                Pe(d("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_start_time",
                  "onUpdate:modelValue": X[3] || (X[3] = (J) => E.value = J)
                }, null, 512), [
                  [Et, E.value]
                ]),
                d("div", nu, H(C(_e)(C(K)("start time"))), 1)
              ]),
              d("div", ru, [
                Pe(d("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_end_time",
                  "onUpdate:modelValue": X[4] || (X[4] = (J) => D.value = J)
                }, null, 512), [
                  [Et, D.value]
                ]),
                d("div", ou, H(C(_e)(C(K)("end time"))), 1)
              ])
            ])
          ])
        ])) : te("", !0)
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, iu = {
  key: 0,
  class: "text-center mt-5"
}, su = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, lu = {
  __name: "CalendarDetailReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: o, reload: a, origin: i, search: s } = Rn(["calendardetail"]);
    return (l, g) => (v(), x("div", null, [
      C(n) ? (v(), x("div", iu, [...g[1] || (g[1] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : C(o) ? (v(), tt(C(Dn), { key: 1 })) : C(r) ? (v(), x("div", su, [
        ae(H(C(K)("Failed to load this report.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: g[0] || (g[0] = Ae((...f) => C(a) && C(a)(...f), ["prevent"]))
        }, H(C(K)("Retry")), 1)
      ])) : C(t) ? (v(), tt(au, {
        key: 3,
        meta: C(t),
        origin: C(i),
        search: C(s)
      }, null, 8, ["meta", "origin", "search"])) : te("", !0)
    ]));
  }
}, du = { style: { "text-align": "center" } }, gn = 150, uu = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    // Owned by the app route that declares this screen (the routes are the
    // registry): a factory turning options into the D3 path renderer.
    treeFactory: { type: Function, default: null }
  },
  setup(e) {
    const t = me(null);
    function n() {
      return typeof window > "u" ? 345 : Math.max(gn, Math.min(345, window.innerHeight - 340));
    }
    function r() {
      return typeof window > "u" ? 1 / 0 : Math.max(gn, window.innerHeight - 150);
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
      const D = s + (E.clientY - i);
      o.value = Math.max(gn, Math.min(r(), D));
    }
    function f() {
      a = !1;
    }
    function _() {
      o.value > r() && (o.value = r());
    }
    return En(() => {
      window.addEventListener("pointermove", g), window.addEventListener("pointerup", f), window.addEventListener("resize", _);
    }), On(() => {
      window.removeEventListener("pointermove", g), window.removeEventListener("pointerup", f), window.removeEventListener("resize", _);
    }), (E, D) => (v(), tt(C(yr), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "tree-factory": e.treeFactory
    }, {
      "before-table": Qt(() => [
        d("div", {
          ref_key: "graphHost",
          ref: t,
          "data-d3-path": "",
          id: "svggraph",
          style: ut({ clear: "both", height: o.value + "px", overflow: "hidden" })
        }, null, 4),
        d("div", du, [
          d("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: l
          }, null, 32)
        ]),
        D[0] || (D[0] = d("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search", "tree-factory"]));
  }
}, cu = {
  key: 0,
  class: "text-center mt-5"
}, pu = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, fu = {
  __name: "PathReportView",
  props: {
    // Owned by the app route that declares this screen (the routes are the
    // registry): a factory turning options into the D3 path renderer.
    treeFactory: { type: Function, default: null }
  },
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: o, reload: a, origin: i, search: s } = Rn(["path"]);
    return (l, g) => (v(), x("div", null, [
      C(n) ? (v(), x("div", cu, [...g[1] || (g[1] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : C(o) ? (v(), tt(C(Dn), { key: 1 })) : C(r) ? (v(), x("div", pu, [
        ae(H(C(K)("Failed to load this report.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: g[0] || (g[0] = Ae((...f) => C(a) && C(a)(...f), ["prevent"]))
        }, H(C(K)("Retry")), 1)
      ])) : C(t) ? (v(), tt(uu, {
        key: 3,
        meta: C(t),
        origin: C(i),
        search: C(s),
        "tree-factory": e.treeFactory
      }, null, 8, ["meta", "origin", "search", "tree-factory"])) : te("", !0)
    ]));
  }
}, mu = {
  __name: "InputGridReportView",
  props: {
    // Forwarded to the generic grid screen; owned by the input routes.
    formatterFactory: { type: Function, default: null },
    treeFactory: { type: Function, default: null }
  },
  setup(e) {
    return (t, n) => (v(), tt(C(yo), {
      "formatter-factory": e.formatterFactory,
      "tree-factory": e.treeFactory
    }, uo({ _: 2 }, [
      Be(t.$slots, (r, o) => ({
        name: o,
        fn: Qt((a) => [
          co(t.$slots, o, po(fo(a)))
        ])
      }))
    ]), 1032, ["formatter-factory", "tree-factory"]));
  }
}, hu = (e, t) => (n, r, o, a, i) => ({
  path: n,
  name: r,
  component: e,
  props: { formatterFactory: a, treeFactory: i },
  meta: { app: t, reportKey: o }
}), gu = (e, t) => (n, r, o, a) => ({
  path: n,
  name: r,
  component: e,
  props: { treeFactory: a },
  meta: { app: t, reportKey: o }
});
function wu(e, t, n) {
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
function yu(e, t, n) {
  const r = parseFloat(n.plannedquantity);
  return (isNaN(r) || parseFloat(n.quantity) - r > 0) && n.status !== "closed" && n.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(e) + "</div>" : window.grid.formatNumber(e);
}
function bu(e, t, n) {
  const r = parseFloat(n.delay);
  return isNaN(r) || n.status === "closed" || n.status === "canceled" ? "" : r <= 0 ? 'style="background-color: #008000"' : r > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - r / 7) * 255) + ',0)"';
}
function vu() {
  return { globals: { delayfmt: wu, plannedquantitycellattr: yu } };
}
function wn() {
  return { globals: { enddatecellattr: bu } };
}
function ku(e) {
  const t = e || (typeof document < "u" ? document : null);
  if (!(!t || typeof t.querySelectorAll != "function"))
    try {
      t.querySelectorAll("svg").forEach((n) => n.remove());
    } catch {
    }
}
function nt({
  prefix: e = "",
  t = (r) => r,
  d3: n = null
} = {}) {
  let r = [], o = [], a = {}, i = {}, s = {}, l = {}, g = 0, f = 0, _ = 150, E = null, D = null, A = null, b = null, B = null, k = null, $ = null, U = null, W = { translate: [0, 0], scale: 1 }, ie = null, ce = null, oe = null, Q = null, X = !1;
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
  const R = () => {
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
  function Re(p) {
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
    for (const Ye of h) {
      const Se = he(w.jqGrid("getRowData", Ye));
      if (Se && p.indexOf(Se) >= 0) {
        const Qe = w.find("#" + O.escapeSelector(String(Ye)));
        Qe.addClass("table-success"), I || (I = Qe);
      }
    }
    if (!I) return;
    const G = I.closest(".ui-jqgrid-bdiv");
    if (!G.length) return;
    const Y = I[0].offsetTop, ke = G.scrollTop(), De = G.height(), qe = I.outerHeight();
    (Y < ke || Y + qe > ke + De) && G.stop().animate({ scrollTop: Y - De / 2 + qe / 2 }, 200);
  }
  function $e(p) {
    const O = ue();
    O && (O.textContent = p.tooltip ? p.tooltip.join(`
`) : p.name, O.style.display = "block"), Te(p.operationNames || [p.name]);
  }
  function Me() {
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
    if (!E || !$) return;
    const O = E.attr("viewBox");
    if (!O) return;
    const [w, h, I, G] = O.split(/[\s,]+/).map(Number), Y = W.scale || 1, [ke, De] = W.translate || [0, 0], qe = p.x * Y + ke, Ye = p.y * Y + De, Se = 60;
    if (qe > w + Se && qe < w + I - Se && Ye > h + Se && Ye < h + G - Se)
      return;
    const Qe = w + I / 2 - p.x * Y, Ke = h + G / 2 - p.y * Y;
    $.translate([Qe, Ke]), W = { translate: [Qe, Ke], scale: Y };
    const Nt = "translate(" + Qe + "," + Ke + ") scale(" + Y + ")";
    for (const jt of [D, U])
      jt && jt.transition().duration(300).attr("transform", Nt);
  }
  function S(p, O) {
    A && A.each(function(w) {
      if (!w || !(w.id === p.id || w.operationNames && w.operationNames.indexOf(O) >= 0)) return;
      const I = n.select(this);
      this.style.setProperty(
        "--node-translate",
        I.attr("transform") || "translate(0,0)"
      ), I.classed("path-node-highlight", !0);
    });
  }
  function m() {
    A && n.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
  }
  function N(p) {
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
      oe = null, Q === O && N(O);
    }, 1e3);
  }
  function T() {
    oe && (clearTimeout(oe), oe = null), Q = null, m();
  }
  function y() {
    const p = typeof window < "u" ? window.jQuery : null;
    !p || X || (p(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", u), p(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", T), X = !0);
  }
  function M() {
    const p = typeof window < "u" ? window.jQuery : null;
    !p || !X || (p(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), p(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), X = !1);
  }
  function V() {
    const p = R();
    if (!p) return null;
    const O = typeof getComputedStyle == "function" ? getComputedStyle(p) : null, w = O ? (parseFloat(O.paddingLeft) || 0) + (parseFloat(O.paddingRight) || 0) : 0, h = O ? (parseFloat(O.paddingTop) || 0) + (parseFloat(O.paddingBottom) || 0) : 0;
    return {
      el: p,
      width: Math.max(200, (p.clientWidth || 800) - w),
      height: Math.max(150, (p.clientHeight || 400) - h)
    };
  }
  function F(p) {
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
      const [Qe, Ke] = F(Se);
      Se.x - Qe < O && (O = Se.x - Qe), Se.x + Qe > w && (w = Se.x + Qe), Se.y - Ke < h && (h = Se.y - Ke), Se.y + Ke > I && (I = Se.y + Ke);
    }
    if (!isFinite(O) || !isFinite(h)) return;
    h -= 50;
    const G = 40;
    let Y = O - G, ke = h - G, De = w - O + 2 * G, qe = I - h + 2 * G;
    const Ye = p.width / p.height;
    if (De / qe < Ye) {
      const Se = qe * Ye;
      Y -= (Se - De) / 2, De = Se;
    } else {
      const Se = De / Ye;
      ke -= (Se - qe) / 2, qe = Se;
    }
    E.attr("width", p.width).attr("height", p.height).attr("viewBox", Y + " " + ke + " " + De + " " + qe), p.el.scrollTop = 0, p.el.scrollLeft = 0;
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
    const p = R();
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
        let De = -1;
        O ? ke === I && (De = Y) : Y === I && (De = ke), De >= 0 && !w[De] && (w[De] = !0, h.push(De));
      }
    }
    return w;
  }
  function We(p) {
    const O = {};
    for (const w of r) w.level === p && (O[w.id] = !0);
    return O;
  }
  function ot(p, O) {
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
  function Xr(p, O) {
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
  function Kr(p, O) {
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
  function Nn(p, O) {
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
  function jn(p, O) {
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
  function Mn(p, O) {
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
  function Bn() {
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
      h = ot(h, !0), h = Mn(h, p), h = jn(h, p), h = Nn(h, p);
      for (const G in h)
        p[G] || (se[G] = !1);
    }
    if (w !== null) {
      let h = {};
      const I = We(w), G = {};
      for (const Y in I) {
        p[Y] = !0;
        const ke = le(parseInt(Y), !0);
        for (const De in ke) G[De] = !0;
      }
      for (const Y in I) {
        const ke = le(parseInt(Y), !1);
        for (const De in ke) I[De] || (h[De] = !0);
      }
      h = ot(h, !1), h = Kr(h, G), h = Xr(h, G), h = Mn(h, p), h = jn(h, p), h = Nn(h, p);
      for (const Y in h)
        p[Y] || (se[Y] = !1);
    }
    A && A.style("display", (h) => se[h.id] ? null : "none"), b && b.style(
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
    )), Un();
  }
  function Zr(p, O) {
    const w = O === "upstream" ? J : pe;
    if (w[p]) delete w[p];
    else {
      for (const h in w) w[h] && delete w[h];
      w[p] = !0;
    }
    Bn();
  }
  function wt(p, O) {
    n.event.stopPropagation(), Zr(p.level, O);
  }
  function eo(p) {
    if (p.parent >= 0 && p.suboperindex >= 0) {
      const O = r[p.parent], w = O && O.halfW ? 2 * O.halfW : 105, h = O && O.numsuboperations > 0 ? O.numsuboperations : 1, I = 8, G = 4, Y = (w - 2 * I) / h;
      p._subopW = Y - 2 * G;
    }
    return "translate(" + p.x + " " + p.y + ")";
  }
  function to(p) {
    const O = 2 * p.alpha / 10;
    A.attr("transform", (w) => {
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
      return eo(w);
    }), no();
  }
  function no() {
    b && b.attr("d", function(p) {
      const O = p.source, w = p.target, h = (O.x + w.x) / 2;
      return `M${O.x},${O.y} C${h},${O.y} ${h},${w.y} ${w.x},${w.y}`;
    });
  }
  function Un() {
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
  function qn(p) {
    const O = n, w = R();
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
      const Ie = parseInt(P.realdepth) || 0;
      l[Ie] = !0, Ie < g && (g = Ie), Ie > f && (f = Ie);
      let lt = -1;
      P.parentoper != null && P.parentoper in a && (lt = a[P.parentoper]);
      let Ze = "operation";
      (P.alternate === "true" || P.alternate === !0) && (Ze = "operation_alternate"), ["alternate", "routing", "split"].includes(P.type) ? Ze = P.type : P.type === "purchase" ? Ze = "itemsupplier" : P.type === "distribution" && (Ze = P.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const tn = P.numsuboperations != null ? Math.abs(parseInt(P.numsuboperations)) : 0;
      let He = -1;
      if (Ze === "itemsupplier" && Array.isArray(P.buffers)) {
        const Oe = P.buffers.map((je) => je[0]).sort().join("|");
        Oe && Oe in G && (He = G[Oe]);
      }
      if (He < 0)
        I += 1, He = r.push({
          id: I,
          level: Ie,
          name: ye,
          operationNames: [ye],
          item: P.item || ye,
          tooltip: P.type === "purchase" ? [ye.replace(" from ", ` from:
`) + " (" + (P.priority || 1) + ")"] : [ye],
          weight: 1,
          type: Ze,
          parent: lt,
          suboperindex: P.suboperation != null ? parseInt(P.suboperation) : 0,
          numsuboperations: tn,
          halfW: 52,
          halfH: 13,
          y: 1e3 + I,
          charge: lt > -1 ? 0 : -200
        }) - 1;
      else if (Ze === "itemsupplier") {
        const Oe = ye.split(" from "), je = (Oe.length > 1 ? Oe[1] : ye) + " (" + (P.priority || 1) + ")", at = r[He];
        at.tooltip.indexOf(je) < 0 && at.tooltip.push(je), at.operationNames.indexOf(ye) < 0 && at.operationNames.push(ye);
      }
      if (a[ye] = r[He].id, Array.isArray(P.blockedby))
        for (const Oe of P.blockedby)
          Oe && Oe[0] in a && o.push({ source: r[a[Oe[0]]], target: r[He], type: "depends" });
      if (Array.isArray(P.blocking))
        for (const Oe of P.blocking)
          Oe && Oe[0] in a && o.push({ source: r[He], target: r[a[Oe[0]]], type: "depends" });
      if (Array.isArray(P.resources))
        for (const Oe of P.resources) {
          const je = Oe && Oe[0];
          je && (je in i || (I += 1, i[je] = r.push({
            id: I,
            level: Ie,
            name: je,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + I,
            charge: -200
          }) - 1), o.push({ source: r[He], target: r[i[je]], type: "load" }));
        }
      if (Array.isArray(P.buffers))
        for (const Oe of P.buffers) {
          const je = Oe && Oe[0];
          if (!je) continue;
          const at = Oe[1] > 0, Hn = Oe[2] === "infinite", dt = at ? Ie - 0.5 : Ie + 0.5;
          if (dt < g && (g = dt), dt > f && (f = dt), je in s) {
            const nn = r[s[je]];
            nn.level < dt && (nn.level = dt), Hn && (nn.infinite = !0), at ? o.push({ source: r[He], target: r[s[je]], type: "flow" }) : o.push({ source: r[s[je]], target: r[He], type: "flow" });
          } else
            I += 1, s[je] = r.push({
              id: I,
              level: dt,
              name: je,
              weight: 1,
              type: "buffer",
              infinite: Hn,
              parent: -1,
              suboperindex: 0,
              numsuboperations: 0,
              halfW: 30,
              halfH: 10,
              y: 1050,
              charge: -200
            }) - 1, at ? o.push({ source: r[He], target: r[s[je]], type: "flow" }) : o.push({ source: r[s[je]], target: r[He], type: "flow" });
        }
    }
    if (!r.length) return;
    let Y = !0, ke = 50;
    for (; Y && ke-- > 0; ) {
      Y = !1;
      for (const P of o) {
        if (P.type !== "flow" && P.type !== "depends") continue;
        const ye = P.source, Ie = P.target;
        if (P.type === "depends" && ye.parent >= 0 && ye.parent === Ie.parent) continue;
        let lt = ye.level;
        ye.parent >= 0 && r[ye.parent] && (lt = Math.max(lt, r[ye.parent].level));
        let Ze = Ie.level;
        if (Ie.parent >= 0 && r[Ie.parent] && (Ze = Math.max(Ze, r[Ie.parent].level)), lt > Ze) continue;
        const tn = ye.type === "buffer" || Ie.type === "buffer" ? 0.5 : 1, He = Ze + tn;
        let Oe = ye;
        ye.parent >= 0 && r[ye.parent] && (Oe = r[ye.parent]), Oe.level < He && (Oe.level = He, He > f && (f = He), Y = !0);
      }
    }
    const De = {};
    for (const P of r) De[P.level] = !0;
    const qe = Object.keys(De).map(parseFloat).sort((P, ye) => P - ye), Ye = {};
    for (let P = 0; P < qe.length; P++) Ye[qe[P]] = P * 0.5;
    for (const P of r) P.level = Ye[P.level];
    const Se = {};
    for (const P in l) {
      const ye = parseFloat(P);
      Ye[ye] !== void 0 && (Se[Ye[ye]] = !0);
    }
    l = Se, g = qe.length > 0 ? 0 : g, f = qe.length > 0 ? (qe.length - 1) * 0.5 : f, w.innerHTML = "", j();
    const Qe = V(), Ke = Qe ? Qe.width : w.clientWidth || 800, Nt = 2e3;
    _ = Ke / (f - g + 1), _ < 500 && (_ = 500);
    for (const P of r) P.x = _ * (0.5 + f - P.level);
    k = O.layout.force().charge((P) => P.charge || -200).linkDistance(70).size([Ke, Nt]).nodes(r).links(o).start(), E = O.select(w).append("svg").attr("width", Ke).attr("height", Nt).attr("preserveAspectRatio", "xMinYMin meet"), D = E.append("g");
    const jt = E.append("defs"), In = (P, ye) => {
      jt.append("marker").attr("id", P).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", ye);
    };
    In("path-arrow", "#475569"), In("path-arrow-load", "#94a3b8"), b = D.selectAll("path.graphlink").data(o).enter().append("path").attr("class", (P) => "graphlink " + P.type).attr("fill", "none").attr(
      "stroke",
      (P) => P.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (P) => P.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (P) => P.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (P) => P.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), A = D.selectAll("g.path-node").data(r).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(P) {
      O.event && O.event.defaultPrevented || (window.location.href = `${e}/detail/input/${Re(P)}/${window.admin_escape(P.name)}/`);
    }).on("mouseover", function(P) {
      $e(P);
    }).on("mousemove", function() {
      Me();
    }).on("mouseout", function() {
      const P = n.event;
      P && P.relatedTarget && this.contains(P.relatedTarget) || Z();
    }).call(k.drag), A.filter((P) => P.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (P) => be(P.type)), A.filter((P) => P.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (P) => be(P.type)), A.filter((P) => P.type !== "resource" && P.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (P) => be(P.type)), A.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((P) => P.name && P.name.length > 16 ? P.name.slice(0, 15) + "…" : P.name), k.on("tick", to), ro(), $ = O.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
      W = {
        translate: [O.event.translate[0], O.event.translate[1]],
        scale: O.event.scale
      };
      const P = "translate(" + W.translate + ") scale(" + W.scale + ")";
      D.attr("transform", P), U && U.attr("transform", P);
    }), E.call($).on("dblclick.zoom", null), Bn(), y(), ve(), L();
  }
  function ro(p) {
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
    U = E.append("svg:g"), B = U.selectAll("g.level-control").data(w).enter().append("svg:g").attr("class", "level-control").attr("transform", (h) => "translate(" + h.x + " " + h.y + ")"), B.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (h) => h.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (h) => wt(h, "upstream")).append("svg:title").text(t("Collapse/expand upstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (h) => h.show_upstream ? null : "none").on("click", (h) => wt(h, "upstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (h) => h.show_upstream ? null : "none").on("click", (h) => wt(h, "upstream")), B.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (h) => h.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (h) => wt(h, "downstream")).append("svg:title").text(t("Collapse/expand downstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (h) => h.show_downstream ? null : "none").on("click", (h) => wt(h, "downstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (h) => h.show_downstream ? null : "none").on("click", (h) => wt(h, "downstream")), Un();
  }
  return {
    id: "path",
    globals: { reslistfmt: de },
    mount(p, O) {
      if (p && (re = p), O)
        try {
          qn(O);
        } catch (w) {
          console.error("Failed to draw the supply path graph", w);
        }
    },
    update(p) {
      if (p)
        try {
          qn(p);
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
        ku(p || re);
      } catch {
      }
      A = null, b = null, B = null, U = null, E = null, D = null, W = { translate: [0, 0], scale: 1 }, (!p || p === re) && (re = null);
    }
  };
}
const Le = hu(mu, "input"), we = (e, t, n) => ({
  path: e,
  name: t,
  component: Nd,
  meta: { app: "input", reportKey: n }
}), rt = gu(fu, "input"), _u = [
  // Master data grids.
  Le("/data/input/buffer/", "input-buffer-list", "freppledb.input.views.inventory.BufferList"),
  Le("/data/input/calendar/", "input-calendar-list", "freppledb.input.views.manufacturing.CalendarList"),
  Le("/data/input/calendarbucket/", "input-calendarbucket-list", "freppledb.input.views.manufacturing.CalendarBucketList"),
  Le("/data/input/customer/", "input-customer-list", "freppledb.input.views.sales.CustomerList"),
  Le("/data/input/deliveryorder/", "input-deliveryorder-list", "freppledb.input.views.sales.DeliveryOrderList", () => wn()),
  Le("/data/input/demand/", "input-demand-list", "freppledb.input.views.sales.DemandList", () => vu()),
  Le("/data/input/item/", "input-item-list", "freppledb.input.views.sales.ItemList"),
  Le("/data/input/itemdistribution/", "input-itemdistribution-list", "freppledb.input.views.inventory.ItemDistributionList"),
  Le("/data/input/itemsupplier/", "input-itemsupplier-list", "freppledb.input.views.purchasing.ItemSupplierList"),
  Le("/data/input/location/", "input-location-list", "freppledb.input.views.sales.LocationList"),
  Le("/data/input/operation/", "input-operation-list", "freppledb.input.views.manufacturing.OperationList"),
  Le("/data/input/operationdependency/", "input-operationdependency-list", "freppledb.input.views.manufacturing.OperationDependencyList"),
  Le("/data/input/operationmaterial/", "input-operationmaterial-list", "freppledb.input.views.manufacturing.OperationMaterialList"),
  Le("/data/input/operationresource/", "input-operationresource-list", "freppledb.input.views.manufacturing.OperationResourceList"),
  Le("/data/input/resourceskill/", "input-resourceskill-list", "freppledb.input.views.capacity.ResourceSkillList"),
  Le("/data/input/setupmatrix/", "input-setupmatrix-list", "freppledb.input.views.capacity.SetupMatrixList"),
  Le("/data/input/setuprule/", "input-setuprule-list", "freppledb.input.views.capacity.SetupRuleList"),
  Le("/data/input/skill/", "input-skill-list", "freppledb.input.views.capacity.SkillList"),
  Le("/data/input/supplier/", "input-supplier-list", "freppledb.input.views.purchasing.SupplierList"),
  Le("/data/input/deliveryorder/item/:name(.+)/", "input-deliveryorder-item", "freppledb.input.views.sales.DeliveryOrderList", () => wn()),
  Le("/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-deliveryorder-consumed", "freppledb.input.views.sales.DeliveryOrderList", () => wn()),
  Le("/data/input/resource/", "input-resource-list", "freppledb.input.views.capacity.ResourceList"),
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
    component: lu,
    meta: { app: "input", reportKey: "freppledb.input.views.manufacturing.CalendarDetail" }
  },
  // Supply path (upstream) and where-used (downstream) trees. The routes own
  // their tree renderer via treeFactory (the routes are the registry).
  rt("/supplypath/buffer/:name(.+)/", "input-supplypath-buffer", "freppledb.input.views.utils.UpstreamBufferPath", (e) => nt(e)),
  rt("/supplypath/demand/:name(.+)/", "input-supplypath-demand", "freppledb.input.views.utils.UpstreamDemandPath", (e) => nt(e)),
  rt("/supplypath/item/:name(.+)/", "input-supplypath-item", "freppledb.input.views.utils.UpstreamItemPath", (e) => nt(e)),
  rt("/supplypath/operation/:name(.+)/", "input-supplypath-operation", "freppledb.input.views.utils.UpstreamOperationPath", (e) => nt(e)),
  rt("/supplypath/resource/:name(.+)/", "input-supplypath-resource", "freppledb.input.views.utils.UpstreamResourcePath", (e) => nt(e)),
  rt("/whereused/buffer/:name(.+)/", "input-whereused-buffer", "freppledb.input.views.utils.DownstreamBufferPath", (e) => nt(e)),
  rt("/whereused/item/:name(.+)/", "input-whereused-item", "freppledb.input.views.utils.DownstreamItemPath", (e) => nt(e)),
  rt("/whereused/operation/:name(.+)/", "input-whereused-operation", "freppledb.input.views.utils.DownstreamOperationPath", (e) => nt(e)),
  rt("/whereused/resource/:name(.+)/", "input-whereused-resource", "freppledb.input.views.utils.DownstreamResourcePath", (e) => nt(e))
], xu = "/spa/api/input/context/", Gu = { app: "input", routes: _u, contextPath: xu };
export {
  xu as contextPath,
  Gu as default,
  _u as routes
};
